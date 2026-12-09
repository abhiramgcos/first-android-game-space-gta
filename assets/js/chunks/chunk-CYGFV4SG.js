import{a as gl}from"./chunk-BIYHXGW4.js";import{a as no,b as hl,c as Qa,d as $a,k as Tr,l as br,p as ml}from"./chunk-AVPX4OXU.js";import{Ad as zi,Ao as Mr,Ba as ua,Bo as dl,Cd as al,Dd as $i,Dm as Uo,Do as Sr,El as ja,Fd as Je,Go as ga,Hc as ol,He as Xi,Ho as co,Ii as vn,Je as vr,Ke as Pn,Le as qi,Md as bi,Mr as va,Nk as ss,Ok as ea,Qa as da,Sk as vo,Tk as fl,Uk as Ka,Vd as Ji,Wo as _a,Xd as _o,Xl as Za,Xn as ul,Xo as pl,Y as el,Z as tl,_ as nl,aa as es,ac as pa,af as ma,ba as ts,be as Ga,bi as Rn,bl as Ai,ca as ns,cf as ka,cg as sl,ck as Er,cp as to,da as is,df as Pi,ea as os,ee as Wi,ef as Va,fa as as,fe as Cn,ff as za,fi as Xa,fl as yi,ga as rs,ie as ha,j as $s,jd as lo,jf as eo,jg as ll,ji as gn,kd as Un,ke as Do,ko as ls,l as Js,la as il,ld as re,le as rl,lf as Gn,lk as xr,md as tn,mk as gi,n as $r,ni as cl,o as Ti,oa as ca,ok as qa,q as Jr,qf as Ri,r as Bn,tf as Wa,wa as fa,wk as Ya,xp as ta,yk as Jo,za as Ba,zd as Fi}from"./chunk-URPBWP3O.js";var zc=`#ifdef USE_ALPHAHASH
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
}`,Qt={alphahash_fragment:zc,alphahash_pars_fragment:Wc,alphamap_fragment:Xc,alphamap_pars_fragment:qc,alphatest_fragment:Yc,alphatest_pars_fragment:Kc,aomap_fragment:jc,aomap_pars_fragment:Zc,batching_pars_vertex:Qc,batching_vertex:$c,begin_vertex:Jc,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:ff,color_pars_vertex:uf,color_vertex:df,common:pf,defaultnormal_vertex:hf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:_f,emissivemap_pars_fragment:vf,colorspace_fragment:Ef,colorspace_pars_fragment:xf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Tf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Uf,envmap_vertex:Rf,fog_vertex:Af,fog_pars_vertex:yf,fog_fragment:wf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Lf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Nf,lights_pars_begin:Df,lights_toon_fragment:Of,lights_toon_pars_fragment:Ff,lights_phong_fragment:Hf,lights_phong_pars_fragment:Bf,lights_physical_fragment:Gf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:zf,lights_fragment_end:Wf,lightprobes_pars_fragment:Xf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:jf,map_fragment:Zf,map_pars_fragment:Qf,map_particle_fragment:$f,map_particle_pars_fragment:Jf,metalnessmap_fragment:eu,metalnessmap_pars_fragment:tu,morphinstance_vertex:nu,morphcolor_vertex:iu,morphnormal_vertex:ou,morphtarget_pars_vertex:au,morphtarget_vertex:ru,normal_fragment_begin:su,normal_fragment_maps:lu,normal_pars_fragment:cu,normal_pars_vertex:fu,normal_vertex:uu,normalmap_pars_fragment:du,clearcoat_normal_fragment_begin:pu,clearcoat_normal_fragment_maps:hu,clearcoat_pars_fragment:mu,iridescence_pars_fragment:gu,opaque_fragment:_u,packing:vu,premultiplied_alpha_fragment:Eu,project_vertex:xu,dithering_fragment:Mu,dithering_pars_fragment:Su,roughnessmap_fragment:Tu,roughnessmap_pars_fragment:bu,shadowmap_pars_fragment:Ru,shadowmap_pars_vertex:Au,shadowmap_vertex:yu,shadowmask_pars_fragment:wu,skinbase_vertex:Cu,skinning_pars_vertex:Pu,skinning_vertex:Lu,skinnormal_vertex:Iu,specularmap_fragment:Nu,specularmap_pars_fragment:Du,tonemapping_fragment:Uu,tonemapping_pars_fragment:Ou,transmission_fragment:Fu,transmission_pars_fragment:Hu,uv_pars_fragment:Bu,uv_pars_vertex:Gu,uv_vertex:ku,worldpos_vertex:Vu,background_vert:zu,background_frag:Wu,backgroundCube_vert:Xu,backgroundCube_frag:qu,cube_vert:Yu,cube_frag:Ku,depth_vert:ju,depth_frag:Zu,distance_vert:Qu,distance_frag:$u,equirect_vert:Ju,equirect_frag:ed,linedashed_vert:td,linedashed_frag:nd,meshbasic_vert:id,meshbasic_frag:od,meshlambert_vert:ad,meshlambert_frag:rd,meshmatcap_vert:sd,meshmatcap_frag:ld,meshnormal_vert:cd,meshnormal_frag:fd,meshphong_vert:ud,meshphong_frag:dd,meshphysical_vert:pd,meshphysical_frag:hd,meshtoon_vert:md,meshtoon_frag:gd,points_vert:_d,points_frag:vd,shadow_vert:Ed,shadow_frag:xd,sprite_vert:Md,sprite_frag:Sd},Qe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new lo(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new lo(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},_l={basic:{uniforms:Ri([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ri([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ri([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ri([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ri([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ri([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ri([Qe.points,Qe.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ri([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ri([Qe.common,Qe.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ri([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ri([Qe.sprite,Qe.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Ri([Qe.common,Qe.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Ri([Qe.lights,Qe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};_l.physical={uniforms:Ri([_l.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new lo(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new lo},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new lo},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Td=new tn;Td.set(-1,0,0,0,1,0,0,0,1);var r_={[es]:"LINEAR_TONE_MAPPING",[ts]:"REINHARD_TONE_MAPPING",[ns]:"CINEON_TONE_MAPPING",[is]:"ACES_FILMIC_TONE_MAPPING",[as]:"AGX_TONE_MAPPING",[rs]:"NEUTRAL_TONE_MAPPING",[os]:"CUSTOM_TONE_MAPPING"};var s_=new Float32Array(16),l_=new Float32Array(9),c_=new Float32Array(4);var f_={[es]:"Linear",[ts]:"Reinhard",[ns]:"Cineon",[is]:"ACESFilmic",[as]:"AgX",[rs]:"Neutral",[os]:"Custom"};var u_={[$s]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};var d_={[il]:"ENVMAP_MODE_REFRACTION"};var p_={[el]:"ENVMAP_BLENDING_MULTIPLY",[tl]:"ENVMAP_BLENDING_MIX",[nl]:"ENVMAP_BLENDING_ADD"};var bd=new tn;bd.set(-1,0,0,0,1,0,0,0,1);var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function An(i,t=!1){let o=i[0].index!==null,c=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),f={},l={},a=i[0].morphTargetsRelative,_=new _o;_.morphTargetsRelative=a;let n=0;for(let E=0;E<i.length;++E){let M=i[E],w=0,r=0;if(o!==(M.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let L in M.attributes){if(!c.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+L+'" attribute exists among all geometries, or in none of them.'),null;f[L]===void 0&&(f[L]=[]),f[L].push(M.attributes[L]),w++}if(w!==c.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(a!==M.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let L in M.morphAttributes){if(!s.has(L))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(M.morphAttributes[L].length!==i[0].morphAttributes[L].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have the same number of morph targets for the "'+L+'" morph attribute.'),null;l[L]===void 0&&(l[L]=[]),l[L].push(M.morphAttributes[L]),r++}if(r!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of morph attributes."),null;if(t){let L;if(o)L=M.index.count;else if(M.attributes.position!==void 0)L=M.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;_.addGroup(n,L,E),n+=L}}if(o){let E=0,M=[];for(let w=0;w<i.length;++w){let r=i[w].index;for(let L=0;L<r.count;++L)M.push(r.getX(L)+E);E+=i[w].attributes.position.count}_.setIndex(M)}for(let E in f){let M=vl(f[E]);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;_.setAttribute(E,M)}for(let E in l){let M=l[E][0].length;if(M!==0){_.morphAttributes=_.morphAttributes||{},_.morphAttributes[E]=[];for(let w=0;w<M;++w){let r=[];for(let fe=0;fe<l[E].length;++fe)r.push(l[E][fe][w]);let L=vl(r);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;_.morphAttributes[E].push(L)}}}return _}function vl(i){let t,o,c,s=-1,f=0;for(let n=0;n<i.length;++n){let E=i[n];if(t===void 0&&(t=E.array.constructor),t!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=E.itemSize),o!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(c===void 0&&(c=E.normalized),c!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=E.gpuType),s!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=E.count*o}let l=new t(f),a=new bi(l,o,c),_=0;for(let n=0;n<i.length;++n){let E=i[n];if(E.isInterleavedBufferAttribute){let M=_/o;for(let w=0,r=E.count;w<r;w++)for(let L=0;L<o;L++){let fe=E.getComponent(w,L);a.setComponent(w+M,L,fe)}}else l.set(E.array,_);_+=E.count*o}return s!==void 0&&(a.gpuType=s),a}function Yi(i){let t=i>>>0;return function(){t=t+1831565813|0;let c=Math.imul(t^t>>>15,1|t);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}var b_=(i,t,o)=>t+Math.floor(i()*(o-t+1));function xl(i,t){let o=0;for(let s=0;s<t.length;s++)o+=t[s][1];let c=i()*o;for(let s=0;s<t.length;s++)if(c-=t[s][1],c<=0)return t[s][0];return t[t.length-1][0]}function Ea(i){let t=2166136261;for(let o=0;o<i.length;o++)t^=i.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function R_(){let i=new Map,t=0,o=[];function c(s,f){if(t>0){o.push(s,f);return}let l=i.get(s);if(!l)return;let a=l.indexOf(f);a>=0&&l.splice(a,1)}return{on(s,f){let l=i.get(s);return l||(l=[],i.set(s,l)),l.push(f),()=>c(s,f)},off:c,emit(s,f){let l=i.get(s);if(!(!l||l.length===0)){t++;try{for(let a=0;a<l.length;a++)l[a](f)}finally{if(t--,t===0&&o.length){for(let a=0;a<o.length;a+=2)c(o[a],o[a+1]);o.length=0}}}},clear(){i.clear()}}}var zt=(i,t,o)=>i<t?t:i>o?o:i;var Hi=(i,t,o,c)=>i+(t-i)*(1-Math.exp(-o*c)),cs=(i,t,o)=>{let c=zt((o-i)/(t-i),0,1);return c*c*(3-2*c)},El=Math.PI*2;function fs(i){return i=(i+Math.PI)%El,i<0&&(i+=El),i-Math.PI}function A_(i,t){let o=i.length-1,c=i[t];return t!==o&&(i[t]=i[o]),i.length=o,c}function Rr(i,t,o,c,s){let f=t.x-i.x,l=t.y-i.y,a=t.z-i.z,_=o.x*o.x+o.y*o.y+o.z*o.z-c*c,n=2*(f*o.x+l*o.y+a*o.z),E=f*f+l*l+a*a,M=-1;if(Math.abs(_)<1e-6)Math.abs(n)>1e-6&&(M=-E/n);else{let w=n*n-4*_*E;if(w>=0){let r=Math.sqrt(w),L=(-n-r)/(2*_),fe=(-n+r)/(2*_);M=Math.min(L,fe),M<0&&(M=Math.max(L,fe))}}return M<0?(s.x=t.x,s.y=t.y,s.z=t.z,-1):(s.x=t.x+o.x*M,s.y=t.y+o.y*M,s.z=t.z+o.z*M,M)}function Oo(i,t,o){let c=t.x-i.x,s=t.y-i.y,f=t.z-i.z,l=o.x-i.x,a=o.y-i.y,_=o.z-i.z,n=c*c+s*s+f*f,E=n>0?(l*c+a*s+_*f)/n:0;E=E<0?0:E>1?1:E;let M=i.x+c*E-o.x,w=i.y+s*E-o.y,r=i.z+f*E-o.z;return M*M+w*w+r*r}function Ml(i){let t=new Map,o=1/i,c=0,s=(f,l,a)=>f*73856093^l*19349663^a*83492791|0;return{insert(f){let l=f.radius,a=f.position,_=Math.floor((a.x-l)*o),n=Math.floor((a.x+l)*o),E=Math.floor((a.y-l)*o),M=Math.floor((a.y+l)*o),w=Math.floor((a.z-l)*o),r=Math.floor((a.z+l)*o);for(let L=_;L<=n;L++)for(let fe=E;fe<=M;fe++)for(let X=w;X<=r;X++){let pe=s(L,fe,X),Q=t.get(pe);Q||(Q=[],t.set(pe,Q)),Q.push(f)}f._hs=0},query(f,l,a){c++,a.length=0;let _=Math.floor((f.x-l)*o),n=Math.floor((f.x+l)*o),E=Math.floor((f.y-l)*o),M=Math.floor((f.y+l)*o),w=Math.floor((f.z-l)*o),r=Math.floor((f.z+l)*o);for(let L=_;L<=n;L++)for(let fe=E;fe<=M;fe++)for(let X=w;X<=r;X++){let pe=t.get(s(L,fe,X));if(pe)for(let Q=0;Q<pe.length;Q++){let U=pe[Q];U._hs!==c&&(U._hs=c,a.push(U))}}return a.length},remove(f){for(let l of t.values()){let a=l.indexOf(f);a>=0&&l.splice(a,1)}},clear(){t.clear()}}}var Sl=.9,Tl=40,Rd=22,Ar=(i,t,o)=>i<t?t:i>o?o:i;function C_(i){let t=ml(),o=null,c=!1,s=null,f=null,l=null,a=null,_=null,n=null,E=new Float64Array(Tl);function M(S,T){let C=o.createGain();return C.gain.value=S,T&&C.connect(T),C}function w(S,T,C,I){let G=o.createBiquadFilter();return G.type=S,G.frequency.value=T,G.Q.value=C||.7,I&&G.connect(I),G}function r(S,T,C,I,G,z,Le){let Ne=o.createOscillator();return Ne.type=S,Ne.frequency.setValueAtTime(T,I),C!==T&&Ne.frequency.exponentialRampToValueAtTime(Math.max(1,C),I+(Le||G)),Ne.connect(z),Ne.start(I),Ne.stop(I+G+.03),Ne}function L(S,T,C,I,G){let z=o.createBufferSource();return z.buffer=S,z.loop=!0,G&&G!==1&&(z.playbackRate.value=G),z.connect(I),z.start(T,Math.random()*(S.duration-.05)),z.stop(T+C+.03),z}function fe(S,T,C,I,G){let z=S.gain;return z.setValueAtTime(1e-4,T),z.exponentialRampToValueAtTime(Math.max(2e-4,I),T+C),z.exponentialRampToValueAtTime(1e-4,T+G),S}function X(S,T,C,I,G){return fe(M(1e-4,G),S,T,C,I)}function pe(S,T,C){let I=X(S,.003,.16,.13,w("lowpass",5200,.8,C));return r("square",1650*T,260*T,S,.13,I,.11),r("sine",900*T,170*T,S,.12,X(S,.003,.13,.12,C),.1),L(_,S,.03,X(S,.001,.07,.03,w("highpass",3200,.7,C))),.14}function Q(S,T,C){let I=w("lowpass",2600*T,4,C);I.frequency.setValueAtTime(2600*T,S),I.frequency.exponentialRampToValueAtTime(500*T,S+.18);let G=X(S,.004,.16,.19,I);return r("sawtooth",620*T,125*T,S,.19,G,.17),r("sawtooth",640*T,131*T,S,.19,G,.17),.2}function U(S,T,C){let I=w("bandpass",300*T,1.2,C);return I.frequency.setValueAtTime(300*T,S),I.frequency.exponentialRampToValueAtTime(2600*T,S+.22),I.frequency.exponentialRampToValueAtTime(800*T,S+.7),L(_,S,.72,X(S,.04,.42,.72,I)),r("sawtooth",95*T,50*T,S,.55,X(S,.01,.12,.55,w("lowpass",320,.8,C))),.75}function Re(S,T,C){return r("square",1900*T,1900*T,S,.035,X(S,.002,.07,.035,w("highpass",800,.7,C))),.04}function Ce(S,T,C){return r("square",880*T,880*T,S,.09,X(S,.003,.1,.09,w("lowpass",3500,.7,C))),r("square",1320*T,1320*T,S+.11,.12,X(S+.11,.003,.1,.12,w("lowpass",3800,.7,C))),.25}function ke(S,T,C){let I=w("lowpass",3200*T,.7,C);return I.frequency.setValueAtTime(3200*T,S),I.frequency.exponentialRampToValueAtTime(260*T,S+.55),L(_,S,.7,X(S,.004,.5,.7,I)),r("sine",140*T,42*T,S,.32,X(S,.004,.5,.32,C),.25),L(_,S,.16,X(S,.002,.12,.16,w("highpass",2e3,.7,C))),.72}function rt(S,T,C){r("sine",85*T,26*T,S,1.25,X(S,.006,.75,1.25,C),.9);let I=w("lowpass",1400*T,.8,C);I.frequency.setValueAtTime(1400*T,S),I.frequency.exponentialRampToValueAtTime(85*T,S+1.7),L(n,S,2.6,X(S,.008,.8,2.6,I)),L(_,S,.28,X(S,.002,.26,.28,w("highpass",1500,.7,C)));let G=w("lowpass",2200*T,.7,C);return G.frequency.setValueAtTime(2200*T,S),G.frequency.exponentialRampToValueAtTime(180*T,S+.9),L(_,S,.9,X(S,.005,.3,.9,G)),2.65}function it(S,T,C){return r("square",240*T,90*T,S,.11,X(S,.002,.16,.11,w("lowpass",2400,.7,C)),.1),L(_,S,.07,X(S,.001,.24,.07,w("bandpass",2500*T,2,C))),r("triangle",1250*T,760*T,S,.13,X(S,.002,.06,.13,C)),.14}function Dt(S,T,C){let I=X(S,.004,.09,.42,C);return r("sine",1046*T,1046*T,S,.42,I),r("sine",1571*T,1571*T,S,.42,I),r("sine",2353*T,2353*T,S,.38,X(S,.004,.06,.38,C)),r("sine",720*T,340*T,S,.3,X(S,.003,.09,.3,C)),L(_,S,.22,X(S,.003,.09,.22,w("bandpass",6200,3,C))),.45}function Ye(S,T,C){let I=[784,1175,1568];for(let G=0;G<3;G++){let z=S+G*.06;r("triangle",I[G]*T,I[G]*T,z,.13,X(z,.004,.14,.13,C))}return .27}function Wt(S,T,C){let I=[523.3,659.3,784,1046.5,1318.5];for(let G=0;G<5;G++){let z=S+G*.07,Le=G===4?.6:.32;r("triangle",I[G]*T,I[G]*T,z,Le,X(z,.005,.12,Le,C)),r("sine",I[G]*2*T,I[G]*2*T,z,Le*.8,X(z,.005,.04,Le*.8,C))}return .95}function Pt(S,T,C){let I=w("lowpass",400,2,C);I.frequency.setValueAtTime(400,S),I.frequency.exponentialRampToValueAtTime(4200,S+.45),r("sawtooth",120*T,980*T,S,.6,X(S,.01,.18,.6,I),.45);let G=w("bandpass",500,1.4,C);return G.frequency.setValueAtTime(500*T,S),G.frequency.exponentialRampToValueAtTime(3200*T,S+.45),L(_,S,.6,X(S,.02,.17,.6,G)),.62}function Xt(S,T,C){return r("sine",220*T,520*T,S,.22,X(S,.005,.17,.22,C),.15),L(_,S,.16,X(S,.004,.2,.16,w("lowpass",1200*T,.7,C))),.24}function Ge(S,T,C,I){let G=I>.6?I:2.4,z=G*.8,Le=w("lowpass",300,6,C);Le.frequency.setValueAtTime(300,S),Le.frequency.exponentialRampToValueAtTime(6e3,S+z);let Ne=M(1e-4,Le);Ne.gain.setValueAtTime(1e-4,S),Ne.gain.exponentialRampToValueAtTime(.16,S+z),Ne.gain.exponentialRampToValueAtTime(1e-4,S+G),r("sawtooth",70*T,1100*T,S,G,Ne,z),r("sawtooth",70.7*T,1112*T,S,G,Ne,z);let It=w("bandpass",400,2,C);It.frequency.setValueAtTime(400*T,S),It.frequency.exponentialRampToValueAtTime(5e3*T,S+z);let xe=M(1e-4,It);xe.gain.setValueAtTime(1e-4,S),xe.gain.exponentialRampToValueAtTime(.24,S+z),xe.gain.exponentialRampToValueAtTime(1e-4,S+G),L(_,S,G,xe);let De=S+z*.98,Tt=w("lowpass",8e3,.7,C);return Tt.frequency.setValueAtTime(8e3,De),Tt.frequency.exponentialRampToValueAtTime(200,De+.9),L(_,De,.95,X(De,.02,.5,.95,Tt)),r("sine",120*T,30*T,De,.85,X(De,.01,.6,.85,C),.8),z+1}function ue(S,T,C,I){let G=I>.4?I:1.9,z=G*.5,Le=M(1,C),Ne=o.createOscillator();Ne.type="sine",Ne.frequency.value=9;let It=M(.28,Le.gain);Ne.connect(It),Ne.start(S),Ne.stop(S+G+.05);let xe=w("lowpass",250*T,1,Le);xe.frequency.setValueAtTime(250*T,S),xe.frequency.exponentialRampToValueAtTime(1600*T,S+z),xe.frequency.exponentialRampToValueAtTime(300*T,S+G);let De=M(1e-4,xe);De.gain.setValueAtTime(1e-4,S),De.gain.exponentialRampToValueAtTime(.6,S+z),De.gain.exponentialRampToValueAtTime(1e-4,S+G),L(n,S,G,De);let Tt=w("bandpass",900*T,.7,Le),Gt=M(1e-4,Tt);Gt.gain.setValueAtTime(1e-4,S),Gt.gain.exponentialRampToValueAtTime(.16,S+z),Gt.gain.exponentialRampToValueAtTime(1e-4,S+G),L(_,S,G,Gt);let v=M(1e-4,C);return v.gain.setValueAtTime(1e-4,S),v.gain.exponentialRampToValueAtTime(.12,S+z),v.gain.exponentialRampToValueAtTime(1e-4,S+G),r("sine",50*T,50*T,S,G,v),G+.05}function nt(S,T,C){let I=w("lowpass",3e3,.7,C);return r("square",880*T,880*T,S,.12,X(S,.005,.11,.12,I)),r("square",660*T,660*T,S+.18,.14,X(S+.18,.005,.11,.14,I)),.35}function ut(S,T,C){return r("triangle",1400*T,700*T,S,.03,X(S,.001,.13,.03,C)),.035}let Bt={laser:{fn:pe,gap:.045,max:6,pri:0},enemyLaser:{fn:Q,gap:.08,max:5,pri:0},missile:{fn:U,gap:.12,max:3,pri:1},lock:{fn:Re,gap:.09,max:2,pri:0},locked:{fn:Ce,gap:.3,max:1,pri:1},explosionS:{fn:ke,gap:.06,max:5,pri:1},explosionL:{fn:rt,gap:.15,max:3,pri:2},hit:{fn:it,gap:.05,max:4,pri:0},shieldHit:{fn:Dt,gap:.08,max:2,pri:1},pickup:{fn:Ye,gap:.06,max:3,pri:1},upgrade:{fn:Wt,gap:.3,max:1,pri:2},jumpPad:{fn:Pt,gap:.3,max:1,pri:2},jump:{fn:Xt,gap:.15,max:2,pri:1},warp:{fn:Ge,gap:1,max:1,pri:2},reentry:{fn:ue,gap:1,max:1,pri:2},alarm:{fn:nt,gap:.6,max:1,pri:2},click:{fn:ut,gap:.03,max:2,pri:2}};for(let S in Bt)Bt[S].last=-1e9,Bt[S].ends=new Float64Array(Bt[S].max);function k(S){let T=0;for(let C=0;C<Tl;C++)E[C]>S&&T++;return T}function ne(S,T){let C=0;for(let I=1;I<S.length;I++)S[I]<S[C]&&(C=I);S[C]=T}function ve(S,T){let C=Bt[S];if(!C||!c||t.muted||o.state!=="running")return!1;let I=o.currentTime;if(I-C.last<C.gap)return!1;let G=0;for(let xe=0;xe<C.ends.length;xe++)C.ends[xe]>I&&G++;if(G>=C.max||k(I)>=Rd+C.pri*4)return!1;let z=1,Le=1,Ne=0,It=0;if(T&&(typeof T.volume=="number"&&(z=Ar(T.volume,0,2)),T.pitch>0&&(Le=Ar(T.pitch,.25,4)),typeof T.pan=="number"&&T.pan===T.pan&&(Ne=Ar(T.pan,-1,1)),T.duration>0&&(It=Math.min(T.duration,8))),z<.01)return!1;C.last=I;try{let xe=M(z,f);if(Ne!==0&&o.createStereoPanner){let Tt=o.createStereoPanner();Tt.pan.value=Ne,Tt.connect(xe),xe=Tt}let De=C.fn(I+.005,Le,xe,It);return ne(C.ends,I+De),ne(E,I+De),!0}catch{return!1}}let P=null,Pe={on:!1,th:0,boost:!1,set:!1},ie={on:!1,th:-1,boost:!1,t:-1};function _t(){let S=o.currentTime,T=M(0,l),C=w("lowpass",300,2.5,T),I=o.createOscillator();I.type="sawtooth",I.frequency.value=45;let G=o.createOscillator();G.type="sawtooth",G.frequency.value=45.6,I.connect(C),G.connect(C);let z=o.createOscillator();z.type="sine",z.frequency.value=22.5,z.connect(M(.7,T));let Le=o.createOscillator();Le.type="sine",Le.frequency.value=6.3;let Ne=M(1.2,null);Le.connect(Ne),Ne.connect(I.frequency),Ne.connect(G.frequency);let It=M(0,T),xe=w("bandpass",900,.9,It),De=o.createBufferSource();De.buffer=_,De.loop=!0,De.connect(xe);let Tt=M(0,T),Gt=w("bandpass",1800,1.5,Tt),v=o.createOscillator();v.type="square",v.frequency.value=180,v.connect(Gt);let Kt=M(0,T),an=w("highpass",400,.7,w("lowpass",3e3,.7,Kt)),Ut=o.createBufferSource();Ut.buffer=_,Ut.loop=!0,Ut.playbackRate.value=.8,Ut.connect(an);for(let ii of[I,G,z,Le,v])ii.start(S);De.start(S,.3),Ut.start(S,1.1),P={out:T,lp:C,o1:I,o2:G,sub:z,hissG:It,hissF:xe,bG:Tt,bo:v,rG:Kt}}function je(S,T,C){let I=Ar(+T||0,0,1),G=!!C;if(Pe.on=!!S,Pe.th=I,Pe.boost=G,Pe.set=!0,!c)return;P||_t();let z=o.currentTime;if(ie.on===Pe.on&&ie.boost===G&&Math.abs(ie.th-I)<.03&&z-ie.t<.5)return;ie.on=Pe.on,ie.boost=G,ie.th=I,ie.t=z;let Le=.12;if(!S){P.out.gain.setTargetAtTime(0,z,.15),P.bG.gain.setTargetAtTime(0,z,.1),P.rG.gain.setTargetAtTime(0,z,.1);return}let Ne=42+50*I+(G?16:0);P.o1.frequency.setTargetAtTime(Ne,z,Le),P.o2.frequency.setTargetAtTime(Ne*1.007+.6,z,Le),P.sub.frequency.setTargetAtTime(Ne*.5,z,Le),P.lp.frequency.setTargetAtTime(220+900*I+(G?1400:0),z,Le),P.out.gain.setTargetAtTime(.085+.05*I+(G?.02:0),z,.2),P.hissG.gain.setTargetAtTime(.012+.035*I+(G?.02:0),z,Le),P.hissF.frequency.setTargetAtTime(700+1600*I,z,Le),P.bo.frequency.setTargetAtTime(Ne*4,z,Le),P.bG.gain.setTargetAtTime(G?.03:0,z,.08),P.rG.gain.setTargetAtTime(G?.05:0,z,.08)}let Ke={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},Ve=null,we=null,Zt=!1;function Ze(S){let T=o.currentTime,C={id:S,out:M(0,a),srcs:[]},I=C.out,G=xe=>(C.srcs.push(xe),xe),z=(xe,De,Tt)=>{let Gt=o.createBufferSource();return Gt.buffer=xe,Gt.loop=!0,De&&(Gt.playbackRate.value=De),Gt.connect(Tt),Gt.start(T,Math.random()*(xe.duration-.1)),G(Gt)},Le=(xe,De,Tt,Gt)=>{let v=o.createOscillator();v.type=Gt||"sine",v.frequency.value=xe;let Kt=M(De,null);return v.connect(Kt),Kt.connect(Tt),v.start(T),G(v)},Ne=(xe,De,Tt)=>{let Gt=o.createOscillator();Gt.type="sine",Gt.frequency.value=xe;let v=M(De,Tt);return Gt.connect(v),Gt.start(T),G(Gt),v},It=.5;switch(S){case"desert":{let xe=M(.5,I);Le(.09,.3,xe.gain);let De=w("bandpass",520,.8,xe);Le(.13,260,De.frequency),z(_,.7,w("lowpass",1400,.7,De)),z(n,1,w("lowpass",250,.7,M(.25,I))),It=.55;break}case"ice":{let xe=w("bandpass",680,10,M(1.3,I));Le(.21,300,xe.frequency);let De=w("bandpass",1150,14,M(1,I));Le(.16,380,De.frequency),z(_,1,xe),z(_,.9,De),z(_,.6,w("lowpass",380,.7,M(.3,I))),It=.5;break}case"lava":{let xe=M(.9,I);Le(.33,.35,xe.gain),z(n,1,w("lowpass",120,.9,xe)),Ne(38,.06,I);let De=M(.03,I);Le(6.5,.03,De.gain,"square"),z(_,1,w("bandpass",1800,1.5,De)),It=.6;break}case"jungle":{let xe=M(.6,I);Le(.27,.4,xe.gain);let De=M(.12,xe);Le(24,.12,De.gain,"square"),z(_,1,w("bandpass",4700,7,De));let Tt=M(.5,I);Le(.19,.35,Tt.gain);let Gt=M(.1,Tt);Le(31,.1,Gt.gain,"square"),z(_,.95,w("bandpass",3300,9,Gt)),Ne(110,.03,I),Ne(164.8,.02,I),z(n,1,w("lowpass",500,.7,M(.25,I))),It=.5;break}case"ocean":{let xe=M(.55,I);Le(.11,.45,xe.gain);let De=w("lowpass",650,.7,xe);Le(.11,250,De.frequency),z(_,1,De);let Tt=M(.06,I);Le(.11,.05,Tt.gain),z(_,1.1,w("highpass",2500,.7,Tt)),z(n,1,w("lowpass",200,.7,M(.4,I))),It=.6;break}case"crystal":{let xe=[1318.5,1760,2637,3520];for(let Tt=0;Tt<4;Tt++){let Gt=Ne(xe[Tt],.012,I);Le(.3+Tt*.19,.012,Gt.gain)}let De=M(.05,I);Le(.23,.04,De.gain),z(_,1,w("bandpass",6500,3,De)),Ne(220,.02,I),It=.55;break}default:{let xe=M(.5,I);Le(.07,.2,xe.gain),z(n,1,w("lowpass",180,.7,xe));let De=Ne(55,.05,I);Le(.05,.02,De.gain),Ne(82.5,.025,I),It=.45}}return I.gain.setValueAtTime(0,T),I.gain.linearRampToValueAtTime(It,T+1.5),C}function Lt(S){let T=o.currentTime,C=S.out.gain;C.cancelAndHoldAtTime?C.cancelAndHoldAtTime(T):C.cancelScheduledValues(T),C.setTargetAtTime(0,T,.35);for(let G=0;G<S.srcs.length;G++)try{S.srcs[G].stop(T+2)}catch{}let I=S.out;S.srcs.length&&(S.srcs[0].onended=()=>{try{I.disconnect()}catch{}})}function ot(S){let T=S&&Ke[S]?S:S?"desert":"space";we=T,Zt=!0,c&&(Ve&&Ve.id===T||(Ve&&Lt(Ve),Ve=Ze(T)))}function Mt(S,T){let C=Math.max(1,Math.floor(o.sampleRate*S)),I=o.createBuffer(1,C,o.sampleRate),G=I.getChannelData(0);if(T==="brown"){let Le=0,Ne=0;for(let xe=0;xe<C;xe++){Le=(Le+.02*(Math.random()*2-1))/1.02,G[xe]=Le;let De=Le<0?-Le:Le;De>Ne&&(Ne=De)}let It=Ne>0?.9/Ne:1;for(let xe=0;xe<C;xe++)G[xe]*=It}else for(let Le=0;Le<C;Le++)G[Le]=Math.random()*2-1;let z=Math.min(C>>3,Math.floor(o.sampleRate*.02));for(let Le=0;Le<z;Le++){let Ne=Le/z;G[C-z+Le]=G[C-z+Le]*(1-Ne)+G[Le]*Ne}return I}function Rt(){s=M(t.muted?0:Sl,o.destination);let S=s;if(o.createDynamicsCompressor){let T=o.createDynamicsCompressor();T.threshold.value=-2,T.knee.value=0,T.ratio.value=20,T.attack.value=.002,T.release.value=.12,T.connect(s);let C=o.createDynamicsCompressor();C.threshold.value=-16,C.knee.value=10,C.ratio.value=3.5,C.attack.value=.004,C.release.value=.25,C.connect(T),S=C}f=M(.8,S),l=M(1,S),a=M(.5,S),_=Mt(2,"white"),n=Mt(3,"brown"),c=!0}let q=!1;function he(){if(q||typeof window>"u"||!window.addEventListener)return;q=!0;let S=()=>{o&&o.state==="suspended"&&!He&&o.resume(),(!o||o.state==="running")&&(q=!1,window.removeEventListener("pointerdown",S,!0),window.removeEventListener("touchend",S,!0),window.removeEventListener("keydown",S,!0))};window.addEventListener("pointerdown",S,!0),window.addEventListener("touchend",S,!0),window.addEventListener("keydown",S,!0)}let He=!1;function le(){if(He=!1,t.init(),!c){if(o=t.ctx,!o)return;try{Rt()}catch{c=!1,o=null;return}}o.state!=="running"&&he(),Zt&&ot(we==="space"?null:we),Pe.set&&(ie.t=-1,je(Pe.on,Pe.th,Pe.boost))}function Xe(){let S=t.toggleMute();return s&&s.gain.setTargetAtTime(S?0:Sl,o.currentTime,.02),S}function ze(){He=!0,t.suspend()}return{init:le,play:ve,engine:je,ambience:ot,toggleMute:Xe,suspend:ze,get muted(){return t.muted},get ready(){return c},get context(){return o},get voices(){return c?k(o.currentTime):0},names:Object.keys(Bt)}}var bl=new Fi,yr=new re,Ad=new Un,wr=new Fi().makeScale(0,0,0),_i=class{constructor(t,o,c,s={}){this.capacity=c,this.mesh=new rl(t,o,c),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ol),this.free_=new Int32Array(c),this.freeCount=c;for(let f=0;f<c;f++)this.free_[f]=c-1-f,this.mesh.setMatrixAt(f,wr);if(this.live=0,this.trim=!!s.trim,this.trim&&(this.used=new Uint8Array(c),this.maxIdx=-1,this.mesh.count=0),s.colors){let f=new Je(1,1,1);for(let l=0;l<c;l++)this.mesh.setColorAt(l,f)}this.dirtyM=!0,this.dirtyC=!!s.colors,s.parent&&s.parent.add(this.mesh),s.name&&(this.mesh.name=s.name)}alloc(){if(this.freeCount===0)return-1;this.live++;let t=this.free_[--this.freeCount];return this.trim&&(this.used[t]=1,t>this.maxIdx&&(this.maxIdx=t)),t}free(t){t<0||(this.mesh.setMatrixAt(t,wr),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0,this.trim&&(this.used[t]=0))}setTransform(t,o,c,s){typeof s=="number"?yr.set(s,s,s):s?yr.set(s.x,s.y,s.z):yr.set(1,1,1),bl.compose(o,c||Ad.identity(),yr),this.mesh.setMatrixAt(t,bl),this.dirtyM=!0}setMatrix(t,o){this.mesh.setMatrixAt(t,o),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,wr),this.dirtyM=!0}setColor(t,o){this.mesh.setColorAt(t,o),this.dirtyC=!0}commit(){if(this.trim){let t=this.maxIdx;for(;t>=0&&!this.used[t];)t--;this.maxIdx=t,this.mesh.count=t+1}this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,wr),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0,this.trim&&(this.used.fill(0),this.maxIdx=-1,this.mesh.count=0)}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var dn=768,ti=256,Sn=160,kn=48,Rl=72,yd=180,Pr=Math.PI*2,Ja=795548221;function vi(){Ja=Ja+1831565813|0;let i=Math.imul(Ja^Ja>>>15,1|Ja);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}var wt=(i,t)=>i+(t-i)*vi(),jn=0,Zn=0,Qn=0;function Li(){let i=vi()*2-1,t=vi()*Pr,o=Math.sqrt(1-i*i);jn=o*Math.cos(t),Zn=o*Math.sin(t),Qn=i}function wl(i,t){let o=new Float32Array(t*3);for(let c=0;c<t;c++){let s=c/(t-1),f=0;for(;f<i.length-2&&i[f+1][0]<s;)f++;let l=i[f],a=i[f+1],_=Math.min(1,Math.max(0,(s-l[0])/(a[0]-l[0])));for(let n=1;n<=3;n++)o[c*3+n-1]=l[n]+(a[n]-l[n])*_}return o}var ds=64,wd=wl([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],ds),Cd=wl([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],ds);function Pd(){let i=new Pi(1,1),t=i.getAttribute("position"),o=new Map,c=[],s=[];for(let l=0;l<t.count;l++){let a=t.getX(l),_=t.getY(l),n=t.getZ(l),E=Math.round(a*1e4)+","+Math.round(_*1e4)+","+Math.round(n*1e4),M=o.get(E);M===void 0&&(M=c.length/3,o.set(E,M),c.push(a,_,n)),s.push(M)}i.dispose();let f=new _o;return f.setAttribute("position",new Ji(c,3)),f.setAttribute("normal",new Ji(c.slice(),3)),f.setIndex(s),f}function Ld(){let i=new Pi(1,0),t=i.getAttribute("position");for(let o=0;o<t.count;o++){let c=t.getX(o),s=t.getY(o),f=t.getZ(o),l=Math.sin(c*12.9898+s*78.233+f*37.719)*43758.5453,a=.62+.5*(l-Math.floor(l));t.setXYZ(o,c*a,s*a*.62,f*a)}return i.deleteAttribute("uv"),i.computeVertexNormals(),i}function Id(){let t=[.3,.84,.95,1],o=[0,.35,1,0],c=[],s=[],f=[];for(let a=0;a<t.length;a++)for(let _=0;_<48;_++){let n=_/48*Pr;c.push(Math.cos(n)*t[a],Math.sin(n)*t[a],0),s.push(o[a],o[a],o[a])}for(let a=0;a<t.length-1;a++)for(let _=0;_<48;_++){let n=a*48+_,E=a*48+(_+1)%48,M=n+48,w=E+48;f.push(n,E,w,n,w,M)}let l=new _o;return l.setAttribute("position",new Ji(c,3)),l.setAttribute("color",new Ji(s,3)),l.setIndex(f),l}function Nd(i){let t=new Uint8Array(i*i*4),o=Math.sqrt(3),c=3;for(let f=0;f<i;f++)for(let l=0;l<i;l++){let a=(l+.5)/i*o,_=(f+.5)/i*c,n=1e9,E=1e9;for(let r=-1;r<=3;r++)for(let L=-1;L<=2;L++){let fe=L*o+(r&1?o/2:0),X=r*1.5,pe=a-fe,Q=_-X,U=pe*pe+Q*Q;U<n?(E=n,n=U):U<E&&(E=U)}let M=Math.max(0,1-(Math.sqrt(E)-Math.sqrt(n))/.26),w=(f*i+l)*4;t[w]=t[w+1]=t[w+2]=Math.round(255*M*M),t[w+3]=255}let s=new ha(t,i,i,da,ua);return s.colorSpace=pa,s.wrapS=s.wrapT=ca,s.magFilter=fa,s.minFilter=Ba,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Dd(){let i=new eo(1,40,12,0,Pr,0,Math.PI*.5);i.rotateX(-Math.PI/2);let t=i.getAttribute("position"),o=i.getIndex(),c=t.count,s=Rl+yd,f=c+s*4,l=new Float32Array(f*3),a=new Float32Array(f*4),_=new Float32Array(f*4);l.set(t.array.subarray(0,c*3));let n=[];for(let M=0;M<o.count;M++)n.push(o.getX(M));for(let M=0;M<s;M++){let w=M>=Rl,r=vi()*Pr,L=w?2+26*Math.sqrt(vi()):2.6+7*vi(),fe=vi(),X=.6+.8*vi(),pe=vi();for(let U=0;U<4;U++){let Re=c+M*4+U;l[Re*3+2]=-1,a[Re*4]=r,a[Re*4+1]=L,a[Re*4+2]=fe,a[Re*4+3]=X,_[Re*4]=U===0||U===3?-1:1,_[Re*4+1]=U>=2?1:0,_[Re*4+2]=w?2:1,_[Re*4+3]=pe}let Q=c+M*4;n.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}i.dispose();let E=new _o;return E.setAttribute("position",new bi(l,3)),E.setAttribute("aA",new bi(a,4)),E.setAttribute("aB",new bi(_,4)),E.setIndex(n),E}function Al(i,t,o,c,s,f,l,a,_,n){let E=0,M=1,w=0;(l>.9||l<-.9)&&(E=1,M=0);let r=M*a-w*l,L=w*f-E*a,fe=E*l-M*f,X=1/Math.sqrt(r*r+L*L+fe*fe);r*=X,L*=X,fe*=X;let pe=l*fe-a*L,Q=a*r-f*fe,U=f*L-l*r;i[t]=r*_,i[t+1]=L*_,i[t+2]=fe*_,i[t+3]=0,i[t+4]=pe*_,i[t+5]=Q*_,i[t+6]=U*_,i[t+7]=0,i[t+8]=f*n,i[t+9]=l*n,i[t+10]=a*n,i[t+11]=0,i[t+12]=o,i[t+13]=c,i[t+14]=s,i[t+15]=1}function us(i,t,o,c,s,f){i[t]=f,i[t+1]=0,i[t+2]=0,i[t+3]=0,i[t+4]=0,i[t+5]=f,i[t+6]=0,i[t+7]=0,i[t+8]=0,i[t+9]=0,i[t+10]=f,i[t+11]=0,i[t+12]=o,i[t+13]=c,i[t+14]=s,i[t+15]=1}function yl(i,t,o){i.clearUpdateRanges(),i.addUpdateRange(0,Math.max(1,t)*o)}var En=new re,Ii=new Un,Cr=new Je;function D_(i){let t=i.scene,o=i.camera,c=i.isPhone?.75:1,s=new $i;s.name="fx",t.add(s);let f=Pd(),l=new no({transparent:!0,depthWrite:!1,blending:Bn,fog:!1});l.colorNode=gn(Ka(Jo(vo(_a,ga)),1.7));let a=new _i(f,l,dn,{colors:!0,parent:s,name:"fx-glow"});a.mesh.renderOrder=6;let _=new no({transparent:!0,depthWrite:!1});{let b=Jo(vo(_a,ga)),B=yi(0,.9,b),ce=va.r.mul(pl.y.mul(.28).add(.86)),ge=gn(1,.42,.12).mul(va.r.mul(4));_.fragmentNode=cl(Ai(gn(ce),ge,va.b),va.g.mul(B))}let n=new _i(f,_,ti,{colors:!0,parent:s,name:"fx-smoke"});n.mesh.renderOrder=5;let E=new hl({flatShading:!0});E.emissiveNode=ss(va.sub(1),gn(0)).mul(1.5);let M=new _i(Ld(),E,Sn,{colors:!0,parent:s,name:"fx-debris"}),w=new no({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),r=new _i(Id(),w,kn,{colors:!0,parent:s,name:"fx-rings"});r.mesh.renderOrder=7;let L=vn(0),fe=vn(0),X=vn(new re(0,0,-1)),pe=vn(new re(1,0,0)),Q=vn(new re(0,1,0)),U=vn(new Je(.45,1.5,3.2)),Re=new no({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),Ce=Nd(128);{let b=Mr,B=vo(b,X),ce=yi(.2,1,B),ge=Rn(1).sub(yi(0,.17,Jo(Rn(1).sub(B).sub(fe)))),Ue=Xa(vo(b,pe).mul(5/Math.sqrt(3)),vo(b,Q).mul(5/3)),Y=ta(Ce,Ue).r,_e=Ka(Rn(1).sub(Jo(vo(_a,ga))),2.5),de=ce.mul(ce).mul(Y.mul(1.8).add(.28)).add(ge.mul(Y.mul(.9).add(.55))).add(_e.mul(.32));Re.colorNode=gn(U).mul(de.mul(L))}let ke=new Cn(new eo(1,32,18),Re);ke.name="fx-shield",ke.visible=!1,ke.frustumCulled=!1,ke.renderOrder=8,s.add(ke);let rt=vn(0),it=vn(0),Dt=vn(0),Ye=vn(0),Wt=vn(1),Pt=vn(0),Xt=vn(0),Ge=vn(3),ue=vn(2),nt=vn(.05),ut=vn(.05),Bt=vn(Math.max(3,(o.near||.3)*8)),k=vn(new Je(1.5,1.75,2.3)),ne=new no({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1});{let b=Uo("aA","vec4"),B=Uo("aB","vec4"),ce=ea(.5,B.z),ge=ea(1.5,B.z),Ue=Ai(rt,it,ge),Y=xr(b.z.add(Ai(Pt,Xt,ge).mul(b.w))),_e=Ai(Ai(Rn(-60),Rn(-420),ge),Ai(Rn(3),Rn(10),ge),Y),de=Ai(Ge,ue,ge).mul(b.w.mul(.5).add(.5)),ye=Ai(nt,ut,ge).mul(ea(.002,Ue)).mul(B.x),te=qa(b.x),Oe=gi(b.x),Be=gn(te.mul(b.y).sub(Oe.mul(ye)),Oe.mul(b.y).add(te.mul(ye)),_e.sub(B.y.mul(de)));ne.positionNode=Ai(Mr.mul(Bt),Be,ce);let qe=ja(Y,"vFxProg"),Z=Rn(1).sub(B.y),Nt=yi(0,.22,qe).mul(Rn(1).sub(yi(.9,1,qe))),Yt=Ai(gn(2.4,.85,.24),gn(3,2.2,1.2),B.w).mul(rt),hn=Ai(gn(.5,.95,3),gn(2.4,2.7,3.2),B.w).mul(it.mul(1.3)),wn=Ai(Yt,hn,ge).mul(Z.mul(Z)).mul(Rn(1).sub(B.x.mul(B.x))).mul(Nt),yt=Mr,xt=yt.z.negate(),Ht=Rn(1).sub(xt),cn=Ya(yt.y,yt.x.add(1e-4)),Dn=gi(cn.mul(7).add(Ye.mul(2.3))).mul(gi(cn.mul(12).sub(Ye.mul(3.4)).add(Ht.mul(5)))).mul(.5).add(.5),ri=gi(Ht.mul(20).sub(Ye.mul(14)).add(cn.mul(3))).mul(.5).add(.5),si=ja(Dn,"vFxTong"),li=ja(ri,"vFxFlow"),ci=ja(ss(xt,0),"vFxCos"),mn=yi(.35,1.3,ul.sub(.5).mul(2).length()),Si=Ai(gn(1,.3,.06),gn(1.8,1.15,.55),si).mul(mn.mul(si.mul(li).mul(1.3).add(.4))).add(gn(.8,.42,.16).mul(Ka(ci,6).mul(.3))).mul(rt.mul(Wt)),fi=gn(.4,.7,1.5).mul(Ka(ci,14).mul(it.mul(it).mul(1.8).add(.1)).add(mn.mul(.25))).mul(it),la=Si.add(fi).add(gn(k).mul(Dt));ne.colorNode=Ai(la,wn,ce)}let ve=new Cn(Dd(),ne);ve.name="fx-veil",ve.frustumCulled=!1,ve.visible=!1,ve.renderOrder=20,o.add(ve);let P=b=>new Float32Array(b),Pe=a.mesh.instanceMatrix.array,ie=a.mesh.instanceColor.array,_t=new Int32Array(dn),je=0,Ke=0,Ve=P(dn),we=P(dn),Zt=P(dn),Ze=P(dn),Lt=P(dn),ot=P(dn),Mt=P(dn),Rt=P(dn),q=P(dn),he=P(dn),He=P(dn),le=P(dn),Xe=P(dn),ze=P(dn),S=P(dn),T=P(dn),C=P(dn),I=P(dn),G=P(dn),z=P(dn),Le=P(dn),Ne=P(dn),It=P(dn),xe=new Uint8Array(dn),De=new Uint8Array(dn),Tt=new Uint8Array(dn),Gt=n.mesh.instanceMatrix.array,v=n.mesh.instanceColor.array,Kt=new Int32Array(ti),an=0,Ut=0,ii=P(ti),$n=P(ti),Ei=P(ti),Hn=P(ti),qn=P(ti),Nn=P(ti),yn=P(ti),Tn=P(ti),oi=P(ti),W=P(ti),Me=P(ti),st=P(ti),Et=P(ti),ft=P(ti),Ot=P(ti),fn=P(ti),N=M.mesh.instanceMatrix.array,$=M.mesh.instanceColor.array,ae=new Int32Array(Sn),ee=0,Ae=0,Fe=P(Sn),F=P(Sn),O=P(Sn),J=P(Sn),me=P(Sn),Se=P(Sn),V=P(Sn),Te=P(Sn),ht=P(Sn),gt=P(Sn),dt=P(Sn),R=P(Sn),A=P(Sn),y=P(Sn),K=P(Sn),se=P(Sn),j=P(Sn),Ee=P(Sn),$e=P(Sn),At=P(Sn),mt=P(Sn),tt=P(Sn),lt=P(Sn),pt=r.mesh.instanceMatrix.array,at=r.mesh.instanceColor.array,Ct=new Int32Array(kn),ct=0,nn=0,_n=P(kn),xn=P(kn),Mn=P(kn),Yn=P(kn),ho=P(kn),xi=P(kn),qo=P(kn),Da=P(kn),Wn=P(kn),ao=P(kn),bo=P(kn),Ro=P(kn),Zi=P(kn),Yo=P(kn),Qi=P(kn),Ko=P(kn),Ao=P(kn),mo=P(kn),aa=P(kn),Jn=0,ro=0,so=0,go=0,Mi=!1,yo=0,wo=0,jo=0,Zo=0,Co=0,Po=-1,hi=0,Ua=!1,un=0,ki=0,Vi=0,Di=1,Ui=1,Oi=1,ei=!1,Kn={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function pr(){let b=o.matrixWorld.elements;yo=b[12],wo=b[13],jo=b[14],Zo=-b[8],Co=-b[9],Po=-b[10];let B=Math.sqrt(Zo*Zo+Co*Co+Po*Po)||1;Zo/=B,Co/=B,Po/=B}function Lo(b,B){pr();let ce=b.x-yo,ge=b.y-wo,Ue=b.z-jo;hi=Math.sqrt(ce*ce+ge*ge+Ue*Ue),Ua=ce*Zo+ge*Co+Ue*Po<-B}let ra=(b,B,ce)=>b<=B?1:b>=ce?.25:1-.75*(b-B)/(ce-B);function sa(b,B){un=ki=Vi=0;let ce=i.player;if(ce&&ce.position&&ce.velocity&&ce.alive!==!1){let Ue=b.x-ce.position.x,Y=b.y-ce.position.y,_e=b.z-ce.position.z,de=(ce.radius||2.6)*2.5+B;if(Ue*Ue+Y*Y+_e*_e<de*de)return un=ce.velocity.x,ki=ce.velocity.y,Vi=ce.velocity.z,!0}let ge=i.enemies&&i.enemies.list;if(ge)for(let Ue=0;Ue<ge.length;Ue++){let Y=ge[Ue];if(!Y||!Y.position||!Y.velocity)continue;let _e=b.x-Y.position.x,de=b.y-Y.position.y,ye=b.z-Y.position.z,te=(Y.radius||3)*1.6+B;if(_e*_e+de*de+ye*ye<te*te)return un=Y.velocity.x,ki=Y.velocity.y,Vi=Y.velocity.z,!0}return!1}function Io(b){if(ei=!1,b==null||(typeof b=="number"?(Cr.setHex(b),b=Cr):typeof b=="string"&&(Cr.set(b),b=Cr),typeof b.r!="number"))return;let B=Math.max(b.r,b.g,b.b);B>0&&(Di=b.r/B,Ui=b.g/B,Oi=b.b/B,ei=!0)}function ai(b,B,ce,ge,Ue,Y){let _e=a.alloc();return _e<0?-1:(_t[je++]=_e,_e>=Ke&&(Ke=_e+1,a.mesh.count=Ke),a.mesh.visible=!0,Ve[_e]=b,we[_e]=B,Zt[_e]=ce,Ze[_e]=0,Lt[_e]=0,ot[_e]=0,Mt[_e]=0,Rt[_e]=0,q[_e]=0,he[_e]=0,He[_e]=ge,le[_e]=Ue,Xe[_e]=Y,ze[_e]=0,S[_e]=0,T[_e]=1,C[_e]=1,I[_e]=1,G[_e]=0,It[_e]=0,xe[_e]=0,De[_e]=0,Tt[_e]=1,_e)}function hr(b,B,ce,ge,Ue,Y,_e){let de=n.alloc();if(de<0){if(!_e||an===0)return-1;let ye=0,te=-1;for(let Oe=0;Oe<an;Oe++){let Be=Kt[Oe],qe=yn[Be]/Tn[Be];qe>ye&&(ye=qe,te=Oe)}if(te<0)return-1;de=Kt[te],n.hide(de)}else Kt[an++]=de,de>=Ut&&(Ut=de+1,n.mesh.count=Ut);return n.mesh.visible=!0,ii[de]=b,$n[de]=B,Ei[de]=ce,Hn[de]=0,qn[de]=0,Nn[de]=0,yn[de]=0,Tn[de]=ge,oi[de]=Ue,W[de]=Y,Me[de]=.6,st[de]=0,Et[de]=.14,ft[de]=.26,Ot[de]=.55,fn[de]=0,de}function Wr(b,B,ce,ge,Ue){let Y=M.alloc();return Y<0?-1:(ae[ee++]=Y,Y>=Ae&&(Ae=Y+1,M.mesh.count=Ae),M.mesh.visible=!0,Fe[Y]=b,F[Y]=B,O[Y]=ce,J[Y]=0,me[Y]=0,Se[Y]=0,V[Y]=0,Te[Y]=0,ht[Y]=0,gt[Y]=1,dt[Y]=0,R[Y]=0,A[Y]=0,y[Y]=0,K[Y]=ge,se[Y]=Ue,j[Y]=1,Ee[Y]=1,$e[Y]=1,At[Y]=.32,mt[Y]=.33,tt[Y]=.36,lt[Y]=0,Y)}function e(b,B,ce,ge,Ue,Y,_e,de,ye){let te=r.alloc();if(te<0)return-1;Ct[ct++]=te,te>=nn&&(nn=te+1,r.mesh.count=nn),r.mesh.visible=!0,_n[te]=b,xn[te]=B,Mn[te]=ce,Zi[te]=0,Yo[te]=ge,Qi[te]=Ue,Ko[te]=Y,Ao[te]=2.4,mo[te]=1.6,aa[te]=1;let Oe=0,Be=1,qe=0;(de>.9||de<-.9)&&(Oe=1,Be=0);let Z=Be*ye-qe*de,Nt=qe*_e-Oe*ye,Yt=Oe*de-Be*_e,hn=1/Math.sqrt(Z*Z+Nt*Nt+Yt*Yt);return Z*=hn,Nt*=hn,Yt*=hn,Yn[te]=Z,ho[te]=Nt,xi[te]=Yt,qo[te]=de*Yt-ye*Nt,Da[te]=ye*Z-_e*Yt,Wn[te]=_e*Nt-de*Z,ao[te]=_e,bo[te]=de,Ro[te]=ye,te}function u(b,B,ce,ge,Ue,Y,_e,de,ye){let te,Oe,Be,qe=i.world;if(Mi&&qe&&qe.heightAt&&B-qe.heightAt(b,ce)<ge*.6+3)te=0,Oe=1,Be=0;else{te=yo-b,Oe=wo-B,Be=jo-ce;let Nt=Math.sqrt(te*te+Oe*Oe+Be*Be)||1;Li(),te=te/Nt+jn*.55,Oe=Oe/Nt+Zn*.55,Be=Be/Nt+Qn*.55;let Yt=Math.sqrt(te*te+Oe*Oe+Be*Be)||1;te/=Yt,Oe/=Yt,Be/=Yt}let Z=e(b,B,ce,Ue,ge*.25,ge,te,Oe,Be);Z<0||(Ao[Z]=Y,mo[Z]=_e,aa[Z]=de,Zi[Z]=-(ye||0))}function d(b,B,ce){if(!b||(B=B>0?Math.min(B,40):1,Lo(b,0),hi>7e3))return;let ge=Math.sqrt(B),Ue=3.2*Math.pow(B,.85),Y=ra(hi,220+30*B,2400)*c,_e=.85+.15*ge;Io(ce),sa(b,Ue);let de=un*.4,ye=ki*.4,te=Vi*.4,Oe=b.x,Be=b.y,qe=b.z,Z=ai(Oe,Be,qe,.14+.025*B,Ue*.9,Ue*1.6);Z>=0&&(De[Z]=1,Tt[Z]=2,Ze[Z]=de,Lt[Z]=ye,ot[Z]=te,ei?(T[Z]=3.2+1.8*Di,C[Z]=3.2+1.8*Ui,I[Z]=3.2+1.8*Oi):(T[Z]=5,C[Z]=4.5,I[Z]=3.6)),Z=ai(Oe,Be,qe,.38*_e,Ue*.35,Ue*.75),Z>=0&&(xe[Z]=1,T[Z]=1,De[Z]=1,Ze[Z]=de,Lt[Z]=ye,ot[Z]=te,ze[Z]=2,S[Z]=-.12);let Nt=Math.max(3,Math.round((5+3*ge)*Math.max(.5,Y)));for(let yt=0;yt<Nt;yt++){Li();let xt=Ue*.28*vi(),Ht=Ue*wt(1.1,2.6);if(Z=ai(Oe+jn*xt,Be+Zn*xt,qe+Qn*xt,wt(.5,.95)*_e,Ue*wt(.22,.4),Ue*wt(.55,.95)),Z<0)break;xe[Z]=1,T[Z]=wt(.45,.7),De[Z]=1,ze[Z]=3.5,S[Z]=-.15,Ze[Z]=jn*Ht+de,Lt[Z]=Zn*Ht+ye,ot[Z]=Qn*Ht+te,he[Z]=-wt(0,.05*ge)}if(ei)for(let yt=0;yt<3;yt++){Li();let xt=Ue*wt(1.5,3);if(Z=ai(Oe,Be,qe,wt(.3,.5)*_e,Ue*.3,Ue*wt(.7,1)),Z<0)break;T[Z]=Di*2.6,C[Z]=Ui*2.6,I[Z]=Oi*2.6,De[Z]=1,Tt[Z]=2,ze[Z]=4,Ze[Z]=jn*xt+de,Lt[Z]=Zn*xt+ye,ot[Z]=Qn*xt+te}let Yt=Math.round((10+6*ge)*Y);for(let yt=0;yt<Yt;yt++){Li();let xt=Ue*wt(3,9)*wt(.6,1.2);if(Z=ai(Oe,Be,qe,wt(.5,1.3)*_e,wt(.1,.22)*(.7+.3*ge),.06),Z<0)break;xe[Z]=2,T[Z]=wt(.7,1.2),ze[Z]=1.2,S[Z]=.55,G[Z]=.03,Ze[Z]=jn*xt+de,Lt[Z]=Zn*xt+ye+(Mi?xt*.25:0),ot[Z]=Qn*xt+te}let hn=Math.round((3+2*ge)*Y*(Mi?1:.6));for(let yt=0;yt<hn;yt++){Li();let xt=Ue*.45*vi(),Ht=hr(Oe+jn*xt,Be+Zn*xt,qe+Qn*xt,wt(1.8,3.2)*_e*(Mi?1:.6),Ue*.35,Ue*wt(1.1,1.6),!0);if(Ht<0)break;let cn=Ue*wt(.3,.8);Hn[Ht]=jn*cn+de*.6,qn[Ht]=Zn*cn+ye*.6,Nn[Ht]=Qn*cn+te*.6,yn[Ht]=-wt(.08,.28),Me[Ht]=1.2,st[Ht]=Mi?1.4:0,Et[Ht]=.1,ft[Ht]=wt(.18,.28),Ot[Ht]=Mi?.72:.42,fn[Ht]=1}let wn=B>=4?Math.floor(B/2.5):0;for(let yt=0;yt<wn;yt++){Li();let xt=Ue*wt(.4,1.1),Ht=Oe+jn*xt,cn=Be+Zn*xt,Dn=qe+Qn*xt,ri=wt(.12,.9),si=Ue*wt(.35,.55);Z=ai(Ht,cn,Dn,.12,si*.9,si*1.5),Z>=0&&(he[Z]=-ri,De[Z]=1,Tt[Z]=2,T[Z]=5.5,C[Z]=4.8,I[Z]=3.8);for(let li=0;li<3;li++){Li();let ci=si*wt(1.2,2.4);if(Z=ai(Ht,cn,Dn,wt(.45,.8),si*.3,si*wt(.6,1)),Z<0)break;xe[Z]=1,T[Z]=wt(.55,.8),De[Z]=1,ze[Z]=3.5,S[Z]=-.15,he[Z]=-ri,Ze[Z]=jn*ci,Lt[Z]=Zn*ci,ot[Z]=Qn*ci}for(let li=0;li<Math.round(5*Y);li++){Li();let ci=si*wt(4,9);if(Z=ai(Ht,cn,Dn,wt(.5,1.1),wt(.12,.25),.06),Z<0)break;xe[Z]=2,T[Z]=wt(.7,1.1),ze[Z]=1.2,S[Z]=.55,G[Z]=.03,he[Z]=-ri,Ze[Z]=jn*ci,Lt[Z]=Zn*ci,ot[Z]=Qn*ci}}if(B>=2){let yt=ei?2.2:0;u(Oe,Be,qe,Ue*3.2,.5+.04*B,ei?Di*yt+.6:2.4,ei?Ui*yt+.5:1.6,ei?Oi*yt+.4:1,.02)}if(Ha.autoShake){let yt=.2*ge/(1+hi/(25+12*B)*(hi/(25+12*B)));yt>.03&&Fs(Math.min(.4,yt))}}function m(b,B,ce,ge){if(!b||(Lo(b,20),hi>650||Ua&&hi>25))return;let Ue=Math.max(1,Math.round((ge>0?ge:8)*ra(hi,60,650)*c)),Y=4,_e=2.8,de=1.3;Io(ce),ei&&(Y=Di*3.6+.4,_e=Ui*3.6+.4,de=Oi*3.6+.4),sa(b,2);let ye=0,te=0,Oe=0,Be=!1;if(B&&(B.x||B.y||B.z)){let Z=Math.sqrt(B.x*B.x+B.y*B.y+B.z*B.z);ye=B.x/Z,te=B.y/Z,Oe=B.z/Z,Be=!0}for(let Z=0;Z<Ue;Z++){Li();let Nt=jn,Yt=Zn,hn=Qn;if(Be){Nt=ye+jn*.8,Yt=te+Zn*.8,hn=Oe+Qn*.8;let xt=Math.sqrt(Nt*Nt+Yt*Yt+hn*hn)||1;Nt/=xt,Yt/=xt,hn/=xt}let wn=wt(35,110),yt=ai(b.x,b.y,b.z,wt(.12,.32),wt(.07,.14),.04);if(yt<0)break;Ze[yt]=Nt*wn,Lt[yt]=Yt*wn,ot[yt]=hn*wn,Mt[yt]=un,Rt[yt]=ki,q[yt]=Vi,ze[yt]=2.5,S[yt]=.5,G[yt]=.032,T[yt]=Y,C[yt]=_e,I[yt]=de}let qe=ai(b.x,b.y,b.z,.08,wt(.5,.8),1.3);qe>=0&&(T[qe]=Y*.7+.9,C[qe]=_e*.7+.9,I[qe]=de*.7+.9,Tt[qe]=2,Mt[qe]=un,Rt[qe]=ki,q[qe]=Vi)}function h(b,B,ce,ge){if(!b||(Lo(b,30),hi>550||Ua&&hi>30))return;Io(ce),ei||(Di=.4,Ui=.9,Oi=1),ge?(un=ge.x,ki=ge.y,Vi=ge.z):sa(b,3);let Ue=0,Y=0,_e=-1;if(B&&(B.x||B.y||B.z)){let ye=Math.sqrt(B.x*B.x+B.y*B.y+B.z*B.z);Ue=B.x/ye,Y=B.y/ye,_e=B.z/ye}let de=ai(b.x+Ue*.9,b.y+Y*.9,b.z+_e*.9,.065,.42,.3);de>=0&&(T[de]=Di*2.6+.7,C[de]=Ui*2.6+.7,I[de]=Oi*2.6+.7,z[de]=Ue,Le[de]=Y,Ne[de]=_e,It[de]=3.2,Mt[de]=un,Rt[de]=ki,q[de]=Vi),de=ai(b.x,b.y,b.z,.05,.55,.25),de>=0&&(T[de]=Di*1.5+1.6,C[de]=Ui*1.5+1.6,I[de]=Oi*1.5+1.6,Tt[de]=2,Mt[de]=un,Rt[de]=ki,q[de]=Vi)}function p(b,B){if(!b||(B=B>0?Math.min(B,30):1,Lo(b,0),hi>1600))return;let ce=B<1.5?1:2,ge=.8+.2*Math.sqrt(B);for(let Ue=0;Ue<ce;Ue++){Li();let Y=.3*B*vi(),_e=hr(b.x+jn*Y,b.y+Zn*Y,b.z+Qn*Y,wt(1.6,2.6)*ge,.5*B,wt(1.6,2.2)*B,!0);if(_e<0)return;let de=.6*B;Hn[_e]=jn*de,qn[_e]=Zn*de,Nn[_e]=Qn*de,st[_e]=Mi?1.6:0,Me[_e]=.8,Et[_e]=wt(.12,.17),ft[_e]=wt(.22,.3),Ot[_e]=Mi?.6:.4}}function g(b,B,ce,ge){if(!b||(Lo(b,0),hi>950))return;let Ue=Math.round((B>0?Math.min(B,60):6)*ra(hi,150,950)*c),Y=ge>0?ge:1,_e=.32,de=.33,ye=.36;ce!=null&&(Io(ce),ei&&(_e=.18+Di*.42,de=.18+Ui*.42,ye=.18+Oi*.42)),sa(b,4);for(let te=0;te<Ue;te++){Li();let Oe=Wr(b.x,b.y,b.z,Mi?wt(2.4,4):wt(3,5),wt(.25,.75)*Y);if(Oe<0)break;let Be=wt(10,34)*(.8+.2*Y);J[Oe]=jn*Be+un*.5,me[Oe]=Zn*Be+ki*.5+(Mi?wt(6,14):0),Se[Oe]=Qn*Be+Vi*.5,Li();let qe=wt(2,10);dt[Oe]=jn*qe,R[Oe]=Zn*qe,A[Oe]=Qn*qe,Li();let Z=vi()*Math.PI,Nt=Math.sin(Z);V[Oe]=jn*Nt,Te[Oe]=Zn*Nt,ht[Oe]=Qn*Nt,gt[Oe]=Math.cos(Z),j[Oe]=wt(.7,1.4),Ee[Oe]=wt(.6,1.3),$e[Oe]=wt(.7,1.5);let Yt=wt(.75,1.15);At[Oe]=_e*Yt,mt[Oe]=de*Yt,tt[Oe]=ye*Yt,lt[Oe]=wt(.6,1)}}function x(b,B,ce){if(!b||(B=B>0?Math.min(B,40):1,Lo(b,0),hi>5e3))return;let ge=3.2*Math.pow(B,.85);Io(ce);let Ue=ei?Di*2.6+.3:2.4,Y=ei?Ui*2.6+.3:1.6,_e=ei?Oi*2.6+.3:1;u(b.x,b.y,b.z,ge*3.4,.45+.05*B,Ue,Y,_e,0);let de=ai(b.x,b.y,b.z,.12,ge*.6,ge*1.1);de>=0&&(T[de]=Ue*.8,C[de]=Y*.8,I[de]=_e*.8,Tt[de]=2,De[de]=1)}let D=0,H=.45,oe=new re;function be(b,B){let ce=i.player,ge=ce&&ce.position?ce.position:b;if(!ge)return;b&&(b.x!==ge.x||b.y!==ge.y||b.z!==ge.z)?En.set(b.x-ge.x,b.y-ge.y,b.z-ge.z):B?En.set(-B.x,-B.y,-B.z):En.set(0,0,-1),En.lengthSq()<1e-8&&En.set(0,0,-1),ce&&ce.quaternion&&En.applyQuaternion(Ii.copy(ce.quaternion).invert());let Ue=ce&&ce.radius||2.6;En.x/=Ue*1.3,En.y/=Ue*.85,En.z/=Ue*1.6,En.normalize(),X.value.copy(En),Math.abs(En.y)<.9?pe.value.set(0,1,0).cross(En).normalize():pe.value.set(1,0,0).cross(En).normalize(),Q.value.copy(En).cross(pe.value),D=H,oe.set(ge.x,ge.y,ge.z),ke.visible=!0,Ie(),b&&m(b,B||null,6284287,5)}function Ie(){let b=i.player,B=b&&b.radius||2.6;b&&b.position?ke.position.copy(b.position):ke.position.copy(oe),b&&b.quaternion&&ke.quaternion.copy(b.quaternion),ke.scale.set(B*1.3,B*.85,B*1.6);let ce=D/H;L.value=ce*ce*1.15,fe.value=(1-ce)*1.7}let We=new WeakMap;function vt(b,B){let ce=We.get(b);if(ce)return ce;let ge=b.position.clone();for(let Oe=b.parent;Oe&&Oe!==B;Oe=Oe.parent)ge.multiply(Oe.scale).applyQuaternion(Oe.quaternion).add(Oe.position);(!b.geometry||!b.geometry.boundingSphere)&&b.geometry&&b.geometry.computeBoundingSphere&&b.geometry.computeBoundingSphere();let Ue=b.geometry&&b.geometry.boundingSphere?b.geometry.boundingSphere.radius:.5,Y=.5,_e=1.4,de=2,ye=b.material,te=b.geometry&&b.geometry.getAttribute?b.geometry.getAttribute("color"):null;if(ye&&ye.vertexColors&&te){let Oe=-1;for(let Be=0;Be<te.count;Be++){let qe=te.getX(Be),Z=te.getY(Be),Nt=te.getZ(Be),Yt=qe+Z+Nt;Yt>Oe&&(Oe=Yt,Y=qe,_e=Z,de=Nt)}}else ye&&ye.color&&(Y=ye.color.r,_e=ye.color.g,de=ye.color.b);return ce={local:ge,sx:b.scale.x,sy:b.scale.y,sz:b.scale.z,size:Math.max(.15,Ue*Math.max(b.scale.x,b.scale.y)),r:Y,g:_e,b:de,ph:vi()*100,acc:vi()},We.set(b,ce),ce}function Vt(b,B){if(!b||!b.userData)return;let ce=b.userData.engines;if(!ce)return;let ge=B>0?Math.min(B,2):0,Ue=i.time&&i.time.dt||1/60,Y=ce.length!==void 0?ce.length:1,_e=ge>.05&&b.visible!==!1&&a.live<dn*.7,de=0;if(_e){let te=b.position,Oe=te.x-yo,Be=te.y-wo,qe=te.z-jo,Z=Oe*Oe+Be*Be+qe*qe;Z>700*700?_e=!1:de=(8+14*ge)*(Z>62500?.35:1)*c}let ye=!b.parent||b.parent===t||b.parent.isScene;for(let te=0;te<Y;te++){let Oe=ce.length!==void 0?ce[te]:ce;if(!Oe||!Oe.scale)continue;let Be=vt(Oe,b),qe=1+.07*Math.sin(Jn*41+Be.ph)+.05*Math.sin(Jn*67.3+Be.ph*1.7),Z=(.7+.35*ge)*qe,Nt=(.55+1.1*ge)*qe;if(Oe.scale.set(Be.sx*Z,Be.sy*Z,Be.sz*Nt),!!_e)for(Be.acc+=Ue*de;Be.acc>=1;){Be.acc-=1,ye?En.copy(Be.local).multiply(b.scale).applyQuaternion(b.quaternion).add(b.position):En.copy(Be.local).applyMatrix4(b.matrixWorld),Ii.copy(b.quaternion);let Yt=2*(Ii.x*Ii.z+Ii.w*Ii.y),hn=2*(Ii.y*Ii.z-Ii.w*Ii.x),wn=1-2*(Ii.x*Ii.x+Ii.y*Ii.y);Li();let yt=Be.size*.3,xt=ai(En.x+jn*yt,En.y+Zn*yt,En.z+Qn*yt,wt(.25,.4),Be.size*wt(.6,.9),Be.size*.12);if(xt<0){Be.acc=0;break}let Ht=4+8*ge;Ze[xt]=Yt*Ht,Lt[xt]=hn*Ht,ot[xt]=wn*Ht,ze[xt]=2;let cn=.32*Math.min(1,ge);T[xt]=Be.r*cn,C[xt]=Be.g*cn,I[xt]=Be.b*cn}}}let kt=0,qt=0,pn=0,bt=0,en=0,bn=0;function Qo(b){kt=b>0?Math.min(1,b):0}function Oa(b){let B=b>0?Math.min(1,b):0;B>=.97&&pn<.97?en=Math.max(en,1):B===0&&bn>.8&&(en=Math.max(en,.55)),B===0?bn=0:bn=Math.max(bn,B),pn=B}function mr(b,B){b?(Io(b),ei&&k.value.setRGB(Di*2,Ui*2,Oi*2)):k.value.setRGB(1.5,1.75,2.3),en=Math.max(en,B>0?B:1)}let $o=0,gr=new re,Fa=new re;function Fs(b){b>0&&($o=Math.min(1,$o+b))}function Nc(b,B){if(B&&B!==i&&(i=B),!(b>0))return;b>.1&&(b=.1),Jn+=b,pr();let ce=i.world;ro=so=go=0,ce&&ce.gravityAt&&(En.set(yo,wo,jo),ce.gravityAt(En,En),ro=En.x||0,so=En.y||0,go=En.z||0),Mi=ro*ro+so*so+go*go>.25,Dc(b),Uc(b),Oc(b,ce),Fc(b),Hc(b),Bc(b),Gc(b),Kn.glow=je,Kn.smoke=an,Kn.debris=ee,Kn.rings=ct,Kn.shield=ke.visible,Kn.veil=ve.visible}function Dc(b){let B=ro*b,ce=so*b,ge=go*b,Ue=Pe,Y=ie,_e=0;for(let de=je-1;de>=0;de--){let ye=_t[de],te=he[ye]+b;if(he[ye]=te,te<0){ye>=_e&&(_e=ye+1);continue}let Oe=He[ye];if(te>=Oe){a.free(ye),_t[de]=_t[--je];continue}ye>=_e&&(_e=ye+1);let Be=te/Oe,qe=Ze[ye],Z=Lt[ye],Nt=ot[ye],Yt=ze[ye];if(Yt!==0){let mn=1/(1+Yt*b);qe*=mn,Z*=mn,Nt*=mn}let hn=S[ye];hn!==0&&(qe+=B*hn,Z+=ce*hn,Nt+=ge*hn),Ze[ye]=qe,Lt[ye]=Z,ot[ye]=Nt;let wn=Ve[ye]+=(qe+Mt[ye])*b,yt=we[ye]+=(Z+Rt[ye])*b,xt=Zt[ye]+=(Nt+q[ye])*b,Ht=Be;if(De[ye]===1){let mn=1-Be;Ht=1-mn*mn*mn}let Dn=le[ye]+(Xe[ye]-le[ye])*Ht,ri=ye*3,si=xe[ye];if(si===0){let mn=1-Be,Si=Tt[ye],fi=Si===1?mn:Si===2?mn*mn:mn*mn*mn;Y[ri]=T[ye]*fi,Y[ri+1]=C[ye]*fi,Y[ri+2]=I[ye]*fi}else{let mn=si===1?wd:Cd,Si=(Be*(ds-1)|0)*3,fi=T[ye];Y[ri]=mn[Si]*fi,Y[ri+1]=mn[Si+1]*fi,Y[ri+2]=mn[Si+2]*fi}let li=ye*16,ci=G[ye];if(ci!==0){let mn=qe*qe+Z*Z+Nt*Nt;if(mn>1e-6){let Si=Math.sqrt(mn),fi=1/Si;Al(Ue,li,wn,yt,xt,qe*fi,Z*fi,Nt*fi,Dn,Dn+Si*ci)}else us(Ue,li,wn,yt,xt,Dn)}else It[ye]!==0?Al(Ue,li,wn,yt,xt,z[ye],Le[ye],Ne[ye],Dn,Dn*It[ye]):us(Ue,li,wn,yt,xt,Dn)}Ke=_e,No(a,je,_e)}function Uc(b){let B=Gt,ce=v,ge=0;for(let Ue=an-1;Ue>=0;Ue--){let Y=Kt[Ue],_e=yn[Y]+b;if(yn[Y]=_e,_e<0){Y>=ge&&(ge=Y+1);continue}let de=Tn[Y];if(_e>=de){n.free(Y),Kt[Ue]=Kt[--an];continue}Y>=ge&&(ge=Y+1);let ye=_e/de,te=1/(1+Me[Y]*b),Oe=Hn[Y]*te,Be=qn[Y]*te,qe=Nn[Y]*te,Z=st[Y];if(Z!==0){let cn=.25*Z*b;Oe-=ro*cn,Be-=so*cn,qe-=go*cn}Hn[Y]=Oe,qn[Y]=Be,Nn[Y]=qe;let Nt=ii[Y]+=Oe*b,Yt=$n[Y]+=Be*b,hn=Ei[Y]+=qe*b,wn=1-ye,yt=1-wn*wn;us(B,Y*16,Nt,Yt,hn,oi[Y]+(W[Y]-oi[Y])*yt);let xt=Y*3,Ht=fn[Y]*(ye<.22?1-ye/.22:0);ce[xt]=Et[Y]+(ft[Y]-Et[Y])*ye,ce[xt+1]=Ot[Y]*(ye<.1?ye*10:1)*wn*Math.sqrt(wn),ce[xt+2]=Ht*Ht}Ut=ge,No(n,an,ge)}function Oc(b,B){let ce=N,ge=$,Ue=Mi&&B&&B.heightAt,Y=B&&B.hazardLevel!==null&&B.hazardLevel!==void 0?B.hazardLevel:-1/0,_e=1/(1+(Mi?.5:.15)*b),de=0;for(let ye=ee-1;ye>=0;ye--){let te=ae[ye],Oe=y[te]+b;y[te]=Oe;let Be=K[te];if(Oe>=Be){M.free(te),ae[ye]=ae[--ee];continue}let qe=(J[te]+ro*b)*_e,Z=(me[te]+so*b)*_e,Nt=(Se[te]+go*b)*_e,Yt=Fe[te]+qe*b,hn=F[te]+Z*b,wn=O[te]+Nt*b,yt=se[te];if(Ue){let Qs=B.heightAt(Yt,wn)+yt*.4;hn<Qs&&(hn=Qs,Z<0&&(Z=-Z*.35),qe*=.6,Nt*=.6,dt[te]*=.7,R[te]*=.7,A[te]*=.7)}if(hn<Y){M.free(te),ae[ye]=ae[--ee];continue}te>=de&&(de=te+1),J[te]=qe,me[te]=Z,Se[te]=Nt,Fe[te]=Yt,F[te]=hn,O[te]=wn;let xt=V[te],Ht=Te[te],cn=ht[te],Dn=gt[te],ri=dt[te]*.5*b,si=R[te]*.5*b,li=A[te]*.5*b,ci=xt+ri*Dn+si*cn-li*Ht,mn=Ht+si*Dn+li*xt-ri*cn,Si=cn+li*Dn+ri*Ht-si*xt,fi=Dn-ri*xt-si*Ht-li*cn,la=1/Math.sqrt(ci*ci+mn*mn+Si*Si+fi*fi);xt=ci*la,Ht=mn*la,cn=Si*la,Dn=fi*la,V[te]=xt,Te[te]=Ht,ht[te]=cn,gt[te]=Dn;let Bs=Oe/Be,Vc=Bs>.75?(1-Bs)*4:1,Xr=yt*Vc,qr=Xr*j[te],Yr=Xr*Ee[te],Kr=Xr*$e[te],Gs=xt+xt,jr=Ht+Ht,_r=cn+cn,ks=xt*Gs,Vs=xt*jr,zs=xt*_r,Ws=Ht*jr,Xs=Ht*_r,qs=cn*_r,Ys=Dn*Gs,Ks=Dn*jr,js=Dn*_r,mi=te*16;ce[mi]=(1-(Ws+qs))*qr,ce[mi+1]=(Vs+js)*qr,ce[mi+2]=(zs-Ks)*qr,ce[mi+3]=0,ce[mi+4]=(Vs-js)*Yr,ce[mi+5]=(1-(ks+qs))*Yr,ce[mi+6]=(Xs+Ys)*Yr,ce[mi+7]=0,ce[mi+8]=(zs+Ks)*Kr,ce[mi+9]=(Xs-Ys)*Kr,ce[mi+10]=(1-(ks+Ws))*Kr,ce[mi+11]=0,ce[mi+12]=Yt,ce[mi+13]=hn,ce[mi+14]=wn,ce[mi+15]=1;let Zs=Oe<1.1?1-Oe/1.1:0,Zr=lt[te]*Zs*Zs,Qr=te*3;ge[Qr]=At[te]+Zr*3.2,ge[Qr+1]=mt[te]+Zr*1.15,ge[Qr+2]=tt[te]+Zr*.3}Ae=de,No(M,ee,de)}function Fc(b){let B=pt,ce=at,ge=0;for(let Ue=ct-1;Ue>=0;Ue--){let Y=Ct[Ue],_e=Zi[Y]+b;if(Zi[Y]=_e,_e<0){Y>=ge&&(ge=Y+1);continue}let de=Yo[Y];if(_e>=de){r.free(Y),Ct[Ue]=Ct[--ct];continue}Y>=ge&&(ge=Y+1);let ye=_e/de,te=1-ye,Oe=1-te*te*te,Be=Qi[Y]+(Ko[Y]-Qi[Y])*Oe,qe=Y*16;B[qe]=Yn[Y]*Be,B[qe+1]=ho[Y]*Be,B[qe+2]=xi[Y]*Be,B[qe+3]=0,B[qe+4]=qo[Y]*Be,B[qe+5]=Da[Y]*Be,B[qe+6]=Wn[Y]*Be,B[qe+7]=0,B[qe+8]=ao[Y]*Be,B[qe+9]=bo[Y]*Be,B[qe+10]=Ro[Y]*Be,B[qe+11]=0,B[qe+12]=_n[Y],B[qe+13]=xn[Y],B[qe+14]=Mn[Y],B[qe+15]=1;let Z=te*te,Nt=Y*3;ce[Nt]=Ao[Y]*Z,ce[Nt+1]=mo[Y]*Z,ce[Nt+2]=aa[Y]*Z}nn=ge,No(r,ct,ge)}function No(b,B,ce){let ge=b.mesh;ge.count=Math.max(1,ce),ge.visible=B>0,B>0&&(b.dirtyM=!0,b.dirtyC=!0),b.dirtyM&&yl(ge.instanceMatrix,ce,16),b.dirtyC&&yl(ge.instanceColor,ce,3),b.commit()}function Hc(b){if(D<=0){ke.visible=!1;return}if(D-=b,D<=0){D=0,ke.visible=!1,L.value=0;return}Ie()}function Bc(b){let B=1-Math.exp(-b*10);qt+=(kt-qt)*B,qt<.002&&kt===0&&(qt=0),bt+=(pn-bt)*B,bt<.002&&pn===0&&(bt=0),en*=Math.exp(-b*3.2),en<.004&&(en=0);let ce=qt>0||bt>0||en>0;if(ve.visible=ce,!ce){Pt.value=0,Xt.value=0;return}Ye.value=Jn,rt.value=qt,it.value=bt,Dt.value=en,Wt.value=.82+.12*Math.sin(Jn*37)*Math.sin(Jn*23.7)+.1*vi(),Pt.value+=b*(70+150*qt)/63,Xt.value+=b*(30+1900*bt*bt)/430,Ge.value=3+9*qt,nt.value=.05+.05*qt,ue.value=1.5+110*bt*bt,ut.value=.035+.1*bt}function Gc(b){$o=Math.max(0,$o-b*1.25);let B=Math.max(qt*.34,bt*bt*.26),ce=Math.max($o,B),ge=ce*ce;if(ge<=0){gr.set(0,0,0),Fa.set(0,0,0),Ha.shakeRoll=0;return}let Ue=Math.sin(Jn*23.1+.3)*.6+Math.sin(Jn*37.7+1.9)*.4,Y=Math.sin(Jn*26.3+4.1)*.6+Math.sin(Jn*41.9+.7)*.4,_e=Math.sin(Jn*21.7+2.6)*.6+Math.sin(Jn*33.1+5.3)*.4,de=Math.sin(Jn*19.3+3.3)*.6+Math.sin(Jn*29.9+1.1)*.4,ye=Math.sin(Jn*24.9+5.9)*.6+Math.sin(Jn*35.3+2.2)*.4;gr.set(Ue*.7*ge,Y*.7*ge,_e*.7*ge),Fa.set(de*.035*ge,ye*.035*ge,Ue*.07*ge),Ha.shakeRoll=Fa.z}function Hs(){for(let b=0;b<je;b++)a.free(_t[b]);for(let b=0;b<an;b++)n.free(Kt[b]);for(let b=0;b<ee;b++)M.free(ae[b]);for(let b=0;b<ct;b++)r.free(Ct[b]);je=an=ee=ct=0,Ke=Ut=Ae=nn=0,No(a,0,0),No(n,0,0),No(M,0,0),No(r,0,0),D=0,ke.visible=!1,L.value=0,$o=0,gr.set(0,0,0),Fa.set(0,0,0),Ha.shakeRoll=0,Kn.glow=Kn.smoke=Kn.debris=Kn.rings=0,Kn.shield=!1}function kc(){Hs(),a.dispose(),n.dispose(),M.dispose(),r.dispose(),s.remove(ke),o.remove(ve),t.remove(s),ke.geometry.dispose(),ve.geometry.dispose(),f.dispose(),l.dispose(),_.dispose(),E.dispose(),w.dispose(),Re.dispose(),ne.dispose(),Ce.dispose()}let Ha={explosion:d,sparks:m,muzzle:h,smoke:p,debris:g,shockwave:x,shieldHit:be,engineGlow:Vt,reentry:Qo,hyperspace:Oa,flash:mr,shake:Fs,shakeOffset:gr,shakeRoll:0,shakeRot:Fa,update:Nc,clear:Hs,dispose:kc,autoShake:!0,counts:Kn,get live(){return je+an+ee+ct},get trauma(){return $o},get reentryLevel(){return qt},get hyperspaceLevel(){return bt},_meshes:[a.mesh,n.mesh,M.mesh,r.mesh,ke,ve]};return Ha}var Ln=300,On=40,ps=64,Ud=14,Od=2.4,Fd=.12,Hd=.25,Bd=Math.cos(40*Math.PI/180),Gd=.065,kd=1400*1400,Vd=1.6,zd=1.7,Wd=.5;function io(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function Cl(i,t,o,c){let s=i.attributes.position,f=i.attributes.color;for(let l=0;l<s.count;l++){let a=Math.pow(1-zt((s.getZ(l)-t)/(o-t),0,1),c);f.setXYZ(l,f.getX(l)*a,f.getY(l)*a,f.getZ(l)*a)}return i}var Eo=(i,t)=>new lo(i,t);function Xd(){let i=new Va([Eo(0,-.5),Eo(.075,-.3),Eo(.11,.25),Eo(.06,.44),Eo(0,.5)],6);i.rotateX(Math.PI/2);let t=new Va([Eo(0,-.62),Eo(.22,-.2),Eo(.3,.2),Eo(0,.64)],6);return t.rotateX(Math.PI/2),An([io(i,1.45,1.45,1.45),io(t,.3,.3,.3)])}function qd(){let i=[],t=new Pn(.15,.15,1.5,8);t.rotateX(Math.PI/2),i.push(io(t,.86,.88,.92));let o=new qi(.15,.46,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.98),i.push(io(o,.95,.35,.12));let c=new Pn(.162,.162,.16,8);c.rotateX(Math.PI/2),c.translate(0,0,-.4),i.push(io(c,.95,.35,.12));let s=new Xi(.62,.035,.34);s.translate(0,0,.58);let f=new Xi(.035,.62,.34);f.translate(0,0,.58),i.push(io(s,.4,.42,.46),io(f,.4,.42,.46));let l=new Pn(.15,.11,.14,8);return l.rotateX(Math.PI/2),l.translate(0,0,.82),i.push(io(l,.2,.2,.22)),An(i)}function Yd(){let i=new qi(.34,1,8,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new qi(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let o=new Pi(.3,0);return o.translate(0,0,.04),An([Cl(io(i,.55,.55,.55),0,1,1.4),Cl(io(t,1.3,1.3,1.3),0,.7,1.1),io(o,1.1,1.1,1.1)])}function B_(i){let t=i.scene,o={vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,fog:!1},c=new _i(Xd(),new Wi(o),Ln,{colors:!0,parent:t,name:"bolts"}),s=new _i(qd(),new Wa({vertexColors:!0,metalness:.35,roughness:.45}),On,{colors:!0,parent:t,name:"missiles"}),f=new Wi(Object.assign({side:Ti},o)),l=new _i(Yd(),f,On,{colors:!0,parent:t,name:"missileTails"}),a=new Float64Array(Ln*3),_=new Float64Array(Ln*3),n=new Float64Array(Ln*3),E=new Float64Array(Ln*3),M=new Float64Array(Ln*4),w=new Float64Array(Ln),r=new Float64Array(Ln),L=new Float64Array(Ln),fe=new Float64Array(Ln),X=new Float64Array(Ln),pe=new Float64Array(Ln),Q=new Float64Array(Ln),U=new Float64Array(Ln),Re=new Uint8Array(Ln),Ce=new Uint8Array(Ln),ke=new Uint8Array(Ln),rt=new Uint8Array(Ln),it=new Array(Ln).fill(null),Dt=new Int32Array(Ln),Ye=0,Wt=new Array(Ln).fill(null),Pt=new Array(Ln).fill(null),Xt=new Int32Array(Ln),Ge=0,ue=new Float64Array(On*3),nt=new Float64Array(On*3),ut=new Float64Array(On*3),Bt=new Float64Array(On),k=new Float64Array(On),ne=new Float64Array(On),ve=new Float64Array(On),P=new Float64Array(On),Pe=new Float64Array(On),ie=new Float64Array(On),_t=new Float64Array(On),je=new Float64Array(On),Ke=new Float64Array(On),Ve=new Int32Array(On),we=new Uint8Array(On),Zt=new Uint8Array(On),Ze=new Uint8Array(On),Lt=new Array(On).fill(null),ot=new Array(On).fill(null),Mt=new Int32Array(On),Rt=0,q=0,he=new re,He=new re,le=new re,Xe=new re,ze=new re,S=new re,T=new re,C=new re,I=new Un,G={x:0,y:0,z:0},z={x:0,y:0,z:0},Le={x:0,y:0,z:0},Ne={dist:0,point:new re,normal:new re,ref:null},It=new re,xe=new re(0,0,1),De=new re(0,0,-1),Tt=new Array(ps).fill(null),Gt=new Float64Array(ps),v={},Kt=new Je(.35,2.4,3.2),an=new Je(3.4,.55,.45),Ut=[new Je(.7,2.3,3),new Je(1.7,1.6,3.6),new Je(3,1,.45)],ii=new Je(3.2,1.6,.6),$n=new Je(3.3,.8,.4),Ei=new Je(3.1,1.9,.85),Hn=new Je(3.4,.65,.35),qn=new Je(1,1,1),Nn=new Je(1,.55,.5),yn=0,Tn=0,oi=0;function W(F,O,J,me){let Se=O.x-F.x,V=O.y-F.y,Te=O.z-F.z,ht=Math.sqrt(Se*Se+V*V+Te*Te);if(ht<1e-9)return 0;let gt=J.x-F.x,dt=J.y-F.y,R=J.z-F.z,A=(gt*Se+dt*V+R*Te)/ht,y=gt*gt+dt*dt+R*R-me*me;if(y<=0)return 0;let K=A*A-y,se=K>0?A-Math.sqrt(K):A;return se<0?0:se>ht?ht:se}function Me(F,O,J,me,Se,V,Te,ht){let gt=F*me+O*Se+J*V,dt=Math.cos(Te);if(gt>=dt)return ht.set(me,Se,V);let R=me-F*gt,A=Se-O*gt,y=V-J*gt,K=Math.sqrt(R*R+A*A+y*y);K<1e-6&&(Math.abs(O)<.9?(R=-J,A=0,y=F):(R=0,A=J,y=-O),K=Math.sqrt(R*R+A*A+y*y)||1);let se=Math.sin(Te);return ht.set(F*dt+R/K*se,O*dt+A/K*se,J*dt+y/K*se)}function st(F){let O=F*3,J=F*4,me=Math.min(X[F],pe[F]*r[F]+.9),Se=.5*me/(pe[F]||1);he.set(a[O]-E[O]*Se,a[O+1]-E[O+1]*Se,a[O+2]-E[O+2]*Se),I.set(M[J],M[J+1],M[J+2],M[J+3]),Xe.set(fe[F],fe[F],me),c.setTransform(F,he,I,Xe)}function Et(F,O,J,me){le.set(O,J,me),I.setFromUnitVectors(xe,le);let Se=F*4;M[Se]=I.x,M[Se+1]=I.y,M[Se+2]=I.z,M[Se+3]=I.w}function ft(F){let O=Xt[F];if(c.free(O),Wt[O]=null,Pt[O]=null,it[O]=null,rt[O]=0,Re[O]===0&&Q[O]>0){for(let J=0;J<Ye;J++)if(Dt[J]===O){Dt[J]=Dt[--Ye];break}}ke[O]=0,Q[O]=0,Xt[F]=Xt[--Ge]}function Ot(F){let O=F*3;le.set(ut[O],ut[O+1],ut[O+2]),I.setFromUnitVectors(De,le),he.set(ue[O],ue[O+1],ue[O+2]),s.setTransform(F,he,I,1);let J=.85+.3*Math.abs(Math.sin(Pe[F]*61+F*1.7)),me=(1.6+1.6*zt(Bt[F]/300,0,1))*J;he.set(ue[O]-ut[O]*.9,ue[O+1]-ut[O+1]*.9,ue[O+2]-ut[O+2]*.9),Xe.set(1,1,me),l.setTransform(Ve[F],he,I,Xe)}function fn(F){let O=Mt[F];s.free(O),l.free(Ve[O]),Lt[O]=null,ot[O]=null,Mt[F]=Mt[--Rt]}function N(F,O,J,me){if(!O||!J)return-1;me=me||v;let Se=F==="player",V=c.alloc();if(V<0){let y=-1,K=1/0;for(let se=0;se<Ge;se++){let j=Xt[se];w[j]<K&&(K=w[j],y=j)}if(y<0)return-1;if(V=y,Re[V]===0&&Q[V]>0){for(let se=0;se<Ye;se++)if(Dt[se]===V){Dt[se]=Dt[--Ye];break}}}else Xt[Ge++]=V;let Te=J.x,ht=J.y,gt=J.z,dt=Math.sqrt(Te*Te+ht*ht+gt*gt);dt<1e-9?(Te=0,ht=0,gt=-1):(Te/=dt,ht/=dt,gt/=dt);let R=me.speed>0?me.speed:Se?450:280,A=V*3;return a[A]=_[A]=n[A]=O.x,a[A+1]=_[A+1]=n[A+1]=O.y,a[A+2]=_[A+2]=n[A+2]=O.z,E[A]=Te*R,E[A+1]=ht*R,E[A+2]=gt*R,pe[V]=R,w[V]=me.life>0?me.life:Se?1.7:2.6,r[V]=0,U[V]=0,L[V]=me.damage!=null?me.damage:Se?10:8,fe[V]=me.size>0?me.size:1,X[V]=zt(R*.011,1.4,6.5)*(.7+.3*fe[V]),Q[V]=me.homing>0?Math.min(1,me.homing):0,Pt[V]=Q[V]>0&&me.target?me.target:null,Wt[V]=F||null,Re[V]=Se?1:0,Ce[V]=Se?fe[V]>1.2?1:0:2,ke[V]=0,it[V]=null,rt[V]=Se&&i.gear?Math.min(8,i.gear.K.pierce|0):0,!Se&&Q[V]>0&&(Dt[Ye++]=V),c.setColor(V,me.color||(Se?Kt:an)),V>=c.mesh.count&&(c.mesh.count=V+1),Et(V,Te,ht,gt),st(V),V}function $(F,O,J,me,Se){if(!O||!J)return-1;Se=Se||v;let V=s.alloc();if(V<0)return-1;let Te=l.alloc();if(Te<0)return s.free(V),-1;let ht=F==="player",gt=J.x,dt=J.y,R=J.z,A=Math.sqrt(gt*gt+dt*dt+R*R);A<1e-9?(gt=0,dt=0,R=-1):(gt/=A,dt/=A,R/=A);let y=V*3;return ue[y]=nt[y]=O.x,ue[y+1]=nt[y+1]=O.y,ue[y+2]=nt[y+2]=O.z,ut[y]=gt,ut[y+1]=dt,ut[y+2]=R,Bt[V]=Se.speed>0?Se.speed:ht?120:90,k[V]=Se.maxSpeed>0?Se.maxSpeed:ht?330:230,ne[V]=Se.accel>0?Se.accel:280,ve[V]=Se.turnRate>0?Se.turnRate:ht?3.3:1.9,P[V]=Se.life>0?Se.life:ht?4.5:6,ie[V]=Se.damage!=null?Se.damage:ht?60:22,_t[V]=Se.splash>0?Se.splash:ht?16:10,Pe[V]=0,je[V]=0,Ke[V]=0,Lt[V]=F||null,ot[V]=me&&me.position?me:null,Zt[V]=ot[V]?1:0,we[V]=ht?1:0,Ze[V]=0,Ve[V]=Te,s.setColor(V,ht?qn:Nn),l.setColor(Te,Se.color||(ht?Ei:Hn)),Mt[Rt++]=V,V>=s.mesh.count&&(s.mesh.count=V+1),Te>=l.mesh.count&&(l.mesh.count=Te+1),Ot(V),i.audio&&i.audio.play("missile"),V}function ae(F,O,J,me,Se,V,Te){let ht=Te.world,gt=Te.fx,dt=Te.enemies,R=Te.player,A=ie[F],y=_t[F],K=we[F]===1;if(C.set(O,J,me),gt&&gt.explosion&&gt.explosion(C,K?1.15:1,K?ii:$n),Tn<=0&&Te.audio&&(Te.audio.play("explosionS"),Tn=.05),K){V!=null&&ht&&ht.hitObstacle&&ht.hitObstacle(V,A,C);let se=dt&&dt.list,j=0;if(se)for(let Ee=0;Ee<se.length&&j<ps;Ee++){let $e=se[Ee];if(!$e||$e.alive===!1||!$e.position)continue;if($e===Se){Tt[j]=$e,Gt[j++]=A;continue}let At=$e.position.x-O,mt=$e.position.y-J,tt=$e.position.z-me,lt=Math.sqrt(At*At+mt*mt+tt*tt)-($e.radius||2);lt<y&&(Tt[j]=$e,Gt[j++]=A*.6*(1-Math.max(0,lt)/y))}for(let Ee=0;Ee<j;Ee++)dt.damage&&dt.damage(Tt[Ee],Gt[Ee],C,"player"),Tt[Ee]=null;Te.gear&&Te.gear.onMissileExplode(C,A,y)}else if(R&&R.alive!==!1&&R.position&&R.damage){if(Te.gear&&(Te.gear.incomingKind="missile"),Se===R)R.damage(A,C,Lt[F]);else{let se=R.position.x-O,j=R.position.y-J,Ee=R.position.z-me,$e=Math.sqrt(se*se+j*j+Ee*Ee)-(R.radius||2.6);$e<y&&R.damage(A*.6*(1-Math.max(0,$e)/y),C,Lt[F])}Te.gear&&(Te.gear.incomingKind=null)}}function ee(F,O){if(O=O||i,!(F>0))return;oi++,yn-=F,Tn-=F;let J=O.world,me=O.player,Se=O.enemies,V=O.fx,Te=Se&&Se.list,ht=!!(J&&J.raycast),gt=!!(me&&me.alive!==!1&&me.position),dt=O.camera?O.camera.position:null;for(let R=0;R<Ge;){let A=Xt[R],y=A*3;if(ke[A]){ft(R);continue}if(w[A]-=F,r[A]+=F,Q[A]>0){let mt=Pt[A];if(mt&&mt.alive!==!1&&mt.position){let tt=pe[A],lt=E[y]/tt,pt=E[y+1]/tt,at=E[y+2]/tt,Ct=mt.position.x-a[y],ct=mt.position.y-a[y+1],nn=mt.position.z-a[y+2],_n=Math.sqrt(Ct*Ct+ct*ct+nn*nn);_n>.001&&(Ct/=_n,ct/=_n,nn/=_n,lt*Ct+pt*ct+at*nn<.2?Pt[A]=null:(Me(lt,pt,at,Ct,ct,nn,Q[A]*Od*F,le),E[y]=le.x*tt,E[y+1]=le.y*tt,E[y+2]=le.z*tt,Et(A,le.x,le.y,le.z)))}else Pt[A]=null}_[y]=a[y],_[y+1]=a[y+1],_[y+2]=a[y+2],a[y]+=E[y]*F,a[y+1]+=E[y+1]*F,a[y+2]+=E[y+2]*F,U[A]+=pe[A]*F,G.x=_[y],G.y=_[y+1],G.z=_[y+2],z.x=a[y],z.y=a[y+1],z.z=a[y+2];let K=.35*fe[A],se=0,j=1/0,Ee=null,$e=-1;if(Re[A]===1){if(Te)for(let tt=0;tt<Te.length;tt++){let lt=Te[tt];if(!lt||lt.alive===!1||!lt.position||lt===it[A])continue;let pt=(lt.radius||2)+K;if(Oo(G,z,lt.position)<=pt*pt){let at=W(G,z,lt.position,pt);at<j&&(j=at,Ee=lt,se=1)}}for(let tt=0;tt<Rt;tt++){let lt=Mt[tt];if(we[lt]===1)continue;Le.x=ue[lt*3],Le.y=ue[lt*3+1],Le.z=ue[lt*3+2];let pt=zd+K;if(Oo(G,z,Le)<=pt*pt){let at=W(G,z,Le,pt);at<j&&(j=at,$e=lt,Ee=null,se=4)}}for(let tt=0;tt<Ye;tt++){let lt=Dt[tt];if(ke[lt])continue;Le.x=a[lt*3],Le.y=a[lt*3+1],Le.z=a[lt*3+2];let pt=fe[lt]*Wd+K;if(Oo(G,z,Le)<=pt*pt){let at=W(G,z,Le,pt);at<j&&(j=at,$e=lt,Ee=null,se=5)}}let mt=O.shootables;if(mt)for(let tt=0;tt<mt.length;tt++){let lt=mt[tt];if(!lt.alive)continue;let pt=lt.radius+K;if(Oo(G,z,lt.position)<=pt*pt){let at=W(G,z,lt.position,pt);at<j&&(j=at,Ee=lt,$e=-1,se=6)}}}else if(gt){let mt=(me.radius||2.6)+K;Oo(G,z,me.position)<=mt*mt&&(j=W(G,z,me.position,mt),se=2)}let At=w[A]<=0;if(ht&&(se!==0||At||U[A]>=Ud)){let mt=n[y],tt=n[y+1],lt=n[y+2],pt=z.x-mt,at=z.y-tt,Ct=z.z-lt,ct=Math.sqrt(pt*pt+at*at+Ct*Ct);if(ct>1e-6&&(He.set(mt,tt,lt),le.set(pt/ct,at/ct,Ct/ct),Ne.ref=null,J.raycast(He,le,ct,Ne))){let nn=!0;if(se!==0){let _n=pe[A]*F||1,xn=G.x+(z.x-G.x)*j/_n-mt,Mn=G.y+(z.y-G.y)*j/_n-tt,Yn=G.z+(z.z-G.z)*j/_n-lt;nn=Ne.dist*Ne.dist<xn*xn+Mn*Mn+Yn*Yn}nn&&(se=3)}n[y]=z.x,n[y+1]=z.y,n[y+2]=z.z,U[A]=0}if(se!==0){let mt=Ut[Ce[A]];if(se===3)Re[A]===1&&Ne.ref!=null&&J.hitObstacle&&J.hitObstacle(Ne.ref,L[A],Ne.point),Re[A]===1&&O.gear&&O.gear.onBoltWorld(Ne.point,L[A]),V&&V.sparks&&V.sparks(Ne.point,Ne.normal,mt,4);else{let tt=Math.sqrt((z.x-G.x)**2+(z.y-G.y)**2+(z.z-G.z)**2)||1,lt=j/tt;if(S.set(G.x+(z.x-G.x)*lt,G.y+(z.y-G.y)*lt,G.z+(z.z-G.z)*lt),se===1){ze.subVectors(S,Ee.position),ze.lengthSq()<1e-8&&ze.set(-E[y],-E[y+1],-E[y+2]),ze.normalize();let pt=O.gear?O.gear.onBoltHit(Ee,L[A],S):L[A];if(Re[A]===1&&O.stats&&(O.stats.hits=(O.stats.hits|0)+1),Se.damage&&Se.damage(Ee,pt,S,"player"),V&&V.sparks&&V.sparks(S,ze,mt,5),yn<=0&&O.audio&&(O.audio.play("hit"),yn=.06),rt[A]>0){rt[A]--,it[A]=Ee,st(A),R++;continue}}else if(se===2){let pt=Wt[A];pt&&pt.position?He.copy(pt.position):He.set(z.x-E[y]*.5,z.y-E[y+1]*.5,z.z-E[y+2]*.5),me.damage&&me.damage(L[A],He,pt)}else if(se===6)Ee.hit(L[A],S),O.stats&&(O.stats.hits=(O.stats.hits|0)+1),V&&V.sparks&&V.sparks(S,null,mt,6),yn<=0&&O.audio&&(O.audio.play("hit",{pitch:1.5}),yn=.06);else if(se===5)ke[$e]=1,c.hide($e),C.set(a[$e*3],a[$e*3+1],a[$e*3+2]),V&&V.sparks&&V.sparks(C,null,Ut[2],10),yn<=0&&O.audio&&(O.audio.play("hit"),yn=.06);else if(se===4){for(let pt=0;pt<Rt;pt++)if(Mt[pt]===$e){V&&V.explosion&&(C.set(ue[$e*3],ue[$e*3+1],ue[$e*3+2]),V.explosion(C,.6,$n)),Tn<=0&&O.audio&&(O.audio.play("explosionS"),Tn=.05),fn(pt);break}}}ft(R);continue}if(At){ft(R);continue}st(A),R++}q=0;for(let R=0;R<Rt;){let A=Mt[R],y=A*3,K=we[A]===1;Pe[A]+=F,P[A]-=F;let se=ot[A];if(se&&(se.alive===!1||!se.position)&&(se=ot[A]=null),!se&&Zt[A]&&(Ke[A]-=F,Ke[A]<=0)){if(Ke[A]=Hd,K){if(Se&&Se.nearestInCone){He.set(ue[y],ue[y+1],ue[y+2]),le.set(ut[y],ut[y+1],ut[y+2]);let at=Se.nearestInCone(He,le,Bd,900);se=at&&at.alive!==!1?at:null}}else gt&&(se=me);ot[A]=se}if(se&&!K&&se===me&&(q++,O.gear&&!Ze[A]&&gt)){let at=ue[y]-me.position.x,Ct=ue[y+1]-me.position.y,ct=ue[y+2]-me.position.z;if(at*at+Ct*Ct+ct*ct<8100&&(Ze[A]=1,O.gear.interceptRoll())){C.set(ue[y],ue[y+1],ue[y+2]),V&&V.explosion&&V.explosion(C,.5,$n),V&&V.sparks&&V.sparks(C,null,Ut[0],8),Tn<=0&&O.audio&&(O.audio.play("explosionS"),Tn=.05),fn(R);continue}}if(se&&Pe[A]>Fd){He.set(ue[y],ue[y+1],ue[y+2]),Rr(He,se.position,se.velocity||It,Math.max(60,Bt[A]),T);let at=T.x-He.x,Ct=T.y-He.y,ct=T.z-He.z,nn=Math.sqrt(at*at+Ct*Ct+ct*ct);if(nn>.001){at/=nn,Ct/=nn,ct/=nn,Me(ut[y],ut[y+1],ut[y+2],at,Ct,ct,ve[A]*F,le);let _n=Math.sqrt(le.x*le.x+le.y*le.y+le.z*le.z)||1;ut[y]=le.x/_n,ut[y+1]=le.y/_n,ut[y+2]=le.z/_n}}Bt[A]=Math.min(k[A],Bt[A]+ne[A]*F);let j=Bt[A]*F;nt[y]=ue[y],nt[y+1]=ue[y+1],nt[y+2]=ue[y+2],ue[y]+=ut[y]*j,ue[y+1]+=ut[y+1]*j,ue[y+2]+=ut[y+2]*j,G.x=nt[y],G.y=nt[y+1],G.z=nt[y+2],z.x=ue[y],z.y=ue[y+1],z.z=ue[y+2];let Ee=!1,$e=null,At=1/0,mt=null;if(K){if(Te)for(let at=0;at<Te.length;at++){let Ct=Te[at];if(!Ct||Ct.alive===!1||!Ct.position)continue;let ct=(Ct.radius||2)+Vd;if(Oo(G,z,Ct.position)<=ct*ct){let nn=W(G,z,Ct.position,ct);nn<At&&(At=nn,$e=Ct,Ee=!0)}}}else if(gt){let at=(me.radius||2.6)+1.2;Oo(G,z,me.position)<=at*at&&(At=W(G,z,me.position,at),$e=me,Ee=!0)}let tt=0,lt=0,pt=0;if(Ee){let at=j>1e-9?At/j:0;tt=G.x+(z.x-G.x)*at,lt=G.y+(z.y-G.y)*at,pt=G.z+(z.z-G.z)*at}if(ht&&j>1e-6&&(He.set(G.x,G.y,G.z),le.set(ut[y],ut[y+1],ut[y+2]),Ne.ref=null,J.raycast(He,le,j+.6,Ne)&&(!Ee||Ne.dist<At)&&(Ee=!0,$e=null,mt=Ne.ref,tt=Ne.point.x,lt=Ne.point.y,pt=Ne.point.z)),!Ee&&P[A]<=0&&(Ee=!0,tt=z.x,lt=z.y,pt=z.z),Ee){ae(A,tt,lt,pt,$e,mt,O),fn(R);continue}if(je[A]-=F,je[A]<=0&&(je[A]=Gd,V&&V.smoke)){let at=!0;if(dt){let Ct=dt.x-z.x,ct=dt.y-z.y,nn=dt.z-z.z;at=Ct*Ct+ct*ct+nn*nn<kd}at&&(he.set(z.x-ut[y]*1.3,z.y-ut[y+1]*1.3,z.z-ut[y+2]*1.3),V.smoke(he,.55))}Ot(A),R++}Ae(),c.commit(),s.commit(),l.commit()}function Ae(){let F=-1,O=-1,J=-1;for(let me=0;me<Ge;me++)Xt[me]>F&&(F=Xt[me]);for(let me=0;me<Rt;me++){let Se=Mt[me];Se>O&&(O=Se),Ve[Se]>J&&(J=Ve[Se])}c.mesh.count=F+1,s.mesh.count=O+1,l.mesh.count=J+1}function Fe(){for(let F=0;F<Ge;F++){let O=Xt[F];Wt[O]=null,Pt[O]=null}for(let F=0;F<Rt;F++){let O=Mt[F];Lt[O]=null,ot[O]=null}Ge=0,Rt=0,Ye=0,q=0,ke.fill(0),Q.fill(0),c.clear(),s.clear(),l.clear(),Ae(),c.commit(),s.commit(),l.commit()}return Ae(),{fireBolt:N,fireMissile:$,update:ee,clear:Fe,get count(){return Ge+Rt},get boltCount(){return Ge},get missileCount(){return Rt},get incoming(){return q},meshes:[c.mesh,s.mesh,l.mesh],dispose(){c.dispose(),s.dispose(),l.dispose()}}}var Pl=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],xa={};for(let i of Pl)xa[i.id]=i;var Kd=["","I","II","III","IV","V","VI","VII","VIII"];function Ll(i,t){let o=xa[i];return o?t>1?o.name+" "+(Kd[t]||t):o.name:String(i).toUpperCase()}function Il(i,t,o=3){let c=typeof i=="function"?i:Math.random,s=t||{},f=[];for(let a of Pl){let _=s[a.id]|0;_>=a.maxLevel||f.push([a.id,a.weight*(_===0?1:1-.12*_)])}let l=[];for(;l.length<o&&f.length;){let a=0;for(let E=0;E<f.length;E++)a+=f[E][1];let _=c()*a,n=f.length-1;for(let E=0;E<f.length;E++)if(_-=f[E][1],_<=0){n=E;break}l.push(f[n][0]),f.splice(n,1)}return l}var Lr=[{id:"laser",name:"LASER BEAM",short:"LASER",dur:14,color:"#ff5a86",glow:[3.6,.7,1.4],desc:"Hold FIRE for a continuous beam"},{id:"aegis",name:"AEGIS SHIELD",short:"AEGIS",dur:8,color:"#7fdcff",glow:[.8,2.6,3.8],desc:"Invulnerable bubble"},{id:"net",name:"NET LAUNCHER",short:"NETS",dur:45,color:"#9dff6a",glow:[1.3,3.6,.8],desc:"MISSILE fires nets that trap ships",charges:3},{id:"infinity",name:"INFINITY BOOST",short:"INFINITY",dur:300,color:"#ffe14f",glow:[3.6,3,.6],desc:"Unlimited, faster boost for 5 minutes"},{id:"overdrive",name:"OVERDRIVE",short:"OVERDRIVE",dur:15,color:"#ffa43c",glow:[3.8,1.7,.4],desc:"Double fire rate"},{id:"damage",name:"DOUBLE DAMAGE",short:"2\xD7 DAMAGE",dur:15,color:"#ff4fd8",glow:[3.6,.7,3.2],desc:"Every weapon hits twice as hard"},{id:"emp",name:"EMP NOVA",short:"EMP",dur:0,color:"#b58cff",glow:[2,1.2,4],desc:"Shockwave: damages and stuns everything nearby"},{id:"storm",name:"MISSILE STORM",short:"STORM",dur:12,color:"#ff6a3c",glow:[3.8,1,.3],desc:"Unlimited rapid missiles"},{id:"nano",name:"NANO REPAIR",short:"NANO",dur:12,color:"#5dff7a",glow:[.8,3.6,1],desc:"Hull repairs itself"}],Ho={};for(let i of Lr)Ho[i.id]=i;var jd={laser:8,aegis:8,net:8,infinity:6,overdrive:9,damage:7,emp:6,storm:7,nano:8},Zd={desert:{infinity:3,storm:2,overdrive:1.4},ice:{aegis:2.2,net:2,laser:1.5},lava:{damage:3,overdrive:2,storm:1.4},jungle:{net:3,nano:2.2},ocean:{aegis:3,nano:2,infinity:1.4},crystal:{laser:3,emp:2.2}};function Qd(i,t){let o=Zd[i]||{},c=t==="surface"?1.7:1;return Lr.map(s=>[s.id,jd[s.id]*(o[s.id]?1+(o[s.id]-1)*c:1)])}function Ir(i,t,o){let c=Qd(t,o),s=0;for(let l of c)s+=l[1];let f=(typeof i=="function"?i():Math.random())*s;for(let l of c)if(f-=l[1],f<=0)return l[0];return c[c.length-1][0]}var Ki=["repair","shield","missiles","energy","credits","core","upgrade","power","loot"],er={loot:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:40,size:1.9,beacon:!0},repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0},power:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:24,size:2.1,beacon:!0}},$d=160,Nl=5,Jd=30,e0=4,hs=2.2,t0=32;function jt(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}var Ni=(i,t,o,c)=>(i.translate(t,o,c),i),wi=(i,t,o)=>new Xi(i,t,o);function n0(i){let t=new ma;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function ms(i,t,o){let c=new ka(i,{depth:t,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:6});return c.translate(0,0,-t/2),c}function i0(){return An([jt(wi(1.7,.52,.5),.45,2.6,.7),jt(wi(.52,1.7,.5),.45,2.6,.7),jt(new Gn(1.18,.075,5,20),.8,1.6,.9)])}function o0(){let i=new ma;i.moveTo(0,1.05),i.quadraticCurveTo(.55,.98,.88,.78),i.lineTo(.8,0),i.quadraticCurveTo(.62,-.68,0,-1.08),i.quadraticCurveTo(-.62,-.68,-.8,0),i.lineTo(-.88,.78),i.quadraticCurveTo(-.55,.98,0,1.05);let t=new ma;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),An([jt(ms(i,.28,.06),.3,.8,2.4),jt(ms(t,.5,.03),.9,1.9,3.8)])}function a0(){let i=[];for(let o=0;o<3;o++){let c=o*Math.PI*2/3,s=Math.cos(c)*.34,f=Math.sin(c)*.34;i.push(jt(Ni(new Pn(.18,.18,1.3,8),s,-.1,f),1,.95,.9)),i.push(jt(Ni(new qi(.18,.42,8),s,.76,f),3,1.25,.28)),i.push(jt(Ni(wi(.5,.26,.04),s,-.68,f),.5,.45,.4))}let t=new Gn(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),i.push(jt(t,2.6,1.1,.22)),An(i)}function r0(){let i=n0([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return An([jt(ms(i,.3,.05),.5,2.4,3.2),jt(new Gn(1.2,.06,4,20),.25,.9,1.2)])}function s0(){let i=new Pn(.85,.85,.2,14);i.rotateX(Math.PI/2);let t=new za(.4,0);return t.scale(1,1,.5),An([jt(i,1.9,1.45,.25),jt(new Gn(.85,.075,4,18),3,2.4,.5),jt(t,3.2,2.6,.8)])}function l0(){let i=new za(.8,0);i.scale(1,1.45,1);let t=new Gn(1.2,.06,4,22);t.rotateX(Math.PI/2);let o=new Gn(1.05,.05,4,20);return o.rotateX(Math.PI/2+.9),o.rotateY(.6),An([jt(i,3.2,.6,2.8),jt(t,2.2,.8,2.2),jt(o,1.6,.5,1.8)])}function c0(){let i=[jt(wi(1.42,1.42,1.42),.32,.22,.06)],t=.76,o=.17,c=1.68;for(let s of[-t,t])for(let f of[-t,t])i.push(jt(Ni(wi(c,o,o),0,s,f),2.8,1.9,.35)),i.push(jt(Ni(wi(o,c,o),s,0,f),2.8,1.9,.35)),i.push(jt(Ni(wi(o,o,c),s,f,0),2.8,1.9,.35));for(let s of[-1,1])i.push(jt(Ni(wi(.7,.18,.06),0,0,s*.73),3.2,2.6,1),jt(Ni(wi(.18,.7,.06),0,0,s*.73),3.2,2.6,1)),i.push(jt(Ni(wi(.06,.18,.7),s*.73,0,0),3.2,2.6,1),jt(Ni(wi(.06,.7,.18),s*.73,0,0),3.2,2.6,1));return An(i)}function f0(){let i=(c,s)=>{let f=c.attributes.position,l=c.attributes.color;for(let a=0;a<f.count;a++){let _=s*Math.pow(1-zt(f.getY(a),0,1),1.6);l.setXYZ(a,_,_,_)}return c},t=new Pn(1,1,1,10,1,!0);t.translate(0,.5,0);let o=new Pn(.32,.32,1,6,1,!0);return o.translate(0,.5,0),An([i(jt(t,1,1,1),.55),i(jt(o,1,1,1),1.4)])}function u0(){let i=new Pi(.62,0),t=new Pi(.9,0),o=new Gn(1.25,.07,4,24);o.rotateX(Math.PI/2);let c=new Gn(1.08,.06,4,22);c.rotateX(Math.PI/2+1);let s=[jt(i,1.6,1.6,1.6),jt(o,1.25,1.25,1.25),jt(c,.95,.95,.95)],f=jt(t,.22,.22,.22);s.push(f);for(let l=0;l<4;l++){let a=l*Math.PI/2,_=new za(.2,0);_.scale(1,2.2,1),_.translate(Math.cos(a)*1.25,0,Math.sin(a)*1.25),s.push(jt(_,1.4,1.4,1.4))}return An(s)}function d0(){let i=new za(.62,0);i.scale(1,1.35,1);let t=[jt(i,1.7,1.7,1.7)],o=.82,c=.07,s=1.64;for(let f of[-o,o])for(let l of[-o,o]){t.push(jt(Ni(wi(s,c,c),0,f,l),.9,.9,.9)),t.push(jt(Ni(wi(c,s,c),f,0,l),.9,.9,.9)),t.push(jt(Ni(wi(c,c,s),f,l,0),.9,.9,.9));for(let a of[-o,o])t.push(jt(Ni(wi(.2,.2,.2),f,l,a),1.3,1.3,1.3))}return An(t)}var p0={repair:i0,shield:o0,missiles:a0,energy:r0,credits:s0,core:l0,upgrade:c0,power:u0,loot:d0};function K_(i){let t=i.scene,o=new Wi({vertexColors:!0}),c={};for(let k of Ki)c[k]=new _i(p0[k](),o,er[k].cap,{colors:!0,parent:t,name:"pickup_"+k});let s=new Wi({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,fog:!1,side:Ti}),f=new _i(f0(),s,t0,{colors:!0,parent:t,name:"pickupBeacons"}),l={},a={};for(let k of Ki){let ne=er[k].glow;l[k]=new Je(ne[0],ne[1],ne[2]),a[k]=new Je(ne[0]*.2,ne[1]*.2,ne[2]*.2)}let _=[],n=[];for(let k=0;k<$d;k++)n.push({kind:"",position:new re,velocity:new re,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0,power:"",netId:0,claimT:0,tint:new Je(1,1,1),item:"",mat:"",n:0,label:""});let E=new re,M=new re,w=new Un,r=new zi,L=new Je,fe=new re(0,1,0),X=new re(0,0,0),pe=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3],["power",6]],Q=[];for(let k=0;k<4;k++)Q.push({kind:"",position:new re,label:"",color:"",credits:0,score:0});let U=0,Re=0,Ce=()=>typeof i.rng=="function"?i.rng():Math.random();function ke(k,ne,ve){if(!k||k.kind!=="surface"||!k.heightAt)return-1/0;let P=k.heightAt(ne,ve);if(!Number.isFinite(P))return-1/0;let Pe=k.hazardLevel;return Pe!=null&&Number.isFinite(Pe)&&P<Pe&&(P=Pe),P}function rt(k){let ne=_[k];c[ne.kind].free(ne.slot),ne.beacon>=0&&f.free(ne.beacon),ne.slot=-1,ne.beacon=-1,ne.kind="";let ve=_.length-1;k!==ve&&(_[k]=_[ve]),_.length=ve,n.push(ne)}function it(k){let ne=-1,ve=1/0;for(let P=0;P<_.length;P++){let Pe=_[P];if(k&&Pe.kind!==k)continue;let ie=(Pe.life===1/0?1e6:Pe.life)+(Pe.kind==="core"?1e7:0);ie<ve&&(ve=ie,ne=P)}return ne}function Dt(k,ne,ve){let P=c[k];if(!P||!ne)return null;let Pe=P.alloc();if(Pe<0){let je=it(k);if(je<0||(rt(je),Pe=P.alloc(),Pe<0))return null}if(!n.length){let je=it(null);je>=0&&rt(je)}let ie=n.pop();if(!ie)return P.free(Pe),null;if(ie.kind=k,ie.slot=Pe,ie.position.set(ne.x,ne.y,ne.z),ve&&ve.velocity?ie.velocity.copy(ve.velocity):ie.velocity.set(0,0,0),ie.life=ve&&ve.life>0?ve.life:1/0,ie.age=0,ie.phase=Ce()*Math.PI*2,ie.pull=0,ie.attracted=!1,ie.settled=!1,ve&&ve.attract&&(ie.attracted=!0,ie.pull=12),ie.netId=ve&&ve.netId?ve.netId:0,ie.claimT=0,ie.power="",ie.item="",ie.mat="",ie.n=0,ie.label="",k==="power"){let je=i.world;ie.power=ve&&Ho[ve.power]?ve.power:Ir(Ce,je&&je.envId,je&&je.kind==="surface"?"surface":"space");let Ke=Ho[ie.power].glow;ie.tint.setRGB(Ke[0]*.55,Ke[1]*.55,Ke[2]*.55)}else k==="loot"?(ie.item=ve&&ve.item||"",ie.mat=ve&&ve.mat||"",ie.n=ve&&ve.n||1,ie.label=ve&&ve.label||"",L.set(ve&&ve.color||"#ffffff"),ie.tint.setRGB(.25+L.r*1.6,.25+L.g*1.6,.25+L.b*1.6)):ie.tint.setRGB(1,1,1);ie.beacon=er[k].beacon?f.alloc():-1,ie.beacon>=0&&(f.setColor(ie.beacon,k==="power"||k==="loot"?L.copy(ie.tint).multiplyScalar(.36):a[k]),ie.beacon>=f.mesh.count&&(f.mesh.count=ie.beacon+1)),Pe>=P.mesh.count&&(P.mesh.count=Pe+1);let _t=ke(i.world,ie.position.x,ie.position.z);return ie.ground=_t,Number.isFinite(_t)&&ie.position.y<_t+hs&&(ie.position.y=_t+hs),_.push(ie),Wt(ie,i.player),ie}function Ye(k){if(!k)return null;let ne=i.player,ve=1,P=1,Pe=1,ie=1;ne&&(ve=ne.maxHull?ne.hull/ne.maxHull:1,P=ne.maxShield?ne.shield/ne.maxShield:1,Pe=ne.maxMissiles?ne.missiles/ne.maxMissiles:1,ie=ne.energy!=null?ne.energy:1),pe[0][1]=46,pe[1][1]=12*(ie<.4?1.6:1),pe[2][1]=11*(Pe<.35?2:1),pe[3][1]=11*(P<.4?1.6:1),pe[4][1]=9*(1+2*(1-zt(ve,0,1))),pe[5][1]=3;let _t=xl(Ce,pe),je=Dt(_t,k,null);if(!je)return null;je.life=Jd;let Ke=Ce()*Math.PI*2,Ve=3+Ce()*6;return je.velocity.set(Math.cos(Ke)*Ve,Number.isFinite(je.ground)?9+Ce()*5:(Ce()-.5)*Ve,Math.sin(Ke)*Ve),je}function Wt(k,ne){let P=er[k.kind].size;if(k.age<.35){let je=k.age/.35;P*=.2+.8*(1+2.2*(je-1)**3+1.2*(je-1)**2)}k.life<e0&&Math.sin(k.life*16)<-.2&&(P=1e-4),k.claimT>0&&(P=1e-4);let Pe=Re*(k.kind==="credits"?2.8:k.kind==="core"?.9:1.5)+k.phase,ie=k.kind==="credits"?0:.22*Math.sin(Re*1.3+k.phase);r.set(ie,Pe,0),w.setFromEuler(r),E.copy(k.position),k.attracted||(E.y+=Math.sin(Re*2.4+k.phase)*.35),c[k.kind].setTransform(k.slot,E,w,P);let _t=(.82+.25*Math.sin(Re*4+k.phase))*(k.attracted?1.4:1);if(c[k.kind].setColor(k.slot,L.copy(k.tint).multiplyScalar(_t)),k.beacon>=0){let je=2.2;if(ne&&ne.position){let Ve=ne.position.x-k.position.x,we=ne.position.z-k.position.z;je=.35+1.85*zt((Math.sqrt(Ve*Ve+we*we)-15)/60,0,1)}let Ke=Number.isFinite(k.ground)?k.ground:k.position.y-40;E.set(k.position.x,Ke,k.position.z),M.set(je,Number.isFinite(k.ground)?220:120,je),f.setTransform(k.beacon,E,null,P>.001?M:X)}}function Pt(k,ne){let ve=ne.player;if(k.kind==="loot"||k.kind==="upgrade"&&ne.campaign){let Ve=ne.campaign?ne.campaign.collectLoot(k):null;ne.audio&&ne.audio.play("upgrade"),ne.fx&&ne.fx.sparks&&ne.fx.sparks(k.position,fe,L.copy(k.tint),16),ne.fx&&ne.fx.shockwave&&ne.fx.shockwave(k.position,.7,L.copy(k.tint));let we=Q[U=U+1&3];we.kind=k.kind,we.position.copy(k.position),we.label=Ve?Ve.label:"",we.color=Ve?Ve.color:"#ffffff",we.credits=0,we.score=60,ne.events&&ne.events.emit("pickupCollected",we);return}if(k.kind==="power"){let Ve=Ho[k.power];if(k.netId){ne.onClaimItem&&ne.onClaimItem(k.netId);return}ne.powers&&ne.powers.activate(k.power);let we=Q[U=U+1&3];we.kind="power",we.position.copy(k.position),we.label=Ve?Ve.name+(Ve.desc?" \xB7 "+Ve.desc.toUpperCase():""):"POWER-UP",we.color=Ve?Ve.color:"#fff",we.credits=0,we.score=40,ne.fx&&ne.fx.sparks&&ne.fx.sparks(k.position,fe,l.power,18),ne.events&&ne.events.emit("pickupCollected",we);return}let P=ve&&ve.applyPickup?ve.applyPickup(k.kind):null,Pe="",ie=er[k.kind].color,_t=0;switch(k.kind){case"repair":Pe=P>0?"+"+Math.round(P)+" HULL":"HULL REPAIRED";break;case"shield":Pe="SHIELDS RECHARGED";break;case"missiles":Pe=P>0?"+"+Math.round(P)+" MISSILES":"MISSILES FULL";break;case"energy":Pe="ENERGY RESTORED";break;case"credits":_t=Math.round((20+8*(ne.difficulty||0))/5)*5,Pe="+"+_t+" CREDITS";break;case"core":Pe="DATA CORE SECURED";break;case"upgrade":{let Ve=typeof P=="string"?xa[P]:null;Ve?(Pe=Ll(Ve.id,ve.upgrades&&ve.upgrades[Ve.id]||1).toUpperCase(),ie=Ve.color):Pe="SYSTEMS RESTORED";break}}ne.audio&&ne.audio.play(k.kind==="upgrade"||k.kind==="core"?"upgrade":"pickup");let je=ne.fx;je&&(je.sparks&&je.sparks(k.position,fe,l[k.kind],k.kind==="credits"?8:14),(k.kind==="upgrade"||k.kind==="core")&&je.shockwave&&je.shockwave(k.position,.8,l[k.kind]));let Ke=Q[U=U+1&3];Ke.kind=k.kind,Ke.position.copy(k.position),Ke.label=Pe,Ke.color=ie,Ke.credits=_t,Ke.score=k.kind==="core"?100:k.kind==="upgrade"?50:20,ne.events&&ne.events.emit("pickupCollected",Ke)}function Xt(k,ne){return Pt(k,ne),k.netId?(k.claimT=1.5,k.attracted=!1,k.velocity.set(0,0,0),!1):!0}function Ge(k){for(let ne=_.length-1;ne>=0;ne--)if(_[ne].netId===k)return rt(ne),!0;return!1}function ue(k,ne){if(ne=ne||i,!(k>0))return;Re+=k;let ve=ne.player,P=ne.world,Pe=!!(ve&&ve.alive!==!1&&ve.position),ie=Pe?ve.stats&&ve.stats.magnetRadius||30:0,_t=ie*ie,je=Nl*Nl,Ke=Math.exp(-1.6*k);for(let Ve=_.length-1;Ve>=0;Ve--){let we=_[Ve];if(we.age+=k,we.life!==1/0&&(we.life-=k,we.life<=0)){rt(Ve);continue}if(we.claimT>0){we.claimT-=k,Wt(we,null);continue}let Zt=0,Ze=0,Lt=0,ot=1/0;if(Pe){if(Zt=ve.position.x-we.position.x,Ze=ve.position.y-we.position.y,Lt=ve.position.z-we.position.z,ot=Zt*Zt+Ze*Ze+Lt*Lt,ot<je){Xt(we,ne)&&rt(Ve);continue}!we.attracted&&ot<_t&&(we.attracted=!0,we.pull=25)}if(we.attracted&&Pe){let Mt=Math.sqrt(ot);we.pull=Math.min(we.pull+170*k,(ve.speed||0)+95);let Rt=Math.min(Mt,we.pull*k);we.position.x+=Zt/Mt*Rt,we.position.y+=Ze/Mt*Rt,we.position.z+=Lt/Mt*Rt;let q=ve.position.x-we.position.x,he=ve.position.y-we.position.y,He=ve.position.z-we.position.z;if(q*q+he*he+He*He<je){Xt(we,ne)&&rt(Ve);continue}}else if(!we.settled){we.position.addScaledVector(we.velocity,k),we.velocity.multiplyScalar(Ke);let Mt=ke(P,we.position.x,we.position.z);if(we.ground=Mt,Number.isFinite(Mt)){let Rt=Mt+hs;we.position.y>Rt+.02?we.velocity.y-=28*k:(we.position.y=Rt,we.velocity.y<0&&(we.velocity.y=0),we.velocity.lengthSq()<.05&&(we.settled=!0))}else we.velocity.lengthSq()<4e-4&&(we.settled=!0)}Wt(we,Pe?ve:null)}ut();for(let Ve=0;Ve<Ki.length;Ve++)c[Ki[Ve]].commit();f.commit()}let nt={};function ut(){let k=-1;for(let ne=0;ne<Ki.length;ne++)nt[Ki[ne]]=-1;for(let ne=0;ne<_.length;ne++){let ve=_[ne];ve.slot>nt[ve.kind]&&(nt[ve.kind]=ve.slot),ve.beacon>k&&(k=ve.beacon)}for(let ne=0;ne<Ki.length;ne++)c[Ki[ne]].mesh.count=nt[Ki[ne]]+1;f.mesh.count=k+1}function Bt(){for(;_.length;)rt(_.length-1);for(let k of Ki)c[k].clear(),c[k].commit();f.clear(),f.commit(),ut()}return ut(),{spawn:Dt,drop:Ye,update:ue,clear:Bt,list:_,removeNet:Ge,meshes:Ki.map(k=>c[k].mesh).concat([f.mesh]),dispose(){for(let k of Ki)c[k].dispose();f.dispose()}}}var Z_=["desert","ice","lava","jungle","ocean","crystal"];function Ul(i){let t=(i>>16&255)/255,o=(i>>8&255)/255,c=(i&255)/255,s=Math.max(t,o,c),f=Math.min(t,o,c),l=(s+f)/2,a=0,_=0;if(s!==f){let n=s-f;_=l>.5?n/(2-s-f):n/(s+f),a=s===t?(o-c)/n+(o<c?6:0):s===o?(c-t)/n+2:(t-o)/n+4,a/=6}return[a,_,l]}function Ol(i,t,o){if(t===0)return[o,o,o];let c=o<.5?o*(1+t):o+t-o*t,s=2*o-c,f=l=>(l=(l%1+1)%1,l<1/6?s+(c-s)*6*l:l<.5?c:l<2/3?s+(c-s)*(2/3-l)*6:s);return[f(i+1/3),f(i),f(i-1/3)]}function h0(i,t,o,c){let s=Math.max(i,t,o,1e-6),f=s>1?s:1,l=Math.round(Math.min(1,i/f)*255)<<16|Math.round(Math.min(1,t/f)*255)<<8|Math.round(Math.min(1,o/f)*255),[a,_,n]=Ul(l),E=Ol(a+(c.hue||0)/360,Math.min(1,_*(c.sat??1)),Math.min(1,n*(c.light??1)));return[E[0]*f,E[1]*f,E[2]*f]}function Dl(i,t){let[o,c,s]=Ul(i),f=Ol(o+(t.hue||0)/360,Math.min(1,c*(t.sat??1)),Math.min(1,s*(t.light??1)));return Math.round(f[0]*255)<<16|Math.round(f[1]*255)<<8|Math.round(f[2]*255)}var m0={skyTop:1,skyHorizon:1,fogColor:1,ambientSky:1,ambientGround:1,wall:1,slope:1,slope2:1,crater:1,lake:1,shore:1,glow:1,glow2:1,color:1,under:1,desert:1,rock:1,sandbags:1,concrete:1,foliage:1,accent:1},g0={height:1,stops:1,ocean:1,land:1,moon:1},_0={props:1,terrain:1,hazard:1};function gs(i,t){if(Array.isArray(i))return i.map(c=>gs(c,t));if(!i||typeof i!="object")return i;let o={};for(let c in i){let s=i[c];_0[c]?o[c]=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):s:m0[c]&&typeof s=="number"?o[c]=Dl(s,t):g0[c]&&Array.isArray(s)?o[c]=s.map(([f,l])=>[f,typeof l=="number"?Dl(l,t):l]):(c==="c"||c==="emissive")&&Array.isArray(s)&&s.length===3?o[c]=h0(s[0],s[1],s[2],t):o[c]=gs(s,t)}return o}function Q_(i,t,o){let c=fo[i]||fo.desert,s=t||{},l=!s.hue&&(s.sat??1)===1&&(s.light??1)===1?JSON.parse(JSON.stringify(c)):gs(c,s);if(l.sunColor=c.sunColor,l.id=c.id,o)for(let a in o)o[a]!=null&&(l[a]=o[a]);return l}var fo={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:1/420,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:1/400,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:1/400,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:1/380,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:1/360,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:1/420,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var Ma=Math.PI/180,ui={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},_s=.13,Fl=.6,Hl=.3,v0=6,E0=2.4,Bl=1.9,tr=4,x0=1.7,M0=.7,Gl=40,S0=10,kl=9,T0=3,b0=.1,R0=3.2,A0=2,y0=24,Vl=1.1,w0=75,zl=27,C0=.45,P0=.05,L0=.2,I0=1,N0=.4,D0=900,Wl=700,Xl=900,U0=1050,ql=.6,O0=Math.cos(4*Ma),Yl=Math.cos(6*Ma),Kl=Math.cos(18*Ma),F0=Math.cos(25*Ma),H0=Math.cos(9*Ma),vs=320,jl=5*Ma,B0=.3,Zl=new re(-2,-.08,-1.95),Ql=new re(2,-.08,-1.95),Nr=new re(0,-.42,-3.05),G0=new re(-1.3,-.55,-.5),k0=new re(1.3,-.55,-.5),$l=new Je(.35,2.4,3.2),V0=new Je(1.1,1.7,4.4),Es=new Je(.37,.89,1),Jl=new Je(3,1.5,.5),z0=new Je(1.6,2.2,2.6),W0=new Je(2.4,2.6,3.2),X0=new Je(.6,.65,.75);function na(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);s.attributes.normal||s.computeVertexNormals();let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function ec(i,t,o,c){let s=i.attributes.position,f=i.attributes.color;for(let l=0;l<s.count;l++){let a=Math.pow(1-zt((s.getZ(l)-t)/(o-t),0,1),c);f.setXYZ(l,f.getX(l)*a,f.getY(l)*a,f.getZ(l)*a)}return i}var Fn=(i,t,o,c)=>(i.translate(t,o,c),i),Bo=i=>(i.rotateX(Math.PI/2),i),ji=(i,t,o)=>new Xi(i,t,o);function tc(i){let t=new ma;t.moveTo(i[0],i[1]);for(let o=2;o<i.length;o+=2)t.lineTo(i[o],i[o+1]);return t.closePath(),t}function q0(i,t,o,c,s,f,l,a){let _=new re(i,t,o),n=new re(c,s,f),E=new re().subVectors(n,_),M=ji(l,a,E.length());return M.applyQuaternion(new Un().setFromUnitVectors(new re(0,0,1),E.normalize())),Fn(M,(i+c)/2,(t+s)/2,(o+f)/2)}function Y0(){let i=[],t=[],o=[],c=(ue,nt)=>i.push(na(ue,nt[0],nt[1],nt[2])),s=(ue,nt)=>t.push(na(ue,nt[0],nt[1],nt[2])),f=[.8,.82,.88],l=[.6,.63,.7],a=[.2,.22,.26],_=[.14,.15,.18],n=[.12,.52,.7],E=[.95,.42,.12],M=[.85,.86,.9],w=[.35,2,2.8],r=[.3,1.5,2.1],L=[1.2,2.6,3.2],fe=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],X=new Va(fe.map(ue=>new lo(ue[0],ue[1])),10);X.rotateX(-Math.PI/2),X.scale(1,.72,1),c(X,f),c(Fn(ji(.34,.26,2.3),0,.5,1.15),l),c(Fn(ji(.5,.16,.8),0,-.4,-1.1),a),c(Fn(Bo(new Pn(.06,.06,.8,6)),0,-.42,-2.6),_),c(Fn(ji(.05,.4,.05),0,.82,1.7),a);for(let ue of[-1,1]){let nt=new ka(tc([ue*.55,-.5,ue*3.75,1.25,ue*3.95,1.95,ue*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});nt.rotateX(Math.PI/2),nt.translate(0,-.06,0),c(nt,l),c(Fn(ji(.9,.04,.42),ue*3.2,0,1.62),n),s(q0(ue*.62,0,-.53,ue*3.74,0,1.2,.07,.05),w),c(Fn(Bo(new Pn(.46,.5,2.7,12)),ue*.98,-.1,1.6),l),c(Fn(Bo(new Pn(.53,.53,.2,12)),ue*.98,-.1,.22),a),c(Fn(Bo(new Pn(.41,.47,.42,12)),ue*.98,-.1,3.13),a),s(Fn(new Gn(.42,.045,5,14),ue*.98,-.1,3.35),w),c(Fn(Bo(new Pn(.17,.2,1.4,8)),ue*2,-.08,.35),a),c(Fn(Bo(new Pn(.06,.07,1.5,6)),ue*2,-.08,-1.05),_),s(Fn(Bo(new Pn(.085,.085,.12,6)),ue*2,-.08,-1.82),L);let ut=new ka(tc([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});ut.translate(0,0,-.04),ut.rotateY(-Math.PI/2),ut.rotateZ(-ue*.3),ut.translate(ue*.98,.3,1.45),c(ut,n),s(Fn(ji(.07,.05,.42),ue*1.32,1.42,2.72),w);let Bt=ji(.95,.05,.42);Bt.rotateY(ue*.35),Bt.translate(ue*.62,-.02,-1.7),c(Bt,l),c(Fn(ji(.08,.22,.7),ue*1.3,-.28,-.1),a),c(Fn(Bo(new Pn(.11,.11,1.3,8)),ue*1.3,-.5,-.2),M);let k=new qi(.11,.3,8);k.rotateX(-Math.PI/2),k.translate(ue*1.3,-.5,-1),c(k,E),c(Fn(ji(.16,.12,.85),ue*3.88,-.12,1.6),a),o.push(na(Fn(new Pi(.13,0),ue*3.9,-.06,1.15),ue<0?3:.3,ue<0?.25:3,ue<0?.2:.55)),s(Fn(ji(.04,.05,2.2),ue*.78,.02,.2),r),s(Fn(ji(.035,.035,2),ue*.54,.36,-.95),r)}s(Fn(ji(.06,.035,1.9),0,.64,1.15),r),o.push(na(Fn(new Pi(.1,0),0,.7,2.3),2.6,2.6,2.6));let pe=new Wa({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),Q=new Wa({color:729650,metalness:.9,roughness:.1,emissive:new Je(.03,.2,.3)}),U=new Wi({vertexColors:!0}),Re=new Wi({vertexColors:!0}),Ce=new Wi({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,side:Ti,fog:!1}),ke=new eo(.5,14,7,0,Math.PI*2,0,Math.PI/2);ke.scale(1.12,.95,2.5),ke.translate(0,.33,-.95);let rt=new qi(.38,1,12,1,!0);rt.rotateX(Math.PI/2),rt.translate(0,0,.5);let it=new qi(.2,.7,10,1,!0);it.rotateX(Math.PI/2),it.translate(0,0,.35);let Dt=new vr(.37,14),Ye=An([ec(na(rt,.45,1.8,2.8),0,1,1.3),ec(na(it,1.6,2.5,3.2),0,.7,1),na(Dt,1.1,2,2.8)]),Wt=new $i,Pt=[new Cn(An(i),pe),new Cn(ke,Q),new Cn(An(t),U),new Cn(An(o),Re)];for(let ue of Pt)Wt.add(ue);let Xt=[];for(let ue of[-1,1]){let nt=new Cn(Ye,Ce);nt.position.set(ue*.98,-.1,3.35),nt.renderOrder=2,Wt.add(nt),Xt.push(nt)}let Ge=0;return Wt.traverse(ue=>{ue.isMesh&&(Ge+=(ue.geometry.index?ue.geometry.index.count:ue.geometry.attributes.position.count)/3)}),{group:Wt,engines:Xt,hullMat:pe,engineMat:Ce,navMat:Re,tris:Ge}}function i1(i){let t=Y0(),o=new $i;o.name="player";let c=new $i;c.name="player-visual",c.add(t.group),o.add(c),o.userData.engines=t.engines,o.userData.visual=c,o.userData.bank=0,o.userData.triangles=t.tris,i.scene&&i.scene.add(o);let s=o.position,f=o.quaternion,l=new re,a={},_={},n=null,E=i,M=0,w=0,r=0,L=0,fe=0,X=0,pe=!1,Q=0,U=0,Re=0,Ce=0,ke=0,rt=0,it=0,Dt=0,Ye=0,Wt=0,Pt=0,Xt=0,Ge=1,ue=0,nt=0,ut=0,Bt=0,k=0,ne=0,ve=0,P=0,Pe=0,ie=0,_t=!0,je=!1,Ke=new re,Ve=new re,we=new re,Zt=new re,Ze=new re,Lt=new re,ot=new re,Mt=new re,Rt=new re,q=new re,he=new re,He=new re,le=new re,Xe=new re,ze=new re,S=new re,T=new Un,C=new Un,I=new zi,G=new Fi,z=new re,Le=new re(0,1,0),Ne=new re(0,0,1),It={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},xe={speed:450,damage:10,life:1.7,color:$l,size:1,homing:0,target:null},De={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},Tt=[];for(let R=0;R<8;R++)Tt.push({amount:0,dir:new re,shieldOnly:!1,source:null});let Gt=0,v={object:o,position:s,velocity:l,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new re,stats:a,upgrades:_,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,pw:{laser:0,aegis:0,net:0,nets:0,infinity:0,overdrive:0,damage:0,storm:0,nano:0,netted:0},forward(R){return(R||new re).set(0,0,-1).applyQuaternion(f)},up(R){return(R||new re).set(0,1,0).applyQuaternion(f)},right(R){return(R||new re).set(1,0,0).applyQuaternion(f)},update:Se,setMode:Te,placeAt:ht,damage:yn,applyPickup:Nn,applyUpgrade:qn,setVisible:gt,reset:dt,setGear:Ei,gearName:"",throttleMode:!1,throttle:.5,parked:!1,heatOn:!1,heat:0,venting:!1,preset:0,setPreset(R){v.preset=((R|0)%an.length+an.length)%an.length,$n()}};function Kt(R){let A=E.audio;A&&A.play&&A.play(R)}let an=[{id:"BAL"},{id:"ACC",cruise:1.15,boost:1.12,turn:1.06,cool:.8},{id:"GUN",cool:1.7,dmg:.92},{id:"SHD",sregen:1.7,sdelay:-.6,dmg:.92}];v.PRESETS=an;let Ut=R=>_[R]|0,ii={};function $n(){let R=Ut("engine"),A=Ut("plasma"),y=Ut("regen"),K=Ut("missiles"),se=n||ii,j=$e=>+se[$e]||0;a.cruise=ui.cruise*(1+.07*R)*Math.max(.5,1+j("cruise")),a.boostSpeed=ui.boostSpeed*(1+.08*R)*Math.max(.5,1+j("boost")),a.brakeSpeed=ui.brakeSpeed,a.turnRate=ui.turnRate*(1+.06*R)*Math.max(.5,1+j("turn")),a.boostDrain=ui.boostDrain*(1-.15*R)*Math.max(.1,1-j("drain")),a.energyRegen=_s*Math.max(.3,1+j("eregen")),a.infBoost=j("infboost")>0,a.fireRate=ui.fireRate*(1+.2*Ut("rapid"))*Math.max(.25,1+j("rof")),a.plasma=A,a.damage=ui.damage*(1+.15*Ut("power"))*(1+.35*A)*Math.max(.25,1+j("dmg")),a.boltSpeed=ui.boltSpeed*Math.max(.5,1+j("bspd")),a.boltSize=1+.3*A+j("bsize"),a.boltLife=ui.boltLife*Math.max(.5,1+j("blife")),a.spread=Ut("spread")+Math.round(j("spread")),a.twin=Math.max(Ut("twin"),Math.round(j("twin"))),a.homing=Math.min(1,.15*Ut("homing")+j("homing")),a.maxHull=Math.max(30,ui.maxHull+25*Ut("hull")+j("hull")),a.maxShield=Math.max(10,ui.maxShield+25*Ut("shield")+j("shield")),a.shieldRegen=ui.shieldRegen*(1+.4*y)*Math.max(.2,1+j("sregen")),a.shieldRegenDelay=Math.max(.4,ui.shieldRegenDelay-.6*y-j("sdelay")),a.maxMissiles=Math.max(1,ui.maxMissiles+2*K+Math.round(j("mis"))),a.missileDamage=ui.missileDamage*(1+.25*K)*Math.max(.3,1+j("misdmg")),a.missileSpeedK=Math.max(.5,1+j("misspd")),a.missileSplash=16*Math.max(.3,1+j("missplash")),a.magnetRadius=ui.magnetRadius+25*Ut("magnet")+j("magnet"),a.armor=Math.min(.6,.1*Ut("armor")+j("armor")),a.lockTime=ql*Math.max(.25,1-j("lock")-j("mislock")),a.hullRegen=j("regen"),a.jumpK=1+j("jump"),a.hoverK=Math.max(.5,1+j("hover")),a.hazardResist=zt(j("hazard"),0,1),a.boltColor=E&&E.gear&&E.gear.boltColor?E.gear.boltColor:null,a.heatRate=20*Math.sqrt(Math.max(.2,a.damage/ui.damage))*(a.twin>=2?1.35:a.twin===1?1.2:1)*(1+.25*a.spread),a.cool=12*Math.max(.5,1+.5*j("eregen"));let Ee=an[v.preset||0]||an[0];Ee.cruise&&(a.cruise*=Ee.cruise),Ee.boost&&(a.boostSpeed*=Ee.boost),Ee.turn&&(a.turnRate*=Ee.turn),Ee.dmg&&(a.damage*=Ee.dmg),Ee.cool&&(a.cool*=Ee.cool),Ee.sregen&&(a.shieldRegen*=Ee.sregen),Ee.sdelay&&(a.shieldRegenDelay=Math.max(.3,a.shieldRegenDelay+Ee.sdelay)),v.maxHull=a.maxHull,v.maxShield=a.maxShield,v.maxMissiles=a.maxMissiles}function Ei(R){let A=v.maxHull>0?v.hull/v.maxHull:1,y=v.maxShield>0?v.shield/v.maxShield:1,K=v.maxMissiles>0?v.missiles/v.maxMissiles:1;n=R&&Object.keys(R).length?R:null,$n(),v.alive&&(v.hull=Math.max(1,Math.round(v.maxHull*A)),v.shield=Math.round(v.maxShield*y),v.missiles=Math.round(v.maxMissiles*K)),Hn()}function Hn(){if(v.gearName){v.weaponName=v.gearName;return}let R=Ut("twin"),A=Ut("plasma")>0?"PLASMA":"BLASTER";R>=2?A="TRI "+A:R===1&&(A="TWIN "+A),Ut("spread")>0&&(A+=" + SPREAD"),Ut("homing")>0&&(A="SEEKER "+A),v.weaponName=A}function qn(R){let A=xa[R];if(!A)return!1;let y=_[R]|0;if(y>=A.maxLevel)return!1;_[R]=y+1;let K=v.maxHull,se=v.maxShield,j=v.maxMissiles;return $n(),v.hull=Math.min(v.maxHull,v.hull+(v.maxHull-K)+(R==="hull"?25:0)),v.shield=R==="shield"?v.maxShield:Math.min(v.maxShield,v.shield+(v.maxShield-se)),v.missiles=R==="missiles"?v.maxMissiles:Math.min(v.maxMissiles,v.missiles+(v.maxMissiles-j)),v.lastUpgrade=R,Hn(),!0}function Nn(R){switch(R){case"repair":{let A=Math.max(0,Math.min(v.maxHull-v.hull,Math.max(30,v.maxHull*.35)));return v.hull+=A,A}case"shield":{let A=Math.max(0,v.maxShield-v.shield);return v.shield=v.maxShield,Dt=0,A}case"missiles":{let A=Math.max(0,Math.min(v.maxMissiles-v.missiles,4));return v.missiles+=A,A}case"energy":return v.energy=1,pe=!1,1;case"upgrade":{let A=Il(E.rng,_,1);return A.length&&qn(A[0])?A[0]:(v.hull=v.maxHull,v.shield=v.maxShield,v.missiles=v.maxMissiles,null)}default:return 0}}function yn(R,A,y){if(!v.alive||!(R>0))return 0;let K=y==="hazard";if(!K&&v.invuln>0)return 0;if(v.pw.aegis>0)return!K&&E.fx&&E.fx.shieldHit&&(A&&typeof A.x=="number"?le.subVectors(A,s):le.set(0,0,-1).applyQuaternion(f),le.normalize(),Xe.copy(s).addScaledVector(le,v.radius*2.2),E.fx.shieldHit(Xe,le)),0;if(E.gear&&(R=E.gear.onPlayerDamage(R,y,A),!(R>0)))return 0;K&&a.hazardResist>0&&(R*=1-a.hazardResist),R*=1-(a.armor||0),A&&typeof A.x=="number"?le.set(A.x-s.x,A.y-s.y,A.z-s.z):y&&y.position?le.subVectors(y.position,s):K?le.set(0,-1,0):le.set(0,0,-1).applyQuaternion(f),le.lengthSq()<1e-8&&le.set(0,0,-1).applyQuaternion(f),le.normalize();let se=Math.min(Math.max(0,v.shield),R);v.shield-=se;let j=R-se;v.hull-=j,Dt=a.shieldRegenDelay;let Ee=j<=1e-6;K||(v.invuln=Ee?P0:L0);let $e=E.fx;Xe.copy(s).addScaledVector(le,v.radius*1.15),$e&&(se>0&&$e.shieldHit&&$e.shieldHit(Xe,le),j>0&&$e.sparks&&$e.sparks(Xe,le,Jl,10)),j>0&&(ie=1),(!K||Pt<=0)&&(Kt(Ee?"shieldHit":"hit"),K&&(Pt=.8));let At=Tt[Gt=Gt+1&7];if(At.amount=R,At.dir.copy(le),At.shieldOnly=Ee,At.source=y||null,E.events&&E.events.emit("playerHit",At),v.hull<=0&&E.gear){let mt=E.gear.tryPhoenix();if(mt>0)return v.hull=Math.max(1,v.maxHull*mt),v.shield=v.maxShield,v.invuln=2,R}return v.hull<=0?Tn():v.hull<v.maxHull*.25&&ue<=0&&(Kt("alarm"),ue=5),R}function Tn(){if(!v.alive)return;v.alive=!1,v.hull=0,v.boosting=!1,ee(),v.aimTarget=null;let R=E.fx;R&&(R.explosion&&R.explosion(s,3.2,W0),R.debris&&R.debris(s,26,X0),R.shockwave&&R.shockwave(s,2.4,Es)),Kt("explosionL"),o.visible=!1,E.events&&E.events.emit("playerDied",{position:s.clone()})}function oi(R,A,y){let K=a,se=v.pw.infinity>0||K.infBoost;if(v.pw.netted>0&&(y*=.3),v.mode==="hover"&&(y*=K.hoverK||1),v.throttleMode)return st(R,A,y,se);v.boosting=!!A.boost&&(se||!pe&&v.energy>0),v.boosting?(se?(v.energy=1,pe=!1):(v.energy-=K.boostDrain*R,v.energy<=0&&(v.energy=0,pe=!0)),Q=0):(Q+=R,Q>Fl&&(v.energy=Math.min(1,v.energy+(K.energyRegen||_s)*R)),pe&&v.energy>=Hl&&(pe=!1));let j=(v.boosting?K.boostSpeed*(se?1.22:1):A.brake?K.brakeSpeed:K.cruise)*y;X=Hi(X,j,j>X?v.boosting?2.2:1.3:2.6,R)}let W=0,Me=!1;function st(R,A,y,K){let se=a;if(A.boost&&(v.throttle=Math.min(1,v.throttle+R*.75)),A.brake){let Ee=v.throttle;v.throttle=Math.max(Me?0:-.3,v.throttle-R*1.1),Ee>0&&v.throttle<=0&&(v.throttle=0,Me=!0)}else Me=!1;v.parked&&(v.throttle=0),W=A.boost&&v.throttle>=1?W+R:0,v.boosting=W>.35&&(K||!pe&&v.energy>0),v.boosting?(K?(v.energy=1,pe=!1):(v.energy-=se.boostDrain*R,v.energy<=0&&(v.energy=0,pe=!0)),Q=0):(Q+=R,Q>Fl&&(v.energy=Math.min(1,v.energy+(se.energyRegen||_s)*R)),pe&&v.energy>=Hl&&(pe=!1));let j=(v.boosting?se.boostSpeed*(K?1.22:1):v.throttle*se.cruise)*y;X=Hi(X,j,Math.abs(j)>Math.abs(X)?v.boosting?2.2:1.1:1.6,R),Math.abs(j)<.01&&Math.abs(X)<.4&&(X=0)}function Et(R,A){let y=a;oi(R,A,1),Ke.set(0,0,-1).applyQuaternion(f),Ve.set(0,1,0).applyQuaternion(f),we.set(1,0,0).applyQuaternion(f);let K=y.turnRate*(v.boosting?.82:A.brake?1.2:1),se=zt(A.steerY||0,-1,1)*K,j=-zt(A.steerX||0,-1,1)*K;v.boundaryWarning=0;let Ee=E.world;if(Ee&&Ee.bounds&&Ee.bounds.radius>0){let lt=Ee.bounds.center||z,pt=Ee.bounds.radius;Ze.subVectors(lt,s);let at=Ze.length();if(v.boundaryWarning=cs(pt*.9,pt,at),at>pt){let Ct=zt((at-pt)/180,.15,1);Ze.multiplyScalar(1/at);let ct=Ze.dot(we),nn=Ze.dot(Ve),_n=Ze.dot(Ke),xn=Math.atan2(-ct,_n),Mn=Math.atan2(nn,Math.sqrt(ct*ct+_n*_n));j=j*(1-.75*Ct)+zt(xn*1.6,-1,1)*K*Ct,se=se*(1-.75*Ct)+zt(Mn*1.6,-1,1)*K*Ct}}M=Hi(M,se,10,R),w=Hi(w,j,10,R);let $e=Math.sqrt(Math.max(0,1-Ke.y*Ke.y)),At=Math.atan2(we.y,Ve.y);r=Hi(r,zt(-E0*At,-Bl,Bl)*$e,6,R),I.set(M*R,w*R,r*R,"YXZ"),f.multiply(T.setFromEuler(I)).normalize(),Ke.set(0,0,-1).applyQuaternion(f);let mt=1-Math.exp(-v0*R);l.x+=(Ke.x*X-l.x)*mt,l.y+=(Ke.y*X-l.y)*mt,l.z+=(Ke.z*X-l.z)*mt,s.addScaledVector(l,R);let tt=Ee&&Ee.planet;v.altitude=tt&&tt.position?Math.max(0,s.distanceTo(tt.position)-(tt.radius||0)):0}function ft(R,A){let y=a,K=E.world;oi(R,A,Ge);let se=y.turnRate*(v.boosting?.85:1),j=-zt(A.steerX||0,-1,1)*se;if(v.boundaryWarning=0,K&&K.bounds&&K.bounds.radius>0){let Wn=K.bounds.center||z,ao=K.bounds.radius,bo=Wn.x-s.x,Ro=Wn.z-s.z,Zi=Math.sqrt(bo*bo+Ro*Ro);if(v.boundaryWarning=cs(ao*.9,ao,Zi),Zi>ao){let Yo=zt((Zi-ao)/120,.15,1),Qi=fs(Math.atan2(-bo,-Ro)-L);j=j*(1-.75*Yo)+zt(Qi*1.6,-1,1)*se*Yo}}w=Hi(w,j,9,R),L=fs(L+w*R),fe=Hi(fe,zt(A.steerY||0,-1,1)*M0,4.5,R),M=0,r=0,I.set(fe,L,0,"YXZ"),f.setFromEuler(I);let Ee=-1/0,$e=-1/0;K&&K.heightAt&&(Ee=K.heightAt(s.x,s.z),$e=K.heightAt(s.x+l.x*.25,s.z+l.z*.25),Number.isFinite(Ee)||(Ee=-1/0),Number.isFinite($e)||($e=Ee));let At=Math.max(Ee,$e),mt=Number.isFinite(Ee)&&Number.isFinite($e)?zt(($e-Ee)/.25,-80,80):0,tt=!1;je=!1;let lt=K?K.hazardLevel:null;if(lt!=null&&Number.isFinite(lt)&&At<lt&&(je=!0,At=lt,mt=0,K.hazardAt)){ze.set(s.x,lt-.5,s.z);let Wn=K.hazardAt(ze);tt=!!(Wn&&Wn.damagePerSec>0)}let pt=tt?x0:tr,at=s.y-At,Ct=Math.cos(fe),ct=-Math.sin(L)*Ct,nn=-Math.cos(L)*Ct,_n=1-Math.exp(-R0*Ot(K)*R);if(l.x+=(ct*X-l.x)*_n,l.z+=(nn*X-l.z)*_n,A.jump&&Ce<=0){l.y=Math.max(l.y,0)+y0*(y.jumpK||1),Ce=Vl,ke=.35,Kt("jump");let Wn=E.fx;Wn&&Wn.shockwave&&Number.isFinite(At)&&at<12&&(Zt.set(s.x,At+.3,s.z),Wn.shockwave(Zt,.45,Es))}let xn=-9;K&&K.gravityAt&&(K.gravityAt(s,Rt),xn=Rt.y),xn*=A0;let Mn=xn,Yn=l.y,ho=Yn-mt,xi=X*Math.sin(fe),qo=fe>.06;if(qo&&(Mn-=xn*Math.min(1,fe/.3),xi>Yn&&(Mn+=(xi-Yn)*T0)),ke>0||qo||at>pt+9||ho>4&&at>pt+.8)fe<-.06&&Yn>xi&&(Mn+=(xi-Yn)*2.2),at<pt+3&&ho<0&&(Mn+=Gl*Math.max(0,pt-at)-kl*1.2*ho);else{Mn-=xn;let Wn=pt-at;Mn+=(Wn>0?Gl:S0)*Wn-kl*ho}if(Mn-=Yn*b0,l.y+=Mn*R,s.addScaledVector(l,R),Number.isFinite(At)){let Wn=At+(tt?-.4:.9);s.y<Wn&&(s.y=Wn,l.y<mt&&(l.y=Math.max(0,mt)))}v.altitude=Number.isFinite(At)?s.y-At:0,ut-=R,je&&!tt&&v.altitude<pt+2.5&&X>35&&ut<=0&&E.fx&&E.fx.sparks&&(ut=.06,Zt.set(s.x,At+.15,s.z),E.fx.sparks(Zt,Le,z0,3))}function Ot(R){if(!R)return 1;if(typeof R.traction=="number")return R.traction;let A=R.envId&&fo[R.envId];return A&&typeof A.traction=="number"?A.traction:1}function fn(R){if(!v.alive||v.mode!=="hover"||rt>0||!R)return;let A=R.strength>0?R.strength:1,y=A<6?A*w0:A,K=0,se=1,j=0,Ee=R.dir;if(Ee&&(Ee.x||Ee.y||Ee.z)){let At=Math.sqrt(Ee.x*Ee.x+Ee.y*Ee.y+Ee.z*Ee.z);K=Ee.x/At,se=Ee.y/At,j=Ee.z/At}l.y<0&&(l.y=0),l.x+=K*y,l.y+=se*y,l.z+=j*y,ke=1.2,rt=.6,Kt("jumpPad");let $e=E.fx;$e&&$e.shockwave&&$e.shockwave(R.position||s,1.2,Es)}i.events&&i.events.on&&i.events.on("jumpPad",fn);function N(){let R=E.world;if(!(!R||!R.collideSphere))for(let A=0;A<3;A++){let y=R.collideSphere(s,v.radius,ot);if(!(y>0))break;ot.lengthSq()<1e-8&&(l.lengthSq()>1e-6?ot.copy(l).negate():ot.set(0,1,0)),ot.normalize(),s.addScaledVector(ot,Math.min(y,20)+.02);let K=l.dot(ot);if(K>=0)continue;let se=-K;if(!(v.mode==="hover"&&ot.y>.62)&&se>zl){if(l.addScaledVector(ot,-K*(1+C0)),X*=.55,v.mode==="space"?(we.set(1,0,0).applyQuaternion(f),Ve.set(0,1,0).applyQuaternion(f),w-=ot.dot(we)*2.6,M+=ot.dot(Ve)*2.6):w-=(ot.x*Math.cos(L)-ot.z*Math.sin(L))*2.6,it<=0&&(it=.4,Mt.copy(s).addScaledVector(ot,-v.radius),v.damage((se-zl)*.55+3,Mt,"collision"),E.fx&&E.fx.sparks&&E.fx.sparks(Mt,ot,Jl,16),!v.alive))return}else l.addScaledVector(ot,-K)}}function $(R){Ge=1,v.hazard=null;let A=E.world;if(!A||!A.hazardAt){Ye=0;return}ze.copy(s),v.mode==="hover"&&(ze.y-=v.radius*.85);let y=A.hazardAt(ze);if(!y){Ye=0,Wt=0;return}v.hazard=y.type||"hazard",(y.slow>0||y.type==="water")&&(Ge=1-zt(y.slow>0?y.slow:.45,0,.9));let K=y.damagePerSec||0;if(K>0){if(Ye+=K*R,Wt-=R,Wt<=0){Wt=N0;let se=Ye;Ye=0,v.damage(se,null,"hazard")}Xt-=R,Xt<=0&&E.fx&&E.fx.smoke&&(Xt=.15,E.fx.smoke(s,.9))}}function ae(R,A,y){let K=R.radius||0,se=R.position.x-s.x,j=R.position.y-s.y,Ee=R.position.z-s.z,$e=se*se+j*j+Ee*Ee,At=y+K;if($e>At*At)return!1;let mt=se*Ke.x+j*Ke.y+Ee*Ke.z;if(mt<=0)return!1;let tt=mt*Math.sqrt(Math.max(0,1-A*A))/A+K*.75;return $e-mt*mt<=tt*tt}function ee(){v.lockTarget=null,v.locked=!1,v.lockProgress=0,ne=0}function Ae(R,A){nt-=R;let y=v.lockTarget;y&&(y.alive===!1||!y.position||!ae(y,v.locked?F0:Kl,v.locked?U0:Xl))&&(y=null),!y&&A&&(y=A.nearestInCone(s,Ke,Kl,Xl),y&&(y.alive===!1||!y.position)&&(y=null)),y!==v.lockTarget&&(v.lockTarget=y,v.locked=!1,ne=0,y&&nt<=0&&(Kt("lock"),nt=.3));let K=a.lockTime||ql;y&&!v.locked&&(ne+=R,ne>=K&&(v.locked=!0,Kt("locked"))),v.lockProgress=y?v.locked?1:ne/K:0}function Fe(R,A,y){he.copy(y).applyQuaternion(C).add(s),Ze.subVectors(q,he),Ze.lengthSq()<1e-6&&Ze.copy(Ke),Ze.normalize(),R.fireBolt("player",he,Ze,xe),A&&A.muzzle&&A.muzzle(he,Ze,xe.color,l)}function F(R,A,y){let K=a,se=E.fx;C.copy(f).multiply(c.quaternion),xe.speed=y,xe.life=K.boltLife,xe.size=K.boltSize,xe.homing=K.homing,xe.target=K.homing>0?A||(v.locked?v.lockTarget:null):null,xe.color=K.boltColor||(K.plasma>0?V0:$l);let j=v.pw.damage>0?2:1;if(xe.damage=K.damage*j*(K.twin>=2?.75:K.twin===1?.8:1),K.twin>=1?(Fe(R,se,Zl),Fe(R,se,Ql),K.twin>=2&&Fe(R,se,Nr)):(Bt^=1,Fe(R,se,Bt?Ql:Zl)),K.spread>0){xe.damage=K.damage*.55*j,xe.life=K.boltLife*.65,xe.size=K.boltSize*.85,xe.homing=0,xe.target=null,he.copy(Nr).applyQuaternion(C).add(s),Ze.subVectors(q,he).normalize(),He.set(0,1,0).applyQuaternion(C);for(let Ee=1;Ee<=K.spread;Ee++)Zt.copy(Ze).applyAxisAngle(He,Ee*jl),R.fireBolt("player",he,Zt,xe),Zt.copy(Ze).applyAxisAngle(He,-Ee*jl),R.fireBolt("player",he,Zt,xe)}U+=1/(K.fireRate*(v.pw.overdrive>0?2:1)),E.stats&&(E.stats.shots=(E.stats.shots|0)+1+(K.twin>=1?1:0)),v.heatOn&&(v.heat+=K.heatRate/K.fireRate,v.heat>=100&&(v.heat=100,v.venting=!0,Kt("alarm"))),Kt("laser")}function O(R){let A=v.pw,y=E.powers,K=v.locked&&v.lockTarget&&v.lockTarget.alive!==!1?v.lockTarget:null;if(C.copy(f).multiply(c.quaternion),A.nets>0&&y&&y.launchNet){Re=.6,he.copy(Nr).applyQuaternion(C).add(s),y.launchNet(he,Ke,K||v.aimTarget,Math.max(60,X)),--A.nets<=0&&(A.net=0);return}let se=A.storm>0;if(Re=se?.13:B0,!se&&v.missiles<=0||!R||!R.fireMissile){Kt("click");return}k^=1,he.copy(k?k0:G0).applyQuaternion(C).add(s);let j=a.missileSpeedK||1;De.speed=(Math.max(60,X)+45)*j,De.maxSpeed=330*j,De.turnRate=3.3*(.5+.5*j),De.splash=a.missileSplash||16,De.damage=a.missileDamage*(A.damage>0?2:1),R.fireMissile("player",he,Ke,K||(se?v.aimTarget:null),De),se||v.missiles--}function J(R,A){U-=R,Re-=R,U<-R&&(U=-R),Ke.set(0,0,-1).applyQuaternion(f);let y=E.enemies,K=E.weapons,se=!!(y&&y.nearestInCone);Ae(R,se?y:null);let j=se?y.nearestInCone(s,Ke,O0,D0):null;j&&(j.alive===!1||!j.position)&&(j=null);let Ee=a.boltSpeed+Math.max(0,l.dot(Ke)),$e=!1;if(j){Rr(s,j.position,j.velocity||z,Ee,q),Ze.subVectors(q,s);let tt=Ze.length();$e=tt>1&&Ze.dot(Ke)>=tt*H0}$e||(j=null,q.copy(s).addScaledVector(Ke,vs)),v.aimTarget=j,v.aimPoint.copy(q),v.heatOn&&(v.heat=Math.max(0,v.heat-a.cool*R),v.venting&&v.heat<=40&&(v.venting=!1));let At=!!A.fire;if(!At&&se&&U<=0&&E.settings&&E.settings.autoFire){let tt=j&&ae(j,Yl,Wl)?j:y.nearestInCone(s,Ke,Yl,Wl);At=!!(tt&&tt.alive!==!1)}let mt=E.powers;v.pw.laser>0&&mt&&mt.laser?At?(C.copy(f).multiply(c.quaternion),he.copy(Nr).applyQuaternion(C).add(s),Ze.subVectors(q,he),Ze.lengthSq()<1e-6&&Ze.copy(Ke),Ze.normalize(),mt.laser(R,he,Ze,v.pw.damage>0?2:1)):mt.laser(R,null):At&&U<=0&&K&&K.fireBolt&&!(v.heatOn&&v.venting)&&F(K,j,Ee),A.missile&&Re<=0&&O(K)}function me(R){let A=a,y=A.turnRate||1,K=zt(X/A.boostSpeed,0,1),se=.93+.07*Math.sin(Pe*53)*Math.sin(Pe*37),j=(.55+K*.7+(v.boosting?.55:0))*se;v.boosting?t.engineMat.color.setRGB(j*1.3,j*1.1,j*.95):t.engineMat.color.setRGB(j,j,j);let Ee=E.fx;if(Ee&&Ee.engineGlow)Ee.engineGlow(o,.35+K*.75+(v.boosting?.6:0));else{let tt=(.5+K*1.1+(v.boosting?.9:0))*se;t.engines[0].scale.set(1,1,tt),t.engines[1].scale.set(1,1,tt)}let $e,At=0;if(v.mode==="hover"){let tt=Math.cos(L),lt=-Math.sin(L),pt=l.x*tt+l.z*lt;$e=zt(w/y,-1.2,1.2)*.62-zt(pt/45,-.3,.3);let at=E.world;if(at&&at.groundNormalAt&&!je&&v.altitude<tr+7){at.groundNormalAt(s.x,s.z,Lt);let Ct=1-zt((v.altitude-tr)/7,0,1),ct=Math.max(.25,Lt.y),nn=-Math.sin(L),_n=-Math.cos(L);At=Math.atan(-(Lt.x*nn+Lt.z*_n)/ct)*.75*Ct,$e+=Math.atan(-(Lt.x*tt+Lt.z*lt)/ct)*.75*Ct}}else $e=zt(w/y,-1.2,1.2)*.75,At=zt(M/y,-1,1)*.07;ve=Hi(ve,$e,7,R),P=Hi(P,At,6,R),c.rotation.set(P,0,ve),o.userData.bank=ve,v.bank=ve;let mt=Pe%1.4;t.navMat.color.setScalar(mt<.09||mt>.2&&mt<.27?2.2:.45),ie>0&&(ie=Math.max(0,ie-R*5),t.hullMat.emissive.setRGB(ie*1.6,ie*.2,ie*.12))}function Se(R,A,y){if(y&&(E=y),!(R>0))return;R>.05&&(R=.05);let K=A||It;if(Pe+=R,!v.alive){v.boosting=!1;return}v.invuln>0&&(v.invuln=Math.max(0,v.invuln-R));let se=v.pw;for(let j in se)j!=="nets"&&se[j]>0&&(se[j]=Math.max(0,se[j]-R));if(se.net<=0&&(se.nets=0),se.nano>0&&!E.netAuthority&&v.hull<v.maxHull&&(v.hull=Math.min(v.maxHull,v.hull+9*R)),a.hullRegen>0&&!E.netAuthority&&v.hull<v.maxHull&&(v.hull=Math.min(v.maxHull,v.hull+a.hullRegen*R)),Ce-=R,ke-=R,rt-=R,it-=R,ue-=R,Pt-=R,v.jumpReady=Ce<=0?1:1-Ce/Vl,v.parked){l.set(0,0,0),X=0,v.speed=0,v.boosting=!1,v.throttle01=0,ee(),v.aimTarget=null,me(R);return}v.mode==="hover"?ft(R,K):Et(R,K),N(),v.alive&&($(R),v.alive&&(Dt-=R,Dt<=0&&v.shield<v.maxShield&&(v.shield=Math.min(v.maxShield,v.shield+a.shieldRegen*R)),J(R,K),me(R),v.speed=l.length(),v.throttle01=zt(X/a.boostSpeed,0,1)))}function V(){M=w=r=0,ve=P=0,c.rotation.set(0,0,0),o.userData.bank=0,v.bank=0,ke=0,Ce=0,rt=0,it=0,Ye=0,Wt=0,Ge=1,je=!1}function Te(R){let A=R==="hover"?"hover":"space";S.set(0,0,-1).applyQuaternion(f),v.mode=A,A==="hover"&&(L=Math.atan2(-S.x,-S.z),fe=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I)),M=w=r=0,ke=0}function ht(R,A){if(R&&s.set(R.x,R.y,R.z),A&&(A.x||A.y||A.z)?S.set(A.x,A.y,A.z).normalize():S.set(0,0,-1).applyQuaternion(f),X=v.throttleMode?a.cruise*Math.max(0,v.throttle):a.cruise*.5,v.mode==="hover"){L=Math.atan2(-S.x,-S.z),fe=0,I.set(0,L,0,"YXZ"),f.setFromEuler(I),l.set(-Math.sin(L)*X,0,-Math.cos(L)*X);let y=E.world;if(y&&y.heightAt){let K=y.heightAt(s.x,s.z);y.hazardLevel!=null&&Number.isFinite(y.hazardLevel)&&K<y.hazardLevel&&(K=y.hazardLevel),Number.isFinite(K)&&(s.y<K+tr&&(s.y=K+tr),v.altitude=s.y-K)}}else G.lookAt(z,S,Math.abs(S.y)>.99?Ne:Le),f.setFromRotationMatrix(G),l.copy(S).multiplyScalar(X);V(),ee(),v.aimTarget=null,v.invuln=I0,v.speed=X,v.throttle01=zt(X/a.boostSpeed,0,1),Ke.set(0,0,-1).applyQuaternion(f),v.aimPoint.copy(s).addScaledVector(Ke,vs),o.updateMatrixWorld(!0)}function gt(R){_t=!!R,o.visible=_t&&v.alive}function dt(){v.heat=0,v.venting=!1;for(let R in _)delete _[R];for(let R in v.pw)v.pw[R]=0;$n(),v.hull=v.maxHull,v.shield=v.maxShield,v.energy=1,v.missiles=v.maxMissiles,v.alive=!0,v.mode="space",v.boosting=!1,v.invuln=0,v.hazard=null,v.lastUpgrade=null,s.set(0,0,0),f.identity(),l.set(0,0,0),X=0,L=0,fe=0,pe=!1,Q=0,U=0,Re=0,Dt=0,ue=0,nt=0,Pt=0,Xt=0,ut=0,ie=0,t.hullMat.emissive.setRGB(0,0,0),V(),ee(),v.aimTarget=null,v.aimPoint.set(0,0,-vs),v.speed=0,v.throttle01=0,v.altitude=0,v.boundaryWarning=0,v.jumpReady=1,o.visible=_t,Hn()}return dt(),v}var rn=Math.PI*2,xs=new Fi,Ms=new Fi,ia=new Un,Ss=new zi,Dr=new re,Ur=new re,oo=new re,nr=new Je,sn=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,o,c){return Ms.compose(Dr.set(t[0],t[1],t[2]),ia.setFromEuler(Ss.set(o[0],o[1],o[2])),Ur.setScalar(c||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(Ms):t.identity()}add(t,o={}){let c=t.index?t.toNonIndexed():t,s=o.s===void 0?1:o.s;typeof s=="number"?Ur.set(s,s,s):Ur.set(s[0],s[1],s[2]),o.q?ia.copy(o.q):o.r?ia.setFromEuler(Ss.set(o.r[0],o.r[1],o.r[2])):ia.identity(),o.p?Dr.set(o.p[0],o.p[1],o.p[2]):Dr.set(0,0,0),xs.compose(Dr,ia,Ur),this.hasBase&&xs.premultiply(Ms),o.c&&o.c.isColor?nr.copy(o.c):nr.set(o.c===void 0?8947848:o.c);let f=c.attributes.position,l=f.count-f.count%3,a=o.j===void 0?.07:o.j,_=o.g||0;for(let n=0;n<l;n+=3){let E=1+(this.rng()-.5)*2*a;for(let M=0;M<3;M++)oo.fromBufferAttribute(f,n+M).applyMatrix4(xs),this.pos.push(oo.x,oo.y,oo.z),this.col.push(nr.r*E,nr.g*E,nr.b*E),this.glow.push(_)}return c!==t&&c.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new _o;return t.setAttribute("position",new Ji(this.pos,3)),t.setAttribute("color",new Ji(this.col,3)),t.setAttribute("glow",new Ji(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},et=(i,t,o)=>new Xi(i,t,o),Ft=(i,t,o,c=8,s=!1)=>new Pn(i,t,o,c,1,s),zn=(i,t=10,o=7)=>new eo(i,t,o),nc=(i,t=0)=>new Pi(i,t),pi=(i,t,o=6,c=24,s=rn)=>new Gn(i,t,o,c,s),Bi=(i,t,o=6)=>new qi(i,t,o);function Ta(i,t=1,o={}){let c=Yi((i*9973^1540483477)>>>0),s=new Pi(1,t),f=s.attributes.position,l=c()*rn,a=c()*rn,_=c()*rn,n=c()*rn,E=o.sx||.85+c()*.4,M=o.sy||.68+c()*.36,w=o.sz||.85+c()*.4,r=o.amp===void 0?.2:o.amp,L=[],fe=o.cuts===void 0?3:o.cuts;for(let pe=0;pe<fe;pe++){let Q=c()*2-1,U=c()*rn,Re=Math.sqrt(1-Q*Q);L.push(Re*Math.cos(U),Q,Re*Math.sin(U),.55+c()*.3)}let X=0;for(let pe=0;pe<f.count;pe++){let Q=f.getX(pe),U=f.getY(pe),Re=f.getZ(pe),Ce=1+r*Math.sin(Q*3.1+l)*Math.sin(U*2.7+a)*Math.sin(Re*3.3+_)+r*.4*Math.sin(Q*7.3+U*5.1+Re*6.2+n);Q*=Ce,U*=Ce,Re*=Ce;for(let rt=0;rt<L.length;rt+=4){let it=Q*L[rt]+U*L[rt+1]+Re*L[rt+2]-L[rt+3];it>0&&(Q-=L[rt]*it*.9,U-=L[rt+1]*it*.9,Re-=L[rt+2]*it*.9)}Q*=E,U*=M,Re*=w,f.setXYZ(pe,Q,U,Re);let ke=Math.sqrt(Q*Q+U*U+Re*Re);ke>X&&(X=ke)}return s.scale(1/X,1/X,1/X),s}function ic(i={}){let t=new Qa({vertexColors:!0,flatShading:!0,roughness:i.roughness??.78,metalness:i.metalness??.15}),o=Uo("glow","float"),c=Sr.x.mul(.23).add(Sr.z.mul(.17)).add(Sr.y.mul(.11)),s=ea(.6,gi(to.mul(i.blinkRate??3.2).add(c))),f=o.max(0).add(o.negate().max(0).mul(s));return t.emissiveNode=Uo("color","vec3").mul(f),t}function oc(i={}){let t=new Qa({vertexColors:!0,flatShading:!0,roughness:i.roughness??.94,metalness:i.metalness??.05});if(i.spin){let o=Uo("spin","vec4"),c=Uo("ctr","vec3"),s=to.mul(o.w),f=qa(s),l=gi(s),a=dl.sub(c),_=o.xyz;t.positionNode=c.add(a.mul(f)).add(fl(_,a).mul(l)).add(_.mul(vo(_,a)).mul(f.oneMinus()))}return t}function ac(i){let t=i.count,o=i.box,c=i.rng||Math.random,s=new Float32Array(t*4);for(let U=0;U<t*4;U++)s[U]=c();let f=Za(new Do(s,4)),l=vn(new re),a=vn(new Je(i.color)),_=vn(i.opacity??1),n=i.flutter||0,E=f.w.mul(rn),M=xr(f.xyz.add(l.div(o)).sub(ls.div(o))).sub(.5).mul(o),w=gn(gi(to.mul(1.3).add(E)),gi(to.mul(.9).add(E.mul(1.7))).mul(.5),qa(to.mul(1.1).add(E.mul(2.3)))).mul(n),r=new $a({transparent:!0,depthWrite:!1,blending:i.additive?Bn:Jr});r.positionNode=ls.add(M).add(w),r.scaleNode=Rn(i.size).mul(f.w.mul(.8).add(.6));let L=Rn(1).sub(yi(.62,.98,M.length().div(o*.5))),fe=co().sub(.5).length().mul(2),X=Rn(1).sub(yi(.15,1,fe)),pe=a;i.twinkle&&(pe=a.mul(gi(to.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(i.twinkle).add(.3))),i.embers&&(pe=a.mul(ea(1-i.embers,f.y).mul(3.2).add(.35))),r.colorNode=pe,r.opacityNode=X.mul(L).mul(_),r.fog=!!i.fog;let Q=new Ga(r);return Q.count=t,Q.frustumCulled=!1,Q.renderOrder=5,{object:Q,uDrift:l,uColor:a,uOpacity:_,update(U,Re,Ce,ke){l.value.x+=Re*U,l.value.y+=Ce*U,l.value.z+=ke*U},dispose(){r.dispose()}}}var ba=0,Ra=1,Ts=2;function bs(i,t,o,c,s,f,l,a,_,n,E,M,w){let r={position:new re,radius:0,type:i,r:a,ax:t,ay:o,az:c,bx:s,by:f,bz:l,nx:_,ny:n,nz:E,R:M||0,ref:w||null,active:!0,_hs:0};return i===Ra?(r.position.set((t+s)/2,(o+f)/2,(c+l)/2),r.radius=Math.hypot(s-t,f-o,l-c)/2+a):(r.position.set(t,o,c),r.radius=i===Ts?M+a:a),r}var Aa=(i,t,o,c,s)=>bs(ba,i,t,o,i,t,o,c,0,1,0,0,s),K0=(i,t,o,c,s,f,l,a)=>bs(Ra,i,t,o,c,s,f,l,0,1,0,0,a),Rs=(i,t,o,c,s,f,l,a,_)=>bs(Ts,i,t,o,i,t,o,a,c,s,f,l,_),Vn={x:0,y:0,z:0};function Fr(i,t,o,c){if(i.type===ba){Vn.x=i.ax,Vn.y=i.ay,Vn.z=i.az;return}if(i.type===Ra){let w=i.bx-i.ax,r=i.by-i.ay,L=i.bz-i.az,fe=w*w+r*r+L*L,X=fe>0?((t-i.ax)*w+(o-i.ay)*r+(c-i.az)*L)/fe:0;X=X<0?0:X>1?1:X,Vn.x=i.ax+w*X,Vn.y=i.ay+r*X,Vn.z=i.az+L*X;return}let s=t-i.ax,f=o-i.ay,l=c-i.az,a=s*i.nx+f*i.ny+l*i.nz,_=s-i.nx*a,n=f-i.ny*a,E=l-i.nz*a,M=Math.sqrt(_*_+n*n+E*E);M<1e-6&&(Math.abs(i.nx)<.9?(_=0,n=-i.nz,E=i.ny):(_=i.nz,n=0,E=-i.nx),M=Math.sqrt(_*_+n*n+E*E)),Vn.x=i.ax+_/M*i.R,Vn.y=i.ay+n/M*i.R,Vn.z=i.az+E/M*i.R}function Hr(i,t,o,c,s,f){Fr(i,t,o,c);let l=t-Vn.x,a=o-Vn.y,_=c-Vn.z,n=l*l+a*a+_*_,E=i.r+s;if(n>=E*E)return 0;let M=Math.sqrt(n);return M>1e-6?f.set(l/M,a/M,_/M):f.set(0,1,0),E-M}function As(i,t,o,c,s,f,l,a,_){let n=-1;if(i.type===ba)n=or(t,o,c,s,f,l,i.ax,i.ay,i.az,i.r);else if(i.type===Ra)n=j0(t,o,c,s,f,l,i);else{let pe=or(t,o,c,s,f,l,i.ax,i.ay,i.az,i.R+i.r);if(pe<0||pe>a)return-1;for(let Q=0;Q<48&&pe<=a;Q++){let U=t+s*pe,Re=o+f*pe,Ce=c+l*pe;Fr(i,U,Re,Ce);let ke=Math.hypot(U-Vn.x,Re-Vn.y,Ce-Vn.z)-i.r;if(ke<.03){n=pe;break}pe+=ke}}if(n<0||n>a)return-1;let E=t+s*n,M=o+f*n,w=c+l*n;Fr(i,E,M,w);let r=E-Vn.x,L=M-Vn.y,fe=w-Vn.z,X=Math.sqrt(r*r+L*L+fe*fe);return X>1e-6?_.set(r/X,L/X,fe/X):_.set(-s,-f,-l),n}function or(i,t,o,c,s,f,l,a,_,n){let E=i-l,M=t-a,w=o-_,r=E*c+M*s+w*f,L=E*E+M*M+w*w-n*n;if(L<=0)return 0;let fe=r*r-L;return fe<0||r>0?-1:-r-Math.sqrt(fe)}function j0(i,t,o,c,s,f,l){let a=l.bx-l.ax,_=l.by-l.ay,n=l.bz-l.az,E=i-l.ax,M=t-l.ay,w=o-l.az,r=a*a+_*_+n*n,L=a*c+_*s+n*f,fe=a*E+_*M+n*w,X=c*E+s*M+f*w,pe=E*E+M*M+w*w,Q=l.r;if(Fr(l,i,t,o),(i-Vn.x)**2+(t-Vn.y)**2+(o-Vn.z)**2<=Q*Q)return 0;let U=r-L*L;if(U>1e-9){let ke=r*X-fe*L,rt=r*pe-fe*fe-Q*Q*r,it=ke*ke-U*rt;if(it<0)return-1;let Dt=(-ke-Math.sqrt(it))/U,Ye=fe+Dt*L;if(Ye>0&&Ye<r)return Dt>=0?Dt:-1;let Wt=Ye<=0?l.ax:l.bx,Pt=Ye<=0?l.ay:l.by,Xt=Ye<=0?l.az:l.bz;return or(i,t,o,c,s,f,Wt,Pt,Xt,Q)}let Re=or(i,t,o,c,s,f,l.ax,l.ay,l.az,Q),Ce=or(i,t,o,c,s,f,l.bx,l.by,l.bz,Q);return Re<0?Ce:Ce<0?Re:Math.min(Re,Ce)}function rc(i){let t=Ml(i),o=[],c=[],s=new re,f=new re,l={t:-1,collider:null,normal:new re};return{list:o,hit:l,add(a){return o.push(a),t.insert(a),a},collide(a,_,n,E,M,w){s.set(a,_,n),t.query(s,E,c);let r=0;for(let L=0;L<c.length;L++){let fe=c[L];if(!fe.active||fe===w)continue;let X=Hr(fe,a,_,n,E,f);X>r&&(r=X,M.copy(f),l.collider=fe)}return r},raycast(a,_,n,E,M,w,r){l.t=-1,l.collider=null;let L=1/0,fe=i;for(let X=0;X<r;X+=fe){let pe=Math.min(r,X+fe),Q=(X+pe)*.5;s.set(a+E*Q,_+M*Q,n+w*Q),t.query(s,(pe-X)*.5+.01,c);for(let U=0;U<c.length;U++){let Re=c[U];if(!Re.active)continue;let Ce=As(Re,a,_,n,E,M,w,r,f);Ce>=0&&Ce<L&&(L=Ce,l.t=Ce,l.collider=Re,l.normal.copy(f))}if(L<=pe)break}return l.t>=0},near(a,_,n,E){t.query(a,_,c);let M=E;for(let w=0;w<c.length;w++){let r=c[w];if(!r.active)continue;let L=_+r.radius;r.position.distanceToSquared(a)<L*L&&(n[M++]=r)}return M},overlaps(a,_,n,E){s.set(a,_,n),t.query(s,E,c);for(let M=0;M<c.length;M++){let w=c[M];if(w.active&&Hr(w,a,_,n,E,f)>0)return!0}return!1},clear(){t.clear(),o.length=0}}}var Xn=(i,t,o,c)=>({t:ba,a:[i,t,o],r:c}),In=(i,t,o,c,s,f,l)=>({t:Ra,a:[i,t,o],b:[c,s,f],r:l}),Z0=(i,t,o,c,s,f,l,a)=>({t:Ts,a:[i,t,o],n:[c,s,f],R:l,r:a}),di=new re,ko=new re,Or=new re,s1=new Fi;function sc(i,t,o,c,s){for(let f=0;f<i.length;f++){let l=i[f];di.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t);let a;l.t===ba?a=Aa(di.x,di.y,di.z,l.r*o,c):l.t===Ra?(ko.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),a=K0(di.x,di.y,di.z,ko.x,ko.y,ko.z,l.r*o,c)):(Or.set(l.n[0],l.n[1],l.n[2]).transformDirection(t),a=Rs(di.x,di.y,di.z,Or.x,Or.y,Or.z,l.R*o,l.r*o,c)),s.push(a)}return s}var Sa=11844808,xo=9081502,Mo=4870748,Q0=1846362,Go=16766106,ir=8382207,So=16725032,$0=4259696,Vo=16742950;function lc(i){let t=new sn(i),o=new sn(i);t.add(Ft(7,7,124,10),{c:xo});for(let s of[-30,-18,18,30])t.add(Ft(9,9,4,10),{p:[0,s,0],c:Mo});t.add(zn(18,16,10),{c:Sa}),t.add(pi(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Go,g:2.4,j:0});for(let s of[-8.5,8.5])t.add(pi(16,.6,4,36),{p:[0,s,0],r:[Math.PI/2,0,0],c:Go,g:2,j:0});t.add(Ft(13,13,16,12),{p:[0,46,0],c:Sa}),t.add(pi(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Go,g:2.2,j:0}),t.add(pi(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:ir,g:1.8,j:0}),t.add(Bi(13,9,12),{p:[0,58.5,0],c:xo}),t.add(Ft(.6,.6,30,5),{p:[0,76,0],c:Mo}),t.add(Bi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:Sa}),t.add(zn(1.2,6,4),{p:[0,91.5,0],c:So,g:-5,j:0}),t.add(Ft(10,11,20,10),{p:[0,-48,0],c:Sa}),t.add(Bi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:xo}),t.add(pi(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Go,g:2,j:0});for(let s of[-1,1])t.add(et(44,4,4),{p:[s*32,-40,0],c:xo}),t.add(et(7,9,9),{p:[s*56,-40,0],c:Sa}),t.add(et(.6,5,5),{p:[s*59.8,-40,0],c:ir,g:1.6,j:0}),t.add(zn(.9,6,4),{p:[s*56,-34.6,0],c:s>0?$0:So,g:-4,j:0});for(let s of[-1,1]){t.add(et(2.4,2.4,74),{p:[0,32,s*44],c:Mo});for(let f=0;f<3;f++){let l=s*(21+f*22);t.add(et(32,.5,19),{p:[0,32,l],c:Q0,j:.15}),t.add(et(32.6,.7,.7),{p:[0,32,l-9.6],c:xo}),t.add(et(32.6,.7,.7),{p:[0,32,l+9.6],c:xo})}t.add(zn(.8,6,4),{p:[0,33.5,s*81],c:Go,g:-3.5,j:0})}for(let s=0;s<9;s++)t.add(et(.8,.8,.8),{p:[7.3,-27+s*6.6,0],c:s%2?ir:Go,g:-2.6,j:0});o.add(pi(62,5.6,8,72),{r:[Math.PI/2,0,0],c:Sa}),o.add(pi(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Go,g:2.3,j:0}),o.add(pi(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:ir,g:1.5,j:0});for(let s=0;s<4;s++){let f=s*Math.PI/2;o.add(Ft(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:xo})}for(let s=0;s<12;s++){let f=s*rn/12+.26;o.add(et(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:s%3?xo:Mo}),o.add(zn(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:s%2?So:ir,g:-3,j:0})}let c=[In(0,-66,0,0,62,0,10),Xn(0,0,0,19),Xn(0,47,0,14),Xn(0,-50,0,12),In(-60,-40,0,60,-40,0,5),In(0,32,-78,0,32,-12,10),In(0,32,12,0,32,78,10),Z0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:o.build(),colliders:c,radius:100}}function cc(i){let t=new sn(i),o=5922664,c=4541010,s=3027512,f=9054756,l=3814964,a=(M,w,r,L,fe,X)=>t.add(Ft(L,r,w-M,6),{p:[0,0,(M+w)/2],r:[Math.PI/2,0,0],s:[1,1,fe],c:X});a(-150,-95,5,15,.55,o),a(-95,-16,15,24,.58,o),t.add(et(6,6,120),{p:[0,12,-80],c}),t.add(et(46,2,40),{p:[0,-2,-45],c}),t.add(et(48,.8,4),{p:[0,-.6,-64],c:f});for(let M of[-118,-70,-38]){t.add(et(8,3,8),{p:[0,16,M],c:s}),t.add(Ft(3.6,4,3,8),{p:[0,19,M],c});for(let w of[-1,1])t.add(Ft(.6,.6,12,5),{p:[w*1.4,19.6,M-6],r:[Math.PI/2+(M===-70?.25:0),0,0],c:s})}for(let M=0;M<10;M++){let w=-140+i()*120,r=i()<.5?-1:1;t.add(et(2+i()*3,1.5+i()*2,2+i()*4),{p:[r*(6+(w+150)*.12),(i()-.3)*8,w],c:Vo,g:2.6+i()*1.5,j:0})}for(let M=0;M<5;M++)t.add(pi(19-M*1.2,.7,4,10,Math.PI*(.9+i()*.4)),{p:[0,0,-14+M*2.2],r:[0,0,i()*2],s:[1,.62,1],c:l});t.add(et(10,6,6),{p:[3,-2,-13],c:Vo,g:3.4,j:0}),t.add(zn(1.1,6,4),{p:[0,8,-150],c:So,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),a(0,108,24,26,.6,o),t.add(et(54,2.2,46),{p:[0,-3,50],c}),t.add(et(56,.9,4),{p:[0,-1.6,30],c:f}),t.add(et(13,22,18),{p:[0,22,66],c}),t.add(et(20,5,11),{p:[0,34,64],c:o}),t.add(et(18,1.1,.4),{p:[0,34.6,58.4],c:Go,g:1.1,j:0}),t.add(Ft(.5,.5,14,5),{p:[4,43,66],c:s}),t.add(zn(.9,6,4),{p:[4,50.5,66],c:So,g:-4.5,j:0});for(let[M,w,r]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(Ft(8,7,14,10),{p:[M,w,113],r:[Math.PI/2,0,0],c:s}),t.add(Ft(5.6,5.6,.6,10),{p:[M,w,120.2],r:[Math.PI/2,0,0],c:r?5943551:1711136,g:r?1.4:0,j:0});for(let M=0;M<6;M++)t.add(et(2.5,2,3),{p:[(i()-.5)*40,6+i()*8,10+i()*90],c:Vo,g:2.4+i(),j:0});for(let M=0;M<4;M++)t.add(pi(21-M*1.4,.8,4,10,Math.PI*(.8+i()*.5)),{p:[0,0,1+M*2],r:[0,0,1+i()*2],s:[1,.6,1],c:l});let _=t.baseMatrix(new Fi);t.clearBase();let n=[In(0,0,-146,0,0,-95,9),In(0,0,-95,0,0,-18,17),Xn(0,14,-80,8)],E=[In(0,0,4,0,0,106,19),Xn(0,24,66,13),Xn(0,2,114,15)];return J0(E,_,n),{hull:t.build(),colliders:n,radius:160}}function J0(i,t,o){for(let c of i)di.set(c.a[0],c.a[1],c.a[2]).applyMatrix4(t),c.t===ba?o.push(Xn(di.x,di.y,di.z,c.r)):(ko.set(c.b[0],c.b[1],c.b[2]).applyMatrix4(t),o.push(In(di.x,di.y,di.z,ko.x,ko.y,ko.z,c.r)))}function fc(i,t,o,c,s,f){let l=Math.floor(t()*6);i.setBase([o,c,s],[t()*rn,t()*rn,t()*rn],f);let a=[xo,Mo,5922664,6965818][Math.floor(t()*4)],_;switch(l){case 0:i.add(et(14,.9,8),{c:a}),i.add(et(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),_=7.5;break;case 1:i.add(et(1.4,1.4,24),{c:Mo}),i.add(et(1.4,1.4,24),{p:[4,0,0],c:Mo});for(let n=-2;n<=2;n++)i.add(et(4,.6,.6),{p:[2,0,n*5],r:[0,.6,0],c:Mo});_=12;break;case 2:i.add(et(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),i.add(et(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),_=7.5;break;case 3:i.add(Ta(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),_=4.5;break;case 4:i.add(Ft(2.2,2.2,12,8),{c:a}),i.add(Ft(2.5,2.5,1,8),{p:[0,4,0],c:Mo}),_=6.5;break;default:i.add(et(8,5,8),{c:a}),i.add(et(3,2,3),{p:[1,2.8,1],c:Vo,g:2.6,j:0}),_=6;break}return i.clearBase(),_*f}function uc(i,t=45){let o=new sn(i),c=new sn(i),s=9214122,f=3818064,l=7334143;o.add(pi(t,3,10,80),{c:s}),o.add(pi(t+3.3,1,6,80),{c:f}),o.add(pi(t-2.7,.5,4,80),{c:l,g:2.6,j:0});for(let a=0;a<12;a++){let _=a*rn/12,n=Math.cos(_),E=Math.sin(_);o.add(et(7,9,10),{p:[n*t,E*t,0],r:[0,0,_],c:a%3===0?12897496:s}),o.add(et(.6,7.6,10.5),{p:[n*(t+3.6),E*(t+3.6),0],r:[0,0,_],c:l,g:2.3,j:0})}for(let a=0;a<4;a++){let _=a*rn/4+rn/8,n=Math.cos(_),E=Math.sin(_);o.add(et(16,4,4),{p:[n*(t+10),E*(t+10),0],r:[0,0,_],c:f}),o.add(Bi(3.2,7,6),{p:[n*(t+17),E*(t+17),0],r:[0,0,_-Math.PI/2],c:s}),o.add(zn(1.6,8,6),{p:[n*(t+21),E*(t+21),0],c:l,g:4,j:0})}c.add(pi(t-5.5,.6,4,72),{c:l,g:3,j:0});for(let a=0;a<24;a++){let _=a*rn/24,n=Math.cos(_),E=Math.sin(_);c.add(et(2.2,.8,.8),{p:[n*(t-5.5),E*(t-5.5),0],r:[0,0,_],c:a%2?16777215:l,g:2.5,j:0})}return{frame:o.build(),inner:c.build(),R:t,innerR:t-3}}function l1(i){let t=new sn(i),o=6287584;t.add(Ft(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(Ft(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(pi(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.6,j:0}),t.add(pi(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.2,j:0});for(let c=0;c<6;c++){let s=c*rn/6+rn/12,f=Math.cos(s),l=Math.sin(s);t.add(et(.6,.6,.6),{p:[f*7.9,1.25,l*7.9],c:o,g:-3,j:0}),t.add(et(1.6,.2,.5),{p:[f*5,1.32,l*5],r:[0,-s,0],c:o,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function ep(i,t){let o=new sn(i),c=t.concrete;o.add(et(12,3.8,9),{p:[0,1.6,0],c}),o.add(et(13,.9,10),{p:[0,3.9,0],c:5591626}),o.add(et(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c}),o.add(et(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),o.add(et(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),o.add(Ft(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),o.add(et(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:So,g:-3,j:0}),o.add(Ft(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let s=0;s<4;s++)o.add(et(1.6,.7,1),{p:[-6.6+s*1.5*(s%2?1:.6),.35,5.6+s%2*.3],r:[0,i()*.4,0],c:t.sandbags,j:.12});return{geometry:o.build(),colliders:[Xn(-3,1.6,0,5.3),Xn(3,1.6,0,5.3)]}}function tp(i){let t=new sn(i),o=6179390;return t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:o}),t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:o}),t.add(et(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[Xn(0,1.2,0,2)]}}function np(i,t){let o=new sn(i);for(let c=0;c<2;c++)for(let s=0;s<5-c;s++){let f=-3.4+s*1.7+c*.85,l=Math.abs(f)*Math.abs(f)*.06;o.add(et(1.65,.72,.95),{p:[f,.36+c*.7,l],r:[0,-f*.12+(i()-.5)*.15,(i()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:o.build(),colliders:[Xn(-2.6,.7,.4,1.3),Xn(0,.7,0,1.3),Xn(2.6,.7,.4,1.3)]}}function ip(i){let t=new sn(i),o=4078132,c=2762532,s=5917242;t.add(et(4.2,1.6,7),{p:[0,1.4,0],c:o}),t.add(et(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:o});for(let f of[-1,1]){t.add(et(1.1,1.3,7.6),{p:[f*2.5,.7,0],c});for(let l=0;l<4;l++)t.add(Ft(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+l*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(Ft(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:s}),t.add(Ft(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c}),t.add(et(.8,.5,.8),{p:[-1,2.2,2.4],c:Vo,g:1.6,j:0}),t.add(et(.5,.4,.6),{p:[1.4,2.1,-1.5],c:Vo,g:1.2,j:0}),{geometry:t.build(),colliders:[Xn(0,1.6,-1.8,2.8),Xn(0,1.6,1.8,2.8)]}}function op(i){let t=new sn(i),o=6975094,c=4869718,s=2788040;t.add(Ft(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:o}),t.add(Bi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c}),t.add(et(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c}),t.add(et(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c}),t.add(et(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:o}),t.add(et(17,.6,1.2),{p:[0,2.8,-6],c:s}),t.add(et(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(pi(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+i()],s:[1,.64,1],c:3814964});return t.add(et(3,2,2.4),{p:[2.5,2.4,4],c:Vo,g:2.6,j:0}),t.add(et(2,1.4,2),{p:[-3.5,1,20],c:Vo,g:3,j:0}),t.add(zn(.6,6,4),{p:[0,12,21],c:So,g:-4,j:0}),{geometry:t.build(),colliders:[In(0,.5,-30,0,.5,-6,5.6),In(0,.5,-6,0,.5,23,7.5),In(-18,-1.2,8,8,-1.2,8,3.2)]}}function ap(i){let t=new sn(i),o=7238264,c=4869716,s=34;for(let f=0;f<4;f++){let l=f*rn/4+rn/8,a=Math.cos(l),_=Math.sin(l);t.add(Ft(.22,.3,s,4),{p:[a*1.2,s/2,_*1.2],r:[_*.06,0,-a*.06],c:o})}for(let f=3;f<s-2;f+=4.5){let l=2.6-f*.035;t.add(et(l*1.9,.18,.18),{p:[0,f,l*.95*.72],c}),t.add(et(l*1.9,.18,.18),{p:[0,f,-l*.95*.72],c}),t.add(et(.18,.18,l*1.9),{p:[l*.95*.72,f,0],c}),t.add(et(.18,.18,l*1.9),{p:[-l*.95*.72,f,0],c})}return t.add(Bi(2.6,1.1,10),{p:[1.8,s*.72,0],r:[0,0,-1.9],c:13685976}),t.add(Bi(1.8,.8,10),{p:[-1.5,s*.55,.6],r:[.3,0,1.8],c:13685976}),t.add(et(2.2,1.6,2.2),{p:[0,1,0],c}),t.add(Ft(.12,.12,6,4),{p:[0,s+3,0],c:o}),t.add(zn(.55,6,4),{p:[0,s+6.2,0],c:So,g:-5,j:0}),t.add(zn(.35,6,4),{p:[1.1,s*.5,1.1],c:So,g:-3.5,j:0}),{geometry:t.build(),colliders:[In(0,0,0,0,s+5,0,1.9)]}}function rp(i){let t=new sn(i),o=14725152,c=1973790;t.add(Ft(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(zn(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(Ft(2.26,2.26,.6,12,!0),{p:[0,2,0],c:o}),t.add(Ft(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c}),t.add(Ft(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:o}),t.add(Ft(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(zn(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let s=0;s<4;s++){let f=s*rn/4+.4;t.add(et(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[In(0,1.9,0,0,4.6,0,2.4)]}}function sp(i,t){let o=new sn(i);return o.add(Ta(Math.floor(i()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:o.build(),colliders:[Xn(0,.35,0,.82)]}}function lp(i,t){let o=new sn(i),c=0,s=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let l=2.6-f*.45,a=3.4+i()*1.4;o.add(Ta(Math.floor(i()*1e6),0,{sy:1}),{p:[0,c+a/2,0],s:[l,a*.62,l],c:s[f],j:.08}),c+=a*.92}return o.add(Ta(Math.floor(i()*1e6),0),{p:[.3,c+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:o.build(),colliders:[In(0,0,0,0,c,0,2.2),Xn(.3,c+.8,0,3)]}}function cp(i,t){let o=new sn(i),c=5929530,s=4876850;o.add(Ft(.55,.7,6.5,7),{p:[0,3.25,0],c}),o.add(zn(.55,7,4),{p:[0,6.5,0],c});for(let[f,l,a]of[[1,2.6,2.4],[-1,3.6,1.8]])o.add(Ft(.36,.36,1.4,6),{p:[f*.9,l,0],r:[0,0,Math.PI/2],c:s}),o.add(Ft(.36,.4,a,6),{p:[f*1.55,l+a/2,0],c:s}),o.add(zn(.28,6,4),{p:[f*1.55,l+a+.1,0],c:t.accent,g:1.6,j:0});return o.add(zn(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:o.build(),colliders:[In(0,0,0,0,6.5,0,.9)]}}function fp(i){let t=new sn(i),o=4+Math.floor(i()*3);for(let c=0;c<o;c++){let s=c*rn/o+i(),f=c===0?0:.25+i()*.35,l=c===0?11:5+i()*5,a=c===0?1.6:.8+i()*.6;t.add(Bi(a,l,5),{p:[Math.cos(s)*(c?1.4:0),l/2-.3,Math.sin(s)*(c?1.4:0)],r:[Math.sin(s)*f,i()*rn,-Math.cos(s)*f],c:i()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[In(0,0,0,0,9,0,1.6)]}}function up(i){let t=new sn(i);t.add(Ft(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let o=0;o<4;o++){let c=3.4-o*.7,s=3+o*2.4;t.add(Bi(c,3.6,7),{p:[0,s+1.8,0],r:[0,i(),0],c:2381898}),t.add(Bi(c*.82,1.3,7),{p:[0,s+3,0],r:[0,i(),0],c:15660280})}return{geometry:t.build(),colliders:[In(0,0,0,0,12,0,1.4)]}}function dp(i){let t=new sn(i),o=5+Math.floor(i()*4),c=0;for(let s=0;s<o;s++){let f=i()*rn,l=s===0?0:1.2+i()*1.6,a=3+i()*7;c=Math.max(c,a),t.add(Ft(.85,.9,a,6),{p:[Math.cos(f)*l,a/2,Math.sin(f)*l],c:i()<.5?2367518:3156520,j:.1})}return t.add(et(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,i()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[In(0,0,0,0,c,0,2.4)]}}function pp(i){let t=new sn(i);t.add(Ft(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(Ft(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let o=0;o<5;o++){let c=i()*rn;t.add(et(.25,.2,2.4),{p:[Math.cos(c)*2.4,1.5,Math.sin(c)*2.4],r:[.6,-c,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[Xn(0,1.2,0,3.2)]}}function hp(i,t){let o=new sn(i),c=5916214,s=t.foliage,f=4104288,l=t.accent,a=26;o.add(Ft(1.3,2.4,a,7,!0),{p:[0,a/2,0],c});for(let _=0;_<3;_++){let n=_*rn/3+i();o.add(Bi(1.1,6,5),{p:[Math.cos(n)*2.2,1.6,Math.sin(n)*2.2],r:[Math.sin(n)*1,0,-Math.cos(n)*1],c})}for(let _=0;_<3;_++){let n=_*rn/3+i(),E=Math.cos(n),M=Math.sin(n),w=a-6+_*2.5;o.add(Ft(.4,.6,7,5,!0),{p:[E*3,w,M*3],r:[M*.9,0,-E*.9],c}),o.add(zn(5.5-_*.6,8,4),{p:[E*5.6,w+3,M*5.6],s:[1,.36,1],c:_%2?f:s,j:.1});for(let r=0;r<2;r++)o.add(nc(.5,0),{p:[E*5.6+(i()-.5)*6,w+1.2,M*5.6+(i()-.5)*6],c:l,g:2.2,j:0})}return o.add(zn(8,9,4),{p:[0,a+2,0],s:[1,.34,1],c:s,j:.1}),o.add(zn(5,8,4),{p:[.8,a+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:o.build(),colliders:[In(0,0,0,0,a,0,2.6),Xn(0,a+2.5,0,8.5)]}}function mp(i){let t=new sn(i),o=7+Math.floor(i()*3);for(let c=0;c<o;c++){let s=c*rn/o+i()*.4,f=Math.cos(s),l=Math.sin(s),a=2.2+i()*1.2;t.add(et(.7,.08,a),{p:[f*a*.45,.6+i()*.3,l*a*.45],r:[.5,-s+Math.PI/2,0],c:i()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function gp(i,t){let o=new sn(i),c=7;o.add(Ft(.7,1.1,c,7),{p:[0,c/2,0],c:14209216}),o.add(zn(4.6,12,5,0),{p:[0,c,0],s:[1,.42,1],c:11553440,j:.1}),o.add(Ft(4.1,4.1,.25,12),{p:[0,c-.25,0],c:t.accent,g:1.4,j:0});for(let s=0;s<6;s++){let f=i()*rn,l=i()*3;o.add(zn(.35,5,3),{p:[Math.cos(f)*l,c+1.75,Math.sin(f)*l],c:15786224})}return{geometry:o.build(),colliders:[In(0,0,0,0,c,0,1.2),Xn(0,c+.5,0,4.4)]}}function _p(i){let t=new sn(i),o=9071174,c=0,s=0,f=.12+i()*.18,l=6,a=2.4;for(let _=0;_<l;_++){let n=f*(1+_*.35);t.add(Ft(.36-_*.025,.42-_*.025,a,6,!0),{p:[c+Math.sin(n)*a/2,s+Math.cos(n)*a/2,0],r:[0,0,-n],c:_%2?o:8019004}),c+=Math.sin(n)*a,s+=Math.cos(n)*a}for(let _=0;_<8;_++){let n=_*rn/8+i()*.3;t.add(et(5.6,.1,1.1),{p:[c+Math.cos(n)*2.6,s-.6,Math.sin(n)*2.6],r:[0,-n,-.42],c:_%2?4102706:3046954})}for(let _=0;_<3;_++)t.add(nc(.34,0),{p:[c+(i()-.5)*.8,s-.5,(i()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[In(0,0,0,c,s,0,.9)]}}function vp(i,t){let o=new sn(i),c=4+Math.floor(i()*4),s=[11563263,7399679,14708944,10125567],f=0;for(let l=0;l<c;l++){let a=l*rn/c+i(),_=l===0?.05:.3+i()*.4,n=l===0?7+i()*3:2.5+i()*4,E=l===0?1.1:.5+i()*.4,M=Math.cos(a),w=Math.sin(a),r=s[Math.floor(i()*s.length)],L=w*_,fe=-M*_;ia.setFromEuler(Ss.set(L,0,fe)),oo.set(0,1,0).applyQuaternion(ia);let X=M*(l?.9:0),pe=w*(l?.9:0);o.add(Ft(E,E*1.05,n,6),{p:[X+oo.x*n/2,oo.y*n/2-.2,pe+oo.z*n/2],r:[L,0,fe],c:r,g:.35,j:.12}),o.add(Bi(E,E*2.2,6),{p:[X+oo.x*(n+E*1.1),oo.y*(n+E*1.1)-.2,pe+oo.z*(n+E*1.1)],r:[L,0,fe],c:r,g:1.6,j:0}),f=Math.max(f,n)}return{geometry:o.build(),colliders:[In(0,0,0,0,f*.8,0,1.6)]}}function Ep(i){let t=new sn(i),o=40;t.add(Ft(3.2,3.8,o,6),{p:[0,o/2,0],c:9067224,g:.22,j:.1}),t.add(Bi(3.2,8,6),{p:[0,o+4,0],c:13148415,g:1.8,j:0});for(let c=0;c<3;c++){let s=c*rn/3+i(),f=Math.cos(s),l=Math.sin(s),a=10+i()*10;t.add(Ft(1.3,1.5,a,6),{p:[f*3.4,a/2-.5,l*3.4],r:[l*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[In(0,0,0,0,o+6,0,3.8)]}}var c1={bunker:{build:ep,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:tp,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:np,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:ip,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:op,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:ap,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:rp,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:sp,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:lp,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:cp,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:fp,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:up,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:dp,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:pp,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:hp,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:mp,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:gp,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:_p,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:vp,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:Ep,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ni=Math.PI*2,Ci=700,xp=1800,oa=2500,dc=45,Br=()=>typeof performance<"u"?performance.now():Date.now(),ys=null,ar=192,Vr=96,Ca=new re(.28,.92,-.27).normalize();function Mp(){let i=new Uint8Array(ar*Vr*4);for(let t=0;t<Vr;t++){let o=(t+.5)/Vr*Math.PI,c=Math.sin(o),s=-Math.cos(o);for(let f=0;f<ar;f++){let l=(f+.5)/ar*ni,a=-Math.cos(l)*c,_=Math.sin(l)*c,n=a*Ca.x+s*Ca.y+_*Ca.z,E=Math.exp(-n*n*9),M=Tr(a*2.1+3.7,s*2.1,_*2.1,4),w=Tr(a*3.3+11,s*3.3+7,_*3.3,3),r=Tr(a*5.5-4,s*5.5,_*5.5+9,2),L=(t*ar+f)*4;i[L]=Math.min(255,(br(.44,.74,M)*(.45+.75*E)+E*.12)*255),i[L+1]=br(.5,.74,w)*255,i[L+2]=br(.5,.68,r)*E*255,i[L+3]=255}}return i}var ya=null;function Sp(){if(!ya){let t=Yi(14580241),o=64;ya=new Uint8Array(o*o*4);for(let c=0;c<o*o;c++){let s=(t()*.7+t()*.3)*255;ya[c*4]=s,ya[c*4+1]=t()*255,ya[c*4+3]=255}}let i=new ha(ya,64,64,da,ua);return i.wrapS=i.wrapT=ca,i.magFilter=fa,i.minFilter=Ba,i.generateMipmaps=!0,i.colorSpace=pa,i.needsUpdate=!0,i}var zr=i=>[i>>16&255,i>>8&255,i&255],uo=i=>i?i.map(([t,o])=>[t,zr(o)]):void 0,Gr=new re,ws=new re,St=new re,wa=new re,v1=new Un,pc=new Fi,kr=new Je,Tp=new re(0,0,1);function E1(i,t){t=t||{};let o=Br(),c=fo[t.envId]?t.envId:"desert",s=t.env||fo[c],f=!!t.belt,l=((t.seed|0)>>>0^Ea("space:"+(t.index||0)))>>>0,a=Yi(l),_=!!(i&&i.isPhone),n=t.starColor&&t.starColor.isColor?t.starColor.clone():new Je(1,.92,.8),E=new $i;E.name="world:space";let M=[],w=[],r=[],L=[],fe=i&&i.camera&&i.camera.far?i.camera.far:3e4,X=Math.max(7e3,Math.min(2e4,fe*.66)),pe=a()*ni,Q=N=>N.applyAxisAngle(al.DEFAULT_UP,pe),U=f?2600:Ci,Re=Q(f?new re(-.35,-.28,-1).setLength(9e3):new re(0,-160,-1790).setLength(xp)),Ce=Q(new re(170,90,640)),ke=Q(new re(.88+(a()-.5)*.3,.36+(a()-.5)*.3,.22+(a()-.5)*.3).normalize()),rt=80+a()*40,it=Q(new re(.85,.48+(a()-.5)*.3,.25).normalize().multiplyScalar(U+560)).add(Re),Dt=new re().subVectors(Re,Ce).normalize(),Ye=new ll(n,3.1);Ye.position.copy(ke).multiplyScalar(1e3),Ye.target.position.set(0,0,0);let Wt=n.clone().lerp(new Je(6979839),.6),Pt=new Je(2363930),Xt=new sl(Wt,Pt,.42);E.add(Ye,Ye.target,Xt);let Ge=new $i;Ge.name="sky";let ue=new $i;ue.quaternion.setFromEuler(new zi(a()*ni,a()*ni,a()*ni)),Ge.add(ue),E.add(Ge);{ys||(ys=Mp());let N=new ha(ys,ar,Vr,da,ua);N.wrapS=ca,N.magFilter=N.minFilter=fa,N.colorSpace=pa,N.needsUpdate=!0,r.push(N);let $=(()=>{let J={};return n.getHSL(J),J.h})(),ae=new Je().setHSL(($+.55+a()*.15)%1,.75,.42),ee=new Je().setHSL(($+.85+a()*.2)%1,.65,.36),Ae=new no({side:$r,depthWrite:!1,fog:!1}),Fe=ta(N,co());Ae.colorNode=gn(.0025,.003,.009).add(gn(ae.r,ae.g,ae.b).mul(Fe.r.mul(.34))).add(gn(ee.r,ee.g,ee.b).mul(Fe.g.mul(.2))).mul(Rn(1).sub(Fe.b.mul(.7)));let F=new eo(X,48,24),O=new Cn(F,Ae);O.renderOrder=20,O.frustumCulled=!1,O.name="nebula",ue.add(O),M.push(F),w.push(Ae)}{let N=_?1300:2e3,$=X*.9,ae=new Float32Array(N*4),ee=new Float32Array(N*4);for(let me=0;me<N;){let Se=a()*2-1,V=a()*ni,Te=Math.sqrt(1-Se*Se),ht=Te*Math.cos(V),gt=Se,dt=Te*Math.sin(V),R=ht*Ca.x+gt*Ca.y+dt*Ca.z;if(a()>.3+.7*Math.exp(-R*R*12))continue;let A=a()<.045,y=me*4;ae[y]=ht*$,ae[y+1]=gt*$,ae[y+2]=dt*$,ae[y+3]=$*.0034*(A?1.7+a()*.8:.55+a()*.9),kr.setHSL(.55+a()*.17-(a()<.25?.5:0),.2+a()*.45,.8).multiplyScalar(A?3+a()*2:.35+a()*.9),ee[y]=kr.r,ee[y+1]=kr.g,ee[y+2]=kr.b,ee[y+3]=a(),me++}let Ae=Za(new Do(ae,4)),Fe=Za(new Do(ee,4)),F=new $a({transparent:!0,depthWrite:!1,blending:Bn,fog:!1});F.positionNode=Ae.xyz,F.scaleNode=Ae.w;let O=co().sub(.5).length().mul(2);F.colorNode=Fe.rgb.mul(gi(to.mul(2.2).add(Fe.a.mul(60))).mul(.15).add(.85)),F.opacityNode=Rn(1).sub(yi(0,1,O)).pow(2);let J=new Ga(F);J.count=N,J.frustumCulled=!1,J.renderOrder=15,J.name="stars",ue.add(J),w.push(F)}{let N=new $a({transparent:!0,depthWrite:!1,blending:Bn,fog:!1}),$=co().sub(.5).mul(2),ae=$.length(),ee=Rn(1).sub(yi(.035,.06,ae)),Ae=Er(ae.mul(-9)).mul(1.7).add(Er(ae.mul(-3.2)).mul(.32)),Fe=Jo(gi(Ya($.y,$.x).mul(3))).pow(28).mul(Er(ae.mul(-5))).mul(.55),F=n,O=n.clone().lerp(new Je(1,1,1),.65);N.colorNode=gn(O.r,O.g,O.b).mul(ee.mul(9)).add(gn(F.r,F.g,F.b).mul(Ae.add(Fe))),N.opacityNode=Rn(1);let J=new Ga(N);J.position.copy(ke).multiplyScalar(X*.8),J.scale.setScalar(X*.5),J.frustumCulled=!1,J.renderOrder=16,J.name="sun",Ge.add(J),w.push(N)}let nt=s.planetLook,ut=vn(ke.clone()),Bt=gl({scene:E,uSunDir:ut,isPhone:_}),k=l>>>5&1,ne=t.key||"frontier-"+c+"-"+k,ve=(N,$,ae)=>{let ee=new Je().setHSL((N%1+1)%1,$,ae);return[ee.r*255,ee.g*255,ee.b*255]},P=a(),Pe=f?{key:ne+":giant",name:"GIANT",type:"gas",paint:"gas",r:U,seed:40+l%50,stops:[[0,ve(t.tint||0,.4,.28)],[.3,ve((t.tint||0)+.05,.42,.52)],[.55,ve((t.tint||0)+.09,.3,.8)],[.8,ve((t.tint||0)-.03,.45,.42)],[1,ve(t.tint||0,.3,.84)]],turb:.14,freq:11,detail:.45,tilt:.25+P*.3,spin:.006,atmo:{c:ve(t.tint||0,.6,.7).map(N=>N/255),p:3,s:.9,k:1.025},ring:"saturn",gap:60,ringColors:[ve((t.tint||0)+.05,.25,.55),ve((t.tint||0)+.08,.2,.85)]}:{key:ne+":planet",name:t.planetName||"PLANET",type:"rocky",paint:nt.paint,r:Ci,seed:7+k*31+Ea(c)%40,tilt:.2+P*.35,spin:.004,stops:uo(nt.stops),ocean:uo(nt.ocean),land:uo(nt.land),desert:nt.desert!==void 0?zr(nt.desert):void 0,sea:nt.sea,clouds:!!nt.clouds,atmo:nt.atmo,moons:[{r:rt,stops:uo(nt.moon)}]},ie=Bt.create(Pe,{x:1,y:0});ie.group.position.copy(Re),Bt.runBakes(_?320:400);let _t=[],je=null,Ke=null;if(ie.group.traverse(N=>{if(!N.isMesh)return;N.material&&N.material.map&&_t.push(N.material.map);let $=N.geometry&&N.geometry.parameters?N.geometry.parameters.radius:0;!f&&Math.abs($-Ci)<.001&&N.material&&N.material.map?je=N:!f&&Math.abs($-rt)<.001&&(Ke=N)}),Ke&&Ke.position.subVectors(it,Re),je){let N=Sp();r.push(N);let $=new Qa({roughness:1,metalness:0}),ae=ta(je.material.map,co()),ee=ta(N,co().mul(Xa(96,48))).r.mul(.6).add(ta(N,co().mul(Xa(331,165))).g.mul(.4));if($.colorNode=ae.rgb.mul(ee.mul(.42).add(.79)),nt.emissive){let Ae=nt.emissive;$.emissiveNode=ae.rgb.mul(ae.rgb).mul(gn(Ae[0],Ae[1],Ae[2]).mul(1.6))}je.material=$,w.push($)}let Ve=[];{let N=Yi((l^189562133)>>>0),$=Re.clone().normalize(),ae=[],ee=Object.keys(fo).filter(F=>F!==c);for(let F=ee.length-1;F>0;F--){let O=Math.floor(N()*(F+1)),J=ee[F];ee[F]=ee[O],ee[O]=J}let Ae=Array.isArray(t.backdrops)&&t.backdrops.length?t.backdrops:null,Fe=Ae?Math.min(Ae.length,_?3:4):_?3:4;for(let F=0;F<Fe;F++){let O=null;for(let V=0;V<60&&!O;V++){let Te=N()*ni,ht=(N()-.5)*.9,gt=Math.sqrt(1-ht*ht),dt=new re(Math.cos(Te)*gt,ht,Math.sin(Te)*gt);dt.dot($)>Math.cos(.75)||dt.dot(ke)>Math.cos(.45)||ae.some(R=>R.dot(dt)>Math.cos(.6))||(O=dt)}if(!O)continue;ae.push(O);let J,me;if(Ae){let V=Ae[F],Te=V.look;J={key:"frontier-bg-"+V.id,name:V.name,type:"rocky",paint:Te.paint,r:V.r||500,seed:11+Ea(V.id)%50,tilt:N()*.5,spin:.012,stops:uo(Te.stops),ocean:uo(Te.ocean),land:uo(Te.land),desert:Te.desert!==void 0?zr(Te.desert):void 0,sea:Te.sea,clouds:!!Te.clouds&&!_,atmo:Te.atmo},me=4800+N()*2800}else if(F===0){let V=N(),Te=(ht,gt,dt)=>{let R=new Je().setHSL((ht%1+1)%1,gt,dt);return[R.r*255,R.g*255,R.b*255]};J={key:"frontier-bg-gas-"+l%7,name:"GIANT",type:"gas",paint:"gas",r:900+N()*300,seed:N()*100,stops:[[0,Te(V,.45,.3)],[.3,Te(V+.04,.45,.55)],[.55,Te(V+.08,.35,.82)],[.8,Te(V-.03,.5,.45)],[1,Te(V,.3,.85)]],turb:.1+N()*.08,freq:9+N()*6,detail:.45,tilt:.2+N()*.4,spin:.01,atmo:{c:Te(V,.6,.7).map(ht=>ht/255),p:3,s:.9,k:1.025},ring:N()<.65?"saturn":"uranus",gap:60,ringColors:[Te(V+.05,.25,.55),Te(V+.08,.2,.85)]},me=8200+N()*1200}else{let V=ee[(F-1)%ee.length],Te=fo[V].planetLook;J={key:"frontier-bg-"+V,name:fo[V].name,type:"rocky",paint:Te.paint,r:380+N()*320,seed:11+Ea(V)%50,tilt:N()*.5,spin:.012,stops:uo(Te.stops),ocean:uo(Te.ocean),land:uo(Te.land),desert:Te.desert!==void 0?zr(Te.desert):void 0,sea:Te.sea,clouds:!!Te.clouds&&!_,atmo:Te.atmo},me=4600+N()*2600}let Se=Bt.create(J,{x:1,y:0});Se.group.position.copy(O).multiplyScalar(me),Se.group.traverse(V=>{V.isMesh&&V.material&&V.material.map&&_t.push(V.material.map)}),Ve.push(Se)}}let we={position:Re,radius:Ci,name:t.planetName||Pe.name,envId:c},Zt=Aa(Re.x,Re.y,Re.z,Ci,null),Ze=Aa(it.x,it.y,it.z,rt*.98,null),Lt=f?[]:[Zt,Ze],ot=Br(),Mt=rc(64),Rt=[];if(f){let $=a()*ni;for(let ae=0;ae<8;ae++){let ee=ae/7*2-1,Ae=Q(new re(ee*1700,Math.sin(ee*2.2+$)*90,-380-ee*ee*320+(a()-.5)*120)),Fe=250+a()*80;if(Ae.distanceTo(Ce)<Fe+220)continue;let F=new Un().setFromEuler(new zi((a()-.5)*.25,a()*ni,(a()-.5)*.25));Rt.push({center:Ae,radius:Fe,flat:.22+a()*.08,q:F})}}else{let N=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],$=a()<.6?3:2,ae=[0,1,a()<.5?2:3];for(let ee=0;ee<$;ee++){let Ae=N[ae[ee]];for(let Fe=0;Fe<20;Fe++){let F=Q(new re(Ae[0]+(a()-.5)*300,Ae[1]+(a()-.5)*200,Ae[2]+(a()-.5)*300)),O=Ae[3]*(.85+a()*.3);if(F.length()+O*.5>oa-200||F.distanceTo(Ce)<O+260||F.distanceTo(Re)<Ci+O+180)continue;St.subVectors(Re,Ce);let J=St.length();St.multiplyScalar(1/J);let me=Math.max(0,Math.min(J,wa.subVectors(F,Ce).dot(St)));if(wa.copy(Ce).addScaledVector(St,me).distanceTo(F)<O+200||Rt.some(V=>V.center.distanceTo(F)<V.radius+O+150))continue;let Se=new Un().setFromEuler(new zi((a()-.5)*1.2,a()*ni,(a()-.5)*1.2));Rt.push({center:F,radius:O,flat:.32+a()*.2,q:Se});break}}}let q=4,he=2,He=[],le=f?[t.tint||.07,.3]:{desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[c]||[.07,.2];function Xe(N,$,ae,ee,Ae){if(Mt.overlaps(N,$,ae,ee*.95+4)||St.set(N,$,ae).distanceTo(Ce)<ee+120)return!1;let Fe={kind:"asteroid",position:new re(N,$,ae),r:ee,size:ee,hp:ee*7,alive:!0,destructible:ee<12,variant:Ae?q+Math.floor(a()*he):Math.floor(a()*q),pool:null,idx:-1,color:new Je,collider:null,q:new Un().setFromEuler(new zi(a()*ni,a()*ni,a()*ni)),axis:new re(a()-.5,a()-.5,a()-.5).normalize(),rate:(.06+a()*.32)*Math.min(1,14/ee)*(a()<.5?-1:1)};return a()<.12?Fe.color.setHSL(le[0]+(a()-.5)*.05,le[1]+.15,.36+a()*.2):Fe.color.setHSL(.06+a()*.05,.06+a()*.16,.26+a()*.26),Fe.collider=Mt.add(Aa(N,$,ae,ee*.86,Fe)),He.push(Fe),!0}{let N=f?_?50:70:_?72:96;for(let $ of Rt){let ae=2+(a()<.5?1:0);for(let ee=0,Ae=0;ee<ae&&Ae<40;Ae++)St.set((a()-.5)*1.1,(a()-.5)*1.1*$.flat,(a()-.5)*1.1).multiplyScalar($.radius).applyQuaternion($.q).add($.center),Xe(St.x,St.y,St.z,60+a()*60,!0)&&ee++;for(let ee=0,Ae=0;ee<N&&Ae<N*8;Ae++){let Fe=a()*2-1,F=a()*ni,O=Math.sqrt(1-Fe*Fe),J=Math.cbrt(a())*$.radius;St.set(O*Math.cos(F)*J,Fe*J*$.flat,O*Math.sin(F)*J).applyQuaternion($.q).add($.center);let me=3+37*Math.pow(a(),2.3);Xe(St.x,St.y,St.z,me,me>30)&&ee++}}}let ze=oc({spin:!0});w.push(ze);let S=[];for(let N=0;N<q+he;N++){let $=He.filter(J=>J.variant===N);if(!$.length){S.push(null);continue}let ae=N>=q,ee=new sn(Yi(l^N*7919));ee.add(Ta(l%9973+N*131,ae?2:1,{amp:ae?.24:.2,cuts:ae?4:3}),{c:16777215,j:.14});let Ae=ee.build(),Fe=new Do(new Float32Array($.length*3),3),F=new Do(new Float32Array($.length*4),4);Ae.setAttribute("ctr",Fe),Ae.setAttribute("spin",F);let O=new _i(Ae,ze,$.length,{colors:!0,parent:E,name:"rocks"+N});for(let J of $)J.pool=O,J.idx=O.alloc(),O.setTransform(J.idx,J.position,J.q,J.r),O.setColor(J.idx,J.color),Fe.setXYZ(J.idx,J.position.x,J.position.y,J.position.z),F.setXYZW(J.idx,J.axis.x,J.axis.y,J.axis.z,J.rate);O.commit(),S.push(O),L.push(O),M.push(Ae)}let T=Br(),C=ic({roughness:.55,metalness:.42});w.push(C);let I=null,G=null,z="station",Le=null,Ne={kind:"structure",destructible:!1,alive:!0};{let N=t.station!=null?!!t.station:((t.index||0)+(l&1))%2===0;z=N?"station":"wreck";let $=null;for(let Se=0;Se<30&&!$;Se++){let V=Q(new re(650+(a()-.5)*400,220+(a()-.5)*200,-900+(a()-.5)*400));Se>15&&V.set((a()-.5)*2600,(a()-.5)*800,(a()-.5)*2600),!(V.length()>oa-450||V.distanceTo(Re)<Ci+420||V.distanceTo(Ce)<450)&&(Rt.some(Te=>Te.center.distanceTo(V)<Te.radius+330)||($=V))}I=$||Q(new re(650,220,-900));let ae=new Un().setFromEuler(new zi((a()-.5)*.7,a()*ni,(a()-.5)*.7));if(N){let Se=Te=>new re(Te*74,-40,0).applyQuaternion(ae).add(I),V=Te=>new re(-Te,0,0).applyQuaternion(ae);Le={position:I,quaternion:ae,ports:[Se(1),Se(-1)],faces:[V(1),V(-1)]}}let ee=N?lc(Yi(l^22439)):cc(Yi(l^16068)),Ae=new Cn(ee.hull,C);Ae.position.copy(I),Ae.quaternion.copy(ae),Ae.name=z,E.add(Ae),M.push(ee.hull),ee.ring&&(G=new Cn(ee.ring,C),G.position.copy(I),G.quaternion.copy(ae),G.name="stationRing",E.add(G),M.push(ee.ring)),pc.compose(I,ae,St.set(1,1,1));let Fe=[];sc(ee.colliders,pc,1,Ne,Fe);for(let Se of Fe)Mt.add(Se);let F=new sn(Yi(l^3563)),O=_?40:55;for(let Se=0,V=0;Se<O&&V<O*6;V++){let Te=a()*2-1,ht=a()*ni,gt=Math.sqrt(1-Te*Te),dt=95+Math.pow(a(),.8)*240;St.set(gt*Math.cos(ht)*dt,Te*dt*.45,gt*Math.sin(ht)*dt).applyQuaternion(ae).add(I);let R=.6+a()*.9;if(Mt.overlaps(St.x,St.y,St.z,9*R+3))continue;let A=fc(F,a,St.x,St.y,St.z,R);Mt.add(Aa(St.x,St.y,St.z,A*.75,Ne)),Se++}let J=F.build(),me=new Cn(J,C);me.name="debris",me.frustumCulled=!1,E.add(me),M.push(J)}let It=uc(Yi(l^27262),dc),xe=new $i;xe.name="jumpGate",xe.visible=!1;let De;{let N=null,$=-1e9,ae=96,ee=Math.PI*(3-Math.sqrt(5));for(let Ae=0;Ae<ae;Ae++){let Fe=1-(Ae+.5)/ae*2,F=Math.sqrt(1-Fe*Fe),O=Ae*ee,J=f?St.set(Math.cos(O)*F,Fe*.4,Math.sin(O)*F).multiplyScalar(1100):St.set(Math.cos(O)*F,Fe,Math.sin(O)*F).multiplyScalar(Ci+560).add(Re),me=J.length();if(me>oa-400)continue;let Se=J.distanceTo(I)>420&&J.distanceTo(it)>rt+320&&J.distanceTo(Ce)>280;for(let Te of Rt)J.distanceTo(Te.center)<Te.radius+240&&(Se=!1);if(!Se)continue;let V=-me+a()*150;V>$&&($=V,N=J.clone())}De=N||(f?Q(new re(0,150,1100)):Re.clone().addScaledVector(St.subVectors(Ce,Re).normalize(),Ci+560))}xe.position.copy(De);let Tt=new Cn(It.frame,C),Gt=new Cn(It.inner,C);M.push(It.frame,It.inner);let v=vn(0),Kt;{let N=new vr(It.innerR,64),$=new no({transparent:!0,depthWrite:!1,blending:Bn,side:Ti,fog:!1}),ae=co().sub(.5).mul(2),ee=ae.length(),Ae=Ya(ae.y,ae.x),Fe=gi(Ae.mul(5).add(ee.mul(14)).sub(to.mul(3.2))).mul(.5).add(.5),F=gi(ee.mul(26).sub(to.mul(5))).mul(.5).add(.5).pow(4),O=yi(.6,1,ee),J=Rn(1).sub(yi(0,.35,ee));$.colorNode=gn(.22,.9,1.35).mul(Fe.mul(.3).add(F.mul(.35)).add(O.mul(.9)).add(J.mul(.5)).mul(v)),Kt=new Cn(N,$),Kt.renderOrder=8,M.push(N),w.push($)}xe.add(Tt,Gt,Kt),E.add(xe);let an=Mt.add(Rs(De.x,De.y,De.z,0,0,1,dc,3.4,Ne));an.active=!1;let Ut=new re(0,0,1),ii=ac({count:_?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:a});E.add(ii.object),w.push(ii.object.material);let $n=Br();console.log("[frontier/world] space "+c+": sky+planet "+(ot-o).toFixed(1)+" ms, rocks "+(T-ot).toFixed(1)+" ms, total "+($n-o).toFixed(1)+" ms; "+He.length+" asteroids in "+Rt.length+" fields, "+z+", baking "+Bt.baking);let Ei=!0,Hn=!1,qn=!1,Nn=0,yn=!0,Tn=0,oi=!1,W=new re,Me={planet:we},st={};function Et(N,$){i&&i.events&&i.events.emit&&i.events.emit(N,$)}function ft(N){if(!N.alive)return;N.alive=!1,N.hp=0,N.collider.active=!1,N.pool.free(N.idx);let $=i&&i.fx;$&&($.explosion&&$.explosion(N.position,Math.max(.6,N.r/4),16752736),$.debris&&$.debris(N.position,Math.round(6+N.r*1.2),N.color,Math.max(.6,N.r/6))),Et("obstacleDestroyed",{position:N.position.clone(),size:N.r,kind:"asteroid"})}let Ot={kind:"space",group:E,sunDir:ke,envId:c,name:t.name||"SECTOR",planet:f?null:we,landmark:z,belt:f,station:Le,bounds:{center:new re(0,0,0),radius:oa},spawn:{position:Ce,forward:Dt},hazardLevel:null,jumpGatePosition:null,asteroidFields:Rt,update(N,$){let ae=$||i;ae&&ae.scene&&ae.scene.fog&&(ae.scene.fog=null);let ee=ae&&ae.camera;ee&&Ge.position.copy(ee.position),ie.update(N,ee);for(let F=0;F<Ve.length;F++)Ve[F].update(N,ee);Bt.baking&&Bt.runBakes(_?2.5:4),G&&G.rotateY(N*.045);let Ae=ae&&ae.player,Fe=Ae&&Ae.position;if(Hn){if(Nn<1){Nn=Math.min(1,Nn+N/1.6);let F=Nn*Nn*(3-2*Nn);xe.scale.setScalar(.05+.95*F),v.value=F}Gt.rotation.z-=N*.9,Tt.rotation.z+=N*.08}if(Fe&&Ae.alive!==!1){let F=Fe.distanceTo(Re);if(f||(Ei&&F<Ci*1.06?(Ei=!1,Et("enterAtmosphere",Me)):!Ei&&F>Ci*1.12&&(Ei=!0)),Hn&&!qn){let O=St.subVectors(Fe,De).dot(Ut);if(oi&&O>0!=Tn>0){let J=Tn/(Tn-O||1e-6);wa.lerpVectors(W,Fe,J).sub(De),wa.addScaledVector(Ut,-wa.dot(Ut)),wa.length()<It.innerR+1&&(qn=!0,Et("jumpGate",st))}Tn=O,W.copy(Fe),oi=!0}}for(let F=0;F<S.length;F++)S[F]&&S[F].commit()},gravityAt(N,$){if(f)return $.set(0,0,0);St.subVectors(Re,N);let ae=St.length(),ee=Ci*2.5;if(ae>=ee||ae<1)return $.set(0,0,0);let Ae=1-(ae-Ci)/(ee-Ci);return $.copy(St).multiplyScalar(3*Math.min(1,Ae)*Ae/ae)},heightAt(){return-1/0},groundNormalAt(N,$,ae){return ae.set(0,1,0)},hazardAt(){return null},collideSphere(N,$,ae){let ee=Mt.collide(N.x,N.y,N.z,$,ae);for(let Ae=0;Ae<Lt.length;Ae++){let Fe=Hr(Lt[Ae],N.x,N.y,N.z,$,Gr);Fe>ee&&(ee=Fe,ae.copy(Gr))}return ee},raycast(N,$,ae,ee){if(!(ae>0))return!1;let Ae=1/0,Fe=null;Mt.raycast(N.x,N.y,N.z,$.x,$.y,$.z,ae)&&(Ae=Mt.hit.t,Fe=Mt.hit.collider.ref,ws.copy(Mt.hit.normal));for(let F=0;F<Lt.length;F++){let O=As(Lt[F],N.x,N.y,N.z,$.x,$.y,$.z,Math.min(ae,Ae),Gr);O>=0&&O<Ae&&(Ae=O,Fe=null,ws.copy(Gr))}return Ae===1/0?!1:(ee&&(ee.dist=Ae,ee.point&&ee.point.set(N.x+$.x*Ae,N.y+$.y*Ae,N.z+$.z*Ae),ee.normal&&ee.normal.copy(ws),ee.ref=Fe&&Fe.destructible||Fe&&Fe.kind==="asteroid"?Fe:null),!0)},obstaclesNear(N,$,ae){let ee=Mt.near(N,$,ae,0);for(let Ae=0;Ae<Lt.length;Ae++){let Fe=Lt[Ae],F=$+Fe.radius;Fe.position.distanceToSquared(N)<F*F&&(ae[ee++]=Fe)}return ae.length>ee&&(ae.length=ee),ee},hitObstacle(N,$,ae){!N||N.kind!=="asteroid"||!N.destructible||!N.alive||!($>0)||(N.hp-=$,N.hp<=0&&ft(N))},spawnPoints(N,$,ae){ae=ae||[],$=Math.max(0,$|0);let ee=Yi((l^Ea(N||"air")^Math.imul(++fn,2654435761))>>>0),Ae=(J,me)=>{(!ae[J]||!ae[J].isVector3)&&(ae[J]=new re),ae[J].copy(me)},Fe=i&&i.player,F=Fe&&Fe.position?Fe.position:Ce,O=0;if(N==="crate"||N==="core"){let J=Rt.map(me=>({c:me.center,r:me.radius*.9,flat:me.flat,q:me.q})).concat([{c:I,r:300,flat:.5,q:null}]);for(let me=0;me<$*80&&O<$;me++){let Se=J[Math.floor(ee()*J.length)],V=ee()*2-1,Te=ee()*ni,ht=Math.sqrt(1-V*V),gt=(.25+.75*Math.cbrt(ee()))*Se.r;if(St.set(ht*Math.cos(Te)*gt,V*gt*Se.flat,ht*Math.sin(Te)*gt),Se.q&&St.applyQuaternion(Se.q),St.add(Se.c),St.length()>oa-150||Mt.overlaps(St.x,St.y,St.z,9))continue;let dt=!0;for(let R=0;R<O;R++)if(ae[R].distanceTo(St)<(me<$*40?110:50)){dt=!1;break}dt&&Ae(O++,St)}}for(let J=0;O<$&&J<$*120;J++){let me=ee()*2-1,Se=ee()*ni,V=Math.sqrt(1-me*me),Te=400+ee()*800;if(St.set(V*Math.cos(Se),me*.6,V*Math.sin(Se)).normalize().multiplyScalar(Te).add(F),St.length()>oa-200&&St.setLength(oa-200-ee()*300),St.distanceTo(Re)<Ci*1.15+80||St.distanceTo(it)<rt+80||Mt.overlaps(St.x,St.y,St.z,30))continue;let ht=!0,gt=J<$*60?260:120;for(let dt=0;dt<O;dt++)if(ae[dt].distanceTo(St)<gt){ht=!1;break}ht&&Ae(O++,St)}return ae.length=O,ae},activateJumpGate(){if(!Hn){Hn=!0,Nn=0,oi=!1,qn=!1;let N=i&&i.player;St.copy(N&&N.position?N.position:Ce).sub(De),St.lengthSq()<1&&St.set(0,0,1),Ut.copy(St.normalize()),xe.quaternion.setFromUnitVectors(Tp,Ut),xe.scale.setScalar(.05),xe.visible=!0,an.nx=Ut.x,an.ny=Ut.y,an.nz=Ut.z,an.active=!0,Ot.jumpGatePosition=De}return De},dispose(){if(yn){yn=!1,E.parent&&E.parent.remove(E),ie.dispose();for(let N of Ve)N.dispose();for(let N of _t)N.dispose();for(let N of L)N.dispose();for(let N of M)N.dispose();for(let N of w)N.dispose();for(let N of r)N.dispose();Mt.clear()}},_debug:{rockRecs:He,fields:Rt,cols:Mt,gatePos:De,moonPos:it,moonR:rt,landmarkPos:I,bodies:Bt,body:ie,timings:{sky:ot-o,rocks:T-ot,total:$n-o}}},fn=0;return Ot}var bp=Math.PI/180,Cs=1100,Rp=120,Ap=Math.cos(1.6*bp),yp=230,wp=3.4,hc=3.4,mc=4.5,gc=460,Cp=85,Pp=2.2,_c=6,Lp=8,Ps=10,Ls=10,vc=new re(0,0,1);function Pa(i,t,o,c){let s=i.index?i.toNonIndexed():i;for(let a of Object.keys(s.attributes))a!=="position"&&s.deleteAttribute(a);let f=s.attributes.position.count,l=new Float32Array(f*3);for(let a=0;a<f;a++)l[a*3]=t,l[a*3+1]=o,l[a*3+2]=c;return s.setAttribute("color",new bi(l,3)),s}function Ip(){let i=new Pn(1,1,1,10,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,.5);let t=new Pn(.32,.32,1,6,1,!0);return t.rotateX(Math.PI/2),t.translate(0,0,.5),An([Pa(i,.35,.35,.35),Pa(t,2.2,2.2,2.2)])}function Np(){let i=[Pa(new Gn(1,.07,4,20),1,1,1),Pa(new Gn(.55,.05,4,16),.8,.8,.8)];for(let t=0;t<4;t++){let o=new Xi(2,.05,.05);o.rotateZ(t*Math.PI/4),i.push(Pa(o,.75,.75,.75))}return An(i)}function Dp(){let i=[],t=new Gn(1,.045,4,24),o=new Gn(1,.045,4,24);o.rotateX(Math.PI/2);let c=new Gn(1,.045,4,24);c.rotateY(Math.PI/2);let s=new Gn(1,.035,4,24);s.rotateY(Math.PI/4);let f=new Gn(1,.035,4,24);f.rotateY(-Math.PI/4);for(let l of[t,o,c,s,f])i.push(Pa(l,1,1,1));return An(i)}function R1(i,t){t=t||{};let o=!!t.arena,c=i.scene,s=q=>(q.visible=!1,q.frustumCulled=!1,c.add(q),q),f=q=>new Wi({vertexColors:!0,color:q,transparent:!0,blending:Bn,depthWrite:!1,fog:!1,side:Ti}),l=Ip(),a=Np(),_=Dp(),n=[];for(let q=0;q<_c;q++)n.push({mesh:s(new Cn(l,f(q===0?new Je(3.4,.7,1.4):new Je(3.6,.45,.4)))),life:0});let E=f(new Je(1.3,3.4,.8)),M=[];for(let q=0;q<Lp;q++)M.push({mesh:s(new Cn(a,E)),alive:!1,pos:new re,dir:new re,target:null,speed:0,life:0,visual:!1,spin:0});let w=f(new Je(1,2.8,.6)),r=[];for(let q=0;q<Ps;q++)r.push(s(new Cn(_,w)));let L=new no({transparent:!0,blending:Bn,depthWrite:!1,fog:!1});{let q=Rn(1).sub(_a.dot(ga).abs().clamp(0,1));L.colorNode=gn(.22,.75,1.6).mul(q.pow(3.2).mul(.85).add(.012))}let fe=new eo(1,24,16),X=[];for(let q=0;q<Ls;q++)X.push(s(new Cn(fe,L)));let pe=new re,Q=new re,U={dist:0,point:new re,normal:new re,ref:null},Re=new Je(3.4,.7,1.4),Ce=new Je(2,1.2,4),ke=new Je(1.3,3.4,.8),rt=()=>typeof i.rng=="function"?i.rng():Math.random(),it=(q,he)=>{i.audio&&i.audio.play&&i.audio.play(q,he)};function Dt(q){let he=Ho[q],He=i.player;if(!he||!He||!He.pw)return null;let le=He.pw,Xe=!o&&i.gear&&i.gear.pwdurK||1;switch(q){case"net":le.net=he.dur*Xe,le.nets=Math.min(6,(le.nets||0)+he.charges);break;case"infinity":le.infinity=he.dur*Xe,He.energy=1;break;case"emp":o||P(He.position,!0);break;case"nano":le.nano=he.dur*Xe;break;default:le[q]=Math.max(le[q]||0,he.dur*Xe)}return it("upgrade"),i.fx&&i.fx.shockwave&&i.fx.shockwave(He.position,.7,Ye.set(he.glow[0],he.glow[1],he.glow[2])),he}let Ye=new Je,Wt=!1,Pt=0,Xt=0,Ge=0;function ue(q,he,He,le,Xe){let ze=q.mesh;ze.position.copy(he),ze.quaternion.setFromUnitVectors(vc,He),ze.scale.set(Xe,Xe,Math.max(1,le)),ze.visible=!0}function nt(q,he,He,le){if(!he)return;Wt=!0;let Xe=i.enemies,ze=i.world,S=Cs,T=null;ze&&ze.raycast&&ze.raycast(he,He,Cs,U)&&(S=U.dist,T=U.ref);let C=Xe&&Xe.nearestInCone?Xe.nearestInCone(he,He,Ap,S):null,I=Rp*(le||1)*q;C&&C.alive!==!1?(S=Math.max(1,he.distanceTo(C.position)-(C.radius||2)*.5),Xe.damage&&Xe.damage(C,I,C.position,"player")):T&&ze.hitObstacle&&ze.hitObstacle(T,I,U.point),ue(n[0],he,He,S,.55+.12*Math.sin(i.time.now*60)),n[0].life=.05,Ge-=q,Ge<=0&&S<Cs-1&&i.fx&&i.fx.sparks&&(Ge=.06,pe.copy(he).addScaledVector(He,S),i.fx.sparks(pe,Q.copy(He).negate(),Re,5)),Pt-=q,Pt<=0&&(Pt=.11,it("laser",{volume:.45,pitch:.55})),Xt-=q,Xt<=0&&t.onBeam&&(Xt=.1,t.onBeam(he,He,S))}let ut=1;function Bt(q,he,He){let le=n[ut];ut=ut+1>=_c?1:ut+1,ue(le,q,he,He,.6),le.life=.14}function k(q,he,He,le,Xe){let ze=null;for(let S of M)if(!S.alive){ze=S;break}ze&&(ze.alive=!0,ze.visual=!!Xe,ze.pos.copy(q),ze.dir.copy(he).normalize(),ze.target=He||null,ze.speed=yp+(le||0),ze.life=hc,ze.spin=rt()*6,ze.mesh.visible=!0,Xe||(it("missile",{pitch:1.5}),t.onNetShot&&t.onNetShot(q,ze.dir,He&&He.id?He.id:0)))}function ne(q){!q||q.alive===!1||(q.isRemote?t.onNetHit&&t.onNetHit(q):q.netT=Math.max(q.netT||0,q.type==="carrier"||q.type==="generator"?1.5:mc),i.fx&&i.fx.sparks&&i.fx.sparks(q.position,Q.set(0,1,0),ke,16),it("lock",{pitch:.7}))}function ve(q){let he=i.enemies,He=he&&he.list?he.list:[];for(let le of M){if(!le.alive)continue;le.life-=q;let Xe=le.target&&le.target.alive!==!1&&le.target.position?le.target:null;if(Xe){pe.subVectors(Xe.position,le.pos).normalize();let T=Math.acos(zt(pe.dot(le.dir),-1,1));if(T>1e-4){let C=Math.min(1,wp*q/T);le.dir.lerp(pe,C).normalize()}}le.pos.addScaledVector(le.dir,le.speed*q);let ze=null;if(Xe&&le.pos.distanceTo(Xe.position)<(Xe.radius||3)+3.5)ze=Xe;else if(!le.visual)for(let T=0;T<He.length;T++){let C=He[T];if(C.alive!==!1&&le.pos.distanceToSquared(C.position)<((C.radius||3)+3)**2){ze=C;break}}if(ze||le.life<=0){le.alive=!1,le.mesh.visible=!1,ze&&!le.visual&&ne(ze);continue}le.spin+=q*7;let S=.9+1.6*zt(1-le.life/hc,0,1)*1.5;le.mesh.position.copy(le.pos),le.mesh.quaternion.setFromUnitVectors(vc,le.dir),le.mesh.rotateZ(le.spin),le.mesh.scale.setScalar(Math.min(3.2,S))}}function P(q,he){let He=i.fx;if(He&&(He.shockwave&&(He.shockwave(q,6,Ce),He.shockwave(q,3.2,Ce)),He.explosion&&He.explosion(q,1.4,Ce),He.shake&&i.player&&i.player.position.distanceTo(q)<600&&He.shake(.6)),it("explosionL",{pitch:.6}),!he||o)return;let le=i.enemies,Xe=le&&le.list?le.list.slice():[];for(let ze of Xe){if(!ze.alive)continue;let S=ze.position.distanceTo(q);S>gc||(ze.netT=Math.max(ze.netT||0,Pp),le.damage&&le.damage(ze,Cp*(1-.5*S/gc)*(i.player.pw.damage>0?2:1),q,"player"))}}function Pe(){let q=i.time.now,he=i.player,He=0,le=0,Xe=(T,C)=>{if(He>=Ps)return;let I=r[He++];I.visible=!0,I.position.copy(T),I.rotation.set(q*.7,q*1.1,0),I.scale.setScalar(C*1.55)},ze=(T,C)=>{if(le>=Ls)return;let I=X[le++];I.visible=!0,I.position.copy(T),I.scale.setScalar(C*(1.75+.06*Math.sin(q*6)))};he&&he.alive!==!1&&he.pw&&(he.pw.aegis>0&&(he.pw.aegis>1.5||Math.sin(q*20)>0)&&ze(he.position,he.radius||2.6),he.pw.netted>0&&Xe(he.position,he.radius||2.6));let S=i.enemies&&i.enemies.list?i.enemies.list:[];for(let T=0;T<S.length;T++){let C=S[T];C.alive!==!1&&((C.netT>0||C.flags&8)&&Xe(C.position,C.radius||3),C.flags&4&&ze(C.position,C.radius||2.8))}for(let T=He;T<Ps;T++)r[T].visible=!1;for(let T=le;T<Ls;T++)X[T].visible=!1}let ie=.5,_t=null,je=[];function Ke(q){let he=i.world,He=i.pickups;if(o||!he||!He||!he.spawnPoints||!i.player||i.player.alive===!1||(he!==_t&&(_t=he,ie=.6),ie-=q,ie>0))return;let le=0;for(let T=0;T<He.list.length;T++)He.list[T].kind==="power"&&le++;let Xe=he.kind==="surface";if(le>=(Xe?5:7)){ie=2;return}let S=Xe||rt()<.5?"crate":"air";if(he.spawnPoints(S,1,je),je.length){let T=Ir(rt,he.envId,Xe?"surface":"space");He.spawn("power",je[0],{power:T,life:90})}ie=le<3?.5:5+rt()*4}function Ve(q){!Wt&&n[0].life<=0&&(n[0].mesh.visible=!1),Wt=!1;for(let he of n)he.life>0&&(he.life-=q,he.life<=0&&(he.mesh.visible=!1));ve(q),Pe(),Ke(q)}let we=[],Zt=[],Ze=[],Lt=[],ot={x:0,y:0,behind:!1};function Mt(q,he,He,le){we.length=0,Ze.length=0;let Xe=i.player;if(Xe&&Xe.pw&&Xe.alive!==!1){for(let T of Lr){let C=T.id==="net"?Xe.pw.nets:Xe.pw[T.id];if(!(C>0)||T.id==="emp")continue;let I=Zt[we.length];I||(I={name:"",color:"",frac:0,text:""},Zt.push(I)),I.name=T.short,I.color=T.color,T.id==="net"?(I.text="\xD7"+C,I.frac=zt(Xe.pw.net/T.dur,0,1)):(I.text=C>=60?Math.floor(C/60)+":"+String(Math.floor(C%60)).padStart(2,"0"):Math.ceil(C)+"s",I.frac=zt(C/T.dur,0,1)),we.push(I)}if(Xe.pw.netted>0){let T=Zt[we.length];T||(T={name:"",color:"",frac:0,text:""},Zt.push(T)),T.name="NETTED",T.color="#ff6a6a",T.text=Math.ceil(Xe.pw.netted)+"s",T.frac=zt(Xe.pw.netted/mc,0,1),we.push(T)}let S=i.pickups?i.pickups.list:[];for(let T=0;T<S.length&&Ze.length<10;T++){let C=S[T];if(C.kind!=="power"||C.claimT>0)continue;let I=C.position.distanceTo(Xe.position);if(I>1600||(he(C.position,ot),ot.behind||ot.x<0||ot.x>He||ot.y<0||ot.y>le))continue;let G=Ho[C.power];if(!G)continue;let z=Lt[Ze.length];z||(z={x:0,y:0,color:"",label:"",dist:0},Lt.push(z)),z.x=ot.x,z.y=ot.y,z.color=G.color,z.label=G.short,z.dist=I,Ze.push(z)}}q.powers=we,q.items=Ze;let ze=Xe&&Xe.weaponName||"";Xe&&Xe.pw&&(Xe.pw.laser>0&&(ze="LASER BEAM"),Xe.pw.nets>0?ze+=" \xB7 NETS \xD7"+Xe.pw.nets:Xe.pw.storm>0&&(ze+=" \xB7 MISSILE STORM")),q.weaponName=ze}function Rt(){for(let q of n)q.life=0,q.mesh.visible=!1;for(let q of M)q.alive=!1,q.mesh.visible=!1;for(let q of r)q.visible=!1;for(let q of X)q.visible=!1;_t=null}return{activate:Dt,laser:nt,remoteBeam:Bt,launchNet:k,emp:P,update:Ve,hud:Mt,clear:Rt}}var ln="#5fe3ff",on="#ffd25a",Wo="#ff4a5a",La="#ff9a3c",fr="#ff4fd8",zo="#6dff9a",Up="#58b6ff",Ec="#a8dcff",rr='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',Jt=Math.PI*2,xc={space:1,surface:1,transition:1,foot:1},Op={planet:0,pickup:1,gate:2,enemy:3,objective:4,story:4,derelict:5},Fp=["rgba(95,227,255,0.55)",on,ln,Wo,fr,"#7dffb0"],Is=[Wo,fr,on],Mc=["upgrade0","upgrade1","upgrade2"],Ns=["toggleTilt","toggleInvert","toggleAutoFire"],Sc=["TILT STEERING","INVERT Y","AUTO-FIRE"],Hp=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],Tc=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2","campaign","newCampaign","map","hangar","respawn","use","pwr"],Xo=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause","map","hangar"],Na={};for(let i=0;i<Xo.length;i++)Na[Xo[i]]=["f:"+Xo[i]+":0","f:"+Xo[i]+":1"];for(let i of["thrust","slow","use","land","exit"])Na[i]=["f:"+i+":0","f:"+i+":1"];var bc=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],Bp=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Gp=/HYPER|JUMP|WARP/i,kp=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,Vp=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,zp={brake:!0,jump:!1},Ds={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},Ia=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],$t=(i,t,o)=>i<t?t:i>o?o:i,Rc=[];function po(i){return i=Math.round(i),i>=0&&i<5e3?Rc[i]||(Rc[i]=""+i):""+i}var Ac=[],yc=[];function sr(i){if(!(i>0))return"";if(i<995){let o=Math.round(i/10);return Ac[o]||(Ac[o]=o*10+" m")}let t=Math.min(9999,Math.round(i/100));return yc[t]||(yc[t]=(t/10).toFixed(1)+" km")}var lr=i=>Math.round(i||0).toLocaleString("en-US"),wc=new Map;function cr(i,t){if(typeof i=="string")return i||t;let o;if(typeof i=="number")o=i&16777215;else if(i&&typeof i.r=="number")o=$t(Math.round(i.r*255),0,255)<<16|$t(Math.round(i.g*255),0,255)<<8|$t(Math.round(i.b*255),0,255);else return t;let c=wc.get(o);return c===void 0&&(c="#"+o.toString(16).padStart(6,"0"),wc.set(o,c)),c}function To(i,t){let o=i.charAt(0)==="#"?i.slice(1):i;o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let c=parseInt(o,16);return o.length!==6||isNaN(c)?i:"rgba("+(c>>16&255)+","+(c>>8&255)+","+(c&255)+","+t+")"}function Gi(i,t,o,c,s,f){f=Math.max(0,Math.min(f,c/2,s/2)),i.beginPath(),i.roundRect?i.roundRect(t,o,c,s,f):(i.moveTo(t+f,o),i.arcTo(t+c,o,t+c,o+s,f),i.arcTo(t+c,o+s,t,o+s,f),i.arcTo(t,o+s,t,o,f),i.arcTo(t,o,t+c,o,f),i.closePath())}var ur=44,Us=new Float32Array(ur),Cc=new Float32Array(ur),Pc=new Float32Array(ur);{let i=1234567,t=()=>(i=i*1103515245+12345&2147483647)/2147483647;for(let o=0;o<ur;o++)Us[o]=t()*Jt,Cc[o]=.7+t()*1.1,Pc[o]=t()}function y1(i){let t=i.getContext("2d"),o=document.createElement("canvas");o.width=o.height=4;let c=o.getContext("2d"),s="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,l=1,a=1,_=1,n=1,E=0,M=0,w=!1,r={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},L=new Map,fe={};for(let e=0;e<Tc.length;e++)fe[Tc[e]]=0;let X={resize:ot,draw:Wr,hit:Zt,setCampaign:pe,mode:"",W:1,H:1,pressed:fe,focus:-1,screenAge:0,drawMs:0};function pe(e){if(e=!!e,e!==w&&(w=e,M>0)){M++,L.clear(),pt.clear(),gt=null;for(let u=0;u<3;u++)Ct[u].gen=-1;Lt(),Mt()}}function Q(e,u,d,m,h,p,g){return{size:e,weight:u,color:d,spacing:m||0,outline:!!h,upper:!!p,font:"",cache:new Map,max:g||48}}let U={title:Q(50,900,"#ffffff",11),eyebrow:Q(10.5,800,ln,5,!1,!0),sub:Q(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:Q(12.5,800,on,2.5),newBest:Q(16,900,on,4),h1:Q(30,900,"#ffffff",8,!0,!0),h2:Q(20,900,"#ffffff",6,!1,!0),h2red:Q(20,900,"#ff5a6e",6,!1,!0),big:Q(46,900,"#ffffff",1),label:Q(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:Q(9,800,ln,3,!1,!0),obj:Q(12.5,800,"#ffffff",.5,!1,!0),objS:Q(10.5,800,"#ffffff",.3,!1,!0),hint:Q(10.5,600,"rgba(225,240,255,0.9)",.3),notice:Q(11,700,"#ffffff",.4),weapon:Q(9,800,ln,1.4,!1,!0),locked:Q(8.5,900,on,3,!0),tag:Q(7.5,900,on,1.5),alt:Q(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:Q(19,900,"#ffffff",1),steer:Q(9,800,"rgba(200,240,255,0.85)",3,!0),trans:Q(26,900,"#ffffff",9,!0,!0),transSub:Q(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:Q(8,700,"rgba(160,230,255,0.8)",1)},Re=[];for(let e in U)Re.push(U[e]);let Ce={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},ke=(e,u)=>e+" "+Math.round(u*n*10)/10+"px "+rr;function rt(){Ce.fps=ke(800,15),Ce.perf=ke(600,9.5),Ce.perfS=ke(600,9),Ce.score=ke(800,16),Ce.credits=ke(700,11),Ce.val=ke(700,10),Ce.num=ke(800,15),Ce.tiny=ke(700,8.5),Ce.btnNum=ke(900,12.5);for(let e=0;e<Re.length;e++){let u=Re[e];u.font=ke(u.weight,u.size),u.cache.clear()}}let it=e=>Math.round(e*_)/_;function Dt(e,u){let d=document.createElement("canvas");d.width=Math.max(1,Math.ceil(e*_)),d.height=Math.max(1,Math.ceil(u*_));let m=d.getContext("2d");return m.setTransform(_,0,0,_,0,0),{c:d,g:m,w:d.width/_,h:d.height/_,tw:0,pad:0,used:0}}function Ye(e,u,d,m,h,p){let g=L.get(e);return g===void 0&&(g=Dt(u,d),m(g.g,u,d,h,p),L.set(e,g)),g}function Wt(e,u){e.font=u.font,s&&(e.letterSpacing=(u.spacing*n).toFixed(2)+"px")}function Pt(e,u){let d=e.cache.get(u);if(d===void 0){let m=e.upper?u.toUpperCase():u;Wt(c,e);let h=s?e.spacing*n:0,p=Math.max(1,c.measureText(m).width-h),g=Math.ceil((e.outline?3:1.5)*n),x=Math.ceil(e.size*n*1.45)+g*2;d=Dt(p+g*2+h,x);let D=d.g;Wt(D,e),D.textBaseline="middle",D.textAlign="left",e.outline&&(D.lineJoin="round",D.lineWidth=3*n,D.strokeStyle="rgba(0,0,0,0.5)",D.strokeText(m,g,x/2)),D.fillStyle=e.color,D.fillText(m,g,x/2),d.tw=p,d.pad=g,e.cache.size>=e.max&&Xt(e.cache),e.cache.set(u,d)}return d.used=E,d}function Xt(e){for(let[u,d]of e)E-d.used>60&&e.delete(u);e.size>120&&e.clear()}function Ge(e,u,d,m,h,p){if(!u)return 0;let g=Pt(e,u);return t.globalAlpha=p,t.drawImage(g.c,it(d-g.pad-g.tw*h),it(m-g.h/2),g.w,g.h),g.tw}function ue(e,u,d,m,h,p,g){if(!u)return 0;let x=Pt(e,u),D=x.tw>g?g/x.tw:1;return t.globalAlpha=p,t.drawImage(x.c,it(d-(x.pad+x.tw*h)*D),it(m-x.h/2),x.w*D,x.h),x.tw*D}let nt="",ut=null,Bt=null,k="",ne=-1;function ve(){nt="",ut=null,Bt=null,k="",ne=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function P(e){e!==ut&&(t.fillStyle=e,ut=e)}function Pe(e){e!==Bt&&(t.strokeStyle=e,Bt=e)}function ie(e){e!==ne&&(t.lineWidth=e,ne=e)}function _t(e,u,d,m,h,p){m!==nt&&(t.font=m,nt=m),p!==k&&(t.textAlign=p,k=p),P(h),t.fillText(e,u,d)}let je=[];for(let e=0;e<32;e++)je.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Ke=0;function Ve(e,u,d,m,h){if(Ke>=je.length)return;let p=je[Ke++];p.id=e,p.x=u,p.y=d,p.w=m,p.h=h,p.cx=u+m/2,p.cy=d+h/2,p.r=0}function we(e,u,d,m){if(Ke>=je.length)return;let h=je[Ke++];h.id=e,h.cx=u,h.cy=d,h.r=m,h.x=u-m,h.y=d-m,h.w=h.h=2*m}function Zt(e,u){let d=null,m=1e9,h=10*n,p=5*n;for(let g=Ke-1;g>=0;g--){let x=je[g],D;if(x.r>0){let H=e-x.cx,oe=u-x.cy;D=Math.sqrt(H*H+oe*oe)/(x.r+h)}else D=Math.max(Math.abs(e-x.cx)/(x.w/2+p),Math.abs(u-x.cy)/(x.h/2+p));D<=1&&D<m&&(m=D,d=x.id)}return d}function Ze(e,u,d){let m=u*Math.PI/180;e.x=r.fx+Math.cos(m)*d,e.y=r.fy+Math.sin(m)*d}function Lt(){let e=n;r.perfX=6*e,r.perfY=6*e,r.perfW=160*e,r.tb=38*e,r.tbY=10*e,r.pauseX=l-10*e-r.tb,r.muteX=r.pauseX-r.tb-7*e,r.camX=r.muteX-r.tb-7*e,r.mapX=r.camX-r.tb-7*e,r.hangarX=r.mapX-r.tb-7*e,r.scW=124*e,r.scH=r.tb,r.scR=(w?r.hangarX:r.camX)-10*e,r.scX=r.scR-r.scW,r.scY=r.tbY;let u=r.perfX+r.perfW+10*e,d=r.scX-10*e;r.obW=Math.max(150*e,Math.min(310*e,d-u)),r.obH=66*e,r.obY=4*e;let m=l/2;m-r.obW/2<u&&(m=u+r.obW/2),m+r.obW/2>d&&(m=d-r.obW/2),r.obCx=m,r.obX=m-r.obW/2,r.obBarX=r.obX+r.obW*.12,r.obBarW=r.obW*.76,r.obBarY=42*e,r.fr=46*e,r.sr=30*e,r.fx=l-82*e,r.fy=a-78*e,Ze(r.boost,180,92*e),Ze(r.missile,228,92*e),Ze(r.sit,276,92*e),Ze(r.sit2,230,170*e),r.radR=46*e,r.wingW=150*e,r.wingH=58*e;let h=r.radR+8*e+r.wingW;r.dcx=Math.min(l/2,r.boost.x-r.sr-14*e-h),r.dashB=a-8*e,r.radCx=r.dcx,r.radCy=r.dashB-r.radR,r.lwX=r.dcx-h,r.rwX=r.dcx+r.radR+8*e,r.wY=r.dashB-r.wingH,r.segGap=2*e,r.segH=7*e,r.segW=(r.wingW-24*e-9*r.segGap)/10,r.dmgR=Math.min(l,a)*.31,r.arrL=l*.4,r.arrR=$t(r.missile.x-r.sr-18*e-l/2,l*.2,l*.4),r.arrU=$t(a/2-r.obY-r.obH-10*e,a*.2,a*.4),r.arrD=$t(r.radCy-r.radR-12*e-a/2,a*.15,a*.4),r.noteX=r.perfX,r.noteW=250*e,r.noteH=20*e,r.warnY=r.obY+r.obH+15*e,r.ghostX=Math.max(96*e,l*.15),r.ghostY=a-112*e,r.wide=l/a>=1.5,r.wide?(r.mCardW=Math.min(360*e,l*.42),r.mCardX=l-16*e-r.mCardW,r.mCardH=300*e,r.mCardY=Math.max(r.tbY+r.tb+8*e,(a-r.mCardH)/2+12*e),r.mCardY+r.mCardH>a-8*e&&(r.mCardH=a-8*e-r.mCardY),r.mLX=r.mCardX/2+4*e,r.mY=Math.max(96*e,a*.27)):(r.mLX=l/2,r.mY=Math.max(92*e,a*.16)),r.mStartW=240*e,r.mStartH=52*e,r.mStartY=r.mY+116*e,r.upY0=26*e,r.upCardY=90*e,r.obGrad=t.createLinearGradient(r.obBarX,0,r.obBarX+r.obBarW,0),r.obGrad.addColorStop(0,fr),r.obGrad.addColorStop(1,ln),r.noteGrad=t.createLinearGradient(r.noteX,0,r.noteX+r.noteW,0),r.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),r.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),r.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let p=Math.min(l,a),g=Math.hypot(l,a);r.vig=t.createRadialGradient(l/2,a/2,p*.32,l/2,a/2,g*.58),r.vig.addColorStop(0,"rgba(255,30,50,0)"),r.vig.addColorStop(1,"rgba(255,30,50,0.7)"),r.trGrad=[];let x=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let D=0;D<3;D++){let H=t.createRadialGradient(l/2,a/2,0,l/2,a/2,g*.6);H.addColorStop(0,x[D]+"0.42)"),H.addColorStop(.5,x[D]+"0.14)"),H.addColorStop(1,x[D]+"0)"),r.trGrad.push(H)}r.menuGrad=t.createLinearGradient(0,0,0,a),r.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),r.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),r.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function ot(e,u,d){let m=Math.max(1,e),h=Math.max(1,u),p=Math.min(d||1,f?1.5:2);if(!(m===l&&h===a&&p===_&&M>0)){l=m,a=h,_=p,i.width=Math.round(l*_),i.height=Math.round(a*_),n=$t(Math.min(a/393,l/800),.7,1.7),X.W=l,X.H=a,M++,L.clear(),pt.clear(),gt=null,K=-1,se=-1;for(let g=0;g<3;g++)Ct[g].gen=-1;rt(),Lt(),Mt()}}function Mt(){Ye(bc[3],r.perfW,72*n,le),Ye("obj",r.obW,r.obH,Xe),Ye("score",r.scW,r.scH,ze),Ye("wingL",r.wingW,r.wingH,Ne),Ye("wingR",r.wingW,r.wingH,It),Ye("radar",2*r.radR+4*n,2*r.radR+4*n,z),Ye("ret",48*n,48*n,xe),Ye("glowG",96*n,96*n,G,on),Ye("glowC",96*n,96*n,G,ln);for(let u=0;u<2;u++){for(let d=7;d<Xo.length;d++)Ye(Na[Xo[d]][u],r.tb,r.tb,T,Xo[d],u);for(let d=0;d<7;d++){let m=Xo[d],h=2*(d<2?r.fr:r.sr)+16*n;Ye(Na[m][u],h,h,I,m,u)}}let e=Math.min(70,a*.16);K=se=e,Ye("stickB",2*e+8*n,2*e+8*n,De,e),Ye("stickG",2*e+8*n,2*e+8*n,De,e),Ye("stickK",e*.84+6*n,e*.84+6*n,Tt,e),Pt(U.locked,"LOCKED"),Pt(U.tag,"LOCK"),Pt(U.alt,"ALT"),Pt(U.steer,"DRAG TO STEER")}function Rt(e,u,d,m,h,p,g,x){let D=e.createLinearGradient(0,d,0,d+h);if(D.addColorStop(0,x?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),D.addColorStop(1,x?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Gi(e,u,d,m,h,p),e.fillStyle=D,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(u+p,d+1.5),e.lineTo(u+m-p,d+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),g){let H=Math.min(12*n,m*.25,h*.45),oe=.75;e.strokeStyle=g,e.lineWidth=1.6*n,e.lineCap="round",e.beginPath(),e.moveTo(u+oe,d+p+H),e.lineTo(u+oe,d+p),e.arcTo(u+oe,d+oe,u+p,d+oe,p-oe),e.lineTo(u+p+H,d+oe),e.moveTo(u+m-oe,d+h-p-H),e.lineTo(u+m-oe,d+h-p),e.arcTo(u+m-oe,d+h-oe,u+m-p,d+h-oe,p-oe),e.lineTo(u+m-p-H,d+h-oe),e.stroke()}}function q(e,u,d,m,h,p,g,x,D){e.font=p+" "+h*n+"px "+rr;let H=s&&D?D*n:0;s&&(e.letterSpacing=H+"px"),e.fillStyle=g,e.textAlign=x,e.textBaseline="middle",e.fillText(u,d+(x==="center"?H/2:x==="right"?H:0),m),s&&(e.letterSpacing="0px")}function he(e,u,d,m,h){e.font=m+" "+d*n+"px "+rr;let p=s&&h?h*n:0;s&&(e.letterSpacing=p+"px");let g=e.measureText(u).width-p;return s&&(e.letterSpacing="0px"),g}function He(e,u,d,m){e.beginPath(),e.moveTo(u,d-m),e.lineTo(u+m,d),e.lineTo(u,d+m),e.lineTo(u-m,d),e.closePath()}function le(e,u,d){Gi(e,0,0,u,d,8*n),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*n,2*n,d-18*n)}function Xe(e,u,d){Rt(e,.5,.5,u-1,d-1,11*n,"rgba(95,227,255,0.55)"),Gi(e,u*.12,r.obBarY,u*.76,4*n,2*n),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function ze(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,null),q(e,"SCORE",9*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6);let m=he(e,"CREDITS",8,800,1.6);q(e,"CREDITS",9*n,28*n,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=on,He(e,9*n+m+7*n,28*n,3*n),e.fill()}function S(e,u,d,m,h,p){if(e.save(),e.translate(d,m),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),u==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,Jt),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,Jt),e.fill();else if(u==="up2"||u==="down2"){let g=u==="up2"?1:-1;e.lineWidth=2.6;for(let x=0;x<2;x++){let D=(x*7-3.5)*g;e.moveTo(-7,D+4*g),e.lineTo(0,D-3*g),e.lineTo(7,D+4*g)}e.stroke()}else if(u==="rocket")e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill();else if(u==="jump")e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke();else if(u==="cam")Gi(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,Jt),e.stroke(),e.fillRect(-4,-9.5,8,3.5);else if(u==="pause")e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17);else if(u==="use")e.lineWidth=2.2,e.moveTo(-6,9),e.lineTo(-6,-3),e.moveTo(-2,9),e.lineTo(-2,-8),e.moveTo(2,9),e.lineTo(2,-7),e.moveTo(6,9),e.lineTo(6,-4),e.moveTo(-9,2),e.lineTo(-6,6),e.stroke(),e.beginPath(),e.moveTo(-7,10),e.lineTo(7,10),e.stroke();else if(u==="map")e.lineWidth=1.9,e.arc(-1,1,6,0,Jt),e.stroke(),e.beginPath(),e.ellipse(-1,1,11,3.6,-.35,0,Jt),e.stroke(),e.beginPath(),e.moveTo(8,-10),e.lineTo(9.2,-7.2),e.lineTo(12,-6),e.lineTo(9.2,-4.8),e.lineTo(8,-2),e.lineTo(6.8,-4.8),e.lineTo(4,-6),e.lineTo(6.8,-7.2),e.closePath(),e.fill();else if(u==="hangar"){e.lineWidth=2,e.beginPath();for(let g=0;g<6;g++){let x=g*Math.PI/3+Math.PI/6;e[g?"lineTo":"moveTo"](Math.cos(x)*9,Math.sin(x)*9)}e.closePath(),e.stroke(),e.beginPath(),e.arc(0,0,3.2,0,Jt),e.fill()}else(u==="mute"||u==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),u==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function T(e,u,d,m,h){Gi(e,.5,.5,u-1,d-1,11*n),e.fillStyle=h?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),S(e,m==="muted"?"muted":m,u/2,d/2,n*.95,h?"#ffffff":"rgba(235,248,255,0.9)")}let C={fire:{col:ln,ic:"cross",label:"FIRE"},fireA:{col:ln,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:on,ic:"up2",label:"BOOST",track:!0},missile:{col:La,ic:"rocket",label:"",track:!0},missileE:{col:La,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:Ec,ic:"down2",label:"BRAKE"},jump:{col:zo,ic:"jump",label:"JUMP"},thrust:{col:on,ic:"up2",label:"THRUST",track:!0},slow:{col:Ec,ic:"down2",label:"SLOW"},use:{col:ln,ic:"use",label:"USE"},land:{col:zo,ic:"down2",label:"LAND"},exit:{col:zo,ic:"up2",label:"EXIT"}};function I(e,u,d,m,h){let p=C[m],g=u/2,x=d/2,D=m==="fire"||m==="fireA",H=D?r.fr:r.sr,oe=p.col;p.dim&&(e.globalAlpha=.5);let be=e.createRadialGradient(g,x-H*.35,H*.1,g,x,H);if(be.addColorStop(0,h?To(oe,.5):"rgba(34,54,84,0.6)"),be.addColorStop(1,h?To(oe,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(g,x,H,0,Jt),e.fillStyle=be,e.fill(),e.lineWidth=(h?2.4:1.7)*n,e.strokeStyle=To(oe,h?1:.75),e.beginPath(),e.arc(g,x,H-e.lineWidth/2,0,Jt),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(g,x,H-5*n,0,Jt),e.stroke(),p.track&&(e.lineWidth=3*n,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(g,x,H+4.5*n,0,Jt),e.stroke()),D){e.strokeStyle=To(oe,.6),e.lineWidth=2*n,e.beginPath();for(let We=0;We<4;We++){let vt=We*Math.PI/2+Math.PI/4;e.moveTo(g+Math.cos(vt)*(H-1*n),x+Math.sin(vt)*(H-1*n)),e.lineTo(g+Math.cos(vt)*(H-6*n),x+Math.sin(vt)*(H-6*n))}e.stroke()}let Ie=h?"#ffffff":To(oe===ln?"#e8fbff":oe,.95);D?(S(e,p.ic,g,x-6*n,n*1.2,Ie),q(e,p.label,g,x+22*n,10,900,h?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),p.tag&&q(e,p.tag,g,x-31*n,7.5,900,on,"center",1.5)):p.label?(S(e,p.ic,g,x-5*n,n*.95,Ie),q(e,p.label,g,x+15*n,7.5,900,h?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):S(e,p.ic,g,x-6*n,n*.85,Ie),e.globalAlpha=1}function G(e,u,d,m){let h=u/2,p=e.createRadialGradient(h,h,0,h,h,h);p.addColorStop(0,To(m,.5)),p.addColorStop(.5,To(m,.18)),p.addColorStop(1,To(m,0)),e.fillStyle=p,e.fillRect(0,0,u,d)}function z(e,u,d){let m=u/2,h=d/2,p=r.radR,g=e.createRadialGradient(m,h,0,m,h,p);g.addColorStop(0,"rgba(10,30,50,0.72)"),g.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(m,h,p,0,Jt),e.fillStyle=g,e.fill(),e.beginPath(),e.moveTo(m,h),e.arc(m,h,p-2*n,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(m,h,p*.5,0,Jt),e.stroke(),e.beginPath(),e.moveTo(m-p+3*n,h),e.lineTo(m+p-3*n,h),e.moveTo(m,h-p+3*n),e.lineTo(m,h+p-3*n),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*n,e.beginPath(),e.arc(m,h,p-.75*n,0,Jt),e.stroke(),e.lineWidth=1.2*n,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let x=0;x<12;x++){let D=x*Jt/12,H=x%3===0?6:3;e.moveTo(m+Math.cos(D)*(p-1.5*n),h+Math.sin(D)*(p-1.5*n)),e.lineTo(m+Math.cos(D)*(p-H*n),h+Math.sin(D)*(p-H*n))}e.stroke(),e.fillStyle=ln,e.beginPath(),e.moveTo(m,h-6*n),e.lineTo(m+4.5*n,h+4.5*n),e.lineTo(m,h+2*n),e.lineTo(m-4.5*n,h+4.5*n),e.closePath(),e.fill()}function Le(e,u,d){e.fillStyle="rgba(255,255,255,0.1)";for(let m=0;m<10;m++)e.fillRect(u+m*(r.segW+r.segGap),d,r.segW,r.segH)}function Ne(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,"rgba(95,227,255,0.5)"),q(e,"SHIELD",12*n,11*n,8,800,"rgba(170,215,255,0.75)","left",1.6),q(e,"HULL",12*n,33*n,8,800,"rgba(190,255,205,0.7)","left",1.6),Le(e,12*n,17*n),Le(e,12*n,39*n)}function It(e,u,d){Rt(e,.5,.5,u-1,d-1,10*n,"rgba(95,227,255,0.5)"),q(e,"SPD",12*n,13*n,8,800,"rgba(255,255,255,0.55)","left",1.6),q(e,"m/s",69*n,14*n,8,700,"rgba(255,255,255,0.45)","left",.5),q(e,"BOOST",12*n,30*n,8,800,"rgba(255,225,150,0.7)","left",1.6),Gi(e,50*n,27*n,u-62*n,6*n,3*n),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function xe(e,u,d){let m=u/2,h=d/2,p=10*n;for(let g=0;g<2;g++)e.lineCap="round",e.strokeStyle=g?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(g?1.5:3.5)*n,e.beginPath(),e.arc(m,h,p,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(m,h,p,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(m-p-9*n,h),e.lineTo(m-p-3*n,h),e.moveTo(m+p+3*n,h),e.lineTo(m+p+9*n,h),e.moveTo(m,h+p+3*n),e.lineTo(m,h+p+7*n),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(m,h,1.4*n,0,Jt),e.fill()}function De(e,u,d,m){let h=u/2,p=d/2,g=e.createRadialGradient(h,p,m*.2,h,p,m);g.addColorStop(0,"rgba(95,227,255,0.03)"),g.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(h,p,m,0,Jt),e.fillStyle=g,e.fill(),e.lineWidth=1.6*n,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let x=0;x<4;x++){let D=x*Math.PI/2,H=Math.cos(D),oe=Math.sin(D),be=m-9*n;e.beginPath(),e.moveTo(h+H*(be+4*n),p+oe*(be+4*n)),e.lineTo(h+H*be-oe*4*n,p+oe*be+H*4*n),e.lineTo(h+H*be+oe*4*n,p+oe*be-H*4*n),e.closePath(),e.fill()}}function Tt(e,u,d,m){let h=u/2,p=d/2,g=m*.42,x=e.createRadialGradient(h,p-g*.4,g*.1,h,p,g);x.addColorStop(0,"rgba(200,250,255,0.75)"),x.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(h,p,g,0,Jt),e.fillStyle=x,e.fill(),e.lineWidth=1.5*n,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function Gt(e,u,d,m,h,p){let g=Math.min(d/2,14*n);if(h>0){let x=e.createLinearGradient(0,0,u,d);x.addColorStop(0,p?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),x.addColorStop(1,p?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Gi(e,1,1,u-2,d-2,g),e.fillStyle=x,e.fill(),e.strokeStyle=p?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*n,e.stroke(),e.save(),Gi(e,1,1,u-2,d-2,g),e.clip();let D=e.createLinearGradient(0,0,0,d*.55);D.addColorStop(0,"rgba(255,255,255,0.18)"),D.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=D,e.fillRect(0,0,u,d*.55),e.restore()}else Gi(e,1,1,u-2,d-2,g),e.fillStyle=p?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=p?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();h===2?q(e,m,u/2,d/2+1,19,900,"#ffffff","center",6):h===1?q(e,m,u/2,d/2+1,16,900,"#ffffff","center",4):q(e,m,u/2,d/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function v(e,u,d,m){let h=42*n,p=22*n;Gi(e,u,d,h,p,p/2),e.fillStyle=m?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=m?ln:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(m?u+h-p/2:u+p/2,d+p/2,p/2-3.5*n,0,Jt),e.fillStyle=m?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),q(e,m?"ON":"OFF",u-8*n,d+p/2,9,900,m?ln:"rgba(255,255,255,0.4)","right",1.5)}function Kt(e){return 36*n+e*42*n}function an(e,u,d,m){Rt(e,.5,.5,u-1,d-1,16*n,"rgba(95,227,255,0.6)",!0),q(e,"PILOT SETTINGS",18*n,20*n,9.5,800,ln,"left",4);for(let g=0;g<3;g++){let x=Kt(g),D=!!(m&1<<g);g&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*n,x-3*n,u-32*n,1)),q(e,Sc[g],18*n,x+12*n,12,800,"#ffffff","left",1.5),q(e,Hp[g],18*n,x+27*n,9,600,"rgba(220,235,255,0.55)","left",.2),v(e,u-18*n-42*n,x+9*n,D)}let h=Kt(3)+6*n;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*n,h-8*n,u-32*n,1),q(e,"CONTROLS",18*n,h+6*n,9.5,800,ln,"left",4);let p=112*n;for(let g=0;g<Ia.length;g++){let x=h+24*n+g*15*n;if(x>d-8*n)break;Ia[g][0]&&q(e,Ia[g][0],18*n,x,8.5,900,"rgba(160,235,255,0.95)","left",1.2),q(e,Ia[g][1],Ia[g][0]==="KEYS"||!Ia[g][0]?54*n:p,x,9,600,"rgba(230,240,255,0.78)","left",.2)}}function Ut(e,u,d){let m=u/2;e.save(),e.translate(m,d*.5),e.scale(1,d*.5/(u*.5));let h=e.createRadialGradient(0,0,0,0,0,u*.5);h.addColorStop(0,"rgba(95,227,255,0.16)"),h.addColorStop(.6,"rgba(95,227,255,0.06)"),h.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=h,e.fillRect(-u*.5,-u*.5,u,u),e.restore(),q(e,"ORBIT DASH",m,12*n,10.5,800,ln,"center",6);let p=he(e,"ORBIT DASH",10.5,800,6)/2+12*n;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(m-p-40*n,12*n,40*n,1),e.fillRect(m+p,12*n,40*n,1),q(e,"FRONTIER",m,48*n,50,900,"#ffffff","center",11),q(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",m,84*n,10,700,"rgba(230,242,255,0.75)","center",2.6)}function ii(e,u,d,m,h){let p=h?"#ff5a6e":on;Gi(e,1,1,u-2,d-2,d/2),e.fillStyle=h?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*n,e.strokeStyle=To(p,.85),e.stroke();let g=14*n,x=d/2;e.fillStyle=p,e.beginPath(),e.moveTo(g,x-6*n),e.lineTo(g+7*n,x+6*n),e.lineTo(g-7*n,x+6*n),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(g-.9*n,x-2.5*n,1.8*n,4.6*n),e.fillRect(g-.9*n,x+3*n,1.8*n,1.6*n),q(e,m,26*n,d/2+.5,11.5,900,p,"left",2.5)}function $n(e,u,d,m,h){let p=u/2;if(h){q(e,h,p,11*n,11,800,ln,"center",6);let D=he(e,h,11,800,6)/2+14*n,H=e.createLinearGradient(p-D-70*n,0,p-D,0);H.addColorStop(0,"rgba(95,227,255,0)"),H.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=H,e.fillRect(p-D-70*n,11*n,70*n,1.2*n);let oe=e.createLinearGradient(p+D,0,p+D+70*n,0);oe.addColorStop(0,"rgba(95,227,255,0.8)"),oe.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=oe,e.fillRect(p+D,11*n,70*n,1.2*n)}e.font="900 "+30*n+"px "+rr;let g=s?8*n:0;s&&(e.letterSpacing=g+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*n,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(m,p+g/2,38*n),e.fillStyle="#ffffff",e.fillText(m,p+g/2,38*n),s&&(e.letterSpacing="0px");let x=e.createLinearGradient(p-80*n,0,p+80*n,0);x.addColorStop(0,"rgba(95,227,255,0)"),x.addColorStop(.5,"rgba(95,227,255,0.9)"),x.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=x,e.fillRect(p-80*n,58*n,160*n,2*n)}function Ei(e,u,d,m){Rt(e,.5,.5,u-1,d-1,10*n,null,!0),q(e,m,u/2,12*n,8,800,"rgba(255,255,255,0.55)","center",2)}function Hn(e,u,d,m,h,p){switch(e.save(),e.translate(d,m),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),u){case"rapid":for(let g=-1;g<=1;g++)e.moveTo(g*6-2.5,9),e.lineTo(g*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,Jt),e.arc(4.5,-11,2.2,0,Jt),e.fill();break;case"spread":for(let g=-1;g<=1;g++)e.moveTo(0,10),e.lineTo(g*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,Jt),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,Jt),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),S(e,"rocket",d,m,h*1.05,p);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),u==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let g=0;g<6;g++){let x=g*Math.PI/3+Math.PI/6;g?e.lineTo(Math.cos(x)*11,Math.sin(x)*11):e.moveTo(Math.cos(x)*11,Math.sin(x)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let g=0;g<3;g++){let x=8-g*7;e.moveTo(-8,x+3),e.lineTo(0,x-4),e.lineTo(8,x+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function qn(e,u,d,m){m.length=0;let h=String(u||"").split(/\s+/),p="";for(let g=0;g<h.length;g++){let x=p?p+" "+h[g]:h[g];p&&e.measureText(x).width>d?(m.push(p),p=h[g]):p=x}return p&&m.push(p),m}let Nn=[];function yn(e,u,d,m){let h=cr(m.color,ln),p=14*n;Rt(e,.5,.5,u-1,d-1,p,null,!0),e.save(),Gi(e,.5,.5,u-1,d-1,p),e.clip();let g=e.createLinearGradient(0,0,0,d*.62);g.addColorStop(0,h),g.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=g,e.fillRect(0,0,u,d*.62),e.globalAlpha=1,e.fillStyle=h,e.fillRect(0,0,u,4*n),e.restore(),e.globalAlpha=.5,e.strokeStyle=h,e.lineWidth=1.2*n,Gi(e,.5,.5,u-1,d-1,p),e.stroke(),e.globalAlpha=1;let x=u/2,D=46*n,H=23*n;e.beginPath(),e.arc(x,D,H,0,Jt),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*n,e.strokeStyle=h,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*n,e.beginPath(),e.arc(x,D,H+5*n,0,Jt),e.stroke(),e.globalAlpha=1,Hn(e,String(m.id||""),x,D,n*1.05,h);let oe=String(m.name||m.id||"").toUpperCase(),be=16.5;for(;be>10&&he(e,oe,be,900,1.2)>u-22*n;)be-=.5;q(e,oe,u/2,88*n,be,900,"#ffffff","center",1.2),e.font="500 "+11.5*n+"px "+rr,s&&(e.letterSpacing="0px");let Ie=qn(e,m.desc,u-30*n,Nn);for(let kt=0;kt<Ie.length&&kt<4;kt++)q(e,Ie[kt],u/2,110*n+kt*15*n,11.5,500,"rgba(230,240,255,0.82)","center",0);let We=m.level|0,vt=m.maxLevel|0,Vt=We>0?"LEVEL "+We+"  \u2192  "+(We+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*n,d-52*n,u-36*n,1),q(e,Vt,u/2,d-37*n,9.5,900,h,"center",2),vt>0&&vt<=10){let kt=14*n,qt=4*n,pn=vt*kt+(vt-1)*qt;for(let bt=0;bt<vt;bt++){let en=u/2-pn/2+bt*(kt+qt);e.globalAlpha=bt<We?1:bt===We?.9:.25,e.fillStyle=bt<We?h:bt===We?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect(en,d-24*n,kt,4*n)}e.globalAlpha=1}else q(e,"TAP TO INSTALL",u/2,d-20*n,8,800,"rgba(255,255,255,0.42)","center",2)}let Tn=-1,oi="",W=null,Me=null,st="",Et="",ft=0,Ot=NaN,fn="0",N=NaN,$="0",ae=NaN,ee="",Ae=NaN,Fe=null,F=null,O=null,J=null,me="",Se=NaN,V="",Te=null,ht="",gt=null,dt=null,R=null,A=null,y=0,K=-1,se=-1,j="",Ee=0,$e=-1e9,At=NaN,mt="",tt=NaN,lt="",pt=new Map,at={},Ct=[];for(let e=0;e<3;e++)Ct.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function ct(e,u,d,m){t.globalAlpha=m,t.drawImage(e.c,it(u),it(d),e.w,e.h)}function nn(e){let u=e.perfLines,d=u?Math.min(u.length,6):0,m=Ye(bc[d],r.perfW,(36+d*12)*n,le);ct(m,r.perfX,r.perfY,1);let h=e.fps|0;h!==Tn&&(Tn=h,oi=h+" FPS");let p=r.perfX+9*n;_t(oi,p,r.perfY+13*n,Ce.fps,h>=55?zo:h>=40?on:Wo,"left"),(e.backend!==W||e.quality!==Me||ft<=0)&&(W=e.backend,Me=e.quality,ft=30,Et=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+X.drawMs.toFixed(2)+" ms"),ft--,_t(Et,p,r.perfY+27*n,Ce.perf,"rgba(255,255,255,0.62)","left");for(let g=0;g<d;g++)_t(u[g],p,r.perfY+(40+g*12)*n,Ce.perfS,"rgba(200,230,255,0.78)","left");return r.perfY+(36+d*12)*n}function _n(e,u){ct(Ye("obj",r.obW,r.obH,Xe),r.obX,r.obY,1),(e.sector!==Ae||e.sectorName!==Fe||e.envName!==F||e.mode!==O||e.sectorLine!==J)&&(Ae=e.sector,Fe=e.sectorName,F=e.envName,O=e.mode,J=e.sectorLine,me=e.sectorLine?e.sectorLine:"SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),ue(U.sector,me,r.obCx,r.obY+13*n,.5,1,r.obW-20*n);let d=e.objective,m=d&&d.text?d.text:"";if(m){let h=r.obW-36*n,p=Pt(U.obj,m).tw>h?U.objS:U.obj,g=Math.min(Pt(p,m).tw,h),x=r.obCx-(g+13*n)/2,D=r.obY+28*n;t.globalAlpha=1,P(fr),t.beginPath(),t.moveTo(x+4*n,D-4.5*n),t.lineTo(x+8.5*n,D),t.lineTo(x+4*n,D+4.5*n),t.lineTo(x-.5*n,D),t.closePath(),t.fill(),ue(p,m,x+13*n,D,0,1,h);let H=$t(d.progress||0,0,1);H>0&&(P(r.obGrad),t.fillRect(r.obBarX,r.obY+r.obBarY,r.obBarW*H,4*n))}if(e.hint){let h=.78+.22*Math.sin(u*3),p=Pt(U.hint,e.hint),g=Math.min(p.tw,r.obW-30*n),x=r.obCx-(g+10*n)/2,D=r.obY+56*n;t.globalAlpha=h,ie(1.8*n),Pe(ln),t.beginPath(),t.moveTo(x,D-3.5*n),t.lineTo(x+3.5*n,D),t.lineTo(x,D+3.5*n),t.stroke(),ue(U.hint,e.hint,x+10*n,D,0,h,r.obW-30*n)}ct(Ye("score",r.scW,r.scH,ze),r.scX,r.scY,1),e.score!==Ot&&(Ot=e.score,fn=lr(e.score)),e.credits!==N&&(N=e.credits,$=lr(e.credits)),t.globalAlpha=1,_t(fn,r.scR-9*n,r.scY+13.5*n,Ce.score,"#ffffff","right"),_t($,r.scR-9*n,r.scY+28*n,Ce.credits,on,"right")}function xn(e,u,d){let m=fe[e]>0?1:0;ct(Ye(Na[d][m],r.tb,r.tb,T,d,m),u,r.tbY,1),Ve(e,u,r.tbY,r.tb,r.tb)}function Mn(e,u,d,m,h,p){let g=p?1:0,x=2*h+16*n,D=Ye(Na[u][g],x,x,I,u,g);ct(D,d-D.w/2,m-D.h/2,1),we(e,d,m,h)}function Yn(e,u,d,m,h){let p=Ye(e===on?"glowG":e===Wo?"glowR":"glowC",96*n,96*n,G,e);t.globalAlpha=h,t.drawImage(p.c,u-m/2,d-m/2,m,m)}function ho(e,u){let d=e.showControls||zp,m=e.settings||Ds;fe.fire>0&&Yn(ln,r.fx,r.fy,r.fr*3,.8),Mn("fire",m.autoFire?"fireA":"fire",r.fx,r.fy,r.fr,fe.fire>0),e.heat!=null&&e.heat>.01&&(t.globalAlpha=.95,ie(4*n),Pe(e.venting?Math.sin(u*16)>0?"#ff4a5a":"#ffb0a0":e.heat>.75?"#ff7a4a":"#ffd25a"),t.beginPath(),t.arc(r.fx,r.fy,r.fr+6*n,Math.PI*.75,Math.PI*.75+Math.PI*1.5*$t(e.heat,0,1)),t.stroke(),e.venting&&Ge(U.tag,"VENTING",r.fx,r.fy-r.fr-14*n,.5,1),t.globalAlpha=1);let h=$t(e.energy||0,0,1),p=e.boosting!==void 0?!!e.boosting:fe.boost>0&&h>.02,g=r.boost.x,x=r.boost.y;p&&Yn(on,g,x,r.sr*3.4,.6+.4*Math.sin(u*14)),Mn("boost",e.throttleMode?"thrust":"boost",g,x,r.sr,p||fe.boost>0),e.throttleMode&&Wn(e,g,x),h>.005&&(t.globalAlpha=.95,ie(3*n),Pe(h<.2?"#ff7a4a":on),t.beginPath(),t.arc(g,x,r.sr+4.5*n,-Math.PI/2,-Math.PI/2+Jt*h),t.stroke());let D=e.missiles|0,H=e.lock,oe=H?$t(H.progress||0,0,1):0,be=oe>=1&&D>0,Ie=r.missile.x,We=r.missile.y;be&&Yn(on,Ie,We,r.sr*3.4,.55+.35*Math.sin(u*10)),Mn("missile",D>0?"missile":"missileE",Ie,We,r.sr,fe.missile>0),oe>0&&D>0&&(t.globalAlpha=be?1:.9,ie(3*n),Pe(on),t.beginPath(),t.arc(Ie,We,r.sr+4.5*n,-Math.PI/2,-Math.PI/2+Jt*oe),t.stroke()),t.globalAlpha=1,_t(po(D),Ie,We+13*n,Ce.btnNum,D>0?"#ffffff":"rgba(255,255,255,0.4)","center"),be&&Ge(U.tag,"LOCK",Ie,We-r.sr-11*n,.5,1);let vt=e.throttleMode?"slow":"brake";if(d.brake&&d.jump?(Mn("brake",vt,r.sit.x,r.sit.y,r.sr,fe.brake>0),Mn("jump","jump",r.sit2.x,r.sit2.y,r.sr,fe.jump>0)):d.jump?Mn("jump","jump",r.sit.x,r.sit.y,r.sr,fe.jump>0):d.brake&&Mn("brake",vt,r.sit.x,r.sit.y,r.sr,fe.brake>0),e.useLabel){let Vt=d.brake&&d.jump&&r.sit2?Math.min(r.sit.y,r.sit2.y):r.sit.y,kt=Math.max(132,34+e.useLabel.length*10.5)*n,qt=38*n,pn=r.fx+r.fr-kt,bt=Math.max(r.tbY+r.tb+34*n,Vt-r.sr-qt-16*n);Yn(ln,pn+kt/2,bt+qt/2,kt*1.3,.35+.2*Math.sin(u*5)),un("use",pn,bt,kt,qt,e.useLabel,1,1,!0)}}function xi(e,u,d,m,h,p){t.globalAlpha=.85,P("rgba(255,255,255,0.14)"),t.fillRect(e,u,d,m),t.globalAlpha=1,P(p),t.fillRect(e,u,d*$t(h||0,0,1),m)}function qo(e,u){let d=e.instrument;if(!d)return;let m=236*n,h=50*n,p=l/2-m/2,g=Math.min(a*.69,r.wY-h-10*n,r.radCy-r.radR-h-6*n);t.globalAlpha=.78,P("rgba(4,10,22,0.82)"),t.fillRect(p,g,m,h),t.globalAlpha=1,P(ln),t.fillRect(p,g,3*n,h);let x=p+12*n,D=g+13*n,H=m-24*n;switch(d.kind){case"survey":{Ge(U.tag,"SURVEY \xB7 "+(d.label||""),x,D,0,1),t.globalAlpha=.9,ie(1.6*n),Pe(d.strength>.95?"#6dff9a":"#9fd8ff"),t.beginPath();for(let oe=0;oe<=40;oe++){let be=x+H*oe/40,Ie=g+28*n+Math.sin(oe*.8+u*9)*7*n*$t(d.strength,.08,1)*(.6+.4*Math.sin(oe*.31+u*3));oe?t.lineTo(be,Ie):t.moveTo(be,Ie)}t.stroke(),xi(x,g+40*n,H,4*n,d.progress,"#6dff9a");break}case"tow":{_t("TOW \xB7 "+d.dist+" m TO ZONE",x,D,Ce.tiny,on,"left"),xi(x,g+24*n,H*.62,6*n,d.tension,d.tension>.8?"#ff7a4a":"#ffd25a"),Ge(U.label,"CABLE",x,g+38*n,0,.8);let oe=x+H*.82,be=g+30*n,Ie=$t(d.swing,-1,1);ie(3*n),Pe(Math.abs(Ie)>.6?"#ff7a4a":"#9fd8ff"),t.beginPath(),t.moveTo(oe-18*n,be),t.lineTo(oe+18*n,be),t.stroke(),P("#ffffff"),t.beginPath(),t.arc(oe+Ie*18*n,be,4.5*n,0,Jt),t.fill();break}case"rescue":{Ge(U.tag,"RESCUE \xB7 ABOARD "+d.aboard+"/"+d.of,x,D,0,1),xi(x,g+26*n,H,6*n,1-d.shake,d.shake>.6?"#ff7a4a":"#6dff9a"),Ge(U.label,d.shake>.6?"CABIN SHAKING: GENTLER":"CABIN STEADY",x,g+41*n,0,.85);break}case"escort":{Ge(U.tag,"ESCORT"+(d.jammed?" \xB7 JAMMED":""),x,D,0,1);let oe=d.ships.length,be=(H-(oe-1)*6*n)/Math.max(1,oe);for(let Ie=0;Ie<oe;Ie++)xi(x+Ie*(be+6*n),g+26*n,be,8*n,d.ships[Ie],d.ships[Ie]>.4?"#ffc857":"#ff4a5a");break}case"race":{Ge(U.tag,"GATE "+Math.min(d.gate+1,d.of)+"/"+d.of+(d.par?"  \xB7  PAR "+d.par+" s":""),x,D,0,1),_t(d.time.toFixed(1)+" s",x,g+34*n,Ce.btnNum,d.par&&d.time>d.par?"#ff9a3c":"#ffffff","left");break}case"window":{Ge(U.tag,d.open?"OPEN \xB7 GO NOW":"SHUT \xB7 WAIT",x,D,0,1),xi(x,g+26*n,H,8*n,$t(d.left/15,0,1),d.open?"#6dff9a":"#ff9a3c"),_t(po(Math.ceil(d.left))+" s",x+H,g+42*n,Ce.tiny,"#ffffff","right");break}case"glide":{Ge(U.tag,(d.engine?"ENGINE ON: CUT THROTTLE":"ENGINE OFF")+(d.lift?" \xB7 LIFT":""),x,D,0,1),xi(x,g+26*n,H,6*n,d.progress,d.near?"#6dff9a":"#9fd8ff"),Ge(U.label,d.near?"BESIDE IT":"FLY CLOSER",x,g+41*n,0,.85);break}case"dock":{_t("MANUAL DOCKING \xB7 "+Math.round(d.dist)+" m",x,D,Ce.tiny,on,"left");let oe=d.closing,be=oe<10;_t("CLOSING "+oe.toFixed(1)+" m/s",x,g+32*n,Ce.tiny,be?"#6dff9a":"#ff9a3c","left"),xi(x+H*.55,g+26*n,H*.45,6*n,d.align,d.align>.85?"#6dff9a":"#ffd25a"),Ge(U.label,"ALIGN",x+H*.55,g+41*n,0,.85);let Ie=26*n,We=(1-d.align)*30*n;t.globalAlpha=.8,ie(2*n),Pe(d.align>.85?"#6dff9a":"#ffd25a"),t.beginPath(),t.arc(l/2,a/2,Ie,0,Jt),t.stroke(),t.beginPath(),t.arc(l/2+We*Math.cos(u),a/2+We*Math.sin(u),Ie*.6,0,Jt),t.stroke(),t.globalAlpha=1;break}}t.globalAlpha=1}function Da(e){if(!w||e.preset==null)return;let u=r.tb*2+7*n,d=22*n,m=r.hangarX,h=r.tbY+r.tb+6*n;un("pwr",m,h,u,d,"PWR \xB7 "+(e.presetName||"BAL"),0,1,!0)}function Wn(e,u,d){let m=r.sr*3,h=7*n,p=u-r.sr-16*n,g=d+r.sr,x=g-m,D=$t(e.throttle||0,-.3,1),H=g-m*(.3/1.3),oe=g-m*((D+.3)/1.3);t.globalAlpha=.8,P("rgba(4,10,22,0.7)"),t.fillRect(p-2*n,x-2*n,h+4*n,m+4*n),t.globalAlpha=1,P(D>=0?e.boosting?"#fff0b8":on:"#7fd0ff"),t.fillRect(p,Math.min(H,oe),h,Math.abs(H-oe)),P("#ffffff"),t.fillRect(p-3*n,H-.75*n,h+6*n,1.5*n),_t(po(Math.round(D*100))+"%",p+h/2,x-9*n,Ce.tiny,"#ffffff","center")}function ao(e,u,d,m,h){if(d>0){t.globalAlpha=h,P(m),t.beginPath();for(let p=0;p<10;p++){let g=p/10;if(d<=g)break;t.rect(e+p*(r.segW+r.segGap),u,Math.min(1,(d-g)*10)*r.segW,r.segH)}t.fill()}}function bo(e,u){let d=Ye("wingL",r.wingW,r.wingH,Ne),m=Ye("wingR",r.wingW,r.wingH,It);ct(d,r.lwX,r.wY,1),ct(m,r.rwX,r.wY,1);let h=e.maxShield>0?$t((e.shield||0)/e.maxShield,0,1):0,p=e.maxHull>0?$t((e.hull||0)/e.maxHull,0,1):0;ao(r.lwX+12*n,r.wY+17*n,h,Up,1);let g=p<=.28;ao(r.lwX+12*n,r.wY+39*n,p,p>.55?zo:g?Wo:on,g?.55+.45*Math.sin(u*9):1),t.globalAlpha=1;let x=r.lwX+r.wingW-12*n;_t(po(Math.ceil(e.shield||0)),x,r.wY+11*n,Ce.val,h>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),_t(po(Math.ceil(e.hull||0)),x,r.wY+33*n,Ce.val,g?"#ff8a96":"#e4ffe9","right");let D=r.rwX,H=r.wY;if(_t(po(e.speed||0),D+66*n,H+13.5*n,Ce.num,"#ffffff","right"),e.altitude!=null){Ge(U.alt,"ALT",D+94*n,H+13*n,0,1),t.globalAlpha=1,_t(po(Math.max(0,e.altitude)),D+r.wingW-12*n,H+13.5*n,Ce.val,"#ffffff","right");let vt=e.exitAltitude||420,Vt=$t(e.altitude/vt,0,1);P("rgba(255,255,255,0.12)"),t.fillRect(D+94*n,H+20*n,r.wingW-106*n,2*n),P(Vt>=1?zo:ln),t.fillRect(D+94*n,H+20*n,(r.wingW-106*n)*Vt,2*n)}let oe=$t(e.energy||0,0,1);if(oe>0){let vt=e.boosting!==void 0?!!e.boosting:fe.boost>0&&oe>.02;t.globalAlpha=1,P(vt?"#fff0b8":oe<.2?"#ff7a4a":on),t.fillRect(D+50*n,H+27*n,(r.wingW-62*n)*oe,6*n)}let be=e.maxMissiles|0,Ie=e.missiles|0,We=0;if(be>0&&be<=10){let vt=4*n,Vt=2.5*n,kt=D+r.wingW-12*n;We=be*vt+(be-1)*Vt;let qt=kt-We,pn=H+41.5*n;t.globalAlpha=1,P("rgba(255,255,255,0.15)"),t.beginPath();for(let bt=Ie;bt<be;bt++)t.rect(qt+bt*(vt+Vt),pn,vt,9*n);if(t.fill(),Ie>0){P(La),t.beginPath();for(let bt=0;bt<Ie&&bt<be;bt++)t.rect(qt+bt*(vt+Vt),pn,vt,9*n);t.fill()}}else be>0&&(t.globalAlpha=1,_t(po(Ie),D+r.wingW-12*n,H+46*n,Ce.val,La,"right"),We=20*n);e.weaponName&&ue(U.weapon,e.weaponName,D+12*n,H+46*n,0,1,r.wingW-30*n-We),Ro(e)}function Ro(e){let u=r.radR,d=r.radCx,m=r.radCy,h=Ye("radar",2*u+4*n,2*u+4*n,z);ct(h,d-h.w/2,m-h.h/2,1);let p=e.radar,g=p&&p.blips,x=g?g.length:0;if(x){let D=u-6*n,H=1.6*n,oe=2.2*n,be=4*n;for(let Ie=0;Ie<6;Ie++){let We=!1;t.beginPath();for(let vt=0;vt<x;vt++){let Vt=g[vt],kt=Op[Vt.kind];if(kt===void 0&&(kt=1),kt!==Ie)continue;let qt=Vt.x||0,pn=Vt.y||0,bt=qt*qt+pn*pn;if(bt>1){let Qo=1/Math.sqrt(bt);qt*=Qo,pn*=Qo}let en=d+qt*D,bn=m-pn*D;Ie===0?(t.moveTo(en+5*n,bn),t.arc(en,bn,5*n,0,Jt)):Ie===1?t.rect(en-H,bn-H,2*H,2*H):Ie===2?(t.moveTo(en+3.5*n,bn),t.arc(en,bn,3.5*n,0,Jt)):Ie===3?t.rect(en-oe,bn-oe,2*oe,2*oe):Ie===5?(t.moveTo(en,bn-oe*1.3),t.lineTo(en+oe*1.3,bn),t.lineTo(en,bn+oe*1.3),t.lineTo(en-oe*1.3,bn),t.closePath()):(t.moveTo(en,bn-be),t.lineTo(en+be,bn),t.lineTo(en,bn+be),t.lineTo(en-be,bn),t.closePath()),We=!0}We&&(t.globalAlpha=1,Ie===2?(ie(1.6*n),Pe(ln),t.stroke()):(P(Fp[Ie]),t.fill()))}}p&&p.range!==Se&&(Se=p.range,V=sr(p.range)),V&&Ge(U.label,V,d,m+u-11*n,.5,.85)}function Zi(e){return $t((e.size||10)+4*n,10*n,120*n)}function Yo(e){let u=e.targets,d=u?u.length:0;if(!d)return;for(let h=0;h<3;h++){let p=!1;t.beginPath();for(let g=0;g<d;g++){let x=u[g];if(!x.onScreen)continue;let D=x.locked?2:x.isObjective?1:0;if(D!==h)continue;let H=Zi(x),oe=Math.max(4*n,H*.36),be=x.x-H,Ie=x.x+H,We=x.y-H,vt=x.y+H;if(t.moveTo(be,We+oe),t.lineTo(be,We),t.lineTo(be+oe,We),t.moveTo(Ie-oe,We),t.lineTo(Ie,We),t.lineTo(Ie,We+oe),t.moveTo(Ie,vt-oe),t.lineTo(Ie,vt),t.lineTo(Ie-oe,vt),t.moveTo(be+oe,vt),t.lineTo(be,vt),t.lineTo(be,vt-oe),D===1){let Vt=We-8*n;t.moveTo(x.x,Vt-4*n),t.lineTo(x.x+4*n,Vt),t.lineTo(x.x,Vt+4*n),t.lineTo(x.x-4*n,Vt),t.closePath()}p=!0}p&&(t.globalAlpha=1,ie(3.6*n),Pe("rgba(0,0,0,0.38)"),t.stroke(),ie((h===2?2.2:1.6)*n),Pe(Is[h]),t.stroke(),h===1&&(P(fr),t.fill()))}let m=0;for(let h=0;h<d;h++){let p=u[h];if(!p.onScreen)continue;let g=Zi(p),x=p.locked?2:p.isObjective?1:0,D=p.y+g+5*n,H=p.hpFrac;if(H>=0&&H<.999){let oe=Math.max(20*n,g*1.3),be=p.x-oe/2;t.globalAlpha=.9,P("rgba(0,0,0,0.55)"),t.fillRect(be-1,D-1,oe+2,3.5*n+2),P(x===0?"#ff6a78":Is[x]),t.fillRect(be,D,oe*H,3.5*n),D+=5*n}p.dist>0&&m<Qi&&(g>11*n||x>0)&&(Ko[m]=p.x,Ao[m]=D+6*n,mo[m]=sr(p.dist),m++)}aa(m)}let Qi=16,Ko=new Float32Array(Qi),Ao=new Float32Array(Qi),mo=[];for(let e=0;e<Qi;e++)mo.push("");function aa(e){if(!e)return;let u=11*n,d=5.1*n,m=7*n;t.globalAlpha=1,t.beginPath();for(let h=0;h<e;h++){let p=mo[h].length*d+m,g=Ko[h]-p/2,x=Ao[h]-u/2;t.roundRect?t.roundRect(g,x,p,u,u/2):t.rect(g,x,p,u)}P("rgba(4,8,18,0.55)"),t.fill();for(let h=0;h<e;h++)_t(mo[h],Ko[h],Ao[h]+.5,Ce.tiny,"rgba(255,240,250,0.95)","center")}function Jn(e){let u=e.targets,d=u?u.length:0;if(!d)return;let m=l/2,h=a/2,p=10*n,g=4*n,x=6.5*n;for(let H=0;H<3;H++){let oe=!1;t.beginPath();for(let be=0;be<d;be++){let Ie=u[be];if(Ie.onScreen||(Ie.locked?2:Ie.isObjective?1:0)!==H)continue;let vt=Ie.angle||0,Vt=Math.cos(vt),kt=Math.sin(vt),qt=ro(Vt,kt),pn=m+Vt*qt,bt=h+kt*qt;t.moveTo(pn+Vt*p,bt+kt*p),t.lineTo(pn-Vt*g-kt*x,bt-kt*g+Vt*x),t.lineTo(pn-Vt*1*n,bt-kt*1*n),t.lineTo(pn-Vt*g+kt*x,bt-kt*g-Vt*x),t.closePath(),oe=!0}oe&&(t.globalAlpha=.95,ie(3*n),Pe("rgba(0,0,0,0.4)"),t.stroke(),P(Is[H]),t.fill())}let D=0;for(let H=0;H<d&&D<Qi;H++){let oe=u[H];if(oe.onScreen||!(oe.isObjective||oe.locked)||!(oe.dist>0))continue;let be=oe.angle||0,Ie=Math.cos(be),We=Math.sin(be),vt=ro(Ie,We)-18*n;Ko[D]=m+Ie*vt,Ao[D]=h+We*vt,mo[D]=sr(oe.dist),D++}aa(D)}function ro(e,u){let d=e>=0?r.arrR:r.arrL,m=u>=0?r.arrD:r.arrU;return 1/Math.sqrt(e*e/(d*d)+u*u/(m*m))}function so(e,u,d,m){let h=Math.cos(m)*d,p=Math.sin(m)*d;t.beginPath(),t.moveTo(e+p,u-h),t.lineTo(e+h,u+p),t.lineTo(e-p,u+h),t.lineTo(e-h,u-p),t.closePath()}function go(e,u){let d=e.lock;if(!d)return;let m=$t(d.progress||0,0,1),h=m>=1,p=d.x,g=d.y,x=h?(15+1.6*Math.sin(u*12))*n:(42-25*m)*n,D=h?0:(1-m)*2.6;so(p,g,x,D),t.globalAlpha=h?1:.5+.5*m,ie(4.2*n),Pe("rgba(0,0,0,0.35)"),t.stroke(),ie((h?2.4:1.7)*n),Pe(on),t.stroke(),h?(so(p,g,x*.42,0),t.globalAlpha=.45,P(on),t.fill(),Ge(U.locked,"LOCKED",p,g-x-9*n,.5,1)):(t.globalAlpha=.85,ie(2.2*n),Pe(on),t.beginPath(),t.arc(p,g,x+6*n,-Math.PI/2,-Math.PI/2+Jt*m),t.stroke())}function Mi(e){let u=e.damageDirs,d=u?u.length:0;if(!d)return;let m=l/2,h=a/2,p=r.dmgR;t.lineCap="butt";for(let g=0;g<d;g++){let x=u[g],D=$t(x.alpha||0,0,1);if(D<=.01)continue;let H=(x.angle||0)-Math.PI/2;t.beginPath(),t.arc(m,h,p,H-.34,H+.34),t.globalAlpha=D*.22,ie(9*n),Pe(Wo),t.stroke(),t.globalAlpha=D*.95,ie(2.6*n),Pe("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(m,h,p,H-.15,H+.15),ie(5*n),t.stroke(),t.beginPath(),t.arc(m,h,p-5.5*n,H-.1,H+.1),t.globalAlpha=D*.9,ie(1.4*n),Pe("#ffd6dc"),t.stroke()}t.lineCap="round"}function yo(e,u){let d=e.maxHull>0?(e.hull||0)/e.maxHull:1,m=0;d>0&&d<.3&&(m=.2+.6*(.3-d)+.14*Math.sin(u*6));let h=e.damageDirs;if(h)for(let p=0;p<h.length;p++){let g=h[p].alpha||0,x=g*g*.45;x>m&&(m=x)}m>.01&&(t.globalAlpha=$t(m,0,1),P(r.vig),t.fillRect(0,0,l,a))}function wo(e,u){let d=e.joystick;if(d&&d.radius>0){let H=d.radius;Math.abs(H-K)>.5&&(K=H,L.delete("stickB"),L.delete("stickK"));let oe=Ye("stickB",2*H+8*n,2*H+8*n,De,H),be=Ye("stickK",H*.84+6*n,H*.84+6*n,Tt,H);ct(oe,d.ox-oe.w/2,d.oy-oe.h/2,.95);let Ie=d.x-d.ox,We=d.y-d.oy,vt=Math.sqrt(Ie*Ie+We*We);if(vt>H&&(Ie*=H/vt,We*=H/vt),vt>3){let Vt=Math.atan2(We,Ie);t.globalAlpha=Math.min(1,vt/H)*.9,ie(3*n),Pe(ln),t.beginPath(),t.arc(d.ox,d.oy,H,Vt-.45,Vt+.45),t.stroke()}ct(be,d.ox+Ie-be.w/2,d.oy+We-be.h/2,1);return}let m=e.settings||Ds,h=(e.t||0)-$e;if(m.tilt||h>8||e.mode==="transition")return;let p=h<6.5?1:(8-h)/1.5,g=Math.min(70,a*.16);Math.abs(g-se)>.5&&(se=g,L.delete("stickG"));let x=Ye("stickG",2*g+8*n,2*g+8*n,De,g),D=.3+.12*Math.sin(u*4);ct(x,r.ghostX-x.w/2,r.ghostY-x.h/2,D*p),Ge(U.steer,"DRAG TO STEER",r.ghostX,r.ghostY+g+14*n,.5,.85*p)}function jo(e,u){let d=e.notices,m=d?Math.min(d.length,5):0,h=u;for(let p=0;p<m;p++){let g=d[p],x=$t(g.alpha==null?1:g.alpha,0,1);x<=.01||!g.text||(t.globalAlpha=x,P(r.noteGrad),t.fillRect(r.noteX,h,r.noteW,r.noteH),P(cr(g.color,ln)),t.fillRect(r.noteX,h,3*n,r.noteH),ue(U.notice,g.text,r.noteX+11*n,h+r.noteH/2,0,x,r.noteW-24*n),h+=r.noteH+4*n)}}function Zo(e){let u=pt.get(e);if(u===void 0){let d=Vp.test(e),m=he(c,e.toUpperCase(),11.5,900,2.5);u=Dt(m+40*n,24*n),ii(u.g,m+40*n,24*n,e.toUpperCase(),d),pt.size>=24&&pt.clear(),pt.set(e,u)}return u}function Co(e,u){let d=e.warnings,m=e.banner,h=d?Math.min(d.length,m&&m.alpha>.01&&m.text?1:3):0;if(!h)return;let p=.62+.38*Math.sin(u*7);for(let g=0;g<h;g++){if(!d[g])continue;let x=Zo(d[g]);ct(x,l/2-x.w/2,r.warnY+g*27*n-x.h/2,p)}}function Po(e){let u=e.banner;if(!u||!(u.alpha>.01)||!u.text)return;if(u.text!==gt||(u.sub||"")!==dt||!R){gt=u.text,dt=u.sub||"";let m=String(gt).toUpperCase(),h=String(dt).toUpperCase(),p=Math.min(l-20*n,Math.max(he(c,m,30,900,8)+40*n,he(c,h,11,800,6)+200*n));R=Dt(p,64*n),$n(R.g,p,64*n,m,h)}let d=e.warnings&&e.warnings.length?r.warnY+14*n:r.warnY-8*n;ct(R,l/2-R.w/2,d,$t(u.alpha,0,1))}function hi(e){let u=Ye("ret",48*n,48*n,xe),d=e.aim&&e.aim.x>0?e.aim.x:l/2,m=e.aim&&e.aim.y>0?e.aim.y:a/2;ct(u,d-u.w/2,m-u.h/2,1)}function Ua(e){let u=e.transition,d=$t(u.alpha||0,0,1),m=e.t||0;if(!(d<=.003)){if(u.text!==A&&(A=u.text,y=A?Gp.test(A)?1:kp.test(A)?2:0:0),t.globalAlpha=d*.9,P("#02040b"),t.fillRect(0,0,l,a),t.globalAlpha=d,P(r.trGrad[y]),t.fillRect(0,0,l,a),y===1){let h=l/2,p=a/2,g=Math.sqrt(h*h+p*p);t.beginPath();for(let x=0;x<ur;x++){let D=(m*Cc[x]*.8+Pc[x])%1,H=g*(.06+D*D*1.05),oe=H+g*(.04+D*.32),be=Math.cos(Us[x]),Ie=Math.sin(Us[x]);t.moveTo(h+be*H,p+Ie*H),t.lineTo(h+be*oe,p+Ie*oe)}t.globalAlpha=d*.75,ie(1.6*n),Pe("rgba(200,245,255,0.9)"),t.stroke()}if(u.text){let h=a*.46;Ge(U.trans,u.text,l/2,h,.5,d);let p=220*n*(.35+.65*d);t.globalAlpha=d*.85,P(y===2?La:ln),t.fillRect(l/2-p/2,h+22*n,p,2*n);let g=y===2?e.envName:y===0?e.sectorName:"";g&&Ge(U.transSub,g,l/2,h+38*n,.5,d*.9)}}}function un(e,u,d,m,h,p,g,x,D){let H=at[e];H||(H=at[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(H.label!==p||H.w!==m||H.h!==h||H.kind!==g||H.gen!==M)&&(H.label=p,H.w=m,H.h=h,H.kind=g,H.gen=M,H.s0=H.s1=null);let oe=fe[e]>0,be=oe?H.s1:H.s0;be||(be=Dt(m,h),Gt(be.g,m,h,p,g,oe),oe?H.s1=be:H.s0=be),ct(be,u,d,x),D&&Ve(e,u,d,m,h)}function ki(e){let u=e.settings||Ds;t.globalAlpha=1,P(r.menuGrad),t.fillRect(0,0,l,a);let d=r.mLX,m=Ye("title",440*n,100*n,Ut);ct(m,d-m.w/2,r.mY-12*n,1),e.best>0&&(e.best!==ae&&(ae=e.best,ee="BEST  "+lr(e.best)),Ge(U.best,ee,d,r.mY+94*n,.5,1)),un("campaign",d-r.mStartW/2,r.mStartY,r.mStartW,r.mStartH,e.campaignLabel||"CAMPAIGN",2,1,!0);let h=r.mStartY+r.mStartH+10*n,p=38*n;if(e.hasSave){let g=(r.mStartW-10*n)/2;un("start",d-r.mStartW/2,h,g,p,"ENDLESS",0,1,!0),un("newCampaign",d-r.mStartW/2+g+10*n,h,g,p,"NEW GAME",0,1,!0)}else un("start",d-r.mStartW/2,h,r.mStartW,p,"ENDLESS RUN",0,1,!0);if(r.wide){let g=(u.tilt?1:0)|(u.invertY?2:0)|(u.autoFire?4:0);ct(Ye(Bp[g],r.mCardW,r.mCardH,an,g),r.mCardX,r.mCardY,1);for(let x=0;x<3;x++){let D=r.mCardY+Kt(x)-2*n,H=r.mCardX+8*n,oe=r.mCardW-16*n,be=40*n;fe[Ns[x]]>0&&(t.globalAlpha=1,P("rgba(95,227,255,0.16)"),t.fillRect(H,D,oe,be)),Ve(Ns[x],H,D,oe,be)}}else{let g=Math.min(260*n,l-40*n),x=34*n;for(let D=0;D<3;D++){let H=D===0?u.tilt:D===1?u.invertY:u.autoFire;un(Ns[D],l/2-g/2,r.mStartY+r.mStartH+62*n+D*(x+8*n),g,x,Sc[D]+(H?":  ON":":  OFF"),0,1,!0)}}un("home",12*n,a-48*n,108*n,36*n,"\u25C0 MENU",0,1,!0),xn("mute",l-10*n-r.tb,e.muted?"muted":"mute")}function Vi(e){t.globalAlpha=.66,P("#02040a"),t.fillRect(0,0,l,a),Ge(U.h1,"PAUSED",l/2,a*.27,.5,1),e.sector!==Te&&(Te=e.sector,ht="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),Ge(U.sub,ht,l/2,a*.27+30*n,.5,1);let u=230*n,d=a*.27+56*n;if(un("resume",l/2-u/2,d,u,50*n,"RESUME",1,1,!0),w){let m=(u-10*n)/2;un("map",l/2-u/2,d+60*n,m,40*n,"GALAXY MAP",0,1,!0),un("hangar",l/2-u/2+m+10*n,d+60*n,m,40*n,"HANGAR",0,1,!0),un("home",l/2-u/2,d+110*n,u,36*n,"SAVE & QUIT",0,1,!0)}else un("home",l/2-u/2,d+62*n,u,40*n,"\u25C0 MENU",0,1,!0);xn("mute",l-10*n-r.tb,e.muted?"muted":"mute")}function Di(e){let u=e.over||e,d=e.t||0,m=X.screenAge,h=$t(m/.5,0,1),p=1-(1-h)*(1-h)*(1-h),g=(1-p)*16*n;t.globalAlpha=.64*p,P("#02030a"),t.fillRect(0,0,l,a);let x=Math.max(42*n,a*.14);if(Ge(U.h2red,"SHIP DESTROYED",l/2,x+g,.5,p),u.campaign){Ge(U.sub,u.campaign,l/2,x+34*n+g,.5,p);let bt=200*n,en=48*n,bn=14*n,Qo=x+70*n+g,Oa=m>.7,mr=p*(Oa?1:.55);un("respawn",l/2-bt-bn/2,Qo,bt,en,"RESPAWN",1,mr,Oa),un("home",l/2+bn/2,Qo,bt,en,"SAVE & QUIT",0,mr,Oa);return}u.score!==At&&(At=u.score,mt=lr(u.score)),Ge(U.big,mt,l/2,x+44*n+g,.5,p),u.newBest?Ge(U.newBest,"NEW BEST!",l/2,x+82*n+g,.5,p*(.65+.35*Math.sin(d*6))):(u.best!==tt&&(tt=u.best,lt="BEST  "+lr(u.best)),Ge(U.best,lt,l/2,x+82*n+g,.5,p*.95));let D=104*n,H=48*n,oe=10*n,be=x+102*n+g,Ie=Ui;for(let bt=0;bt<3;bt++){let en=l/2-(3*D+2*oe)/2+bt*(D+oe);ct(Ye(Ie[bt],D,H,Ei,Ie[bt]),en,be,p);let bn=bt===0?u.sector||e.sector||1:bt===1?u.kills!=null?u.kills:e.kills||0:e.credits||0;Ge(U.tileV,po(bn),en+D/2,be+31*n,.5,p)}let We=180*n,vt=48*n,Vt=14*n,kt=Math.min(a-vt-14*n,be+H+22*n),qt=m>.7,pn=p*(qt?1:.55);un("retry",l/2-We-Vt/2,kt,We,vt,"RETRY",1,pn,qt),un("home",l/2+Vt/2,kt,We,vt,"\u25C0 MENU",0,pn,qt)}let Ui=["SECTOR","KILLS","CREDITS"];function Oi(e){let u=X.screenAge,d=$t(u/.3,0,1);t.globalAlpha=.6*d,P("#02040c"),t.fillRect(0,0,l,a),Ge(U.eyebrow,"HYPERSPACE JUMP COMPLETE",l/2,r.upY0,.5,d),Ge(U.h2,"CHOOSE AN UPGRADE",l/2,r.upY0+24*n,.5,d);let m=e.upgrade&&e.upgrade.offers,h=m?Math.min(3,m.length):0;if(!h)return;let p=16*n,g=Math.min(232*n,(l-40*n-p*(h-1))/h),x=Math.min(214*n,a-r.upCardY-34*n),D=h*g+(h-1)*p,H=l/2-D/2,oe=u>.55;for(let be=0;be<h;be++){let Ie=m[be],We=Ct[be];(We.id!==Ie.id||We.name!==Ie.name||We.desc!==Ie.desc||We.color!==Ie.color||We.level!==(Ie.level|0)||We.maxLevel!==(Ie.maxLevel|0)||We.w!==g||We.h!==x||We.gen!==M)&&(We.id=Ie.id,We.name=Ie.name,We.desc=Ie.desc,We.color=Ie.color,We.level=Ie.level|0,We.maxLevel=Ie.maxLevel|0,We.w=g,We.h=x,We.gen=M,We.s=Dt(g,x),yn(We.s.g,g,x,Ie));let vt=$t((u-.06-be*.08)/.35,0,1),Vt=1-(1-vt)*(1-vt)*(1-vt),kt=H+be*(g+p),qt=r.upCardY+(1-Vt)*22*n,pn=fe[Mc[be]]>0||X.focus===be;pn&&Yn(on,kt+g/2,qt+x/2,x*1.5,.35*Vt),ct(We.s,kt,qt,Vt),pn&&(t.globalAlpha=Vt,ie(2.2*n),Pe("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(kt-2*n,qt-2*n,g+4*n,x+4*n,16*n):t.rect(kt-2*n,qt-2*n,g+4*n,x+4*n),t.stroke()),oe&&Ve(Mc[be],kt,qt,g,x)}Ge(U.label,"TAP A CARD TO INSTALL",l/2,Math.min(a-12*n,r.upCardY+x+18*n),.5,oe?.85:.4)}let ei=new Map;function Kn(e){let u=ei.get(e);return u||(u=Q(8.5,900,e,1.3,!0,!0),ei.set(e,u)),u}function pr(e){let u=e.powers,d=u?Math.min(u.length,4):0;if(!d)return;let m=128*n,h=20*n,p=l-10*n-m,g=r.tbY+r.tb+8*n;for(let x=0;x<d;x++){let D=u[x],H=cr(D.color,ln);t.globalAlpha=.72,P("rgba(4,10,22,0.78)"),t.fillRect(p,g,m,h),t.globalAlpha=.35,P(H),t.fillRect(p,g,m*$t(D.frac,0,1),h),t.globalAlpha=1,P(H),t.fillRect(p,g,3*n,h),ue(Kn(H),D.name,p+9*n,g+h/2,0,1,m-52*n),Ge(U.notice,D.text,p+m-6*n,g+h/2,1,1),g+=h+4*n}}function Lo(e){let u=e.items,d=u?u.length:0;for(let m=0;m<d;m++){let h=u[m],p=cr(h.color,on),g=(h.dist<300?9:7)*n;t.globalAlpha=.9,ie(1.8*n),Pe(p),t.beginPath(),t.moveTo(h.x,h.y-g),t.lineTo(h.x+g,h.y),t.lineTo(h.x,h.y+g),t.lineTo(h.x-g,h.y),t.closePath(),t.stroke(),h.dist<900&&Ge(Kn(p),h.label,h.x,h.y-g-8*n,.5,$t(1.4-h.dist/900,.35,1))}}function ra(e,u){let d=e.markers,m=d?d.length:0;for(let h=0;h<m;h++){let p=d[h],g=cr(p.color,zo),x=(p.dist<200?11:8)*n,D=p.onScreen?.95:.6+.3*Math.sin(u*5);t.globalAlpha=D,ie(1.8*n),Pe(g),t.beginPath();for(let H=0;H<6;H++){let oe=H*Math.PI/3;t[H?"lineTo":"moveTo"](p.x+Math.cos(oe)*x,p.y+Math.sin(oe)*x)}t.closePath(),t.stroke(),p.progress>0&&(ie(3.2*n),Pe(p.salvaging?"#ffffff":g),t.beginPath(),t.arc(p.x,p.y,x+5*n,-Math.PI/2,-Math.PI/2+Jt*$t(p.progress,0,1)),t.stroke()),(p.dist<650||p.story||p.salvaging)&&(Ge(Kn(g),p.label,p.x,p.y-x-9*n,.5,D),p.salvaging?Ge(U.locked,"SALVAGING "+po(p.progress*100)+"%",p.x,p.y+x+13*n,.5,1):Ge(U.label,sr(p.dist),p.x,p.y+x+10*n,.5,D*.9))}}function sa(e){let u=e.boss;if(!u)return;let d=Math.min(420*n,l*.5),m=7*n,h=l/2-d/2,p=r.obY+r.obH+26*n;Ge(Kn(on),u.name,l/2,p-9*n,.5,1),t.globalAlpha=.8,P("rgba(10,6,4,0.75)"),t.fillRect(h-2*n,p-2*n,d+4*n,m+4*n),t.globalAlpha=1,P("#ff5a3c"),t.fillRect(h,p,d*$t(u.frac,0,1),m)}function Io(e,u){yo(e,u),e.markers&&ra(e,u);let d=e.shipMarker;if(d){let be=d.onScreen?.9:.55+.3*Math.sin(u*4);t.globalAlpha=be,ie(2*n),Pe(ln),t.beginPath(),t.moveTo(d.x,d.y-9*n),t.lineTo(d.x+8*n,d.y+6*n),t.lineTo(d.x-8*n,d.y+6*n),t.closePath(),t.stroke(),Ge(Kn(ln),"YOUR SHIP",d.x,d.y-18*n,.5,be),Ge(U.label,sr(d.dist),d.x,d.y+16*n,.5,be)}let m=l/2,h=a/2,p=!!e.focusLabel;t.globalAlpha=.9,ie(1.6*n),Pe(p?on:"rgba(220,245,255,0.8)"),t.beginPath(),t.arc(m,h,p?7*n:3*n,0,Jt),t.stroke(),p&&Ge(Kn(on),e.focusLabel,m,h+22*n,.5,1),wo(e,u);let g=170*n,x=l/2-g/2,D=a-34*n;t.globalAlpha=.75,P("rgba(4,10,22,0.7)"),t.fillRect(x-8*n,D-16*n,g+16*n,42*n);let H=$t((e.suit||0)/100,0,1),oe=$t(e.o2||0,0,1);if(t.globalAlpha=1,Ge(U.label,"SUIT",x,D-8*n,0,1),Ge(U.label,"OXYGEN",x,D+9*n,0,1),P("rgba(255,255,255,0.12)"),t.fillRect(x+52*n,D-11*n,g-52*n,6*n),t.fillRect(x+52*n,D+6*n,g-52*n,6*n),P(H<.3?Wo:zo),t.fillRect(x+52*n,D-11*n,(g-52*n)*H,6*n),P(oe<.25?Math.sin(u*8)>0?Wo:La:ln),t.fillRect(x+52*n,D+6*n,(g-52*n)*oe,6*n),oe<.25&&Ge(U.h2red,"LOW OXYGEN",l/2,a*.3,.5,.6+.4*Math.sin(u*6)),Mn("jump","jump",r.sit.x,r.sit.y,r.sr,fe.jump>0),e.useLabel){let be=170*n,Ie=46*n,We=r.fx+r.fr-be,vt=r.fy-Ie/2;Yn(on,We+be/2,vt+Ie/2,be*1.2,.35+.2*Math.sin(u*5)),un("use",We,vt,be,Ie,e.useLabel,1,1,!0)}xn("mute",r.muteX,e.muted?"muted":"mute"),xn("pause",r.pauseX,"pause"),w&&(xn("map",r.mapX,"map"),xn("hangar",r.hangarX,"hangar")),_n(e,u),Co(e,u),Po(e)}function ai(e,u){yo(e,u),Lo(e),e.markers&&ra(e,u),Yo(e),go(e,u),hi(e),Mi(e),wo(e,u),bo(e,u),Jn(e),ho(e,u),qo(e,u),Da(e),xn("cam",r.camX,"cam"),xn("mute",r.muteX,e.muted?"muted":"mute"),xn("pause",r.pauseX,"pause"),w&&(xn("map",r.mapX,"map"),xn("hangar",r.hangarX,"hangar")),_n(e,u),pr(e),sa(e),Co(e,u),Po(e)}function hr(e){let u=e.t||0,d=e.mode||"menu";if(d!==j){let m=j;j=d,Ee=u,xc[d]&&(m===""||m==="menu"||m==="over")&&($e=u),d==="upgrade"&&(X.focus=-1)}X.mode=j,X.screenAge=u-Ee}function Wr(e){let u=performance.now();E++,hr(e),Ke=0,t.setTransform(_,0,0,_,0,0),t.clearRect(0,0,l,a),ve();let d=e.t||0,m=j;m==="menu"?ki(e):m==="paused"?(ai(e,d),Ke=0,Vi(e)):m==="over"?Di(e):m==="upgrade"?Oi(e):m==="foot"?Io(e,d):ai(e,d),e.transition&&Ua(e);let h=nn(e);xc[m]&&jo(e,h+8*n),t.globalAlpha=1;let p=performance.now()-u;X.drawMs=X.drawMs?X.drawMs*.95+p*.05:p}return X}var Wp={fire:1,boost:1,brake:1},Xp={missile:1,jump:1,cam:1,pause:1},qp={space:1,surface:1,transition:1,foot:1},Lc=["upgrade0","upgrade1","upgrade2"],Yp={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},Kp={invertY:!1,tilt:!1,autoFire:!1},jp=600,Zp=.08,Qp=.35,$p=.15,Jp=.35,eh=.06,th=.3,nh=7,ih=12,oh=Math.PI/180,dr=(i,t,o)=>i<t?t:i>o?o:i;function Os(i,t,o){if(i<=t)return 0;let c=Math.min(1,(i-t)/(1-t));return(1-o)*c+o*c*c*c}var Ic=()=>(typeof performance<"u"?performance.now():Date.now())||1;function C1(i,t,o){let c={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},s=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,l=typeof document<"u"?document:null,a=typeof navigator<"u"?navigator:null,_=[];for(let W=0;W<12;W++)_.push({pid:-1,id:"",kind:0,sx:0,sy:0});let n={fire:0,boost:0,brake:0},E={missile:0,jump:0,cam:0,pause:0},M=[],w={ox:0,oy:0,x:0,y:0,radius:60},r=-1,L=-1,fe=0,X=0,pe=0,Q=0,U=Object.create(null),Re={fire:!1,boost:!1,brake:!1},Ce=0,ke=0,rt=!1,it=0,Dt=0,Ye=0,Wt=new Uint8Array(20),Pt={fire:!1,boost:!1,brake:!1},Xt=!1,Ge=!1,ue=0,nt=0,ut=0,Bt=4.9,k=!1,ne=!1,ve=0,P=0,Pe=()=>i.settings||Kp,ie=()=>t&&t.mode||"",_t=()=>t&&t.W||(f?f.innerWidth:800),je=()=>t&&t.H||(f?f.innerHeight:400),Ke=W=>!(t&&t.screenAge<W);function Ve(W,Me){if(s&&s[W]!==void 0){let st=s[W]+Me;s[W]=st>0?st:0}}function we(W){E[W]=Ic()}function Zt(W,Me){let st=E[W];return st?(E[W]=0,Me-st<jp):!1}function Ze(W){for(let Me=0;Me<M.length;Me++)if(M[Me]===W)return;M.length<16&&M.push(W)}function Lt(W){t&&(t.focus=W)}function ot(W){let Me=t&&t.focus>=0?t.focus:-1;Lt(Me<0?W>0?0:2:dr(Me+W,0,2))}function Mt(){let W=t&&t.focus>=0?t.focus:-1;W<0?Lt(1):Ze(Lc[W])}function Rt(){let W=ie();W==="menu"?Ze("campaign"):W==="over"?Ke(.7)&&Ze("retry"):W==="paused"?Ze("resume"):W==="upgrade"&&Ke(.55)&&Mt()}function q(){if(o&&o.getBoundingClientRect){let W=o.getBoundingClientRect();ve=W.left||0,P=W.top||0}}function he(W){try{o.setPointerCapture&&o.setPointerCapture(W.pointerId)}catch{}}function He(W){if(W.cancelable&&W.preventDefault(),W.pointerType==="mouse"&&W.button!==0)return;q(),an();let Me=W.clientX-ve,st=W.clientY-P,Et=t&&t.hit?t.hit(Me,st):null;if(Et){let ft=null;for(let Ot=0;Ot<_.length;Ot++)if(_[Ot].pid===-1){ft=_[Ot];break}if(!ft)return;ft.pid=W.pointerId,ft.id=Et,ft.sx=Me,ft.sy=st,Wp[Et]?(ft.kind=1,n[Et]++):Xp[Et]?(ft.kind=2,we(Et)):ft.kind=3,Ve(Et,1),he(W);return}r<0&&qp[ie()]&&Me<_t()*.45?(r=W.pointerId,w.radius=Math.min(70,je()*.16),w.ox=w.x=Me,w.oy=w.y=st,he(W)):L<0&&ie()==="foot"&&Me>=_t()*.45&&(L=W.pointerId,fe=Me,X=st,he(W))}function le(W){if(W.pointerId===L){let N=W.clientX-ve,$=W.clientY-P;pe+=N-fe,Q+=$-X,fe=N,X=$;return}if(W.pointerId!==r)return;let Me=W.clientX-ve,st=W.clientY-P;w.x=Me,w.y=st;let Et=Me-w.ox,ft=st-w.oy,Ot=Math.sqrt(Et*Et+ft*ft),fn=w.radius*1.15;if(Ot>fn){let N=(Ot-fn)/Ot;w.ox+=Et*N,w.oy+=ft*N}}function Xe(W,Me){let st=W.pointerId;if(st===r){r=-1;return}if(st===L){L=-1;return}for(let Et=0;Et<_.length;Et++){let ft=_[Et];if(ft.pid===st){if(Ve(ft.id,-1),ft.kind===1)n[ft.id]=Math.max(0,n[ft.id]-1);else if(ft.kind===3&&Me){let Ot=W.clientX-ve,fn=W.clientY-P,N=Ot-ft.sx,$=fn-ft.sy;(t&&t.hit&&t.hit(Ot,fn)===ft.id||N*N+$*$<400)&&Ze(ft.id)}ft.pid=-1,ft.id="",ft.kind=0}}}let ze=W=>Xe(W,!0),S=W=>Xe(W,!1);function T(W,Me){Re[W]!==Me&&(Re[W]=Me,Ve(W,Me?1:-1))}function C(){T("fire",!!U.Space),T("boost",!!(U.ShiftLeft||U.ShiftRight)),T("brake",!!U.KeyX)}function I(W){if(W.ctrlKey||W.metaKey||W.altKey)return;let Me=W.code;Yp[Me]&&W.cancelable&&W.preventDefault();let st=!U[Me]&&!W.repeat;if(U[Me]=!0,st){let Et=ie();switch(Me){case"KeyE":we("missile"),Ve("missile",1);break;case"KeyQ":we("jump"),Ve("jump",1);break;case"KeyC":we("cam"),Ve("cam",1);break;case"KeyP":case"Escape":we("pause");break;case"Enter":case"NumpadEnter":Rt();break;case"KeyM":Ze("mute");break;case"KeyF":Ze("use");break;case"KeyG":Ze("map");break;case"KeyH":Ze("hangar");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":Et==="upgrade"&&Ke(.55)&&Ze(Lc[Me.charCodeAt(Me.length-1)-49]);break;case"ArrowLeft":case"KeyA":Et==="upgrade"&&ot(-1);break;case"ArrowRight":case"KeyD":Et==="upgrade"&&ot(1);break}}C()}function G(W){let Me=W.code;U[Me]&&(U[Me]=!1,Me==="KeyE"?Ve("missile",-1):Me==="KeyQ"?Ve("jump",-1):Me==="KeyC"&&Ve("cam",-1),C())}function z(W,Me,st){if(Me===0){let Ot=ih*st;return Math.abs(W)<=Ot?0:W-(W>0?Ot:-Ot)}W*Me<0&&(W=0);let Et=nh*st,ft=Me-W;return Math.abs(ft)<=Et?Me:W+(ft>0?Et:-Et)}function Le(){if(!a||!a.getGamepads)return!1;let W=a.getGamepads();if(W){for(let Me=0;Me<W.length;Me++)if(W[Me]&&W[Me].connected!==!1)return!0}return!1}let Ne=(W,Me)=>{let st=W[Me];return!!st&&(st.pressed||st.value>.5)};function It(W,Me){Pt[W]!==Me&&(Pt[W]=Me,Ve(W,Me?1:-1))}let xe=["jump","missile","","cam","","missile","","","","pause"];function De(W){let Me=ie();if(Me==="menu"||Me==="over"||Me==="paused"||Me==="upgrade"){W===0||W===9?Me==="paused"&&W===9?we("pause"):Rt():Me==="upgrade"&&(W===14||W===15)&&ot(W===14?-1:1);return}if(W===8){Ze("use");return}let st=xe[W];st&&(we(st),Ve(st,1))}function Tt(W){let Me=W<xe.length?xe[W]:"";Me&&s&&s[Me]>0&&Ve(Me,-1)}function Gt(){if(it=0,Dt=0,!rt||!a||!a.getGamepads)return;let W=a.getGamepads(),Me=null;if(W){for(let $=0;$<W.length;$++)if(W[$]&&W[$].connected!==!1){Me=W[$];break}}if(!Me){It("fire",!1),It("boost",!1),It("brake",!1);return}let st=Me.buttons||[],Et=Me.axes||[],ft=Et.length>0?Et[0]:0,Ot=Et.length>1?Et[1]:0;Ne(st,14)?ft=-1:Ne(st,15)&&(ft=1),Ne(st,12)?Ot=-1:Ne(st,13)&&(Ot=1);let fn=Math.sqrt(ft*ft+Ot*Ot);if(fn>0){let $=Os(Math.min(1,fn),$p,Jp)/fn;it=ft*$,Dt=-Ot*$}let N=Math.min(st.length,Wt.length);for(let $=0;$<N;$++){let ae=Ne(st,$)?1:0,ee=Wt[$];Wt[$]=ae,ae&&!ee?De($):!ae&&ee&&Tt($)}ie()==="upgrade"&&Math.abs(ft)>.6&&Math.abs(Ye)<=.6&&ot(ft>0?1:-1),Ye=ft,It("fire",Ne(st,7)),It("boost",Ne(st,4)),It("brake",Ne(st,2)||Ne(st,6))}function v(W){let Me=W.accelerationIncludingGravity;if(!Me||Me.x==null)return;let st=typeof screen<"u"?screen.orientation:null,Et=(st&&st.angle||f&&f.orientation||0)*oh,ft=Math.cos(Et),Ot=Math.sin(Et),fn=Me.x*ft-Me.y*Ot,N=Me.z||0;Ge?(ue+=(fn-ue)*.35,nt+=(N-nt)*.35):(ue=fn,nt=N,Ge=!0),k&&(k=!1,ut=dr(ue,-3,3),Bt=nt)}function Kt(W){W===Xt||!f||(Xt=W,W?f.addEventListener("devicemotion",v):(f.removeEventListener("devicemotion",v),Ge=!1))}function an(){if(ne||!Pe().tilt)return;let W=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;W&&typeof W.requestPermission=="function"&&(ne=!0,W.requestPermission().catch(()=>{}))}function Ut(){Ge?(ut=dr(ue,-3,3),Bt=nt):k=!0}function ii(){for(let W=0;W<_.length;W++){let Me=_[W];Me.pid=-1,Me.id="",Me.kind=0}n.fire=n.boost=n.brake=0,r=-1,L=-1,pe=Q=0;for(let W in U)U[W]=!1;if(Re.fire=Re.boost=Re.brake=!1,Pt.fire=Pt.boost=Pt.brake=!1,Ce=ke=0,s)for(let W in s)s[W]=0}function $n(){ii(),E.missile=E.jump=E.cam=E.pause=0,M.length=0,c.taps.length=0,c.steerX=c.steerY=0,c.fire=c.boost=c.brake=c.missile=c.jump=c.cam=c.pause=!1}function Ei(){let W=Ic(),Me=Pe();Kt(!!Me.tilt),Gt();let st=0,Et=0,ft=i.time&&i.time.dt>0?Math.min(i.time.dt,.1):1/60,Ot=ie()==="foot",fn=(U.KeyD||!Ot&&U.ArrowRight?1:0)-(U.KeyA||!Ot&&U.ArrowLeft?1:0),N=(U.KeyW||!Ot&&U.ArrowUp?1:0)-(U.KeyS||!Ot&&U.ArrowDown?1:0);if(c.lookX=pe+(Ot?((U.ArrowRight?1:0)-(U.ArrowLeft?1:0))*260*ft:0),c.lookY=Q+(Ot?((U.ArrowDown?1:0)-(U.ArrowUp?1:0))*200*ft:0),pe=0,Q=0,Ce=z(Ce,fn,ft),ke=z(ke,N,ft),r>=0){let ae=w.radius>0?w.radius:60,ee=(w.x-w.ox)/ae,Ae=-(w.y-w.oy)/ae,Fe=Math.sqrt(ee*ee+Ae*Ae);if(Fe>1e-6){let F=Os(Math.min(1,Fe),Zp,Qp)/Fe;st=ee*F,Et=Ae*F}}else if(Ce!==0||ke!==0)st=Ce,Et=ke;else if(it!==0||Dt!==0)st=it,Et=Dt;else if(Me.tilt&&Ge){let ae=-(ue-ut)/4.1202,ee=-(nt-Bt)/(9.81*.35),Ae=Math.sqrt(ae*ae+ee*ee);if(Ae>1e-6){let Fe=Os(Math.min(1,Ae),eh,th)/Ae;st=ae*Fe,Et=ee*Fe}}Me.invertY&&(Et=-Et),c.steerX=dr(st,-1,1),c.steerY=dr(Et,-1,1),c.fire=n.fire>0||Re.fire||Pt.fire,c.boost=n.boost>0||Re.boost||Pt.boost,c.brake=n.brake>0||Re.brake||Pt.brake,c.missile=Zt("missile",W),c.jump=Zt("jump",W),c.cam=Zt("cam",W),c.pause=Zt("pause",W);let $=c.taps;$.length=0;for(let ae=0;ae<M.length;ae++)$.push(M[ae]);return M.length=0,c}let Hn=()=>ii(),qn=()=>{l&&l.hidden&&ii()},Nn=()=>{rt=!0},yn=()=>{rt=Le()},Tn=W=>{W.cancelable&&W.preventDefault()};o&&(o.style&&(o.style.touchAction="none"),o.addEventListener("pointerdown",He,{passive:!1}),o.addEventListener("pointermove",le),o.addEventListener("pointerup",ze),o.addEventListener("pointercancel",S),o.addEventListener("contextmenu",Tn)),f&&(f.addEventListener("keydown",I),f.addEventListener("keyup",G),f.addEventListener("blur",Hn),f.addEventListener("resize",q),f.addEventListener("gamepadconnected",Nn),f.addEventListener("gamepaddisconnected",yn)),l&&l.addEventListener("visibilitychange",qn),rt=Le(),q();function oi(){Kt(!1),o&&(o.removeEventListener("pointerdown",He),o.removeEventListener("pointermove",le),o.removeEventListener("pointerup",ze),o.removeEventListener("pointercancel",S),o.removeEventListener("contextmenu",Tn)),f&&(f.removeEventListener("keydown",I),f.removeEventListener("keyup",G),f.removeEventListener("blur",Hn),f.removeEventListener("resize",q),f.removeEventListener("gamepadconnected",Nn),f.removeEventListener("gamepaddisconnected",yn)),l&&l.removeEventListener("visibilitychange",qn)}return{read:Ei,calibrateTilt:Ut,reset:$n,dispose:oi,get joystick(){return r>=0?w:null}}}function I1(i,t){let o=i.camera,c=new re,s=new re,f=new re,l=new re,a=new re,_=new re(0,1,0),n=new Un,E=!0,M=66,w=0,r=!1,L=1;function fe(pe){pe!==r&&(r=pe,t&&(pe?o.add(t.group):o.remove(t.group)),i.player&&i.player.setVisible&&i.player.setVisible(!pe))}function X(pe,Q){M=E?Q:Hi(M,Q,4,pe),Math.abs(o.fov-M)>.05&&(o.fov=M,o.updateProjectionMatrix())}return{snap(){E=!0},setAspect(pe){L=pe},get cockpit(){return r},update(pe,Q){let U=i.player;if(!U)return;U.forward(l),U.up(a);let Re=i.astronaut&&i.astronaut.active,Ce=!Re&&(i.settings.cameraMode==="cockpit"||!!i.forceCockpit)&&Q!=="menu"&&Q!=="over"&&U.alive!==!1;if(fe(Ce),Re){i.player.setVisible&&i.player.setVisible(!0),i.astronaut.placeCamera(o),X(pe,72),E=!1;return}if(Q==="menu")w+=pe*.1,o.position.set(U.position.x+Math.cos(w)*15,U.position.y+4+Math.sin(w*.7)*2,U.position.z+Math.sin(w)*15),o.up.set(0,1,0),o.lookAt(U.position.x-l.x*6,U.position.y+1,U.position.z-l.z*6);else if(r)c.set(0,.62,-.9).applyQuaternion(U.quaternion),o.position.copy(U.position).add(c),o.quaternion.copy(U.quaternion),U.object&&U.object.userData&&U.object.userData.bank&&o.rotateZ(U.object.userData.bank*.6);else{let it=U.mode==="hover",Dt=(it?14:12.5)+(U.boosting?4:0)+zt((U.speed||0)/150,0,1)*2;if(s.set(0,it?4.4:3.4,Dt).applyQuaternion(U.quaternion),it&&(s.y=Math.max(s.y,3.6)),E?c.copy(s):c.lerp(s,1-Math.exp(-pe*(it?6:7))),o.position.copy(U.position).add(c),it&&i.world&&i.world.heightAt){let Ye=i.world.heightAt(o.position.x,o.position.z)+2.5;o.position.y<Ye&&(o.position.y=Ye)}it?_.set(0,1,0):(_.lerp(a,E?1:1-Math.exp(-pe*3)),_.lengthSq()<1e-6&&_.set(0,1,0),_.normalize()),f.copy(U.position).addScaledVector(l,24).addScaledVector(a,1.8),o.up.copy(_),o.lookAt(f)}let ke=(r?74:66)+(U.boosting?9:0)+zt(((U.speed||70)-70)/80,-.5,1)*4;L<1&&(ke=Math.min(100,ke/Math.max(.55,L)*.75)),M=E?ke:Hi(M,ke,4,pe),Math.abs(o.fov-M)>.05&&(o.fov=M,o.updateProjectionMatrix());let rt=i.fx;rt&&rt.shakeOffset&&(o.position.add(rt.shakeOffset),rt.shakeRoll&&o.rotateZ(rt.shakeRoll)),E=!1}}}export{An as a,Yi as b,b_ as c,xl as d,Ea as e,R_ as f,zt as g,Hi as h,cs as i,El as j,fs as k,A_ as l,Rr as m,C_ as n,_i as o,D_ as p,B_ as q,Pl as r,Il as s,Ho as t,K_ as u,Z_ as v,Q_ as w,fo as x,i1 as y,ic as z,ac as A,rc as B,sc as C,l1 as D,c1 as E,E1 as F,R1 as G,y1 as H,C1 as I,I1 as J};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
