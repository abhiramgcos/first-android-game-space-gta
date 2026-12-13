# Builds OrbitDash.apk without Gradle: aapt2 -> javac -> d8 -> zipalign -> apksigner
# Needs a JDK (JAVA_HOME) and an Android SDK with platforms;android-35 and a build-tools version.
$ErrorActionPreference = 'Stop'
$Here = $PSScriptRoot

$Sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { "$env:LOCALAPPDATA\Android\Sdk" }
$Jdk = $env:JAVA_HOME
if (-not $Jdk) { $Jdk = (Get-ChildItem "$env:USERPROFILE\.jdks" -Directory -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1).FullName }
if (-not $Jdk -or -not (Test-Path "$Jdk\bin\javac.exe")) { throw "No JDK found. Set JAVA_HOME." }
$Bt = (Get-ChildItem "$Sdk\build-tools" -Directory | Sort-Object { [version]($_.Name -replace '[^0-9.].*$', '') } -Descending | Select-Object -First 1).FullName
$Jar = "$Sdk\platforms\android-35\android.jar"
if (-not (Test-Path $Jar)) { throw "Missing $Jar - install platforms;android-35" }
$env:JAVA_HOME = $Jdk
$env:PATH = "$Jdk\bin;$env:PATH"

$Out = "$Here\build"
if (Test-Path $Out) { Remove-Item $Out -Recurse -Force }
New-Item -ItemType Directory -Force "$Out\gen", "$Out\classes", "$Out\dex" | Out-Null

function Run($exe) { & $exe @args; if ($LASTEXITCODE) { throw "$exe failed ($LASTEXITCODE)" } }

if (Test-Path "$Here\web\build.mjs") {
    Write-Host "0/6 Bundling game (three.js)"
    if (-not (Test-Path "$Here\web\node_modules")) { Push-Location "$Here\web"; npm install; Pop-Location }
    Run node "$Here\web\build.mjs"
}
Write-Host "1/6 Compiling resources"
Run "$Bt\aapt2.exe" compile --dir "$Here\res" -o "$Out\res.zip"
# Assets are added in step 4 instead of with -A: on Windows aapt2 stores nested asset paths with
# backslashes (assets/js\x.js), which Android cannot find.
Run "$Bt\aapt2.exe" link -o "$Out\base.apk" -I $Jar --manifest "$Here\AndroidManifest.xml" `
    --java "$Out\gen" --min-sdk-version 26 --target-sdk-version 35 --version-code 7 --version-name 6.0.1 "$Out\res.zip"

Write-Host "2/6 Compiling Java"
$srcs = Get-ChildItem "$Here\src", "$Out\gen" -Recurse -Filter *.java | ForEach-Object FullName
Run javac --release 11 -nowarn -classpath $Jar -d "$Out\classes" @srcs

Write-Host "3/6 Dexing"
$classes = Get-ChildItem "$Out\classes" -Recurse -Filter *.class | ForEach-Object FullName
Run "$Bt\d8.bat" --release --min-api 26 --lib $Jar --output "$Out\dex" @classes

Write-Host "4/6 Packaging"
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open("$Out\base.apk", 'Update')
[void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$Out\dex\classes.dex", 'classes.dex')
$assetRoot = (Resolve-Path "$Here\assets").Path
foreach ($f in Get-ChildItem $assetRoot -Recurse -File) {
    $name = 'assets/' + $f.FullName.Substring($assetRoot.Length + 1).Replace('\', '/')
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $name)
}
$zip.Dispose()

Write-Host "5/6 Aligning"
Run "$Bt\zipalign.exe" -p -f 4 "$Out\base.apk" "$Out\aligned.apk"

Write-Host "6/6 Signing"
$Ks = "$Here\debug.keystore"
if (-not (Test-Path $Ks)) {
    Run keytool -genkeypair -keystore $Ks -storepass android -keypass android -alias androiddebugkey `
        -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
}
Run "$Bt\apksigner.bat" sign --ks $Ks --ks-pass pass:android --key-pass pass:android --out "$Here\OrbitDash.apk" "$Out\aligned.apk"
Run "$Bt\apksigner.bat" verify "$Here\OrbitDash.apk"
Write-Host "Done: $Here\OrbitDash.apk"
