import{a as gl}from"./chunk-KQMNUNOG.js";import{a as eo,b as hl,c as Ja,d as er,k as Sr,l as Tr,p as ml}from"./chunk-FEOBYYVQ.js";import{Ad as zi,Ao as xr,Ba as ua,Bo as dl,Cd as al,Dd as Zi,Dm as Bo,Do as Mr,El as Qa,Fd as nt,Go as ga,Hc as ol,He as Xi,Ho as lo,Ii as vn,Je as _r,Ke as Cn,Le as qi,Md as bi,Mr as va,Nk as ss,Ok as ia,Qa as da,Sk as xo,Tk as fl,Uk as Za,Vd as Qi,Wo as _a,Xd as Eo,Xl as $a,Xn as ul,Xo as pl,Y as el,Z as tl,_ as nl,aa as es,ac as pa,af as ma,ba as ts,be as Va,bi as bn,bl as Ai,ca as ns,cf as za,cg as sl,ck as vr,cp as Ji,da as is,df as Pi,ea as os,ee as Wi,ef as Wa,fa as as,fe as wn,ff as Xa,fi as Ya,fl as yi,ga as rs,ie as ha,j as $s,jd as so,jf as $i,jg as ll,ji as mn,kd as Dn,ke as Ho,ko as ls,l as Js,la as il,ld as se,le as rl,lf as Gn,lk as Er,md as en,mk as gi,n as $r,ni as cl,o as Ti,oa as ca,ok as Ka,q as Jr,qf as Ri,r as Bn,tf as qa,wa as fa,wk as ja,xp as oa,yk as na,za as ka,zd as Fi}from"./chunk-5PMHWPC6.js";var zc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$c=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,of=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,au=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,du=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Eu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Au=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ou=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ku=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ju=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Zu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$u=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,id=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,od=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ad=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ld=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ud=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,md=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_d=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ed=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Md=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:zc,alphahash_pars_fragment:Wc,alphamap_fragment:Xc,alphamap_pars_fragment:qc,alphatest_fragment:Yc,alphatest_pars_fragment:Kc,aomap_fragment:jc,aomap_pars_fragment:Zc,batching_pars_vertex:Qc,batching_vertex:$c,begin_vertex:Jc,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:ff,color_pars_vertex:uf,color_vertex:df,common:pf,defaultnormal_vertex:hf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:_f,emissivemap_pars_fragment:vf,colorspace_fragment:Ef,colorspace_pars_fragment:xf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Tf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Uf,envmap_vertex:Rf,fog_vertex:Af,fog_pars_vertex:yf,fog_fragment:wf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Lf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Nf,lights_pars_begin:Df,lights_toon_fragment:Of,lights_toon_pars_fragment:Ff,lights_phong_fragment:Hf,lights_phong_pars_fragment:Bf,lights_physical_fragment:Gf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:zf,lights_fragment_end:Wf,lightprobes_pars_fragment:Xf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:jf,map_fragment:Zf,map_pars_fragment:Qf,map_particle_fragment:$f,map_particle_pars_fragment:Jf,metalnessmap_fragment:eu,metalnessmap_pars_fragment:tu,morphinstance_vertex:nu,morphcolor_vertex:iu,morphnormal_vertex:ou,morphtarget_pars_vertex:au,morphtarget_vertex:ru,normal_fragment_begin:su,normal_fragment_maps:lu,normal_pars_fragment:cu,normal_pars_vertex:fu,normal_vertex:uu,normalmap_pars_fragment:du,clearcoat_normal_fragment_begin:pu,clearcoat_normal_fragment_maps:hu,clearcoat_pars_fragment:mu,iridescence_pars_fragment:gu,opaque_fragment:_u,packing:vu,premultiplied_alpha_fragment:Eu,project_vertex:xu,dithering_fragment:Mu,dithering_pars_fragment:Su,roughnessmap_fragment:Tu,roughnessmap_pars_fragment:bu,shadowmap_pars_fragment:Ru,shadowmap_pars_vertex:Au,shadowmap_vertex:yu,shadowmask_pars_fragment:wu,skinbase_vertex:Cu,skinning_pars_vertex:Pu,skinning_vertex:Lu,skinnormal_vertex:Iu,specularmap_fragment:Nu,specularmap_pars_fragment:Du,tonemapping_fragment:Uu,tonemapping_pars_fragment:Ou,transmission_fragment:Fu,transmission_pars_fragment:Hu,uv_pars_fragment:Bu,uv_pars_vertex:Gu,uv_vertex:ku,worldpos_vertex:Vu,background_vert:zu,background_frag:Wu,backgroundCube_vert:Xu,backgroundCube_frag:qu,cube_vert:Yu,cube_frag:Ku,depth_vert:ju,depth_frag:Zu,distance_vert:Qu,distance_frag:$u,equirect_vert:Ju,equirect_frag:ed,linedashed_vert:td,linedashed_frag:nd,meshbasic_vert:id,meshbasic_frag:od,meshlambert_vert:ad,meshlambert_frag:rd,meshmatcap_vert:sd,meshmatcap_frag:ld,meshnormal_vert:cd,meshnormal_frag:fd,meshphong_vert:ud,meshphong_frag:dd,meshphysical_vert:pd,meshphysical_frag:hd,meshtoon_vert:md,meshtoon_frag:gd,points_vert:_d,points_frag:vd,shadow_vert:Ed,shadow_frag:xd,sprite_vert:Md,sprite_frag:Sd},$e={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new en},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new en}},envmap:{envMap:{value:null},envMapRotation:{value:new en},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new en}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new en}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new en},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new en},normalScale:{value:new so(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new en},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new en}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new en}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new en}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0},uvTransform:{value:new en}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new so(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new en},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0}}},_l={basic:{uniforms:Ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ri([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ri([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ri([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ri([$e.points,$e.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ri([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ri([$e.common,$e.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ri([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ri([$e.sprite,$e.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new en},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new en}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Ri([$e.common,$e.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Ri([$e.lights,$e.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};_l.physical={uniforms:Ri([_l.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new en},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new en},clearcoatNormalScale:{value:new so(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new en},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new en},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new en},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new en},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new en},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new en},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new en},transmissionSamplerSize:{value:new so},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new en},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new en},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new en},anisotropyVector:{value:new so},anisotropyMap:{value:null},anisotropyMapTransform:{value:new en}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Td=new en;Td.set(-1,0,0,0,1,0,0,0,1);var r_={[es]:"LINEAR_TONE_MAPPING",[ts]:"REINHARD_TONE_MAPPING",[ns]:"CINEON_TONE_MAPPING",[is]:"ACES_FILMIC_TONE_MAPPING",[as]:"AGX_TONE_MAPPING",[rs]:"NEUTRAL_TONE_MAPPING",[os]:"CUSTOM_TONE_MAPPING"};var s_=new Float32Array(16),l_=new Float32Array(9),c_=new Float32Array(4);var f_={[es]:"Linear",[ts]:"Reinhard",[ns]:"Cineon",[is]:"ACESFilmic",[as]:"AgX",[rs]:"Neutral",[os]:"Custom"};var u_={[$s]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};var d_={[il]:"ENVMAP_MODE_REFRACTION"};var p_={[el]:"ENVMAP_BLENDING_MULTIPLY",[tl]:"ENVMAP_BLENDING_MIX",[nl]:"ENVMAP_BLENDING_ADD"};var bd=new en;bd.set(-1,0,0,0,1,0,0,0,1);var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Rn(i,t=!1){let o=i[0].index!==null,c=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),f={},l={},a=i[0].morphTargetsRelative,_=new Eo;_.morphTargetsRelative=a;let n=0;for(let E=0;E<i.length;++E){let M=i[E],w=0,r=0;if(o!==(M.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let L in M.attributes){if(!c.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+L+'" attribute exists among all geometries, or in none of them.'),null;f[L]===void 0&&(f[L]=[]),f[L].push(M.attributes[L]),w++}if(w!==c.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(a!==M.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let L in M.morphAttributes){if(!s.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(M.morphAttributes[L].length!==i[0].morphAttributes[L].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have the same number of morph targets for the "'+L+'" morph attribute.'),null;l[L]===void 0&&(l[L]=[]),l[L].push(M.morphAttributes[L]),r++}if(r!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of morph attributes."),null;if(t){let L;if(o)L=M.index.count;else if(M.attributes.position!==void 0)L=M.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;_.addGroup(n,L,E),n+=L}}if(o){let E=0,M=[];for(let w=0;w<i.length;++w){let r=i[w].index;for(let L=0;L<r.count;++L)M.push(r.getX(L)+E);E+=i[w].attributes.position.count}_.setIndex(M)}for(let E in f){let M=vl(f[E]);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;_.setAttribute(E,M)}for(let E in l){let M=l[E][0].length;if(M!==0){_.morphAttributes=_.morphAttributes||{},_.morphAttributes[E]=[];for(let w=0;w<M;++w){let r=[];for(let fe=0;fe<l[E].length;++fe)r.push(l[E][fe][w]);let L=vl(r);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;_.morphAttributes[E].push(L)}}}return _}function vl(i){let t,o,c,s=-1,f=0;for(let n=0;n<i.length;++n){let E=i[n];if(t===void 0&&(t=E.array.constructor),t!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=E.itemSize),o!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(c===void 0&&(c=E.normalized),c!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=E.gpuType),s!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=E.count*o}let l=new t(f),a=new bi(l,o,c),_=0;for(let n=0;n<i.length;++n){let E=i[n];if(E.isInterleavedBufferAttribute){let M=_/o;for(let w=0,r=E.count;w<r;w++)for(let L=0;L<o;L++){let fe=E.getComponent(w,L);a.setComponent(w+M,L,fe)}}else l.set(E.array,_);_+=E.count*o}return s!==void 0&&(a.gpuType=s),a}function Yi(i){let t=i>>>0;return function(){t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}var b_=(i,t,o)=>t+Math.floor(i()*(o-t+1));function xl(i,t){let o=0;for(let s=0;s<t.length;s++)o+=t[s][1];let c=i()*o;for(let s=0;s<t.length;s++)if(c-=t[s][1],c<=0)return t[s][0];return t[t.length-1][0]}function Ea(i){let t=2166136261;for(let o=0;o<i.length;o++)t^=i.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function R_(){let i=new Map,t=0,o=[];function c(s,f){if(t>0){o.push(s,f);return}let l=i.get(s);if(!l)return;let a=l.indexOf(f);a>=0&&l.splice(a,1)}return{on(s,f){let l=i.get(s);return l||(l=[],i.set(s,l)),l.push(f),()=>c(s,f)},off:c,emit(s,f){let l=i.get(s);if(!(!l||l.length===0)){t++;try{for(let a=0;a<l.length;a++)l[a](f)}finally{if(t--,t===0&&o.length){for(let a=0;a<o.length;a+=2)c(o[a],o[a+1]);o.length=0}}}},clear(){i.clear()}}}var zt=(i,t,o)=>i<t?t:i>o?o:i;var Hi=(i,t,o,c)=>i+(t-i)*(1-Math.exp(-o*c)),cs=(i,t,o)=>{let c=zt((o-i)/(t-i),0,1);return c*c*(3-2*c)},El=Math.PI*2;function fs(i){return i=(i+Math.PI)%El,i<0&&(i+=El),i-Math.PI}function A_(i,t){let o=i.length-1,c=i[t];return t!==o&&(i[t]=i[o]),i.length=o,c}function br(i,t,o,c,s){let f=t.x-i.x,l=t.y-i.y,a=t.z-i.z,_=o.x*o.x+o.y*o.y+o.z*o.z-c*c,n=2*(f*o.x+l*o.y+a*o.z),E=f*f+l*l+a*a,M=-1;if(Math.abs(_)<1e-6)Math.abs(n)>1e-6&&(M=-E/n);else{let w=n*n-4*_*E;if(w>=0){let r=Math.sqrt(w),L=(-n-r)/(2*_),fe=(-n+r)/(2*_);M=Math.min(L,fe),M<0&&(M=Math.max(L,fe))}}return M<0?(s.x=t.x,s.y=t.y,s.z=t.z,-1):(s.x=t.x+o.x*M,s.y=t.y+o.y*M,s.z=t.z+o.z*M,M)}function Mo(i,t,o){let c=t.x-i.x,s=t.y-i.y,f=t.z-i.z,l=o.x-i.x,a=o.y-i.y,_=o.z-i.z,n=c*c+s*s+f*f,E=n>0?(l*c+a*s+_*f)/n:0;E=E<0?0:E>1?1:E;let M=i.x+c*E-o.x,w=i.y+s*E-o.y,r=i.z+f*E-o.z;return M*M+w*w+r*r}function Ml(i){let t=new Map,o=1/i,c=0,s=(f,l,a)=>f*73856093^l*19349663^a*83492791|0;return{insert(f){let l=f.radius,a=f.position,_=Math.floor((a.x-l)*o),n=Math.floor((a.x+l)*o),E=Math.floor((a.y-l)*o),M=Math.floor((a.y+l)*o),w=Math.floor((a.z-l)*o),r=Math.floor((a.z+l)*o);for(let L=_;L<=n;L++)for(let fe=E;fe<=M;fe++)for(let X=w;X<=r;X++){let pe=s(L,fe,X),Q=t.get(pe);Q||(Q=[],t.set(pe,Q)),Q.push(f)}f._hs=0},query(f,l,a){c++,a.length=0;let _=Math.floor((f.x-l)*o),n=Math.floor((f.x+l)*o),E=Math.floor((f.y-l)*o),M=Math.floor((f.y+l)*o),w=Math.floor((f.z-l)*o),r=Math.floor((f.z+l)*o);for(let L=_;L<=n;L++)for(let fe=E;fe<=M;fe++)for(let X=w;X<=r;X++){let pe=t.get(s(L,fe,X));if(pe)for(let Q=0;Q<pe.length;Q++){let D=pe[Q];D._hs!==c&&(D._hs=c,a.push(D))}}return a.length},remove(f){for(let l of t.values()){let a=l.indexOf(f);a>=0&&l.splice(a,1)}},clear(){t.clear()}}}var Sl=.9,Tl=40,Rd=22,Rr=(i,t,o)=>i<t?t:i>o?o:i;function C_(i){let t=ml(),o=null,c=!1,s=null,f=null,l=null,a=null,_=null,n=null,E=new Float64Array(Tl);function M(S,T){let C=o.createGain();return C.gain.value=S,T&&C.connect(T),C}function w(S,T,C,I){let F=o.createBiquadFilter();return F.type=S,F.frequency.value=T,F.Q.value=C||.7,I&&F.connect(I),F}function r(S,T,C,I,F,z,Le){let Ne=o.createOscillator();return Ne.type=S,Ne.frequency.setValueAtTime(T,I),C!==T&&Ne.frequency.exponentialRampToValueAtTime(Math.max(1,C),I+(Le||F)),Ne.connect(z),Ne.start(I),Ne.stop(I+F+.03),Ne}function L(S,T,C,I,F){let z=o.createBufferSource();return z.buffer=S,z.loop=!0,F&&F!==1&&(z.playbackRate.value=F),z.connect(I),z.start(T,Math.random()*(S.duration-.05)),z.stop(T+C+.03),z}function fe(S,T,C,I,F){let z=S.gain;return z.setValueAtTime(1e-4,T),z.exponentialRampToValueAtTime(Math.max(2e-4,I),T+C),z.exponentialRampToValueAtTime(1e-4,T+F),S}function X(S,T,C,I,F){return fe(M(1e-4,F),S,T,C,I)}function pe(S,T,C){let I=X(S,.003,.16,.13,w("lowpass",5200,.8,C));return r("square",1650*T,260*T,S,.13,I,.11),r("sine",900*T,170*T,S,.12,X(S,.003,.13,.12,C),.1),L(_,S,.03,X(S,.001,.07,.03,w("highpass",3200,.7,C))),.14}function Q(S,T,C){let I=w("lowpass",2600*T,4,C);I.frequency.setValueAtTime(2600*T,S),I.frequency.exponentialRampToValueAtTime(500*T,S+.18);let F=X(S,.004,.16,.19,I);return r("sawtooth",620*T,125*T,S,.19,F,.17),r("sawtooth",640*T,131*T,S,.19,F,.17),.2}function D(S,T,C){let I=w("bandpass",300*T,1.2,C);return I.frequency.setValueAtTime(300*T,S),I.frequency.exponentialRampToValueAtTime(2600*T,S+.22),I.frequency.exponentialRampToValueAtTime(800*T,S+.7),L(_,S,.72,X(S,.04,.42,.72,I)),r("sawtooth",95*T,50*T,S,.55,X(S,.01,.12,.55,w("lowpass",320,.8,C))),.75}function Re(S,T,C){return r("square",1900*T,1900*T,S,.035,X(S,.002,.07,.035,w("highpass",800,.7,C))),.04}function we(S,T,C){return r("square",880*T,880*T,S,.09,X(S,.003,.1,.09,w("lowpass",3500,.7,C))),r("square",1320*T,1320*T,S+.11,.12,X(S+.11,.003,.1,.12,w("lowpass",3800,.7,C))),.25}function ke(S,T,C){let I=w("lowpass",3200*T,.7,C);return I.frequency.setValueAtTime(3200*T,S),I.frequency.exponentialRampToValueAtTime(260*T,S+.55),L(_,S,.7,X(S,.004,.5,.7,I)),r("sine",140*T,42*T,S,.32,X(S,.004,.5,.32,C),.25),L(_,S,.16,X(S,.002,.12,.16,w("highpass",2e3,.7,C))),.72}function lt(S,T,C){r("sine",85*T,26*T,S,1.25,X(S,.006,.75,1.25,C),.9);let I=w("lowpass",1400*T,.8,C);I.frequency.setValueAtTime(1400*T,S),I.frequency.exponentialRampToValueAtTime(85*T,S+1.7),L(n,S,2.6,X(S,.008,.8,2.6,I)),L(_,S,.28,X(S,.002,.26,.28,w("highpass",1500,.7,C)));let F=w("lowpass",2200*T,.7,C);return F.frequency.setValueAtTime(2200*T,S),F.frequency.exponentialRampToValueAtTime(180*T,S+.9),L(_,S,.9,X(S,.005,.3,.9,F)),2.65}function at(S,T,C){return r("square",240*T,90*T,S,.11,X(S,.002,.16,.11,w("lowpass",2400,.7,C)),.1),L(_,S,.07,X(S,.001,.24,.07,w("bandpass",2500*T,2,C))),r("triangle",1250*T,760*T,S,.13,X(S,.002,.06,.13,C)),.14}function Ut(S,T,C){let I=X(S,.004,.09,.42,C);return r("sine",1046*T,1046*T,S,.42,I),r("sine",1571*T,1571*T,S,.42,I),r("sine",2353*T,2353*T,S,.38,X(S,.004,.06,.38,C)),r("sine",720*T,340*T,S,.3,X(S,.003,.09,.3,C)),L(_,S,.22,X(S,.003,.09,.22,w("bandpass",6200,3,C))),.45}function Ye(S,T,C){let I=[784,1175,1568];for(let F=0;F<3;F++){let z=S+F*.06;r("triangle",I[F]*T,I[F]*T,z,.13,X(z,.004,.14,.13,C))}return .27}function Wt(S,T,C){let I=[523.3,659.3,784,1046.5,1318.5];for(let F=0;F<5;F++){let z=S+F*.07,Le=F===4?.6:.32;r("triangle",I[F]*T,I[F]*T,z,Le,X(z,.005,.12,Le,C)),r("sine",I[F]*2*T,I[F]*2*T,z,Le*.8,X(z,.005,.04,Le*.8,C))}return .95}function Lt(S,T,C){let I=w("lowpass",400,2,C);I.frequency.setValueAtTime(400,S),I.frequency.exponentialRampToValueAtTime(4200,S+.45),r("sawtooth",120*T,980*T,S,.6,X(S,.01,.18,.6,I),.45);let F=w("bandpass",500,1.4,C);return F.frequency.setValueAtTime(500*T,S),F.frequency.exponentialRampToValueAtTime(3200*T,S+.45),L(_,S,.6,X(S,.02,.17,.6,F)),.62}function Xt(S,T,C){return r("sine",220*T,520*T,S,.22,X(S,.005,.17,.22,C),.15),L(_,S,.16,X(S,.004,.2,.16,w("lowpass",1200*T,.7,C))),.24}function Ge(S,T,C,I){let F=I>.6?I:2.4,z=F*.8,Le=w("lowpass",300,6,C);Le.frequency.setValueAtTime(300,S),Le.frequency.exponentialRampToValueAtTime(6e3,S+z);let Ne=M(1e-4,Le);Ne.gain.setValueAtTime(1e-4,S),Ne.gain.exponentialRampToValueAtTime(.16,S+z),Ne.gain.exponentialRampToValueAtTime(1e-4,S+F),r("sawtooth",70*T,1100*T,S,F,Ne,z),r("sawtooth",70.7*T,1112*T,S,F,Ne,z);let Nt=w("bandpass",400,2,C);Nt.frequency.setValueAtTime(400*T,S),Nt.frequency.exponentialRampToValueAtTime(5e3*T,S+z);let Me=M(1e-4,Nt);Me.gain.setValueAtTime(1e-4,S),Me.gain.exponentialRampToValueAtTime(.24,S+z),Me.gain.exponentialRampToValueAtTime(1e-4,S+F),L(_,S,F,Me);let De=S+z*.98,Tt=w("lowpass",8e3,.7,C);return Tt.frequency.setValueAtTime(8e3,De),Tt.frequency.exponentialRampToValueAtTime(200,De+.9),L(_,De,.95,X(De,.02,.5,.95,Tt)),r("sine",120*T,30*T,De,.85,X(De,.01,.6,.85,C),.8),z+1}function ue(S,T,C,I){let F=I>.4?I:1.9,z=F*.5,Le=M(1,C),Ne=o.createOscillator();Ne.type="sine",Ne.frequency.value=9;let Nt=M(.28,Le.gain);Ne.connect(Nt),Ne.start(S),Ne.stop(S+F+.05);let Me=w("lowpass",250*T,1,Le);Me.frequency.setValueAtTime(250*T,S),Me.frequency.exponentialRampToValueAtTime(1600*T,S+z),Me.frequency.exponentialRampToValueAtTime(300*T,S+F);let De=M(1e-4,Me);De.gain.setValueAtTime(1e-4,S),De.gain.exponentialRampToValueAtTime(.6,S+z),De.gain.exponentialRampToValueAtTime(1e-4,S+F),L(n,S,F,De);let Tt=w("bandpass",900*T,.7,Le),Vt=M(1e-4,Tt);Vt.gain.setValueAtTime(1e-4,S),Vt.gain.exponentialRampToValueAtTime(.16,S+z),Vt.gain.exponentialRampToValueAtTime(1e-4,S+F),L(_,S,F,Vt);let v=M(1e-4,C);return v.gain.setValueAtTime(1e-4,S),v.gain.exponentialRampToValueAtTime(.12,S+z),v.gain.exponentialRampToValueAtTime(1e-4,S+F),r("sine",50*T,50*T,S,F,v),F+.05}function ot(S,T,C){let I=w("lowpass",3e3,.7,C);return r("square",880*T,880*T,S,.12,X(S,.005,.11,.12,I)),r("square",660*T,660*T,S+.18,.14,X(S+.18,.005,.11,.14,I)),.35}function pt(S,T,C){return r("triangle",1400*T,700*T,S,.03,X(S,.001,.13,.03,C)),.035}let kt={laser:{fn:pe,gap:.045,max:6,pri:0},enemyLaser:{fn:Q,gap:.08,max:5,pri:0},missile:{fn:D,gap:.12,max:3,pri:1},lock:{fn:Re,gap:.09,max:2,pri:0},locked:{fn:we,gap:.3,max:1,pri:1},explosionS:{fn:ke,gap:.06,max:5,pri:1},explosionL:{fn:lt,gap:.15,max:3,pri:2},hit:{fn:at,gap:.05,max:4,pri:0},shieldHit:{fn:Ut,gap:.08,max:2,pri:1},pickup:{fn:Ye,gap:.06,max:3,pri:1},upgrade:{fn:Wt,gap:.3,max:1,pri:2},jumpPad:{fn:Lt,gap:.3,max:1,pri:2},jump:{fn:Xt,gap:.15,max:2,pri:1},warp:{fn:Ge,gap:1,max:1,pri:2},reentry:{fn:ue,gap:1,max:1,pri:2},alarm:{fn:ot,gap:.6,max:1,pri:2},click:{fn:pt,gap:.03,max:2,pri:2}};for(let S in kt)kt[S].last=-1e9,kt[S].ends=new Float64Array(kt[S].max);function V(S){let T=0;for(let C=0;C<Tl;C++)E[C]>S&&T++;return T}function ne(S,T){let C=0;for(let I=1;I<S.length;I++)S[I]<S[C]&&(C=I);S[C]=T}function Ee(S,T){let C=kt[S];if(!C||!c||t.muted||o.state!=="running")return!1;let I=o.currentTime;if(I-C.last<C.gap)return!1;let F=0;for(let Me=0;Me<C.ends.length;Me++)C.ends[Me]>I&&F++;if(F>=C.max||V(I)>=Rd+C.pri*4)return!1;let z=1,Le=1,Ne=0,Nt=0;if(T&&(typeof T.volume=="number"&&(z=Rr(T.volume,0,2)),T.pitch>0&&(Le=Rr(T.pitch,.25,4)),typeof T.pan=="number"&&T.pan===T.pan&&(Ne=Rr(T.pan,-1,1)),T.duration>0&&(Nt=Math.min(T.duration,8))),z<.01)return!1;C.last=I;try{let Me=M(z,f);if(Ne!==0&&o.createStereoPanner){let Tt=o.createStereoPanner();Tt.pan.value=Ne,Tt.connect(Me),Me=Tt}let De=C.fn(I+.005,Le,Me,Nt);return ne(C.ends,I+De),ne(E,I+De),!0}catch{return!1}}let P=null,Pe={on:!1,th:0,boost:!1,set:!1},ie={on:!1,th:-1,boost:!1,t:-1};function ht(){let S=o.currentTime,T=M(0,l),C=w("lowpass",300,2.5,T),I=o.createOscillator();I.type="sawtooth",I.frequency.value=45;let F=o.createOscillator();F.type="sawtooth",F.frequency.value=45.6,I.connect(C),F.connect(C);let z=o.createOscillator();z.type="sine",z.frequency.value=22.5,z.connect(M(.7,T));let Le=o.createOscillator();Le.type="sine",Le.frequency.value=6.3;let Ne=M(1.2,null);Le.connect(Ne),Ne.connect(I.frequency),Ne.connect(F.frequency);let Nt=M(0,T),Me=w("bandpass",900,.9,Nt),De=o.createBufferSource();De.buffer=_,De.loop=!0,De.connect(Me);let Tt=M(0,T),Vt=w("bandpass",1800,1.5,Tt),v=o.createOscillator();v.type="square",v.frequency.value=180,v.connect(Vt);let Kt=M(0,T),rn=w("highpass",400,.7,w("lowpass",3e3,.7,Kt)),Ot=o.createBufferSource();Ot.buffer=_,Ot.loop=!0,Ot.playbackRate.value=.8,Ot.connect(rn);for(let ti of[I,F,z,Le,v])ti.start(S);De.start(S,.3),Ot.start(S,1.1),P={out:T,lp:C,o1:I,o2:F,sub:z,hissG:Nt,hissF:Me,bG:Tt,bo:v,rG:Kt}}function je(S,T,C){let I=Rr(+T||0,0,1),F=!!C;if(Pe.on=!!S,Pe.th=I,Pe.boost=F,Pe.set=!0,!c)return;P||ht();let z=o.currentTime;if(ie.on===Pe.on&&ie.boost===F&&Math.abs(ie.th-I)<.03&&z-ie.t<.5)return;ie.on=Pe.on,ie.boost=F,ie.th=I,ie.t=z;let Le=.12;if(!S){P.out.gain.setTargetAtTime(0,z,.15),P.bG.gain.setTargetAtTime(0,z,.1),P.rG.gain.setTargetAtTime(0,z,.1);return}let Ne=42+50*I+(F?16:0);P.o1.frequency.setTargetAtTime(Ne,z,Le),P.o2.frequency.setTargetAtTime(Ne*1.007+.6,z,Le),P.sub.frequency.setTargetAtTime(Ne*.5,z,Le),P.lp.frequency.setTargetAtTime(220+900*I+(F?1400:0),z,Le),P.out.gain.setTargetAtTime(.085+.05*I+(F?.02:0),z,.2),P.hissG.gain.setTargetAtTime(.012+.035*I+(F?.02:0),z,Le),P.hissF.frequency.setTargetAtTime(700+1600*I,z,Le),P.bo.frequency.setTargetAtTime(Ne*4,z,Le),P.bG.gain.setTargetAtTime(F?.03:0,z,.08),P.rG.gain.setTargetAtTime(F?.05:0,z,.08)}let Ke={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},Ve=null,Ce=null,Qt=!1;function Ze(S){let T=o.currentTime,C={id:S,out:M(0,a),srcs:[]},I=C.out,F=Me=>(C.srcs.push(Me),Me),z=(Me,De,Tt)=>{let Vt=o.createBufferSource();return Vt.buffer=Me,Vt.loop=!0,De&&(Vt.playbackRate.value=De),Vt.connect(Tt),Vt.start(T,Math.random()*(Me.duration-.1)),F(Vt)},Le=(Me,De,Tt,Vt)=>{let v=o.createOscillator();v.type=Vt||"sine",v.frequency.value=Me;let Kt=M(De,null);return v.connect(Kt),Kt.connect(Tt),v.start(T),F(v)},Ne=(Me,De,Tt)=>{let Vt=o.createOscillator();Vt.type="sine",Vt.frequency.value=Me;let v=M(De,Tt);return Vt.connect(v),Vt.start(T),F(Vt),v},Nt=.5;switch(S){case"desert":{let Me=M(.5,I);Le(.09,.3,Me.gain);let De=w("bandpass",520,.8,Me);Le(.13,260,De.frequency),z(_,.7,w("lowpass",1400,.7,De)),z(n,1,w("lowpass",250,.7,M(.25,I))),Nt=.55;break}case"ice":{let Me=w("bandpass",680,10,M(1.3,I));Le(.21,300,Me.frequency);let De=w("bandpass",1150,14,M(1,I));Le(.16,380,De.frequency),z(_,1,Me),z(_,.9,De),z(_,.6,w("lowpass",380,.7,M(.3,I))),Nt=.5;break}case"lava":{let Me=M(.9,I);Le(.33,.35,Me.gain),z(n,1,w("lowpass",120,.9,Me)),Ne(38,.06,I);let De=M(.03,I);Le(6.5,.03,De.gain,"square"),z(_,1,w("bandpass",1800,1.5,De)),Nt=.6;break}case"jungle":{let Me=M(.6,I);Le(.27,.4,Me.gain);let De=M(.12,Me);Le(24,.12,De.gain,"square"),z(_,1,w("bandpass",4700,7,De));let Tt=M(.5,I);Le(.19,.35,Tt.gain);let Vt=M(.1,Tt);Le(31,.1,Vt.gain,"square"),z(_,.95,w("bandpass",3300,9,Vt)),Ne(110,.03,I),Ne(164.8,.02,I),z(n,1,w("lowpass",500,.7,M(.25,I))),Nt=.5;break}case"ocean":{let Me=M(.55,I);Le(.11,.45,Me.gain);let De=w("lowpass",650,.7,Me);Le(.11,250,De.frequency),z(_,1,De);let Tt=M(.06,I);Le(.11,.05,Tt.gain),z(_,1.1,w("highpass",2500,.7,Tt)),z(n,1,w("lowpass",200,.7,M(.4,I))),Nt=.6;break}case"crystal":{let Me=[1318.5,1760,2637,3520];for(let Tt=0;Tt<4;Tt++){let Vt=Ne(Me[Tt],.012,I);Le(.3+Tt*.19,.012,Vt.gain)}let De=M(.05,I);Le(.23,.04,De.gain),z(_,1,w("bandpass",6500,3,De)),Ne(220,.02,I),Nt=.55;break}default:{let Me=M(.5,I);Le(.07,.2,Me.gain),z(n,1,w("lowpass",180,.7,Me));let De=Ne(55,.05,I);Le(.05,.02,De.gain),Ne(82.5,.025,I),Nt=.45}}return I.gain.setValueAtTime(0,T),I.gain.linearRampToValueAtTime(Nt,T+1.5),C}function It(S){let T=o.currentTime,C=S.out.gain;C.cancelAndHoldAtTime?C.cancelAndHoldAtTime(T):C.cancelScheduledValues(T),C.setTargetAtTime(0,T,.35);for(let F=0;F<S.srcs.length;F++)try{S.srcs[F].stop(T+2)}catch{}let I=S.out;S.srcs.length&&(S.srcs[0].onended=()=>{try{I.disconnect()}catch{}})}function rt(S){let T=S&&Ke[S]?S:S?"desert":"space";Ce=T,Qt=!0,c&&(Ve&&Ve.id===T||(Ve&&It(Ve),Ve=Ze(T)))}function Mt(S,T){let C=Math.max(1,Math.floor(o.sampleRate*S)),I=o.createBuffer(1,C,o.sampleRate),F=I.getChannelData(0);if(T==="brown"){let Le=0,Ne=0;for(let Me=0;Me<C;Me++){Le=(Le+.02*(Math.random()*2-1))/1.02,F[Me]=Le;let De=Le<0?-Le:Le;De>Ne&&(Ne=De)}let Nt=Ne>0?.9/Ne:1;for(let Me=0;Me<C;Me++)F[Me]*=Nt}else for(let Le=0;Le<C;Le++)F[Le]=Math.random()*2-1;let z=Math.min(C>>3,Math.floor(o.sampleRate*.02));for(let Le=0;Le<z;Le++){let Ne=Le/z;F[C-z+Le]=F[C-z+Le]*(1-Ne)+F[Le]*Ne}return I}function bt(){s=M(t.muted?0:Sl,o.destination);let S=s;if(o.createDynamicsCompressor){let T=o.createDynamicsCompressor();T.threshold.value=-2,T.knee.value=0,T.ratio.value=20,T.attack.value=.002,T.release.value=.12,T.connect(s);let C=o.createDynamicsCompressor();C.threshold.value=-16,C.knee.value=10,C.ratio.value=3.5,C.attack.value=.004,C.release.value=.25,C.connect(T),S=C}f=M(.8,S),l=M(1,S),a=M(.5,S),_=Mt(2,"white"),n=Mt(3,"brown"),c=!0}let q=!1;function he(){if(q||typeof window>"u"||!window.addEventListener)return;q=!0;let S=()=>{o&&o.state==="suspended"&&!He&&o.resume(),(!o||o.state==="running")&&(q=!1,window.removeEventListener("pointerdown",S,!0),window.removeEventListener("touchend",S,!0),window.removeEventListener("keydown",S,!0))};window.addEventListener("pointerdown",S,!0),window.addEventListener("touchend",S,!0),window.addEventListener("keydown",S,!0)}let He=!1;function le(){if(He=!1,t.init(),!c){if(o=t.ctx,!o)return;try{bt()}catch{c=!1,o=null;return}}o.state!=="running"&&he(),Qt&&rt(Ce==="space"?null:Ce),Pe.set&&(ie.t=-1,je(Pe.on,Pe.th,Pe.boost))}function Xe(){let S=t.toggleMute();return s&&s.gain.setTargetAtTime(S?0:Sl,o.currentTime,.02),S}function ze(){He=!0,t.suspend()}return{init:le,play:Ee,engine:je,ambience:rt,toggleMute:Xe,suspend:ze,get muted(){return t.muted},get ready(){return c},get context(){return o},get voices(){return c?V(o.currentTime):0},names:Object.keys(kt)}}var bl=new Fi,Ar=new se,Ad=new Dn,yr=new Fi().makeScale(0,0,0),_i=class{constructor(t,o,c,s={}){this.capacity=c,this.mesh=new rl(t,o,c),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ol),this.free_=new Int32Array(c),this.freeCount=c;for(let f=0;f<c;f++)this.free_[f]=c-1-f,this.mesh.setMatrixAt(f,yr);if(this.live=0,this.trim=!!s.trim,this.trim&&(this.used=new Uint8Array(c),this.maxIdx=-1,this.mesh.count=0),s.colors){let f=new nt(1,1,1);for(let l=0;l<c;l++)this.mesh.setColorAt(l,f)}this.dirtyM=!0,this.dirtyC=!!s.colors,s.parent&&s.parent.add(this.mesh),s.name&&(this.mesh.name=s.name)}alloc(){if(this.freeCount===0)return-1;this.live++;let t=this.free_[--this.freeCount];return this.trim&&(this.used[t]=1,t>this.maxIdx&&(this.maxIdx=t)),t}free(t){t<0||(this.mesh.setMatrixAt(t,yr),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0,this.trim&&(this.used[t]=0))}setTransform(t,o,c,s){typeof s=="number"?Ar.set(s,s,s):s?Ar.set(s.x,s.y,s.z):Ar.set(1,1,1),bl.compose(o,c||Ad.identity(),Ar),this.mesh.setMatrixAt(t,bl),this.dirtyM=!0}setMatrix(t,o){this.mesh.setMatrixAt(t,o),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,yr),this.dirtyM=!0}setColor(t,o){this.mesh.setColorAt(t,o),this.dirtyC=!0}commit(){if(this.trim){let t=this.maxIdx;for(;t>=0&&!this.used[t];)t--;this.maxIdx=t,this.mesh.count=t+1}this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,yr),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0,this.trim&&(this.used.fill(0),this.maxIdx=-1,this.mesh.count=0)}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var dn=768,Jn=256,Sn=160,kn=48,Rl=72,yd=180,Cr=Math.PI*2,tr=795548221;function vi(){tr=tr+1831565813|0;let i=Math.imul(tr^tr>>>15,1|tr);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}var wt=(i,t)=>i+(t-i)*vi(),jn=0,Zn=0,Qn=0;function Li(){let i=vi()*2-1,t=vi()*Cr,o=Math.sqrt(1-i*i);jn=o*Math.cos(t),Zn=o*Math.sin(t),Qn=i}function wl(i,t){let o=new Float32Array(t*3);for(let c=0;c<t;c++){let s=c/(t-1),f=0;for(;f<i.length-2&&i[f+1][0]<s;)f++;let l=i[f],a=i[f+1],_=Math.min(1,Math.max(0,(s-l[0])/(a[0]-l[0])));for(let n=1;n<=3;n++)o[c*3+n-1]=l[n]+(a[n]-l[n])*_}return o}var ds=64,wd=wl([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],ds),Cd=wl([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],ds);function Pd(){let i=new Pi(1,1),t=i.getAttribute("position"),o=new Map,c=[],s=[];for(let l=0;l<t.count;l++){let a=t.getX(l),_=t.getY(l),n=t.getZ(l),E=Math.round(a*1e4)+","+Math.round(_*1e4)+","+Math.round(n*1e4),M=o.get(E);M===void 0&&(M=c.length/3,o.set(E,M),c.push(a,_,n)),s.push(M)}i.dispose();let f=new Eo;return f.setAttribute("position",new Qi(c,3)),f.setAttribute("normal",new Qi(c.slice(),3)),f.setIndex(s),f}function Ld(){let i=new Pi(1,0),t=i.getAttribute("position");for(let o=0;o<t.count;o++){let c=t.getX(o),s=t.getY(o),f=t.getZ(o),l=Math.sin(c*12.9898+s*78.233+f*37.719)*43758.5453,a=.62+.5*(l-Math.floor(l));t.setXYZ(o,c*a,s*a*.62,f*a)}return i.deleteAttribute("uv"),i.computeVertexNormals(),i}function Id(){let t=[.3,.84,.95,1],o=[0,.35,1,0],c=[],s=[],f=[];for(let a=0;a<t.length;a++)for(let _=0;_<48;_++){let n=_/48*Cr;c.push(Math.cos(n)*t[a],Math.sin(n)*t[a],0),s.push(o[a],o[a],o[a])}for(let a=0;a<t.length-1;a++)for(let _=0;_<48;_++){let n=a*48+_,E=a*48+(_+1)%48,M=n+48,w=E+48;f.push(n,E,w,n,w,M)}let l=new Eo;return l.setAttribute("position",new Qi(c,3)),l.setAttribute("color",new Qi(s,3)),l.setIndex(f),l}function Nd(i){let t=new Uint8Array(i*i*4),o=Math.sqrt(3),c=3;for(let f=0;f<i;f++)for(let l=0;l<i;l++){let a=(l+.5)/i*o,_=(f+.5)/i*c,n=1e9,E=1e9;for(let r=-1;r<=3;r++)for(let L=-1;L<=2;L++){let fe=L*o+(r&1?o/2:0),X=r*1.5,pe=a-fe,Q=_-X,D=pe*pe+Q*Q;D<n?(E=n,n=D):D<E&&(E=D)}let M=Math.max(0,1-(Math.sqrt(E)-Math.sqrt(n))/.26),w=(f*i+l)*4;t[w]=t[w+1]=t[w+2]=Math.round(255*M*M),t[w+3]=255}let s=new ha(t,i,i,da,ua);return s.colorSpace=pa,s.wrapS=s.wrapT=ca,s.magFilter=fa,s.minFilter=ka,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Dd(){let i=new $i(1,40,12,0,Cr,0,Math.PI*.5);i.rotateX(-Math.PI/2);let t=i.getAttribute("position"),o=i.getIndex(),c=t.count,s=Rl+yd,f=c+s*4,l=new Float32Array(f*3),a=new Float32Array(f*4),_=new Float32Array(f*4);l.set(t.array.subarray(0,c*3));let n=[];for(let M=0;M<o.count;M++)n.push(o.getX(M));for(let M=0;M<s;M++){let w=M>=Rl,r=vi()*Cr,L=w?2+26*Math.sqrt(vi()):2.6+7*vi(),fe=vi(),X=.6+.8*vi(),pe=vi();for(let D=0;D<4;D++){let Re=c+M*4+D;l[Re*3+2]=-1,a[Re*4]=r,a[Re*4+1]=L,a[Re*4+2]=fe,a[Re*4+3]=X,_[Re*4]=D===0||D===3?-1:1,_[Re*4+1]=D>=2?1:0,_[Re*4+2]=w?2:1,_[Re*4+3]=pe}let Q=c+M*4;n.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}i.dispose();let E=new Eo;return E.setAttribute("position",new bi(l,3)),E.setAttribute("aA",new bi(a,4)),E.setAttribute("aB",new bi(_,4)),E.setIndex(n),E}function Al(i,t,o,c,s,f,l,a,_,n){let E=0,M=1,w=0;(l>.9||l<-.9)&&(E=1,M=0);let r=M*a-w*l,L=w*f-E*a,fe=E*l-M*f,X=1/Math.sqrt(r*r+L*L+fe*fe);r*=X,L*=X,fe*=X;let pe=l*fe-a*L,Q=a*r-f*fe,D=f*L-l*r;i[t]=r*_,i[t+1]=L*_,i[t+2]=fe*_,i[t+3]=0,i[t+4]=pe*_,i[t+5]=Q*_,i[t+6]=D*_,i[t+7]=0,i[t+8]=f*n,i[t+9]=l*n,i[t+10]=a*n,i[t+11]=0,i[t+12]=o,i[t+13]=c,i[t+14]=s,i[t+15]=1}function us(i,t,o,c,s,f){i[t]=f,i[t+1]=0,i[t+2]=0,i[t+3]=0,i[t+4]=0,i[t+5]=f,i[t+6]=0,i[t+7]=0,i[t+8]=0,i[t+9]=0,i[t+10]=f,i[t+11]=0,i[t+12]=o,i[t+13]=c,i[t+14]=s,i[t+15]=1}function yl(i,t,o){i.clearUpdateRanges(),i.addUpdateRange(0,Math.max(1,t)*o)}var En=new se,Ii=new Dn,wr=new nt;function D_(i){let t=i.scene,o=i.camera,c=i.isPhone?.75:1,s=new Zi;s.name="fx",t.add(s);let f=Pd(),l=new eo({transparent:!0,depthWrite:!1,blending:Bn,fog:!1});l.colorNode=mn(Za(na(xo(_a,ga)),1.7));let a=new _i(f,l,dn,{colors:!0,parent:s,name:"fx-glow"});a.mesh.renderOrder=6;let _=new eo({transparent:!0,depthWrite:!1});{let b=na(xo(_a,ga)),G=yi(0,.9,b),ce=va.r.mul(pl.y.mul(.28).add(.86)),ge=mn(1,.42,.12).mul(va.r.mul(4));_.fragmentNode=cl(Ai(mn(ce),ge,va.b),va.g.mul(G))}let n=new _i(f,_,Jn,{colors:!0,parent:s,name:"fx-smoke"});n.mesh.renderOrder=5;let E=new hl({flatShading:!0});E.emissiveNode=ss(va.sub(1),mn(0)).mul(1.5);let M=new _i(Ld(),E,Sn,{colors:!0,parent:s,name:"fx-debris"}),w=new eo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),r=new _i(Id(),w,kn,{colors:!0,parent:s,name:"fx-rings"});r.mesh.renderOrder=7;let L=vn(0),fe=vn(0),X=vn(new se(0,0,-1)),pe=vn(new se(1,0,0)),Q=vn(new se(0,1,0)),D=vn(new nt(.45,1.5,3.2)),Re=new eo({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),we=Nd(128);{let b=xr,G=xo(b,X),ce=yi(.2,1,G),ge=bn(1).sub(yi(0,.17,na(bn(1).sub(G).sub(fe)))),Ue=Ya(xo(b,pe).mul(5/Math.sqrt(3)),xo(b,Q).mul(5/3)),Y=oa(we,Ue).r,_e=Za(bn(1).sub(na(xo(_a,ga))),2.5),de=ce.mul(ce).mul(Y.mul(1.8).add(.28)).add(ge.mul(Y.mul(.9).add(.55))).add(_e.mul(.32));Re.colorNode=mn(D).mul(de.mul(L))}let ke=new wn(new $i(1,32,18),Re);ke.name="fx-shield",ke.visible=!1,ke.frustumCulled=!1,ke.renderOrder=8,s.add(ke);let lt=vn(0),at=vn(0),Ut=vn(0),Ye=vn(0),Wt=vn(1),Lt=vn(0),Xt=vn(0),Ge=vn(3),ue=vn(2),ot=vn(.05),pt=vn(.05),kt=vn(Math.max(3,(o.near||.3)*8)),V=vn(new nt(1.5,1.75,2.3)),ne=new eo({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1});{let b=Bo("aA","vec4"),G=Bo("aB","vec4"),ce=ia(.5,G.z),ge=ia(1.5,G.z),Ue=Ai(lt,at,ge),Y=Er(b.z.add(Ai(Lt,Xt,ge).mul(b.w))),_e=Ai(Ai(bn(-60),bn(-420),ge),Ai(bn(3),bn(10),ge),Y),de=Ai(Ge,ue,ge).mul(b.w.mul(.5).add(.5)),ye=Ai(ot,pt,ge).mul(ia(.002,Ue)).mul(G.x),te=Ka(b.x),Oe=gi(b.x),Be=mn(te.mul(b.y).sub(Oe.mul(ye)),Oe.mul(b.y).add(te.mul(ye)),_e.sub(G.y.mul(de)));ne.positionNode=Ai(xr.mul(kt),Be,ce);let qe=Qa(Y,"vFxProg"),Z=bn(1).sub(G.y),Dt=yi(0,.22,qe).mul(bn(1).sub(yi(.9,1,qe))),Yt=Ai(mn(2.4,.85,.24),mn(3,2.2,1.2),G.w).mul(lt),pn=Ai(mn(.5,.95,3),mn(2.4,2.7,3.2),G.w).mul(at.mul(1.3)),yn=Ai(Yt,pn,ge).mul(Z.mul(Z)).mul(bn(1).sub(G.x.mul(G.x))).mul(Dt),At=xr,xt=At.z.negate(),Gt=bn(1).sub(xt),cn=ja(At.y,At.x.add(1e-4)),Nn=gi(cn.mul(7).add(Ye.mul(2.3))).mul(gi(cn.mul(12).sub(Ye.mul(3.4)).add(Gt.mul(5)))).mul(.5).add(.5),ai=gi(Gt.mul(20).sub(Ye.mul(14)).add(cn.mul(3))).mul(.5).add(.5),ri=Qa(Nn,"vFxTong"),si=Qa(ai,"vFxFlow"),li=Qa(ss(xt,0),"vFxCos"),hn=yi(.35,1.3,ul.sub(.5).mul(2).length()),Si=Ai(mn(1,.3,.06),mn(1.8,1.15,.55),ri).mul(hn.mul(ri.mul(si).mul(1.3).add(.4))).add(mn(.8,.42,.16).mul(Za(li,6).mul(.3))).mul(lt.mul(Wt)),ci=mn(.4,.7,1.5).mul(Za(li,14).mul(at.mul(at).mul(1.8).add(.1)).add(hn.mul(.25))).mul(at),la=Si.add(ci).add(mn(V).mul(Ut));ne.colorNode=Ai(la,yn,ce)}let Ee=new wn(Dd(),ne);Ee.name="fx-veil",Ee.frustumCulled=!1,Ee.visible=!1,Ee.renderOrder=20,o.add(Ee);let P=b=>new Float32Array(b),Pe=a.mesh.instanceMatrix.array,ie=a.mesh.instanceColor.array,ht=new Int32Array(dn),je=0,Ke=0,Ve=P(dn),Ce=P(dn),Qt=P(dn),Ze=P(dn),It=P(dn),rt=P(dn),Mt=P(dn),bt=P(dn),q=P(dn),he=P(dn),He=P(dn),le=P(dn),Xe=P(dn),ze=P(dn),S=P(dn),T=P(dn),C=P(dn),I=P(dn),F=P(dn),z=P(dn),Le=P(dn),Ne=P(dn),Nt=P(dn),Me=new Uint8Array(dn),De=new Uint8Array(dn),Tt=new Uint8Array(dn),Vt=n.mesh.instanceMatrix.array,v=n.mesh.instanceColor.array,Kt=new Int32Array(Jn),rn=0,Ot=0,ti=P(Jn),$n=P(Jn),Ei=P(Jn),Fn=P(Jn),qn=P(Jn),In=P(Jn),An=P(Jn),Tn=P(Jn),ni=P(Jn),W=P(Jn),Se=P(Jn),ft=P(Jn),Et=P(Jn),dt=P(Jn),Ft=P(Jn),fn=P(Jn),N=M.mesh.instanceMatrix.array,$=M.mesh.instanceColor.array,ae=new Int32Array(Sn),ee=0,Ae=0,Fe=P(Sn),H=P(Sn),O=P(Sn),J=P(Sn),me=P(Sn),Te=P(Sn),k=P(Sn),be=P(Sn),gt=P(Sn),_t=P(Sn),mt=P(Sn),R=P(Sn),A=P(Sn),y=P(Sn),K=P(Sn),re=P(Sn),j=P(Sn),ve=P(Sn),Je=P(Sn),Rt=P(Sn),ct=P(Sn),Qe=P(Sn),et=P(Sn),st=r.mesh.instanceMatrix.array,tt=r.mesh.instanceColor.array,Ct=new Int32Array(kn),ut=0,tn=0,gn=P(kn),xn=P(kn),Mn=P(kn),Yn=P(kn),po=P(kn),pi=P(kn),jo=P(kn),Da=P(kn),Wn=P(kn),ho=P(kn),mo=P(kn),yo=P(kn),io=P(kn),wo=P(kn),Zo=P(kn),Co=P(kn),Po=P(kn),Lo=P(kn),go=P(kn),Kn=0,_o=0,oo=0,ao=0,xi=!1,Qo=0,Io=0,No=0,$o=0,Jo=0,Do=-1,ii=0,Ua=!1,ki=0,un=0,Vi=0,Di=1,Ui=1,Oi=1,oi=!1,Mi={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function vo(){let b=o.matrixWorld.elements;Qo=b[12],Io=b[13],No=b[14],$o=-b[8],Jo=-b[9],Do=-b[10];let G=Math.sqrt($o*$o+Jo*Jo+Do*Do)||1;$o/=G,Jo/=G,Do/=G}function Uo(b,G){vo();let ce=b.x-Qo,ge=b.y-Io,Ue=b.z-No;ii=Math.sqrt(ce*ce+ge*ge+Ue*Ue),Ua=ce*$o+ge*Jo+Ue*Do<-G}let Oa=(b,G,ce)=>b<=G?1:b>=ce?.25:1-.75*(b-G)/(ce-G);function ea(b,G){ki=un=Vi=0;let ce=i.player;if(ce&&ce.position&&ce.velocity&&ce.alive!==!1){let Ue=b.x-ce.position.x,Y=b.y-ce.position.y,_e=b.z-ce.position.z,de=(ce.radius||2.6)*2.5+G;if(Ue*Ue+Y*Y+_e*_e<de*de)return ki=ce.velocity.x,un=ce.velocity.y,Vi=ce.velocity.z,!0}let ge=i.enemies&&i.enemies.list;if(ge)for(let Ue=0;Ue<ge.length;Ue++){let Y=ge[Ue];if(!Y||!Y.position||!Y.velocity)continue;let _e=b.x-Y.position.x,de=b.y-Y.position.y,ye=b.z-Y.position.z,te=(Y.radius||3)*1.6+G;if(_e*_e+de*de+ye*ye<te*te)return ki=Y.velocity.x,un=Y.velocity.y,Vi=Y.velocity.z,!0}return!1}function Oo(b){if(oi=!1,b==null||(typeof b=="number"?(wr.setHex(b),b=wr):typeof b=="string"&&(wr.set(b),b=wr),typeof b.r!="number"))return;let G=Math.max(b.r,b.g,b.b);G>0&&(Di=b.r/G,Ui=b.g/G,Oi=b.b/G,oi=!0)}function hi(b,G,ce,ge,Ue,Y){let _e=a.alloc();return _e<0?-1:(ht[je++]=_e,_e>=Ke&&(Ke=_e+1,a.mesh.count=Ke),a.mesh.visible=!0,Ve[_e]=b,Ce[_e]=G,Qt[_e]=ce,Ze[_e]=0,It[_e]=0,rt[_e]=0,Mt[_e]=0,bt[_e]=0,q[_e]=0,he[_e]=0,He[_e]=ge,le[_e]=Ue,Xe[_e]=Y,ze[_e]=0,S[_e]=0,T[_e]=1,C[_e]=1,I[_e]=1,F[_e]=0,Nt[_e]=0,Me[_e]=0,De[_e]=0,Tt[_e]=1,_e)}function Fa(b,G,ce,ge,Ue,Y,_e){let de=n.alloc();if(de<0){if(!_e||rn===0)return-1;let ye=0,te=-1;for(let Oe=0;Oe<rn;Oe++){let Be=Kt[Oe],qe=An[Be]/Tn[Be];qe>ye&&(ye=qe,te=Oe)}if(te<0)return-1;de=Kt[te],n.hide(de)}else Kt[rn++]=de,de>=Ot&&(Ot=de+1,n.mesh.count=Ot);return n.mesh.visible=!0,ti[de]=b,$n[de]=G,Ei[de]=ce,Fn[de]=0,qn[de]=0,In[de]=0,An[de]=0,Tn[de]=ge,ni[de]=Ue,W[de]=Y,Se[de]=.6,ft[de]=0,Et[de]=.14,dt[de]=.26,Ft[de]=.55,fn[de]=0,de}function zr(b,G,ce,ge,Ue){let Y=M.alloc();return Y<0?-1:(ae[ee++]=Y,Y>=Ae&&(Ae=Y+1,M.mesh.count=Ae),M.mesh.visible=!0,Fe[Y]=b,H[Y]=G,O[Y]=ce,J[Y]=0,me[Y]=0,Te[Y]=0,k[Y]=0,be[Y]=0,gt[Y]=0,_t[Y]=1,mt[Y]=0,R[Y]=0,A[Y]=0,y[Y]=0,K[Y]=ge,re[Y]=Ue,j[Y]=1,ve[Y]=1,Je[Y]=1,Rt[Y]=.32,ct[Y]=.33,Qe[Y]=.36,et[Y]=0,Y)}function Wr(b,G,ce,ge,Ue,Y,_e,de,ye){let te=r.alloc();if(te<0)return-1;Ct[ut++]=te,te>=tn&&(tn=te+1,r.mesh.count=tn),r.mesh.visible=!0,gn[te]=b,xn[te]=G,Mn[te]=ce,io[te]=0,wo[te]=ge,Zo[te]=Ue,Co[te]=Y,Po[te]=2.4,Lo[te]=1.6,go[te]=1;let Oe=0,Be=1,qe=0;(de>.9||de<-.9)&&(Oe=1,Be=0);let Z=Be*ye-qe*de,Dt=qe*_e-Oe*ye,Yt=Oe*de-Be*_e,pn=1/Math.sqrt(Z*Z+Dt*Dt+Yt*Yt);return Z*=pn,Dt*=pn,Yt*=pn,Yn[te]=Z,po[te]=Dt,pi[te]=Yt,jo[te]=de*Yt-ye*Dt,Da[te]=ye*Z-_e*Yt,Wn[te]=_e*Dt-de*Z,ho[te]=_e,mo[te]=de,yo[te]=ye,te}function e(b,G,ce,ge,Ue,Y,_e,de,ye){let te,Oe,Be,qe=i.world;if(xi&&qe&&qe.heightAt&&G-qe.heightAt(b,ce)<ge*.6+3)te=0,Oe=1,Be=0;else{te=Qo-b,Oe=Io-G,Be=No-ce;let Dt=Math.sqrt(te*te+Oe*Oe+Be*Be)||1;Li(),te=te/Dt+jn*.55,Oe=Oe/Dt+Zn*.55,Be=Be/Dt+Qn*.55;let Yt=Math.sqrt(te*te+Oe*Oe+Be*Be)||1;te/=Yt,Oe/=Yt,Be/=Yt}let Z=Wr(b,G,ce,Ue,ge*.25,ge,te,Oe,Be);Z<0||(Po[Z]=Y,Lo[Z]=_e,go[Z]=de,io[Z]=-(ye||0))}function d(b,G,ce){if(!b||(G=G>0?Math.min(G,40):1,Uo(b,0),ii>7e3))return;let ge=Math.sqrt(G),Ue=3.2*Math.pow(G,.85),Y=Oa(ii,220+30*G,2400)*c,_e=.85+.15*ge;Oo(ce),ea(b,Ue);let de=ki*.4,ye=un*.4,te=Vi*.4,Oe=b.x,Be=b.y,qe=b.z,Z=hi(Oe,Be,qe,.14+.025*G,Ue*.9,Ue*1.6);Z>=0&&(De[Z]=1,Tt[Z]=2,Ze[Z]=de,It[Z]=ye,rt[Z]=te,oi?(T[Z]=3.2+1.8*Di,C[Z]=3.2+1.8*Ui,I[Z]=3.2+1.8*Oi):(T[Z]=5,C[Z]=4.5,I[Z]=3.6)),Z=hi(Oe,Be,qe,.38*_e,Ue*.35,Ue*.75),Z>=0&&(Me[Z]=1,T[Z]=1,De[Z]=1,Ze[Z]=de,It[Z]=ye,rt[Z]=te,ze[Z]=2,S[Z]=-.12);let Dt=Math.max(3,Math.round((5+3*ge)*Math.max(.5,Y)));for(let At=0;At<Dt;At++){Li();let xt=Ue*.28*vi(),Gt=Ue*wt(1.1,2.6);if(Z=hi(Oe+jn*xt,Be+Zn*xt,qe+Qn*xt,wt(.5,.95)*_e,Ue*wt(.22,.4),Ue*wt(.55,.95)),Z<0)break;Me[Z]=1,T[Z]=wt(.45,.7),De[Z]=1,ze[Z]=3.5,S[Z]=-.15,Ze[Z]=jn*Gt+de,It[Z]=Zn*Gt+ye,rt[Z]=Qn*Gt+te,he[Z]=-wt(0,.05*ge)}if(oi)for(let At=0;At<3;At++){Li();let xt=Ue*wt(1.5,3);if(Z=hi(Oe,Be,qe,wt(.3,.5)*_e,Ue*.3,Ue*wt(.7,1)),Z<0)break;T[Z]=Di*2.6,C[Z]=Ui*2.6,I[Z]=Oi*2.6,De[Z]=1,Tt[Z]=2,ze[Z]=4,Ze[Z]=jn*xt+de,It[Z]=Zn*xt+ye,rt[Z]=Qn*xt+te}let Yt=Math.round((10+6*ge)*Y);for(let At=0;At<Yt;At++){Li();let xt=Ue*wt(3,9)*wt(.6,1.2);if(Z=hi(Oe,Be,qe,wt(.5,1.3)*_e,wt(.1,.22)*(.7+.3*ge),.06),Z<0)break;Me[Z]=2,T[Z]=wt(.7,1.2),ze[Z]=1.2,S[Z]=.55,F[Z]=.03,Ze[Z]=jn*xt+de,It[Z]=Zn*xt+ye+(xi?xt*.25:0),rt[Z]=Qn*xt+te}let pn=Math.round((3+2*ge)*Y*(xi?1:.6));for(let At=0;At<pn;At++){Li();let xt=Ue*.45*vi(),Gt=Fa(Oe+jn*xt,Be+Zn*xt,qe+Qn*xt,wt(1.8,3.2)*_e*(xi?1:.6),Ue*.35,Ue*wt(1.1,1.6),!0);if(Gt<0)break;let cn=Ue*wt(.3,.8);Fn[Gt]=jn*cn+de*.6,qn[Gt]=Zn*cn+ye*.6,In[Gt]=Qn*cn+te*.6,An[Gt]=-wt(.08,.28),Se[Gt]=1.2,ft[Gt]=xi?1.4:0,Et[Gt]=.1,dt[Gt]=wt(.18,.28),Ft[Gt]=xi?.72:.42,fn[Gt]=1}let yn=G>=4?Math.floor(G/2.5):0;for(let At=0;At<yn;At++){Li();let xt=Ue*wt(.4,1.1),Gt=Oe+jn*xt,cn=Be+Zn*xt,Nn=qe+Qn*xt,ai=wt(.12,.9),ri=Ue*wt(.35,.55);Z=hi(Gt,cn,Nn,.12,ri*.9,ri*1.5),Z>=0&&(he[Z]=-ai,De[Z]=1,Tt[Z]=2,T[Z]=5.5,C[Z]=4.8,I[Z]=3.8);for(let si=0;si<3;si++){Li();let li=ri*wt(1.2,2.4);if(Z=hi(Gt,cn,Nn,wt(.45,.8),ri*.3,ri*wt(.6,1)),Z<0)break;Me[Z]=1,T[Z]=wt(.55,.8),De[Z]=1,ze[Z]=3.5,S[Z]=-.15,he[Z]=-ai,Ze[Z]=jn*li,It[Z]=Zn*li,rt[Z]=Qn*li}for(let si=0;si<Math.round(5*Y);si++){Li();let li=ri*wt(4,9);if(Z=hi(Gt,cn,Nn,wt(.5,1.1),wt(.12,.25),.06),Z<0)break;Me[Z]=2,T[Z]=wt(.7,1.1),ze[Z]=1.2,S[Z]=.55,F[Z]=.03,he[Z]=-ai,Ze[Z]=jn*li,It[Z]=Zn*li,rt[Z]=Qn*li}}if(G>=2){let At=oi?2.2:0;e(Oe,Be,qe,Ue*3.2,.5+.04*G,oi?Di*At+.6:2.4,oi?Ui*At+.5:1.6,oi?Oi*At+.4:1,.02)}if(Ga.autoShake){let At=.2*ge/(1+ii/(25+12*G)*(ii/(25+12*G)));At>.03&&Fs(Math.min(.4,At))}}function u(b,G,ce,ge){if(!b||(Uo(b,20),ii>650||Ua&&ii>25))return;let Ue=Math.max(1,Math.round((ge>0?ge:8)*Oa(ii,60,650)*c)),Y=4,_e=2.8,de=1.3;Oo(ce),oi&&(Y=Di*3.6+.4,_e=Ui*3.6+.4,de=Oi*3.6+.4),ea(b,2);let ye=0,te=0,Oe=0,Be=!1;if(G&&(G.x||G.y||G.z)){let Z=Math.sqrt(G.x*G.x+G.y*G.y+G.z*G.z);ye=G.x/Z,te=G.y/Z,Oe=G.z/Z,Be=!0}for(let Z=0;Z<Ue;Z++){Li();let Dt=jn,Yt=Zn,pn=Qn;if(Be){Dt=ye+jn*.8,Yt=te+Zn*.8,pn=Oe+Qn*.8;let xt=Math.sqrt(Dt*Dt+Yt*Yt+pn*pn)||1;Dt/=xt,Yt/=xt,pn/=xt}let yn=wt(35,110),At=hi(b.x,b.y,b.z,wt(.12,.32),wt(.07,.14),.04);if(At<0)break;Ze[At]=Dt*yn,It[At]=Yt*yn,rt[At]=pn*yn,Mt[At]=ki,bt[At]=un,q[At]=Vi,ze[At]=2.5,S[At]=.5,F[At]=.032,T[At]=Y,C[At]=_e,I[At]=de}let qe=hi(b.x,b.y,b.z,.08,wt(.5,.8),1.3);qe>=0&&(T[qe]=Y*.7+.9,C[qe]=_e*.7+.9,I[qe]=de*.7+.9,Tt[qe]=2,Mt[qe]=ki,bt[qe]=un,q[qe]=Vi)}function m(b,G,ce,ge){if(!b||(Uo(b,30),ii>550||Ua&&ii>30))return;Oo(ce),oi||(Di=.4,Ui=.9,Oi=1),ge?(ki=ge.x,un=ge.y,Vi=ge.z):ea(b,3);let Ue=0,Y=0,_e=-1;if(G&&(G.x||G.y||G.z)){let ye=Math.sqrt(G.x*G.x+G.y*G.y+G.z*G.z);Ue=G.x/ye,Y=G.y/ye,_e=G.z/ye}let de=hi(b.x+Ue*.9,b.y+Y*.9,b.z+_e*.9,.065,.42,.3);de>=0&&(T[de]=Di*2.6+.7,C[de]=Ui*2.6+.7,I[de]=Oi*2.6+.7,z[de]=Ue,Le[de]=Y,Ne[de]=_e,Nt[de]=3.2,Mt[de]=ki,bt[de]=un,q[de]=Vi),de=hi(b.x,b.y,b.z,.05,.55,.25),de>=0&&(T[de]=Di*1.5+1.6,C[de]=Ui*1.5+1.6,I[de]=Oi*1.5+1.6,Tt[de]=2,Mt[de]=ki,bt[de]=un,q[de]=Vi)}function h(b,G){if(!b||(G=G>0?Math.min(G,30):1,Uo(b,0),ii>1600))return;let ce=G<1.5?1:2,ge=.8+.2*Math.sqrt(G);for(let Ue=0;Ue<ce;Ue++){Li();let Y=.3*G*vi(),_e=Fa(b.x+jn*Y,b.y+Zn*Y,b.z+Qn*Y,wt(1.6,2.6)*ge,.5*G,wt(1.6,2.2)*G,!0);if(_e<0)return;let de=.6*G;Fn[_e]=jn*de,qn[_e]=Zn*de,In[_e]=Qn*de,ft[_e]=xi?1.6:0,Se[_e]=.8,Et[_e]=wt(.12,.17),dt[_e]=wt(.22,.3),Ft[_e]=xi?.6:.4}}function p(b,G,ce,ge){if(!b||(Uo(b,0),ii>950))return;let Ue=Math.round((G>0?Math.min(G,60):6)*Oa(ii,150,950)*c),Y=ge>0?ge:1,_e=.32,de=.33,ye=.36;ce!=null&&(Oo(ce),oi&&(_e=.18+Di*.42,de=.18+Ui*.42,ye=.18+Oi*.42)),ea(b,4);for(let te=0;te<Ue;te++){Li();let Oe=zr(b.x,b.y,b.z,xi?wt(2.4,4):wt(3,5),wt(.25,.75)*Y);if(Oe<0)break;let Be=wt(10,34)*(.8+.2*Y);J[Oe]=jn*Be+ki*.5,me[Oe]=Zn*Be+un*.5+(xi?wt(6,14):0),Te[Oe]=Qn*Be+Vi*.5,Li();let qe=wt(2,10);mt[Oe]=jn*qe,R[Oe]=Zn*qe,A[Oe]=Qn*qe,Li();let Z=vi()*Math.PI,Dt=Math.sin(Z);k[Oe]=jn*Dt,be[Oe]=Zn*Dt,gt[Oe]=Qn*Dt,_t[Oe]=Math.cos(Z),j[Oe]=wt(.7,1.4),ve[Oe]=wt(.6,1.3),Je[Oe]=wt(.7,1.5);let Yt=wt(.75,1.15);Rt[Oe]=_e*Yt,ct[Oe]=de*Yt,Qe[Oe]=ye*Yt,et[Oe]=wt(.6,1)}}function g(b,G,ce){if(!b||(G=G>0?Math.min(G,40):1,Uo(b,0),ii>5e3))return;let ge=3.2*Math.pow(G,.85);Oo(ce);let Ue=oi?Di*2.6+.3:2.4,Y=oi?Ui*2.6+.3:1.6,_e=oi?Oi*2.6+.3:1;e(b.x,b.y,b.z,ge*3.4,.45+.05*G,Ue,Y,_e,0);let de=hi(b.x,b.y,b.z,.12,ge*.6,ge*1.1);de>=0&&(T[de]=Ue*.8,C[de]=Y*.8,I[de]=_e*.8,Tt[de]=2,De[de]=1)}let x=0,U=.45,B=new se;function oe(b,G){let ce=i.player,ge=ce&&ce.position?ce.position:b;if(!ge)return;b&&(b.x!==ge.x||b.y!==ge.y||b.z!==ge.z)?En.set(b.x-ge.x,b.y-ge.y,b.z-ge.z):G?En.set(-G.x,-G.y,-G.z):En.set(0,0,-1),En.lengthSq()<1e-8&&En.set(0,0,-1),ce&&ce.quaternion&&En.applyQuaternion(Ii.copy(ce.quaternion).invert());let Ue=ce&&ce.radius||2.6;En.x/=Ue*1.3,En.y/=Ue*.85,En.z/=Ue*1.6,En.normalize(),X.value.copy(En),Math.abs(En.y)<.9?pe.value.set(0,1,0).cross(En).normalize():pe.value.set(1,0,0).cross(En).normalize(),Q.value.copy(En).cross(pe.value),x=U,B.set(ge.x,ge.y,ge.z),ke.visible=!0,xe(),b&&u(b,G||null,6284287,5)}function xe(){let b=i.player,G=b&&b.radius||2.6;b&&b.position?ke.position.copy(b.position):ke.position.copy(B),b&&b.quaternion&&ke.quaternion.copy(b.quaternion),ke.scale.set(G*1.3,G*.85,G*1.6);let ce=x/U;L.value=ce*ce*1.15,fe.value=(1-ce)*1.7}let Ie=new WeakMap;function We(b,G){let ce=Ie.get(b);if(ce)return ce;let ge=b.position.clone();for(let Oe=b.parent;Oe&&Oe!==G;Oe=Oe.parent)ge.multiply(Oe.scale).applyQuaternion(Oe.quaternion).add(Oe.position);(!b.geometry||!b.geometry.boundingSphere)&&b.geometry&&b.geometry.computeBoundingSphere&&b.geometry.computeBoundingSphere();let Ue=b.geometry&&b.geometry.boundingSphere?b.geometry.boundingSphere.radius:.5,Y=.5,_e=1.4,de=2,ye=b.material,te=b.geometry&&b.geometry.getAttribute?b.geometry.getAttribute("color"):null;if(ye&&ye.vertexColors&&te){let Oe=-1;for(let Be=0;Be<te.count;Be++){let qe=te.getX(Be),Z=te.getY(Be),Dt=te.getZ(Be),Yt=qe+Z+Dt;Yt>Oe&&(Oe=Yt,Y=qe,_e=Z,de=Dt)}}else ye&&ye.color&&(Y=ye.color.r,_e=ye.color.g,de=ye.color.b);return ce={local:ge,sx:b.scale.x,sy:b.scale.y,sz:b.scale.z,size:Math.max(.15,Ue*Math.max(b.scale.x,b.scale.y)),r:Y,g:_e,b:de,ph:vi()*100,acc:vi()},Ie.set(b,ce),ce}function vt(b,G){if(!b||!b.userData)return;let ce=b.userData.engines;if(!ce)return;let ge=G>0?Math.min(G,2):0,Ue=i.time&&i.time.dt||1/60,Y=ce.length!==void 0?ce.length:1,_e=ge>.05&&b.visible!==!1&&a.live<dn*.7,de=0;if(_e){let te=b.position,Oe=te.x-Qo,Be=te.y-Io,qe=te.z-No,Z=Oe*Oe+Be*Be+qe*qe;Z>700*700?_e=!1:de=(8+14*ge)*(Z>62500?.35:1)*c}let ye=!b.parent||b.parent===t||b.parent.isScene;for(let te=0;te<Y;te++){let Oe=ce.length!==void 0?ce[te]:ce;if(!Oe||!Oe.scale)continue;let Be=We(Oe,b),qe=1+.07*Math.sin(Kn*41+Be.ph)+.05*Math.sin(Kn*67.3+Be.ph*1.7),Z=(.7+.35*ge)*qe,Dt=(.55+1.1*ge)*qe;if(Oe.scale.set(Be.sx*Z,Be.sy*Z,Be.sz*Dt),!!_e)for(Be.acc+=Ue*de;Be.acc>=1;){Be.acc-=1,ye?En.copy(Be.local).multiply(b.scale).applyQuaternion(b.quaternion).add(b.position):En.copy(Be.local).applyMatrix4(b.matrixWorld),Ii.copy(b.quaternion);let Yt=2*(Ii.x*Ii.z+Ii.w*Ii.y),pn=2*(Ii.y*Ii.z-Ii.w*Ii.x),yn=1-2*(Ii.x*Ii.x+Ii.y*Ii.y);Li();let At=Be.size*.3,xt=hi(En.x+jn*At,En.y+Zn*At,En.z+Qn*At,wt(.25,.4),Be.size*wt(.6,.9),Be.size*.12);if(xt<0){Be.acc=0;break}let Gt=4+8*ge;Ze[xt]=Yt*Gt,It[xt]=pn*Gt,rt[xt]=yn*Gt,ze[xt]=2;let cn=.32*Math.min(1,ge);T[xt]=Be.r*cn,C[xt]=Be.g*cn,I[xt]=Be.b*cn}}}let Bt=0,Pt=0,on=0,qt=0,yt=0,_n=0;function Hn(b){Bt=b>0?Math.min(1,b):0}function ta(b){let G=b>0?Math.min(1,b):0;G>=.97&&on<.97?yt=Math.max(yt,1):G===0&&_n>.8&&(yt=Math.max(yt,.55)),G===0?_n=0:_n=Math.max(_n,G),on=G}function Ha(b,G){b?(Oo(b),oi&&V.value.setRGB(Di*2,Ui*2,Oi*2)):V.value.setRGB(1.5,1.75,2.3),yt=Math.max(yt,G>0?G:1)}let ro=0,mr=new se,Ba=new se;function Fs(b){b>0&&(ro=Math.min(1,ro+b))}function Nc(b,G){if(G&&G!==i&&(i=G),!(b>0))return;b>.1&&(b=.1),Kn+=b,vo();let ce=i.world;_o=oo=ao=0,ce&&ce.gravityAt&&(En.set(Qo,Io,No),ce.gravityAt(En,En),_o=En.x||0,oo=En.y||0,ao=En.z||0),xi=_o*_o+oo*oo+ao*ao>.25,Dc(b),Uc(b),Oc(b,ce),Fc(b),Hc(b),Bc(b),Gc(b),Mi.glow=je,Mi.smoke=rn,Mi.debris=ee,Mi.rings=ut,Mi.shield=ke.visible,Mi.veil=Ee.visible}function Dc(b){let G=_o*b,ce=oo*b,ge=ao*b,Ue=Pe,Y=ie,_e=0;for(let de=je-1;de>=0;de--){let ye=ht[de],te=he[ye]+b;if(he[ye]=te,te<0){ye>=_e&&(_e=ye+1);continue}let Oe=He[ye];if(te>=Oe){a.free(ye),ht[de]=ht[--je];continue}ye>=_e&&(_e=ye+1);let Be=te/Oe,qe=Ze[ye],Z=It[ye],Dt=rt[ye],Yt=ze[ye];if(Yt!==0){let hn=1/(1+Yt*b);qe*=hn,Z*=hn,Dt*=hn}let pn=S[ye];pn!==0&&(qe+=G*pn,Z+=ce*pn,Dt+=ge*pn),Ze[ye]=qe,It[ye]=Z,rt[ye]=Dt;let yn=Ve[ye]+=(qe+Mt[ye])*b,At=Ce[ye]+=(Z+bt[ye])*b,xt=Qt[ye]+=(Dt+q[ye])*b,Gt=Be;if(De[ye]===1){let hn=1-Be;Gt=1-hn*hn*hn}let Nn=le[ye]+(Xe[ye]-le[ye])*Gt,ai=ye*3,ri=Me[ye];if(ri===0){let hn=1-Be,Si=Tt[ye],ci=Si===1?hn:Si===2?hn*hn:hn*hn*hn;Y[ai]=T[ye]*ci,Y[ai+1]=C[ye]*ci,Y[ai+2]=I[ye]*ci}else{let hn=ri===1?wd:Cd,Si=(Be*(ds-1)|0)*3,ci=T[ye];Y[ai]=hn[Si]*ci,Y[ai+1]=hn[Si+1]*ci,Y[ai+2]=hn[Si+2]*ci}let si=ye*16,li=F[ye];if(li!==0){let hn=qe*qe+Z*Z+Dt*Dt;if(hn>1e-6){let Si=Math.sqrt(hn),ci=1/Si;Al(Ue,si,yn,At,xt,qe*ci,Z*ci,Dt*ci,Nn,Nn+Si*li)}else us(Ue,si,yn,At,xt,Nn)}else Nt[ye]!==0?Al(Ue,si,yn,At,xt,z[ye],Le[ye],Ne[ye],Nn,Nn*Nt[ye]):us(Ue,si,yn,At,xt,Nn)}Ke=_e,Fo(a,je,_e)}function Uc(b){let G=Vt,ce=v,ge=0;for(let Ue=rn-1;Ue>=0;Ue--){let Y=Kt[Ue],_e=An[Y]+b;if(An[Y]=_e,_e<0){Y>=ge&&(ge=Y+1);continue}let de=Tn[Y];if(_e>=de){n.free(Y),Kt[Ue]=Kt[--rn];continue}Y>=ge&&(ge=Y+1);let ye=_e/de,te=1/(1+Se[Y]*b),Oe=Fn[Y]*te,Be=qn[Y]*te,qe=In[Y]*te,Z=ft[Y];if(Z!==0){let cn=.25*Z*b;Oe-=_o*cn,Be-=oo*cn,qe-=ao*cn}Fn[Y]=Oe,qn[Y]=Be,In[Y]=qe;let Dt=ti[Y]+=Oe*b,Yt=$n[Y]+=Be*b,pn=Ei[Y]+=qe*b,yn=1-ye,At=1-yn*yn;us(G,Y*16,Dt,Yt,pn,ni[Y]+(W[Y]-ni[Y])*At);let xt=Y*3,Gt=fn[Y]*(ye<.22?1-ye/.22:0);ce[xt]=Et[Y]+(dt[Y]-Et[Y])*ye,ce[xt+1]=Ft[Y]*(ye<.1?ye*10:1)*yn*Math.sqrt(yn),ce[xt+2]=Gt*Gt}Ot=ge,Fo(n,rn,ge)}function Oc(b,G){let ce=N,ge=$,Ue=xi&&G&&G.heightAt,Y=G&&G.hazardLevel!==null&&G.hazardLevel!==void 0?G.hazardLevel:-1/0,_e=1/(1+(xi?.5:.15)*b),de=0;for(let ye=ee-1;ye>=0;ye--){let te=ae[ye],Oe=y[te]+b;y[te]=Oe;let Be=K[te];if(Oe>=Be){M.free(te),ae[ye]=ae[--ee];continue}let qe=(J[te]+_o*b)*_e,Z=(me[te]+oo*b)*_e,Dt=(Te[te]+ao*b)*_e,Yt=Fe[te]+qe*b,pn=H[te]+Z*b,yn=O[te]+Dt*b,At=re[te];if(Ue){let Qs=G.heightAt(Yt,yn)+At*.4;pn<Qs&&(pn=Qs,Z<0&&(Z=-Z*.35),qe*=.6,Dt*=.6,mt[te]*=.7,R[te]*=.7,A[te]*=.7)}if(pn<Y){M.free(te),ae[ye]=ae[--ee];continue}te>=de&&(de=te+1),J[te]=qe,me[te]=Z,Te[te]=Dt,Fe[te]=Yt,H[te]=pn,O[te]=yn;let xt=k[te],Gt=be[te],cn=gt[te],Nn=_t[te],ai=mt[te]*.5*b,ri=R[te]*.5*b,si=A[te]*.5*b,li=xt+ai*Nn+ri*cn-si*Gt,hn=Gt+ri*Nn+si*xt-ai*cn,Si=cn+si*Nn+ai*Gt-ri*xt,ci=Nn-ai*xt-ri*Gt-si*cn,la=1/Math.sqrt(li*li+hn*hn+Si*Si+ci*ci);xt=li*la,Gt=hn*la,cn=Si*la,Nn=ci*la,k[te]=xt,be[te]=Gt,gt[te]=cn,_t[te]=Nn;let Bs=Oe/Be,Vc=Bs>.75?(1-Bs)*4:1,Xr=At*Vc,qr=Xr*j[te],Yr=Xr*ve[te],Kr=Xr*Je[te],Gs=xt+xt,jr=Gt+Gt,gr=cn+cn,ks=xt*Gs,Vs=xt*jr,zs=xt*gr,Ws=Gt*jr,Xs=Gt*gr,qs=cn*gr,Ys=Nn*Gs,Ks=Nn*jr,js=Nn*gr,mi=te*16;ce[mi]=(1-(Ws+qs))*qr,ce[mi+1]=(Vs+js)*qr,ce[mi+2]=(zs-Ks)*qr,ce[mi+3]=0,ce[mi+4]=(Vs-js)*Yr,ce[mi+5]=(1-(ks+qs))*Yr,ce[mi+6]=(Xs+Ys)*Yr,ce[mi+7]=0,ce[mi+8]=(zs+Ks)*Kr,ce[mi+9]=(Xs-Ys)*Kr,ce[mi+10]=(1-(ks+Ws))*Kr,ce[mi+11]=0,ce[mi+12]=Yt,ce[mi+13]=pn,ce[mi+14]=yn,ce[mi+15]=1;let Zs=Oe<1.1?1-Oe/1.1:0,Zr=et[te]*Zs*Zs,Qr=te*3;ge[Qr]=Rt[te]+Zr*3.2,ge[Qr+1]=ct[te]+Zr*1.15,ge[Qr+2]=Qe[te]+Zr*.3}Ae=de,Fo(M,ee,de)}function Fc(b){let G=st,ce=tt,ge=0;for(let Ue=ut-1;Ue>=0;Ue--){let Y=Ct[Ue],_e=io[Y]+b;if(io[Y]=_e,_e<0){Y>=ge&&(ge=Y+1);continue}let de=wo[Y];if(_e>=de){r.free(Y),Ct[Ue]=Ct[--ut];continue}Y>=ge&&(ge=Y+1);let ye=_e/de,te=1-ye,Oe=1-te*te*te,Be=Zo[Y]+(Co[Y]-Zo[Y])*Oe,qe=Y*16;G[qe]=Yn[Y]*Be,G[qe+1]=po[Y]*Be,G[qe+2]=pi[Y]*Be,G[qe+3]=0,G[qe+4]=jo[Y]*Be,G[qe+5]=Da[Y]*Be,G[qe+6]=Wn[Y]*Be,G[qe+7]=0,G[qe+8]=ho[Y]*Be,G[qe+9]=mo[Y]*Be,G[qe+10]=yo[Y]*Be,G[qe+11]=0,G[qe+12]=gn[Y],G[qe+13]=xn[Y],G[qe+14]=Mn[Y],G[qe+15]=1;let Z=te*te,Dt=Y*3;ce[Dt]=Po[Y]*Z,ce[Dt+1]=Lo[Y]*Z,ce[Dt+2]=go[Y]*Z}tn=ge,Fo(r,ut,ge)}function Fo(b,G,ce){let ge=b.mesh;ge.count=Math.max(1,ce),ge.visible=G>0,G>0&&(b.dirtyM=!0,b.dirtyC=!0),b.dirtyM&&yl(ge.instanceMatrix,ce,16),b.dirtyC&&yl(ge.instanceColor,ce,3),b.commit()}function Hc(b){if(x<=0){ke.visible=!1;return}if(x-=b,x<=0){x=0,ke.visible=!1,L.value=0;return}xe()}function Bc(b){let G=1-Math.exp(-b*10);Pt+=(Bt-Pt)*G,Pt<.002&&Bt===0&&(Pt=0),qt+=(on-qt)*G,qt<.002&&on===0&&(qt=0),yt*=Math.exp(-b*3.2),yt<.004&&(yt=0);let ce=Pt>0||qt>0||yt>0;if(Ee.visible=ce,!ce){Lt.value=0,Xt.value=0;return}Ye.value=Kn,lt.value=Pt,at.value=qt,Ut.value=yt,Wt.value=.82+.12*Math.sin(Kn*37)*Math.sin(Kn*23.7)+.1*vi(),Lt.value+=b*(70+150*Pt)/63,Xt.value+=b*(30+1900*qt*qt)/430,Ge.value=3+9*Pt,ot.value=.05+.05*Pt,ue.value=1.5+110*qt*qt,pt.value=.035+.1*qt}function Gc(b){ro=Math.max(0,ro-b*1.25);let G=Math.max(Pt*.34,qt*qt*.26),ce=Math.max(ro,G),ge=ce*ce;if(ge<=0){mr.set(0,0,0),Ba.set(0,0,0),Ga.shakeRoll=0;return}let Ue=Math.sin(Kn*23.1+.3)*.6+Math.sin(Kn*37.7+1.9)*.4,Y=Math.sin(Kn*26.3+4.1)*.6+Math.sin(Kn*41.9+.7)*.4,_e=Math.sin(Kn*21.7+2.6)*.6+Math.sin(Kn*33.1+5.3)*.4,de=Math.sin(Kn*19.3+3.3)*.6+Math.sin(Kn*29.9+1.1)*.4,ye=Math.sin(Kn*24.9+5.9)*.6+Math.sin(Kn*35.3+2.2)*.4;mr.set(Ue*.7*ge,Y*.7*ge,_e*.7*ge),Ba.set(de*.035*ge,ye*.035*ge,Ue*.07*ge),Ga.shakeRoll=Ba.z}function Hs(){for(let b=0;b<je;b++)a.free(ht[b]);for(let b=0;b<rn;b++)n.free(Kt[b]);for(let b=0;b<ee;b++)M.free(ae[b]);for(let b=0;b<ut;b++)r.free(Ct[b]);je=rn=ee=ut=0,Ke=Ot=Ae=tn=0,Fo(a,0,0),Fo(n,0,0),Fo(M,0,0),Fo(r,0,0),x=0,ke.visible=!1,L.value=0,ro=0,mr.set(0,0,0),Ba.set(0,0,0),Ga.shakeRoll=0,Mi.glow=Mi.smoke=Mi.debris=Mi.rings=0,Mi.shield=!1}function kc(){Hs(),a.dispose(),n.dispose(),M.dispose(),r.dispose(),s.remove(ke),o.remove(Ee),t.remove(s),ke.geometry.dispose(),Ee.geometry.dispose(),f.dispose(),l.dispose(),_.dispose(),E.dispose(),w.dispose(),Re.dispose(),ne.dispose(),we.dispose()}let Ga={explosion:d,sparks:u,muzzle:m,smoke:h,debris:p,shockwave:g,shieldHit:oe,engineGlow:vt,reentry:Hn,hyperspace:ta,flash:Ha,shake:Fs,shakeOffset:mr,shakeRoll:0,shakeRot:Ba,update:Nc,clear:Hs,dispose:kc,autoShake:!0,counts:Mi,get live(){return je+rn+ee+ut},get trauma(){return ro},get reentryLevel(){return Pt},get hyperspaceLevel(){return qt},_meshes:[a.mesh,n.mesh,M.mesh,r.mesh,ke,Ee]};return Ga}var Pn=300,Un=40,ps=64,Ud=14,Od=2.4,Fd=.12,Hd=.25,Bd=Math.cos(40*Math.PI/180),Gd=.065,kd=1400*1400,Vd=1.6,zd=1.7,Wd=.5;function to(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function Cl(i,t,o,c){let s=i.attributes.position,f=i.attributes.color;for(let l=0;l<s.count;l++){let a=Math.pow(1-zt((s.getZ(l)-t)/(o-t),0,1),c);f.setXYZ(l,f.getX(l)*a,f.getY(l)*a,f.getZ(l)*a)}return i}var So=(i,t)=>new so(i,t);function Xd(){let i=new Wa([So(0,-.5),So(.075,-.3),So(.11,.25),So(.06,.44),So(0,.5)],6);i.rotateX(Math.PI/2);let t=new Wa([So(0,-.62),So(.22,-.2),So(.3,.2),So(0,.64)],6);return t.rotateX(Math.PI/2),Rn([to(i,1.45,1.45,1.45),to(t,.3,.3,.3)])}function qd(){let i=[],t=new Cn(.15,.15,1.5,8);t.rotateX(Math.PI/2),i.push(to(t,.86,.88,.92));let o=new qi(.15,.46,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.98),i.push(to(o,.95,.35,.12));let c=new Cn(.162,.162,.16,8);c.rotateX(Math.PI/2),c.translate(0,0,-.4),i.push(to(c,.95,.35,.12));let s=new Xi(.62,.035,.34);s.translate(0,0,.58);let f=new Xi(.035,.62,.34);f.translate(0,0,.58),i.push(to(s,.4,.42,.46),to(f,.4,.42,.46));let l=new Cn(.15,.11,.14,8);return l.rotateX(Math.PI/2),l.translate(0,0,.82),i.push(to(l,.2,.2,.22)),Rn(i)}function Yd(){let i=new qi(.34,1,8,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new qi(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let o=new Pi(.3,0);return o.translate(0,0,.04),Rn([Cl(to(i,.55,.55,.55),0,1,1.4),Cl(to(t,1.3,1.3,1.3),0,.7,1.1),to(o,1.1,1.1,1.1)])}function B_(i){let t=i.scene,o={vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,fog:!1},c=new _i(Xd(),new Wi(o),Pn,{colors:!0,parent:t,name:"bolts"}),s=new _i(qd(),new qa({vertexColors:!0,metalness:.35,roughness:.45}),Un,{colors:!0,parent:t,name:"missiles"}),f=new Wi(Object.assign({side:Ti},o)),l=new _i(Yd(),f,Un,{colors:!0,parent:t,name:"missileTails"}),a=new Float64Array(Pn*3),_=new Float64Array(Pn*3),n=new Float64Array(Pn*3),E=new Float64Array(Pn*3),M=new Float64Array(Pn*4),w=new Float64Array(Pn),r=new Float64Array(Pn),L=new Float64Array(Pn),fe=new Float64Array(Pn),X=new Float64Array(Pn),pe=new Float64Array(Pn),Q=new Float64Array(Pn),D=new Float64Array(Pn),Re=new Uint8Array(Pn),we=new Uint8Array(Pn),ke=new Uint8Array(Pn),lt=new Uint8Array(Pn),at=new Array(Pn).fill(null),Ut=new Int32Array(Pn),Ye=0,Wt=new Array(Pn).fill(null),Lt=new Array(Pn).fill(null),Xt=new Int32Array(Pn),Ge=0,ue=new Float64Array(Un*3),ot=new Float64Array(Un*3),pt=new Float64Array(Un*3),kt=new Float64Array(Un),V=new Float64Array(Un),ne=new Float64Array(Un),Ee=new Float64Array(Un),P=new Float64Array(Un),Pe=new Float64Array(Un),ie=new Float64Array(Un),ht=new Float64Array(Un),je=new Float64Array(Un),Ke=new Float64Array(Un),Ve=new Int32Array(Un),Ce=new Uint8Array(Un),Qt=new Uint8Array(Un),Ze=new Uint8Array(Un),It=new Array(Un).fill(null),rt=new Array(Un).fill(null),Mt=new Int32Array(Un),bt=0,q=0,he=new se,He=new se,le=new se,Xe=new se,ze=new se,S=new se,T=new se,C=new se,I=new Dn,F={x:0,y:0,z:0},z={x:0,y:0,z:0},Le={x:0,y:0,z:0},Ne={dist:0,point:new se,normal:new se,ref:null},Nt=new se,Me=new se(0,0,1),De=new se(0,0,-1),Tt=new Array(ps).fill(null),Vt=new Float64Array(ps),v={},Kt=new nt(.35,2.4,3.2),rn=new nt(3.4,.55,.45),Ot=[new nt(.7,2.3,3),new nt(1.7,1.6,3.6),new nt(3,1,.45)],ti=new nt(3.2,1.6,.6),$n=new nt(3.3,.8,.4),Ei=new nt(3.1,1.9,.85),Fn=new nt(3.4,.65,.35),qn=new nt(1,1,1),In=new nt(1,.55,.5),An=0,Tn=0,ni=0;function W(H,O,J,me){let Te=O.x-H.x,k=O.y-H.y,be=O.z-H.z,gt=Math.sqrt(Te*Te+k*k+be*be);if(gt<1e-9)return 0;let _t=J.x-H.x,mt=J.y-H.y,R=J.z-H.z,A=(_t*Te+mt*k+R*be)/gt,y=_t*_t+mt*mt+R*R-me*me;if(y<=0)return 0;let K=A*A-y,re=K>0?A-Math.sqrt(K):A;return re<0?0:re>gt?gt:re}function Se(H,O,J,me,Te,k,be,gt){let _t=H*me+O*Te+J*k,mt=Math.cos(be);if(_t>=mt)return gt.set(me,Te,k);let R=me-H*_t,A=Te-O*_t,y=k-J*_t,K=Math.sqrt(R*R+A*A+y*y);K<1e-6&&(Math.abs(O)<.9?(R=-J,A=0,y=H):(R=0,A=J,y=-O),K=Math.sqrt(R*R+A*A+y*y)||1);let re=Math.sin(be);return gt.set(H*mt+R/K*re,O*mt+A/K*re,J*mt+y/K*re)}function ft(H){let O=H*3,J=H*4,me=Math.min(X[H],pe[H]*r[H]+.9),Te=.5*me/(pe[H]||1);he.set(a[O]-E[O]*Te,a[O+1]-E[O+1]*Te,a[O+2]-E[O+2]*Te),I.set(M[J],M[J+1],M[J+2],M[J+3]),Xe.set(fe[H],fe[H],me),c.setTransform(H,he,I,Xe)}function Et(H,O,J,me){le.set(O,J,me),I.setFromUnitVectors(Me,le);let Te=H*4;M[Te]=I.x,M[Te+1]=I.y,M[Te+2]=I.z,M[Te+3]=I.w}function dt(H){let O=Xt[H];if(c.free(O),Wt[O]=null,Lt[O]=null,at[O]=null,lt[O]=0,Re[O]===0&&Q[O]>0){for(let J=0;J<Ye;J++)if(Ut[J]===O){Ut[J]=Ut[--Ye];break}}ke[O]=0,Q[O]=0,Xt[H]=Xt[--Ge]}function Ft(H){let O=H*3;le.set(pt[O],pt[O+1],pt[O+2]),I.setFromUnitVectors(De,le),he.set(ue[O],ue[O+1],ue[O+2]),s.setTransform(H,he,I,1);let J=.85+.3*Math.abs(Math.sin(Pe[H]*61+H*1.7)),me=(1.6+1.6*zt(kt[H]/300,0,1))*J;he.set(ue[O]-pt[O]*.9,ue[O+1]-pt[O+1]*.9,ue[O+2]-pt[O+2]*.9),Xe.set(1,1,me),l.setTransform(Ve[H],he,I,Xe)}function fn(H){let O=Mt[H];s.free(O),l.free(Ve[O]),It[O]=null,rt[O]=null,Mt[H]=Mt[--bt]}function N(H,O,J,me){if(!O||!J)return-1;me=me||v;let Te=H==="player",k=c.alloc();if(k<0){let y=-1,K=1/0;for(let re=0;re<Ge;re++){let j=Xt[re];w[j]<K&&(K=w[j],y=j)}if(y<0)return-1;if(k=y,Re[k]===0&&Q[k]>0){for(let re=0;re<Ye;re++)if(Ut[re]===k){Ut[re]=Ut[--Ye];break}}}else Xt[Ge++]=k;let be=J.x,gt=J.y,_t=J.z,mt=Math.sqrt(be*be+gt*gt+_t*_t);mt<1e-9?(be=0,gt=0,_t=-1):(be/=mt,gt/=mt,_t/=mt);let R=me.speed>0?me.speed:Te?450:280,A=k*3;return a[A]=_[A]=n[A]=O.x,a[A+1]=_[A+1]=n[A+1]=O.y,a[A+2]=_[A+2]=n[A+2]=O.z,E[A]=be*R,E[A+1]=gt*R,E[A+2]=_t*R,pe[k]=R,w[k]=me.life>0?me.life:Te?1.7:2.6,r[k]=0,D[k]=0,L[k]=me.damage!=null?me.damage:Te?10:8,fe[k]=me.size>0?me.size:1,X[k]=zt(R*.011,1.4,6.5)*(.7+.3*fe[k]),Q[k]=me.homing>0?Math.min(1,me.homing):0,Lt[k]=Q[k]>0&&me.target?me.target:null,Wt[k]=H||null,Re[k]=Te?1:0,we[k]=Te?fe[k]>1.2?1:0:2,ke[k]=0,at[k]=null,lt[k]=Te&&i.gear?Math.min(8,i.gear.K.pierce|0):0,!Te&&Q[k]>0&&(Ut[Ye++]=k),c.setColor(k,me.color||(Te?Kt:rn)),k>=c.mesh.count&&(c.mesh.count=k+1),Et(k,be,gt,_t),ft(k),k}function $(H,O,J,me,Te){if(!O||!J)return-1;Te=Te||v;let k=s.alloc();if(k<0)return-1;let be=l.alloc();if(be<0)return s.free(k),-1;let gt=H==="player",_t=J.x,mt=J.y,R=J.z,A=Math.sqrt(_t*_t+mt*mt+R*R);A<1e-9?(_t=0,mt=0,R=-1):(_t/=A,mt/=A,R/=A);let y=k*3;return ue[y]=ot[y]=O.x,ue[y+1]=ot[y+1]=O.y,ue[y+2]=ot[y+2]=O.z,pt[y]=_t,pt[y+1]=mt,pt[y+2]=R,kt[k]=Te.speed>0?Te.speed:gt?120:90,V[k]=Te.maxSpeed>0?Te.maxSpeed:gt?330:230,ne[k]=Te.accel>0?Te.accel:280,Ee[k]=Te.turnRate>0?Te.turnRate:gt?3.3:1.9,P[k]=Te.life>0?Te.life:gt?4.5:6,ie[k]=Te.damage!=null?Te.damage:gt?60:22,ht[k]=Te.splash>0?Te.splash:gt?16:10,Pe[k]=0,je[k]=0,Ke[k]=0,It[k]=H||null,rt[k]=me&&me.position?me:null,Qt[k]=rt[k]?1:0,Ce[k]=gt?1:0,Ze[k]=0,Ve[k]=be,s.setColor(k,gt?qn:In),l.setColor(be,Te.color||(gt?Ei:Fn)),Mt[bt++]=k,k>=s.mesh.count&&(s.mesh.count=k+1),be>=l.mesh.count&&(l.mesh.count=be+1),Ft(k),i.audio&&i.audio.play("missile"),k}function ae(H,O,J,me,Te,k,be){let gt=be.world,_t=be.fx,mt=be.enemies,R=be.player,A=ie[H],y=ht[H],K=Ce[H]===1;if(C.set(O,J,me),_t&&_t.explosion&&_t.explosion(C,K?1.15:1,K?ti:$n),Tn<=0&&be.audio&&(be.audio.play("explosionS"),Tn=.05),K){k!=null&&gt&&gt.hitObstacle&&gt.hitObstacle(k,A,C);let re=mt&&mt.list,j=0;if(re)for(let ve=0;ve<re.length&&j<ps;ve++){let Je=re[ve];if(!Je||Je.alive===!1||!Je.position)continue;if(Je===Te){Tt[j]=Je,Vt[j++]=A;continue}let Rt=Je.position.x-O,ct=Je.position.y-J,Qe=Je.position.z-me,et=Math.sqrt(Rt*Rt+ct*ct+Qe*Qe)-(Je.radius||2);et<y&&(Tt[j]=Je,Vt[j++]=A*.6*(1-Math.max(0,et)/y))}for(let ve=0;ve<j;ve++)mt.damage&&mt.damage(Tt[ve],Vt[ve],C,"player"),Tt[ve]=null;be.gear&&be.gear.onMissileExplode(C,A,y)}else if(R&&R.alive!==!1&&R.position&&R.damage){if(be.gear&&(be.gear.incomingKind="missile"),Te===R)R.damage(A,C,It[H]);else{let re=R.position.x-O,j=R.position.y-J,ve=R.position.z-me,Je=Math.sqrt(re*re+j*j+ve*ve)-(R.radius||2.6);Je<y&&R.damage(A*.6*(1-Math.max(0,Je)/y),C,It[H])}be.gear&&(be.gear.incomingKind=null)}}function ee(H,O){if(O=O||i,!(H>0))return;ni++,An-=H,Tn-=H;let J=O.world,me=O.player,Te=O.enemies,k=O.fx,be=Te&&Te.list,gt=!!(J&&J.raycast),_t=!!(me&&me.alive!==!1&&me.position),mt=O.camera?O.camera.position:null;for(let R=0;R<Ge;){let A=Xt[R],y=A*3;if(ke[A]){dt(R);continue}if(w[A]-=H,r[A]+=H,Q[A]>0){let ct=Lt[A];if(ct&&ct.alive!==!1&&ct.position){let Qe=pe[A],et=E[y]/Qe,st=E[y+1]/Qe,tt=E[y+2]/Qe,Ct=ct.position.x-a[y],ut=ct.position.y-a[y+1],tn=ct.position.z-a[y+2],gn=Math.sqrt(Ct*Ct+ut*ut+tn*tn);gn>.001&&(Ct/=gn,ut/=gn,tn/=gn,et*Ct+st*ut+tt*tn<.2?Lt[A]=null:(Se(et,st,tt,Ct,ut,tn,Q[A]*Od*H,le),E[y]=le.x*Qe,E[y+1]=le.y*Qe,E[y+2]=le.z*Qe,Et(A,le.x,le.y,le.z)))}else Lt[A]=null}_[y]=a[y],_[y+1]=a[y+1],_[y+2]=a[y+2],a[y]+=E[y]*H,a[y+1]+=E[y+1]*H,a[y+2]+=E[y+2]*H,D[A]+=pe[A]*H,F.x=_[y],F.y=_[y+1],F.z=_[y+2],z.x=a[y],z.y=a[y+1],z.z=a[y+2];let K=.35*fe[A],re=0,j=1/0,ve=null,Je=-1;if(Re[A]===1){if(be)for(let Qe=0;Qe<be.length;Qe++){let et=be[Qe];if(!et||et.alive===!1||!et.position||et===at[A])continue;let st=(et.radius||2)+K;if(Mo(F,z,et.position)<=st*st){let tt=W(F,z,et.position,st);tt<j&&(j=tt,ve=et,re=1)}}for(let Qe=0;Qe<bt;Qe++){let et=Mt[Qe];if(Ce[et]===1)continue;Le.x=ue[et*3],Le.y=ue[et*3+1],Le.z=ue[et*3+2];let st=zd+K;if(Mo(F,z,Le)<=st*st){let tt=W(F,z,Le,st);tt<j&&(j=tt,Je=et,ve=null,re=4)}}for(let Qe=0;Qe<Ye;Qe++){let et=Ut[Qe];if(ke[et])continue;Le.x=a[et*3],Le.y=a[et*3+1],Le.z=a[et*3+2];let st=fe[et]*Wd+K;if(Mo(F,z,Le)<=st*st){let tt=W(F,z,Le,st);tt<j&&(j=tt,Je=et,ve=null,re=5)}}let ct=O.shootables;if(ct)for(let Qe=0;Qe<ct.length;Qe++){let et=ct[Qe];if(!et.alive)continue;let st=et.radius+K;if(Mo(F,z,et.position)<=st*st){let tt=W(F,z,et.position,st);tt<j&&(j=tt,ve=et,Je=-1,re=6)}}}else if(_t){let ct=(me.radius||2.6)+K;Mo(F,z,me.position)<=ct*ct&&(j=W(F,z,me.position,ct),re=2)}if(Re[A]!==1&&O.friendlies){let ct=O.friendlies;for(let Qe=0;Qe<ct.length;Qe++){let et=ct[Qe];if(!et.alive)continue;let st=(et.radius||6)+K;if(Mo(F,z,et.position)<=st*st){let tt=W(F,z,et.position,st);tt<j&&(j=tt,ve=et,re=7)}}}let Rt=w[A]<=0;if(gt&&(re!==0||Rt||D[A]>=Ud)){let ct=n[y],Qe=n[y+1],et=n[y+2],st=z.x-ct,tt=z.y-Qe,Ct=z.z-et,ut=Math.sqrt(st*st+tt*tt+Ct*Ct);if(ut>1e-6&&(He.set(ct,Qe,et),le.set(st/ut,tt/ut,Ct/ut),Ne.ref=null,J.raycast(He,le,ut,Ne))){let tn=!0;if(re!==0){let gn=pe[A]*H||1,xn=F.x+(z.x-F.x)*j/gn-ct,Mn=F.y+(z.y-F.y)*j/gn-Qe,Yn=F.z+(z.z-F.z)*j/gn-et;tn=Ne.dist*Ne.dist<xn*xn+Mn*Mn+Yn*Yn}tn&&(re=3)}n[y]=z.x,n[y+1]=z.y,n[y+2]=z.z,D[A]=0}if(re!==0){let ct=Ot[we[A]];if(re===3)Re[A]===1&&Ne.ref!=null&&J.hitObstacle&&J.hitObstacle(Ne.ref,L[A],Ne.point),Re[A]===1&&O.gear&&O.gear.onBoltWorld(Ne.point,L[A]),k&&k.sparks&&k.sparks(Ne.point,Ne.normal,ct,4);else{let Qe=Math.sqrt((z.x-F.x)**2+(z.y-F.y)**2+(z.z-F.z)**2)||1,et=j/Qe;if(S.set(F.x+(z.x-F.x)*et,F.y+(z.y-F.y)*et,F.z+(z.z-F.z)*et),re===1){ze.subVectors(S,ve.position),ze.lengthSq()<1e-8&&ze.set(-E[y],-E[y+1],-E[y+2]),ze.normalize();let st=O.gear?O.gear.onBoltHit(ve,L[A],S):L[A];if(Re[A]===1&&O.stats&&(O.stats.hits=(O.stats.hits|0)+1),Te.damage&&Te.damage(ve,st,S,"player"),k&&k.sparks&&k.sparks(S,ze,ct,5),An<=0&&O.audio&&(O.audio.play("hit"),An=.06),lt[A]>0){lt[A]--,at[A]=ve,ft(A),R++;continue}}else if(re===2){let st=Wt[A];st&&st.position?He.copy(st.position):He.set(z.x-E[y]*.5,z.y-E[y+1]*.5,z.z-E[y+2]*.5),me.damage&&me.damage(L[A],He,st)}else if(re===7)ve.hit(L[A],S),k&&k.sparks&&k.sparks(S,null,ct,5);else if(re===6)ve.hit(L[A],S),O.stats&&(O.stats.hits=(O.stats.hits|0)+1),k&&k.sparks&&k.sparks(S,null,ct,6),An<=0&&O.audio&&(O.audio.play("hit",{pitch:1.5}),An=.06);else if(re===5)ke[Je]=1,c.hide(Je),C.set(a[Je*3],a[Je*3+1],a[Je*3+2]),k&&k.sparks&&k.sparks(C,null,Ot[2],10),An<=0&&O.audio&&(O.audio.play("hit"),An=.06);else if(re===4){for(let st=0;st<bt;st++)if(Mt[st]===Je){k&&k.explosion&&(C.set(ue[Je*3],ue[Je*3+1],ue[Je*3+2]),k.explosion(C,.6,$n)),Tn<=0&&O.audio&&(O.audio.play("explosionS"),Tn=.05),fn(st);break}}}dt(R);continue}if(Rt){dt(R);continue}ft(A),R++}q=0;for(let R=0;R<bt;){let A=Mt[R],y=A*3,K=Ce[A]===1;Pe[A]+=H,P[A]-=H;let re=rt[A];if(re&&(re.alive===!1||!re.position)&&(re=rt[A]=null),!re&&Qt[A]&&(Ke[A]-=H,Ke[A]<=0)){if(Ke[A]=Hd,K){if(Te&&Te.nearestInCone){He.set(ue[y],ue[y+1],ue[y+2]),le.set(pt[y],pt[y+1],pt[y+2]);let tt=Te.nearestInCone(He,le,Bd,900);re=tt&&tt.alive!==!1?tt:null}}else _t&&(re=me);rt[A]=re}if(re&&!K&&re===me&&(q++,O.gear&&!Ze[A]&&_t)){let tt=ue[y]-me.position.x,Ct=ue[y+1]-me.position.y,ut=ue[y+2]-me.position.z;if(tt*tt+Ct*Ct+ut*ut<8100&&(Ze[A]=1,O.gear.interceptRoll())){C.set(ue[y],ue[y+1],ue[y+2]),k&&k.explosion&&k.explosion(C,.5,$n),k&&k.sparks&&k.sparks(C,null,Ot[0],8),Tn<=0&&O.audio&&(O.audio.play("explosionS"),Tn=.05),fn(R);continue}}if(re&&Pe[A]>Fd){He.set(ue[y],ue[y+1],ue[y+2]),br(He,re.position,re.velocity||Nt,Math.max(60,kt[A]),T);let tt=T.x-He.x,Ct=T.y-He.y,ut=T.z-He.z,tn=Math.sqrt(tt*tt+Ct*Ct+ut*ut);if(tn>.001){tt/=tn,Ct/=tn,ut/=tn,Se(pt[y],pt[y+1],pt[y+2],tt,Ct,ut,Ee[A]*H,le);let gn=Math.sqrt(le.x*le.x+le.y*le.y+le.z*le.z)||1;pt[y]=le.x/gn,pt[y+1]=le.y/gn,pt[y+2]=le.z/gn}}kt[A]=Math.min(V[A],kt[A]+ne[A]*H);let j=kt[A]*H;ot[y]=ue[y],ot[y+1]=ue[y+1],ot[y+2]=ue[y+2],ue[y]+=pt[y]*j,ue[y+1]+=pt[y+1]*j,ue[y+2]+=pt[y+2]*j,F.x=ot[y],F.y=ot[y+1],F.z=ot[y+2],z.x=ue[y],z.y=ue[y+1],z.z=ue[y+2];let ve=!1,Je=null,Rt=1/0,ct=null;if(K){if(be)for(let tt=0;tt<be.length;tt++){let Ct=be[tt];if(!Ct||Ct.alive===!1||!Ct.position)continue;let ut=(Ct.radius||2)+Vd;if(Mo(F,z,Ct.position)<=ut*ut){let tn=W(F,z,Ct.position,ut);tn<Rt&&(Rt=tn,Je=Ct,ve=!0)}}}else if(_t){let tt=(me.radius||2.6)+1.2;Mo(F,z,me.position)<=tt*tt&&(Rt=W(F,z,me.position,tt),Je=me,ve=!0)}let Qe=0,et=0,st=0;if(ve){let tt=j>1e-9?Rt/j:0;Qe=F.x+(z.x-F.x)*tt,et=F.y+(z.y-F.y)*tt,st=F.z+(z.z-F.z)*tt}if(gt&&j>1e-6&&(He.set(F.x,F.y,F.z),le.set(pt[y],pt[y+1],pt[y+2]),Ne.ref=null,J.raycast(He,le,j+.6,Ne)&&(!ve||Ne.dist<Rt)&&(ve=!0,Je=null,ct=Ne.ref,Qe=Ne.point.x,et=Ne.point.y,st=Ne.point.z)),!ve&&P[A]<=0&&(ve=!0,Qe=z.x,et=z.y,st=z.z),ve){ae(A,Qe,et,st,Je,ct,O),fn(R);continue}if(je[A]-=H,je[A]<=0&&(je[A]=Gd,k&&k.smoke)){let tt=!0;if(mt){let Ct=mt.x-z.x,ut=mt.y-z.y,tn=mt.z-z.z;tt=Ct*Ct+ut*ut+tn*tn<kd}tt&&(he.set(z.x-pt[y]*1.3,z.y-pt[y+1]*1.3,z.z-pt[y+2]*1.3),k.smoke(he,.55))}Ft(A),R++}Ae(),c.commit(),s.commit(),l.commit()}function Ae(){let H=-1,O=-1,J=-1;for(let me=0;me<Ge;me++)Xt[me]>H&&(H=Xt[me]);for(let me=0;me<bt;me++){let Te=Mt[me];Te>O&&(O=Te),Ve[Te]>J&&(J=Ve[Te])}c.mesh.count=H+1,s.mesh.count=O+1,l.mesh.count=J+1}function Fe(){for(let H=0;H<Ge;H++){let O=Xt[H];Wt[O]=null,Lt[O]=null}for(let H=0;H<bt;H++){let O=Mt[H];It[O]=null,rt[O]=null}Ge=0,bt=0,Ye=0,q=0,ke.fill(0),Q.fill(0),c.clear(),s.clear(),l.clear(),Ae(),c.commit(),s.commit(),l.commit()}return Ae(),{fireBolt:N,fireMissile:$,update:ee,clear:Fe,get count(){return Ge+bt},get boltCount(){return Ge},get missileCount(){return bt},get incoming(){return q},meshes:[c.mesh,s.mesh,l.mesh],dispose(){c.dispose(),s.dispose(),l.dispose()}}}var Pl=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],xa={};for(let i of Pl)xa[i.id]=i;var Kd=["","I","II","III","IV","V","VI","VII","VIII"];function Ll(i,t){let o=xa[i];return o?t>1?o.name+" "+(Kd[t]||t):o.name:String(i).toUpperCase()}function Il(i,t,o=3){let c=typeof i=="function"?i:Math.random,s=t||{},f=[];for(let a of Pl){let _=s[a.id]|0;_>=a.maxLevel||f.push([a.id,a.weight*(_===0?1:1-.12*_)])}let l=[];for(;l.length<o&&f.length;){let a=0;for(let E=0;E<f.length;E++)a+=f[E][1];let _=c()*a,n=f.length-1;for(let E=0;E<f.length;E++)if(_-=f[E][1],_<=0){n=E;break}l.push(f[n][0]),f.splice(n,1)}return l}var Pr=[{id:"laser",name:"LASER BEAM",short:"LASER",dur:14,color:"#ff5a86",glow:[3.6,.7,1.4],desc:"Hold FIRE for a continuous beam"},{id:"aegis",name:"AEGIS SHIELD",short:"AEGIS",dur:8,color:"#7fdcff",glow:[.8,2.6,3.8],desc:"Invulnerable bubble"},{id:"net",name:"NET LAUNCHER",short:"NETS",dur:45,color:"#9dff6a",glow:[1.3,3.6,.8],desc:"MISSILE fires nets that trap ships",charges:3},{id:"infinity",name:"INFINITY BOOST",short:"INFINITY",dur:300,color:"#ffe14f",glow:[3.6,3,.6],desc:"Unlimited, faster boost for 5 minutes"},{id:"overdrive",name:"OVERDRIVE",short:"OVERDRIVE",dur:15,color:"#ffa43c",glow:[3.8,1.7,.4],desc:"Double fire rate"},{id:"damage",name:"DOUBLE DAMAGE",short:"2\xD7 DAMAGE",dur:15,color:"#ff4fd8",glow:[3.6,.7,3.2],desc:"Every weapon hits twice as hard"},{id:"emp",name:"EMP NOVA",short:"EMP",dur:0,color:"#b58cff",glow:[2,1.2,4],desc:"Shockwave: damages and stuns everything nearby"},{id:"storm",name:"MISSILE STORM",short:"STORM",dur:12,color:"#ff6a3c",glow:[3.8,1,.3],desc:"Unlimited rapid missiles"},{id:"nano",name:"NANO REPAIR",short:"NANO",dur:12,color:"#5dff7a",glow:[.8,3.6,1],desc:"Hull repairs itself"}],ko={};for(let i of Pr)ko[i.id]=i;var jd={laser:8,aegis:8,net:8,infinity:6,overdrive:9,damage:7,emp:6,storm:7,nano:8},Zd={desert:{infinity:3,storm:2,overdrive:1.4},ice:{aegis:2.2,net:2,laser:1.5},lava:{damage:3,overdrive:2,storm:1.4},jungle:{net:3,nano:2.2},ocean:{aegis:3,nano:2,infinity:1.4},crystal:{laser:3,emp:2.2}};function Qd(i,t){let o=Zd[i]||{},c=t==="surface"?1.7:1;return Pr.map(s=>[s.id,jd[s.id]*(o[s.id]?1+(o[s.id]-1)*c:1)])}function Lr(i,t,o){let c=Qd(t,o),s=0;for(let l of c)s+=l[1];let f=(typeof i=="function"?i():Math.random())*s;for(let l of c)if(f-=l[1],f<=0)return l[0];return c[c.length-1][0]}var Ki=["repair","shield","missiles","energy","credits","core","upgrade","power","loot"],nr={loot:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:40,size:1.9,beacon:!0},repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0},power:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:24,size:2.1,beacon:!0}},$d=160,Nl=5,Jd=30,e0=4,hs=2.2,t0=32;function jt(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}var Ni=(i,t,o,c)=>(i.translate(t,o,c),i),wi=(i,t,o)=>new Xi(i,t,o);function n0(i){let t=new ma;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function ms(i,t,o){let c=new za(i,{depth:t,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:6});return c.translate(0,0,-t/2),c}function i0(){return Rn([jt(wi(1.7,.52,.5),.45,2.6,.7),jt(wi(.52,1.7,.5),.45,2.6,.7),jt(new Gn(1.18,.075,5,20),.8,1.6,.9)])}function o0(){let i=new ma;i.moveTo(0,1.05),i.quadraticCurveTo(.55,.98,.88,.78),i.lineTo(.8,0),i.quadraticCurveTo(.62,-.68,0,-1.08),i.quadraticCurveTo(-.62,-.68,-.8,0),i.lineTo(-.88,.78),i.quadraticCurveTo(-.55,.98,0,1.05);let t=new ma;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),Rn([jt(ms(i,.28,.06),.3,.8,2.4),jt(ms(t,.5,.03),.9,1.9,3.8)])}function a0(){let i=[];for(let o=0;o<3;o++){let c=o*Math.PI*2/3,s=Math.cos(c)*.34,f=Math.sin(c)*.34;i.push(jt(Ni(new Cn(.18,.18,1.3,8),s,-.1,f),1,.95,.9)),i.push(jt(Ni(new qi(.18,.42,8),s,.76,f),3,1.25,.28)),i.push(jt(Ni(wi(.5,.26,.04),s,-.68,f),.5,.45,.4))}let t=new Gn(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),i.push(jt(t,2.6,1.1,.22)),Rn(i)}function r0(){let i=n0([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return Rn([jt(ms(i,.3,.05),.5,2.4,3.2),jt(new Gn(1.2,.06,4,20),.25,.9,1.2)])}function s0(){let i=new Cn(.85,.85,.2,14);i.rotateX(Math.PI/2);let t=new Xa(.4,0);return t.scale(1,1,.5),Rn([jt(i,1.9,1.45,.25),jt(new Gn(.85,.075,4,18),3,2.4,.5),jt(t,3.2,2.6,.8)])}function l0(){let i=new Xa(.8,0);i.scale(1,1.45,1);let t=new Gn(1.2,.06,4,22);t.rotateX(Math.PI/2);let o=new Gn(1.05,.05,4,20);return o.rotateX(Math.PI/2+.9),o.rotateY(.6),Rn([jt(i,3.2,.6,2.8),jt(t,2.2,.8,2.2),jt(o,1.6,.5,1.8)])}function c0(){let i=[jt(wi(1.42,1.42,1.42),.32,.22,.06)],t=.76,o=.17,c=1.68;for(let s of[-t,t])for(let f of[-t,t])i.push(jt(Ni(wi(c,o,o),0,s,f),2.8,1.9,.35)),i.push(jt(Ni(wi(o,c,o),s,0,f),2.8,1.9,.35)),i.push(jt(Ni(wi(o,o,c),s,f,0),2.8,1.9,.35));for(let s of[-1,1])i.push(jt(Ni(wi(.7,.18,.06),0,0,s*.73),3.2,2.6,1),jt(Ni(wi(.18,.7,.06),0,0,s*.73),3.2,2.6,1)),i.push(jt(Ni(wi(.06,.18,.7),s*.73,0,0),3.2,2.6,1),jt(Ni(wi(.06,.7,.18),s*.73,0,0),3.2,2.6,1));return Rn(i)}function f0(){let i=(c,s)=>{let f=c.attributes.position,l=c.attributes.color;for(let a=0;a<f.count;a++){let _=s*Math.pow(1-zt(f.getY(a),0,1),1.6);l.setXYZ(a,_,_,_)}return c},t=new Cn(1,1,1,10,1,!0);t.translate(0,.5,0);let o=new Cn(.32,.32,1,6,1,!0);return o.translate(0,.5,0),Rn([i(jt(t,1,1,1),.55),i(jt(o,1,1,1),1.4)])}function u0(){let i=new Pi(.62,0),t=new Pi(.9,0),o=new Gn(1.25,.07,4,24);o.rotateX(Math.PI/2);let c=new Gn(1.08,.06,4,22);c.rotateX(Math.PI/2+1);let s=[jt(i,1.6,1.6,1.6),jt(o,1.25,1.25,1.25),jt(c,.95,.95,.95)],f=jt(t,.22,.22,.22);s.push(f);for(let l=0;l<4;l++){let a=l*Math.PI/2,_=new Xa(.2,0);_.scale(1,2.2,1),_.translate(Math.cos(a)*1.25,0,Math.sin(a)*1.25),s.push(jt(_,1.4,1.4,1.4))}return Rn(s)}function d0(){let i=new Xa(.62,0);i.scale(1,1.35,1);let t=[jt(i,1.7,1.7,1.7)],o=.82,c=.07,s=1.64;for(let f of[-o,o])for(let l of[-o,o]){t.push(jt(Ni(wi(s,c,c),0,f,l),.9,.9,.9)),t.push(jt(Ni(wi(c,s,c),f,0,l),.9,.9,.9)),t.push(jt(Ni(wi(c,c,s),f,l,0),.9,.9,.9));for(let a of[-o,o])t.push(jt(Ni(wi(.2,.2,.2),f,l,a),1.3,1.3,1.3))}return Rn(t)}var p0={repair:i0,shield:o0,missiles:a0,energy:r0,credits:s0,core:l0,upgrade:c0,power:u0,loot:d0};function K_(i){let t=i.scene,o=new Wi({vertexColors:!0}),c={};for(let V of Ki)c[V]=new _i(p0[V](),o,nr[V].cap,{colors:!0,parent:t,name:"pickup_"+V});let s=new Wi({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,fog:!1,side:Ti}),f=new _i(f0(),s,t0,{colors:!0,parent:t,name:"pickupBeacons"}),l={},a={};for(let V of Ki){let ne=nr[V].glow;l[V]=new nt(ne[0],ne[1],ne[2]),a[V]=new nt(ne[0]*.2,ne[1]*.2,ne[2]*.2)}let _=[],n=[];for(let V=0;V<$d;V++)n.push({kind:"",position:new se,velocity:new se,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0,power:"",netId:0,claimT:0,tint:new nt(1,1,1),item:"",mat:"",n:0,label:""});let E=new se,M=new se,w=new Dn,r=new zi,L=new nt,fe=new se(0,1,0),X=new se(0,0,0),pe=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3],["power",6]],Q=[];for(let V=0;V<4;V++)Q.push({kind:"",position:new se,label:"",color:"",credits:0,score:0});let D=0,Re=0,we=()=>typeof i.rng=="function"?i.rng():Math.random();function ke(V,ne,Ee){if(!V||V.kind!=="surface"||!V.heightAt)return-1/0;let P=V.heightAt(ne,Ee);if(!Number.isFinite(P))return-1/0;let Pe=V.hazardLevel;return Pe!=null&&Number.isFinite(Pe)&&P<Pe&&(P=Pe),P}function lt(V){let ne=_[V];c[ne.kind].free(ne.slot),ne.beacon>=0&&f.free(ne.beacon),ne.slot=-1,ne.beacon=-1,ne.kind="";let Ee=_.length-1;V!==Ee&&(_[V]=_[Ee]),_.length=Ee,n.push(ne)}function at(V){let ne=-1,Ee=1/0;for(let P=0;P<_.length;P++){let Pe=_[P];if(V&&Pe.kind!==V)continue;let ie=(Pe.life===1/0?1e6:Pe.life)+(Pe.kind==="core"?1e7:0);ie<Ee&&(Ee=ie,ne=P)}return ne}function Ut(V,ne,Ee){let P=c[V];if(!P||!ne)return null;let Pe=P.alloc();if(Pe<0){let je=at(V);if(je<0||(lt(je),Pe=P.alloc(),Pe<0))return null}if(!n.length){let je=at(null);je>=0&&lt(je)}let ie=n.pop();if(!ie)return P.free(Pe),null;if(ie.kind=V,ie.slot=Pe,ie.position.set(ne.x,ne.y,ne.z),Ee&&Ee.velocity?ie.velocity.copy(Ee.velocity):ie.velocity.set(0,0,0),ie.life=Ee&&Ee.life>0?Ee.life:1/0,ie.age=0,ie.phase=we()*Math.PI*2,ie.pull=0,ie.attracted=!1,ie.settled=!1,Ee&&Ee.attract&&(ie.attracted=!0,ie.pull=12),ie.netId=Ee&&Ee.netId?Ee.netId:0,ie.claimT=0,ie.power="",ie.item="",ie.mat="",ie.n=0,ie.label="",V==="power"){let je=i.world;ie.power=Ee&&ko[Ee.power]?Ee.power:Lr(we,je&&je.envId,je&&je.kind==="surface"?"surface":"space");let Ke=ko[ie.power].glow;ie.tint.setRGB(Ke[0]*.55,Ke[1]*.55,Ke[2]*.55)}else V==="loot"?(ie.item=Ee&&Ee.item||"",ie.mat=Ee&&Ee.mat||"",ie.n=Ee&&Ee.n||1,ie.label=Ee&&Ee.label||"",L.set(Ee&&Ee.color||"#ffffff"),ie.tint.setRGB(.25+L.r*1.6,.25+L.g*1.6,.25+L.b*1.6)):ie.tint.setRGB(1,1,1);ie.beacon=nr[V].beacon?f.alloc():-1,ie.beacon>=0&&(f.setColor(ie.beacon,V==="power"||V==="loot"?L.copy(ie.tint).multiplyScalar(.36):a[V]),ie.beacon>=f.mesh.count&&(f.mesh.count=ie.beacon+1)),Pe>=P.mesh.count&&(P.mesh.count=Pe+1);let ht=ke(i.world,ie.position.x,ie.position.z);return ie.ground=ht,Number.isFinite(ht)&&ie.position.y<ht+hs&&(ie.position.y=ht+hs),_.push(ie),Wt(ie,i.player),ie}function Ye(V){if(!V)return null;let ne=i.player,Ee=1,P=1,Pe=1,ie=1;ne&&(Ee=ne.maxHull?ne.hull/ne.maxHull:1,P=ne.maxShield?ne.shield/ne.maxShield:1,Pe=ne.maxMissiles?ne.missiles/ne.maxMissiles:1,ie=ne.energy!=null?ne.energy:1),pe[0][1]=46,pe[1][1]=12*(ie<.4?1.6:1),pe[2][1]=11*(Pe<.35?2:1),pe[3][1]=11*(P<.4?1.6:1),pe[4][1]=9*(1+2*(1-zt(Ee,0,1))),pe[5][1]=3;let ht=xl(we,pe),je=Ut(ht,V,null);if(!je)return null;je.life=Jd;let Ke=we()*Math.PI*2,Ve=3+we()*6;return je.velocity.set(Math.cos(Ke)*Ve,Number.isFinite(je.ground)?9+we()*5:(we()-.5)*Ve,Math.sin(Ke)*Ve),je}function Wt(V,ne){let P=nr[V.kind].size;if(V.age<.35){let je=V.age/.35;P*=.2+.8*(1+2.2*(je-1)**3+1.2*(je-1)**2)}V.life<e0&&Math.sin(V.life*16)<-.2&&(P=1e-4),V.claimT>0&&(P=1e-4);let Pe=Re*(V.kind==="credits"?2.8:V.kind==="core"?.9:1.5)+V.phase,ie=V.kind==="credits"?0:.22*Math.sin(Re*1.3+V.phase);r.set(ie,Pe,0),w.setFromEuler(r),E.copy(V.position),V.attracted||(E.y+=Math.sin(Re*2.4+V.phase)*.35),c[V.kind].setTransform(V.slot,E,w,P);let ht=(.82+.25*Math.sin(Re*4+V.phase))*(V.attracted?1.4:1);if(c[V.kind].setColor(V.slot,L.copy(V.tint).multiplyScalar(ht)),V.beacon>=0){let je=2.2;if(ne&&ne.position){let Ve=ne.position.x-V.position.x,Ce=ne.position.z-V.position.z;je=.35+1.85*zt((Math.sqrt(Ve*Ve+Ce*Ce)-15)/60,0,1)}let Ke=Number.isFinite(V.ground)?V.ground:V.position.y-40;E.set(V.position.x,Ke,V.position.z),M.set(je,Number.isFinite(V.ground)?220:120,je),f.setTransform(V.beacon,E,null,P>.001?M:X)}}function Lt(V,ne){let Ee=ne.player;if(V.kind==="loot"||V.kind==="upgrade"&&ne.campaign){let Ve=ne.campaign?ne.campaign.collectLoot(V):null;ne.audio&&ne.audio.play("upgrade"),ne.fx&&ne.fx.sparks&&ne.fx.sparks(V.position,fe,L.copy(V.tint),16),ne.fx&&ne.fx.shockwave&&ne.fx.shockwave(V.position,.7,L.copy(V.tint));let Ce=Q[D=D+1&3];Ce.kind=V.kind,Ce.position.copy(V.position),Ce.label=Ve?Ve.label:"",Ce.color=Ve?Ve.color:"#ffffff",Ce.credits=0,Ce.score=60,ne.events&&ne.events.emit("pickupCollected",Ce);return}if(V.kind==="power"){let Ve=ko[V.power];if(V.netId){ne.onClaimItem&&ne.onClaimItem(V.netId);return}ne.powers&&ne.powers.activate(V.power);let Ce=Q[D=D+1&3];Ce.kind="power",Ce.position.copy(V.position),Ce.label=Ve?Ve.name+(Ve.desc?" \xB7 "+Ve.desc.toUpperCase():""):"POWER-UP",Ce.color=Ve?Ve.color:"#fff",Ce.credits=0,Ce.score=40,ne.fx&&ne.fx.sparks&&ne.fx.sparks(V.position,fe,l.power,18),ne.events&&ne.events.emit("pickupCollected",Ce);return}let P=Ee&&Ee.applyPickup?Ee.applyPickup(V.kind):null,Pe="",ie=nr[V.kind].color,ht=0;switch(V.kind){case"repair":Pe=P>0?"+"+Math.round(P)+" HULL":"HULL REPAIRED";break;case"shield":Pe="SHIELDS RECHARGED";break;case"missiles":Pe=P>0?"+"+Math.round(P)+" MISSILES":"MISSILES FULL";break;case"energy":Pe="ENERGY RESTORED";break;case"credits":ht=Math.round((20+8*(ne.difficulty||0))/5)*5,Pe="+"+ht+" CREDITS";break;case"core":Pe="DATA CORE SECURED";break;case"upgrade":{let Ve=typeof P=="string"?xa[P]:null;Ve?(Pe=Ll(Ve.id,Ee.upgrades&&Ee.upgrades[Ve.id]||1).toUpperCase(),ie=Ve.color):Pe="SYSTEMS RESTORED";break}}ne.audio&&ne.audio.play(V.kind==="upgrade"||V.kind==="core"?"upgrade":"pickup");let je=ne.fx;je&&(je.sparks&&je.sparks(V.position,fe,l[V.kind],V.kind==="credits"?8:14),(V.kind==="upgrade"||V.kind==="core")&&je.shockwave&&je.shockwave(V.position,.8,l[V.kind]));let Ke=Q[D=D+1&3];Ke.kind=V.kind,Ke.position.copy(V.position),Ke.label=Pe,Ke.color=ie,Ke.credits=ht,Ke.score=V.kind==="core"?100:V.kind==="upgrade"?50:20,ne.events&&ne.events.emit("pickupCollected",Ke)}function Xt(V,ne){return Lt(V,ne),V.netId?(V.claimT=1.5,V.attracted=!1,V.velocity.set(0,0,0),!1):!0}function Ge(V){for(let ne=_.length-1;ne>=0;ne--)if(_[ne].netId===V)return lt(ne),!0;return!1}function ue(V,ne){if(ne=ne||i,!(V>0))return;Re+=V;let Ee=ne.player,P=ne.world,Pe=!!(Ee&&Ee.alive!==!1&&Ee.position),ie=Pe?Ee.stats&&Ee.stats.magnetRadius||30:0,ht=ie*ie,je=Nl*Nl,Ke=Math.exp(-1.6*V);for(let Ve=_.length-1;Ve>=0;Ve--){let Ce=_[Ve];if(Ce.age+=V,Ce.life!==1/0&&(Ce.life-=V,Ce.life<=0)){lt(Ve);continue}if(Ce.claimT>0){Ce.claimT-=V,Wt(Ce,null);continue}let Qt=0,Ze=0,It=0,rt=1/0;if(Pe){if(Qt=Ee.position.x-Ce.position.x,Ze=Ee.position.y-Ce.position.y,It=Ee.position.z-Ce.position.z,rt=Qt*Qt+Ze*Ze+It*It,rt<je){Xt(Ce,ne)&&lt(Ve);continue}!Ce.attracted&&rt<ht&&(Ce.attracted=!0,Ce.pull=25)}if(Ce.attracted&&Pe){let Mt=Math.sqrt(rt);Ce.pull=Math.min(Ce.pull+170*V,(Ee.speed||0)+95);let bt=Math.min(Mt,Ce.pull*V);Ce.position.x+=Qt/Mt*bt,Ce.position.y+=Ze/Mt*bt,Ce.position.z+=It/Mt*bt;let q=Ee.position.x-Ce.position.x,he=Ee.position.y-Ce.position.y,He=Ee.position.z-Ce.position.z;if(q*q+he*he+He*He<je){Xt(Ce,ne)&&lt(Ve);continue}}else if(!Ce.settled){Ce.position.addScaledVector(Ce.velocity,V),Ce.velocity.multiplyScalar(Ke);let Mt=ke(P,Ce.position.x,Ce.position.z);if(Ce.ground=Mt,Number.isFinite(Mt)){let bt=Mt+hs;Ce.position.y>bt+.02?Ce.velocity.y-=28*V:(Ce.position.y=bt,Ce.velocity.y<0&&(Ce.velocity.y=0),Ce.velocity.lengthSq()<.05&&(Ce.settled=!0))}else Ce.velocity.lengthSq()<4e-4&&(Ce.settled=!0)}Wt(Ce,Pe?Ee:null)}pt();for(let Ve=0;Ve<Ki.length;Ve++)c[Ki[Ve]].commit();f.commit()}let ot={};function pt(){let V=-1;for(let ne=0;ne<Ki.length;ne++)ot[Ki[ne]]=-1;for(let ne=0;ne<_.length;ne++){let Ee=_[ne];Ee.slot>ot[Ee.kind]&&(ot[Ee.kind]=Ee.slot),Ee.beacon>V&&(V=Ee.beacon)}for(let ne=0;ne<Ki.length;ne++)c[Ki[ne]].mesh.count=ot[Ki[ne]]+1;f.mesh.count=V+1}function kt(){for(;_.length;)lt(_.length-1);for(let V of Ki)c[V].clear(),c[V].commit();f.clear(),f.commit(),pt()}return pt(),{spawn:Ut,drop:Ye,update:ue,clear:kt,list:_,removeNet:Ge,meshes:Ki.map(V=>c[V].mesh).concat([f.mesh]),dispose(){for(let V of Ki)c[V].dispose();f.dispose()}}}var Z_=["desert","ice","lava","jungle","ocean","crystal"];function Ul(i){let t=(i>>16&255)/255,o=(i>>8&255)/255,c=(i&255)/255,s=Math.max(t,o,c),f=Math.min(t,o,c),l=(s+f)/2,a=0,_=0;if(s!==f){let n=s-f;_=l>.5?n/(2-s-f):n/(s+f),a=s===t?(o-c)/n+(o<c?6:0):s===o?(c-t)/n+2:(t-o)/n+4,a/=6}return[a,_,l]}function Ol(i,t,o){if(t===0)return[o,o,o];let c=o<.5?o*(1+t):o+t-o*t,s=2*o-c,f=l=>(l=(l%1+1)%1,l<1/6?s+(c-s)*6*l:l<.5?c:l<2/3?s+(c-s)*(2/3-l)*6:s);return[f(i+1/3),f(i),f(i-1/3)]}function h0(i,t,o,c){let s=Math.max(i,t,o,1e-6),f=s>1?s:1,l=Math.round(Math.min(1,i/f)*255)<<16|Math.round(Math.min(1,t/f)*255)<<8|Math.round(Math.min(1,o/f)*255),[a,_,n]=Ul(l),E=Ol(a+(c.hue||0)/360,Math.min(1,_*(c.sat??1)),Math.min(1,n*(c.light??1)));return[E[0]*f,E[1]*f,E[2]*f]}function Dl(i,t){let[o,c,s]=Ul(i),f=Ol(o+(t.hue||0)/360,Math.min(1,c*(t.sat??1)),Math.min(1,s*(t.light??1)));return Math.round(f[0]*255)<<16|Math.round(f[1]*255)<<8|Math.round(f[2]*255)}var m0={skyTop:1,skyHorizon:1,fogColor:1,ambientSky:1,ambientGround:1,wall:1,slope:1,slope2:1,crater:1,lake:1,shore:1,glow:1,glow2:1,color:1,under:1,desert:1,rock:1,sandbags:1,concrete:1,foliage:1,accent:1},g0={height:1,stops:1,ocean:1,land:1,moon:1},_0={props:1,terrain:1,hazard:1};function gs(i,t){if(Array.isArray(i))return i.map(c=>gs(c,t));if(!i||typeof i!="object")return i;let o={};for(let c in i){let s=i[c];_0[c]?o[c]=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):s:m0[c]&&typeof s=="number"?o[c]=Dl(s,t):g0[c]&&Array.isArray(s)?o[c]=s.map(([f,l])=>[f,typeof l=="number"?Dl(l,t):l]):(c==="c"||c==="emissive")&&Array.isArray(s)&&s.length===3?o[c]=h0(s[0],s[1],s[2],t):o[c]=gs(s,t)}return o}function Q_(i,t,o){let c=co[i]||co.desert,s=t||{},l=!s.hue&&(s.sat??1)===1&&(s.light??1)===1?JSON.parse(JSON.stringify(c)):gs(c,s);if(l.sunColor=c.sunColor,l.id=c.id,o)for(let a in o)o[a]!=null&&(l[a]=o[a]);return l}var co={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:1/420,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:1/400,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:1/400,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:1/380,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:1/360,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:1/420,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var Ma=Math.PI/180,fi={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},_s=.13,Fl=.6,Hl=.3,v0=6,E0=2.4,Bl=1.9,ir=4,x0=1.7,M0=.7,Gl=40,S0=10,kl=9,T0=3,b0=.1,R0=3.2,A0=2,y0=24,Vl=1.1,w0=75,zl=27,C0=.45,P0=.05,L0=.2,I0=1,N0=.4,D0=900,Wl=700,Xl=900,U0=1050,ql=.6,O0=Math.cos(4*Ma),Yl=Math.cos(6*Ma),Kl=Math.cos(18*Ma),F0=Math.cos(25*Ma),H0=Math.cos(9*Ma),vs=320,jl=5*Ma,B0=.3,Zl=new se(-2,-.08,-1.95),Ql=new se(2,-.08,-1.95),Ir=new se(0,-.42,-3.05),G0=new se(-1.3,-.55,-.5),k0=new se(1.3,-.55,-.5),$l=new nt(.35,2.4,3.2),V0=new nt(1.1,1.7,4.4),Es=new nt(.37,.89,1),Jl=new nt(3,1.5,.5),z0=new nt(1.6,2.2,2.6),W0=new nt(2.4,2.6,3.2),X0=new nt(.6,.65,.75);function aa(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function ec(i,t,o,c){let s=i.attributes.position,f=i.attributes.color;for(let l=0;l<s.count;l++){let a=Math.pow(1-zt((s.getZ(l)-t)/(o-t),0,1),c);f.setXYZ(l,f.getX(l)*a,f.getY(l)*a,f.getZ(l)*a)}return i}var On=(i,t,o,c)=>(i.translate(t,o,c),i),Vo=i=>(i.rotateX(Math.PI/2),i),ji=(i,t,o)=>new Xi(i,t,o);function tc(i){let t=new ma;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function q0(i,t,o,c,s,f,l,a){let _=new se(i,t,o),n=new se(c,s,f),E=new se().subVectors(n,_),M=ji(l,a,E.length());return M.applyQuaternion(new Dn().setFromUnitVectors(new se(0,0,1),E.normalize())),On(M,(i+c)/2,(t+s)/2,(o+f)/2)}function Y0(){let i=[],t=[],o=[],c=(ue,ot)=>i.push(aa(ue,ot[0],ot[1],ot[2])),s=(ue,ot)=>t.push(aa(ue,ot[0],ot[1],ot[2])),f=[.8,.82,.88],l=[.6,.63,.7],a=[.2,.22,.26],_=[.14,.15,.18],n=[.12,.52,.7],E=[.95,.42,.12],M=[.85,.86,.9],w=[.35,2,2.8],r=[.3,1.5,2.1],L=[1.2,2.6,3.2],fe=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],X=new Wa(fe.map(ue=>new so(ue[0],ue[1])),10);X.rotateX(-Math.PI/2),X.scale(1,.72,1),c(X,f),c(On(ji(.34,.26,2.3),0,.5,1.15),l),c(On(ji(.5,.16,.8),0,-.4,-1.1),a),c(On(Vo(new Cn(.06,.06,.8,6)),0,-.42,-2.6),_),c(On(ji(.05,.4,.05),0,.82,1.7),a);for(let ue of[-1,1]){let ot=new za(tc([ue*.55,-.5,ue*3.75,1.25,ue*3.95,1.95,ue*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});ot.rotateX(Math.PI/2),ot.translate(0,-.06,0),c(ot,l),c(On(ji(.9,.04,.42),ue*3.2,0,1.62),n),s(q0(ue*.62,0,-.53,ue*3.74,0,1.2,.07,.05),w),c(On(Vo(new Cn(.46,.5,2.7,12)),ue*.98,-.1,1.6),l),c(On(Vo(new Cn(.53,.53,.2,12)),ue*.98,-.1,.22),a),c(On(Vo(new Cn(.41,.47,.42,12)),ue*.98,-.1,3.13),a),s(On(new Gn(.42,.045,5,14),ue*.98,-.1,3.35),w),c(On(Vo(new Cn(.17,.2,1.4,8)),ue*2,-.08,.35),a),c(On(Vo(new Cn(.06,.07,1.5,6)),ue*2,-.08,-1.05),_),s(On(Vo(new Cn(.085,.085,.12,6)),ue*2,-.08,-1.82),L);let pt=new za(tc([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});pt.translate(0,0,-.04),pt.rotateY(-Math.PI/2),pt.rotateZ(-ue*.3),pt.translate(ue*.98,.3,1.45),c(pt,n),s(On(ji(.07,.05,.42),ue*1.32,1.42,2.72),w);let kt=ji(.95,.05,.42);kt.rotateY(ue*.35),kt.translate(ue*.62,-.02,-1.7),c(kt,l),c(On(ji(.08,.22,.7),ue*1.3,-.28,-.1),a),c(On(Vo(new Cn(.11,.11,1.3,8)),ue*1.3,-.5,-.2),M);let V=new qi(.11,.3,8);V.rotateX(-Math.PI/2),V.translate(ue*1.3,-.5,-1),c(V,E),c(On(ji(.16,.12,.85),ue*3.88,-.12,1.6),a),o.push(aa(On(new Pi(.13,0),ue*3.9,-.06,1.15),ue<0?3:.3,ue<0?.25:3,ue<0?.2:.55)),s(On(ji(.04,.05,2.2),ue*.78,.02,.2),r),s(On(ji(.035,.035,2),ue*.54,.36,-.95),r)}s(On(ji(.06,.035,1.9),0,.64,1.15),r),o.push(aa(On(new Pi(.1,0),0,.7,2.3),2.6,2.6,2.6));let pe=new qa({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),Q=new qa({color:729650,metalness:.9,roughness:.1,emissive:new nt(.03,.2,.3)}),D=new Wi({vertexColors:!0}),Re=new Wi({vertexColors:!0}),we=new Wi({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,side:Ti,fog:!1}),ke=new $i(.5,14,7,0,Math.PI*2,0,Math.PI/2);ke.scale(1.12,.95,2.5),ke.translate(0,.33,-.95);let lt=new qi(.38,1,12,1,!0);lt.rotateX(Math.PI/2),lt.translate(0,0,.5);let at=new qi(.2,.7,10,1,!0);at.rotateX(Math.PI/2),at.translate(0,0,.35);let Ut=new _r(.37,14),Ye=Rn([ec(aa(lt,.45,1.8,2.8),0,1,1.3),ec(aa(at,1.6,2.5,3.2),0,.7,1),aa(Ut,1.1,2,2.8)]),Wt=new Zi,Lt=[new wn(Rn(i),pe),new wn(ke,Q),new wn(Rn(t),D),new wn(Rn(o),Re)];for(let ue of Lt)Wt.add(ue);let Xt=[];for(let ue of[-1,1]){let ot=new wn(Ye,we);ot.position.set(ue*.98,-.1,3.35),ot.renderOrder=2,Wt.add(ot),Xt.push(ot)}let Ge=0;return Wt.traverse(ue=>{ue.isMesh&&(Ge+=(ue.geometry.index?ue.geometry.index.count:ue.geometry.attributes.position.count)/3)}),{group:Wt,engines:Xt,hullMat:pe,engineMat:we,navMat:Re,tris:Ge}}function i1(i){let t=Y0(),o=new Zi;o.name="player";let c=new Zi;c.name="player-visual",c.add(t.group),o.add(c),o.userData.engines=t.engines,o.userData.visual=c,o.userData.bank=0,o.userData.triangles=t.tris,i.scene&&i.scene.add(o);let s=o.position,f=o.quaternion,l=new se,a={},_={},n=null,E=i,M=0,w=0,r=0,L=0,fe=0,X=0,pe=!1,Q=0,D=0,Re=0,we=0,ke=0,lt=0,at=0,Ut=0,Ye=0,Wt=0,Lt=0,Xt=0,Ge=1,ue=0,ot=0,pt=0,kt=0,V=0,ne=0,Ee=0,P=0,Pe=0,ie=0,ht=!0,je=!1,Ke=new se,Ve=new se,Ce=new se,Qt=new se,Ze=new se,It=new se,rt=new se,Mt=new se,bt=new se,q=new se,he=new se,He=new se,le=new se,Xe=new se,ze=new se,S=new se,T=new Dn,C=new Dn,I=new zi,F=new Fi,z=new se,Le=new se(0,1,0),Ne=new se(0,0,1),Nt={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},Me={speed:450,damage:10,life:1.7,color:$l,size:1,homing:0,target:null},De={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},Tt=[];for(let R=0;R<8;R++)Tt.push({amount:0,dir:new se,shieldOnly:!1,source:null});let Vt=0,v={object:o,position:s,velocity:l,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new se,stats:a,upgrades:_,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,pw:{laser:0,aegis:0,net:0,nets:0,infinity:0,overdrive:0,damage:0,storm:0,nano:0,netted:0},forward(R){return(R||new se).set(0,0,-1).applyQuaternion(f)},up(R){return(R||new se).set(0,1,0).applyQuaternion(f)},right(R){return(R||new se).set(1,0,0).applyQuaternion(f)},update:Te,setMode:be,placeAt:gt,damage:An,applyPickup:In,applyUpgrade:qn,setVisible:_t,reset:mt,setGear:Ei,gearName:"",throttleMode:!1,throttle:.5,parked:!1,heatOn:!1,heat:0,venting:!1,preset:0,setPreset(R){v.preset=((R|0)%rn.length+rn.length)%rn.length,$n()}};function Kt(R){let A=E.audio;A&&A.play&&A.play(R)}let rn=[{id:"BAL"},{id:"ACC",cruise:1.15,boost:1.12,turn:1.06,cool:.8},{id:"GUN",cool:1.7,dmg:.92},{id:"SHD",sregen:1.7,sdelay:-.6,dmg:.92}];v.PRESETS=rn;let Ot=R=>_[R]|0,ti={};function $n(){let R=Ot("engine"),A=Ot("plasma"),y=Ot("regen"),K=Ot("missiles"),re=n||ti,j=Je=>+re[Je]||0;a.cruise=fi.cruise*(1+.07*R)*Math.max(.5,1+j("cruise")),a.boostSpeed=fi.boostSpeed*(1+.08*R)*Math.max(.5,1+j("boost")),a.brakeSpeed=fi.brakeSpeed,a.turnRate=fi.turnRate*(1+.06*R)*Math.max(.5,1+j("turn")),a.boostDrain=fi.boostDrain*(1-.15*R)*Math.max(.1,1-j("drain")),a.energyRegen=_s*Math.max(.3,1+j("eregen")),a.infBoost=j("infboost")>0,a.fireRate=fi.fireRate*(1+.2*Ot("rapid"))*Math.max(.25,1+j("rof")),a.plasma=A,a.damage=fi.damage*(1+.15*Ot("power"))*(1+.35*A)*Math.max(.25,1+j("dmg")),a.boltSpeed=fi.boltSpeed*Math.max(.5,1+j("bspd")),a.boltSize=1+.3*A+j("bsize"),a.boltLife=fi.boltLife*Math.max(.5,1+j("blife")),a.spread=Ot("spread")+Math.round(j("spread")),a.twin=Math.max(Ot("twin"),Math.round(j("twin"))),a.homing=Math.min(1,.15*Ot("homing")+j("homing")),a.maxHull=Math.max(30,fi.maxHull+25*Ot("hull")+j("hull")),a.maxShield=Math.max(10,fi.maxShield+25*Ot("shield")+j("shield")),a.shieldRegen=fi.shieldRegen*(1+.4*y)*Math.max(.2,1+j("sregen")),a.shieldRegenDelay=Math.max(.4,fi.shieldRegenDelay-.6*y-j("sdelay")),a.maxMissiles=Math.max(1,fi.maxMissiles+2*K+Math.round(j("mis"))),a.missileDamage=fi.missileDamage*(1+.25*K)*Math.max(.3,1+j("misdmg")),a.missileSpeedK=Math.max(.5,1+j("misspd")),a.missileSplash=16*Math.max(.3,1+j("missplash")),a.magnetRadius=fi.magnetRadius+25*Ot("magnet")+j("magnet"),a.armor=Math.min(.6,.1*Ot("armor")+j("armor")),a.lockTime=ql*Math.max(.25,1-j("lock")-j("mislock")),a.hullRegen=j("regen"),a.jumpK=1+j("jump"),a.hoverK=Math.max(.5,1+j("hover")),a.hazardResist=zt(j("hazard"),0,1),a.boltColor=E&&E.gear&&E.gear.boltColor?E.gear.boltColor:null,a.heatRate=20*Math.sqrt(Math.max(.2,a.damage/fi.damage))*(a.twin>=2?1.35:a.twin===1?1.2:1)*(1+.25*a.spread),a.cool=12*Math.max(.5,1+.5*j("eregen"));let ve=rn[v.preset||0]||rn[0];ve.cruise&&(a.cruise*=ve.cruise),ve.boost&&(a.boostSpeed*=ve.boost),ve.turn&&(a.turnRate*=ve.turn),ve.dmg&&(a.damage*=ve.dmg),ve.cool&&(a.cool*=ve.cool),ve.sregen&&(a.shieldRegen*=ve.sregen),ve.sdelay&&(a.shieldRegenDelay=Math.max(.3,a.shieldRegenDelay+ve.sdelay)),v.maxHull=a.maxHull,v.maxShield=a.maxShield,v.maxMissiles=a.maxMissiles}function Ei(R){let A=v.maxHull>0?v.hull/v.maxHull:1,y=v.maxShield>0?v.shield/v.maxShield:1,K=v.maxMissiles>0?v.missiles/v.maxMissiles:1;n=R&&Object.keys(R).length?R:null,$n(),v.alive&&(v.hull=Math.max(1,Math.round(v.maxHull*A)),v.shield=Math.round(v.maxShield*y),v.missiles=Math.round(v.maxMissiles*K)),Fn()}function Fn(){if(v.gearName){v.weaponName=v.gearName;return}let R=Ot("twin"),A=Ot("plasma")>0?"PLASMA":"BLASTER";R>=2?A="TRI "+A:R===1&&(A="TWIN "+A),Ot("spread")>0&&(A+=" + SPREAD"),Ot("homing")>0&&(A="SEEKER "+A),v.weaponName=A}function qn(R){let A=xa[R];if(!A)return!1;let y=_[R]|0;if(y>=A.maxLevel)return!1;_[R]=y+1;let K=v.maxHull,re=v.maxShield,j=v.maxMissiles;return $n(),v.hull=Math.min(v.maxHull,v.hull+(v.maxHull-K)+(R==="hull"?25:0)),v.shield=R==="shield"?v.maxShield:Math.min(v.maxShield,v.shield+(v.maxShield-re)),v.missiles=R==="missiles"?v.maxMissiles:Math.min(v.maxMissiles,v.missiles+(v.maxMissiles-j)),v.lastUpgrade=R,Fn(),!0}function In(R){switch(R){case"repair":{let A=Math.max(0,Math.min(v.maxHull-v.hull,Math.max(30,v.maxHull*.35)));return v.hull+=A,A}case"shield":{let A=Math.max(0,v.maxShield-v.shield);return v.shield=v.maxShield,Ut=0,A}case"missiles":{let A=Math.max(0,Math.min(v.maxMissiles-v.missiles,4));return v.missiles+=A,A}case"energy":return v.energy=1,pe=!1,1;case"upgrade":{let A=Il(E.rng,_,1);return A.length&&qn(A[0])?A[0]:(v.hull=v.maxHull,v.shield=v.maxShield,v.missiles=v.maxMissiles,null)}default:return 0}}function An(R,A,y){if(!v.alive||!(R>0))return 0;let K=y==="hazard";if(!K&&v.invuln>0)return 0;if(v.pw.aegis>0)return!K&&E.fx&&E.fx.shieldHit&&(A&&typeof A.x=="number"?le.subVectors(A,s):le.set(0,0,-1).applyQuaternion(f),le.normalize(),Xe.copy(s).addScaledVector(le,v.radius*2.2),E.fx.shieldHit(Xe,le)),0;if(E.gear&&(R=E.gear.onPlayerDamage(R,y,A),!(R>0)))return 0;K&&a.hazardResist>0&&(R*=1-a.hazardResist),R*=1-(a.armor||0),A&&typeof A.x=="number"?le.set(A.x-s.x,A.y-s.y,A.z-s.z):y&&y.position?le.subVectors(y.position,s):K?le.set(0,-1,0):le.set(0,0,-1).applyQuaternion(f),le.lengthSq()<1e-8&&le.set(0,0,-1).applyQuaternion(f),le.normalize();let re=Math.min(Math.max(0,v.shield),R);v.shield-=re;let j=R-re;v.hull-=j,Ut=a.shieldRegenDelay;let ve=j<=1e-6;K||(v.invuln=ve?P0:L0);let Je=E.fx;Xe.copy(s).addScaledVector(le,v.radius*1.15),Je&&(re>0&&Je.shieldHit&&Je.shieldHit(Xe,le),j>0&&Je.sparks&&Je.sparks(Xe,le,Jl,10)),j>0&&(ie=1),(!K||Lt<=0)&&(Kt(ve?"shieldHit":"hit"),K&&(Lt=.8));let Rt=Tt[Vt=Vt+1&7];if(Rt.amount=R,Rt.dir.copy(le),Rt.shieldOnly=ve,Rt.source=y||null,E.events&&E.events.emit("playerHit",Rt),v.hull<=0&&E.gear){let ct=E.gear.tryPhoenix();if(ct>0)return v.hull=Math.max(1,v.maxHull*ct),v.shield=v.maxShield,v.invuln=2,R}return v.hull<=0?Tn():v.hull<v.maxHull*.25&&ue<=0&&(Kt("alarm"),ue=5),R}function Tn(){if(!v.alive)return;v.alive=!1,v.hull=0,v.boosting=!1,ee(),v.aimTarget=null;let R=E.fx;R&&(R.explosion&&R.explosion(s,3.2,W0),R.debris&&R.debris(s,26,X0),R.shockwave&&R.shockwave(s,2.4,Es)),Kt("explosionL"),o.visible=!1,E.events&&E.events.emit("playerDied",{position:s.clone()})}function ni(R,A,y){let K=a,re=v.pw.infinity>0||K.infBoost;if(v.pw.netted>0&&(y*=.3),v.mode==="hover"&&(y*=K.hoverK||1),v.throttleMode)return ft(R,A,y,re);v.boosting=!!A.boost&&(re||!pe&&v.energy>0),v.boosting?(re?(v.energy=1,pe=!1):(v.energy-=K.boostDrain*R,v.energy<=0&&(v.energy=0,pe=!0)),Q=0):(Q+=R,Q>Fl&&(v.energy=Math.min(1,v.energy+(K.energyRegen||_s)*R)),pe&&v.energy>=Hl&&(pe=!1));let j=(v.boosting?K.boostSpeed*(re?1.22:1):A.brake?K.brakeSpeed:K.cruise)*y;X=Hi(X,j,j>X?v.boosting?2.2:1.3:2.6,R)}let W=0,Se=!1;function ft(R,A,y,K){let re=a;if(A.boost&&(v.throttle=Math.min(1,v.throttle+R*.75)),A.brake){let ve=v.throttle;v.throttle=Math.max(Se?0:-.3,v.throttle-R*1.1),ve>0&&v.throttle<=0&&(v.throttle=0,Se=!0)}else Se=!1;v.parked&&(v.throttle=0),W=A.boost&&v.throttle>=1?W+R:0,v.boosting=W>.35&&(K||!pe&&v.energy>0),v.boosting?(K?(v.energy=1,pe=!1):(v.energy-=re.boostDrain*R,v.energy<=0&&(v.energy=0,pe=!0)),Q=0):(Q+=R,Q>Fl&&(v.energy=Math.min(1,v.energy+(re.energyRegen||_s)*R)),pe&&v.energy>=Hl&&(pe=!1));let j=(v.boosting?re.boostSpeed*(K?1.22:1):v.throttle*re.cruise)*y;X=Hi(X,j,Math.abs(j)>Math.abs(X)?v.boosting?2.2:1.1:1.6,R),Math.abs(j)<.01&&Math.abs(X)<.4&&(X=0)}function Et(R,A){let y=a;ni(R,A,1),Ke.set(0,0,-1).applyQuaternion(f),Ve.set(0,1,0).applyQuaternion(f),Ce.set(1,0,0).applyQuaternion(f);let K=y.turnRate*(v.boosting?.82:A.brake?1.2:1),re=zt(A.steerY||0,-1,1)*K,j=-zt(A.steerX||0,-1,1)*K;v.boundaryWarning=0;let ve=E.world;if(ve&&ve.bounds&&ve.bounds.radius>0){let et=ve.bounds.center||z,st=ve.bounds.radius;Ze.subVectors(et,s);let tt=Ze.length();if(v.boundaryWarning=cs(st*.9,st,tt),tt>st){let Ct=zt((tt-st)/180,.15,1);Ze.multiplyScalar(1/tt);let ut=Ze.dot(Ce),tn=Ze.dot(Ve),gn=Ze.dot(Ke),xn=Math.atan2(-ut,gn),Mn=Math.atan2(tn,Math.sqrt(ut*ut+gn*gn));j=j*(1-.75*Ct)+zt(xn*1.6,-1,1)*K*Ct,re=re*(1-.75*Ct)+zt(Mn*1.6,-1,1)*K*Ct}}M=Hi(M,re,10,R),w=Hi(w,j,10,R);let Je=Math.sqrt(Math.max(0,1-Ke.y*Ke.y)),Rt=Math.atan2(Ce.y,Ve.y);r=Hi(r,zt(-E0*Rt,-Bl,Bl)*Je,6,R),I.set(M*R,w*R,r*R,"YXZ"),f.multiply(T.setFromEuler(I)).normalize(),Ke.set(0,0,-1).applyQuaternion(f);let ct=1-Math.exp(-v0*R);l.x+=(Ke.x*X-l.x)*ct,l.y+=(Ke.y*X-l.y)*ct,l.z+=(Ke.z*X-l.z)*ct,s.addScaledVector(l,R);let Qe=ve&&ve.planet;v.altitude=Qe&&Qe.position?Math.max(0,s.distanceTo(Qe.position)-(Qe.radius||0)):0}function dt(R,A){let y=a,K=E.world;ni(R,A,Ge);let re=y.turnRate*(v.boosting?.85:1),j=-zt(A.steerX||0,-1,1)*re;if(v.boundaryWarning=0,K&&K.bounds&&K.bounds.radius>0){let Wn=K.bounds.center||z,ho=K.bounds.radius,mo=Wn.x-s.x,yo=Wn.z-s.z,io=Math.sqrt(mo*mo+yo*yo);if(v.boundaryWarning=cs(ho*.9,ho,io),io>ho){let wo=zt((io-ho)/120,.15,1),Zo=fs(Math.atan2(-mo,-yo)-L);j=j*(1-.75*wo)+zt(Zo*1.6,-1,1)*re*wo}}w=Hi(w,j,9,R),L=fs(L+w*R),fe=Hi(fe,zt(A.steerY||0,-1,1)*M0,4.5,R),M=0,r=0,I.set(fe,L,0,"YXZ"),f.setFromEuler(I);let ve=-1/0,Je=-1/0;K&&K.heightAt&&(ve=K.heightAt(s.x,s.z),Je=K.heightAt(s.x+l.x*.25,s.z+l.z*.25),Number.isFinite(ve)||(ve=-1/0),Number.isFinite(Je)||(Je=ve));let Rt=Math.max(ve,Je),ct=Number.isFinite(ve)&&Number.isFinite(Je)?zt((Je-ve)/.25,-80,80):0,Qe=!1;je=!1;let et=K?K.hazardLevel:null;if(et!=null&&Number.isFinite(et)&&Rt<et&&(je=!0,Rt=et,ct=0,K.hazardAt)){ze.set(s.x,et-.5,s.z);let Wn=K.hazardAt(ze);Qe=!!(Wn&&Wn.damagePerSec>0)}let st=Qe?x0:ir,tt=s.y-Rt,Ct=Math.cos(fe),ut=-Math.sin(L)*Ct,tn=-Math.cos(L)*Ct,gn=1-Math.exp(-R0*Ft(K)*R);if(l.x+=(ut*X-l.x)*gn,l.z+=(tn*X-l.z)*gn,A.jump&&we<=0){l.y=Math.max(l.y,0)+y0*(y.jumpK||1),we=Vl,ke=.35,Kt("jump");let Wn=E.fx;Wn&&Wn.shockwave&&Number.isFinite(Rt)&&tt<12&&(Qt.set(s.x,Rt+.3,s.z),Wn.shockwave(Qt,.45,Es))}let xn=-9;K&&K.gravityAt&&(K.gravityAt(s,bt),xn=bt.y),xn*=A0;let Mn=xn,Yn=l.y,po=Yn-ct,pi=X*Math.sin(fe),jo=fe>.06;if(jo&&(Mn-=xn*Math.min(1,fe/.3),pi>Yn&&(Mn+=(pi-Yn)*T0)),ke>0||jo||tt>st+9||po>4&&tt>st+.8)fe<-.06&&Yn>pi&&(Mn+=(pi-Yn)*2.2),tt<st+3&&po<0&&(Mn+=Gl*Math.max(0,st-tt)-kl*1.2*po);else{Mn-=xn;let Wn=st-tt;Mn+=(Wn>0?Gl:S0)*Wn-kl*po}if(Mn-=Yn*b0,l.y+=Mn*R,s.addScaledVector(l,R),Number.isFinite(Rt)){let Wn=Rt+(Qe?-.4:.9);s.y<Wn&&(s.y=Wn,l.y<ct&&(l.y=Math.max(0,ct)))}v.altitude=Number.isFinite(Rt)?s.y-Rt:0,pt-=R,je&&!Qe&&v.altitude<st+2.5&&X>35&&pt<=0&&E.fx&&E.fx.sparks&&(pt=.06,Qt.set(s.x,Rt+.15,s.z),E.fx.sparks(Qt,Le,z0,3))}function Ft(R){if(!R)return 1;if(typeof R.traction=="number")return R.traction;let A=R.envId&&co[R.envId];return A&&typeof A.traction=="number"?A.traction:1}function fn(R){if(!v.alive||v.mode!=="hover"||lt>0||!R)return;let A=R.strength>0?R.strength:1,y=A<6?A*w0:A,K=0,re=1,j=0,ve=R.dir;if(ve&&(ve.x||ve.y||ve.z)){let Rt=Math.sqrt(ve.x*ve.x+ve.y*ve.y+ve.z*ve.z);K=ve.x/Rt,re=ve.y/Rt,j=ve.z/Rt}l.y<0&&(l.y=0),l.x+=K*y,l.y+=re*y,l.z+=j*y,ke=1.2,lt=.6,Kt("jumpPad");let Je=E.fx;Je&&Je.shockwave&&Je.shockwave(R.position||s,1.2,Es)}i.events&&i.events.on&&i.events.on("jumpPad",fn);function N(){let R=E.world;if(!(!R||!R.collideSphere))for(let A=0;A<3;A++){let y=R.collideSphere(s,v.radius,rt);if(!(y>0))break;rt.lengthSq()<1e-8&&(l.lengthSq()>1e-6?rt.copy(l).negate():rt.set(0,1,0)),rt.normalize(),s.addScaledVector(rt,Math.min(y,20)+.02);let K=l.dot(rt);if(K>=0)continue;let re=-K;if(!(v.mode==="hover"&&rt.y>.62)&&re>zl){if(l.addScaledVector(rt,-K*(1+C0)),X*=.55,v.mode==="space"?(Ce.set(1,0,0).applyQuaternion(f),Ve.set(0,1,0).applyQuaternion(f),w-=rt.dot(Ce)*2.6,M+=rt.dot(Ve)*2.6):w-=(rt.x*Math.cos(L)-rt.z*Math.sin(L))*2.6,at<=0&&(at=.4,Mt.copy(s).addScaledVector(rt,-v.radius),v.damage((re-zl)*.55+3,Mt,"collision"),E.fx&&E.fx.sparks&&E.fx.sparks(Mt,rt,Jl,16),!v.alive))return}else l.addScaledVector(rt,-K)}}function $(R){Ge=1,v.hazard=null;let A=E.world;if(!A||!A.hazardAt){Ye=0;return}ze.copy(s),v.mode==="hover"&&(ze.y-=v.radius*.85);let y=A.hazardAt(ze);if(!y){Ye=0,Wt=0;return}v.hazard=y.type||"hazard",(y.slow>0||y.type==="water")&&(Ge=1-zt(y.slow>0?y.slow:.45,0,.9));let K=y.damagePerSec||0;if(K>0){if(Ye+=K*R,Wt-=R,Wt<=0){Wt=N0;let re=Ye;Ye=0,v.damage(re,null,"hazard")}Xt-=R,Xt<=0&&E.fx&&E.fx.smoke&&(Xt=.15,E.fx.smoke(s,.9))}}function ae(R,A,y){let K=R.radius||0,re=R.position.x-s.x,j=R.position.y-s.y,ve=R.position.z-s.z,Je=re*re+j*j+ve*ve,Rt=y+K;if(Je>Rt*Rt)return!1;let ct=re*Ke.x+j*Ke.y+ve*Ke.z;if(ct<=0)return!1;let Qe=ct*Math.sqrt(Math.max(0,1-A*A))/A+K*.75;return Je-ct*ct<=Qe*Qe}function ee(){v.lockTarget=null,v.locked=!1,v.lockProgress=0,ne=0}function Ae(R,A){ot-=R;let y=v.lockTarget;y&&(y.alive===!1||!y.position||!ae(y,v.locked?F0:Kl,v.locked?U0:Xl))&&(y=null),!y&&A&&(y=A.nearestInCone(s,Ke,Kl,Xl),y&&(y.alive===!1||!y.position)&&(y=null)),y!==v.lockTarget&&(v.lockTarget=y,v.locked=!1,ne=0,y&&ot<=0&&(Kt("lock"),ot=.3));let K=a.lockTime||ql;y&&!v.locked&&(ne+=R,ne>=K&&(v.locked=!0,Kt("locked"))),v.lockProgress=y?v.locked?1:ne/K:0}function Fe(R,A,y){he.copy(y).applyQuaternion(C).add(s),Ze.subVectors(q,he),Ze.lengthSq()<1e-6&&Ze.copy(Ke),Ze.normalize(),R.fireBolt("player",he,Ze,Me),A&&A.muzzle&&A.muzzle(he,Ze,Me.color,l)}function H(R,A,y){let K=a,re=E.fx;C.copy(f).multiply(c.quaternion),Me.speed=y,Me.life=K.boltLife,Me.size=K.boltSize,Me.homing=K.homing,Me.target=K.homing>0?A||(v.locked?v.lockTarget:null):null,Me.color=K.boltColor||(K.plasma>0?V0:$l);let j=v.pw.damage>0?2:1;if(Me.damage=K.damage*j*(K.twin>=2?.75:K.twin===1?.8:1),K.twin>=1?(Fe(R,re,Zl),Fe(R,re,Ql),K.twin>=2&&Fe(R,re,Ir)):(kt^=1,Fe(R,re,kt?Ql:Zl)),K.spread>0){Me.damage=K.damage*.55*j,Me.life=K.boltLife*.65,Me.size=K.boltSize*.85,Me.homing=0,Me.target=null,he.copy(Ir).applyQuaternion(C).add(s),Ze.subVectors(q,he).normalize(),He.set(0,1,0).applyQuaternion(C);for(let ve=1;ve<=K.spread;ve++)Qt.copy(Ze).applyAxisAngle(He,ve*jl),R.fireBolt("player",he,Qt,Me),Qt.copy(Ze).applyAxisAngle(He,-ve*jl),R.fireBolt("player",he,Qt,Me)}D+=1/(K.fireRate*(v.pw.overdrive>0?2:1)),E.stats&&(E.stats.shots=(E.stats.shots|0)+1+(K.twin>=1?1:0)),v.heatOn&&(v.heat+=K.heatRate/K.fireRate,v.heat>=100&&(v.heat=100,v.venting=!0,Kt("alarm"))),Kt("laser")}function O(R){let A=v.pw,y=E.powers,K=v.locked&&v.lockTarget&&v.lockTarget.alive!==!1?v.lockTarget:null;if(C.copy(f).multiply(c.quaternion),A.nets>0&&y&&y.launchNet){Re=.6,he.copy(Ir).applyQuaternion(C).add(s),y.launchNet(he,Ke,K||v.aimTarget,Math.max(60,X)),--A.nets<=0&&(A.net=0);return}let re=A.storm>0;if(Re=re?.13:B0,!re&&v.missiles<=0||!R||!R.fireMissile){Kt("click");return}V^=1,he.copy(V?k0:G0).applyQuaternion(C).add(s);let j=a.missileSpeedK||1;De.speed=(Math.max(60,X)+45)*j,De.maxSpeed=330*j,De.turnRate=3.3*(.5+.5*j),De.splash=a.missileSplash||16,De.damage=a.missileDamage*(A.damage>0?2:1),R.fireMissile("player",he,Ke,K||(re?v.aimTarget:null),De),re||v.missiles--}function J(R,A){D-=R,Re-=R,D<-R&&(D=-R),Ke.set(0,0,-1).applyQuaternion(f);let y=E.enemies,K=E.weapons,re=!!(y&&y.nearestInCone);Ae(R,re?y:null);let j=re?y.nearestInCone(s,Ke,O0,D0):null;j&&(j.alive===!1||!j.position)&&(j=null);let ve=a.boltSpeed+Math.max(0,l.dot(Ke)),Je=!1;if(j){br(s,j.position,j.velocity||z,ve,q),Ze.subVectors(q,s);let Qe=Ze.length();Je=Qe>1&&Ze.dot(Ke)>=Qe*H0}Je||(j=null,q.copy(s).addScaledVector(Ke,vs)),v.aimTarget=j,v.aimPoint.copy(q),v.heatOn&&(v.heat=Math.max(0,v.heat-a.cool*R),v.venting&&v.heat<=40&&(v.venting=!1));let Rt=!!A.fire;if(!Rt&&re&&D<=0&&E.settings&&E.settings.autoFire){let Qe=j&&ae(j,Yl,Wl)?j:y.nearestInCone(s,Ke,Yl,Wl);Rt=!!(Qe&&Qe.alive!==!1)}let ct=E.powers;v.pw.laser>0&&ct&&ct.laser?Rt?(C.copy(f).multiply(c.quaternion),he.copy(Ir).applyQuaternion(C).add(s),Ze.subVectors(q,he),Ze.lengthSq()<1e-6&&Ze.copy(Ke),Ze.normalize(),ct.laser(R,he,Ze,v.pw.damage>0?2:1)):ct.laser(R,null):Rt&&D<=0&&K&&K.fireBolt&&!(v.heatOn&&v.venting)&&H(K,j,ve),A.missile&&Re<=0&&O(K)}function me(R){let A=a,y=A.turnRate||1,K=zt(X/A.boostSpeed,0,1),re=.93+.07*Math.sin(Pe*53)*Math.sin(Pe*37),j=(.55+K*.7+(v.boosting?.55:0))*re;v.boosting?t.engineMat.color.setRGB(j*1.3,j*1.1,j*.95):t.engineMat.color.setRGB(j,j,j);let ve=E.fx;if(ve&&ve.engineGlow)ve.engineGlow(o,.35+K*.75+(v.boosting?.6:0));else{let Qe=(.5+K*1.1+(v.boosting?.9:0))*re;t.engines[0].scale.set(1,1,Qe),t.engines[1].scale.set(1,1,Qe)}let Je,Rt=0;if(v.mode==="hover"){let Qe=Math.cos(L),et=-Math.sin(L),st=l.x*Qe+l.z*et;Je=zt(w/y,-1.2,1.2)*.62-zt(st/45,-.3,.3);let tt=E.world;if(tt&&tt.groundNormalAt&&!je&&v.altitude<ir+7){tt.groundNormalAt(s.x,s.z,It);let Ct=1-zt((v.altitude-ir)/7,0,1),ut=Math.max(.25,It.y),tn=-Math.sin(L),gn=-Math.cos(L);Rt=Math.atan(-(It.x*tn+It.z*gn)/ut)*.75*Ct,Je+=Math.atan(-(It.x*Qe+It.z*et)/ut)*.75*Ct}}else Je=zt(w/y,-1.2,1.2)*.75,Rt=zt(M/y,-1,1)*.07;Ee=Hi(Ee,Je,7,R),P=Hi(P,Rt,6,R),c.rotation.set(P,0,Ee),o.userData.bank=Ee,v.bank=Ee;let ct=Pe%1.4;t.navMat.color.setScalar(ct<.09||ct>.2&&ct<.27?2.2:.45),ie>0&&(ie=Math.max(0,ie-R*5),t.hullMat.emissive.setRGB(ie*1.6,ie*.2,ie*.12))}function Te(R,A,y){if(y&&(E=y),!(R>0))return;R>.05&&(R=.05);let K=A||Nt;if(Pe+=R,!v.alive){v.boosting=!1;return}v.invuln>0&&(v.invuln=Math.max(0,v.invuln-R));let re=v.pw;for(let j in re)j!=="nets"&&re[j]>0&&(re[j]=Math.max(0,re[j]-R));if(re.net<=0&&(re.nets=0),re.nano>0&&!E.netAuthority&&v.hull<v.maxHull&&(v.hull=Math.min(v.maxHull,v.hull+9*R)),a.hullRegen>0&&!E.netAuthority&&v.hull<v.maxHull&&(v.hull=Math.min(v.maxHull,v.hull+a.hullRegen*R)),we-=R,ke-=R,lt-=R,at-=R,ue-=R,Lt-=R,v.jumpReady=we<=0?1:1-we/Vl,v.parked){l.set(0,0,0),X=0,v.speed=0,v.boosting=!1,v.throttle01=0,ee(),v.aimTarget=null,me(R);return}v.mode==="hover"?dt(R,K):Et(R,K),N(),v.alive&&($(R),v.alive&&(Ut-=R,Ut<=0&&v.shield<v.maxShield&&(v.shield=Math.min(v.maxShield,v.shield+a.shieldRegen*R)),J(R,K),me(R),v.speed=l.length(),v.throttle01=zt(X/a.boostSpeed,0,1)))}function k(){M=w=r=0,Ee=P=0,c.rotation.set(0,0,0),o.userData.bank=0,v.bank=0,ke=0,we=0,lt=0,at=0,Ye=0,Wt=0,Ge=1,je=!1}function be(R){let A=R==="hover"?"hover":"space";S.set(0,0,-1).applyQuaternion(f),v.mode=A,A==="hover"&&(L=Math.atan2(-S.x,-S.z),fe=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I)),M=w=r=0,ke=0}function gt(R,A){if(R&&s.set(R.x,R.y,R.z),A&&(A.x||A.y||A.z)?S.set(A.x,A.y,A.z).normalize():S.set(0,0,-1).applyQuaternion(f),X=v.throttleMode?a.cruise*Math.max(0,v.throttle):a.cruise*.5,v.mode==="hover"){L=Math.atan2(-S.x,-S.z),fe=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I),l.set(-Math.sin(L)*X,0,-Math.cos(L)*X);let y=E.world;if(y&&y.heightAt){let K=y.heightAt(s.x,s.z);y.hazardLevel!=null&&Number.isFinite(y.hazardLevel)&&K<y.hazardLevel&&(K=y.hazardLevel),Number.isFinite(K)&&(s.y<K+ir&&(s.y=K+ir),v.altitude=s.y-K)}}else F.lookAt(z,S,Math.abs(S.y)>.99?Ne:Le),f.setFromRotationMatrix(F),l.copy(S).multiplyScalar(X);k(),ee(),v.aimTarget=null,v.invuln=I0,v.speed=X,v.throttle01=zt(X/a.boostSpeed,0,1),Ke.set(0,0,-1).applyQuaternion(f),v.aimPoint.copy(s).addScaledVector(Ke,vs),o.updateMatrixWorld(!0)}function _t(R){ht=!!R,o.visible=ht&&v.alive}function mt(){v.heat=0,v.venting=!1;for(let R in _)delete _[R];for(let R in v.pw)v.pw[R]=0;$n(),v.hull=v.maxHull,v.shield=v.maxShield,v.energy=1,v.missiles=v.maxMissiles,v.alive=!0,v.mode="space",v.boosting=!1,v.invuln=0,v.hazard=null,v.lastUpgrade=null,s.set(0,0,0),f.identity(),l.set(0,0,0),X=0,L=0,fe=0,pe=!1,Q=0,D=0,Re=0,Ut=0,ue=0,ot=0,Lt=0,Xt=0,pt=0,ie=0,t.hullMat.emissive.setRGB(0,0,0),k(),ee(),v.aimTarget=null,v.aimPoint.set(0,0,-vs),v.speed=0,v.throttle01=0,v.altitude=0,v.boundaryWarning=0,v.jumpReady=1,o.visible=ht,Fn()}return mt(),v}var sn=Math.PI*2,xs=new Fi,Ms=new Fi,ra=new Dn,Ss=new zi,Nr=new se,Dr=new se,no=new se,or=new nt,ln=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,o,c){return Ms.compose(Nr.set(t[0],t[1],t[2]),ra.setFromEuler(Ss.set(o[0],o[1],o[2])),Dr.setScalar(c||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(Ms):t.identity()}add(t,o={}){let c=t.index?t.toNonIndexed():t,s=o.s===void 0?1:o.s;typeof s=="number"?Dr.set(s,s,s):Dr.set(s[0],s[1],s[2]),o.q?ra.copy(o.q):o.r?ra.setFromEuler(Ss.set(o.r[0],o.r[1],o.r[2])):ra.identity(),o.p?Nr.set(o.p[0],o.p[1],o.p[2]):Nr.set(0,0,0),xs.compose(Nr,ra,Dr),this.hasBase&&xs.premultiply(Ms),o.c&&o.c.isColor?or.copy(o.c):or.set(o.c===void 0?8947848:o.c);let f=c.attributes.position,l=f.count-f.count%3,a=o.j===void 0?.07:o.j,_=o.g||0;for(let n=0;n<l;n+=3){let E=1+(this.rng()-.5)*2*a;for(let M=0;M<3;M++)no.fromBufferAttribute(f,n+M).applyMatrix4(xs),this.pos.push(no.x,no.y,no.z),this.col.push(or.r*E,or.g*E,or.b*E),this.glow.push(_)}return c!==t&&c.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new Eo;return t.setAttribute("position",new Qi(this.pos,3)),t.setAttribute("color",new Qi(this.col,3)),t.setAttribute("glow",new Qi(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},it=(i,t,o)=>new Xi(i,t,o),Ht=(i,t,o,c=8,s=!1)=>new Cn(i,t,o,c,1,s),zn=(i,t=10,o=7)=>new $i(i,t,o),nc=(i,t=0)=>new Pi(i,t),di=(i,t,o=6,c=24,s=sn)=>new Gn(i,t,o,c,s),Bi=(i,t,o=6)=>new qi(i,t,o);function Ta(i,t=1,o={}){let c=Yi((i*9973^1540483477)>>>0),s=new Pi(1,t),f=s.attributes.position,l=c()*sn,a=c()*sn,_=c()*sn,n=c()*sn,E=o.sx||.85+c()*.4,M=o.sy||.68+c()*.36,w=o.sz||.85+c()*.4,r=o.amp===void 0?.2:o.amp,L=[],fe=o.cuts===void 0?3:o.cuts;for(let pe=0;pe<fe;pe++){let Q=c()*2-1,D=c()*sn,Re=Math.sqrt(1-Q*Q);L.push(Re*Math.cos(D),Q,Re*Math.sin(D),.55+c()*.3)}let X=0;for(let pe=0;pe<f.count;pe++){let Q=f.getX(pe),D=f.getY(pe),Re=f.getZ(pe),we=1+r*Math.sin(Q*3.1+l)*Math.sin(D*2.7+a)*Math.sin(Re*3.3+_)+r*.4*Math.sin(Q*7.3+D*5.1+Re*6.2+n);Q*=we,D*=we,Re*=we;for(let lt=0;lt<L.length;lt+=4){let at=Q*L[lt]+D*L[lt+1]+Re*L[lt+2]-L[lt+3];at>0&&(Q-=L[lt]*at*.9,D-=L[lt+1]*at*.9,Re-=L[lt+2]*at*.9)}Q*=E,D*=M,Re*=w,f.setXYZ(pe,Q,D,Re);let ke=Math.sqrt(Q*Q+D*D+Re*Re);ke>X&&(X=ke)}return s.scale(1/X,1/X,1/X),s}function ic(i={}){let t=new Ja({vertexColors:!0,flatShading:!0,roughness:i.roughness??.78,metalness:i.metalness??.15}),o=Bo("glow","float"),c=Mr.x.mul(.23).add(Mr.z.mul(.17)).add(Mr.y.mul(.11)),s=ia(.6,gi(Ji.mul(i.blinkRate??3.2).add(c))),f=o.max(0).add(o.negate().max(0).mul(s));return t.emissiveNode=Bo("color","vec3").mul(f),t}function oc(i={}){let t=new Ja({vertexColors:!0,flatShading:!0,roughness:i.roughness??.94,metalness:i.metalness??.05});if(i.spin){let o=Bo("spin","vec4"),c=Bo("ctr","vec3"),s=Ji.mul(o.w),f=Ka(s),l=gi(s),a=dl.sub(c),_=o.xyz;t.positionNode=c.add(a.mul(f)).add(fl(_,a).mul(l)).add(_.mul(xo(_,a)).mul(f.oneMinus()))}return t}function ac(i){let t=i.count,o=i.box,c=i.rng||Math.random,s=new Float32Array(t*4);for(let D=0;D<t*4;D++)s[D]=c();let f=$a(new Ho(s,4)),l=vn(new se),a=vn(new nt(i.color)),_=vn(i.opacity??1),n=i.flutter||0,E=f.w.mul(sn),M=Er(f.xyz.add(l.div(o)).sub(ls.div(o))).sub(.5).mul(o),w=mn(gi(Ji.mul(1.3).add(E)),gi(Ji.mul(.9).add(E.mul(1.7))).mul(.5),Ka(Ji.mul(1.1).add(E.mul(2.3)))).mul(n),r=new er({transparent:!0,depthWrite:!1,blending:i.additive?Bn:Jr});r.positionNode=ls.add(M).add(w),r.scaleNode=bn(i.size).mul(f.w.mul(.8).add(.6));let L=bn(1).sub(yi(.62,.98,M.length().div(o*.5))),fe=lo().sub(.5).length().mul(2),X=bn(1).sub(yi(.15,1,fe)),pe=a;i.twinkle&&(pe=a.mul(gi(Ji.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(i.twinkle).add(.3))),i.embers&&(pe=a.mul(ia(1-i.embers,f.y).mul(3.2).add(.35))),r.colorNode=pe,r.opacityNode=X.mul(L).mul(_),r.fog=!!i.fog;let Q=new Va(r);return Q.count=t,Q.frustumCulled=!1,Q.renderOrder=5,{object:Q,uDrift:l,uColor:a,uOpacity:_,update(D,Re,we,ke){l.value.x+=Re*D,l.value.y+=we*D,l.value.z+=ke*D},dispose(){r.dispose()}}}var ba=0,Ra=1,Ts=2;function bs(i,t,o,c,s,f,l,a,_,n,E,M,w){let r={position:new se,radius:0,type:i,r:a,ax:t,ay:o,az:c,bx:s,by:f,bz:l,nx:_,ny:n,nz:E,R:M||0,ref:w||null,active:!0,_hs:0};return i===Ra?(r.position.set((t+s)/2,(o+f)/2,(c+l)/2),r.radius=Math.hypot(s-t,f-o,l-c)/2+a):(r.position.set(t,o,c),r.radius=i===Ts?M+a:a),r}var Aa=(i,t,o,c,s)=>bs(ba,i,t,o,i,t,o,c,0,1,0,0,s),K0=(i,t,o,c,s,f,l,a)=>bs(Ra,i,t,o,c,s,f,l,0,1,0,0,a),Rs=(i,t,o,c,s,f,l,a,_)=>bs(Ts,i,t,o,i,t,o,a,c,s,f,l,_),Vn={x:0,y:0,z:0};function Or(i,t,o,c){if(i.type===ba){Vn.x=i.ax,Vn.y=i.ay,Vn.z=i.az;return}if(i.type===Ra){let w=i.bx-i.ax,r=i.by-i.ay,L=i.bz-i.az,fe=w*w+r*r+L*L,X=fe>0?((t-i.ax)*w+(o-i.ay)*r+(c-i.az)*L)/fe:0;X=X<0?0:X>1?1:X,Vn.x=i.ax+w*X,Vn.y=i.ay+r*X,Vn.z=i.az+L*X;return}let s=t-i.ax,f=o-i.ay,l=c-i.az,a=s*i.nx+f*i.ny+l*i.nz,_=s-i.nx*a,n=f-i.ny*a,E=l-i.nz*a,M=Math.sqrt(_*_+n*n+E*E);M<1e-6&&(Math.abs(i.nx)<.9?(_=0,n=-i.nz,E=i.ny):(_=i.nz,n=0,E=-i.nx),M=Math.sqrt(_*_+n*n+E*E)),Vn.x=i.ax+_/M*i.R,Vn.y=i.ay+n/M*i.R,Vn.z=i.az+E/M*i.R}function Fr(i,t,o,c,s,f){Or(i,t,o,c);let l=t-Vn.x,a=o-Vn.y,_=c-Vn.z,n=l*l+a*a+_*_,E=i.r+s;if(n>=E*E)return 0;let M=Math.sqrt(n);return M>1e-6?f.set(l/M,a/M,_/M):f.set(0,1,0),E-M}function As(i,t,o,c,s,f,l,a,_){let n=-1;if(i.type===ba)n=rr(t,o,c,s,f,l,i.ax,i.ay,i.az,i.r);else if(i.type===Ra)n=j0(t,o,c,s,f,l,i);else{let pe=rr(t,o,c,s,f,l,i.ax,i.ay,i.az,i.R+i.r);if(pe<0||pe>a)return-1;for(let Q=0;Q<48&&pe<=a;Q++){let D=t+s*pe,Re=o+f*pe,we=c+l*pe;Or(i,D,Re,we);let ke=Math.hypot(D-Vn.x,Re-Vn.y,we-Vn.z)-i.r;if(ke<.03){n=pe;break}pe+=ke}}if(n<0||n>a)return-1;let E=t+s*n,M=o+f*n,w=c+l*n;Or(i,E,M,w);let r=E-Vn.x,L=M-Vn.y,fe=w-Vn.z,X=Math.sqrt(r*r+L*L+fe*fe);return X>1e-6?_.set(r/X,L/X,fe/X):_.set(-s,-f,-l),n}function rr(i,t,o,c,s,f,l,a,_,n){let E=i-l,M=t-a,w=o-_,r=E*c+M*s+w*f,L=E*E+M*M+w*w-n*n;if(L<=0)return 0;let fe=r*r-L;return fe<0||r>0?-1:-r-Math.sqrt(fe)}function j0(i,t,o,c,s,f,l){let a=l.bx-l.ax,_=l.by-l.ay,n=l.bz-l.az,E=i-l.ax,M=t-l.ay,w=o-l.az,r=a*a+_*_+n*n,L=a*c+_*s+n*f,fe=a*E+_*M+n*w,X=c*E+s*M+f*w,pe=E*E+M*M+w*w,Q=l.r;if(Or(l,i,t,o),(i-Vn.x)**2+(t-Vn.y)**2+(o-Vn.z)**2<=Q*Q)return 0;let D=r-L*L;if(D>1e-9){let ke=r*X-fe*L,lt=r*pe-fe*fe-Q*Q*r,at=ke*ke-D*lt;if(at<0)return-1;let Ut=(-ke-Math.sqrt(at))/D,Ye=fe+Ut*L;if(Ye>0&&Ye<r)return Ut>=0?Ut:-1;let Wt=Ye<=0?l.ax:l.bx,Lt=Ye<=0?l.ay:l.by,Xt=Ye<=0?l.az:l.bz;return rr(i,t,o,c,s,f,Wt,Lt,Xt,Q)}let Re=rr(i,t,o,c,s,f,l.ax,l.ay,l.az,Q),we=rr(i,t,o,c,s,f,l.bx,l.by,l.bz,Q);return Re<0?we:we<0?Re:Math.min(Re,we)}function rc(i){let t=Ml(i),o=[],c=[],s=new se,f=new se,l={t:-1,collider:null,normal:new se};return{list:o,hit:l,add(a){return o.push(a),t.insert(a),a},collide(a,_,n,E,M,w){s.set(a,_,n),t.query(s,E,c);let r=0;for(let L=0;L<c.length;L++){let fe=c[L];if(!fe.active||fe===w)continue;let X=Fr(fe,a,_,n,E,f);X>r&&(r=X,M.copy(f),l.collider=fe)}return r},raycast(a,_,n,E,M,w,r){l.t=-1,l.collider=null;let L=1/0,fe=i;for(let X=0;X<r;X+=fe){let pe=Math.min(r,X+fe),Q=(X+pe)*.5;s.set(a+E*Q,_+M*Q,n+w*Q),t.query(s,(pe-X)*.5+.01,c);for(let D=0;D<c.length;D++){let Re=c[D];if(!Re.active)continue;let we=As(Re,a,_,n,E,M,w,r,f);we>=0&&we<L&&(L=we,l.t=we,l.collider=Re,l.normal.copy(f))}if(L<=pe)break}return l.t>=0},near(a,_,n,E){t.query(a,_,c);let M=E;for(let w=0;w<c.length;w++){let r=c[w];if(!r.active)continue;let L=_+r.radius;r.position.distanceToSquared(a)<L*L&&(n[M++]=r)}return M},overlaps(a,_,n,E){s.set(a,_,n),t.query(s,E,c);for(let M=0;M<c.length;M++){let w=c[M];if(w.active&&Fr(w,a,_,n,E,f)>0)return!0}return!1},clear(){t.clear(),o.length=0}}}var Xn=(i,t,o,c)=>({t:ba,a:[i,t,o],r:c}),Ln=(i,t,o,c,s,f,l)=>({t:Ra,a:[i,t,o],b:[c,s,f],r:l}),Z0=(i,t,o,c,s,f,l,a)=>({t:Ts,a:[i,t,o],n:[c,s,f],R:l,r:a}),ui=new se,Wo=new se,Ur=new se,s1=new Fi;function sc(i,t,o,c,s){for(let f=0;f<i.length;f++){let l=i[f];ui.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t);let a;l.t===ba?a=Aa(ui.x,ui.y,ui.z,l.r*o,c):l.t===Ra?(Wo.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),a=K0(ui.x,ui.y,ui.z,Wo.x,Wo.y,Wo.z,l.r*o,c)):(Ur.set(l.n[0],l.n[1],l.n[2]).transformDirection(t),a=Rs(ui.x,ui.y,ui.z,Ur.x,Ur.y,Ur.z,l.R*o,l.r*o,c)),s.push(a)}return s}var Sa=11844808,To=9081502,bo=4870748,Q0=1846362,zo=16766106,ar=8382207,Ro=16725032,$0=4259696,Xo=16742950;function lc(i){let t=new ln(i),o=new ln(i);t.add(Ht(7,7,124,10),{c:To});for(let s of[-30,-18,18,30])t.add(Ht(9,9,4,10),{p:[0,s,0],c:bo});t.add(zn(18,16,10),{c:Sa}),t.add(di(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:zo,g:2.4,j:0});for(let s of[-8.5,8.5])t.add(di(16,.6,4,36),{p:[0,s,0],r:[Math.PI/2,0,0],c:zo,g:2,j:0});t.add(Ht(13,13,16,12),{p:[0,46,0],c:Sa}),t.add(di(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:zo,g:2.2,j:0}),t.add(di(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:ar,g:1.8,j:0}),t.add(Bi(13,9,12),{p:[0,58.5,0],c:To}),t.add(Ht(.6,.6,30,5),{p:[0,76,0],c:bo}),t.add(Bi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:Sa}),t.add(zn(1.2,6,4),{p:[0,91.5,0],c:Ro,g:-5,j:0}),t.add(Ht(10,11,20,10),{p:[0,-48,0],c:Sa}),t.add(Bi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:To}),t.add(di(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:zo,g:2,j:0});for(let s of[-1,1])t.add(it(44,4,4),{p:[s*32,-40,0],c:To}),t.add(it(7,9,9),{p:[s*56,-40,0],c:Sa}),t.add(it(.6,5,5),{p:[s*59.8,-40,0],c:ar,g:1.6,j:0}),t.add(zn(.9,6,4),{p:[s*56,-34.6,0],c:s>0?$0:Ro,g:-4,j:0});for(let s of[-1,1]){t.add(it(2.4,2.4,74),{p:[0,32,s*44],c:bo});for(let f=0;f<3;f++){let l=s*(21+f*22);t.add(it(32,.5,19),{p:[0,32,l],c:Q0,j:.15}),t.add(it(32.6,.7,.7),{p:[0,32,l-9.6],c:To}),t.add(it(32.6,.7,.7),{p:[0,32,l+9.6],c:To})}t.add(zn(.8,6,4),{p:[0,33.5,s*81],c:zo,g:-3.5,j:0})}for(let s=0;s<9;s++)t.add(it(.8,.8,.8),{p:[7.3,-27+s*6.6,0],c:s%2?ar:zo,g:-2.6,j:0});o.add(di(62,5.6,8,72),{r:[Math.PI/2,0,0],c:Sa}),o.add(di(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:zo,g:2.3,j:0}),o.add(di(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:ar,g:1.5,j:0});for(let s=0;s<4;s++){let f=s*Math.PI/2;o.add(Ht(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:To})}for(let s=0;s<12;s++){let f=s*sn/12+.26;o.add(it(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:s%3?To:bo}),o.add(zn(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:s%2?Ro:ar,g:-3,j:0})}let c=[Ln(0,-66,0,0,62,0,10),Xn(0,0,0,19),Xn(0,47,0,14),Xn(0,-50,0,12),Ln(-60,-40,0,60,-40,0,5),Ln(0,32,-78,0,32,-12,10),Ln(0,32,12,0,32,78,10),Z0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:o.build(),colliders:c,radius:100}}function cc(i){let t=new ln(i),o=5922664,c=4541010,s=3027512,f=9054756,l=3814964,a=(M,w,r,L,fe,X)=>t.add(Ht(L,r,w-M,6),{p:[0,0,(M+w)/2],r:[Math.PI/2,0,0],s:[1,1,fe],c:X});a(-150,-95,5,15,.55,o),a(-95,-16,15,24,.58,o),t.add(it(6,6,120),{p:[0,12,-80],c}),t.add(it(46,2,40),{p:[0,-2,-45],c}),t.add(it(48,.8,4),{p:[0,-.6,-64],c:f});for(let M of[-118,-70,-38]){t.add(it(8,3,8),{p:[0,16,M],c:s}),t.add(Ht(3.6,4,3,8),{p:[0,19,M],c});for(let w of[-1,1])t.add(Ht(.6,.6,12,5),{p:[w*1.4,19.6,M-6],r:[Math.PI/2+(M===-70?.25:0),0,0],c:s})}for(let M=0;M<10;M++){let w=-140+i()*120,r=i()<.5?-1:1;t.add(it(2+i()*3,1.5+i()*2,2+i()*4),{p:[r*(6+(w+150)*.12),(i()-.3)*8,w],c:Xo,g:2.6+i()*1.5,j:0})}for(let M=0;M<5;M++)t.add(di(19-M*1.2,.7,4,10,Math.PI*(.9+i()*.4)),{p:[0,0,-14+M*2.2],r:[0,0,i()*2],s:[1,.62,1],c:l});t.add(it(10,6,6),{p:[3,-2,-13],c:Xo,g:3.4,j:0}),t.add(zn(1.1,6,4),{p:[0,8,-150],c:Ro,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),a(0,108,24,26,.6,o),t.add(it(54,2.2,46),{p:[0,-3,50],c}),t.add(it(56,.9,4),{p:[0,-1.6,30],c:f}),t.add(it(13,22,18),{p:[0,22,66],c}),t.add(it(20,5,11),{p:[0,34,64],c:o}),t.add(it(18,1.1,.4),{p:[0,34.6,58.4],c:zo,g:1.1,j:0}),t.add(Ht(.5,.5,14,5),{p:[4,43,66],c:s}),t.add(zn(.9,6,4),{p:[4,50.5,66],c:Ro,g:-4.5,j:0});for(let[M,w,r]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(Ht(8,7,14,10),{p:[M,w,113],r:[Math.PI/2,0,0],c:s}),t.add(Ht(5.6,5.6,.6,10),{p:[M,w,120.2],r:[Math.PI/2,0,0],c:r?5943551:1711136,g:r?1.4:0,j:0});for(let M=0;M<6;M++)t.add(it(2.5,2,3),{p:[(i()-.5)*40,6+i()*8,10+i()*90],c:Xo,g:2.4+i(),j:0});for(let M=0;M<4;M++)t.add(di(21-M*1.4,.8,4,10,Math.PI*(.8+i()*.5)),{p:[0,0,1+M*2],r:[0,0,1+i()*2],s:[1,.6,1],c:l});let _=t.baseMatrix(new Fi);t.clearBase();let n=[Ln(0,0,-146,0,0,-95,9),Ln(0,0,-95,0,0,-18,17),Xn(0,14,-80,8)],E=[Ln(0,0,4,0,0,106,19),Xn(0,24,66,13),Xn(0,2,114,15)];return J0(E,_,n),{hull:t.build(),colliders:n,radius:160}}function J0(i,t,o){for(let c of i)ui.set(c.a[0],c.a[1],c.a[2]).applyMatrix4(t),c.t===ba?o.push(Xn(ui.x,ui.y,ui.z,c.r)):(Wo.set(c.b[0],c.b[1],c.b[2]).applyMatrix4(t),o.push(Ln(ui.x,ui.y,ui.z,Wo.x,Wo.y,Wo.z,c.r)))}function fc(i,t,o,c,s,f){let l=Math.floor(t()*6);i.setBase([o,c,s],[t()*sn,t()*sn,t()*sn],f);let a=[To,bo,5922664,6965818][Math.floor(t()*4)],_;switch(l){case 0:i.add(it(14,.9,8),{c:a}),i.add(it(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),_=7.5;break;case 1:i.add(it(1.4,1.4,24),{c:bo}),i.add(it(1.4,1.4,24),{p:[4,0,0],c:bo});for(let n=-2;n<=2;n++)i.add(it(4,.6,.6),{p:[2,0,n*5],r:[0,.6,0],c:bo});_=12;break;case 2:i.add(it(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),i.add(it(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),_=7.5;break;case 3:i.add(Ta(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),_=4.5;break;case 4:i.add(Ht(2.2,2.2,12,8),{c:a}),i.add(Ht(2.5,2.5,1,8),{p:[0,4,0],c:bo}),_=6.5;break;default:i.add(it(8,5,8),{c:a}),i.add(it(3,2,3),{p:[1,2.8,1],c:Xo,g:2.6,j:0}),_=6;break}return i.clearBase(),_*f}function uc(i,t=45){let o=new ln(i),c=new ln(i),s=9214122,f=3818064,l=7334143;o.add(di(t,3,10,80),{c:s}),o.add(di(t+3.3,1,6,80),{c:f}),o.add(di(t-2.7,.5,4,80),{c:l,g:2.6,j:0});for(let a=0;a<12;a++){let _=a*sn/12,n=Math.cos(_),E=Math.sin(_);o.add(it(7,9,10),{p:[n*t,E*t,0],r:[0,0,_],c:a%3===0?12897496:s}),o.add(it(.6,7.6,10.5),{p:[n*(t+3.6),E*(t+3.6),0],r:[0,0,_],c:l,g:2.3,j:0})}for(let a=0;a<4;a++){let _=a*sn/4+sn/8,n=Math.cos(_),E=Math.sin(_);o.add(it(16,4,4),{p:[n*(t+10),E*(t+10),0],r:[0,0,_],c:f}),o.add(Bi(3.2,7,6),{p:[n*(t+17),E*(t+17),0],r:[0,0,_-Math.PI/2],c:s}),o.add(zn(1.6,8,6),{p:[n*(t+21),E*(t+21),0],c:l,g:4,j:0})}c.add(di(t-5.5,.6,4,72),{c:l,g:3,j:0});for(let a=0;a<24;a++){let _=a*sn/24,n=Math.cos(_),E=Math.sin(_);c.add(it(2.2,.8,.8),{p:[n*(t-5.5),E*(t-5.5),0],r:[0,0,_],c:a%2?16777215:l,g:2.5,j:0})}return{frame:o.build(),inner:c.build(),R:t,innerR:t-3}}function l1(i){let t=new ln(i),o=6287584;t.add(Ht(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(Ht(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(di(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.6,j:0}),t.add(di(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.2,j:0});for(let c=0;c<6;c++){let s=c*sn/6+sn/12,f=Math.cos(s),l=Math.sin(s);t.add(it(.6,.6,.6),{p:[f*7.9,1.25,l*7.9],c:o,g:-3,j:0}),t.add(it(1.6,.2,.5),{p:[f*5,1.32,l*5],r:[0,-s,0],c:o,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function ep(i,t){let o=new ln(i),c=t.concrete;o.add(it(12,3.8,9),{p:[0,1.6,0],c}),o.add(it(13,.9,10),{p:[0,3.9,0],c:5591626}),o.add(it(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c}),o.add(it(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),o.add(it(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),o.add(Ht(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),o.add(it(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:Ro,g:-3,j:0}),o.add(Ht(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let s=0;s<4;s++)o.add(it(1.6,.7,1),{p:[-6.6+s*1.5*(s%2?1:.6),.35,5.6+s%2*.3],r:[0,i()*.4,0],c:t.sandbags,j:.12});return{geometry:o.build(),colliders:[Xn(-3,1.6,0,5.3),Xn(3,1.6,0,5.3)]}}function tp(i){let t=new ln(i),o=6179390;return t.add(it(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:o}),t.add(it(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:o}),t.add(it(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[Xn(0,1.2,0,2)]}}function np(i,t){let o=new ln(i);for(let c=0;c<2;c++)for(let s=0;s<5-c;s++){let f=-3.4+s*1.7+c*.85,l=Math.abs(f)*Math.abs(f)*.06;o.add(it(1.65,.72,.95),{p:[f,.36+c*.7,l],r:[0,-f*.12+(i()-.5)*.15,(i()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:o.build(),colliders:[Xn(-2.6,.7,.4,1.3),Xn(0,.7,0,1.3),Xn(2.6,.7,.4,1.3)]}}function ip(i){let t=new ln(i),o=4078132,c=2762532,s=5917242;t.add(it(4.2,1.6,7),{p:[0,1.4,0],c:o}),t.add(it(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:o});for(let f of[-1,1]){t.add(it(1.1,1.3,7.6),{p:[f*2.5,.7,0],c});for(let l=0;l<4;l++)t.add(Ht(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+l*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(Ht(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:s}),t.add(Ht(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c}),t.add(it(.8,.5,.8),{p:[-1,2.2,2.4],c:Xo,g:1.6,j:0}),t.add(it(.5,.4,.6),{p:[1.4,2.1,-1.5],c:Xo,g:1.2,j:0}),{geometry:t.build(),colliders:[Xn(0,1.6,-1.8,2.8),Xn(0,1.6,1.8,2.8)]}}function op(i){let t=new ln(i),o=6975094,c=4869718,s=2788040;t.add(Ht(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:o}),t.add(Bi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c}),t.add(it(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c}),t.add(it(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c}),t.add(it(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:o}),t.add(it(17,.6,1.2),{p:[0,2.8,-6],c:s}),t.add(it(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(di(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+i()],s:[1,.64,1],c:3814964});return t.add(it(3,2,2.4),{p:[2.5,2.4,4],c:Xo,g:2.6,j:0}),t.add(it(2,1.4,2),{p:[-3.5,1,20],c:Xo,g:3,j:0}),t.add(zn(.6,6,4),{p:[0,12,21],c:Ro,g:-4,j:0}),{geometry:t.build(),colliders:[Ln(0,.5,-30,0,.5,-6,5.6),Ln(0,.5,-6,0,.5,23,7.5),Ln(-18,-1.2,8,8,-1.2,8,3.2)]}}function ap(i){let t=new ln(i),o=7238264,c=4869716,s=34;for(let f=0;f<4;f++){let l=f*sn/4+sn/8,a=Math.cos(l),_=Math.sin(l);t.add(Ht(.22,.3,s,4),{p:[a*1.2,s/2,_*1.2],r:[_*.06,0,-a*.06],c:o})}for(let f=3;f<s-2;f+=4.5){let l=2.6-f*.035;t.add(it(l*1.9,.18,.18),{p:[0,f,l*.95*.72],c}),t.add(it(l*1.9,.18,.18),{p:[0,f,-l*.95*.72],c}),t.add(it(.18,.18,l*1.9),{p:[l*.95*.72,f,0],c}),t.add(it(.18,.18,l*1.9),{p:[-l*.95*.72,f,0],c})}return t.add(Bi(2.6,1.1,10),{p:[1.8,s*.72,0],r:[0,0,-1.9],c:13685976}),t.add(Bi(1.8,.8,10),{p:[-1.5,s*.55,.6],r:[.3,0,1.8],c:13685976}),t.add(it(2.2,1.6,2.2),{p:[0,1,0],c}),t.add(Ht(.12,.12,6,4),{p:[0,s+3,0],c:o}),t.add(zn(.55,6,4),{p:[0,s+6.2,0],c:Ro,g:-5,j:0}),t.add(zn(.35,6,4),{p:[1.1,s*.5,1.1],c:Ro,g:-3.5,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,s+5,0,1.9)]}}function rp(i){let t=new ln(i),o=14725152,c=1973790;t.add(Ht(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(zn(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(Ht(2.26,2.26,.6,12,!0),{p:[0,2,0],c:o}),t.add(Ht(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c}),t.add(Ht(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:o}),t.add(Ht(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(zn(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let s=0;s<4;s++){let f=s*sn/4+.4;t.add(it(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[Ln(0,1.9,0,0,4.6,0,2.4)]}}function sp(i,t){let o=new ln(i);return o.add(Ta(Math.floor(i()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:o.build(),colliders:[Xn(0,.35,0,.82)]}}function lp(i,t){let o=new ln(i),c=0,s=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let l=2.6-f*.45,a=3.4+i()*1.4;o.add(Ta(Math.floor(i()*1e6),0,{sy:1}),{p:[0,c+a/2,0],s:[l,a*.62,l],c:s[f],j:.08}),c+=a*.92}return o.add(Ta(Math.floor(i()*1e6),0),{p:[.3,c+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:o.build(),colliders:[Ln(0,0,0,0,c,0,2.2),Xn(.3,c+.8,0,3)]}}function cp(i,t){let o=new ln(i),c=5929530,s=4876850;o.add(Ht(.55,.7,6.5,7),{p:[0,3.25,0],c}),o.add(zn(.55,7,4),{p:[0,6.5,0],c});for(let[f,l,a]of[[1,2.6,2.4],[-1,3.6,1.8]])o.add(Ht(.36,.36,1.4,6),{p:[f*.9,l,0],r:[0,0,Math.PI/2],c:s}),o.add(Ht(.36,.4,a,6),{p:[f*1.55,l+a/2,0],c:s}),o.add(zn(.28,6,4),{p:[f*1.55,l+a+.1,0],c:t.accent,g:1.6,j:0});return o.add(zn(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:o.build(),colliders:[Ln(0,0,0,0,6.5,0,.9)]}}function fp(i){let t=new ln(i),o=4+Math.floor(i()*3);for(let c=0;c<o;c++){let s=c*sn/o+i(),f=c===0?0:.25+i()*.35,l=c===0?11:5+i()*5,a=c===0?1.6:.8+i()*.6;t.add(Bi(a,l,5),{p:[Math.cos(s)*(c?1.4:0),l/2-.3,Math.sin(s)*(c?1.4:0)],r:[Math.sin(s)*f,i()*sn,-Math.cos(s)*f],c:i()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,9,0,1.6)]}}function up(i){let t=new ln(i);t.add(Ht(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let o=0;o<4;o++){let c=3.4-o*.7,s=3+o*2.4;t.add(Bi(c,3.6,7),{p:[0,s+1.8,0],r:[0,i(),0],c:2381898}),t.add(Bi(c*.82,1.3,7),{p:[0,s+3,0],r:[0,i(),0],c:15660280})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,12,0,1.4)]}}function dp(i){let t=new ln(i),o=5+Math.floor(i()*4),c=0;for(let s=0;s<o;s++){let f=i()*sn,l=s===0?0:1.2+i()*1.6,a=3+i()*7;c=Math.max(c,a),t.add(Ht(.85,.9,a,6),{p:[Math.cos(f)*l,a/2,Math.sin(f)*l],c:i()<.5?2367518:3156520,j:.1})}return t.add(it(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,i()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,c,0,2.4)]}}function pp(i){let t=new ln(i);t.add(Ht(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(Ht(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let o=0;o<5;o++){let c=i()*sn;t.add(it(.25,.2,2.4),{p:[Math.cos(c)*2.4,1.5,Math.sin(c)*2.4],r:[.6,-c,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[Xn(0,1.2,0,3.2)]}}function hp(i,t){let o=new ln(i),c=5916214,s=t.foliage,f=4104288,l=t.accent,a=26;o.add(Ht(1.3,2.4,a,7,!0),{p:[0,a/2,0],c});for(let _=0;_<3;_++){let n=_*sn/3+i();o.add(Bi(1.1,6,5),{p:[Math.cos(n)*2.2,1.6,Math.sin(n)*2.2],r:[Math.sin(n)*1,0,-Math.cos(n)*1],c})}for(let _=0;_<3;_++){let n=_*sn/3+i(),E=Math.cos(n),M=Math.sin(n),w=a-6+_*2.5;o.add(Ht(.4,.6,7,5,!0),{p:[E*3,w,M*3],r:[M*.9,0,-E*.9],c}),o.add(zn(5.5-_*.6,8,4),{p:[E*5.6,w+3,M*5.6],s:[1,.36,1],c:_%2?f:s,j:.1});for(let r=0;r<2;r++)o.add(nc(.5,0),{p:[E*5.6+(i()-.5)*6,w+1.2,M*5.6+(i()-.5)*6],c:l,g:2.2,j:0})}return o.add(zn(8,9,4),{p:[0,a+2,0],s:[1,.34,1],c:s,j:.1}),o.add(zn(5,8,4),{p:[.8,a+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:o.build(),colliders:[Ln(0,0,0,0,a,0,2.6),Xn(0,a+2.5,0,8.5)]}}function mp(i){let t=new ln(i),o=7+Math.floor(i()*3);for(let c=0;c<o;c++){let s=c*sn/o+i()*.4,f=Math.cos(s),l=Math.sin(s),a=2.2+i()*1.2;t.add(it(.7,.08,a),{p:[f*a*.45,.6+i()*.3,l*a*.45],r:[.5,-s+Math.PI/2,0],c:i()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function gp(i,t){let o=new ln(i),c=7;o.add(Ht(.7,1.1,c,7),{p:[0,c/2,0],c:14209216}),o.add(zn(4.6,12,5,0),{p:[0,c,0],s:[1,.42,1],c:11553440,j:.1}),o.add(Ht(4.1,4.1,.25,12),{p:[0,c-.25,0],c:t.accent,g:1.4,j:0});for(let s=0;s<6;s++){let f=i()*sn,l=i()*3;o.add(zn(.35,5,3),{p:[Math.cos(f)*l,c+1.75,Math.sin(f)*l],c:15786224})}return{geometry:o.build(),colliders:[Ln(0,0,0,0,c,0,1.2),Xn(0,c+.5,0,4.4)]}}function _p(i){let t=new ln(i),o=9071174,c=0,s=0,f=.12+i()*.18,l=6,a=2.4;for(let _=0;_<l;_++){let n=f*(1+_*.35);t.add(Ht(.36-_*.025,.42-_*.025,a,6,!0),{p:[c+Math.sin(n)*a/2,s+Math.cos(n)*a/2,0],r:[0,0,-n],c:_%2?o:8019004}),c+=Math.sin(n)*a,s+=Math.cos(n)*a}for(let _=0;_<8;_++){let n=_*sn/8+i()*.3;t.add(it(5.6,.1,1.1),{p:[c+Math.cos(n)*2.6,s-.6,Math.sin(n)*2.6],r:[0,-n,-.42],c:_%2?4102706:3046954})}for(let _=0;_<3;_++)t.add(nc(.34,0),{p:[c+(i()-.5)*.8,s-.5,(i()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[Ln(0,0,0,c,s,0,.9)]}}function vp(i,t){let o=new ln(i),c=4+Math.floor(i()*4),s=[11563263,7399679,14708944,10125567],f=0;for(let l=0;l<c;l++){let a=l*sn/c+i(),_=l===0?.05:.3+i()*.4,n=l===0?7+i()*3:2.5+i()*4,E=l===0?1.1:.5+i()*.4,M=Math.cos(a),w=Math.sin(a),r=s[Math.floor(i()*s.length)],L=w*_,fe=-M*_;ra.setFromEuler(Ss.set(L,0,fe)),no.set(0,1,0).applyQuaternion(ra);let X=M*(l?.9:0),pe=w*(l?.9:0);o.add(Ht(E,E*1.05,n,6),{p:[X+no.x*n/2,no.y*n/2-.2,pe+no.z*n/2],r:[L,0,fe],c:r,g:.35,j:.12}),o.add(Bi(E,E*2.2,6),{p:[X+no.x*(n+E*1.1),no.y*(n+E*1.1)-.2,pe+no.z*(n+E*1.1)],r:[L,0,fe],c:r,g:1.6,j:0}),f=Math.max(f,n)}return{geometry:o.build(),colliders:[Ln(0,0,0,0,f*.8,0,1.6)]}}function Ep(i){let t=new ln(i),o=40;t.add(Ht(3.2,3.8,o,6),{p:[0,o/2,0],c:9067224,g:.22,j:.1}),t.add(Bi(3.2,8,6),{p:[0,o+4,0],c:13148415,g:1.8,j:0});for(let c=0;c<3;c++){let s=c*sn/3+i(),f=Math.cos(s),l=Math.sin(s),a=10+i()*10;t.add(Ht(1.3,1.5,a,6),{p:[f*3.4,a/2-.5,l*3.4],r:[l*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,o+6,0,3.8)]}}var c1={bunker:{build:ep,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:tp,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:np,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:ip,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:op,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:ap,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:rp,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:sp,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:lp,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:cp,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:fp,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:up,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:dp,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:pp,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:hp,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:mp,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:gp,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:_p,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:vp,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:Ep,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ei=Math.PI*2,Ci=700,xp=1800,sa=2500,dc=45,Hr=()=>typeof performance<"u"?performance.now():Date.now(),ys=null,sr=192,kr=96,Ca=new se(.28,.92,-.27).normalize();function Mp(){let i=new Uint8Array(sr*kr*4);for(let t=0;t<kr;t++){let o=(t+.5)/kr*Math.PI,c=Math.sin(o),s=-Math.cos(o);for(let f=0;f<sr;f++){let l=(f+.5)/sr*ei,a=-Math.cos(l)*c,_=Math.sin(l)*c,n=a*Ca.x+s*Ca.y+_*Ca.z,E=Math.exp(-n*n*9),M=Sr(a*2.1+3.7,s*2.1,_*2.1,4),w=Sr(a*3.3+11,s*3.3+7,_*3.3,3),r=Sr(a*5.5-4,s*5.5,_*5.5+9,2),L=(t*sr+f)*4;i[L]=Math.min(255,(Tr(.44,.74,M)*(.45+.75*E)+E*.12)*255),i[L+1]=Tr(.5,.74,w)*255,i[L+2]=Tr(.5,.68,r)*E*255,i[L+3]=255}}return i}var ya=null;function Sp(){if(!ya){let t=Yi(14580241),o=64;ya=new Uint8Array(o*o*4);for(let c=0;c<o*o;c++){let s=(t()*.7+t()*.3)*255;ya[c*4]=s,ya[c*4+1]=t()*255,ya[c*4+3]=255}}let i=new ha(ya,64,64,da,ua);return i.wrapS=i.wrapT=ca,i.magFilter=fa,i.minFilter=ka,i.generateMipmaps=!0,i.colorSpace=pa,i.needsUpdate=!0,i}var Vr=i=>[i>>16&255,i>>8&255,i&255],fo=i=>i?i.map(([t,o])=>[t,Vr(o)]):void 0,Br=new se,ws=new se,St=new se,wa=new se,v1=new Dn,pc=new Fi,Gr=new nt,Tp=new se(0,0,1);function E1(i,t){t=t||{};let o=Hr(),c=co[t.envId]?t.envId:"desert",s=t.env||co[c],f=!!t.belt,l=((t.seed|0)>>>0^Ea("space:"+(t.index||0)))>>>0,a=Yi(l),_=!!(i&&i.isPhone),n=t.starColor&&t.starColor.isColor?t.starColor.clone():new nt(1,.92,.8),E=new Zi;E.name="world:space";let M=[],w=[],r=[],L=[],fe=i&&i.camera&&i.camera.far?i.camera.far:3e4,X=Math.max(7e3,Math.min(2e4,fe*.66)),pe=a()*ei,Q=N=>N.applyAxisAngle(al.DEFAULT_UP,pe),D=f?2600:Ci,Re=Q(f?new se(-.35,-.28,-1).setLength(9e3):new se(0,-160,-1790).setLength(xp)),we=Q(new se(170,90,640)),ke=Q(new se(.88+(a()-.5)*.3,.36+(a()-.5)*.3,.22+(a()-.5)*.3).normalize()),lt=80+a()*40,at=Q(new se(.85,.48+(a()-.5)*.3,.25).normalize().multiplyScalar(D+560)).add(Re),Ut=new se().subVectors(Re,we).normalize(),Ye=new ll(n,3.1);Ye.position.copy(ke).multiplyScalar(1e3),Ye.target.position.set(0,0,0);let Wt=n.clone().lerp(new nt(6979839),.6),Lt=new nt(2363930),Xt=new sl(Wt,Lt,.42);E.add(Ye,Ye.target,Xt);let Ge=new Zi;Ge.name="sky";let ue=new Zi;ue.quaternion.setFromEuler(new zi(a()*ei,a()*ei,a()*ei)),Ge.add(ue),E.add(Ge);{ys||(ys=Mp());let N=new ha(ys,sr,kr,da,ua);N.wrapS=ca,N.magFilter=N.minFilter=fa,N.colorSpace=pa,N.needsUpdate=!0,r.push(N);let $=(()=>{let J={};return n.getHSL(J),J.h})(),ae=new nt().setHSL(($+.55+a()*.15)%1,.75,.42),ee=new nt().setHSL(($+.85+a()*.2)%1,.65,.36),Ae=new eo({side:$r,depthWrite:!1,fog:!1}),Fe=oa(N,lo());Ae.colorNode=mn(.0025,.003,.009).add(mn(ae.r,ae.g,ae.b).mul(Fe.r.mul(.34))).add(mn(ee.r,ee.g,ee.b).mul(Fe.g.mul(.2))).mul(bn(1).sub(Fe.b.mul(.7)));let H=new $i(X,48,24),O=new wn(H,Ae);O.renderOrder=20,O.frustumCulled=!1,O.name="nebula",ue.add(O),M.push(H),w.push(Ae)}{let N=_?1300:2e3,$=X*.9,ae=new Float32Array(N*4),ee=new Float32Array(N*4);for(let me=0;me<N;){let Te=a()*2-1,k=a()*ei,be=Math.sqrt(1-Te*Te),gt=be*Math.cos(k),_t=Te,mt=be*Math.sin(k),R=gt*Ca.x+_t*Ca.y+mt*Ca.z;if(a()>.3+.7*Math.exp(-R*R*12))continue;let A=a()<.045,y=me*4;ae[y]=gt*$,ae[y+1]=_t*$,ae[y+2]=mt*$,ae[y+3]=$*.0034*(A?1.7+a()*.8:.55+a()*.9),Gr.setHSL(.55+a()*.17-(a()<.25?.5:0),.2+a()*.45,.8).multiplyScalar(A?3+a()*2:.35+a()*.9),ee[y]=Gr.r,ee[y+1]=Gr.g,ee[y+2]=Gr.b,ee[y+3]=a(),me++}let Ae=$a(new Ho(ae,4)),Fe=$a(new Ho(ee,4)),H=new er({transparent:!0,depthWrite:!1,blending:Bn,fog:!1});H.positionNode=Ae.xyz,H.scaleNode=Ae.w;let O=lo().sub(.5).length().mul(2);H.colorNode=Fe.rgb.mul(gi(Ji.mul(2.2).add(Fe.a.mul(60))).mul(.15).add(.85)),H.opacityNode=bn(1).sub(yi(0,1,O)).pow(2);let J=new Va(H);J.count=N,J.frustumCulled=!1,J.renderOrder=15,J.name="stars",ue.add(J),w.push(H)}{let N=new er({transparent:!0,depthWrite:!1,blending:Bn,fog:!1}),$=lo().sub(.5).mul(2),ae=$.length(),ee=bn(1).sub(yi(.035,.06,ae)),Ae=vr(ae.mul(-9)).mul(1.7).add(vr(ae.mul(-3.2)).mul(.32)),Fe=na(gi(ja($.y,$.x).mul(3))).pow(28).mul(vr(ae.mul(-5))).mul(.55),H=n,O=n.clone().lerp(new nt(1,1,1),.65);N.colorNode=mn(O.r,O.g,O.b).mul(ee.mul(9)).add(mn(H.r,H.g,H.b).mul(Ae.add(Fe))),N.opacityNode=bn(1);let J=new Va(N);J.position.copy(ke).multiplyScalar(X*.8),J.scale.setScalar(X*.5),J.frustumCulled=!1,J.renderOrder=16,J.name="sun",Ge.add(J),w.push(N)}let ot=s.planetLook,pt=vn(ke.clone()),kt=gl({scene:E,uSunDir:pt,isPhone:_}),V=l>>>5&1,ne=t.key||"frontier-"+c+"-"+V,Ee=(N,$,ae)=>{let ee=new nt().setHSL((N%1+1)%1,$,ae);return[ee.r*255,ee.g*255,ee.b*255]},P=a(),Pe=f?{key:ne+":giant",name:"GIANT",type:"gas",paint:"gas",r:D,seed:40+l%50,stops:[[0,Ee(t.tint||0,.4,.28)],[.3,Ee((t.tint||0)+.05,.42,.52)],[.55,Ee((t.tint||0)+.09,.3,.8)],[.8,Ee((t.tint||0)-.03,.45,.42)],[1,Ee(t.tint||0,.3,.84)]],turb:.14,freq:11,detail:.45,tilt:.25+P*.3,spin:.006,atmo:{c:Ee(t.tint||0,.6,.7).map(N=>N/255),p:3,s:.9,k:1.025},ring:"saturn",gap:60,ringColors:[Ee((t.tint||0)+.05,.25,.55),Ee((t.tint||0)+.08,.2,.85)]}:{key:ne+":planet",name:t.planetName||"PLANET",type:"rocky",paint:ot.paint,r:Ci,seed:7+V*31+Ea(c)%40,tilt:.2+P*.35,spin:.004,stops:fo(ot.stops),ocean:fo(ot.ocean),land:fo(ot.land),desert:ot.desert!==void 0?Vr(ot.desert):void 0,sea:ot.sea,clouds:!!ot.clouds,atmo:ot.atmo,moons:[{r:lt,stops:fo(ot.moon)}]},ie=kt.create(Pe,{x:1,y:0});ie.group.position.copy(Re),kt.runBakes(_?320:400);let ht=[],je=null,Ke=null;if(ie.group.traverse(N=>{if(!N.isMesh)return;N.material&&N.material.map&&ht.push(N.material.map);let $=N.geometry&&N.geometry.parameters?N.geometry.parameters.radius:0;!f&&Math.abs($-Ci)<.001&&N.material&&N.material.map?je=N:!f&&Math.abs($-lt)<.001&&(Ke=N)}),Ke&&Ke.position.subVectors(at,Re),je){let N=Sp();r.push(N);let $=new Ja({roughness:1,metalness:0}),ae=oa(je.material.map,lo()),ee=oa(N,lo().mul(Ya(96,48))).r.mul(.6).add(oa(N,lo().mul(Ya(331,165))).g.mul(.4));if($.colorNode=ae.rgb.mul(ee.mul(.42).add(.79)),ot.emissive){let Ae=ot.emissive;$.emissiveNode=ae.rgb.mul(ae.rgb).mul(mn(Ae[0],Ae[1],Ae[2]).mul(1.6))}je.material=$,w.push($)}let Ve=[];{let N=Yi((l^189562133)>>>0),$=Re.clone().normalize(),ae=[],ee=Object.keys(co).filter(H=>H!==c);for(let H=ee.length-1;H>0;H--){let O=Math.floor(N()*(H+1)),J=ee[H];ee[H]=ee[O],ee[O]=J}let Ae=Array.isArray(t.backdrops)&&t.backdrops.length?t.backdrops:null,Fe=Ae?Math.min(Ae.length,_?3:4):_?3:4;for(let H=0;H<Fe;H++){let O=null;for(let k=0;k<60&&!O;k++){let be=N()*ei,gt=(N()-.5)*.9,_t=Math.sqrt(1-gt*gt),mt=new se(Math.cos(be)*_t,gt,Math.sin(be)*_t);mt.dot($)>Math.cos(.75)||mt.dot(ke)>Math.cos(.45)||ae.some(R=>R.dot(mt)>Math.cos(.6))||(O=mt)}if(!O)continue;ae.push(O);let J,me;if(Ae){let k=Ae[H],be=k.look;J={key:"frontier-bg-"+k.id,name:k.name,type:"rocky",paint:be.paint,r:k.r||500,seed:11+Ea(k.id)%50,tilt:N()*.5,spin:.012,stops:fo(be.stops),ocean:fo(be.ocean),land:fo(be.land),desert:be.desert!==void 0?Vr(be.desert):void 0,sea:be.sea,clouds:!!be.clouds&&!_,atmo:be.atmo},me=4800+N()*2800}else if(H===0){let k=N(),be=(gt,_t,mt)=>{let R=new nt().setHSL((gt%1+1)%1,_t,mt);return[R.r*255,R.g*255,R.b*255]};J={key:"frontier-bg-gas-"+l%7,name:"GIANT",type:"gas",paint:"gas",r:900+N()*300,seed:N()*100,stops:[[0,be(k,.45,.3)],[.3,be(k+.04,.45,.55)],[.55,be(k+.08,.35,.82)],[.8,be(k-.03,.5,.45)],[1,be(k,.3,.85)]],turb:.1+N()*.08,freq:9+N()*6,detail:.45,tilt:.2+N()*.4,spin:.01,atmo:{c:be(k,.6,.7).map(gt=>gt/255),p:3,s:.9,k:1.025},ring:N()<.65?"saturn":"uranus",gap:60,ringColors:[be(k+.05,.25,.55),be(k+.08,.2,.85)]},me=8200+N()*1200}else{let k=ee[(H-1)%ee.length],be=co[k].planetLook;J={key:"frontier-bg-"+k,name:co[k].name,type:"rocky",paint:be.paint,r:380+N()*320,seed:11+Ea(k)%50,tilt:N()*.5,spin:.012,stops:fo(be.stops),ocean:fo(be.ocean),land:fo(be.land),desert:be.desert!==void 0?Vr(be.desert):void 0,sea:be.sea,clouds:!!be.clouds&&!_,atmo:be.atmo},me=4600+N()*2600}let Te=kt.create(J,{x:1,y:0});Te.group.position.copy(O).multiplyScalar(me),Te.group.traverse(k=>{k.isMesh&&k.material&&k.material.map&&ht.push(k.material.map)}),Ve.push(Te)}}let Ce={position:Re,radius:Ci,name:t.planetName||Pe.name,envId:c},Qt=Aa(Re.x,Re.y,Re.z,Ci,null),Ze=Aa(at.x,at.y,at.z,lt*.98,null),It=f?[]:[Qt,Ze],rt=Hr(),Mt=rc(64),bt=[];if(f){let $=a()*ei;for(let ae=0;ae<8;ae++){let ee=ae/7*2-1,Ae=Q(new se(ee*1700,Math.sin(ee*2.2+$)*90,-380-ee*ee*320+(a()-.5)*120)),Fe=250+a()*80;if(Ae.distanceTo(we)<Fe+220)continue;let H=new Dn().setFromEuler(new zi((a()-.5)*.25,a()*ei,(a()-.5)*.25));bt.push({center:Ae,radius:Fe,flat:.22+a()*.08,q:H})}}else{let N=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],$=a()<.6?3:2,ae=[0,1,a()<.5?2:3];for(let ee=0;ee<$;ee++){let Ae=N[ae[ee]];for(let Fe=0;Fe<20;Fe++){let H=Q(new se(Ae[0]+(a()-.5)*300,Ae[1]+(a()-.5)*200,Ae[2]+(a()-.5)*300)),O=Ae[3]*(.85+a()*.3);if(H.length()+O*.5>sa-200||H.distanceTo(we)<O+260||H.distanceTo(Re)<Ci+O+180)continue;St.subVectors(Re,we);let J=St.length();St.multiplyScalar(1/J);let me=Math.max(0,Math.min(J,wa.subVectors(H,we).dot(St)));if(wa.copy(we).addScaledVector(St,me).distanceTo(H)<O+200||bt.some(k=>k.center.distanceTo(H)<k.radius+O+150))continue;let Te=new Dn().setFromEuler(new zi((a()-.5)*1.2,a()*ei,(a()-.5)*1.2));bt.push({center:H,radius:O,flat:.32+a()*.2,q:Te});break}}}let q=4,he=2,He=[],le=f?[t.tint||.07,.3]:{desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[c]||[.07,.2];function Xe(N,$,ae,ee,Ae){if(Mt.overlaps(N,$,ae,ee*.95+4)||St.set(N,$,ae).distanceTo(we)<ee+120)return!1;let Fe={kind:"asteroid",position:new se(N,$,ae),r:ee,size:ee,hp:ee*7,alive:!0,destructible:ee<12,variant:Ae?q+Math.floor(a()*he):Math.floor(a()*q),pool:null,idx:-1,color:new nt,collider:null,q:new Dn().setFromEuler(new zi(a()*ei,a()*ei,a()*ei)),axis:new se(a()-.5,a()-.5,a()-.5).normalize(),rate:(.06+a()*.32)*Math.min(1,14/ee)*(a()<.5?-1:1)};return a()<.12?Fe.color.setHSL(le[0]+(a()-.5)*.05,le[1]+.15,.36+a()*.2):Fe.color.setHSL(.06+a()*.05,.06+a()*.16,.26+a()*.26),Fe.collider=Mt.add(Aa(N,$,ae,ee*.86,Fe)),He.push(Fe),!0}{let N=f?_?50:70:_?72:96;for(let $ of bt){let ae=2+(a()<.5?1:0);for(let ee=0,Ae=0;ee<ae&&Ae<40;Ae++)St.set((a()-.5)*1.1,(a()-.5)*1.1*$.flat,(a()-.5)*1.1).multiplyScalar($.radius).applyQuaternion($.q).add($.center),Xe(St.x,St.y,St.z,60+a()*60,!0)&&ee++;for(let ee=0,Ae=0;ee<N&&Ae<N*8;Ae++){let Fe=a()*2-1,H=a()*ei,O=Math.sqrt(1-Fe*Fe),J=Math.cbrt(a())*$.radius;St.set(O*Math.cos(H)*J,Fe*J*$.flat,O*Math.sin(H)*J).applyQuaternion($.q).add($.center);let me=3+37*Math.pow(a(),2.3);Xe(St.x,St.y,St.z,me,me>30)&&ee++}}}let ze=oc({spin:!0});w.push(ze);let S=[];for(let N=0;N<q+he;N++){let $=He.filter(J=>J.variant===N);if(!$.length){S.push(null);continue}let ae=N>=q,ee=new ln(Yi(l^N*7919));ee.add(Ta(l%9973+N*131,ae?2:1,{amp:ae?.24:.2,cuts:ae?4:3}),{c:16777215,j:.14});let Ae=ee.build(),Fe=new Ho(new Float32Array($.length*3),3),H=new Ho(new Float32Array($.length*4),4);Ae.setAttribute("ctr",Fe),Ae.setAttribute("spin",H);let O=new _i(Ae,ze,$.length,{colors:!0,parent:E,name:"rocks"+N});for(let J of $)J.pool=O,J.idx=O.alloc(),O.setTransform(J.idx,J.position,J.q,J.r),O.setColor(J.idx,J.color),Fe.setXYZ(J.idx,J.position.x,J.position.y,J.position.z),H.setXYZW(J.idx,J.axis.x,J.axis.y,J.axis.z,J.rate);O.commit(),S.push(O),L.push(O),M.push(Ae)}let T=Hr(),C=ic({roughness:.55,metalness:.42});w.push(C);let I=null,F=null,z="station",Le=null,Ne={kind:"structure",destructible:!1,alive:!0};{let N=t.station!=null?!!t.station:((t.index||0)+(l&1))%2===0;z=N?"station":"wreck";let $=null;for(let Te=0;Te<30&&!$;Te++){let k=Q(new se(650+(a()-.5)*400,220+(a()-.5)*200,-900+(a()-.5)*400));Te>15&&k.set((a()-.5)*2600,(a()-.5)*800,(a()-.5)*2600),!(k.length()>sa-450||k.distanceTo(Re)<Ci+420||k.distanceTo(we)<450)&&(bt.some(be=>be.center.distanceTo(k)<be.radius+330)||($=k))}I=$||Q(new se(650,220,-900));let ae=new Dn().setFromEuler(new zi((a()-.5)*.7,a()*ei,(a()-.5)*.7));if(N){let Te=be=>new se(be*74,-40,0).applyQuaternion(ae).add(I),k=be=>new se(-be,0,0).applyQuaternion(ae);Le={position:I,quaternion:ae,ports:[Te(1),Te(-1)],faces:[k(1),k(-1)]}}let ee=N?lc(Yi(l^22439)):cc(Yi(l^16068)),Ae=new wn(ee.hull,C);Ae.position.copy(I),Ae.quaternion.copy(ae),Ae.name=z,E.add(Ae),M.push(ee.hull),ee.ring&&(F=new wn(ee.ring,C),F.position.copy(I),F.quaternion.copy(ae),F.name="stationRing",E.add(F),M.push(ee.ring)),pc.compose(I,ae,St.set(1,1,1));let Fe=[];sc(ee.colliders,pc,1,Ne,Fe);for(let Te of Fe)Mt.add(Te);let H=new ln(Yi(l^3563)),O=_?40:55;for(let Te=0,k=0;Te<O&&k<O*6;k++){let be=a()*2-1,gt=a()*ei,_t=Math.sqrt(1-be*be),mt=95+Math.pow(a(),.8)*240;St.set(_t*Math.cos(gt)*mt,be*mt*.45,_t*Math.sin(gt)*mt).applyQuaternion(ae).add(I);let R=.6+a()*.9;if(Mt.overlaps(St.x,St.y,St.z,9*R+3))continue;let A=fc(H,a,St.x,St.y,St.z,R);Mt.add(Aa(St.x,St.y,St.z,A*.75,Ne)),Te++}let J=H.build(),me=new wn(J,C);me.name="debris",me.frustumCulled=!1,E.add(me),M.push(J)}let Nt=uc(Yi(l^27262),dc),Me=new Zi;Me.name="jumpGate",Me.visible=!1;let De;{let N=null,$=-1e9,ae=96,ee=Math.PI*(3-Math.sqrt(5));for(let Ae=0;Ae<ae;Ae++){let Fe=1-(Ae+.5)/ae*2,H=Math.sqrt(1-Fe*Fe),O=Ae*ee,J=f?St.set(Math.cos(O)*H,Fe*.4,Math.sin(O)*H).multiplyScalar(1100):St.set(Math.cos(O)*H,Fe,Math.sin(O)*H).multiplyScalar(Ci+560).add(Re),me=J.length();if(me>sa-400)continue;let Te=J.distanceTo(I)>420&&J.distanceTo(at)>lt+320&&J.distanceTo(we)>280;for(let be of bt)J.distanceTo(be.center)<be.radius+240&&(Te=!1);if(!Te)continue;let k=-me+a()*150;k>$&&($=k,N=J.clone())}De=N||(f?Q(new se(0,150,1100)):Re.clone().addScaledVector(St.subVectors(we,Re).normalize(),Ci+560))}Me.position.copy(De);let Tt=new wn(Nt.frame,C),Vt=new wn(Nt.inner,C);M.push(Nt.frame,Nt.inner);let v=vn(0),Kt;{let N=new _r(Nt.innerR,64),$=new eo({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),ae=lo().sub(.5).mul(2),ee=ae.length(),Ae=ja(ae.y,ae.x),Fe=gi(Ae.mul(5).add(ee.mul(14)).sub(Ji.mul(3.2))).mul(.5).add(.5),H=gi(ee.mul(26).sub(Ji.mul(5))).mul(.5).add(.5).pow(4),O=yi(.6,1,ee),J=bn(1).sub(yi(0,.35,ee));$.colorNode=mn(.22,.9,1.35).mul(Fe.mul(.3).add(H.mul(.35)).add(O.mul(.9)).add(J.mul(.5)).mul(v)),Kt=new wn(N,$),Kt.renderOrder=8,M.push(N),w.push($)}Me.add(Tt,Vt,Kt),E.add(Me);let rn=Mt.add(Rs(De.x,De.y,De.z,0,0,1,dc,3.4,Ne));rn.active=!1;let Ot=new se(0,0,1),ti=ac({count:_?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:a});E.add(ti.object),w.push(ti.object.material);let $n=Hr();console.log("[frontier/world] space "+c+": sky+planet "+(rt-o).toFixed(1)+" ms, rocks "+(T-rt).toFixed(1)+" ms, total "+($n-o).toFixed(1)+" ms; "+He.length+" asteroids in "+bt.length+" fields, "+z+", baking "+kt.baking);let Ei=!0,Fn=!1,qn=!1,In=0,An=!0,Tn=0,ni=!1,W=new se,Se={planet:Ce},ft={};function Et(N,$){i&&i.events&&i.events.emit&&i.events.emit(N,$)}function dt(N){if(!N.alive)return;N.alive=!1,N.hp=0,N.collider.active=!1,N.pool.free(N.idx);let $=i&&i.fx;$&&($.explosion&&$.explosion(N.position,Math.max(.6,N.r/4),16752736),$.debris&&$.debris(N.position,Math.round(6+N.r*1.2),N.color,Math.max(.6,N.r/6))),Et("obstacleDestroyed",{position:N.position.clone(),size:N.r,kind:"asteroid"})}let Ft={kind:"space",group:E,sunDir:ke,envId:c,name:t.name||"SECTOR",planet:f?null:Ce,landmark:z,belt:f,station:Le,bounds:{center:new se(0,0,0),radius:sa},spawn:{position:we,forward:Ut},hazardLevel:null,jumpGatePosition:null,asteroidFields:bt,update(N,$){let ae=$||i;ae&&ae.scene&&ae.scene.fog&&(ae.scene.fog=null);let ee=ae&&ae.camera;ee&&Ge.position.copy(ee.position),ie.update(N,ee);for(let H=0;H<Ve.length;H++)Ve[H].update(N,ee);kt.baking&&kt.runBakes(_?2.5:4),F&&F.rotateY(N*.045);let Ae=ae&&ae.player,Fe=Ae&&Ae.position;if(Fn){if(In<1){In=Math.min(1,In+N/1.6);let H=In*In*(3-2*In);Me.scale.setScalar(.05+.95*H),v.value=H}Vt.rotation.z-=N*.9,Tt.rotation.z+=N*.08}if(Fe&&Ae.alive!==!1){let H=Fe.distanceTo(Re);if(f||(Ei&&H<Ci*1.06?(Ei=!1,Et("enterAtmosphere",Se)):!Ei&&H>Ci*1.12&&(Ei=!0)),Fn&&!qn){let O=St.subVectors(Fe,De).dot(Ot);if(ni&&O>0!=Tn>0){let J=Tn/(Tn-O||1e-6);wa.lerpVectors(W,Fe,J).sub(De),wa.addScaledVector(Ot,-wa.dot(Ot)),wa.length()<Nt.innerR+1&&(qn=!0,Et("jumpGate",ft))}Tn=O,W.copy(Fe),ni=!0}}for(let H=0;H<S.length;H++)S[H]&&S[H].commit()},gravityAt(N,$){if(f)return $.set(0,0,0);St.subVectors(Re,N);let ae=St.length(),ee=Ci*2.5;if(ae>=ee||ae<1)return $.set(0,0,0);let Ae=1-(ae-Ci)/(ee-Ci);return $.copy(St).multiplyScalar(3*Math.min(1,Ae)*Ae/ae)},heightAt(){return-1/0},groundNormalAt(N,$,ae){return ae.set(0,1,0)},hazardAt(){return null},collideSphere(N,$,ae){let ee=Mt.collide(N.x,N.y,N.z,$,ae);for(let Ae=0;Ae<It.length;Ae++){let Fe=Fr(It[Ae],N.x,N.y,N.z,$,Br);Fe>ee&&(ee=Fe,ae.copy(Br))}return ee},raycast(N,$,ae,ee){if(!(ae>0))return!1;let Ae=1/0,Fe=null;Mt.raycast(N.x,N.y,N.z,$.x,$.y,$.z,ae)&&(Ae=Mt.hit.t,Fe=Mt.hit.collider.ref,ws.copy(Mt.hit.normal));for(let H=0;H<It.length;H++){let O=As(It[H],N.x,N.y,N.z,$.x,$.y,$.z,Math.min(ae,Ae),Br);O>=0&&O<Ae&&(Ae=O,Fe=null,ws.copy(Br))}return Ae===1/0?!1:(ee&&(ee.dist=Ae,ee.point&&ee.point.set(N.x+$.x*Ae,N.y+$.y*Ae,N.z+$.z*Ae),ee.normal&&ee.normal.copy(ws),ee.ref=Fe&&Fe.destructible||Fe&&Fe.kind==="asteroid"?Fe:null),!0)},obstaclesNear(N,$,ae){let ee=Mt.near(N,$,ae,0);for(let Ae=0;Ae<It.length;Ae++){let Fe=It[Ae],H=$+Fe.radius;Fe.position.distanceToSquared(N)<H*H&&(ae[ee++]=Fe)}return ae.length>ee&&(ae.length=ee),ee},hitObstacle(N,$,ae){!N||N.kind!=="asteroid"||!N.destructible||!N.alive||!($>0)||(N.hp-=$,N.hp<=0&&dt(N))},spawnPoints(N,$,ae){ae=ae||[],$=Math.max(0,$|0);let ee=Yi((l^Ea(N||"air")^Math.imul(++fn,2654435761))>>>0),Ae=(J,me)=>{(!ae[J]||!ae[J].isVector3)&&(ae[J]=new se),ae[J].copy(me)},Fe=i&&i.player,H=Fe&&Fe.position?Fe.position:we,O=0;if(N==="crate"||N==="core"){let J=bt.map(me=>({c:me.center,r:me.radius*.9,flat:me.flat,q:me.q})).concat([{c:I,r:300,flat:.5,q:null}]);for(let me=0;me<$*80&&O<$;me++){let Te=J[Math.floor(ee()*J.length)],k=ee()*2-1,be=ee()*ei,gt=Math.sqrt(1-k*k),_t=(.25+.75*Math.cbrt(ee()))*Te.r;if(St.set(gt*Math.cos(be)*_t,k*_t*Te.flat,gt*Math.sin(be)*_t),Te.q&&St.applyQuaternion(Te.q),St.add(Te.c),St.length()>sa-150||Mt.overlaps(St.x,St.y,St.z,9))continue;let mt=!0;for(let R=0;R<O;R++)if(ae[R].distanceTo(St)<(me<$*40?110:50)){mt=!1;break}mt&&Ae(O++,St)}}for(let J=0;O<$&&J<$*120;J++){let me=ee()*2-1,Te=ee()*ei,k=Math.sqrt(1-me*me),be=400+ee()*800;if(St.set(k*Math.cos(Te),me*.6,k*Math.sin(Te)).normalize().multiplyScalar(be).add(H),St.length()>sa-200&&St.setLength(sa-200-ee()*300),St.distanceTo(Re)<Ci*1.15+80||St.distanceTo(at)<lt+80||Mt.overlaps(St.x,St.y,St.z,30))continue;let gt=!0,_t=J<$*60?260:120;for(let mt=0;mt<O;mt++)if(ae[mt].distanceTo(St)<_t){gt=!1;break}gt&&Ae(O++,St)}return ae.length=O,ae},activateJumpGate(){if(!Fn){Fn=!0,In=0,ni=!1,qn=!1;let N=i&&i.player;St.copy(N&&N.position?N.position:we).sub(De),St.lengthSq()<1&&St.set(0,0,1),Ot.copy(St.normalize()),Me.quaternion.setFromUnitVectors(Tp,Ot),Me.scale.setScalar(.05),Me.visible=!0,rn.nx=Ot.x,rn.ny=Ot.y,rn.nz=Ot.z,rn.active=!0,Ft.jumpGatePosition=De}return De},dispose(){if(An){An=!1,E.parent&&E.parent.remove(E),ie.dispose();for(let N of Ve)N.dispose();for(let N of ht)N.dispose();for(let N of L)N.dispose();for(let N of M)N.dispose();for(let N of w)N.dispose();for(let N of r)N.dispose();Mt.clear()}},_debug:{rockRecs:He,fields:bt,cols:Mt,gatePos:De,moonPos:at,moonR:lt,landmarkPos:I,bodies:kt,body:ie,timings:{sky:rt-o,rocks:T-rt,total:$n-o}}},fn=0;return Ft}var bp=Math.PI/180,Cs=1100,Rp=120,Ap=Math.cos(1.6*bp),yp=230,wp=3.4,hc=3.4,mc=4.5,gc=460,Cp=85,Pp=2.2,_c=6,Lp=8,Ps=10,Ls=10,vc=new se(0,0,1);function Pa(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&s.deleteAttribute(a);let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function Ip(){let i=new Cn(1,1,1,10,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new Cn(.32,.32,1,6,1,!0);return t.rotateX(Math.PI/2),t.translate(0,0,.5),Rn([Pa(i,.35,.35,.35),Pa(t,2.2,2.2,2.2)])}function Np(){let i=[Pa(new Gn(1,.07,4,20),1,1,1),Pa(new Gn(.55,.05,4,16),.8,.8,.8)];for(let t=0;t<4;t++){let o=new Xi(2,.05,.05);o.rotateZ(t*Math.PI/4),i.push(Pa(o,.75,.75,.75))}return Rn(i)}function Dp(){let i=[],t=new Gn(1,.045,4,24),o=new Gn(1,.045,4,24);o.rotateX(Math.PI/2);let c=new Gn(1,.045,4,24);c.rotateY(Math.PI/2);let s=new Gn(1,.035,4,24);s.rotateY(Math.PI/4);let f=new Gn(1,.035,4,24);f.rotateY(-Math.PI/4);for(let l of[t,o,c,s,f])i.push(Pa(l,1,1,1));return Rn(i)}function R1(i,t){t=t||{};let o=!!t.arena,c=i.scene,s=q=>(q.visible=!1,q.frustumCulled=!1,c.add(q),q),f=q=>new Wi({vertexColors:!0,color:q,transparent:!0,blending:Bn,depthWrite:!1,fog:!1,side:Ti}),l=Ip(),a=Np(),_=Dp(),n=[];for(let q=0;q<_c;q++)n.push({mesh:s(new wn(l,f(q===0?new nt(3.4,.7,1.4):new nt(3.6,.45,.4)))),life:0});let E=f(new nt(1.3,3.4,.8)),M=[];for(let q=0;q<Lp;q++)M.push({mesh:s(new wn(a,E)),alive:!1,pos:new se,dir:new se,target:null,speed:0,life:0,visual:!1,spin:0});let w=f(new nt(1,2.8,.6)),r=[];for(let q=0;q<Ps;q++)r.push(s(new wn(_,w)));let L=new eo({transparent:!0,blending:Bn,depthWrite:!1,fog:!1});{let q=bn(1).sub(_a.dot(ga).abs().clamp(0,1));L.colorNode=mn(.22,.75,1.6).mul(q.pow(3.2).mul(.85).add(.012))}let fe=new $i(1,24,16),X=[];for(let q=0;q<Ls;q++)X.push(s(new wn(fe,L)));let pe=new se,Q=new se,D={dist:0,point:new se,normal:new se,ref:null},Re=new nt(3.4,.7,1.4),we=new nt(2,1.2,4),ke=new nt(1.3,3.4,.8),lt=()=>typeof i.rng=="function"?i.rng():Math.random(),at=(q,he)=>{i.audio&&i.audio.play&&i.audio.play(q,he)};function Ut(q){let he=ko[q],He=i.player;if(!he||!He||!He.pw)return null;let le=He.pw,Xe=!o&&i.gear&&i.gear.pwdurK||1;switch(q){case"net":le.net=he.dur*Xe,le.nets=Math.min(6,(le.nets||0)+he.charges);break;case"infinity":le.infinity=he.dur*Xe,He.energy=1;break;case"emp":o||P(He.position,!0);break;case"nano":le.nano=he.dur*Xe;break;default:le[q]=Math.max(le[q]||0,he.dur*Xe)}return at("upgrade"),i.fx&&i.fx.shockwave&&i.fx.shockwave(He.position,.7,Ye.set(he.glow[0],he.glow[1],he.glow[2])),he}let Ye=new nt,Wt=!1,Lt=0,Xt=0,Ge=0;function ue(q,he,He,le,Xe){let ze=q.mesh;ze.position.copy(he),ze.quaternion.setFromUnitVectors(vc,He),ze.scale.set(Xe,Xe,Math.max(1,le)),ze.visible=!0}function ot(q,he,He,le){if(!he)return;Wt=!0;let Xe=i.enemies,ze=i.world,S=Cs,T=null;ze&&ze.raycast&&ze.raycast(he,He,Cs,D)&&(S=D.dist,T=D.ref);let C=Xe&&Xe.nearestInCone?Xe.nearestInCone(he,He,Ap,S):null,I=Rp*(le||1)*q;C&&C.alive!==!1?(S=Math.max(1,he.distanceTo(C.position)-(C.radius||2)*.5),Xe.damage&&Xe.damage(C,I,C.position,"player")):T&&ze.hitObstacle&&ze.hitObstacle(T,I,D.point),ue(n[0],he,He,S,.55+.12*Math.sin(i.time.now*60)),n[0].life=.05,Ge-=q,Ge<=0&&S<Cs-1&&i.fx&&i.fx.sparks&&(Ge=.06,pe.copy(he).addScaledVector(He,S),i.fx.sparks(pe,Q.copy(He).negate(),Re,5)),Lt-=q,Lt<=0&&(Lt=.11,at("laser",{volume:.45,pitch:.55})),Xt-=q,Xt<=0&&t.onBeam&&(Xt=.1,t.onBeam(he,He,S))}let pt=1;function kt(q,he,He){let le=n[pt];pt=pt+1>=_c?1:pt+1,ue(le,q,he,He,.6),le.life=.14}function V(q,he,He,le,Xe){let ze=null;for(let S of M)if(!S.alive){ze=S;break}ze&&(ze.alive=!0,ze.visual=!!Xe,ze.pos.copy(q),ze.dir.copy(he).normalize(),ze.target=He||null,ze.speed=yp+(le||0),ze.life=hc,ze.spin=lt()*6,ze.mesh.visible=!0,Xe||(at("missile",{pitch:1.5}),t.onNetShot&&t.onNetShot(q,ze.dir,He&&He.id?He.id:0)))}function ne(q){!q||q.alive===!1||(q.isRemote?t.onNetHit&&t.onNetHit(q):q.netT=Math.max(q.netT||0,q.type==="carrier"||q.type==="generator"?1.5:mc),i.fx&&i.fx.sparks&&i.fx.sparks(q.position,Q.set(0,1,0),ke,16),at("lock",{pitch:.7}))}function Ee(q){let he=i.enemies,He=he&&he.list?he.list:[];for(let le of M){if(!le.alive)continue;le.life-=q;let Xe=le.target&&le.target.alive!==!1&&le.target.position?le.target:null;if(Xe){pe.subVectors(Xe.position,le.pos).normalize();let T=Math.acos(zt(pe.dot(le.dir),-1,1));if(T>1e-4){let C=Math.min(1,wp*q/T);le.dir.lerp(pe,C).normalize()}}le.pos.addScaledVector(le.dir,le.speed*q);let ze=null;if(Xe&&le.pos.distanceTo(Xe.position)<(Xe.radius||3)+3.5)ze=Xe;else if(!le.visual)for(let T=0;T<He.length;T++){let C=He[T];if(C.alive!==!1&&le.pos.distanceToSquared(C.position)<((C.radius||3)+3)**2){ze=C;break}}if(ze||le.life<=0){le.alive=!1,le.mesh.visible=!1,ze&&!le.visual&&ne(ze);continue}le.spin+=q*7;let S=.9+1.6*zt(1-le.life/hc,0,1)*1.5;le.mesh.position.copy(le.pos),le.mesh.quaternion.setFromUnitVectors(vc,le.dir),le.mesh.rotateZ(le.spin),le.mesh.scale.setScalar(Math.min(3.2,S))}}function P(q,he){let He=i.fx;if(He&&(He.shockwave&&(He.shockwave(q,6,we),He.shockwave(q,3.2,we)),He.explosion&&He.explosion(q,1.4,we),He.shake&&i.player&&i.player.position.distanceTo(q)<600&&He.shake(.6)),at("explosionL",{pitch:.6}),!he||o)return;let le=i.enemies,Xe=le&&le.list?le.list.slice():[];for(let ze of Xe){if(!ze.alive)continue;let S=ze.position.distanceTo(q);S>gc||(ze.netT=Math.max(ze.netT||0,Pp),le.damage&&le.damage(ze,Cp*(1-.5*S/gc)*(i.player.pw.damage>0?2:1),q,"player"))}}function Pe(){let q=i.time.now,he=i.player,He=0,le=0,Xe=(T,C)=>{if(He>=Ps)return;let I=r[He++];I.visible=!0,I.position.copy(T),I.rotation.set(q*.7,q*1.1,0),I.scale.setScalar(C*1.55)},ze=(T,C)=>{if(le>=Ls)return;let I=X[le++];I.visible=!0,I.position.copy(T),I.scale.setScalar(C*(1.75+.06*Math.sin(q*6)))};he&&he.alive!==!1&&he.pw&&(he.pw.aegis>0&&(he.pw.aegis>1.5||Math.sin(q*20)>0)&&ze(he.position,he.radius||2.6),he.pw.netted>0&&Xe(he.position,he.radius||2.6));let S=i.enemies&&i.enemies.list?i.enemies.list:[];for(let T=0;T<S.length;T++){let C=S[T];C.alive!==!1&&((C.netT>0||C.flags&8)&&Xe(C.position,C.radius||3),C.flags&4&&ze(C.position,C.radius||2.8))}for(let T=He;T<Ps;T++)r[T].visible=!1;for(let T=le;T<Ls;T++)X[T].visible=!1}let ie=.5,ht=null,je=[];function Ke(q){let he=i.world,He=i.pickups;if(o||!he||!He||!he.spawnPoints||!i.player||i.player.alive===!1||(he!==ht&&(ht=he,ie=.6),ie-=q,ie>0))return;let le=0;for(let T=0;T<He.list.length;T++)He.list[T].kind==="power"&&le++;let Xe=he.kind==="surface";if(le>=(Xe?5:7)){ie=2;return}let S=Xe||lt()<.5?"crate":"air";if(he.spawnPoints(S,1,je),je.length){let T=Lr(lt,he.envId,Xe?"surface":"space");He.spawn("power",je[0],{power:T,life:90})}ie=le<3?.5:5+lt()*4}function Ve(q){!Wt&&n[0].life<=0&&(n[0].mesh.visible=!1),Wt=!1;for(let he of n)he.life>0&&(he.life-=q,he.life<=0&&(he.mesh.visible=!1));Ee(q),Pe(),Ke(q)}let Ce=[],Qt=[],Ze=[],It=[],rt={x:0,y:0,behind:!1};function Mt(q,he,He,le){Ce.length=0,Ze.length=0;let Xe=i.player;if(Xe&&Xe.pw&&Xe.alive!==!1){for(let T of Pr){let C=T.id==="net"?Xe.pw.nets:Xe.pw[T.id];if(!(C>0)||T.id==="emp")continue;let I=Qt[Ce.length];I||(I={name:"",color:"",frac:0,text:""},Qt.push(I)),I.name=T.short,I.color=T.color,T.id==="net"?(I.text="\xD7"+C,I.frac=zt(Xe.pw.net/T.dur,0,1)):(I.text=C>=60?Math.floor(C/60)+":"+String(Math.floor(C%60)).padStart(2,"0"):Math.ceil(C)+"s",I.frac=zt(C/T.dur,0,1)),Ce.push(I)}if(Xe.pw.netted>0){let T=Qt[Ce.length];T||(T={name:"",color:"",frac:0,text:""},Qt.push(T)),T.name="NETTED",T.color="#ff6a6a",T.text=Math.ceil(Xe.pw.netted)+"s",T.frac=zt(Xe.pw.netted/mc,0,1),Ce.push(T)}let S=i.pickups?i.pickups.list:[];for(let T=0;T<S.length&&Ze.length<10;T++){let C=S[T];if(C.kind!=="power"||C.claimT>0)continue;let I=C.position.distanceTo(Xe.position);if(I>1600||(he(C.position,rt),rt.behind||rt.x<0||rt.x>He||rt.y<0||rt.y>le))continue;let F=ko[C.power];if(!F)continue;let z=It[Ze.length];z||(z={x:0,y:0,color:"",label:"",dist:0},It.push(z)),z.x=rt.x,z.y=rt.y,z.color=F.color,z.label=F.short,z.dist=I,Ze.push(z)}}q.powers=Ce,q.items=Ze;let ze=Xe&&Xe.weaponName||"";Xe&&Xe.pw&&(Xe.pw.laser>0&&(ze="LASER BEAM"),Xe.pw.nets>0?ze+=" \xB7 NETS \xD7"+Xe.pw.nets:Xe.pw.storm>0&&(ze+=" \xB7 MISSILE STORM")),q.weaponName=ze}function bt(){for(let q of n)q.life=0,q.mesh.visible=!1;for(let q of M)q.alive=!1,q.mesh.visible=!1;for(let q of r)q.visible=!1;for(let q of X)q.visible=!1;ht=null}return{activate:Ut,laser:ot,remoteBeam:kt,launchNet:V,emp:P,update:Ve,hud:Mt,clear:bt}}var an="#5fe3ff",nn="#ffd25a",Yo="#ff4a5a",La="#ff9a3c",dr="#ff4fd8",qo="#6dff9a",Up="#58b6ff",Ec="#a8dcff",lr='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',Jt=Math.PI*2,xc={space:1,surface:1,transition:1,foot:1},Op={planet:0,pickup:1,gate:2,enemy:3,objective:4,story:4,derelict:5},Fp=["rgba(95,227,255,0.55)",nn,an,Yo,dr,"#7dffb0"],Is=[Yo,dr,nn],Mc=["upgrade0","upgrade1","upgrade2"],Ns=["toggleTilt","toggleInvert","toggleAutoFire"],Sc=["TILT STEERING","INVERT Y","AUTO-FIRE"],Hp=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],Tc=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2","campaign","newCampaign","map","hangar","respawn","use","pwr"],Ko=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause","map","hangar"],Na={};for(let i=0;i<Ko.length;i++)Na[Ko[i]]=["f:"+Ko[i]+":0","f:"+Ko[i]+":1"];for(let i of["thrust","slow","use","land","exit"])Na[i]=["f:"+i+":0","f:"+i+":1"];var bc=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],Bp=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Gp=/HYPER|JUMP|WARP/i,kp=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,Vp=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,zp={brake:!0,jump:!1},Ds={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},Ia=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["THRUST \xB7 SLOW","hold to set the throttle (BOOST \xB7 BRAKE in runs)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT / X throttle"],["","Q jump \xB7 C cam \xB7 P pause \xB7 F use \xB7 G map \xB7 H hangar"]],Zt=(i,t,o)=>i<t?t:i>o?o:i,Rc=[];function uo(i){return i=Math.round(i),i>=0&&i<5e3?Rc[i]||(Rc[i]=""+i):""+i}var Ac=[],yc=[];function cr(i){if(!(i>0))return"";if(i<995){let o=Math.round(i/10);return Ac[o]||(Ac[o]=o*10+" m")}let t=Math.min(9999,Math.round(i/100));return yc[t]||(yc[t]=(t/10).toFixed(1)+" km")}var fr=i=>Math.round(i||0).toLocaleString("en-US"),wc=new Map;function ur(i,t){if(typeof i=="string")return i||t;let o;if(typeof i=="number")o=i&16777215;else if(i&&typeof i.r=="number")o=Zt(Math.round(i.r*255),0,255)<<16|Zt(Math.round(i.g*255),0,255)<<8|Zt(Math.round(i.b*255),0,255);else return t;let c=wc.get(o);return c===void 0&&(c="#"+o.toString(16).padStart(6,"0"),wc.set(o,c)),c}function Ao(i,t){let o=i.charAt(0)==="#"?i.slice(1):i;o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let c=parseInt(o,16);return o.length!==6||isNaN(c)?i:"rgba("+(c>>16&255)+","+(c>>8&255)+","+(c&255)+","+t+")"}function Gi(i,t,o,c,s,f){f=Math.max(0,Math.min(f,c/2,s/2)),i.beginPath(),i.roundRect?i.roundRect(t,o,c,s,f):(i.moveTo(t+f,o),i.arcTo(t+c,o,t+c,o+s,f),i.arcTo(t+c,o+s,t,o+s,f),i.arcTo(t,o+s,t,o,f),i.arcTo(t,o,t+c,o,f),i.closePath())}var pr=44,Us=new Float32Array(pr),Cc=new Float32Array(pr),Pc=new Float32Array(pr);{let i=1234567,t=()=>(i=i*1103515245+12345&2147483647)/2147483647;for(let o=0;o<pr;o++)Us[o]=t()*Jt,Cc[o]=.7+t()*1.1,Pc[o]=t()}function y1(i){let t=i.getContext("2d"),o=document.createElement("canvas");o.width=o.height=4;let c=o.getContext("2d"),s="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,l=1,a=1,_=1,n=1,E=0,M=0,w=!1,r={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},L=new Map,fe={};for(let e=0;e<Tc.length;e++)fe[Tc[e]]=0;let X={resize:rt,draw:Wr,hit:Qt,setCampaign:pe,mode:"",W:1,H:1,pressed:fe,focus:-1,screenAge:0,drawMs:0};function pe(e){if(e=!!e,e!==w&&(w=e,M>0)){M++,L.clear(),st.clear(),_t=null;for(let d=0;d<3;d++)Ct[d].gen=-1;It(),Mt()}}function Q(e,d,u,m,h,p,g){return{size:e,weight:d,color:u,spacing:m||0,outline:!!h,upper:!!p,font:"",cache:new Map,max:g||48}}let D={title:Q(50,900,"#ffffff",11),eyebrow:Q(10.5,800,an,5,!1,!0),sub:Q(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:Q(12.5,800,nn,2.5),newBest:Q(16,900,nn,4),h1:Q(30,900,"#ffffff",8,!0,!0),h2:Q(20,900,"#ffffff",6,!1,!0),h2red:Q(20,900,"#ff5a6e",6,!1,!0),big:Q(46,900,"#ffffff",1),label:Q(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:Q(9,800,an,3,!1,!0),obj:Q(12.5,800,"#ffffff",.5,!1,!0),objS:Q(10.5,800,"#ffffff",.3,!1,!0),hint:Q(10.5,600,"rgba(225,240,255,0.9)",.3),notice:Q(11,700,"#ffffff",.4),weapon:Q(9,800,an,1.4,!1,!0),locked:Q(8.5,900,nn,3,!0),tag:Q(7.5,900,nn,1.5),alt:Q(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:Q(19,900,"#ffffff",1),steer:Q(9,800,"rgba(200,240,255,0.85)",3,!0),trans:Q(26,900,"#ffffff",9,!0,!0),transSub:Q(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:Q(8,700,"rgba(160,230,255,0.8)",1)},Re=[];for(let e in D)Re.push(D[e]);let we={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},ke=(e,d)=>e+" "+Math.round(d*n*10)/10+"px "+lr;function lt(){we.fps=ke(800,15),we.perf=ke(600,9.5),we.perfS=ke(600,9),we.score=ke(800,16),we.credits=ke(700,11),we.val=ke(700,10),we.num=ke(800,15),we.tiny=ke(700,8.5),we.btnNum=ke(900,12.5);for(let e=0;e<Re.length;e++){let d=Re[e];d.font=ke(d.weight,d.size),d.cache.clear()}}let at=e=>Math.round(e*_)/_;function Ut(e,d){let u=document.createElement("canvas");u.width=Math.max(1,Math.ceil(e*_)),u.height=Math.max(1,Math.ceil(d*_));let m=u.getContext("2d");return m.setTransform(_,0,0,_,0,0),{c:u,g:m,w:u.width/_,h:u.height/_,tw:0,pad:0,used:0}}function Ye(e,d,u,m,h,p){let g=L.get(e);return g===void 0&&(g=Ut(d,u),m(g.g,d,u,h,p),L.set(e,g)),g}function Wt(e,d){e.font=d.font,s&&(e.letterSpacing=(d.spacing*n).toFixed(2)+"px")}function Lt(e,d){let u=e.cache.get(d);if(u===void 0){let m=e.upper?d.toUpperCase():d;Wt(c,e);let h=s?e.spacing*n:0,p=Math.max(1,c.measureText(m).width-h),g=Math.ceil((e.outline?3:1.5)*n),x=Math.ceil(e.size*n*1.45)+g*2;u=Ut(p+g*2+h,x);let U=u.g;Wt(U,e),U.textBaseline="middle",U.textAlign="left",e.outline&&(U.lineJoin="round",U.lineWidth=3*n,U.strokeStyle="rgba(0,0,0,0.5)",U.strokeText(m,g,x/2)),U.fillStyle=e.color,U.fillText(m,g,x/2),u.tw=p,u.pad=g,e.cache.size>=e.max&&Xt(e.cache),e.cache.set(d,u)}return u.used=E,u}function Xt(e){for(let[d,u]of e)E-u.used>60&&e.delete(d);e.size>120&&e.clear()}function Ge(e,d,u,m,h,p){if(!d)return 0;let g=Lt(e,d);return t.globalAlpha=p,t.drawImage(g.c,at(u-g.pad-g.tw*h),at(m-g.h/2),g.w,g.h),g.tw}function ue(e,d,u,m,h,p,g){if(!d)return 0;let x=Lt(e,d),U=x.tw>g?g/x.tw:1;return t.globalAlpha=p,t.drawImage(x.c,at(u-(x.pad+x.tw*h)*U),at(m-x.h/2),x.w*U,x.h),x.tw*U}let ot="",pt=null,kt=null,V="",ne=-1;function Ee(){ot="",pt=null,kt=null,V="",ne=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function P(e){e!==pt&&(t.fillStyle=e,pt=e)}function Pe(e){e!==kt&&(t.strokeStyle=e,kt=e)}function ie(e){e!==ne&&(t.lineWidth=e,ne=e)}function ht(e,d,u,m,h,p){m!==ot&&(t.font=m,ot=m),p!==V&&(t.textAlign=p,V=p),P(h),t.fillText(e,d,u)}let je=[];for(let e=0;e<32;e++)je.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Ke=0;function Ve(e,d,u,m,h){if(Ke>=je.length)return;let p=je[Ke++];p.id=e,p.x=d,p.y=u,p.w=m,p.h=h,p.cx=d+m/2,p.cy=u+h/2,p.r=0}function Ce(e,d,u,m){if(Ke>=je.length)return;let h=je[Ke++];h.id=e,h.cx=d,h.cy=u,h.r=m,h.x=d-m,h.y=u-m,h.w=h.h=2*m}function Qt(e,d){let u=null,m=1e9,h=10*n,p=5*n;for(let g=Ke-1;g>=0;g--){let x=je[g],U;if(x.r>0){let B=e-x.cx,oe=d-x.cy;U=Math.sqrt(B*B+oe*oe)/(x.r+h)}else U=Math.max(Math.abs(e-x.cx)/(x.w/2+p),Math.abs(d-x.cy)/(x.h/2+p));U<=1&&U<m&&(m=U,u=x.id)}return u}function Ze(e,d,u){let m=d*Math.PI/180;e.x=r.fx+Math.cos(m)*u,e.y=r.fy+Math.sin(m)*u}function It(){let e=n;r.perfX=6*e,r.perfY=6*e,r.perfW=160*e,r.tb=38*e,r.tbY=10*e,r.pauseX=l-10*e-r.tb,r.muteX=r.pauseX-r.tb-7*e,r.camX=r.muteX-r.tb-7*e,r.mapX=r.camX-r.tb-7*e,r.hangarX=r.mapX-r.tb-7*e,r.scW=124*e,r.scH=r.tb,r.scR=(w?r.hangarX:r.camX)-10*e,r.scX=r.scR-r.scW,r.scY=r.tbY;let d=r.perfX+r.perfW+10*e,u=r.scX-10*e;r.obW=Math.max(150*e,Math.min(310*e,u-d)),r.obH=66*e,r.obY=4*e;let m=l/2;m-r.obW/2<d&&(m=d+r.obW/2),m+r.obW/2>u&&(m=u-r.obW/2),r.obCx=m,r.obX=m-r.obW/2,r.obBarX=r.obX+r.obW*.12,r.obBarW=r.obW*.76,r.obBarY=42*e,r.fr=46*e,r.sr=30*e,r.fx=l-82*e,r.fy=a-78*e,Ze(r.boost,180,92*e),Ze(r.missile,228,92*e),Ze(r.sit,276,92*e),Ze(r.sit2,230,170*e),r.radR=46*e,r.wingW=150*e,r.wingH=58*e;let h=r.radR+8*e+r.wingW;r.dcx=Math.min(l/2,r.boost.x-r.sr-14*e-h),r.dashB=a-8*e,r.radCx=r.dcx,r.radCy=r.dashB-r.radR,r.lwX=r.dcx-h,r.rwX=r.dcx+r.radR+8*e,r.wY=r.dashB-r.wingH,r.segGap=2*e,r.segH=7*e,r.segW=(r.wingW-24*e-9*r.segGap)/10,r.dmgR=Math.min(l,a)*.31,r.arrL=l*.4,r.arrR=Zt(r.missile.x-r.sr-18*e-l/2,l*.2,l*.4),r.arrU=Zt(a/2-r.obY-r.obH-10*e,a*.2,a*.4),r.arrD=Zt(r.radCy-r.radR-12*e-a/2,a*.15,a*.4),r.noteX=r.perfX,r.noteW=250*e,r.noteH=20*e,r.warnY=r.obY+r.obH+15*e,r.ghostX=Math.max(96*e,l*.15),r.ghostY=a-112*e,r.wide=l/a>=1.5,r.wide?(r.mCardW=Math.min(360*e,l*.42),r.mCardX=l-16*e-r.mCardW,r.mCardH=300*e,r.mCardY=Math.max(r.tbY+r.tb+8*e,(a-r.mCardH)/2+12*e),r.mCardY+r.mCardH>a-8*e&&(r.mCardH=a-8*e-r.mCardY),r.mLX=r.mCardX/2+4*e,r.mY=Math.max(96*e,a*.27)):(r.mLX=l/2,r.mY=Math.max(92*e,a*.16)),r.mStartW=240*e,r.mStartH=52*e,r.mStartY=r.mY+116*e,r.upY0=26*e,r.upCardY=90*e,r.obGrad=t.createLinearGradient(r.obBarX,0,r.obBarX+r.obBarW,0),r.obGrad.addColorStop(0,dr),r.obGrad.addColorStop(1,an),r.noteGrad=t.createLinearGradient(r.noteX,0,r.noteX+r.noteW,0),r.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),r.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),r.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let p=Math.min(l,a),g=Math.hypot(l,a);r.vig=t.createRadialGradient(l/2,a/2,p*.32,l/2,a/2,g*.58),r.vig.addColorStop(0,"rgba(255,30,50,0)"),r.vig.addColorStop(1,"rgba(255,30,50,0.7)"),r.trGrad=[];let x=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let U=0;U<3;U++){let B=t.createRadialGradient(l/2,a/2,0,l/2,a/2,g*.6);B.addColorStop(0,x[U]+"0.42)"),B.addColorStop(.5,x[U]+"0.14)"),B.addColorStop(1,x[U]+"0)"),r.trGrad.push(B)}r.menuGrad=t.createLinearGradient(0,0,0,a),r.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),r.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),r.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function rt(e,d,u){let m=Math.max(1,e),h=Math.max(1,d),p=Math.min(u||1,f?1.5:2);if(!(m===l&&h===a&&p===_&&M>0)){l=m,a=h,_=p,i.width=Math.round(l*_),i.height=Math.round(a*_),n=Zt(Math.min(a/393,l/800),.7,1.7),X.W=l,X.H=a,M++,L.clear(),st.clear(),_t=null,K=-1,re=-1;for(let g=0;g<3;g++)Ct[g].gen=-1;lt(),It(),Mt()}}function Mt(){Ye(bc[3],r.perfW,72*n,le),Ye("obj",r.obW,r.obH,Xe),Ye("score",r.scW,r.scH,ze),Ye("wingL",r.wingW,r.wingH,Ne),Ye("wingR",r.wingW,r.wingH,Nt),Ye("radar",2*r.radR+4*n,2*r.radR+4*n,z),Ye("ret",48*n,48*n,Me),Ye("glowG",96*n,96*n,F,nn),Ye("glowC",96*n,96*n,F,an);for(let d=0;d<2;d++){for(let u=7;u<Ko.length;u++)Ye(Na[Ko[u]][d],r.tb,r.tb,T,Ko[u],d);for(let u=0;u<7;u++){let m=Ko[u],h=2*(u<2?r.fr:r.sr)+16*n;Ye(Na[m][d],h,h,I,m,d)}}let e=Math.min(70,a*.16);K=re=e,Ye("stickB",2*e+8*n,2*e+8*n,De,e),Ye("stickG",2*e+8*n,2*e+8*n,De,e),Ye("stickK",e*.84+6*n,e*.84+6*n,Tt,e),Lt(D.locked,"LOCKED"),Lt(D.tag,"LOCK"),Lt(D.alt,"ALT"),Lt(D.steer,"DRAG TO STEER")}function bt(e,d,u,m,h,p,g,x){let U=e.createLinearGradient(0,u,0,u+h);if(U.addColorStop(0,x?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),U.addColorStop(1,x?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Gi(e,d,u,m,h,p),e.fillStyle=U,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(d+p,u+1.5),e.lineTo(d+m-p,u+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),g){let B=Math.min(12*n,m*.25,h*.45),oe=.75;e.strokeStyle=g,e.lineWidth=1.6*n,e.lineCap="round",e.beginPath(),e.moveTo(d+oe,u+p+B),e.lineTo(d+oe,u+p),e.arcTo(d+oe,u+oe,d+p,u+oe,p-oe),e.lineTo(d+p+B,u+oe),e.moveTo(d+m-oe,u+h-p-B),e.lineTo(d+m-oe,u+h-p),e.arcTo(d+m-oe,u+h-oe,d+m-p,u+h-oe,p-oe),e.lineTo(d+m-p-B,u+h-oe),e.stroke()}}function q(e,d,u,m,h,p,g,x,U){e.font=p+" "+h*n+"px "+lr;let B=s&&U?U*n:0;s&&(e.letterSpacing=B+"px"),e.fillStyle=g,e.textAlign=x,e.textBaseline="middle",e.fillText(d,u+(x==="center"?B/2:x==="right"?B:0),m),s&&(e.letterSpacing="0px")}function he(e,d,u,m,h){e.font=m+" "+u*n+"px "+lr;let p=s&&h?h*n:0;s&&(e.letterSpacing=p+"px");let g=e.measureText(d).width-p;return s&&(e.letterSpacing="0px"),g}function He(e,d,u,m){e.beginPath(),e.moveTo(d,u-m),e.lineTo(d+m,u),e.lineTo(d,u+m),e.lineTo(d-m,u),e.closePath()}function le(e,d,u){Gi(e,0,0,d,u,8*n),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*n,2*n,u-18*n)}function Xe(e,d,u){bt(e,.5,.5,d-1,u-1,11*n,"rgba(95,227,255,0.55)"),Gi(e,d*.12,r.obBarY,d*.76,4*n,2*n),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function ze(e,d,u){bt(e,.5,.5,d-1,u-1,10*n,null),q(e,"SCORE",9*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6);let m=he(e,"CREDITS",8,800,1.6);q(e,"CREDITS",9*n,28*n,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=nn,He(e,9*n+m+7*n,28*n,3*n),e.fill()}function S(e,d,u,m,h,p){if(e.save(),e.translate(u,m),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),d==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,Jt),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,Jt),e.fill();else if(d==="up2"||d==="down2"){let g=d==="up2"?1:-1;e.lineWidth=2.6;for(let x=0;x<2;x++){let U=(x*7-3.5)*g;e.moveTo(-7,U+4*g),e.lineTo(0,U-3*g),e.lineTo(7,U+4*g)}e.stroke()}else if(d==="rocket")e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill();else if(d==="jump")e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke();else if(d==="cam")Gi(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,Jt),e.stroke(),e.fillRect(-4,-9.5,8,3.5);else if(d==="pause")e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17);else if(d==="use")e.lineWidth=2.2,e.moveTo(-6,9),e.lineTo(-6,-3),e.moveTo(-2,9),e.lineTo(-2,-8),e.moveTo(2,9),e.lineTo(2,-7),e.moveTo(6,9),e.lineTo(6,-4),e.moveTo(-9,2),e.lineTo(-6,6),e.stroke(),e.beginPath(),e.moveTo(-7,10),e.lineTo(7,10),e.stroke();else if(d==="map")e.lineWidth=1.9,e.arc(-1,1,6,0,Jt),e.stroke(),e.beginPath(),e.ellipse(-1,1,11,3.6,-.35,0,Jt),e.stroke(),e.beginPath(),e.moveTo(8,-10),e.lineTo(9.2,-7.2),e.lineTo(12,-6),e.lineTo(9.2,-4.8),e.lineTo(8,-2),e.lineTo(6.8,-4.8),e.lineTo(4,-6),e.lineTo(6.8,-7.2),e.closePath(),e.fill();else if(d==="hangar"){e.lineWidth=2,e.beginPath();for(let g=0;g<6;g++){let x=g*Math.PI/3+Math.PI/6;e[g?"lineTo":"moveTo"](Math.cos(x)*9,Math.sin(x)*9)}e.closePath(),e.stroke(),e.beginPath(),e.arc(0,0,3.2,0,Jt),e.fill()}else(d==="mute"||d==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),d==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function T(e,d,u,m,h){Gi(e,.5,.5,d-1,u-1,11*n),e.fillStyle=h?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),S(e,m==="muted"?"muted":m,d/2,u/2,n*.95,h?"#ffffff":"rgba(235,248,255,0.9)")}let C={fire:{col:an,ic:"cross",label:"FIRE"},fireA:{col:an,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:nn,ic:"up2",label:"BOOST",track:!0},missile:{col:La,ic:"rocket",label:"",track:!0},missileE:{col:La,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:Ec,ic:"down2",label:"BRAKE"},jump:{col:qo,ic:"jump",label:"JUMP"},thrust:{col:nn,ic:"up2",label:"THRUST",track:!0},slow:{col:Ec,ic:"down2",label:"SLOW"},use:{col:an,ic:"use",label:"USE"},land:{col:qo,ic:"down2",label:"LAND"},exit:{col:qo,ic:"up2",label:"EXIT"}};function I(e,d,u,m,h){let p=C[m],g=d/2,x=u/2,U=m==="fire"||m==="fireA",B=U?r.fr:r.sr,oe=p.col;p.dim&&(e.globalAlpha=.5);let xe=e.createRadialGradient(g,x-B*.35,B*.1,g,x,B);if(xe.addColorStop(0,h?Ao(oe,.5):"rgba(34,54,84,0.6)"),xe.addColorStop(1,h?Ao(oe,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(g,x,B,0,Jt),e.fillStyle=xe,e.fill(),e.lineWidth=(h?2.4:1.7)*n,e.strokeStyle=Ao(oe,h?1:.75),e.beginPath(),e.arc(g,x,B-e.lineWidth/2,0,Jt),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(g,x,B-5*n,0,Jt),e.stroke(),p.track&&(e.lineWidth=3*n,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(g,x,B+4.5*n,0,Jt),e.stroke()),U){e.strokeStyle=Ao(oe,.6),e.lineWidth=2*n,e.beginPath();for(let We=0;We<4;We++){let vt=We*Math.PI/2+Math.PI/4;e.moveTo(g+Math.cos(vt)*(B-1*n),x+Math.sin(vt)*(B-1*n)),e.lineTo(g+Math.cos(vt)*(B-6*n),x+Math.sin(vt)*(B-6*n))}e.stroke()}let Ie=h?"#ffffff":Ao(oe===an?"#e8fbff":oe,.95);U?(S(e,p.ic,g,x-6*n,n*1.2,Ie),q(e,p.label,g,x+22*n,10,900,h?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),p.tag&&q(e,p.tag,g,x-31*n,7.5,900,nn,"center",1.5)):p.label?(S(e,p.ic,g,x-5*n,n*.95,Ie),q(e,p.label,g,x+15*n,7.5,900,h?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):S(e,p.ic,g,x-6*n,n*.85,Ie),e.globalAlpha=1}function F(e,d,u,m){let h=d/2,p=e.createRadialGradient(h,h,0,h,h,h);p.addColorStop(0,Ao(m,.5)),p.addColorStop(.5,Ao(m,.18)),p.addColorStop(1,Ao(m,0)),e.fillStyle=p,e.fillRect(0,0,d,u)}function z(e,d,u){let m=d/2,h=u/2,p=r.radR,g=e.createRadialGradient(m,h,0,m,h,p);g.addColorStop(0,"rgba(10,30,50,0.72)"),g.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(m,h,p,0,Jt),e.fillStyle=g,e.fill(),e.beginPath(),e.moveTo(m,h),e.arc(m,h,p-2*n,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(m,h,p*.5,0,Jt),e.stroke(),e.beginPath(),e.moveTo(m-p+3*n,h),e.lineTo(m+p-3*n,h),e.moveTo(m,h-p+3*n),e.lineTo(m,h+p-3*n),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*n,e.beginPath(),e.arc(m,h,p-.75*n,0,Jt),e.stroke(),e.lineWidth=1.2*n,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let x=0;x<12;x++){let U=x*Jt/12,B=x%3===0?6:3;e.moveTo(m+Math.cos(U)*(p-1.5*n),h+Math.sin(U)*(p-1.5*n)),e.lineTo(m+Math.cos(U)*(p-B*n),h+Math.sin(U)*(p-B*n))}e.stroke(),e.fillStyle=an,e.beginPath(),e.moveTo(m,h-6*n),e.lineTo(m+4.5*n,h+4.5*n),e.lineTo(m,h+2*n),e.lineTo(m-4.5*n,h+4.5*n),e.closePath(),e.fill()}function Le(e,d,u){e.fillStyle="rgba(255,255,255,0.1)";for(let m=0;m<10;m++)e.fillRect(d+m*(r.segW+r.segGap),u,r.segW,r.segH)}function Ne(e,d,u){bt(e,.5,.5,d-1,u-1,10*n,"rgba(95,227,255,0.5)"),q(e,"SHIELD",12*n,11*n,8,800,"rgba(170,215,255,0.75)","left",1.6),q(e,"HULL",12*n,33*n,8,800,"rgba(190,255,205,0.7)","left",1.6),Le(e,12*n,17*n),Le(e,12*n,39*n)}function Nt(e,d,u){bt(e,.5,.5,d-1,u-1,10*n,"rgba(95,227,255,0.5)"),q(e,"SPD",12*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6),q(e,"m/s",69*n,14*n,8,700,"rgba(255,255,255,0.45)","left",.5),q(e,"BOOST",12*n,30*n,8,800,"rgba(255,225,150,0.7)","left",1.6),Gi(e,50*n,27*n,d-62*n,6*n,3*n),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function Me(e,d,u){let m=d/2,h=u/2,p=10*n;for(let g=0;g<2;g++)e.lineCap="round",e.strokeStyle=g?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(g?1.5:3.5)*n,e.beginPath(),e.arc(m,h,p,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(m,h,p,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(m-p-9*n,h),e.lineTo(m-p-3*n,h),e.moveTo(m+p+3*n,h),e.lineTo(m+p+9*n,h),e.moveTo(m,h+p+3*n),e.lineTo(m,h+p+7*n),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(m,h,1.4*n,0,Jt),e.fill()}function De(e,d,u,m){let h=d/2,p=u/2,g=e.createRadialGradient(h,p,m*.2,h,p,m);g.addColorStop(0,"rgba(95,227,255,0.03)"),g.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(h,p,m,0,Jt),e.fillStyle=g,e.fill(),e.lineWidth=1.6*n,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let x=0;x<4;x++){let U=x*Math.PI/2,B=Math.cos(U),oe=Math.sin(U),xe=m-9*n;e.beginPath(),e.moveTo(h+B*(xe+4*n),p+oe*(xe+4*n)),e.lineTo(h+B*xe-oe*4*n,p+oe*xe+B*4*n),e.lineTo(h+B*xe+oe*4*n,p+oe*xe-B*4*n),e.closePath(),e.fill()}}function Tt(e,d,u,m){let h=d/2,p=u/2,g=m*.42,x=e.createRadialGradient(h,p-g*.4,g*.1,h,p,g);x.addColorStop(0,"rgba(200,250,255,0.75)"),x.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(h,p,g,0,Jt),e.fillStyle=x,e.fill(),e.lineWidth=1.5*n,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function Vt(e,d,u,m,h,p){let g=Math.min(u/2,14*n);if(h>0){let x=e.createLinearGradient(0,0,d,u);x.addColorStop(0,p?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),x.addColorStop(1,p?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Gi(e,1,1,d-2,u-2,g),e.fillStyle=x,e.fill(),e.strokeStyle=p?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*n,e.stroke(),e.save(),Gi(e,1,1,d-2,u-2,g),e.clip();let U=e.createLinearGradient(0,0,0,u*.55);U.addColorStop(0,"rgba(255,255,255,0.18)"),U.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=U,e.fillRect(0,0,d,u*.55),e.restore()}else Gi(e,1,1,d-2,u-2,g),e.fillStyle=p?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=p?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();h===2?q(e,m,d/2,u/2+1,19,900,"#ffffff","center",6):h===1?q(e,m,d/2,u/2+1,16,900,"#ffffff","center",4):q(e,m,d/2,u/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function v(e,d,u,m){let h=42*n,p=22*n;Gi(e,d,u,h,p,p/2),e.fillStyle=m?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=m?an:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(m?d+h-p/2:d+p/2,u+p/2,p/2-3.5*n,0,Jt),e.fillStyle=m?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),q(e,m?"ON":"OFF",d-8*n,u+p/2,9,900,m?an:"rgba(255,255,255,0.4)","right",1.5)}function Kt(e){return 36*n+e*42*n}function rn(e,d,u,m){bt(e,.5,.5,d-1,u-1,16*n,"rgba(95,227,255,0.6)",!0),q(e,"PILOT SETTINGS",18*n,20*n,9.5,800,an,"left",4);for(let g=0;g<3;g++){let x=Kt(g),U=!!(m&1<<g);g&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*n,x-3*n,d-32*n,1)),q(e,Sc[g],18*n,x+12*n,12,800,"#ffffff","left",1.5),q(e,Hp[g],18*n,x+27*n,9,600,"rgba(220,235,255,0.55)","left",.2),v(e,d-18*n-42*n,x+9*n,U)}let h=Kt(3)+6*n;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*n,h-8*n,d-32*n,1),q(e,"CONTROLS",18*n,h+6*n,9.5,800,an,"left",4);let p=112*n;for(let g=0;g<Ia.length;g++){let x=h+24*n+g*15*n;if(x>u-8*n)break;Ia[g][0]&&q(e,Ia[g][0],18*n,x,8.5,900,"rgba(160,235,255,0.95)","left",1.2),q(e,Ia[g][1],Ia[g][0]==="KEYS"||!Ia[g][0]?54*n:p,x,9,600,"rgba(230,240,255,0.78)","left",.2)}}function Ot(e,d,u){let m=d/2;e.save(),e.translate(m,u*.5),e.scale(1,u*.5/(d*.5));let h=e.createRadialGradient(0,0,0,0,0,d*.5);h.addColorStop(0,"rgba(95,227,255,0.16)"),h.addColorStop(.6,"rgba(95,227,255,0.06)"),h.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=h,e.fillRect(-d*.5,-d*.5,d,d),e.restore(),q(e,"ORBIT DASH",m,12*n,10.5,800,an,"center",6);let p=he(e,"ORBIT DASH",10.5,800,6)/2+12*n;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(m-p-40*n,12*n,40*n,1),e.fillRect(m+p,12*n,40*n,1),q(e,"FRONTIER",m,48*n,50,900,"#ffffff","center",11),q(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",m,84*n,10,700,"rgba(230,242,255,0.75)","center",2.6)}function ti(e,d,u,m,h){let p=h?"#ff5a6e":nn;Gi(e,1,1,d-2,u-2,u/2),e.fillStyle=h?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=Ao(p,.85),e.stroke();let g=14*n,x=u/2;e.fillStyle=p,e.beginPath(),e.moveTo(g,x-6*n),e.lineTo(g+7*n,x+6*n),e.lineTo(g-7*n,x+6*n),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(g-.9*n,x-2.5*n,1.8*n,4.6*n),e.fillRect(g-.9*n,x+3*n,1.8*n,1.6*n),q(e,m,26*n,u/2+.5,11.5,900,p,"left",2.5)}function $n(e,d,u,m,h){let p=d/2;if(h){q(e,h,p,11*n,11,800,an,"center",6);let U=he(e,h,11,800,6)/2+14*n,B=e.createLinearGradient(p-U-70*n,0,p-U,0);B.addColorStop(0,"rgba(95,227,255,0)"),B.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=B,e.fillRect(p-U-70*n,11*n,70*n,1.2*n);let oe=e.createLinearGradient(p+U,0,p+U+70*n,0);oe.addColorStop(0,"rgba(95,227,255,0.8)"),oe.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=oe,e.fillRect(p+U,11*n,70*n,1.2*n)}e.font="900 "+30*n+"px "+lr;let g=s?8*n:0;s&&(e.letterSpacing=g+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*n,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(m,p+g/2,38*n),e.fillStyle="#ffffff",e.fillText(m,p+g/2,38*n),s&&(e.letterSpacing="0px");let x=e.createLinearGradient(p-80*n,0,p+80*n,0);x.addColorStop(0,"rgba(95,227,255,0)"),x.addColorStop(.5,"rgba(95,227,255,0.9)"),x.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=x,e.fillRect(p-80*n,58*n,160*n,2*n)}function Ei(e,d,u,m){bt(e,.5,.5,d-1,u-1,10*n,null,!0),q(e,m,d/2,12*n,8,800,"rgba(255,255,255,0.55)","center",2)}function Fn(e,d,u,m,h,p){switch(e.save(),e.translate(u,m),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),d){case"rapid":for(let g=-1;g<=1;g++)e.moveTo(g*6-2.5,9),e.lineTo(g*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,Jt),e.arc(4.5,-11,2.2,0,Jt),e.fill();break;case"spread":for(let g=-1;g<=1;g++)e.moveTo(0,10),e.lineTo(g*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,Jt),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,Jt),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),S(e,"rocket",u,m,h*1.05,p);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),d==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let g=0;g<6;g++){let x=g*Math.PI/3+Math.PI/6;g?e.lineTo(Math.cos(x)*11,Math.sin(x)*11):e.moveTo(Math.cos(x)*11,Math.sin(x)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let g=0;g<3;g++){let x=8-g*7;e.moveTo(-8,x+3),e.lineTo(0,x-4),e.lineTo(8,x+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function qn(e,d,u,m){m.length=0;let h=String(d||"").split(/\s+/),p="";for(let g=0;g<h.length;g++){let x=p?p+" "+h[g]:h[g];p&&e.measureText(x).width>u?(m.push(p),p=h[g]):p=x}return p&&m.push(p),m}let In=[];function An(e,d,u,m){let h=ur(m.color,an),p=14*n;bt(e,.5,.5,d-1,u-1,p,null,!0),e.save(),Gi(e,.5,.5,d-1,u-1,p),e.clip();let g=e.createLinearGradient(0,0,0,u*.62);g.addColorStop(0,h),g.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=g,e.fillRect(0,0,d,u*.62),e.globalAlpha=1,e.fillStyle=h,e.fillRect(0,0,d,4*n),e.restore(),e.globalAlpha=.5,e.strokeStyle=h,e.lineWidth=1.2*n,Gi(e,.5,.5,d-1,u-1,p),e.stroke(),e.globalAlpha=1;let x=d/2,U=46*n,B=23*n;e.beginPath(),e.arc(x,U,B,0,Jt),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*n,e.strokeStyle=h,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*n,e.beginPath(),e.arc(x,U,B+5*n,0,Jt),e.stroke(),e.globalAlpha=1,Fn(e,String(m.id||""),x,U,n*1.05,h);let oe=String(m.name||m.id||"").toUpperCase(),xe=16.5;for(;xe>10&&he(e,oe,xe,900,1.2)>d-22*n;)xe-=.5;q(e,oe,d/2,88*n,xe,900,"#ffffff","center",1.2),e.font="500 "+11.5*n+"px "+lr,s&&(e.letterSpacing="0px");let Ie=qn(e,m.desc,d-30*n,In);for(let Pt=0;Pt<Ie.length&&Pt<4;Pt++)q(e,Ie[Pt],d/2,110*n+Pt*15*n,11.5,500,"rgba(230,240,255,0.82)","center",0);let We=m.level|0,vt=m.maxLevel|0,Bt=We>0?"LEVEL "+We+"  \u2192  "+(We+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*n,u-52*n,d-36*n,1),q(e,Bt,d/2,u-37*n,9.5,900,h,"center",2),vt>0&&vt<=10){let Pt=14*n,on=4*n,qt=vt*Pt+(vt-1)*on;for(let yt=0;yt<vt;yt++){let _n=d/2-qt/2+yt*(Pt+on);e.globalAlpha=yt<We?1:yt===We?.9:.25,e.fillStyle=yt<We?h:yt===We?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect(_n,u-24*n,Pt,4*n)}e.globalAlpha=1}else q(e,"TAP TO INSTALL",d/2,u-20*n,8,800,"rgba(255,255,255,0.42)","center",2)}let Tn=-1,ni="",W=null,Se=null,ft="",Et="",dt=0,Ft=NaN,fn="0",N=NaN,$="0",ae=NaN,ee="",Ae=NaN,Fe=null,H=null,O=null,J=null,me="",Te=NaN,k="",be=null,gt="",_t=null,mt=null,R=null,A=null,y=0,K=-1,re=-1,j="",ve=0,Je=-1e9,Rt=NaN,ct="",Qe=NaN,et="",st=new Map,tt={},Ct=[];for(let e=0;e<3;e++)Ct.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function ut(e,d,u,m){t.globalAlpha=m,t.drawImage(e.c,at(d),at(u),e.w,e.h)}function tn(e){if(e.perfLines===null)return;let d=e.perfLines,u=d?Math.min(d.length,6):0,m=Ye(bc[u],r.perfW,(36+u*12)*n,le);ut(m,r.perfX,r.perfY,1);let h=e.fps|0;h!==Tn&&(Tn=h,ni=h+" FPS");let p=r.perfX+9*n;ht(ni,p,r.perfY+13*n,we.fps,h>=55?qo:h>=40?nn:Yo,"left"),(e.backend!==W||e.quality!==Se||dt<=0)&&(W=e.backend,Se=e.quality,dt=30,Et=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+X.drawMs.toFixed(2)+" ms"),dt--,ht(Et,p,r.perfY+27*n,we.perf,"rgba(255,255,255,0.62)","left");for(let g=0;g<u;g++)ht(d[g],p,r.perfY+(40+g*12)*n,we.perfS,"rgba(200,230,255,0.78)","left");return r.perfY+(36+u*12)*n}function gn(e,d){ut(Ye("obj",r.obW,r.obH,Xe),r.obX,r.obY,1),(e.sector!==Ae||e.sectorName!==Fe||e.envName!==H||e.mode!==O||e.sectorLine!==J)&&(Ae=e.sector,Fe=e.sectorName,H=e.envName,O=e.mode,J=e.sectorLine,me=e.sectorLine?e.sectorLine:"SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),ue(D.sector,me,r.obCx,r.obY+13*n,.5,1,r.obW-20*n);let u=e.objective,m=u&&u.text?u.text:"";if(m){let h=r.obW-36*n,p=Lt(D.obj,m).tw>h?D.objS:D.obj,g=Math.min(Lt(p,m).tw,h),x=r.obCx-(g+13*n)/2,U=r.obY+28*n;t.globalAlpha=1,P(dr),t.beginPath(),t.moveTo(x+4*n,U-4.5*n),t.lineTo(x+8.5*n,U),t.lineTo(x+4*n,U+4.5*n),t.lineTo(x-.5*n,U),t.closePath(),t.fill(),ue(p,m,x+13*n,U,0,1,h);let B=Zt(u.progress||0,0,1);B>0&&(P(r.obGrad),t.fillRect(r.obBarX,r.obY+r.obBarY,r.obBarW*B,4*n))}if(e.hint){let h=.78+.22*Math.sin(d*3),p=Lt(D.hint,e.hint),g=Math.min(p.tw,r.obW-30*n),x=r.obCx-(g+10*n)/2,U=r.obY+56*n;t.globalAlpha=h,ie(1.8*n),Pe(an),t.beginPath(),t.moveTo(x,U-3.5*n),t.lineTo(x+3.5*n,U),t.lineTo(x,U+3.5*n),t.stroke(),ue(D.hint,e.hint,x+10*n,U,0,h,r.obW-30*n)}ut(Ye("score",r.scW,r.scH,ze),r.scX,r.scY,1),e.score!==Ft&&(Ft=e.score,fn=fr(e.score)),e.credits!==N&&(N=e.credits,$=fr(e.credits)),t.globalAlpha=1,ht(fn,r.scR-9*n,r.scY+13.5*n,we.score,"#ffffff","right"),ht($,r.scR-9*n,r.scY+28*n,we.credits,nn,"right")}function xn(e,d,u){let m=fe[e]>0?1:0;ut(Ye(Na[u][m],r.tb,r.tb,T,u,m),d,r.tbY,1),Ve(e,d,r.tbY,r.tb,r.tb)}function Mn(e,d,u,m,h,p){let g=p?1:0,x=2*h+16*n,U=Ye(Na[d][g],x,x,I,d,g);ut(U,u-U.w/2,m-U.h/2,1),Ce(e,u,m,h)}function Yn(e,d,u,m,h){let p=Ye(e===nn?"glowG":e===Yo?"glowR":"glowC",96*n,96*n,F,e);t.globalAlpha=h,t.drawImage(p.c,d-m/2,u-m/2,m,m)}function po(e,d){let u=e.showControls||zp,m=e.settings||Ds;fe.fire>0&&Yn(an,r.fx,r.fy,r.fr*3,.8),Mn("fire",m.autoFire?"fireA":"fire",r.fx,r.fy,r.fr,fe.fire>0),e.heat!=null&&e.heat>.01&&(t.globalAlpha=.95,ie(4*n),Pe(e.venting?Math.sin(d*16)>0?"#ff4a5a":"#ffb0a0":e.heat>.75?"#ff7a4a":"#ffd25a"),t.beginPath(),t.arc(r.fx,r.fy,r.fr+6*n,Math.PI*.75,Math.PI*.75+Math.PI*1.5*Zt(e.heat,0,1)),t.stroke(),e.venting&&Ge(D.tag,"VENTING",r.fx,r.fy-r.fr-14*n,.5,1),t.globalAlpha=1);let h=Zt(e.energy||0,0,1),p=e.boosting!==void 0?!!e.boosting:fe.boost>0&&h>.02,g=r.boost.x,x=r.boost.y;p&&Yn(nn,g,x,r.sr*3.4,.6+.4*Math.sin(d*14)),Mn("boost",e.throttleMode?"thrust":"boost",g,x,r.sr,p||fe.boost>0),e.throttleMode&&ho(e,g,x),h>.005&&(t.globalAlpha=.95,ie(3*n),Pe(h<.2?"#ff7a4a":nn),t.beginPath(),t.arc(g,x,r.sr+4.5*n,-Math.PI/2,-Math.PI/2+Jt*h),t.stroke());let U=e.missiles|0,B=e.lock,oe=B?Zt(B.progress||0,0,1):0,xe=oe>=1&&U>0,Ie=r.missile.x,We=r.missile.y;xe&&Yn(nn,Ie,We,r.sr*3.4,.55+.35*Math.sin(d*10)),Mn("missile",U>0?"missile":"missileE",Ie,We,r.sr,fe.missile>0),oe>0&&U>0&&(t.globalAlpha=xe?1:.9,ie(3*n),Pe(nn),t.beginPath(),t.arc(Ie,We,r.sr+4.5*n,-Math.PI/2,-Math.PI/2+Jt*oe),t.stroke()),t.globalAlpha=1,ht(uo(U),Ie,We+13*n,we.btnNum,U>0?"#ffffff":"rgba(255,255,255,0.4)","center"),xe&&Ge(D.tag,"LOCK",Ie,We-r.sr-11*n,.5,1);let vt=e.throttleMode?"slow":"brake";if(u.brake&&u.jump?(Mn("brake",vt,r.sit.x,r.sit.y,r.sr,fe.brake>0),Mn("jump","jump",r.sit2.x,r.sit2.y,r.sr,fe.jump>0)):u.jump?Mn("jump","jump",r.sit.x,r.sit.y,r.sr,fe.jump>0):u.brake&&Mn("brake",vt,r.sit.x,r.sit.y,r.sr,fe.brake>0),e.useLabel){let Bt=u.brake&&u.jump&&r.sit2?Math.min(r.sit.y,r.sit2.y):r.sit.y,Pt=Math.max(132,34+e.useLabel.length*10.5)*n,on=38*n,qt=r.fx+r.fr-Pt,yt=Math.max(r.tbY+r.tb+34*n,Bt-r.sr-on-16*n);Yn(an,qt+Pt/2,yt+on/2,Pt*1.3,.35+.2*Math.sin(d*5)),un("use",qt,yt,Pt,on,e.useLabel,1,1,!0)}}function pi(e,d,u,m,h,p){t.globalAlpha=.85,P("rgba(255,255,255,0.14)"),t.fillRect(e,d,u,m),t.globalAlpha=1,P(p),t.fillRect(e,d,u*Zt(h||0,0,1),m)}function jo(e,d){let u=e.instrument;if(!u)return;let m=236*n,h=50*n,p=l/2-m/2,g=Math.min(a*.69,r.wY-h-10*n,r.radCy-r.radR-h-6*n);t.globalAlpha=.78,P("rgba(4,10,22,0.82)"),t.fillRect(p,g,m,h),t.globalAlpha=1,P(an),t.fillRect(p,g,3*n,h);let x=p+12*n,U=g+13*n,B=m-24*n;switch(u.kind){case"survey":{Ge(D.tag,"SURVEY \xB7 "+(u.label||""),x,U,0,1),t.globalAlpha=.9,ie(1.6*n),Pe(u.strength>.95?"#6dff9a":"#9fd8ff"),t.beginPath();for(let oe=0;oe<=40;oe++){let xe=x+B*oe/40,Ie=g+28*n+Math.sin(oe*.8+d*9)*7*n*Zt(u.strength,.08,1)*(.6+.4*Math.sin(oe*.31+d*3));oe?t.lineTo(xe,Ie):t.moveTo(xe,Ie)}t.stroke(),pi(x,g+40*n,B,4*n,u.progress,"#6dff9a");break}case"tow":{ht("TOW \xB7 "+u.dist+" m TO ZONE",x,U,we.tiny,nn,"left"),pi(x,g+24*n,B*.62,6*n,u.tension,u.tension>.8?"#ff7a4a":"#ffd25a"),Ge(D.label,"CABLE",x,g+38*n,0,.8);let oe=x+B*.82,xe=g+30*n,Ie=Zt(u.swing,-1,1);ie(3*n),Pe(Math.abs(Ie)>.6?"#ff7a4a":"#9fd8ff"),t.beginPath(),t.moveTo(oe-18*n,xe),t.lineTo(oe+18*n,xe),t.stroke(),P("#ffffff"),t.beginPath(),t.arc(oe+Ie*18*n,xe,4.5*n,0,Jt),t.fill();break}case"rescue":{Ge(D.tag,"RESCUE \xB7 ABOARD "+u.aboard+"/"+u.of,x,U,0,1),pi(x,g+26*n,B,6*n,1-u.shake,u.shake>.6?"#ff7a4a":"#6dff9a"),Ge(D.label,u.shake>.6?"CABIN SHAKING: GENTLER":"CABIN STEADY",x,g+41*n,0,.85);break}case"escort":{Ge(D.tag,"ESCORT"+(u.jammed?" \xB7 JAMMED":""),x,U,0,1);let oe=u.ships.length,xe=(B-(oe-1)*6*n)/Math.max(1,oe);for(let Ie=0;Ie<oe;Ie++)pi(x+Ie*(xe+6*n),g+26*n,xe,8*n,u.ships[Ie],u.ships[Ie]>.4?"#ffc857":"#ff4a5a");break}case"race":{Ge(D.tag,"GATE "+Math.min(u.gate+1,u.of)+"/"+u.of+(u.par?"  \xB7  PAR "+u.par+" s":""),x,U,0,1),ht(u.time.toFixed(1)+" s",x,g+34*n,we.btnNum,u.par&&u.time>u.par?"#ff9a3c":"#ffffff","left");break}case"window":{Ge(D.tag,u.open?"OPEN \xB7 GO NOW":"SHUT \xB7 WAIT",x,U,0,1),pi(x,g+26*n,B,8*n,Zt(u.left/15,0,1),u.open?"#6dff9a":"#ff9a3c"),ht(uo(Math.ceil(u.left))+" s",x+B,g+42*n,we.tiny,"#ffffff","right");break}case"glide":{Ge(D.tag,(u.engine?"ENGINE ON: CUT THROTTLE":"ENGINE OFF")+(u.lift?" \xB7 LIFT":""),x,U,0,1),pi(x,g+26*n,B,6*n,u.progress,u.near?"#6dff9a":"#9fd8ff"),Ge(D.label,u.near?"BESIDE IT":"FLY CLOSER",x,g+41*n,0,.85);break}case"dock":{ht("MANUAL DOCKING \xB7 "+Math.round(u.dist)+" m",x,U,we.tiny,nn,"left");let oe=u.closing,xe=oe<10;ht("CLOSING "+oe.toFixed(1)+" m/s",x,g+32*n,we.tiny,xe?"#6dff9a":"#ff9a3c","left"),pi(x+B*.55,g+26*n,B*.45,6*n,u.align,u.align>.85?"#6dff9a":"#ffd25a"),Ge(D.label,"ALIGN",x+B*.55,g+41*n,0,.85);let Ie=26*n,We=(1-u.align)*30*n;t.globalAlpha=.8,ie(2*n),Pe(u.align>.85?"#6dff9a":"#ffd25a"),t.beginPath(),t.arc(l/2,a/2,Ie,0,Jt),t.stroke(),t.beginPath(),t.arc(l/2+We*Math.cos(d),a/2+We*Math.sin(d),Ie*.6,0,Jt),t.stroke(),t.globalAlpha=1;break}}t.globalAlpha=1}function Da(e,d){let u=e.cruise;if(!u)return;let m=300*n,h=l/2-m/2,p=r.tbY+r.tb+40*n;t.globalAlpha=.78,P("rgba(4,10,22,0.82)"),t.fillRect(h-8*n,p-14*n,m+16*n,40*n),pi(h,p+6*n,m,4*n,u.k,an),t.globalAlpha=1,P("#ffffff"),t.beginPath(),t.arc(h+m*Zt(u.k,0,1),p+8*n,4*n,0,Jt),t.fill(),ht(u.from,h,p-4*n,we.tiny,"#cfe6ff","left"),ht(u.to+"  \xB7  "+Math.ceil(u.eta)+" s",h+m,p-4*n,we.tiny,"#cfe6ff","right"),u.signal&&ht("SIGNAL: "+u.signal,l/2,p+22*n,we.tiny,Math.sin(d*8)>0?"#ffd25a":"#ffffff","center")}function Wn(e){if(!w||e.preset==null)return;let d=r.tb*2+7*n,u=22*n,m=r.hangarX,h=r.tbY+r.tb+6*n;un("pwr",m,h,d,u,"PWR \xB7 "+(e.presetName||"BAL"),0,1,!0)}function ho(e,d,u){let m=r.sr*3,h=7*n,p=d-r.sr-16*n,g=u+r.sr,x=g-m,U=Zt(e.throttle||0,-.3,1),B=g-m*(.3/1.3),oe=g-m*((U+.3)/1.3);t.globalAlpha=.8,P("rgba(4,10,22,0.7)"),t.fillRect(p-2*n,x-2*n,h+4*n,m+4*n),t.globalAlpha=1,P(U>=0?e.boosting?"#fff0b8":nn:"#7fd0ff"),t.fillRect(p,Math.min(B,oe),h,Math.abs(B-oe)),P("#ffffff"),t.fillRect(p-3*n,B-.75*n,h+6*n,1.5*n),ht(uo(Math.round(U*100))+"%",p+h/2,x-9*n,we.tiny,"#ffffff","center")}function mo(e,d,u,m,h){if(u>0){t.globalAlpha=h,P(m),t.beginPath();for(let p=0;p<10;p++){let g=p/10;if(u<=g)break;t.rect(e+p*(r.segW+r.segGap),d,Math.min(1,(u-g)*10)*r.segW,r.segH)}t.fill()}}function yo(e,d){let u=Ye("wingL",r.wingW,r.wingH,Ne),m=Ye("wingR",r.wingW,r.wingH,Nt);ut(u,r.lwX,r.wY,1),ut(m,r.rwX,r.wY,1);let h=e.maxShield>0?Zt((e.shield||0)/e.maxShield,0,1):0,p=e.maxHull>0?Zt((e.hull||0)/e.maxHull,0,1):0;mo(r.lwX+12*n,r.wY+17*n,h,Up,1);let g=p<=.28;mo(r.lwX+12*n,r.wY+39*n,p,p>.55?qo:g?Yo:nn,g?.55+.45*Math.sin(d*9):1),t.globalAlpha=1;let x=r.lwX+r.wingW-12*n;ht(uo(Math.ceil(e.shield||0)),x,r.wY+11*n,we.val,h>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),ht(uo(Math.ceil(e.hull||0)),x,r.wY+33*n,we.val,g?"#ff8a96":"#e4ffe9","right");let U=r.rwX,B=r.wY;if(ht(uo(e.speed||0),U+66*n,B+13.5*n,we.num,"#ffffff","right"),e.altitude!=null){Ge(D.alt,"ALT",U+94*n,B+13*n,0,1),t.globalAlpha=1,ht(uo(Math.max(0,e.altitude)),U+r.wingW-12*n,B+13.5*n,we.val,"#ffffff","right");let vt=e.exitAltitude||420,Bt=Zt(e.altitude/vt,0,1);P("rgba(255,255,255,0.12)"),t.fillRect(U+94*n,B+20*n,r.wingW-106*n,2*n),P(Bt>=1?qo:an),t.fillRect(U+94*n,B+20*n,(r.wingW-106*n)*Bt,2*n)}let oe=Zt(e.energy||0,0,1);if(oe>0){let vt=e.boosting!==void 0?!!e.boosting:fe.boost>0&&oe>.02;t.globalAlpha=1,P(vt?"#fff0b8":oe<.2?"#ff7a4a":nn),t.fillRect(U+50*n,B+27*n,(r.wingW-62*n)*oe,6*n)}let xe=e.maxMissiles|0,Ie=e.missiles|0,We=0;if(xe>0&&xe<=10){let vt=4*n,Bt=2.5*n,Pt=U+r.wingW-12*n;We=xe*vt+(xe-1)*Bt;let on=Pt-We,qt=B+41.5*n;t.globalAlpha=1,P("rgba(255,255,255,0.15)"),t.beginPath();for(let yt=Ie;yt<xe;yt++)t.rect(on+yt*(vt+Bt),qt,vt,9*n);if(t.fill(),Ie>0){P(La),t.beginPath();for(let yt=0;yt<Ie&&yt<xe;yt++)t.rect(on+yt*(vt+Bt),qt,vt,9*n);t.fill()}}else xe>0&&(t.globalAlpha=1,ht(uo(Ie),U+r.wingW-12*n,B+46*n,we.val,La,"right"),We=20*n);e.weaponName&&ue(D.weapon,e.weaponName,U+12*n,B+46*n,0,1,r.wingW-30*n-We),io(e)}function io(e){let d=r.radR,u=r.radCx,m=r.radCy,h=Ye("radar",2*d+4*n,2*d+4*n,z);ut(h,u-h.w/2,m-h.h/2,1);let p=e.radar,g=p&&p.blips,x=g?g.length:0;if(x){let U=d-6*n,B=1.6*n,oe=2.2*n,xe=4*n;for(let Ie=0;Ie<6;Ie++){let We=!1;t.beginPath();for(let vt=0;vt<x;vt++){let Bt=g[vt],Pt=Op[Bt.kind];if(Pt===void 0&&(Pt=1),Pt!==Ie)continue;let on=Bt.x||0,qt=Bt.y||0,yt=on*on+qt*qt;if(yt>1){let ta=1/Math.sqrt(yt);on*=ta,qt*=ta}let _n=u+on*U,Hn=m-qt*U;Ie===0?(t.moveTo(_n+5*n,Hn),t.arc(_n,Hn,5*n,0,Jt)):Ie===1?t.rect(_n-B,Hn-B,2*B,2*B):Ie===2?(t.moveTo(_n+3.5*n,Hn),t.arc(_n,Hn,3.5*n,0,Jt)):Ie===3?t.rect(_n-oe,Hn-oe,2*oe,2*oe):Ie===5?(t.moveTo(_n,Hn-oe*1.3),t.lineTo(_n+oe*1.3,Hn),t.lineTo(_n,Hn+oe*1.3),t.lineTo(_n-oe*1.3,Hn),t.closePath()):(t.moveTo(_n,Hn-xe),t.lineTo(_n+xe,Hn),t.lineTo(_n,Hn+xe),t.lineTo(_n-xe,Hn),t.closePath()),We=!0}We&&(t.globalAlpha=1,Ie===2?(ie(1.6*n),Pe(an),t.stroke()):(P(Fp[Ie]),t.fill()))}}p&&p.range!==Te&&(Te=p.range,k=cr(p.range)),k&&Ge(D.label,k,u,m+d-11*n,.5,.85)}function wo(e){return Zt((e.size||10)+4*n,10*n,120*n)}function Zo(e){let d=e.targets,u=d?d.length:0;if(!u)return;for(let h=0;h<3;h++){let p=!1;t.beginPath();for(let g=0;g<u;g++){let x=d[g];if(!x.onScreen)continue;let U=x.locked?2:x.isObjective?1:0;if(U!==h)continue;let B=wo(x),oe=Math.max(4*n,B*.36),xe=x.x-B,Ie=x.x+B,We=x.y-B,vt=x.y+B;if(t.moveTo(xe,We+oe),t.lineTo(xe,We),t.lineTo(xe+oe,We),t.moveTo(Ie-oe,We),t.lineTo(Ie,We),t.lineTo(Ie,We+oe),t.moveTo(Ie,vt-oe),t.lineTo(Ie,vt),t.lineTo(Ie-oe,vt),t.moveTo(xe+oe,vt),t.lineTo(xe,vt),t.lineTo(xe,vt-oe),U===1){let Bt=We-8*n;t.moveTo(x.x,Bt-4*n),t.lineTo(x.x+4*n,Bt),t.lineTo(x.x,Bt+4*n),t.lineTo(x.x-4*n,Bt),t.closePath()}p=!0}p&&(t.globalAlpha=1,ie(3.6*n),Pe("rgba(0,0,0,0.38)"),t.stroke(),ie((h===2?2.2:1.6)*n),Pe(Is[h]),t.stroke(),h===1&&(P(dr),t.fill()))}let m=0;for(let h=0;h<u;h++){let p=d[h];if(!p.onScreen)continue;let g=wo(p),x=p.locked?2:p.isObjective?1:0,U=p.y+g+5*n,B=p.hpFrac;if(B>=0&&B<.999){let oe=Math.max(20*n,g*1.3),xe=p.x-oe/2;t.globalAlpha=.9,P("rgba(0,0,0,0.55)"),t.fillRect(xe-1,U-1,oe+2,3.5*n+2),P(x===0?"#ff6a78":Is[x]),t.fillRect(xe,U,oe*B,3.5*n),U+=5*n}p.dist>0&&m<Co&&(g>11*n||x>0)&&(Po[m]=p.x,Lo[m]=U+6*n,go[m]=cr(p.dist),m++)}Kn(m)}let Co=16,Po=new Float32Array(Co),Lo=new Float32Array(Co),go=[];for(let e=0;e<Co;e++)go.push("");function Kn(e){if(!e)return;let d=11*n,u=5.1*n,m=7*n;t.globalAlpha=1,t.beginPath();for(let h=0;h<e;h++){let p=go[h].length*u+m,g=Po[h]-p/2,x=Lo[h]-d/2;t.roundRect?t.roundRect(g,x,p,d,d/2):t.rect(g,x,p,d)}P("rgba(4,8,18,0.55)"),t.fill();for(let h=0;h<e;h++)ht(go[h],Po[h],Lo[h]+.5,we.tiny,"rgba(255,240,250,0.95)","center")}function _o(e){let d=e.targets,u=d?d.length:0;if(!u)return;let m=l/2,h=a/2,p=10*n,g=4*n,x=6.5*n;for(let B=0;B<3;B++){let oe=!1;t.beginPath();for(let xe=0;xe<u;xe++){let Ie=d[xe];if(Ie.onScreen||(Ie.locked?2:Ie.isObjective?1:0)!==B)continue;let vt=Ie.angle||0,Bt=Math.cos(vt),Pt=Math.sin(vt),on=oo(Bt,Pt),qt=m+Bt*on,yt=h+Pt*on;t.moveTo(qt+Bt*p,yt+Pt*p),t.lineTo(qt-Bt*g-Pt*x,yt-Pt*g+Bt*x),t.lineTo(qt-Bt*1*n,yt-Pt*1*n),t.lineTo(qt-Bt*g+Pt*x,yt-Pt*g-Bt*x),t.closePath(),oe=!0}oe&&(t.globalAlpha=.95,ie(3*n),Pe("rgba(0,0,0,0.4)"),t.stroke(),P(Is[B]),t.fill())}let U=0;for(let B=0;B<u&&U<Co;B++){let oe=d[B];if(oe.onScreen||!(oe.isObjective||oe.locked)||!(oe.dist>0))continue;let xe=oe.angle||0,Ie=Math.cos(xe),We=Math.sin(xe),vt=oo(Ie,We)-18*n;Po[U]=m+Ie*vt,Lo[U]=h+We*vt,go[U]=cr(oe.dist),U++}Kn(U)}function oo(e,d){let u=e>=0?r.arrR:r.arrL,m=d>=0?r.arrD:r.arrU;return 1/Math.sqrt(e*e/(u*u)+d*d/(m*m))}function ao(e,d,u,m){let h=Math.cos(m)*u,p=Math.sin(m)*u;t.beginPath(),t.moveTo(e+p,d-h),t.lineTo(e+h,d+p),t.lineTo(e-p,d+h),t.lineTo(e-h,d-p),t.closePath()}function xi(e,d){let u=e.lock;if(!u)return;let m=Zt(u.progress||0,0,1),h=m>=1,p=u.x,g=u.y,x=h?(15+1.6*Math.sin(d*12))*n:(42-25*m)*n,U=h?0:(1-m)*2.6;ao(p,g,x,U),t.globalAlpha=h?1:.5+.5*m,ie(4.2*n),Pe("rgba(0,0,0,0.35)"),t.stroke(),ie((h?2.4:1.7)*n),Pe(nn),t.stroke(),h?(ao(p,g,x*.42,0),t.globalAlpha=.45,P(nn),t.fill(),Ge(D.locked,"LOCKED",p,g-x-9*n,.5,1)):(t.globalAlpha=.85,ie(2.2*n),Pe(nn),t.beginPath(),t.arc(p,g,x+6*n,-Math.PI/2,-Math.PI/2+Jt*m),t.stroke())}function Qo(e){let d=e.damageDirs,u=d?d.length:0;if(!u)return;let m=l/2,h=a/2,p=r.dmgR;t.lineCap="butt";for(let g=0;g<u;g++){let x=d[g],U=Zt(x.alpha||0,0,1);if(U<=.01)continue;let B=(x.angle||0)-Math.PI/2;t.beginPath(),t.arc(m,h,p,B-.34,B+.34),t.globalAlpha=U*.22,ie(9*n),Pe(Yo),t.stroke(),t.globalAlpha=U*.95,ie(2.6*n),Pe("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(m,h,p,B-.15,B+.15),ie(5*n),t.stroke(),t.beginPath(),t.arc(m,h,p-5.5*n,B-.1,B+.1),t.globalAlpha=U*.9,ie(1.4*n),Pe("#ffd6dc"),t.stroke()}t.lineCap="round"}function Io(e,d){let u=e.maxHull>0?(e.hull||0)/e.maxHull:1,m=0;u>0&&u<.3&&(m=.2+.6*(.3-u)+.14*Math.sin(d*6));let h=e.damageDirs;if(h)for(let p=0;p<h.length;p++){let g=h[p].alpha||0,x=g*g*.45;x>m&&(m=x)}m>.01&&(t.globalAlpha=Zt(m,0,1),P(r.vig),t.fillRect(0,0,l,a))}function No(e,d){let u=e.joystick;if(u&&u.radius>0){let B=u.radius;Math.abs(B-K)>.5&&(K=B,L.delete("stickB"),L.delete("stickK"));let oe=Ye("stickB",2*B+8*n,2*B+8*n,De,B),xe=Ye("stickK",B*.84+6*n,B*.84+6*n,Tt,B);ut(oe,u.ox-oe.w/2,u.oy-oe.h/2,.95);let Ie=u.x-u.ox,We=u.y-u.oy,vt=Math.sqrt(Ie*Ie+We*We);if(vt>B&&(Ie*=B/vt,We*=B/vt),vt>3){let Bt=Math.atan2(We,Ie);t.globalAlpha=Math.min(1,vt/B)*.9,ie(3*n),Pe(an),t.beginPath(),t.arc(u.ox,u.oy,B,Bt-.45,Bt+.45),t.stroke()}ut(xe,u.ox+Ie-xe.w/2,u.oy+We-xe.h/2,1);return}let m=e.settings||Ds,h=(e.t||0)-Je;if(m.tilt||h>8||e.mode==="transition")return;let p=h<6.5?1:(8-h)/1.5,g=Math.min(70,a*.16);Math.abs(g-re)>.5&&(re=g,L.delete("stickG"));let x=Ye("stickG",2*g+8*n,2*g+8*n,De,g),U=.3+.12*Math.sin(d*4);ut(x,r.ghostX-x.w/2,r.ghostY-x.h/2,U*p),Ge(D.steer,"DRAG TO STEER",r.ghostX,r.ghostY+g+14*n,.5,.85*p)}function $o(e,d){let u=e.notices,m=u?Math.min(u.length,5):0,h=d;for(let p=0;p<m;p++){let g=u[p],x=Zt(g.alpha==null?1:g.alpha,0,1);x<=.01||!g.text||(t.globalAlpha=x,P(r.noteGrad),t.fillRect(r.noteX,h,r.noteW,r.noteH),P(ur(g.color,an)),t.fillRect(r.noteX,h,3*n,r.noteH),ue(D.notice,g.text,r.noteX+11*n,h+r.noteH/2,0,x,r.noteW-24*n),h+=r.noteH+4*n)}}function Jo(e){let d=st.get(e);if(d===void 0){let u=Vp.test(e),m=he(c,e.toUpperCase(),11.5,900,2.5);d=Ut(m+40*n,24*n),ti(d.g,m+40*n,24*n,e.toUpperCase(),u),st.size>=24&&st.clear(),st.set(e,d)}return d}function Do(e,d){let u=e.warnings,m=e.banner,h=u?Math.min(u.length,m&&m.alpha>.01&&m.text?1:3):0;if(!h)return;let p=.62+.38*Math.sin(d*7);for(let g=0;g<h;g++){if(!u[g])continue;let x=Jo(u[g]);ut(x,l/2-x.w/2,r.warnY+g*27*n-x.h/2,p)}}function ii(e){let d=e.banner;if(!d||!(d.alpha>.01)||!d.text)return;if(d.text!==_t||(d.sub||"")!==mt||!R){_t=d.text,mt=d.sub||"";let m=String(_t).toUpperCase(),h=String(mt).toUpperCase(),p=Math.min(l-20*n,Math.max(he(c,m,30,900,8)+40*n,he(c,h,11,800,6)+200*n));R=Ut(p,64*n),$n(R.g,p,64*n,m,h)}let u=e.warnings&&e.warnings.length?r.warnY+14*n:r.warnY-8*n;ut(R,l/2-R.w/2,u,Zt(d.alpha,0,1))}function Ua(e){let d=Ye("ret",48*n,48*n,Me),u=e.aim&&e.aim.x>0?e.aim.x:l/2,m=e.aim&&e.aim.y>0?e.aim.y:a/2;ut(d,u-d.w/2,m-d.h/2,1)}function ki(e){let d=e.transition,u=Zt(d.alpha||0,0,1),m=e.t||0;if(!(u<=.003)){if(d.text!==A&&(A=d.text,y=A?Gp.test(A)?1:kp.test(A)?2:0:0),t.globalAlpha=u*.9,P("#02040b"),t.fillRect(0,0,l,a),t.globalAlpha=u,P(r.trGrad[y]),t.fillRect(0,0,l,a),y===1){let h=l/2,p=a/2,g=Math.sqrt(h*h+p*p);t.beginPath();for(let x=0;x<pr;x++){let U=(m*Cc[x]*.8+Pc[x])%1,B=g*(.06+U*U*1.05),oe=B+g*(.04+U*.32),xe=Math.cos(Us[x]),Ie=Math.sin(Us[x]);t.moveTo(h+xe*B,p+Ie*B),t.lineTo(h+xe*oe,p+Ie*oe)}t.globalAlpha=u*.75,ie(1.6*n),Pe("rgba(200,245,255,0.9)"),t.stroke()}if(d.text){let h=a*.46;Ge(D.trans,d.text,l/2,h,.5,u);let p=220*n*(.35+.65*u);t.globalAlpha=u*.85,P(y===2?La:an),t.fillRect(l/2-p/2,h+22*n,p,2*n);let g=y===2?e.envName:y===0?e.sectorName:"";g&&Ge(D.transSub,g,l/2,h+38*n,.5,u*.9)}}}function un(e,d,u,m,h,p,g,x,U){let B=tt[e];B||(B=tt[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(B.label!==p||B.w!==m||B.h!==h||B.kind!==g||B.gen!==M)&&(B.label=p,B.w=m,B.h=h,B.kind=g,B.gen=M,B.s0=B.s1=null);let oe=fe[e]>0,xe=oe?B.s1:B.s0;xe||(xe=Ut(m,h),Vt(xe.g,m,h,p,g,oe),oe?B.s1=xe:B.s0=xe),ut(xe,d,u,x),U&&Ve(e,d,u,m,h)}function Vi(e){let d=e.settings||Ds;t.globalAlpha=1,P(r.menuGrad),t.fillRect(0,0,l,a);let u=r.mLX,m=Ye("title",440*n,100*n,Ot);ut(m,u-m.w/2,r.mY-12*n,1),e.best>0&&(e.best!==ae&&(ae=e.best,ee="BEST  "+fr(e.best)),Ge(D.best,ee,u,r.mY+94*n,.5,1)),un("campaign",u-r.mStartW/2,r.mStartY,r.mStartW,r.mStartH,e.campaignLabel||"CAMPAIGN",2,1,!0);let h=r.mStartY+r.mStartH+10*n,p=38*n;if(e.hasSave){let g=(r.mStartW-10*n)/2;un("start",u-r.mStartW/2,h,g,p,"ENDLESS",0,1,!0),un("newCampaign",u-r.mStartW/2+g+10*n,h,g,p,"NEW GAME",0,1,!0)}else un("start",u-r.mStartW/2,h,r.mStartW,p,"ENDLESS RUN",0,1,!0);if(r.wide){let g=(d.tilt?1:0)|(d.invertY?2:0)|(d.autoFire?4:0);ut(Ye(Bp[g],r.mCardW,r.mCardH,rn,g),r.mCardX,r.mCardY,1);for(let x=0;x<3;x++){let U=r.mCardY+Kt(x)-2*n,B=r.mCardX+8*n,oe=r.mCardW-16*n,xe=40*n;fe[Ns[x]]>0&&(t.globalAlpha=1,P("rgba(95,227,255,0.16)"),t.fillRect(B,U,oe,xe)),Ve(Ns[x],B,U,oe,xe)}}else{let g=Math.min(260*n,l-40*n),x=34*n;for(let U=0;U<3;U++){let B=U===0?d.tilt:U===1?d.invertY:d.autoFire;un(Ns[U],l/2-g/2,r.mStartY+r.mStartH+62*n+U*(x+8*n),g,x,Sc[U]+(B?":  ON":":  OFF"),0,1,!0)}}un("home",12*n,a-48*n,108*n,36*n,"\u25C0 MENU",0,1,!0),xn("mute",l-10*n-r.tb,e.muted?"muted":"mute")}function Di(e){t.globalAlpha=.66,P("#02040a"),t.fillRect(0,0,l,a),Ge(D.h1,"PAUSED",l/2,a*.27,.5,1),e.sector!==be&&(be=e.sector,gt="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),Ge(D.sub,gt,l/2,a*.27+30*n,.5,1);let d=230*n,u=a*.27+56*n;if(un("resume",l/2-d/2,u,d,50*n,"RESUME",1,1,!0),w){let m=(d-10*n)/2;un("map",l/2-d/2,u+60*n,m,40*n,"GALAXY MAP",0,1,!0),un("hangar",l/2-d/2+m+10*n,u+60*n,m,40*n,"HANGAR",0,1,!0),un("home",l/2-d/2,u+110*n,d,36*n,"SAVE & QUIT",0,1,!0)}else un("home",l/2-d/2,u+62*n,d,40*n,"\u25C0 MENU",0,1,!0);xn("mute",l-10*n-r.tb,e.muted?"muted":"mute")}function Ui(e){let d=e.over||e,u=e.t||0,m=X.screenAge,h=Zt(m/.5,0,1),p=1-(1-h)*(1-h)*(1-h),g=(1-p)*16*n;t.globalAlpha=.64*p,P("#02030a"),t.fillRect(0,0,l,a);let x=Math.max(42*n,a*.14);if(Ge(D.h2red,"SHIP DESTROYED",l/2,x+g,.5,p),d.campaign){Ge(D.sub,d.campaign,l/2,x+34*n+g,.5,p);let yt=200*n,_n=48*n,Hn=14*n,ta=x+70*n+g,Ha=m>.7,ro=p*(Ha?1:.55);un("respawn",l/2-yt-Hn/2,ta,yt,_n,"RESPAWN",1,ro,Ha),un("home",l/2+Hn/2,ta,yt,_n,"SAVE & QUIT",0,ro,Ha);return}d.score!==Rt&&(Rt=d.score,ct=fr(d.score)),Ge(D.big,ct,l/2,x+44*n+g,.5,p),d.newBest?Ge(D.newBest,"NEW BEST!",l/2,x+82*n+g,.5,p*(.65+.35*Math.sin(u*6))):(d.best!==Qe&&(Qe=d.best,et="BEST  "+fr(d.best)),Ge(D.best,et,l/2,x+82*n+g,.5,p*.95));let U=104*n,B=48*n,oe=10*n,xe=x+102*n+g,Ie=Oi;for(let yt=0;yt<3;yt++){let _n=l/2-(3*U+2*oe)/2+yt*(U+oe);ut(Ye(Ie[yt],U,B,Ei,Ie[yt]),_n,xe,p);let Hn=yt===0?d.sector||e.sector||1:yt===1?d.kills!=null?d.kills:e.kills||0:e.credits||0;Ge(D.tileV,uo(Hn),_n+U/2,xe+31*n,.5,p)}let We=180*n,vt=48*n,Bt=14*n,Pt=Math.min(a-vt-14*n,xe+B+22*n),on=m>.7,qt=p*(on?1:.55);un("retry",l/2-We-Bt/2,Pt,We,vt,"RETRY",1,qt,on),un("home",l/2+Bt/2,Pt,We,vt,"\u25C0 MENU",0,qt,on)}let Oi=["SECTOR","KILLS","CREDITS"];function oi(e){let d=X.screenAge,u=Zt(d/.3,0,1);t.globalAlpha=.6*u,P("#02040c"),t.fillRect(0,0,l,a),Ge(D.eyebrow,"HYPERSPACE JUMP COMPLETE",l/2,r.upY0,.5,u),Ge(D.h2,"CHOOSE AN UPGRADE",l/2,r.upY0+24*n,.5,u);let m=e.upgrade&&e.upgrade.offers,h=m?Math.min(3,m.length):0;if(!h)return;let p=16*n,g=Math.min(232*n,(l-40*n-p*(h-1))/h),x=Math.min(214*n,a-r.upCardY-34*n),U=h*g+(h-1)*p,B=l/2-U/2,oe=d>.55;for(let xe=0;xe<h;xe++){let Ie=m[xe],We=Ct[xe];(We.id!==Ie.id||We.name!==Ie.name||We.desc!==Ie.desc||We.color!==Ie.color||We.level!==(Ie.level|0)||We.maxLevel!==(Ie.maxLevel|0)||We.w!==g||We.h!==x||We.gen!==M)&&(We.id=Ie.id,We.name=Ie.name,We.desc=Ie.desc,We.color=Ie.color,We.level=Ie.level|0,We.maxLevel=Ie.maxLevel|0,We.w=g,We.h=x,We.gen=M,We.s=Ut(g,x),An(We.s.g,g,x,Ie));let vt=Zt((d-.06-xe*.08)/.35,0,1),Bt=1-(1-vt)*(1-vt)*(1-vt),Pt=B+xe*(g+p),on=r.upCardY+(1-Bt)*22*n,qt=fe[Mc[xe]]>0||X.focus===xe;qt&&Yn(nn,Pt+g/2,on+x/2,x*1.5,.35*Bt),ut(We.s,Pt,on,Bt),qt&&(t.globalAlpha=Bt,ie(2.2*n),Pe("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(Pt-2*n,on-2*n,g+4*n,x+4*n,16*n):t.rect(Pt-2*n,on-2*n,g+4*n,x+4*n),t.stroke()),oe&&Ve(Mc[xe],Pt,on,g,x)}Ge(D.label,"TAP A CARD TO INSTALL",l/2,Math.min(a-12*n,r.upCardY+x+18*n),.5,oe?.85:.4)}let Mi=new Map;function vo(e){let d=Mi.get(e);return d||(d=Q(8.5,900,e,1.3,!0,!0),Mi.set(e,d)),d}function Uo(e){let d=e.powers,u=d?Math.min(d.length,4):0;if(!u)return;let m=128*n,h=20*n,p=l-10*n-m,g=r.tbY+r.tb+8*n;for(let x=0;x<u;x++){let U=d[x],B=ur(U.color,an);t.globalAlpha=.72,P("rgba(4,10,22,0.78)"),t.fillRect(p,g,m,h),t.globalAlpha=.35,P(B),t.fillRect(p,g,m*Zt(U.frac,0,1),h),t.globalAlpha=1,P(B),t.fillRect(p,g,3*n,h),ue(vo(B),U.name,p+9*n,g+h/2,0,1,m-52*n),Ge(D.notice,U.text,p+m-6*n,g+h/2,1,1),g+=h+4*n}}function Oa(e){let d=e.items,u=d?d.length:0;for(let m=0;m<u;m++){let h=d[m],p=ur(h.color,nn),g=(h.dist<300?9:7)*n;t.globalAlpha=.9,ie(1.8*n),Pe(p),t.beginPath(),t.moveTo(h.x,h.y-g),t.lineTo(h.x+g,h.y),t.lineTo(h.x,h.y+g),t.lineTo(h.x-g,h.y),t.closePath(),t.stroke(),h.dist<900&&Ge(vo(p),h.label,h.x,h.y-g-8*n,.5,Zt(1.4-h.dist/900,.35,1))}}function ea(e,d){let u=e.markers,m=u?u.length:0;for(let h=0;h<m;h++){let p=u[h],g=ur(p.color,qo),x=(p.dist<200?11:8)*n,U=p.onScreen?.95:.6+.3*Math.sin(d*5);t.globalAlpha=U,ie(1.8*n),Pe(g),t.beginPath();for(let B=0;B<6;B++){let oe=B*Math.PI/3;t[B?"lineTo":"moveTo"](p.x+Math.cos(oe)*x,p.y+Math.sin(oe)*x)}t.closePath(),t.stroke(),p.progress>0&&(ie(3.2*n),Pe(p.salvaging?"#ffffff":g),t.beginPath(),t.arc(p.x,p.y,x+5*n,-Math.PI/2,-Math.PI/2+Jt*Zt(p.progress,0,1)),t.stroke()),(p.dist<650||p.story||p.salvaging)&&(Ge(vo(g),p.label,p.x,p.y-x-9*n,.5,U),p.salvaging?Ge(D.locked,"SALVAGING "+uo(p.progress*100)+"%",p.x,p.y+x+13*n,.5,1):Ge(D.label,cr(p.dist),p.x,p.y+x+10*n,.5,U*.9))}}function Oo(e){let d=e.boss;if(!d)return;let u=Math.min(420*n,l*.5),m=7*n,h=l/2-u/2,p=r.obY+r.obH+26*n;Ge(vo(nn),d.name,l/2,p-9*n,.5,1),t.globalAlpha=.8,P("rgba(10,6,4,0.75)"),t.fillRect(h-2*n,p-2*n,u+4*n,m+4*n),t.globalAlpha=1,P("#ff5a3c"),t.fillRect(h,p,u*Zt(d.frac,0,1),m)}function hi(e,d){Io(e,d),e.markers&&ea(e,d);let u=e.shipMarker;if(u){let xe=u.onScreen?.9:.55+.3*Math.sin(d*4);t.globalAlpha=xe,ie(2*n),Pe(an),t.beginPath(),t.moveTo(u.x,u.y-9*n),t.lineTo(u.x+8*n,u.y+6*n),t.lineTo(u.x-8*n,u.y+6*n),t.closePath(),t.stroke(),Ge(vo(an),"YOUR SHIP",u.x,u.y-18*n,.5,xe),Ge(D.label,cr(u.dist),u.x,u.y+16*n,.5,xe)}let m=l/2,h=a/2,p=!!e.focusLabel;t.globalAlpha=.9,ie(1.6*n),Pe(p?nn:"rgba(220,245,255,0.8)"),t.beginPath(),t.arc(m,h,p?7*n:3*n,0,Jt),t.stroke(),p&&Ge(vo(nn),e.focusLabel,m,h+22*n,.5,1),No(e,d);let g=170*n,x=l/2-g/2,U=a-34*n;t.globalAlpha=.75,P("rgba(4,10,22,0.7)"),t.fillRect(x-8*n,U-16*n,g+16*n,42*n);let B=Zt((e.suit||0)/100,0,1),oe=Zt(e.o2||0,0,1);if(t.globalAlpha=1,Ge(D.label,"SUIT",x,U-8*n,0,1),Ge(D.label,"OXYGEN",x,U+9*n,0,1),P("rgba(255,255,255,0.12)"),t.fillRect(x+52*n,U-11*n,g-52*n,6*n),t.fillRect(x+52*n,U+6*n,g-52*n,6*n),P(B<.3?Yo:qo),t.fillRect(x+52*n,U-11*n,(g-52*n)*B,6*n),P(oe<.25?Math.sin(d*8)>0?Yo:La:an),t.fillRect(x+52*n,U+6*n,(g-52*n)*oe,6*n),oe<.25&&Ge(D.h2red,"LOW OXYGEN",l/2,a*.3,.5,.6+.4*Math.sin(d*6)),Mn("jump","jump",r.sit.x,r.sit.y,r.sr,fe.jump>0),e.useLabel){let xe=170*n,Ie=46*n,We=r.fx+r.fr-xe,vt=r.fy-Ie/2;Yn(nn,We+xe/2,vt+Ie/2,xe*1.2,.35+.2*Math.sin(d*5)),un("use",We,vt,xe,Ie,e.useLabel,1,1,!0)}xn("mute",r.muteX,e.muted?"muted":"mute"),xn("pause",r.pauseX,"pause"),w&&(xn("map",r.mapX,"map"),xn("hangar",r.hangarX,"hangar")),gn(e,d),Do(e,d),ii(e)}function Fa(e,d){Io(e,d),Oa(e),e.markers&&ea(e,d),Zo(e),xi(e,d),Ua(e),Qo(e),No(e,d),yo(e,d),_o(e),po(e,d),jo(e,d),Da(e,d),Wn(e),xn("cam",r.camX,"cam"),xn("mute",r.muteX,e.muted?"muted":"mute"),xn("pause",r.pauseX,"pause"),w&&(xn("map",r.mapX,"map"),xn("hangar",r.hangarX,"hangar")),gn(e,d),Uo(e),Oo(e),Do(e,d),ii(e)}function zr(e){let d=e.t||0,u=e.mode||"menu";if(u!==j){let m=j;j=u,ve=d,xc[u]&&(m===""||m==="menu"||m==="over")&&(Je=d),u==="upgrade"&&(X.focus=-1)}X.mode=j,X.screenAge=d-ve}function Wr(e){let d=performance.now();E++,zr(e),Ke=0,t.setTransform(_,0,0,_,0,0),t.clearRect(0,0,l,a),Ee();let u=e.t||0,m=j;m==="menu"?Vi(e):m==="paused"?(Fa(e,u),Ke=0,Di(e)):m==="over"?Ui(e):m==="upgrade"?oi(e):m==="foot"?hi(e,u):Fa(e,u),e.transition&&ki(e);let h=tn(e);xc[m]&&$o(e,h+8*n),t.globalAlpha=1;let p=performance.now()-d;X.drawMs=X.drawMs?X.drawMs*.95+p*.05:p}return X}var Wp={fire:1,boost:1,brake:1},Xp={missile:1,jump:1,cam:1,pause:1},qp={space:1,surface:1,transition:1,foot:1},Lc=["upgrade0","upgrade1","upgrade2"],Yp={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},Kp={invertY:!1,tilt:!1,autoFire:!1},jp=600,Zp=.08,Qp=.35,$p=.15,Jp=.35,eh=.06,th=.3,nh=7,ih=12,oh=Math.PI/180,hr=(i,t,o)=>i<t?t:i>o?o:i;function Os(i,t,o){if(i<=t)return 0;let c=Math.min(1,(i-t)/(1-t));return(1-o)*c+o*c*c*c}var Ic=()=>(typeof performance<"u"?performance.now():Date.now())||1;function C1(i,t,o){let c={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},s=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,l=typeof document<"u"?document:null,a=typeof navigator<"u"?navigator:null,_=[];for(let W=0;W<12;W++)_.push({pid:-1,id:"",kind:0,sx:0,sy:0});let n={fire:0,boost:0,brake:0},E={missile:0,jump:0,cam:0,pause:0},M=[],w={ox:0,oy:0,x:0,y:0,radius:60},r=-1,L=-1,fe=0,X=0,pe=0,Q=0,D=Object.create(null),Re={fire:!1,boost:!1,brake:!1},we=0,ke=0,lt=!1,at=0,Ut=0,Ye=0,Wt=new Uint8Array(20),Lt={fire:!1,boost:!1,brake:!1},Xt=!1,Ge=!1,ue=0,ot=0,pt=0,kt=4.9,V=!1,ne=!1,Ee=0,P=0,Pe=()=>i.settings||Kp,ie=()=>t&&t.mode||"",ht=()=>t&&t.W||(f?f.innerWidth:800),je=()=>t&&t.H||(f?f.innerHeight:400),Ke=W=>!(t&&t.screenAge<W);function Ve(W,Se){if(s&&s[W]!==void 0){let ft=s[W]+Se;s[W]=ft>0?ft:0}}function Ce(W){E[W]=Ic()}function Qt(W,Se){let ft=E[W];return ft?(E[W]=0,Se-ft<jp):!1}function Ze(W){for(let Se=0;Se<M.length;Se++)if(M[Se]===W)return;M.length<16&&M.push(W)}function It(W){t&&(t.focus=W)}function rt(W){let Se=t&&t.focus>=0?t.focus:-1;It(Se<0?W>0?0:2:hr(Se+W,0,2))}function Mt(){let W=t&&t.focus>=0?t.focus:-1;W<0?It(1):Ze(Lc[W])}function bt(){let W=ie();W==="menu"?Ze("campaign"):W==="over"?Ke(.7)&&Ze("retry"):W==="paused"?Ze("resume"):W==="upgrade"&&Ke(.55)&&Mt()}function q(){if(o&&o.getBoundingClientRect){let W=o.getBoundingClientRect();Ee=W.left||0,P=W.top||0}}function he(W){try{o.setPointerCapture&&o.setPointerCapture(W.pointerId)}catch{}}function He(W){if(W.cancelable&&W.preventDefault(),W.pointerType==="mouse"&&W.button!==0)return;q(),rn();let Se=W.clientX-Ee,ft=W.clientY-P,Et=t&&t.hit?t.hit(Se,ft):null;if(Et){let dt=null;for(let Ft=0;Ft<_.length;Ft++)if(_[Ft].pid===-1){dt=_[Ft];break}if(!dt)return;dt.pid=W.pointerId,dt.id=Et,dt.sx=Se,dt.sy=ft,Wp[Et]?(dt.kind=1,n[Et]++):Xp[Et]?(dt.kind=2,Ce(Et)):dt.kind=3,Ve(Et,1),he(W);return}r<0&&qp[ie()]&&Se<ht()*.45?(r=W.pointerId,w.radius=Math.min(70,je()*.16),w.ox=w.x=Se,w.oy=w.y=ft,he(W)):L<0&&ie()==="foot"&&Se>=ht()*.45&&(L=W.pointerId,fe=Se,X=ft,he(W))}function le(W){if(W.pointerId===L){let N=W.clientX-Ee,$=W.clientY-P;pe+=N-fe,Q+=$-X,fe=N,X=$;return}if(W.pointerId!==r)return;let Se=W.clientX-Ee,ft=W.clientY-P;w.x=Se,w.y=ft;let Et=Se-w.ox,dt=ft-w.oy,Ft=Math.sqrt(Et*Et+dt*dt),fn=w.radius*1.15;if(Ft>fn){let N=(Ft-fn)/Ft;w.ox+=Et*N,w.oy+=dt*N}}function Xe(W,Se){let ft=W.pointerId;if(ft===r){r=-1;return}if(ft===L){L=-1;return}for(let Et=0;Et<_.length;Et++){let dt=_[Et];if(dt.pid===ft){if(Ve(dt.id,-1),dt.kind===1)n[dt.id]=Math.max(0,n[dt.id]-1);else if(dt.kind===3&&Se){let Ft=W.clientX-Ee,fn=W.clientY-P,N=Ft-dt.sx,$=fn-dt.sy;(t&&t.hit&&t.hit(Ft,fn)===dt.id||N*N+$*$<400)&&Ze(dt.id)}dt.pid=-1,dt.id="",dt.kind=0}}}let ze=W=>Xe(W,!0),S=W=>Xe(W,!1);function T(W,Se){Re[W]!==Se&&(Re[W]=Se,Ve(W,Se?1:-1))}function C(){T("fire",!!D.Space),T("boost",!!(D.ShiftLeft||D.ShiftRight)),T("brake",!!D.KeyX)}function I(W){if(W.ctrlKey||W.metaKey||W.altKey)return;let Se=W.code;Yp[Se]&&W.cancelable&&W.preventDefault();let ft=!D[Se]&&!W.repeat;if(D[Se]=!0,ft){let Et=ie();switch(Se){case"KeyE":Ce("missile"),Ve("missile",1);break;case"KeyQ":Ce("jump"),Ve("jump",1);break;case"KeyC":Ce("cam"),Ve("cam",1);break;case"KeyP":case"Escape":Ce("pause");break;case"Enter":case"NumpadEnter":bt();break;case"KeyM":Ze("mute");break;case"KeyF":Ze("use");break;case"KeyG":Ze("map");break;case"KeyH":Ze("hangar");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":Et==="upgrade"&&Ke(.55)&&Ze(Lc[Se.charCodeAt(Se.length-1)-49]);break;case"ArrowLeft":case"KeyA":Et==="upgrade"&&rt(-1);break;case"ArrowRight":case"KeyD":Et==="upgrade"&&rt(1);break}}C()}function F(W){let Se=W.code;D[Se]&&(D[Se]=!1,Se==="KeyE"?Ve("missile",-1):Se==="KeyQ"?Ve("jump",-1):Se==="KeyC"&&Ve("cam",-1),C())}function z(W,Se,ft){if(Se===0){let Ft=ih*ft;return Math.abs(W)<=Ft?0:W-(W>0?Ft:-Ft)}W*Se<0&&(W=0);let Et=nh*ft,dt=Se-W;return Math.abs(dt)<=Et?Se:W+(dt>0?Et:-Et)}function Le(){if(!a||!a.getGamepads)return!1;let W=a.getGamepads();if(W){for(let Se=0;Se<W.length;Se++)if(W[Se]&&W[Se].connected!==!1)return!0}return!1}let Ne=(W,Se)=>{let ft=W[Se];return!!ft&&(ft.pressed||ft.value>.5)};function Nt(W,Se){Lt[W]!==Se&&(Lt[W]=Se,Ve(W,Se?1:-1))}let Me=["jump","missile","","cam","","missile","","","","pause"];function De(W){let Se=ie();if(Se==="menu"||Se==="over"||Se==="paused"||Se==="upgrade"){W===0||W===9?Se==="paused"&&W===9?Ce("pause"):bt():Se==="upgrade"&&(W===14||W===15)&&rt(W===14?-1:1);return}if(W===8){Ze("use");return}let ft=Me[W];ft&&(Ce(ft),Ve(ft,1))}function Tt(W){let Se=W<Me.length?Me[W]:"";Se&&s&&s[Se]>0&&Ve(Se,-1)}function Vt(){if(at=0,Ut=0,!lt||!a||!a.getGamepads)return;let W=a.getGamepads(),Se=null;if(W){for(let $=0;$<W.length;$++)if(W[$]&&W[$].connected!==!1){Se=W[$];break}}if(!Se){Nt("fire",!1),Nt("boost",!1),Nt("brake",!1);return}let ft=Se.buttons||[],Et=Se.axes||[],dt=Et.length>0?Et[0]:0,Ft=Et.length>1?Et[1]:0;Ne(ft,14)?dt=-1:Ne(ft,15)&&(dt=1),Ne(ft,12)?Ft=-1:Ne(ft,13)&&(Ft=1);let fn=Math.sqrt(dt*dt+Ft*Ft);if(fn>0){let $=Os(Math.min(1,fn),$p,Jp)/fn;at=dt*$,Ut=-Ft*$}let N=Math.min(ft.length,Wt.length);for(let $=0;$<N;$++){let ae=Ne(ft,$)?1:0,ee=Wt[$];Wt[$]=ae,ae&&!ee?De($):!ae&&ee&&Tt($)}ie()==="upgrade"&&Math.abs(dt)>.6&&Math.abs(Ye)<=.6&&rt(dt>0?1:-1),Ye=dt,Nt("fire",Ne(ft,7)),Nt("boost",Ne(ft,4)),Nt("brake",Ne(ft,2)||Ne(ft,6))}function v(W){let Se=W.accelerationIncludingGravity;if(!Se||Se.x==null)return;let ft=typeof screen<"u"?screen.orientation:null,Et=(ft&&ft.angle||f&&f.orientation||0)*oh,dt=Math.cos(Et),Ft=Math.sin(Et),fn=Se.x*dt-Se.y*Ft,N=Se.z||0;Ge?(ue+=(fn-ue)*.35,ot+=(N-ot)*.35):(ue=fn,ot=N,Ge=!0),V&&(V=!1,pt=hr(ue,-3,3),kt=ot)}function Kt(W){W===Xt||!f||(Xt=W,W?f.addEventListener("devicemotion",v):(f.removeEventListener("devicemotion",v),Ge=!1))}function rn(){if(ne||!Pe().tilt)return;let W=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;W&&typeof W.requestPermission=="function"&&(ne=!0,W.requestPermission().catch(()=>{}))}function Ot(){Ge?(pt=hr(ue,-3,3),kt=ot):V=!0}function ti(){for(let W=0;W<_.length;W++){let Se=_[W];Se.pid=-1,Se.id="",Se.kind=0}n.fire=n.boost=n.brake=0,r=-1,L=-1,pe=Q=0;for(let W in D)D[W]=!1;if(Re.fire=Re.boost=Re.brake=!1,Lt.fire=Lt.boost=Lt.brake=!1,we=ke=0,s)for(let W in s)s[W]=0}function $n(){ti(),E.missile=E.jump=E.cam=E.pause=0,M.length=0,c.taps.length=0,c.steerX=c.steerY=0,c.fire=c.boost=c.brake=c.missile=c.jump=c.cam=c.pause=!1}function Ei(){let W=Ic(),Se=Pe();Kt(!!Se.tilt),Vt();let ft=0,Et=0,dt=i.time&&i.time.dt>0?Math.min(i.time.dt,.1):1/60,Ft=ie()==="foot",fn=(D.KeyD||!Ft&&D.ArrowRight?1:0)-(D.KeyA||!Ft&&D.ArrowLeft?1:0),N=(D.KeyW||!Ft&&D.ArrowUp?1:0)-(D.KeyS||!Ft&&D.ArrowDown?1:0);if(c.lookX=pe+(Ft?((D.ArrowRight?1:0)-(D.ArrowLeft?1:0))*260*dt:0),c.lookY=Q+(Ft?((D.ArrowDown?1:0)-(D.ArrowUp?1:0))*200*dt:0),pe=0,Q=0,we=z(we,fn,dt),ke=z(ke,N,dt),r>=0){let ae=w.radius>0?w.radius:60,ee=(w.x-w.ox)/ae,Ae=-(w.y-w.oy)/ae,Fe=Math.sqrt(ee*ee+Ae*Ae);if(Fe>1e-6){let H=Os(Math.min(1,Fe),Zp,Qp)/Fe;ft=ee*H,Et=Ae*H}}else if(we!==0||ke!==0)ft=we,Et=ke;else if(at!==0||Ut!==0)ft=at,Et=Ut;else if(Se.tilt&&Ge){let ae=-(ue-pt)/4.1202,ee=-(ot-kt)/(9.81*.35),Ae=Math.sqrt(ae*ae+ee*ee);if(Ae>1e-6){let Fe=Os(Math.min(1,Ae),eh,th)/Ae;ft=ae*Fe,Et=ee*Fe}}Se.invertY&&(Et=-Et),c.steerX=hr(ft,-1,1),c.steerY=hr(Et,-1,1),c.fire=n.fire>0||Re.fire||Lt.fire,c.boost=n.boost>0||Re.boost||Lt.boost,c.brake=n.brake>0||Re.brake||Lt.brake,c.missile=Qt("missile",W),c.jump=Qt("jump",W),c.cam=Qt("cam",W),c.pause=Qt("pause",W);let $=c.taps;$.length=0;for(let ae=0;ae<M.length;ae++)$.push(M[ae]);return M.length=0,c}let Fn=()=>ti(),qn=()=>{l&&l.hidden&&ti()},In=()=>{lt=!0},An=()=>{lt=Le()},Tn=W=>{W.cancelable&&W.preventDefault()};o&&(o.style&&(o.style.touchAction="none"),o.addEventListener("pointerdown",He,{passive:!1}),o.addEventListener("pointermove",le),o.addEventListener("pointerup",ze),o.addEventListener("pointercancel",S),o.addEventListener("contextmenu",Tn)),f&&(f.addEventListener("keydown",I),f.addEventListener("keyup",F),f.addEventListener("blur",Fn),f.addEventListener("resize",q),f.addEventListener("gamepadconnected",In),f.addEventListener("gamepaddisconnected",An)),l&&l.addEventListener("visibilitychange",qn),lt=Le(),q();function ni(){Kt(!1),o&&(o.removeEventListener("pointerdown",He),o.removeEventListener("pointermove",le),o.removeEventListener("pointerup",ze),o.removeEventListener("pointercancel",S),o.removeEventListener("contextmenu",Tn)),f&&(f.removeEventListener("keydown",I),f.removeEventListener("keyup",F),f.removeEventListener("blur",Fn),f.removeEventListener("resize",q),f.removeEventListener("gamepadconnected",In),f.removeEventListener("gamepaddisconnected",An)),l&&l.removeEventListener("visibilitychange",qn)}return{read:Ei,calibrateTilt:Ot,reset:$n,dispose:ni,get joystick(){return r>=0?w:null}}}function I1(i,t){let o=i.camera,c=new se,s=new se,f=new se,l=new se,a=new se,_=new se(0,1,0),n=new Dn,E=!0,M=66,w=0,r=!1,L=1;function fe(pe){pe!==r&&(r=pe,t&&(pe?o.add(t.group):o.remove(t.group)),i.player&&i.player.setVisible&&i.player.setVisible(!pe))}function X(pe,Q){M=E?Q:Hi(M,Q,4,pe),Math.abs(o.fov-M)>.05&&(o.fov=M,o.updateProjectionMatrix())}return{snap(){E=!0},setAspect(pe){L=pe},get cockpit(){return r},update(pe,Q){let D=i.player;if(!D)return;D.forward(l),D.up(a);let Re=i.astronaut&&i.astronaut.active,we=!Re&&(i.settings.cameraMode==="cockpit"||!!i.forceCockpit)&&Q!=="menu"&&Q!=="over"&&D.alive!==!1;if(fe(we),Re){i.player.setVisible&&i.player.setVisible(!0),i.astronaut.placeCamera(o),X(pe,72),E=!1;return}if(Q==="menu")w+=pe*.1,o.position.set(D.position.x+Math.cos(w)*15,D.position.y+4+Math.sin(w*.7)*2,D.position.z+Math.sin(w)*15),o.up.set(0,1,0),o.lookAt(D.position.x-l.x*6,D.position.y+1,D.position.z-l.z*6);else if(r)c.set(0,.62,-.9).applyQuaternion(D.quaternion),o.position.copy(D.position).add(c),o.quaternion.copy(D.quaternion),D.object&&D.object.userData&&D.object.userData.bank&&o.rotateZ(D.object.userData.bank*.6);else{let at=D.mode==="hover",Ut=(at?14:12.5)+(D.boosting?4:0)+zt((D.speed||0)/150,0,1)*2;if(s.set(0,at?4.4:3.4,Ut).applyQuaternion(D.quaternion),at&&(s.y=Math.max(s.y,3.6)),E?c.copy(s):c.lerp(s,1-Math.exp(-pe*(at?6:7))),o.position.copy(D.position).add(c),at&&i.world&&i.world.heightAt){let Ye=i.world.heightAt(o.position.x,o.position.z)+2.5;o.position.y<Ye&&(o.position.y=Ye)}at?_.set(0,1,0):(_.lerp(a,E?1:1-Math.exp(-pe*3)),_.lengthSq()<1e-6&&_.set(0,1,0),_.normalize()),f.copy(D.position).addScaledVector(l,24).addScaledVector(a,1.8),o.up.copy(_),o.lookAt(f)}let ke=(r?74:66)+(D.boosting?9:0)+zt(((D.speed||70)-70)/80,-.5,1)*4;L<1&&(ke=Math.min(100,ke/Math.max(.55,L)*.75)),M=E?ke:Hi(M,ke,4,pe),Math.abs(o.fov-M)>.05&&(o.fov=M,o.updateProjectionMatrix());let lt=i.fx;lt&&lt.shakeOffset&&(o.position.add(lt.shakeOffset),lt.shakeRoll&&o.rotateZ(lt.shakeRoll)),E=!1}}}export{Rn as a,Yi as b,b_ as c,xl as d,Ea as e,R_ as f,zt as g,Hi as h,cs as i,El as j,fs as k,A_ as l,br as m,C_ as n,_i as o,D_ as p,B_ as q,Pl as r,Il as s,ko as t,K_ as u,Z_ as v,Q_ as w,co as x,i1 as y,ic as z,ac as A,rc as B,sc as C,l1 as D,c1 as E,E1 as F,R1 as G,y1 as H,C1 as I,I1 as J};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
