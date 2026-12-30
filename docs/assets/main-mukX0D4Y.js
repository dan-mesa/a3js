var wd=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)wd(n,r,{get:e[r],enumerable:!0});return t&1||wd(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},lm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=`attached`,a=`detached`,o=1e3,s=1001,c=1002,l=1003,u=1004,d=1004,f=1005,p=1005,m=1006,h=1007,g=1007,_=1008,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,I=1028,te=1029,ne=1030,re=1031,ie=1032,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,ct=36492,L=36494,lt=36495,ut=36283,dt=36284,R=36285,ft=36286,pt=2200,mt=2201,ht=2202,gt=2300,_t=2301,vt=2302,yt=2303,bt=2400,xt=2401,St=2402,Ct=2500,wt=2501,Tt=3200,Et=3201,en=3202,tn=3203,nn=`srgb`,rn=`srgb-linear`,an=`linear`,on=`srgb`,sn=7680,cn=7681,ln=7682,un=7683,dn=34055,fn=34056,pn=5386,mn=35044,hn=35048,gn=35040,_n=35045,vn=35049,yn=35041,bn=35046,xn=35050,Sn=35042,Cn=`300 es`,wn=2e3,Tn=2001,En={COMPUTE:`compute`,RENDER:`render`},er={PERSPECTIVE:`perspective`,LINEAR:`linear`,FLAT:`flat`},tr={NORMAL:`normal`,CENTROID:`centroid`,SAMPLE:`sample`,FIRST:`first`,EITHER:`either`},nr={TEXTURE_COMPARE:`depthTextureCompare`},rr={NONE:0,SHARED:1,FULL:2};function ir(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function ar(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}var or={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<`u`&&(or.Float16Array=Float16Array);function sr(e,t){return new or[e](t)}function cr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ur(){let e=lr(`canvas`);return e.style.display=`block`,e}var dr={},fr=null;function pr(e){fr=e}function mr(){return fr}function hr(...e){let t=`THREE.`+e.shift();fr?fr(`log`,t,...e):console.log(t,...e)}function gr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _r(...e){let t=e.join(` `);t in dr||(dr[t]=!0,z(...e))}var vr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},br=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xr=1234567,Sr=Math.PI/180,Cr=180/Math.PI;function wr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(br[e&255]+br[e>>8&255]+br[e>>16&255]+br[e>>24&255]+`-`+br[t&255]+br[t>>8&255]+`-`+br[t>>16&15|64]+br[t>>24&255]+`-`+br[n&63|128]+br[n>>8&255]+`-`+br[n>>16&255]+br[n>>24&255]+br[r&255]+br[r>>8&255]+br[r>>16&255]+br[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function Tr(e,t){return(e%t+t)%t}function Er(e,t,n){return(1-n)*e+n*t}function ei(e){return 2**Math.floor(Math.log2(e))}function ti(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ni(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ri(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ii={DEG2RAD:Sr,RAD2DEG:Cr,generateUUID:wr,clamp:V,euclideanModulo:Tr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Er,damp:function(e,t,n,r){return Er(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Tr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xr=e);let t=xr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sr},radToDeg:function(e){return e*Cr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ei,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ri,denormalize:ni},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oi.copy(this).projectOnVector(e),this.sub(oi)}reflect(e){return this.sub(oi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oi=new U,si=new ai,ci=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _r(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(li.makeScale(e,t)),this}rotate(e){return _r(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(li.makeRotation(-e)),this}translate(e,t){return _r(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(li.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},li=new ci,ui=new ci().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),di=new ci().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fi=function(){let e={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pi(e.r),e.g=pi(e.g),e.b=pi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mi(e.r),e.g=mi(e.g),e.b=mi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?an:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:ui,fromXYZ:di,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:r,transfer:on,toXYZ:ui,fromXYZ:di,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),e}();function pi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hi,gi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=lr(`canvas`)),hi.width=e.width,hi.height=e.height;let t=hi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pi(t[e]/255)*255):t[e]=pi(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_i=0,vi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_i++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yi(r[t].image)):e.push(yi(r[t]))}else e=yi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var bi=class extends vi{constructor(e=null){_r(`Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.`),super(e),this.isSource=!0}},xi=0,Si=new U,Ci=class e extends yr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=m,o=_,c=P,l=y,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=wr(),this.name=``,this.source=new vi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ci,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Si).x}get height(){return this.source.getSize(Si).y}get depth(){return this.source.getSize(Si).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null,Ci.DEFAULT_MAPPING=300,Ci.DEFAULT_ANISOTROPY=1;var wi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ti=class extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wi(0,0,e,t),this.scissorTest=!1,this.viewport=new wi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ci({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ei=class extends Ti{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ta=class extends Ei{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ea(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},na=class extends Ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ra=class extends Ei{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new na(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ia.setFromMatrixColumn(e,0).length(),i=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oa,e,sa)}lookAt(e,t,n){let r=this.elements;return ua.subVectors(e,t),ua.lengthSq()===0&&(ua.z=1),ua.normalize(),ca.crossVectors(n,ua),ca.lengthSq()===0&&(Math.abs(n.z)===1?ua.x+=1e-4:ua.z+=1e-4,ua.normalize(),ca.crossVectors(n,ua)),ca.normalize(),la.crossVectors(ua,ca),r[0]=ca.x,r[4]=la.x,r[8]=ua.x,r[1]=ca.y,r[5]=la.y,r[9]=ua.y,r[2]=ca.z,r[6]=la.z,r[10]=ua.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ia.set(r[0],r[1],r[2]).length(),o=ia.set(r[4],r[5],r[6]).length(),s=ia.set(r[8],r[9],r[10]).length();i<0&&(a=-a),aa.copy(this);let c=1/a,l=1/o,u=1/s;return aa.elements[0]*=c,aa.elements[1]*=c,aa.elements[2]*=c,aa.elements[4]*=l,aa.elements[5]*=l,aa.elements[6]*=l,aa.elements[8]*=u,aa.elements[9]*=u,aa.elements[10]*=u,t.setFromRotationMatrix(aa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ia=new U,aa=new W,oa=new U(0,0,0),sa=new U(1,1,1),ca=new U,la=new U,ua=new U,da=new W,fa=new ai,pa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return da.makeRotationFromQuaternion(e),this.setFromRotationMatrix(da,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fa.setFromEuler(this),this.setFromQuaternion(fa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pa.DEFAULT_ORDER=`XYZ`;var ma=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ha=0,ga=new U,_a=new ai,va=new W,ya=new U,ba=new U,xa=new U,Sa=new ai,Ca=new U(1,0,0),wa=new U(0,1,0),Ta=new U(0,0,1),Ea={type:`added`},eo={type:`removed`},to={type:`childadded`,child:null},no={type:`childremoved`,child:null},ro=!0,io=!0,ao=class e extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=wr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new pa,r=new ai,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new ci}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=ro,this.matrixWorldAutoUpdate=io,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(Ca,e)}rotateY(e){return this.rotateOnAxis(wa,e)}rotateZ(e){return this.rotateOnAxis(Ta,e)}translateOnAxis(e,t){return ga.copy(e).applyQuaternion(this.quaternion),this.position.add(ga.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ca,e)}translateY(e){return this.translateOnAxis(wa,e)}translateZ(e){return this.translateOnAxis(Ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(ba,ya,this.up):va.lookAt(ya,ba,this.up),this.quaternion.setFromRotationMatrix(va),r&&(va.extractRotation(r.matrixWorld),_a.setFromRotationMatrix(va),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,xa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Sa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ro}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ro=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),io}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),io=e}};ao.DEFAULT_UP=new U(0,1,0);var oo=class extends ao{constructor(){super(),this.isGroup=!0,this.type=`Group`}},so={type:`move`},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(so)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},uo={h:0,s:0,l:0},fo={h:0,s:0,l:0};function po(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fi.workingColorSpace){return this.r=e,this.g=t,this.b=n,fi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fi.workingColorSpace){if(e=Tr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=po(i,r,e+1/3),this.g=po(i,r,e),this.b=po(i,r,e-1/3)}return fi.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=lo[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return fi.workingToColorSpace(mo.copy(this),e),Math.round(V(mo.r*255,0,255))*65536+Math.round(V(mo.g*255,0,255))*256+Math.round(V(mo.b*255,0,255))}getHexString(e=nn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fi.workingColorSpace){fi.workingToColorSpace(mo.copy(this),t);let n=mo.r,r=mo.g,i=mo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fi.workingColorSpace){return fi.workingToColorSpace(mo.copy(this),t),e.r=mo.r,e.g=mo.g,e.b=mo.b,e}getStyle(e=nn){fi.workingToColorSpace(mo.copy(this),e);let t=mo.r,n=mo.g,r=mo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(uo),this.setHSL(uo.h+e,uo.s+t,uo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uo),e.getHSL(fo),uo.s===0&&(uo.h=fo.h),fo.s===0&&(fo.h=uo.h);let n=Er(uo.h,fo.h,t),r=Er(uo.s,fo.s,t),i=Er(uo.l,fo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mo=new G;G.NAMES=lo;var ho=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},go=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_o=class extends ao{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pa,this.environmentIntensity=1,this.environmentRotation=new pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=new U,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=new wi,ns=new wi,rs=new wi,is=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vo.subVectors(e,t),r.cross(vo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vo.subVectors(r,t),yo.subVectors(n,t),bo.subVectors(e,t);let a=vo.dot(vo),o=vo.dot(yo),s=vo.dot(bo),c=yo.dot(yo),l=yo.dot(bo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xo)!==null&&xo.x>=0&&xo.y>=0&&xo.x+xo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xo.x),s.addScaledVector(a,xo.y),s.addScaledVector(o,xo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ts.setScalar(0),ns.setScalar(0),rs.setScalar(0),ts.fromBufferAttribute(e,t),ns.fromBufferAttribute(e,n),rs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ts,i.x),a.addScaledVector(ns,i.y),a.addScaledVector(rs,i.z),a}static isFrontFacing(e,t,n,r){return vo.subVectors(n,t),yo.subVectors(e,t),vo.cross(yo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vo.subVectors(this.c,this.b),yo.subVectors(this.a,this.b),vo.cross(yo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;So.subVectors(r,n),Co.subVectors(i,n),To.subVectors(e,n);let s=So.dot(To),c=Co.dot(To);if(s<=0&&c<=0)return t.copy(n);Eo.subVectors(e,r);let l=So.dot(Eo),u=Co.dot(Eo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(So,a);es.subVectors(e,i);let f=So.dot(es),p=Co.dot(es);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Co,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(So,a).addScaledVector(Co,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ss):ss.fromBufferAttribute(r,t),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),gs.subVectors(this.max,hs),ls.subVectors(e.a,hs),us.subVectors(e.b,hs),ds.subVectors(e.c,hs),!bs(ys,ls,us,ds,gs)))return!1;fs.subVectors(us,ls),ps.subVectors(ds,us),ms.subVectors(ls,ds);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-ms.z,ms.y,fs.z,0,-fs.x,ps.z,0,-ps.x,ms.z,0,-ms.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-ms.y,ms.x,0];return bs(t,ls,us,ds,gs)?(_s.crossVectors(fs,ps),t=[_s.x,_s.y,_s.z],bs(t,ls,us,ds,gs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new U,new U,new U,new U,new U,new U,new U,new U],ss=new U,cs=new as,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,vs=new U,ys=[1,0,0,0,1,0,0,0,1];function bs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vs.fromArray(e,a);let o=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),s=t.dot(vs),c=n.dot(vs),l=r.dot(vs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xs=new U,Ss=new H,Cs=0,ws=class extends yr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mn,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:ti(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix4(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyNormalMatrix(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.transformDirection(e),this.setXYZ(t,xs.x,xs.y,xs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.array):Math.round(e*t)}},Ts=class extends ws{constructor(e,t,n){super(new Int8Array(e),t,n)}},Es=class extends ws{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ec=class extends ws{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},tc=class extends ws{constructor(e,t,n){super(new Int16Array(e),t,n)}},nc=class extends ws{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rc=class extends ws{constructor(e,t,n){super(new Int32Array(e),t,n)}},ic=class extends ws{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ac=class extends ws{constructor(e,t,n){typeof Float16Array<`u`?super(new Float16Array(e),t,n):(_r(`Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array.`),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},K=class extends ws{constructor(e,t,n){super(new Float32Array(e),t,n)}},oc=new as,sc=new U,cc=new U,lc=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sc.subVectors(e,this.center);let t=sc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sc.copy(e.center).add(cc)),this.expandByPoint(sc.copy(e.center).sub(cc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uc=0,dc=new W,fc=new ao,pc=new U,mc=new as,hc=new as,gc=new U,_c=new U,vc=new U,q=class e extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=wr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ic:nc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ci().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dc.makeRotationFromQuaternion(e),this.applyMatrix4(dc),this}rotateX(e){return dc.makeRotationX(e),this.applyMatrix4(dc),this}rotateY(e){return dc.makeRotationY(e),this.applyMatrix4(dc),this}rotateZ(e){return dc.makeRotationZ(e),this.applyMatrix4(dc),this}translate(e,t,n){return dc.makeTranslation(e,t,n),this.applyMatrix4(dc),this}scale(e,t,n){return dc.makeScale(e,t,n),this.applyMatrix4(dc),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pc).negate(),this.translate(pc.x,pc.y,pc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mc.setFromBufferAttribute(n),this.morphTargetsRelative?(_c.addVectors(this.boundingBox.min,mc.min),vc.addVectors(this.boundingBox.max,mc.max),this.boundingBox.expandByPoint(_c),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(mc.min),this.boundingBox.expandByPoint(mc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(mc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hc.setFromBufferAttribute(n),this.morphTargetsRelative?(_c.addVectors(mc.min,hc.min),vc.addVectors(mc.max,hc.max),mc.expandByPoint(_c),mc.expandByPoint(vc)):(mc.expandByPoint(hc.min),mc.expandByPoint(hc.max))}mc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gc.fromBufferAttribute(a,t),o&&(pc.fromBufferAttribute(e,t),gc.add(pc)),r=Math.max(r,n.distanceToSquared(gc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ws(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ws(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gc.fromBufferAttribute(e,t),gc.normalize(),e.setXYZ(t,gc.x,gc.y,gc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ws(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mn,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xc=new U,Sc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ti(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix4(e),this.setXYZ(t,xc.x,xc.y,xc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyNormalMatrix(e),this.setXYZ(t,xc.x,xc.y,xc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.transformDirection(e),this.setXYZ(t,xc.x,xc.y,xc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){hr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ws(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.data.array):Math.round(e*t)}},Cc=new U,wc=new U,Tc=new ci,Ec=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cc.subVectors(n,t).cross(wc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tc.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},el=0,tl=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:el++}),this.uuid=wr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ec().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nl=class extends tl{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rl,il=new U,al=new U,ol=new U,sl=new H,cl=new H,ll=new W,ul=new U,dl=new U,fl=new U,pl=new H,ml=new H,hl=new H,gl=class extends ao{constructor(e=new nl){if(super(),this.isSprite=!0,this.type=`Sprite`,rl===void 0){rl=new q;let e=new yc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rl.setIndex([0,1,2,0,2,3]),rl.setAttribute(`position`,new Sc(e,3,0,!1)),rl.setAttribute(`uv`,new Sc(e,2,3,!1))}this.geometry=rl,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),al.setFromMatrixScale(this.matrixWorld),ll.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ol.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&al.multiplyScalar(-ol.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_l(ul.set(-.5,-.5,0),ol,a,al,r,i),_l(dl.set(.5,-.5,0),ol,a,al,r,i),_l(fl.set(.5,.5,0),ol,a,al,r,i),pl.set(0,0),ml.set(1,0),hl.set(1,1);let o=e.ray.intersectTriangle(ul,dl,fl,!1,il);if(o===null&&(_l(dl.set(-.5,.5,0),ol,a,al,r,i),ml.set(0,1),(o=e.ray.intersectTriangle(ul,fl,dl,!1,il))===null))return;let s=e.ray.origin.distanceTo(il);s<e.near||s>e.far||t.push({distance:s,point:il.clone(),uv:is.getInterpolation(il,ul,dl,fl,pl,ml,hl,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _l(e,t,n,r,i,a){sl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cl.copy(sl):(cl.x=a*sl.x-i*sl.y,cl.y=i*sl.x+a*sl.y),e.copy(t),e.x+=cl.x,e.y+=cl.y,e.applyMatrix4(ll)}var vl=new U,yl=new U,bl=class extends ao{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){vl.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(vl);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){vl.setFromMatrixPosition(e.matrixWorld),yl.setFromMatrixPosition(this.matrixWorld);let n=vl.distanceTo(yl)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},xl=new U,Sl=new U,Cl=new U,wl=new U,Tl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xl.copy(this.origin).addScaledVector(this.direction,t),xl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sl.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(Sl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=wl.dot(this.direction),s=-wl.dot(Cl),c=wl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sl).addScaledVector(Cl,d),f}intersectSphere(e,t){if(e.radius<0)return null;xl.subVectors(e.center,this.origin);let n=xl.dot(this.direction),r=xl.dot(xl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=I*ae-te*ie,ce=ne*te-re*I;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ee*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},El=class extends tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},eu=new W,tu=new Tl,nu=new lc,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new U,uu=new H,du=new H,fu=new H,pu=new wi,mu=new wi,hu=new U,gu=new U,J=class extends ao{constructor(e=new q,t=new El){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){mu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(pu.fromBufferAttribute(a[e],t),o?mu.addScaledVector(pu,r):mu.addScaledVector(pu.sub(n),r))}n.add(mu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(i),tu.copy(e.ray).recast(e.near),nu.containsPoint(tu.origin)===!1&&(tu.intersectSphere(nu,ru)===null||tu.origin.distanceToSquared(ru)>(e.far-e.near)**2)||(eu.copy(i).invert(),tu.copy(e.ray).applyMatrix4(eu),(n.boundingBox===null||tu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_u(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_u(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_u(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_u(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _u(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,iu),e.getVertexAttribute(`position`,c,au),e.getVertexAttribute(`position`,l,ou);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gu.copy(s),gu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gu);return c<n.near||c>n.far?null:{distance:c,point:gu.clone(),object:e}}(e,t,n,r,iu,au,ou,hu);if(u){let t=new U;is.getBarycoord(hu,iu,au,ou,t),i&&(e.getVertexAttribute(`uv`,s,uu),e.getVertexAttribute(`uv`,c,du),e.getVertexAttribute(`uv`,l,fu),u.uv=new H().addScaledVector(uu,t.x).addScaledVector(du,t.y).addScaledVector(fu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,uu),e.getVertexAttribute(`uv1`,c,du),e.getVertexAttribute(`uv1`,l,fu),u.uv1=new H().addScaledVector(uu,t.x).addScaledVector(du,t.y).addScaledVector(fu,t.z)),o&&(e.getVertexAttribute(`normal`,s,su),e.getVertexAttribute(`normal`,c,cu),e.getVertexAttribute(`normal`,l,lu),u.normal=new U().addScaledVector(su,t.x).addScaledVector(cu,t.y).addScaledVector(lu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};is.getNormal(iu,au,ou,n.normal),u.face=n,u.barycoord=t}return u}var vu=new wi,yu=new wi,bu=new wi,xu=new wi,Su=new wi,Cu=new U,wu=new lc,Tu=new W,Eu=new Tl,ed=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new as),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingBox.expandByPoint(Cu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingSphere.expandByPoint(Cu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(r),e.ray.intersectsSphere(wu)!==!1&&(Tu.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Tu),this.boundingBox===null||Eu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Eu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Su.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Su),n.x=Su.x,n.y=Su.y,n.z=Su.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wi,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yu.fromBufferAttribute(r.attributes.skinIndex,e),bu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vu.copy(t),t.set(0,0,0,0)):(vu.set(t.x,t.y,t.z,1),t.set(0,0,0)),vu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bu.getComponent(e);if(r!==0){let i=yu.getComponent(e);xu.copy(vu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xu,r)}}return t.isVector4&&(t.w=vu.w),t.applyMatrix4(this.bindMatrixInverse)}},td=class extends ao{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nd=class extends Ci{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new W,id=new W,ad=class e{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:id;rd.multiplyMatrices(i,t[r]),rd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nd(t,e,e,P,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new td),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},od=class extends ws{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sd=new W,cd=new W,ld=[],ud=new as,dd=new W,fd=new J,pd=new lc,md=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),ud.copy(e.boundingBox).applyMatrix4(sd),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),pd.copy(e.boundingSphere).applyMatrix4(sd),this.boundingSphere.union(pd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fd.geometry=this.geometry,fd.material=this.material,fd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(n),e.ray.intersectsSphere(pd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sd),cd.multiplyMatrices(n,sd),fd.matrixWorld=cd,fd.raycast(e,ld);for(let e=0,n=ld.length;e<n;e++){let n=ld[e];n.instanceId=i,n.object=this,t.push(n)}ld.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(r*this.count),r,this.count,I,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hd=new lc,gd=new H(.5,.5),_d=new U,vd=class{constructor(e=new Ec,t=new Ec,n=new Ec,r=new Ec,i=new Ec,a=new Ec){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hd)}intersectsSprite(e){return hd.center.set(0,0,0),hd.radius=.7071067811865476+gd.distanceTo(e.center),hd.applyMatrix4(e.matrixWorld),this.intersectsSphere(hd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_d.x=r.normal.x>0?e.max.x:e.min.x,_d.y=r.normal.y>0?e.max.y:e.min.y,_d.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_d)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new W,bd=class e{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vd),n[e].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function xd(e,t){return e-t}function Sd(e,t){return e.z-t.z}function Cd(e,t){return t.z-e.z}var t=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Td=new W,Ed=new G(1,1,1),ef=new vd,tf=new bd,nf=new as,rf=new lc,af=new U,of=new U,sf=new U,cf=new U,lf=new t,uf=new J,df=[];function ff(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function pf(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var mf=class extends J{constructor(e,t,n=t*2,r){super(new q,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new nd(new Uint32Array(e*e),e,e,te,w)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new nd(new Float32Array(e*e*4),e,e,P,T);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new nd(new Float32Array(e*e*4).fill(1),e,e,P,T);t.colorSpace=fi.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new ws(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ws(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingBoxAt(r,nf).applyMatrix4(Td),e.union(nf)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lc);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingSphereAt(r,rf).applyMatrix4(Td),e.union(rf)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=ar(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Td.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(Ed.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?i[o=ar(this._availableGeometryIds)]=r:(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);ff(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,ir(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,ir(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new as,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(af.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new lc;this.getBoundingBoxAt(e,nf),nf.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),af.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(af))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);pf(this._multiDrawCounts,r),pf(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);pf(this._mergedDrawCounts,a),pf(this._mergedDrawStarts,o),pf(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),pf(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),pf(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),pf(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new q,this._initializeGeometry(r));let i=this.geometry;r.index&&pf(r.index.array,i.index.array);for(let e in r.attributes)pf(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(i),e.ray.intersectsSphere(rf)!==!1){uf.material=this.material,uf.geometry.index=a.index,uf.geometry.attributes=a.attributes,uf.geometry.boundingBox===null&&(uf.geometry.boundingBox=new as),uf.geometry.boundingSphere===null&&(uf.geometry.boundingSphere=new lc);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];uf.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,uf.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,uf.geometry.boundingBox),this.getBoundingSphereAt(o,uf.geometry.boundingSphere),uf.raycast(e,df);for(let e=0,n=df.length;e<n;e++){let n=df[e];n.object=this,n.batchId=a,t.push(n)}df.length=0}uf.material=null,uf.geometry.index=null,uf.geometry.attributes={},uf.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?tf:ef;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){Td.copy(this.matrixWorld).invert(),of.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Td),sf.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Td);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td);let n=!1;if(h&&(n=!_.intersectsSphere(rf)),!n){let n=m[t],r=cf.subVectors(rf.center,of).dot(sf);lf.push(n.start,n.count,r,e)}}let t=lf.list,i=this.customSort;i===null?t.sort(n.transparent?Cd:Sd):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}lf.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td),n=!_.intersectsSphere(rf)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},hf=class extends tl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gf=new U,_f=new U,vf=new W,yf=new Tl,bf=new lc,xf=new U,Sf=new U,Cf=class extends ao{constructor(e=new q,t=new hf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gf.fromBufferAttribute(t,e-1),_f.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gf.distanceTo(_f);e.setAttribute(`lineDistance`,new K(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bf.copy(n.boundingSphere),bf.applyMatrix4(r),bf.radius+=i,e.ray.intersectsSphere(bf)===!1)return;vf.copy(r).invert(),yf.copy(e.ray).applyMatrix4(vf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wf(this,e,yf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wf(this,e,yf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wf(this,e,yf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wf(this,e,yf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gf.fromBufferAttribute(s,i),_f.fromBufferAttribute(s,a),n.distanceSqToSegment(gf,_f,xf,Sf)>r)return;xf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xf);if(!(c<t.near||c>t.far))return{distance:c,point:Sf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tf=new U,Ef=new U,ep=class extends Cf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tf.distanceTo(Ef);e.setAttribute(`lineDistance`,new K(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tp=class extends Cf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},np=class extends tl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new W,ip=new Tl,ap=new lc,op=new U,sp=class extends ao{constructor(e=new q,t=new np){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(r),ap.radius+=i,e.ray.intersectsSphere(ap)===!1)return;rp.copy(r).invert(),ip.copy(e.ray).applyMatrix4(rp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);op.fromBufferAttribute(l,n),cp(op,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)op.fromBufferAttribute(l,a),cp(op,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cp(e,t,n,r,i,a,o){let s=ip.distanceSqToPoint(e);if(s<n){let n=new U;ip.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lp=class extends Ci{constructor(e,t,n,r,i=m,a=m,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},up=class extends lp{constructor(e,t,n,r,i,a,o,s){super({},e,t,n,r,i,a,o,s),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},dp=class extends Ci{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=l,this.minFilter=l,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new vi(Object.assign({},e.image)),this}},fp=class extends Ci{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},pp=class extends fp{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=s,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends fp{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},hp=class extends Ci{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gp=class extends Ci{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_p=class extends Ci{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let l=e?e.parentNode:null;l!==null&&`requestPaint`in l&&(l.onpaint=()=>{this.needsUpdate=!0},l.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&`onpaint`in e&&(e.onpaint=null),super.dispose()}},vp=class extends Ci{constructor(e,t,n=w,r,i,a,o=l,s=l,c,u=F,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yp=class extends vp{constructor(e,t=w,n=301,r,i,a=l,o=l,s,c=F){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bp=class extends Ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xp=class e extends q{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sp=class e extends q{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cp=class e extends q{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wp=class e extends q{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tp=class e extends wp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ep=class e extends q{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},em=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tm=new U,nm=new U,rm=new U,im=new is,am=class extends q{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(Sr*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=im;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),im.getNormal(rm),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=im[s[e]],d=im[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(rm.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:rm.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;tm.fromBufferAttribute(i,t),nm.fromBufferAttribute(i,n),u.push(tm.x,tm.y,tm.z),u.push(nm.x,nm.y,nm.z)}this.setAttribute(`position`,new K(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},om=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sm=class extends om{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cm=class extends sm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var um=new U,dm=new U,fm=new n,pm=new n,mm=new n,hm=class extends om{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dm.subVectors(n[0],n[1]).add(n[0]),s=dm);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(um.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=um),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fm.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fm.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fm.calc(o),pm.calc(o),mm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _m(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ym=class extends om{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bm=class extends om{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y),vm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xm=class extends om{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sm=class extends om{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cm=class extends om{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wm=class extends om{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y),_m(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tm=class extends om{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gm(a,o.x,s.x,c.x,l.x),gm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Em=Object.freeze({__proto__:null,ArcCurve:cm,CatmullRomCurve3:hm,CubicBezierCurve:ym,CubicBezierCurve3:bm,EllipseCurve:sm,LineCurve:xm,LineCurve3:Sm,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:wm,SplineCurve:Tm}),eh=class extends om{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Em[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Em[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},th=class extends eh{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xm(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cm(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ym(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nh=class extends th{constructor(e){super(e),this.uuid=wr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new th().fromJSON(n))}return this}};function rh(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ih(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ih(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hh(o))}i.sort(dh);for(let e=0;e<i.length;e++)n=fh(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return oh(a,o,n,s,c,l,0),o}function ih(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eh(i/r|0,e[i],e[i+1],a);return a&&bh(a,a.next)&&(eg(a),a=a.next),a}function ah(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bh(n,n.next)||yh(n.prev,n,n.next)===0)){if(eg(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function oh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ch(e,r,i,a):sh(e))t.push(c.i,e.i,l.i),eg(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lh(ah(e),t),oh(e,t,n,r,i,a,2)):o===2&&uh(e,t,n,r,i,a):oh(ah(e),t,n,r,i,a,1);break}}}function sh(e){let t=e.prev,n=e.next;if(yh(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_h(r,o,i,s,a,c,p.x,p.y)&&yh(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ch(e,t,n,r){let i=e.prev,a=e.next;if(yh(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mh(f,p,t,n,r),_=mh(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lh(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bh(r,i)&&xh(r,n,n.next,i)&&wh(r,i)&&wh(i,r)&&(t.push(r.i,n.i,i.i),eg(n),eg(n.next),n=e=i),n=n.next}while(n!==e);return ah(n)}function uh(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vh(o,e)){let s=Th(o,e);o=ah(o,o.next),s=ah(s,s.next),oh(o,t,n,r,i,a,0),oh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dh(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fh(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bh(e,n))return n;do{if(bh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ph(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Th(n,e);return ah(r,r.next),ah(n,n.next)}function ph(e,t){return yh(e.prev,e,t.prev)<0&&yh(t.next,e,e.next)<0}function mh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _h(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gh(e,t,n,r,i,a,o,s)}function vh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wh(e,t)&&wh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yh(e.prev,e,t.prev)||yh(e,t.prev,t))||bh(e,t)&&yh(e.prev,e,e.next)>0&&yh(t.prev,t,t.next)>0)}function yh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bh(e,t){return e.x===t.x&&e.y===t.y}function xh(e,t,n,r){let i=Ch(yh(e,t,n)),a=Ch(yh(e,t,r)),o=Ch(yh(n,r,e)),s=Ch(yh(n,r,t));return!!(i!==a&&o!==s||i===0&&Sh(e,n,t)||a===0&&Sh(e,r,t)||o===0&&Sh(n,e,r)||s===0&&Sh(n,t,r))}function Sh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ch(e){return e>0?1:e<0?-1:0}function wh(e,t){return yh(e.prev,e,e.next)<0?yh(e,t,e.next)>=0&&yh(e,e.prev,t)>=0:yh(e,t,e.prev)<0||yh(e,e.next,t)<0}function Th(e,t){let n=tg(e.i,e.x,e.y),r=tg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eh(e,t,n,r){let i=tg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function eg(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ng=class{static triangulate(e,t,n=2){return rh(e,t,n)}},rg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ig(e),ag(n,e);let a=e.length;t.forEach(ig);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ag(n,t[e]);let o=ng.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ig(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ag(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var og=class e extends q{constructor(e=new nh([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?sg:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rg.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rg.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=rg.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=rg.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Em[i.type]().fromJSON(i)),new e(r,t.options)}},sg={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},cg=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lg=class e extends q{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ug=class e extends Ep{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dg=class e extends q{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fg=class e extends q{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pg=class e extends q{constructor(e=new nh([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rg.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rg.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rg.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mg=class e extends q{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hg=class e extends Ep{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gg=class e extends q{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_g=class e extends q{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new U,d=new U,f=new U,p=new U,m=new U,h=new U,g=new U;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},vg=class e extends q{constructor(e=new wm(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Em[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},yg=class extends q{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,i=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=Math.min(o.count,l+u);e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new K(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bg(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}var xg=Object.freeze({__proto__:null,BoxGeometry:xp,CapsuleGeometry:Sp,CircleGeometry:Cp,ConeGeometry:Tp,CylinderGeometry:wp,DodecahedronGeometry:em,EdgesGeometry:am,ExtrudeGeometry:og,IcosahedronGeometry:cg,LatheGeometry:lg,OctahedronGeometry:ug,PlaneGeometry:dg,PolyhedronGeometry:Ep,RingGeometry:fg,ShapeGeometry:pg,SphereGeometry:mg,TetrahedronGeometry:hg,TorusGeometry:gg,TorusKnotGeometry:_g,TubeGeometry:vg,WireframeGeometry:yg}),Sg=class extends tl{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new G(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Cg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tg(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=Cg(e[n]);for(let e in r)t[e]=r[e]}return t}function Tg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fi.workingColorSpace}var e_={clone:Cg,merge:r},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r_=class extends tl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cg(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ci().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},i_=class extends r_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},a_=class extends tl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},o_=class extends a_{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},s_=class extends tl{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new G(0xffffff),this.specular=new G(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c_=class extends tl{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new G(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l_=class extends tl{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},u_=class extends tl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d_=class extends tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},f_=class extends tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=class extends tl{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new G(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},m_=class extends hf{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function h_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function g_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function __(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function v_(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function y_(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function b_(e,t,n,r,i=30){let a=e.clone();a.name=t;let o=[];for(let e=0;e<a.tracks.length;++e){let t=a.tracks[e],s=t.getValueSize(),c=[],l=[];for(let e=0;e<t.times.length;++e){let a=t.times[e]*i;if(!(a<n||a>=r)){c.push(t.times[e]);for(let n=0;n<s;++n)l.push(t.values[e*s+n])}}c.length!==0&&(t.times=h_(c,t.times.constructor),t.values=h_(l,t.values.constructor),o.push(t))}a.tracks=o;let s=1/0;for(let e=0;e<a.tracks.length;++e)s>a.tracks[e].times[0]&&(s=a.tracks[e].times[0]);for(let e=0;e<a.tracks.length;++e)a.tracks[e].shift(-1*s);return a.resetDuration(),a}function x_(e,t=0,n=e,r=30){r<=0&&(r=30);let i=n.tracks.length,a=t/r;for(let t=0;t<i;++t){let r=n.tracks[t],i=r.ValueTypeName;if(i===`bool`||i===`string`)continue;let o=e.tracks.find(function(e){return e.name===r.name&&e.ValueTypeName===i});if(o===void 0)continue;let s=0,c=r.getValueSize();r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(s=c/3);let l=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=u/3);let d=r.times.length-1,f;if(a<=r.times[0]){let e=s,t=c-s;f=r.values.slice(e,t)}else if(a>=r.times[d]){let e=d*c+s,t=e+c-s;f=r.values.slice(e,t)}else{let e=r.createInterpolant();e.evaluate(a),f=e.resultBuffer.slice()}i===`quaternion`&&new ai().fromArray(f).normalize().conjugate().toArray(f);let p=o.times.length;for(let e=0;e<p;++e)if(i===`quaternion`)for(let t=0;t<u;t+=4){let n=e*u+t;ai.multiplyQuaternionsFlat(o.values,n,f,0,o.values,n)}else{let t=e*u+l,n=u-l*2;for(let e=0;e<n;++e)o.values[t+e]-=f[e]}}return e.blendMode=wt,e}var S_=class{static convertArray(e,t){return h_(e,t)}static isTypedArray(e){return cr(e)}static hasTangents(e){return g_(e)}static getKeyframeOrder(e){return __(e)}static sortedArray(e,t,n){return v_(e,t,n)}static flattenJSON(e,t,n,r){y_(e,t,n,r)}static subclip(e,t,n,r,i=30){return b_(e,t,n,r,i)}static makeClipAdditive(e,t=0,n=e,r=30){return x_(e,t,n,r)}},C_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},w_=class extends C_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bt,endingEnd:bt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xt:i=e,o=2*t-n;break;case St:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xt:a=e,s=2*n-t;break;case St:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},T_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},E_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e1=class extends C_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r1(n,t,g,y,r);i[p]=t1(x,o,_,b,m)}return i}};function t1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=h_(t,this.TimeBufferType),this.values=h_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:h_(e.times,Array),values:h_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Array),outTangents:h_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new E_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new T_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new w_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gt:t=this.InterpolantFactoryMethodDiscrete;break;case _t:t=this.InterpolantFactoryMethodLinear;break;case vt:t=this.InterpolantFactoryMethodSmooth;break;case yt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gt;case this.InterpolantFactoryMethodLinear:return _t;case this.InterpolantFactoryMethodSmooth:return vt;case this.InterpolantFactoryMethodBezier:return yt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;g_(this.settings)&&(a1(this.settings.inTangents,e),a1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;g_(this.settings)&&(o1(this.settings.inTangents,e),o1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,g_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i1.prototype.ValueTypeName=``,i1.prototype.TimeBufferType=Float32Array,i1.prototype.ValueBufferType=Float32Array,i1.prototype.DefaultInterpolation=_t;var s1=class extends i1{constructor(e,t,n){super(e,t,n)}};s1.prototype.ValueTypeName=`bool`,s1.prototype.ValueBufferType=Array,s1.prototype.DefaultInterpolation=gt,s1.prototype.InterpolantFactoryMethodLinear=void 0,s1.prototype.InterpolantFactoryMethodSmooth=void 0;var c1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`color`;var l1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};l1.prototype.ValueTypeName=`number`;var u1=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ai.slerpFlat(i,0,a,c-o,a,c,s);return i}},d1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u1(this.times,this.values,this.getValueSize(),e)}};d1.prototype.ValueTypeName=`quaternion`,d1.prototype.InterpolantFactoryMethodSmooth=void 0;var f1=class extends i1{constructor(e,t,n){super(e,t,n)}};f1.prototype.ValueTypeName=`string`,f1.prototype.ValueBufferType=Array,f1.prototype.DefaultInterpolation=gt,f1.prototype.InterpolantFactoryMethodLinear=void 0,f1.prototype.InterpolantFactoryMethodSmooth=void 0;var p1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};p1.prototype.ValueTypeName=`vector`;var m1=class{constructor(e=``,t=-1,n=[],r=Ct){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=wr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(h1(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(i1.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=__(o);o=v_(o,1,c),s=v_(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new l1(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h1(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return l1;case`vector`:case`vector2`:case`vector3`:case`vector4`:return p1;case`color`:return c1;case`quaternion`:return d1;case`bool`:case`boolean`:return s1;case`string`:return f1}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];y_(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Float32Array),outTangents:h_(e.settings.outTangents,Float32Array)}),n}var g1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_1(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_1(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _1(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var v1=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},y1=new v1,b1=class{constructor(e){this.manager=e===void 0?y1:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};b1.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var x1={},S1=class extends Error{constructor(e,t){super(e),this.response=t}},C1=class extends b1{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=g1.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(x1[e]!==void 0){x1[e].push({onLoad:t,onProgress:n,onError:r});return}x1[e]=[],x1[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=x1[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new S1(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{g1.add(`file:${e}`,t);let n=x1[e];delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=x1[e];if(n===void 0)throw this.manager.itemError(e),t;delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},w1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=m1.parse(e[n]);t.push(r)}return t}},T1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=[],o=new fp,s=new C1(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(i.withCredentials);let c=0;function l(l){s.load(e[l],function(e){let n=i.parse(e,!0);a[l]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},(c+=1)===6&&(n.mipmapCount===1&&(o.minFilter=m),o.image=a,o.format=n.format,o.needsUpdate=!0,t&&t(o))},n,r)}if(Array.isArray(e))for(let t=0,n=e.length;t<n;++t)l(t);else s.load(e,function(e){let n=i.parse(e,!0);if(n.isCubemap){let e=n.mipmaps.length/n.mipmapCount;for(let t=0;t<e;t++){a[t]={mipmaps:[]};for(let e=0;e<n.mipmapCount;e++)a[t].mipmaps.push(n.mipmaps[t*n.mipmapCount+e]),a[t].format=n.format,a[t].width=n.width,a[t].height=n.height}o.image=a}else o.image.width=n.width,o.image.height=n.height,o.mipmaps=n.mipmaps;n.mipmapCount===1&&(o.minFilter=m),o.format=n.format,o.needsUpdate=!0,t&&t(o)},n,r);return o}},E1=new WeakMap,e0=class extends b1{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=E1.get(a);e===void 0&&(e=[],E1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=lr(`img`);function s(){l(),t&&t(this);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}E1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),g1.remove(`image:${e}`);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}E1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),g1.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},t0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new hp;i.colorSpace=nn;let a=new e0(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function s(n){a.load(e[n],function(e){i.images[n]=e,++o===6&&(i.needsUpdate=!0,t&&t(i))},void 0,r)}for(let t=0;t<e.length;++t)s(t);return i}},n0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new nd,o=new C1(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?B(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new nd;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?s:t.wrapS,e.wrapT=t.wrapT===void 0?s:t.wrapT,e.magFilter=t.magFilter===void 0?m:t.magFilter,e.minFilter=t.minFilter===void 0?m:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=_),t.mipmapCount===1&&(e.minFilter=m),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},r0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new Ci,a=new e0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},i0=class extends ao{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},a0=class extends i0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ao.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},o0=new W,s0=new U,c0=new U,l0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new wi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){o0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(o0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},u0=new U,d0=new ai,f0=new U,p0=class extends ao{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},m0=new U,h0=new H,g0=new H,_0=class extends p0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){m0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(m0.x,m0.y).multiplyScalar(-e/m0.z),m0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(m0.x,m0.y).multiplyScalar(-e/m0.z)}getViewSize(e,t){return this.getViewBounds(e,h0,g0),t.subVectors(g0,h0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},v0=class extends l0{constructor(){super(new _0(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},y0=class extends i0{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ao.DEFAULT_UP),this.updateMatrix(),this.target=new ao,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},b0=class extends l0{constructor(){super(new _0(90,1,.5,500)),this.isPointLightShadow=!0}},x0=class extends i0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},S0=class extends p0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},C0=class extends l0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},w0=class extends i0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ao.DEFAULT_UP),this.updateMatrix(),this.target=new ao,this.shadow=new C0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},T0=class extends i0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},E0=class extends i0{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type=`RectAreaLight`,this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ev=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*r),t.addScaledVector(a[2],.488603*i),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*r*1.092548),t.addScaledVector(a[5],r*i*1.092548),t.addScaledVector(a[6],.315392*(3*i*i-1)),t.addScaledVector(a[7],n*i*1.092548),t.addScaledVector(a[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*r),t.addScaledVector(a[2],1.023328*i),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*r),t.addScaledVector(a[5],.858086*r*i),t.addScaledVector(a[6],.743125*i*i-.247708),t.addScaledVector(a[7],.858086*n*i),t.addScaledVector(a[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let n=e.x,r=e.y,i=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*i,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*i,t[6]=.315392*(3*i*i-1),t[7]=1.092548*n*i,t[8]=.546274*(n*n-r*r)}},tv=class extends i0{constructor(e=new ev,t=1){super(void 0,t),_r(`LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.`),this.isLightProbe=!0,this.type=`LightProbe`,this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},nv={},rv=class e extends b1{constructor(e){super(e),this.textures={}}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(t){return e.createMaterialFromType(t)}static createMaterialFromType(e){let t={ShadowMaterial:Sg,SpriteMaterial:nl,RawShaderMaterial:i_,ShaderMaterial:r_,PointsMaterial:np,MeshPhysicalMaterial:o_,MeshStandardMaterial:a_,MeshPhongMaterial:s_,MeshToonMaterial:c_,MeshNormalMaterial:l_,MeshLambertMaterial:u_,MeshDepthMaterial:d_,MeshDistanceMaterial:f_,MeshBasicMaterial:El,MeshMatcapMaterial:p_,LineDashedMaterial:m_,LineBasicMaterial:hf,Material:tl,...nv}[e],n;return t===void 0?(_r(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),n=new tl):n=new t,n}static registerMaterial(e,t){nv[e]=t}},iv=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},av=class extends q{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ov=class extends yc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},sv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t={},n={};function r(e,r){if(t[r]!==void 0)return t[r];let i=e.interleavedBuffers[r],a=function(e,t){if(n[t]!==void 0)return n[t];let r=e.arrayBuffers[t],i=new Uint32Array(r).buffer;return n[t]=i,i}(e,i.buffer),o=sr(i.type,a),s;return s=i.isInstancedInterleavedBuffer?new ov(o,i.stride,i.meshPerAttribute):new yc(o,i.stride),s.uuid=i.uuid,i.usage!==void 0&&s.setUsage(i.usage),t[r]=s,s}let i=e.isInstancedBufferGeometry?new av:new q;e.isInstancedBufferGeometry&&typeof e.instanceCount==`number`&&(i.instanceCount=e.instanceCount);let a=e.data.index;if(a!==void 0){let e=sr(a.type,a.array);i.setIndex(new ws(e,1))}let o=e.data.attributes;for(let t in o){let n=o[t],a;if(n.isInterleavedBufferAttribute)a=new Sc(r(e.data,n.data),n.itemSize,n.offset,n.normalized);else{let e=sr(n.type,n.array);a=n.isInstancedBufferAttribute?new od(e,n.itemSize,n.normalized,n.meshPerAttribute):new ws(e,n.itemSize,n.normalized)}n.name!==void 0&&(a.name=n.name),n.usage!==void 0&&a.setUsage(n.usage),n.gpuType!==void 0&&(a.gpuType=n.gpuType),i.setAttribute(t,a)}let s=e.data.morphAttributes;if(s)for(let t in s){let n=s[t],a=[];for(let t=0,i=n.length;t<i;t++){let i=n[t],o;o=i.isInterleavedBufferAttribute?new Sc(r(e.data,i.data),i.itemSize,i.offset,i.normalized):new ws(sr(i.type,i.array),i.itemSize,i.normalized),i.name!==void 0&&(o.name=i.name),i.usage!==void 0&&o.setUsage(i.usage),i.gpuType!==void 0&&(o.gpuType=i.gpuType),a.push(o)}i.morphAttributes[t]=a}e.data.morphTargetsRelative&&(i.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let e=0,t=c.length;e!==t;++e){let t=c[e],n=t.count===null?1/0:t.count;i.addGroup(t.start,n,t.materialIndex)}let l=e.data.boundingSphere;return l!==void 0&&(i.boundingSphere=new lc().fromJSON(l)),e.name&&(i.name=e.name),e.userData&&(i.userData=e.userData),i}},cv={},lv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new C1(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(n){let a=null;try{a=JSON.parse(n)}catch(t){r!==void 0&&r(t),B(`ObjectLoader: Can't parse `+e+`.`,t.message);return}let o=a.metadata;o===void 0||o.type===void 0||o.type.toLowerCase()===`geometry`?(r!==void 0&&r(Error(`THREE.ObjectLoader: Can't load `+e)),B(`ObjectLoader: Can't load `+e)):i.parse(a,t)},n,r)}async loadAsync(e,t){let n=this,r=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let i=new C1(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let a=await i.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(t){throw Error(`THREE.ObjectLoader: Can't parse `+e+`. `+t.message)}let s=o.metadata;if(s===void 0||s.type===void 0||s.type.toLowerCase()===`geometry`)throw Error(`THREE.ObjectLoader: Can't load `+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,r),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,s,o,n),l=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,l),this.bindLightTargets(c),t!==void 0){let e=!1;for(let t in a)if(a[t].data instanceof HTMLImageElement){e=!0;break}e===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),i=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,i),o=this.parseMaterials(e.materials,a),s=this.parseObject(e.object,r,o,a,t),c=this.parseSkeletons(e.skeletons,s);return this.bindSkeletons(s,c),this.bindLightTargets(s),s}static registerGeometry(e,t){cv[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let r=new nh().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse(function(e){e.isBone&&(r[e.uuid]=e)}),e!==void 0)for(let t=0,i=e.length;t<i;t++){let i=new ad().fromJSON(e[t],r);n[i.uuid]=i}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new sv;for(let i=0,a=e.length;i<a;i++){let a,o=e[i];switch(o.type){case`BufferGeometry`:case`InstancedBufferGeometry`:a=r.parse(o);break;default:o.type in xg?a=xg[o.type].fromJSON(o,t):o.type in cv?a=cv[o.type].fromJSON(o,t):z(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=o.uuid,o.name!==void 0&&(a.name=o.name),o.userData!==void 0&&(a.userData=o.userData),n[o.uuid]=a}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let i=new rv;i.setTextures(t);for(let t=0,a=e.length;t<a;t++){let a=e[t];n[a.uuid]===void 0&&(n[a.uuid]=i.parse(a)),r[a.uuid]=n[a.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],i=m1.parse(r);t[i.uuid]=i}return t}parseImages(e,t){let n=this,r={},i;function a(e){return typeof e==`string`?function(e){return e=n.manager.resolveURL(e),n.manager.itemStart(e),i.load(e,function(){n.manager.itemEnd(e)},void 0,function(){n.manager.itemError(e),n.manager.itemEnd(e)})}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e):e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(i=new e0(new v1(t))).setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let t=0,n=e.length;t<n;t++){let n=e[t],i=n.url;if(Array.isArray(i)){let e=[];for(let t=0,n=i.length;t<n;t++){let n=a(i[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}r[n.uuid]=new vi(e)}else{let e=a(n.url);r[n.uuid]=new vi(e)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function i(e){if(typeof e==`string`){let n=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:t.resourcePath+e;return await r.loadAsync(n)}return e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(r=new e0(this.manager)).setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let t=0,r=e.length;t<r;t++){let r=e[t],a=r.url;if(Array.isArray(a)){let e=[];for(let t=0,n=a.length;t<n;t++){let n=await i(a[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}n[r.uuid]=new vi(e)}else{let e=await i(r.url);n[r.uuid]=new vi(e)}}}return n}parseTextures(e,t){function n(e,t){return typeof e==`number`?e:(z(`ObjectLoader.parseTexture: Constant should be in numeric form.`,e),t[e])}let r={};if(e!==void 0)for(let i=0,a=e.length;i<a;i++){let a=e[i];a.image===void 0&&z(`ObjectLoader: No "image" specified for`,a.uuid),t[a.image]===void 0&&z(`ObjectLoader: Undefined image`,a.image);let o=t[a.image],s=o.data,c;Array.isArray(s)?(c=new hp,s.length===6&&(c.needsUpdate=!0)):(c=s&&s.data?new nd:new Ci,s&&(c.needsUpdate=!0)),c.source=o,c.uuid=a.uuid,a.name!==void 0&&(c.name=a.name),a.mapping!==void 0&&(c.mapping=n(a.mapping,uv)),a.channel!==void 0&&(c.channel=a.channel),a.offset!==void 0&&c.offset.fromArray(a.offset),a.repeat!==void 0&&c.repeat.fromArray(a.repeat),a.center!==void 0&&c.center.fromArray(a.center),a.rotation!==void 0&&(c.rotation=a.rotation),a.wrap!==void 0&&(c.wrapS=n(a.wrap[0],dv),c.wrapT=n(a.wrap[1],dv)),a.format!==void 0&&(c.format=a.format),a.internalFormat!==void 0&&(c.internalFormat=a.internalFormat),a.type!==void 0&&(c.type=a.type),a.colorSpace!==void 0&&(c.colorSpace=a.colorSpace),a.minFilter!==void 0&&(c.minFilter=n(a.minFilter,fv)),a.magFilter!==void 0&&(c.magFilter=n(a.magFilter,fv)),a.anisotropy!==void 0&&(c.anisotropy=a.anisotropy),a.flipY!==void 0&&(c.flipY=a.flipY),a.generateMipmaps!==void 0&&(c.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(c.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(c.compareFunction=a.compareFunction),a.normalized!==void 0&&(c.normalized=a.normalized),a.userData!==void 0&&(c.userData=a.userData),r[a.uuid]=c}return r}parseObject(e,t,n,r,i){let a,o,s;function c(e){return t[e]===void 0&&z(`ObjectLoader: Undefined geometry`,e),t[e]}function l(e){if(e!==void 0){if(Array.isArray(e)){let t=[];for(let r=0,i=e.length;r<i;r++){let i=e[r];n[i]===void 0&&z(`ObjectLoader: Undefined material`,i),t.push(n[i])}return t}return n[e]===void 0&&z(`ObjectLoader: Undefined material`,e),n[e]}}function u(e){return r[e]===void 0&&z(`ObjectLoader: Undefined texture`,e),r[e]}switch(e.type){case`Scene`:a=new _o,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new G(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type===`Fog`?a.fog=new go(e.fog.color,e.fog.near,e.fog.far):e.fog.type===`FogExp2`&&(a.fog=new ho(e.fog.color,e.fog.density)),e.fog.name!==``&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case`PerspectiveCamera`:a=new _0(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`OrthographicCamera`:a=new S0(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`AmbientLight`:a=new T0(e.color,e.intensity);break;case`DirectionalLight`:a=new w0(e.color,e.intensity),a.target=e.target||``;break;case`PointLight`:a=new x0(e.color,e.intensity,e.distance,e.decay);break;case`RectAreaLight`:a=new E0(e.color,e.intensity,e.width,e.height);break;case`SpotLight`:a=new y0(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||``,e.map!==void 0&&(a.map=u(e.map));break;case`HemisphereLight`:a=new a0(e.color,e.groundColor,e.intensity);break;case`LightProbe`:a=new tv(new ev().fromArray(e.sh),e.intensity);break;case`SkinnedMesh`:o=c(e.geometry),s=l(e.material),a=new ed(o,s),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case`Mesh`:o=c(e.geometry),s=l(e.material),a=new J(o,s);break;case`InstancedMesh`:o=c(e.geometry),s=l(e.material);let t=e.count,n=e.instanceMatrix,r=e.instanceColor;a=new md(o,s,t),a.instanceMatrix=new od(new Float32Array(n.array),16),r!==void 0&&(a.instanceColor=new od(new Float32Array(r.array),r.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=u(e.morphTexture.uuid));break;case`BatchedMesh`:o=c(e.geometry),s=l(e.material),a=new mf(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,s),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(e=>{let t=null,n=null;return e.boundingBox!==void 0&&(t=new as().fromJSON(e.boundingBox)),e.boundingSphere!==void 0&&(n=new lc().fromJSON(e.boundingSphere)),{...e,boundingBox:t,boundingSphere:n}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((e,t)=>e-t),a._availableGeometryIds=e.availableGeometryIds.slice().sort((e,t)=>e-t),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=u(e.matricesTexture.uuid),a._indirectTexture=u(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=u(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new lc().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new as().fromJSON(e.boundingBox));break;case`LOD`:a=new bl;break;case`Line`:a=new Cf(c(e.geometry),l(e.material));break;case`LineLoop`:a=new tp(c(e.geometry),l(e.material));break;case`LineSegments`:a=new ep(c(e.geometry),l(e.material));break;case`PointCloud`:case`Points`:a=new sp(c(e.geometry),l(e.material));break;case`Sprite`:a=new gl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case`Group`:a=new oo;break;case`Bone`:a=new td;break;default:a=new ao}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new U().fromArray(e.pivot)),e.matrix===void 0?(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)):(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let o=e.children;for(let e=0;e<o.length;e++)a.add(this.parseObject(o[e],t,n,r,i))}if(e.animations!==void 0){let t=e.animations;for(let e=0;e<t.length;e++){let n=t[e];a.animations.push(i[n])}}if(e.type===`LOD`){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let t=e.levels;for(let e=0;e<t.length;e++){let n=t[e],r=a.getObjectByProperty(`uuid`,n.object);r!==void 0&&a.addLevel(r,n.distance,n.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(e){if(e.isSkinnedMesh===!0&&e.skeleton!==void 0){let n=t[e.skeleton];n===void 0?z(`ObjectLoader: No skeleton found with UUID:`,e.skeleton):e.bind(n,e.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,r=e.getObjectByProperty(`uuid`,n);t.target=r===void 0?new ao:r}})}},uv={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304},dv={RepeatWrapping:o,ClampToEdgeWrapping:s,MirroredRepeatWrapping:c},fv={NearestFilter:l,NearestMipmapNearestFilter:u,NearestMipmapLinearFilter:f,LinearFilter:m,LinearMipmapNearestFilter:h,LinearMipmapLinearFilter:_},pv=new WeakMap,mv=class extends b1{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{pv.has(a)===!0?(r&&r(pv.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return g1.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),pv.set(s,t),g1.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});g1.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hv,gv=class{static getContext(){return hv===void 0&&(hv=new(window.AudioContext||window.webkitAudioContext)),hv}static setContext(e){hv=e}},_v=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType(`arraybuffer`),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{let r=n.slice(0),a=gv.getContext(),s=e+`#decode`;i.manager.itemStart(s),a.decodeAudioData(r,function(e){t(e),i.manager.itemEnd(s)}).catch(function(e){o(e),i.manager.itemEnd(s)})}catch(e){o(e)}},n,r);function o(t){r?r(t):B(t),i.manager.itemError(e)}}},vv=new W,yv=new W,bv=new W,xv=class{constructor(){this.type=`StereoCamera`,this.aspect=1,this.eyeSep=.064,this.cameraL=new _0,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new _0,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,bv.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,i=t.near*Math.tan(Sr*t.fov*.5)/t.zoom,a,o;yv.elements[12]=-n,vv.elements[12]=n,a=-i*t.aspect+r,o=i*t.aspect+r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(bv),a=-i*t.aspect-r,o=i*t.aspect-r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(bv)}this.cameraL.matrix.copy(e.matrixWorld).multiply(yv),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(vv),this.cameraR.matrixWorldNeedsUpdate=!0}},Sv=-90,Cv=1,wv=class extends ao{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _0(Sv,Cv,e,t);r.layers=this.layers,this.add(r);let i=new _0(Sv,Cv,e,t);i.layers=this.layers,this.add(i);let a=new _0(Sv,Cv,e,t);a.layers=this.layers,this.add(a);let o=new _0(Sv,Cv,e,t);o.layers=this.layers,this.add(o);let s=new _0(Sv,Cv,e,t);s.layers=this.layers,this.add(s);let c=new _0(Sv,Cv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tv=class extends _0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ev=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ey.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ey(){this._document.hidden===!1&&this.reset()}var ty=new U,ny=new ai,ry=new U,iy=new U,ay=new U,oy=class extends ao{constructor(){super(),this.type=`AudioListener`,this.context=gv.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ev}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter===null?this.gain.disconnect(this.context.destination):(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ty,ny,ry),iy.set(0,0,-1).applyQuaternion(ny),ay.set(0,1,0).applyQuaternion(ny),t.positionX){let e=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ty.x,e),t.positionY.linearRampToValueAtTime(ty.y,e),t.positionZ.linearRampToValueAtTime(ty.z,e),t.forwardX.linearRampToValueAtTime(iy.x,e),t.forwardY.linearRampToValueAtTime(iy.y,e),t.forwardZ.linearRampToValueAtTime(iy.z,e),t.upX.linearRampToValueAtTime(ay.x,e),t.upY.linearRampToValueAtTime(ay.y,e),t.upZ.linearRampToValueAtTime(ay.z,e)}else t.setPosition(ty.x,ty.y,ty.z),t.setOrientation(iy.x,iy.y,iy.z,ay.x,ay.y,ay.z)}},sy=class extends ao{constructor(e){super(),this.type=`Audio`,this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType=`empty`,this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType=`audioNode`,this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaNode`,this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaStreamNode`,this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType=`buffer`,this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){z(`Audio: Audio is already playing.`);return}if(this.hasPlaybackControl===!1){z(`Audio: this Audio has no playback control.`);return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress%=this.duration||this.buffer.duration),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||=[],this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(z(`Audio: this Audio has no playback control.`),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType===`buffer`?(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice()):z(`Audio: Audio source type cannot be copied.`),this}clone(e){return new this.constructor(this.listener).copy(this,e)}},cy=new U,ly=new ai,uy=new U,dy=new U,fy=class extends sy{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel=`HRTF`,this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cy,ly,uy),dy.set(0,0,1).applyQuaternion(ly);let t=this.panner;if(t.positionX){let e=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(cy.x,e),t.positionY.linearRampToValueAtTime(cy.y,e),t.positionZ.linearRampToValueAtTime(cy.z,e),t.orientationX.linearRampToValueAtTime(dy.x,e),t.orientationY.linearRampToValueAtTime(dy.y,e),t.orientationZ.linearRampToValueAtTime(dy.z,e)}else t.setPosition(cy.x,cy.y,cy.z),t.setOrientation(dy.x,dy.y,dy.z)}},py=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},my=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){ai.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;ai.multiplyQuaternionsFlat(e,a,e,t,e,n),ai.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},hy=RegExp(`[\\[\\]\\.:\\/]`,`g`),gy=`[^\\[\\]\\.:\\/]`,_y=`((?:WC+[\\/:])*)`.replace(`WC`,gy),vy=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gy),yy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gy),by=RegExp(`^`+_y+`([^\\[\\]:\\/]+)?`+vy+yy+`$`),xy=[`material`,`materials`,`bones`,`map`],Sy=[`__proto__`,`constructor`,`prototype`],Cy=class{constructor(e,t,n){let r=n||wy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hy,``)}static parseTrackName(e){let t=by.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sy.includes(r)||Sy.includes(n.objectIndex)||Sy.includes(i)||Sy.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wy.Composite=Cy,wy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wy.prototype.GetterByBindingType=[wy.prototype._getValue_direct,wy.prototype._getValue_array,wy.prototype._getValue_arrayElement,wy.prototype._getValue_toArray],wy.prototype.SetterByBindingTypeAndVersioning=[[wy.prototype._setValue_direct,wy.prototype._setValue_direct_setNeedsUpdate,wy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_array,wy.prototype._setValue_array_setNeedsUpdate,wy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_arrayElement,wy.prototype._setValue_arrayElement_setNeedsUpdate,wy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_fromArray,wy.prototype._setValue_fromArray_setNeedsUpdate,wy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=wr(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let t=0,n=arguments.length;t!==n;++t)e[arguments[t].uuid]=t;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length,o,s=e.length,c=this.nCachedObjects_;for(let l=0,u=arguments.length;l!==u;++l){let u=arguments[l],d=u.uuid,f=t[d];if(f===void 0){f=s++,t[d]=f,e.push(u);for(let e=0,t=a;e!==t;++e)i[e].push(new wy(u,n[e],r[e]))}else if(f<c){o=e[f];let s=--c,l=e[s];t[l.uuid]=f,e[f]=l,t[d]=s,e[s]=u;for(let e=0,t=a;e!==t;++e){let t=i[e],a=t[s],o=t[f];t[f]=a,o===void 0&&(o=new wy(u,n[e],r[e])),t[s]=o}}else e[f]!==o&&B(`AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.`)}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let o=arguments[a],s=o.uuid,c=t[s];if(c!==void 0&&c>=i){let a=i++,l=e[a];t[l.uuid]=c,e[c]=l,t[s]=a,e[a]=o;for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[a],i=t[c];t[c]=r,t[a]=i}}}this.nCachedObjects_=i}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_,a=e.length;for(let o=0,s=arguments.length;o!==s;++o){let s=arguments[o].uuid,c=t[s];if(c!==void 0){if(delete t[s],c<i){let o=--i,s=e[o],l=--a,u=e[l];c!==o&&(t[s.uuid]=c),e[c]=s,o!==l&&(t[u.uuid]=o),e[o]=u,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[o],i=t[l];t[c]=r,t[o]=i,t.pop()}}else{let i=--a,o=e[i];c!==i&&(t[o.uuid]=c),e[c]=o,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e];t[c]=t[i],t.pop()}}}}this.nCachedObjects_=i}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],i=this._bindings;if(r!==void 0)return i[r];let a=this._paths,o=this._parsedPaths,s=this._objects,c=s.length,l=this.nCachedObjects_,u=Array(c);r=i.length,n[e]=r,a.push(e),o.push(t),i.push(u);for(let n=l,r=s.length;n!==r;++n){let r=s[n];u[n]=new wy(r,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let e=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length-1,o=i[a],s=e[a];t[s]=n,i[n]=o,i.pop(),r[n]=r[a],r.pop(),e[n]=e[a],e.pop()}}},Ey=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:bt,endingEnd:bt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=mt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case wt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Ct:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ht;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=xt,r.endingEnd=xt):(r.endingStart=e?this.zeroSlopeAtStart?xt:bt:St,r.endingEnd=t?this.zeroSlopeAtEnd?xt:bt:St),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},e2=new Float32Array(1),t2=class extends yr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new my(wy.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new T_(new Float32Array(2),new Float32Array(2),1,e2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?m1.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?Ct:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Ey(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?m1.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},n2=class extends Ti{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let i=new na(null,e,t,n);i.isRenderTargetTexture=!0,i.renderTarget=this,this.textures[r]=i}this._setTextureOptions(r)}},r2=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},i2=0,a2=class extends yr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:i2++}),this.name=``,this.usage=mn,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:`dispose`})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let e=0,n=t.length;e<n;e++){let n=t[e];Array.isArray(n)?this.uniforms.push(n.map(e=>e.clone())):this.uniforms.push(n.clone())}return this}clone(){return new this.constructor().copy(this)}},o2=class{constructor(e,t,n,r,i,a=!1){this.isGLBufferAttribute=!0,this.name=``,this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=i,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},s2=new W,c2=class{constructor(e,t,n=0,r=1/0){this.ray=new Tl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return s2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s2),this}intersectObject(e,t=!0,n=[]){return u2(e,this,n,t),n.sort(l2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)u2(e[r],this,n,t);return n.sort(l2),n}};function l2(e,t){return e.distance-t.distance}function u2(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)u2(r[e],t,n,!0)}}var d2=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},f2=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=V(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(V(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},p2=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},m2=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},h2=new H,g2=class{constructor(e=new H(1/0,1/0),t=new H(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h2.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h2).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_2=new U,v2=new U,y2=new U,b2=new U,x2=new U,S2=new U,C2=new U,w2=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_2.subVectors(e,this.start),v2.subVectors(this.end,this.start);let n=v2.dot(v2);if(n===0)return 0;let r=v2.dot(_2)/n;return t&&(r=V(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=S2,n=C2){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;y2.subVectors(c,o),b2.subVectors(l,s),x2.subVectors(o,s);let u=y2.dot(y2),d=b2.dot(b2),f=b2.dot(x2);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=V(a,0,1);else{let e=y2.dot(x2);if(d<=r)a=0,i=V(-e/u,0,1);else{let t=y2.dot(b2),n=u*d-t*t;i=n===0?0:V((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=V(-e/u,0,1)):a>1&&(a=1,i=V((t-e)/u,0,1))}}return t.copy(o).addScaledVector(y2,i),n.copy(s).addScaledVector(b2,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},T2=new U,E2=class extends ao{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type=`SpotLightHelper`;let n=new q,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let e=0,t=1;e<32;e++,t++){let n=e/32*Math.PI*2,i=t/32*Math.PI*2;r.push(Math.cos(n),Math.sin(n),1,Math.cos(i),Math.sin(i),1)}n.setAttribute(`position`,new K(r,3));let i=new hf({fog:!1,toneMapped:!1});this.cone=new ep(n,i),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),T2.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(T2),this.color===void 0?this.cone.material.color.copy(this.light.color):this.cone.material.color.set(this.color)}},e4=new U,t4=new W,n4=new W,r4=class extends ep{constructor(e){let t=i4(e),n=new q,r=[],i=[];for(let e=0;e<t.length;e++){let n=t[e];n.parent&&n.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),i.push(0,0,0),i.push(0,0,0))}n.setAttribute(`position`,new K(r,3)),n.setAttribute(`color`,new K(i,3));let a=new hf({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type=`SkeletonHelper`,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new G(255),s=new G(65280);this.setColors(o,s)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute(`position`);n4.copy(this.root.matrixWorld).invert();for(let e=0,n=0;e<t.length;e++){let i=t[e];i.parent&&i.parent.isBone&&(t4.multiplyMatrices(n4,i.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n,e4.x,e4.y,e4.z),t4.multiplyMatrices(n4,i.parent.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n+1,e4.x,e4.y,e4.z),n+=2)}n.getAttribute(`position`).needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute(`color`);for(let r=0;r<n.count;r+=2)n.setXYZ(r,e.r,e.g,e.b),n.setXYZ(r+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function i4(e){let t=[];e.isBone===!0&&t.push(e);for(let n=0;n<e.children.length;n++)t.push(...i4(e.children[n]));return t}var a4=class extends J{constructor(e,t,n){let r=new mg(t,4,2),i=new El({wireframe:!0,fog:!1,toneMapped:!1});super(r,i),this.light=e,this.color=n,this.type=`PointLightHelper`,this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color===void 0?this.material.color.copy(this.light.color):this.material.color.set(this.color)}},o4=new U,s4=new G,c4=new G,l4=class extends ao{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`HemisphereLightHelper`;let r=new ug(t);r.rotateY(Math.PI*.5),this.material=new El({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let i=r.getAttribute(`position`),a=new Float32Array(i.count*3);r.setAttribute(`color`,new ws(a,3)),this.add(new J(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute(`color`);s4.copy(this.light.color),c4.copy(this.light.groundColor);for(let e=0,n=t.count;e<n;e++){let r=e<n/2?s4:c4;t.setXYZ(e,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(o4.setFromMatrixPosition(this.light.matrixWorld).negate())}},u4=class extends ep{constructor(e=10,t=10,n=4473924,r=8947848){n=new G(n),r=new G(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new q;l.setAttribute(`position`,new K(s,3)),l.setAttribute(`color`,new K(c,3));let u=new hf({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},d4=class extends ep{constructor(e=10,t=16,n=8,r=64,i=4473924,a=8947848){i=new G(i),a=new G(a);let o=[],s=[];if(t>1)for(let n=0;n<t;n++){let r=n/t*(Math.PI*2),c=Math.sin(r)*e,l=Math.cos(r)*e;o.push(0,0,0),o.push(c,0,l);let u=n&1?i:a;s.push(u.r,u.g,u.b),s.push(u.r,u.g,u.b)}for(let t=0;t<n;t++){let c=t&1?i:a,l=e-e/n*t;for(let e=0;e<r;e++){let t=e/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l;o.push(n,0,i),s.push(c.r,c.g,c.b),t=(e+1)/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l,o.push(n,0,i),s.push(c.r,c.g,c.b)}}let c=new q;c.setAttribute(`position`,new K(o,3)),c.setAttribute(`color`,new K(s,3));let l=new hf({vertexColors:!0,toneMapped:!1});super(c,l),this.type=`PolarGridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},f4=new U,p4=new U,m4=new U,h4=class extends ao{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`DirectionalLightHelper`,t===void 0&&(t=1);let r=new q;r.setAttribute(`position`,new K([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let i=new hf({fog:!1,toneMapped:!1});this.lightPlane=new Cf(r,i),this.add(this.lightPlane),(r=new q).setAttribute(`position`,new K([0,0,0,0,0,1],3)),this.targetLine=new Cf(r,i),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),f4.setFromMatrixPosition(this.light.matrixWorld),p4.setFromMatrixPosition(this.light.target.matrixWorld),m4.subVectors(p4,f4),this.lightPlane.lookAt(p4),this.color===void 0?(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)):(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)),this.targetLine.lookAt(p4),this.targetLine.scale.z=m4.length()}},g4=new U,_4=new p0,v4=class extends ep{constructor(e){let t=new q,n=new hf({color:0xffffff,vertexColors:!0,toneMapped:!1}),r=[],i=[],a={};function o(e,t){s(e),s(t)}function s(e){r.push(0,0,0),i.push(0,0,0),a[e]===void 0&&(a[e]=[]),a[e].push(r.length/3-1)}o(`n1`,`n2`),o(`n2`,`n4`),o(`n4`,`n3`),o(`n3`,`n1`),o(`f1`,`f2`),o(`f2`,`f4`),o(`f4`,`f3`),o(`f3`,`f1`),o(`n1`,`f1`),o(`n2`,`f2`),o(`n3`,`f3`),o(`n4`,`f4`),o(`p`,`n1`),o(`p`,`n2`),o(`p`,`n3`),o(`p`,`n4`),o(`u1`,`u2`),o(`u2`,`u3`),o(`u3`,`u1`),o(`c`,`t`),o(`p`,`c`),o(`cn1`,`cn2`),o(`cn3`,`cn4`),o(`cf1`,`cf2`),o(`cf3`,`cf4`),t.setAttribute(`position`,new K(r,3)),t.setAttribute(`color`,new K(i,3)),super(t,n),this.type=`CameraHelper`,this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new G(0xffaa00),l=new G(0xff0000),u=new G(43775),d=new G(0xffffff),f=new G(3355443);this.setColors(c,l,u,d,f)}setColors(e,t,n,r,i){let a=this.geometry.getAttribute(`color`);return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,i.r,i.g,i.b),a.setXYZ(41,i.r,i.g,i.b),a.setXYZ(42,i.r,i.g,i.b),a.setXYZ(43,i.r,i.g,i.b),a.setXYZ(44,i.r,i.g,i.b),a.setXYZ(45,i.r,i.g,i.b),a.setXYZ(46,i.r,i.g,i.b),a.setXYZ(47,i.r,i.g,i.b),a.setXYZ(48,i.r,i.g,i.b),a.setXYZ(49,i.r,i.g,i.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n,r;if(_4.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,r=0;else if(this.camera.coordinateSystem===2e3)n=-1,r=1;else if(this.camera.coordinateSystem===2001)n=0,r=1;else throw Error(`THREE.CameraHelper.update(): Invalid coordinate system: `+this.camera.coordinateSystem);y4(`c`,t,e,_4,0,0,n),y4(`t`,t,e,_4,0,0,r),y4(`n1`,t,e,_4,-1,-1,n),y4(`n2`,t,e,_4,1,-1,n),y4(`n3`,t,e,_4,-1,1,n),y4(`n4`,t,e,_4,1,1,n),y4(`f1`,t,e,_4,-1,-1,r),y4(`f2`,t,e,_4,1,-1,r),y4(`f3`,t,e,_4,-1,1,r),y4(`f4`,t,e,_4,1,1,r),y4(`u1`,t,e,_4,.7,1.1,n),y4(`u2`,t,e,_4,-.7,1.1,n),y4(`u3`,t,e,_4,0,2,n),y4(`cf1`,t,e,_4,-1,0,r),y4(`cf2`,t,e,_4,1,0,r),y4(`cf3`,t,e,_4,0,-1,r),y4(`cf4`,t,e,_4,0,1,r),y4(`cn1`,t,e,_4,-1,0,n),y4(`cn2`,t,e,_4,1,0,n),y4(`cn3`,t,e,_4,0,-1,n),y4(`cn4`,t,e,_4,0,1,n),e.getAttribute(`position`).needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function y4(e,t,n,r,i,a,o){g4.set(i,a,o).unproject(r);let s=t[e];if(s!==void 0){let e=n.getAttribute(`position`);for(let t=0,n=s.length;t<n;t++)e.setXYZ(s[t],g4.x,g4.y,g4.z)}}var b4=new as,x4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),i=new q;i.setIndex(new ws(n,1)),i.setAttribute(`position`,new ws(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.object=e,this.type=`BoxHelper`,this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&b4.setFromObject(this.object),b4.isEmpty())return;let e=b4.min,t=b4.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},S4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],i=new q;i.setIndex(new ws(n,1)),i.setAttribute(`position`,new K(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.box=e,this.type=`Box3Helper`,this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},C4=class extends Cf{constructor(e,t=1,n=0xffff00){let r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],i=new q;i.setAttribute(`position`,new K(r,3)),i.computeBoundingSphere(),super(i,new hf({color:n,toneMapped:!1})),this.type=`PlaneHelper`,this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new q;o.setAttribute(`position`,new K(a,3)),o.computeBoundingSphere(),this.add(new J(o,new El({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},w4=new U,T4,E4,e3=class extends ao{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,T4===void 0&&((T4=new q).setAttribute(`position`,new K([0,0,0,0,1,0],3)),(E4=new Tp(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new Cf(T4,new hf({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new J(E4,new El({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{w4.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(w4,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t3=class extends ep{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new q;r.setAttribute(`position`,new K(t,3)),r.setAttribute(`color`,new K(n,3));let i=new hf({vertexColors:!0,toneMapped:!1});super(r,i),this.type=`AxesHelper`}setColors(e,t,n){let r=new G,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},n3=class{constructor(){this.type=`ShapePath`,this.color=new G,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new th,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new H);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(z(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=rg.area(n);if(r===0)continue;let a=new g2;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new nh;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new th;n.curves=e.subPath.curves,t.holes.push(n)}return a}},r3=class extends yr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},i3=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),a3=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),i3.floatView[0]=e;let t=i3.uint32View[0],n=t>>23&511;return i3.baseTable[n]+((t&8388607)>>i3.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return i3.uint32View[0]=i3.mantissaTable[i3.offsetTable[t]+(e&1023)]+i3.exponentTable[t],i3.floatView[0]}(e)}};function o3(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case M:return e*t;case I:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case L:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case R:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}var s3=class{static contain(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}(e,t)}static cover(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}(e,t)}static fill(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}static getByteLength(e,t,n,r){return o3(e,t,n,r)}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);var c3=e({ACESFilmicToneMapping:()=>4,AddEquation:()=>100,AddOperation:()=>2,AdditiveAnimationBlendMode:()=>wt,AdditiveBlending:()=>2,AgXToneMapping:()=>6,AlphaFormat:()=>M,AlwaysCompare:()=>519,AlwaysDepth:()=>1,AlwaysStencilFunc:()=>519,AmbientLight:()=>T0,AnimationAction:()=>Ey,AnimationClip:()=>m1,AnimationLoader:()=>w1,AnimationMixer:()=>t2,AnimationObjectGroup:()=>Ty,AnimationUtils:()=>S_,ArcCurve:()=>cm,ArrayCamera:()=>Tv,ArrowHelper:()=>e3,AttachedBindMode:()=>i,Audio:()=>sy,AudioAnalyser:()=>py,AudioContext:()=>gv,AudioListener:()=>oy,AudioLoader:()=>_v,AxesHelper:()=>t3,BackSide:()=>1,BasicDepthPacking:()=>Tt,BasicShadowMap:()=>0,BatchedMesh:()=>mf,BezierInterpolant:()=>e1,Bone:()=>td,BooleanKeyframeTrack:()=>s1,Box2:()=>g2,Box3:()=>as,Box3Helper:()=>S4,BoxGeometry:()=>xp,BoxHelper:()=>x4,BufferAttribute:()=>ws,BufferGeometry:()=>q,BufferGeometryLoader:()=>sv,ByteType:()=>b,Cache:()=>g1,Camera:()=>p0,CameraHelper:()=>v4,CanvasTexture:()=>gp,CapsuleGeometry:()=>Sp,CatmullRomCurve3:()=>hm,CineonToneMapping:()=>3,CircleGeometry:()=>Cp,ClampToEdgeWrapping:()=>s,Clock:()=>d2,Color:()=>G,ColorKeyframeTrack:()=>c1,ColorManagement:()=>fi,Compatibility:()=>nr,CompressedArrayTexture:()=>pp,CompressedCubeTexture:()=>mp,CompressedTexture:()=>fp,CompressedTextureLoader:()=>T1,ConeGeometry:()=>Tp,ConstantAlphaFactor:()=>213,ConstantColorFactor:()=>211,Controls:()=>r3,CubeCamera:()=>wv,CubeDepthTexture:()=>yp,CubeReflectionMapping:()=>301,CubeRefractionMapping:()=>302,CubeTexture:()=>hp,CubeTextureLoader:()=>t0,CubicBezierCurve:()=>ym,CubicBezierCurve3:()=>bm,CubicInterpolant:()=>w_,CullFaceBack:()=>1,CullFaceFront:()=>2,CullFaceFrontBack:()=>3,CullFaceNone:()=>0,Curve:()=>om,CurvePath:()=>eh,CustomBlending:()=>5,CustomToneMapping:()=>5,CylinderGeometry:()=>wp,Cylindrical:()=>p2,Data3DTexture:()=>na,DataArrayTexture:()=>ea,DataTexture:()=>nd,DataTextureLoader:()=>n0,DataUtils:()=>a3,DecrementStencilOp:()=>un,DecrementWrapStencilOp:()=>fn,DefaultLoadingManager:()=>y1,DepthFormat:()=>F,DepthStencilFormat:()=>ee,DepthTexture:()=>vp,DetachedBindMode:()=>a,DirectionalLight:()=>w0,DirectionalLightHelper:()=>h4,DiscreteInterpolant:()=>E_,DodecahedronGeometry:()=>em,DoubleSide:()=>2,DstAlphaFactor:()=>206,DstColorFactor:()=>208,DynamicCopyUsage:()=>xn,DynamicDrawUsage:()=>hn,DynamicReadUsage:()=>vn,EdgesGeometry:()=>am,EllipseCurve:()=>sm,EqualCompare:()=>514,EqualDepth:()=>4,EqualStencilFunc:()=>514,EquirectangularReflectionMapping:()=>303,EquirectangularRefractionMapping:()=>304,Euler:()=>pa,EventDispatcher:()=>yr,ExternalTexture:()=>bp,ExtrudeGeometry:()=>og,FileLoader:()=>C1,Float16BufferAttribute:()=>ac,Float32BufferAttribute:()=>K,FloatType:()=>T,Fog:()=>go,FogExp2:()=>ho,FramebufferTexture:()=>dp,FrontSide:()=>0,Frustum:()=>vd,FrustumArray:()=>bd,GLBufferAttribute:()=>o2,GLSL1:()=>`100`,GLSL3:()=>Cn,GreaterCompare:()=>516,GreaterDepth:()=>6,GreaterEqualCompare:()=>518,GreaterEqualDepth:()=>5,GreaterEqualStencilFunc:()=>518,GreaterStencilFunc:()=>516,GridHelper:()=>u4,Group:()=>oo,HTMLTexture:()=>_p,HalfFloatType:()=>E,HemisphereLight:()=>a0,HemisphereLightHelper:()=>l4,IcosahedronGeometry:()=>cg,ImageBitmapLoader:()=>mv,ImageLoader:()=>e0,ImageUtils:()=>gi,IncrementStencilOp:()=>ln,IncrementWrapStencilOp:()=>dn,InstancedBufferAttribute:()=>od,InstancedBufferGeometry:()=>av,InstancedInterleavedBuffer:()=>ov,InstancedMesh:()=>md,Int16BufferAttribute:()=>tc,Int32BufferAttribute:()=>rc,Int8BufferAttribute:()=>Ts,IntType:()=>C,InterleavedBuffer:()=>yc,InterleavedBufferAttribute:()=>Sc,Interpolant:()=>C_,InterpolateBezier:()=>yt,InterpolateDiscrete:()=>gt,InterpolateLinear:()=>_t,InterpolateSmooth:()=>vt,InterpolationSamplingMode:()=>tr,InterpolationSamplingType:()=>er,InvertStencilOp:()=>pn,KeepStencilOp:()=>sn,KeyframeTrack:()=>i1,LOD:()=>bl,LatheGeometry:()=>lg,Layers:()=>ma,LessCompare:()=>513,LessDepth:()=>2,LessEqualCompare:()=>515,LessEqualDepth:()=>3,LessEqualStencilFunc:()=>515,LessStencilFunc:()=>513,Light:()=>i0,LightProbe:()=>tv,LightShadow:()=>l0,Line:()=>Cf,Line3:()=>w2,LineBasicMaterial:()=>hf,LineCurve:()=>xm,LineCurve3:()=>Sm,LineDashedMaterial:()=>m_,LineLoop:()=>tp,LineSegments:()=>ep,LinearFilter:()=>m,LinearInterpolant:()=>T_,LinearMipMapLinearFilter:()=>v,LinearMipMapNearestFilter:()=>g,LinearMipmapLinearFilter:()=>_,LinearMipmapNearestFilter:()=>h,LinearSRGBColorSpace:()=>rn,LinearToneMapping:()=>1,LinearTransfer:()=>an,Loader:()=>b1,LoaderUtils:()=>iv,LoadingManager:()=>v1,LoopOnce:()=>pt,LoopPingPong:()=>ht,LoopRepeat:()=>mt,MOUSE:()=>lm,Material:()=>tl,MaterialBlending:()=>6,MaterialLoader:()=>rv,MathUtils:()=>ii,Matrix2:()=>m2,Matrix3:()=>ci,Matrix4:()=>W,MaxEquation:()=>104,Mesh:()=>J,MeshBasicMaterial:()=>El,MeshDepthMaterial:()=>d_,MeshDistanceMaterial:()=>f_,MeshLambertMaterial:()=>u_,MeshMatcapMaterial:()=>p_,MeshNormalMaterial:()=>l_,MeshPhongMaterial:()=>s_,MeshPhysicalMaterial:()=>o_,MeshStandardMaterial:()=>a_,MeshToonMaterial:()=>c_,MinEquation:()=>103,MirroredRepeatWrapping:()=>c,MixOperation:()=>1,MultiplyBlending:()=>4,MultiplyOperation:()=>0,NearestFilter:()=>l,NearestMipMapLinearFilter:()=>p,NearestMipMapNearestFilter:()=>d,NearestMipmapLinearFilter:()=>f,NearestMipmapNearestFilter:()=>u,NeutralToneMapping:()=>7,NeverCompare:()=>512,NeverDepth:()=>0,NeverStencilFunc:()=>512,NoBlending:()=>0,NoColorSpace:()=>``,NoNormalPacking:()=>``,NoToneMapping:()=>0,NormalAnimationBlendMode:()=>Ct,NormalBlending:()=>1,NormalGAPacking:()=>`ga`,NormalRGPacking:()=>`rg`,NotEqualCompare:()=>517,NotEqualDepth:()=>7,NotEqualStencilFunc:()=>517,NumberKeyframeTrack:()=>l1,Object3D:()=>ao,ObjectLoader:()=>lv,ObjectSpaceNormalMap:()=>1,OctahedronGeometry:()=>ug,OneFactor:()=>201,OneMinusConstantAlphaFactor:()=>214,OneMinusConstantColorFactor:()=>212,OneMinusDstAlphaFactor:()=>207,OneMinusDstColorFactor:()=>209,OneMinusSrcAlphaFactor:()=>205,OneMinusSrcColorFactor:()=>203,OrthographicCamera:()=>S0,PCFShadowMap:()=>1,PCFSoftShadowMap:()=>2,PMREMGenerator:()=>f6,Path:()=>th,PerspectiveCamera:()=>_0,Plane:()=>Ec,PlaneGeometry:()=>dg,PlaneHelper:()=>C4,PointLight:()=>x0,PointLightHelper:()=>a4,Points:()=>sp,PointsMaterial:()=>np,PolarGridHelper:()=>d4,PolyhedronGeometry:()=>Ep,PositionalAudio:()=>fy,PropertyBinding:()=>wy,PropertyMixer:()=>my,QuadraticBezierCurve:()=>Cm,QuadraticBezierCurve3:()=>wm,Quaternion:()=>ai,QuaternionKeyframeTrack:()=>d1,QuaternionLinearInterpolant:()=>u1,R11_EAC_Format:()=>_e,RED_GREEN_RGTC2_Format:()=>R,RED_RGTC1_Format:()=>ut,REVISION:()=>`188`,RG11_EAC_Format:()=>ye,RGBADepthPacking:()=>Et,RGBAFormat:()=>P,RGBAIntegerFormat:()=>ae,RGBA_ASTC_10x10_Format:()=>at,RGBA_ASTC_10x5_Format:()=>nt,RGBA_ASTC_10x6_Format:()=>rt,RGBA_ASTC_10x8_Format:()=>it,RGBA_ASTC_12x10_Format:()=>ot,RGBA_ASTC_12x12_Format:()=>st,RGBA_ASTC_4x4_Format:()=>xe,RGBA_ASTC_5x4_Format:()=>Se,RGBA_ASTC_5x5_Format:()=>Ce,RGBA_ASTC_6x5_Format:()=>we,RGBA_ASTC_6x6_Format:()=>Te,RGBA_ASTC_8x5_Format:()=>Ee,RGBA_ASTC_8x6_Format:()=>et,RGBA_ASTC_8x8_Format:()=>tt,RGBA_BPTC_Format:()=>ct,RGBA_ETC2_EAC_Format:()=>ge,RGBA_PVRTC_2BPPV1_Format:()=>pe,RGBA_PVRTC_4BPPV1_Format:()=>fe,RGBA_S3TC_DXT1_Format:()=>se,RGBA_S3TC_DXT3_Format:()=>ce,RGBA_S3TC_DXT5_Format:()=>le,RGBDepthPacking:()=>en,RGBFormat:()=>N,RGBIntegerFormat:()=>ie,RGB_BPTC_SIGNED_Format:()=>L,RGB_BPTC_UNSIGNED_Format:()=>lt,RGB_ETC1_Format:()=>me,RGB_ETC2_Format:()=>he,RGB_PVRTC_2BPPV1_Format:()=>de,RGB_PVRTC_4BPPV1_Format:()=>ue,RGB_S3TC_DXT1_Format:()=>oe,RGDepthPacking:()=>tn,RGFormat:()=>ne,RGIntegerFormat:()=>re,RawShaderMaterial:()=>i_,Ray:()=>Tl,Raycaster:()=>c2,RectAreaLight:()=>E0,RedFormat:()=>I,RedIntegerFormat:()=>te,ReinhardToneMapping:()=>2,RenderObjectRefreshType:()=>rr,RenderTarget:()=>Ti,RenderTarget3D:()=>n2,RepeatWrapping:()=>o,ReplaceStencilOp:()=>cn,ReverseSubtractEquation:()=>102,RingGeometry:()=>fg,SIGNED_R11_EAC_Format:()=>ve,SIGNED_RED_GREEN_RGTC2_Format:()=>ft,SIGNED_RED_RGTC1_Format:()=>dt,SIGNED_RG11_EAC_Format:()=>be,SRGBColorSpace:()=>nn,SRGBTransfer:()=>on,Scene:()=>_o,ShaderChunk:()=>d3,ShaderLib:()=>S3,ShaderMaterial:()=>r_,ShadowMaterial:()=>Sg,Shape:()=>nh,ShapeGeometry:()=>pg,ShapePath:()=>n3,ShapeUtils:()=>rg,ShortType:()=>x,Skeleton:()=>ad,SkeletonHelper:()=>r4,SkinnedMesh:()=>ed,Source:()=>bi,Sphere:()=>lc,SphereGeometry:()=>mg,Spherical:()=>f2,SphericalHarmonics3:()=>ev,SplineCurve:()=>Tm,SpotLight:()=>y0,SpotLightHelper:()=>E2,Sprite:()=>gl,SpriteMaterial:()=>nl,SrcAlphaFactor:()=>204,SrcAlphaSaturateFactor:()=>210,SrcColorFactor:()=>202,StaticCopyUsage:()=>bn,StaticDrawUsage:()=>mn,StaticReadUsage:()=>_n,StereoCamera:()=>xv,StreamCopyUsage:()=>Sn,StreamDrawUsage:()=>gn,StreamReadUsage:()=>yn,StringKeyframeTrack:()=>f1,SubtractEquation:()=>101,SubtractiveBlending:()=>3,TOUCH:()=>wg,TangentSpaceNormalMap:()=>0,TetrahedronGeometry:()=>hg,Texture:()=>Ci,TextureLoader:()=>r0,TextureSource:()=>vi,TextureUtils:()=>s3,Timer:()=>Ev,TimestampQuery:()=>En,TorusGeometry:()=>gg,TorusKnotGeometry:()=>_g,Triangle:()=>is,TriangleFanDrawMode:()=>2,TriangleStripDrawMode:()=>1,TrianglesDrawMode:()=>0,TubeGeometry:()=>vg,UVMapping:()=>300,Uint16BufferAttribute:()=>nc,Uint32BufferAttribute:()=>ic,Uint8BufferAttribute:()=>Es,Uint8ClampedBufferAttribute:()=>ec,Uniform:()=>r2,UniformsGroup:()=>a2,UniformsLib:()=>Y,UniformsUtils:()=>e_,UnsignedByteType:()=>y,UnsignedInt101111Type:()=>j,UnsignedInt248Type:()=>k,UnsignedInt5999Type:()=>A,UnsignedIntType:()=>w,UnsignedShort4444Type:()=>D,UnsignedShort5551Type:()=>O,UnsignedShortType:()=>S,VSMShadowMap:()=>3,Vector2:()=>H,Vector3:()=>U,Vector4:()=>wi,VectorKeyframeTrack:()=>p1,VideoFrameTexture:()=>up,VideoTexture:()=>lp,WebGL3DRenderTarget:()=>ra,WebGLArrayRenderTarget:()=>ta,WebGLCoordinateSystem:()=>wn,WebGLCubeRenderTarget:()=>f3,WebGLRenderTarget:()=>Ei,WebGLRenderer:()=>a7,WebGLUtils:()=>x5,WebGPUCoordinateSystem:()=>Tn,WebXRController:()=>co,WireframeGeometry:()=>yg,WrapAroundEnding:()=>St,ZeroCurvatureEnding:()=>bt,ZeroFactor:()=>200,ZeroSlopeEnding:()=>xt,ZeroStencilOp:()=>0,createCanvasElement:()=>ur,error:()=>B,getConsoleFunction:()=>mr,log:()=>hr,setConsoleFunction:()=>pr,warn:()=>z,warnOnce:()=>_r});function l3(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u3(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var d3={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},f3=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xp(5,5,5),i=new r_({name:`CubemapFromEquirect`,uniforms:Cg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new wv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},p3=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wv(1,10,null),this._boxMesh=new J(new xp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function m3(e,t,n){return new f3(e,{minFilter:_,generateMipmaps:t,type:E,colorSpace:rn,depthBuffer:n})}function h3(e,t,n){return new r_({name:e,uniforms:t,vertexShader:d3.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function g3(e){return h3(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _3(e){return h3(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v3=256,y3=256,b3=512,x3=class{constructor(e){this._cubeMapGenerator=new p3(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ei(6/i),16),v3),o=Math.min(2*a,y3),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=m3(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h3(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ei(n),y3),b3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=m3(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ci},alphaMap:{value:null},alphaMapTransform:{value:new ci},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ci}},envmap:{envMap:{value:null},envMapRotation:{value:new ci},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ci}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ci}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ci},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ci},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ci},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ci}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ci}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ci}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ci},alphaTest:{value:0},uvTransform:{value:new ci}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ci},alphaMap:{value:null},alphaMapTransform:{value:new ci},alphaTest:{value:0}}},S3={basic:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:d3.meshbasic_vert,fragmentShader:d3.meshbasic_frag},lambert:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:d3.meshlambert_vert,fragmentShader:d3.meshlambert_frag},phong:{uniforms:r([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d3.meshphong_vert,fragmentShader:d3.meshphong_frag},standard:{uniforms:r([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d3.meshphysical_vert,fragmentShader:d3.meshphysical_frag},toon:{uniforms:r([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:d3.meshtoon_vert,fragmentShader:d3.meshtoon_frag},matcap:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:d3.meshmatcap_vert,fragmentShader:d3.meshmatcap_frag},points:{uniforms:r([Y.points,Y.fog]),vertexShader:d3.points_vert,fragmentShader:d3.points_frag},dashed:{uniforms:r([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d3.linedashed_vert,fragmentShader:d3.linedashed_frag},depth:{uniforms:r([Y.common,Y.displacementmap]),vertexShader:d3.depth_vert,fragmentShader:d3.depth_frag},normal:{uniforms:r([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:d3.meshnormal_vert,fragmentShader:d3.meshnormal_frag},sprite:{uniforms:r([Y.sprite,Y.fog]),vertexShader:d3.sprite_vert,fragmentShader:d3.sprite_frag},background:{uniforms:{uvTransform:{value:new ci},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d3.background_vert,fragmentShader:d3.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ci}},vertexShader:d3.backgroundCube_vert,fragmentShader:d3.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d3.cube_vert,fragmentShader:d3.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d3.equirect_vert,fragmentShader:d3.equirect_frag},distance:{uniforms:r([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:d3.distance_vert,fragmentShader:d3.distance_frag},shadow:{uniforms:r([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:d3.shadow_vert,fragmentShader:d3.shadow_frag}};S3.physical={uniforms:r([S3.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ci},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ci},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ci},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ci},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ci},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ci},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ci},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ci},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ci},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ci},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ci},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ci},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ci}}]),vertexShader:d3.meshphysical_vert,fragmentShader:d3.meshphysical_frag};var C3={r:0,b:0,g:0},w3=new W,T3=new ci;T3.set(-1,0,0,0,1,0,0,0,1);function E3(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new x3(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(C3,Eg(e)),n.buffers.color.setClear(C3.r,C3.g,C3.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new xp(1,1,1),new r_({name:`BackgroundCubeMaterial`,uniforms:Cg(S3.backgroundCube.uniforms),vertexShader:S3.backgroundCube.vertexShader,fragmentShader:S3.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(w3.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(T3),l.material.toneMapped=fi.getTransfer(i.colorSpace)!==on,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new dg(2,2),new r_({name:`BackgroundMaterial`,uniforms:Cg(S3.background.uniforms),vertexShader:S3.background.vertexShader,fragmentShader:S3.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fi.getTransfer(i.colorSpace)!==on,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function e6(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function t6(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function n6(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function r6(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ec,s=new ci,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var i6=256,a6=3,o6=20,s6=256,c6=16,l6=3,u6=new U,d6=new G,f6=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new p3(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u6}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(d6));let h=new wv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i6,ei(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?i6:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=m3(e,!1,!1),n=Math.log2(e)-a6;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=m3(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h3(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s6}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=h3(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c6}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c6);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-l6)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(s6*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h3(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o6}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function p6(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f6(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new f6(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new f3(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function m6(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_r(`WebGLRenderer: `+e+` extension not supported.`),t}}}function h6(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ic:nc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function g6(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _6(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function v6(e,t,n){let r=new WeakMap,i=new wi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ea(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function y6(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var b6={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function x6(e,t,n,r,i,a){let o=new Ei(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new q;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new i_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new S0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ei(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new Ei(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vp(t,n),a===!0&&(l.format=ee,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=b6[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var S6=new Ci,C6=new vp(1,1),w6=new yp(1),T6=new ea,E6=new na,eb=new hp,tb=[],nb=[],rb=new Float32Array(16),ib=new Float32Array(9),ab=new Float32Array(4);function ob(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tb[i];if(a===void 0&&(a=new Float32Array(i),tb[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sb(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cb(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lb(e,t){let n=nb[t];n===void 0&&(n=new Int32Array(t),nb[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ub(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sb(n,t))return;e.uniform2fv(this.addr,t),cb(n,t)}}function fb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sb(n,t))return;e.uniform3fv(this.addr,t),cb(n,t)}}function pb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sb(n,t))return;e.uniform4fv(this.addr,t),cb(n,t)}}function mb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sb(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cb(n,t)}else{if(sb(n,r))return;ab.set(r),e.uniformMatrix2fv(this.addr,!1,ab),cb(n,r)}}function hb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sb(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cb(n,t)}else{if(sb(n,r))return;ib.set(r),e.uniformMatrix3fv(this.addr,!1,ib),cb(n,r)}}function gb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sb(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cb(n,t)}else{if(sb(n,r))return;rb.set(r),e.uniformMatrix4fv(this.addr,!1,rb),cb(n,r)}}function _b(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sb(n,t))return;e.uniform2iv(this.addr,t),cb(n,t)}}function yb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sb(n,t))return;e.uniform3iv(this.addr,t),cb(n,t)}}function bb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sb(n,t))return;e.uniform4iv(this.addr,t),cb(n,t)}}function xb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sb(n,t))return;e.uniform2uiv(this.addr,t),cb(n,t)}}function Cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sb(n,t))return;e.uniform3uiv(this.addr,t),cb(n,t)}}function wb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sb(n,t))return;e.uniform4uiv(this.addr,t),cb(n,t)}}function Tb(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Eb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Tb(C6):S6,n.setTexture2D(t||a,i)}function e8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||E6,i)}function t8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Tb(w6):eb,n.setTextureCube(t||a,i)}function n8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||T6,i)}function r8(e,t){e.uniform1fv(this.addr,t)}function i8(e,t){let n=ob(t,this.size,2);e.uniform2fv(this.addr,n)}function a8(e,t){let n=ob(t,this.size,3);e.uniform3fv(this.addr,n)}function o8(e,t){let n=ob(t,this.size,4);e.uniform4fv(this.addr,n)}function s8(e,t){let n=ob(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c8(e,t){let n=ob(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l8(e,t){let n=ob(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u8(e,t){e.uniform1iv(this.addr,t)}function d8(e,t){e.uniform2iv(this.addr,t)}function f8(e,t){e.uniform3iv(this.addr,t)}function p8(e,t){e.uniform4iv(this.addr,t)}function m8(e,t){e.uniform1uiv(this.addr,t)}function h8(e,t){e.uniform2uiv(this.addr,t)}function g8(e,t){e.uniform3uiv(this.addr,t)}function _8(e,t){e.uniform4uiv(this.addr,t)}function v8(e,t,n){let r=this.cache,i=t.length,a=lb(n,i),o;sb(r,a)||(e.uniform1iv(this.addr,a),cb(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Tb(C6):S6;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y8(e,t,n){let r=this.cache,i=t.length,a=lb(n,i);sb(r,a)||(e.uniform1iv(this.addr,a),cb(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||E6,a[e])}function b8(e,t,n){let r=this.cache,i=t.length,a=lb(n,i),o;sb(r,a)||(e.uniform1iv(this.addr,a),cb(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Tb(w6):eb;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x8(e,t,n){let r=this.cache,i=t.length,a=lb(n,i);sb(r,a)||(e.uniform1iv(this.addr,a),cb(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||T6,a[e])}var S8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ub;case 35664:return db;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return hb;case 35676:return gb;case 5124:case 35670:return _b;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return bb;case 5125:return xb;case 36294:return Sb;case 36295:return Cb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return e8;case 35680:case 36300:case 36308:case 36293:return t8;case 36289:case 36303:case 36311:case 36292:return n8}}(t.type)}},C8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return r8;case 35664:return i8;case 35665:return a8;case 35666:return o8;case 35674:return s8;case 35675:return c8;case 35676:return l8;case 5124:case 35670:return u8;case 35667:case 35671:return d8;case 35668:case 35672:return f8;case 35669:case 35673:return p8;case 5125:return m8;case 36294:return h8;case 36295:return g8;case 36296:return _8;case 35678:case 36198:case 36298:case 36306:case 35682:return v8;case 35679:case 36299:case 36307:return y8;case 35680:case 36300:case 36308:case 36293:return b8;case 36289:case 36303:case 36311:case 36292:return x8}}(t.type)}},w8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T8=/(\w+)(\])?(\[|\.)?/g;function E8(e,t){e.seq.push(t),e.map[t.id]=t}function ex(e,t,n){let r=e.name,i=r.length;for(T8.lastIndex=0;;){let a=T8.exec(r),o=T8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E8(n,l===void 0?new S8(s,e,t):new C8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w8(s),E8(n,e)),n=e}}}var tx=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ex(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rx=37297,ix=0,ax=new ci;function ox(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var sx={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},cx=new U;function lx(e){return e!==``}function ux(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dx(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function px(e){return e.replace(fx,mx)}function mx(e,t){let n=d3[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return px(n)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(e){return e.replace(hx,_x)}function _x(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vx(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var yx={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},bx={302:`ENVMAP_MODE_REFRACTION`},xx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Sx(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return yx[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:bx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:xx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lx).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lx).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lx).join(`
`)).length>0&&(g+=`
`)):(h=[vx(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lx).join(`
`),g=[vx(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:d3.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=sx[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,d3.colorspace_pars_fragment,function(e,t){let n=function(e){fi._getMatrix(ax,fi.workingColorSpace,e);let t=`mat3( ${ax.elements.map(e=>e.toFixed(4))} )`;switch(fi.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case on:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fi.getLuminanceCoefficients(cx),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cx.x.toFixed(4)}, ${cx.y.toFixed(4)}, ${cx.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lx).join(`
`)),o=px(o),o=ux(o,n),o=dx(o,n),s=px(s),s=ux(s,n),s=dx(s,n),o=gx(o),s=gx(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=nx(i,i.VERTEX_SHADER,v),x=nx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ox(i,b,`vertex`),n=ox(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new tx(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,rx)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cx=0,wx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tx(e),t.set(e,n)),n}},Tx=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Ex(e,t,n,r,i,a){let o=new ma,s=new wx,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=S3[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ut.length-1:null,envMapSize:te?ut[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&fi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&fi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=S3[t];n=e_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Sx(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e5(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t5),r.length>1&&r.sort(t||n5),i.length>1&&i.sort(t||n5)}}}function i5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r5,e.set(t,[i])):n>=r.length?(i=new r5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var o5=0;function s5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c5(e){let t=new a5,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s5);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l5(e){let t=new c5(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u5(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l5(e),t.set(n,[a])):r>=i.length?(a=new l5(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p5=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],m5=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],h5=new W,g5=new U,_5=new U;function v5(e,t,n){let r=new vd,i=new H,a=new H,o=new wi,s=new d_,c=new f_,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new r_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:d5,fragmentShader:f5}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new q;g.setAttribute(`position`,new ws(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new J(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ei(i.x,i.y,{format:ne,type:E,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new vp(i.x,i.y,T),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=F,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l}else u.isPointLight?(f.map=new f3(i.x),f.map.depthTexture=new yp(i.x,w)):(f.map=new Ei(i.x,i.y),f.map.depthTexture=new vp(i.x,i.y,w)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=F,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g5.setFromMatrixPosition(u.matrixWorld),e.position.copy(g5),_5.copy(e.position),_5.add(p5[t]),e.up.copy(m5[t]),e.lookAt(_5),e.updateMatrixWorld(),n.makeTranslation(-g5.x,-g5.y,-g5.z),h5.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(h5,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),S(n,s,i,u,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ei(i.x,i.y,{format:ne,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y5(e,t){let n=new function(){let t=!1,n=new wi,r=null,i=new wi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new wi().fromArray(F),te=new wi().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b5(e,t,n,r,i,a,d){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):lr(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?an:fi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(t){t.removeEventListener(`dispose`,te),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],d.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fi.getPrimaries(fi.workingColorSpace),r=o.colorSpace===``?null:fi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},le={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_r(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fi.getPrimaries(fi.workingColorSpace),r=o.colorSpace===``?null:fi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Se(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ee,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=o3(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=o3(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,be(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,te),P(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,d.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),de(l,a),he(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function x5(e,t){return{convert:function(n,r=``){let i,a=fi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,w5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r_({vertexShader:S5,fragmentShader:C5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new dg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T5=class extends yr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w5,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new H,T=null,E=null,D=new _0;D.viewport=new wi;let O=new _0;O.viewport=new wi;let A=[D,O],j=new Tv,M=null,N=null;function I(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new co,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new co,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new co,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ei(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new vp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ei(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new l3;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new _0,o.layers.enable(n),o.viewport=new wi,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},E5=new W,e7=new ci;e7.set(-1,0,0,0,1,0,0,0,1);function t7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e7),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function n7(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i7=null,a7=class{constructor(e={}){let{canvas:t=ur(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=p,v=new Set([ae,re,te]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,I=null,ie=null,oe=null,se=null;this._outputColorSpace=nn;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new wi,me=new wi,he=null,ge=new G(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new wi(0,0,ve,ye),we=new wi(0,0,ve,ye),Te=!1,Ee=new vd,et=new bd,tt=!1,nt=!1,rt=new W,it=new U,at=new wi,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function sn(){ut=new m6(L),ut.init(),rn=new x5(L,ut),dt=new n6(L,ut,e,rn),R=new y5(L,ut),dt.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),ft=new _6(L),pt=new e5,mt=new b5(L,ut,R,pt,dt,rn,ft),ht=new p6(F),gt=new u3(L),an=new e6(L,gt),_t=new h6(L,gt,ft,an),vt=new y6(L,_t,gt,an,ft),Et=new v6(L,dt,mt),Ct=new r6(pt),yt=new Ex(F,ht,ut,dt,an,Ct),bt=new t7(F,pt),xt=new i5,St=new u5(ut),Tt=new E3(F,ht,R,vt,h,c),wt=new v5(F,vt,dt),on=new n7(L,ft,dt,R),en=new t6(L,ut,ft),tn=new g6(L,ut,ft),ft.programs=yt.programs,F.capabilities=dt,F.extensions=ut,F.properties=pt,F.renderLists=xt,F.shadowMap=wt,F.state=R,F.info=ft}g!==1009&&(P=new x6(g,t.width,t.height,o,r,i));let cn=new T5(F,L);function ln(e){e.preventDefault(),hr(`WebGLRenderer: Context Lost.`),ee=!0}function un(){hr(`WebGLRenderer: Context Restored.`),ee=!1;let e=ft.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;sn(),ft.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),tt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=v.has(t)}if(e){let e=ue.texture.type,t=b.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),an.dispose(),on.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:fi.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=pt.get(r),x=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let D=!1,O=!1,k=!1,A=w.getUniforms(),M=b.uniforms;if(R.useProgram(w.program)&&(k=O=D=!0),r.id!==de&&(de=r.id,O=!0),D||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,k=O=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,mt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Et.update(i,n,w),(O||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(i7===null&&(i7=new nd(r7,16,16,ne,E),i7.name=`DFG_LUT`,i7.minFilter=m,i7.magFilter=m,i7.wrapS=s,i7.wrapT=s,i7.generateMipmaps=!1,i7.needsUpdate=!0),i7)),O){if(A.setValue(L,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&bt.refreshFogUniforms(M,a),bt.refreshMaterialUniforms(M,r,be,ye,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=T,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}tx.upload(L,En(b),M,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tx.upload(L,En(b),M,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,h=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),h=Math.min(h,f.count)):(p=Math.max(p,0),h=Math.min(h,l.count));let g=h-p;if(g<0||g===1/0)return;an.setup(i,r,c,n,l);let _,v=en;if(l!==null&&(_=gt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Ct.init(this.clippingPlanes,nt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),I!==null&&wt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new l3;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,at.z,s,t)}}else a.visible&&A.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Ct.setGlobalState(F.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ei(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:_,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fi.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&Tt.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Ct.setGlobalState(F.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),F.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=yt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tx.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(ue===null||n)&&P.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),j=St.get(e,N.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),N.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,wn,t.reversedDepth),nt=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,nt),A=xt.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),A.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(xe,Se),(st=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Ct.beginShadows();let i=j.state.shadowsArray;if(wt.render(i,e,t),tt===!0&&Ct.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);st&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(A,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),st&&Tt.render(e),yn(A,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),de=-1,fe=null,N.pop(),N.length>0?(j=N[N.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Ct.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=pt.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fi._getDrawingBufferColorSpace(e),t.unpackColorSpace=fi._getUnpackColorSpace()}},o7=ii.degToRad,[s7,c7]=(new URLSearchParams(location.search).get(`sun`)??`62,19`).split(`,`).map(Number),l7=new U().setFromSphericalCoords(1,o7(90-c7),o7(s7)),u7={uTime:{value:0},uSunDir:{value:l7},uSunCol:{value:new G(2.42,2.12,1.68)},uSkyAmb:{value:new G(.36,.45,.6)},uGndAmb:{value:new G(.2,.22,.1)},uShadowMap:{value:null},uShadowMat:{value:new W},uShadowDepth:{value:4},uPixel:{value:5e-4},uSky:{value:null},uDog:{value:new wi(0,0,0,1)},uDogShade:{value:1},uWarm:{value:0},uMist:{value:new H(0,2)},uMistCol:{value:new G(.62,.62,.62)},uGrassAt:{value:new H},uTread:{value:null},uTreadAt:{value:new U(0,0,0)},uFill:{value:new G(0,0,0)},uToy:{value:new wi(0,-9,0,.05)},uChin:{value:new wi(0,-9,0,0)}},d7=e=>{let t=e.getContext(),n=t.getParameter(t.FRAMEBUFFER_BINDING),r=t.createTexture(),i=t.createFramebuffer(),a=!!t.getExtension(`EXT_color_buffer_float`);t.bindTexture(t.TEXTURE_2D,r),t.bindFramebuffer(t.FRAMEBUFFER,i);for(let e of a?[t.RGBA32F,t.R11F_G11F_B10F]:[])t.texImage2D(t.TEXTURE_2D,0,e,4,4,0,e===t.RGBA32F?t.RGBA:t.RGB,t.FLOAT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),a&&=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;return t.bindFramebuffer(t.FRAMEBUFFER,n),t.deleteFramebuffer(i),t.deleteTexture(r),e.resetState(),a},f7=`
uniform float uTime, uShadowDepth, uPixel;
uniform vec3 uSunDir, uSunCol, uSkyAmb, uGndAmb;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMat;
uniform vec4 uDog, uChin; uniform float uDogShade, uWarm; uniform vec2 uMist; uniform vec3 uMistCol, uFill;
vec2 besideDog(vec2 p){ p -= uDog.xy; return vec2(uDog.w*p.x-uDog.z*p.y, uDog.z*p.x+uDog.w*p.y); } // ground position in his frame
float sat(float x){ return clamp(x, 0., 1.); }
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(i), hash21(i+vec2(1,0)), f.x), mix(hash21(i+vec2(0,1)), hash21(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+17.1; a*=.5; } return s/.9375; }
// Mist lying on the ground, glowing toward the sun.
vec3 mist(vec3 c, vec3 d, float l){
  if (uMist.x <= 0.) return c;
  float k = d.y*l/uMist.y, a = abs(k) < .001 ? 1. : (1.-exp(-min(k,40.)))/k, s = pow(max(dot(d,uSunDir),0.),6.);
  return mix(c, uMistCol+uSunCol*vec3(.30,.24,.17)*s, 1.-exp(-uMist.x*l*a*exp(-max(cameraPosition.y,0.)/uMist.y)));
}
vec3 fill(vec3 n){ return uFill*(.45+.55*sat(dot(n, normalize(cameraPosition-vec3(uDog.x,.3,uDog.y))))); }
vec3 ambient(vec3 n){ return mix(uGndAmb, uSkyAmb, n.y*.5+.5); }
// Sunlight left after passing through the dog's coat. k = absorption per metre.
float sunThrough(vec3 wp, float k, float bias, float r){
  vec3 s = (uShadowMat*vec4(wp,1.)).xyz;
  if (any(lessThan(s.xy, vec2(.004))) || any(greaterThan(s.xy, vec2(.996)))) return 1.;
  float sum = 0.;
  for (int i=0;i<4;i++){
    vec2 o = (vec2(i&1, i>>1)-.5)*r;
    float d = (s.z - texture2D(uShadowMap, s.xy+o).r)*uShadowDepth - bias;
    sum += exp(-max(d, 0.)*k);
  }
  return sum*.25;
}
// Two-tap version for hair and grass, evaluated per vertex.
float sunThin(vec3 wp, float k, float r){
  vec3 s = (uShadowMat*vec4(wp,1.)).xyz;
  if (any(lessThan(s.xy, vec2(.004))) || any(greaterThan(s.xy, vec2(.996)))) return 1.;
  vec2 d = vec2(s.z-textureLod(uShadowMap, s.xy+r, 0.).r, s.z-textureLod(uShadowMap, s.xy-r, 0.).r)*uShadowDepth;
  vec2 e = exp(-max(d, 0.)*k);
  return (e.x+e.y)*.5;
}
// The same noise, repeating every n cells.
float lattice(vec2 p, vec2 n){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash21(mod(i,n)), hash21(mod(i+vec2(1,0),n)), f.x), mix(hash21(mod(i+vec2(0,1),n)), hash21(mod(i+vec2(1,1),n)), f.x), f.y); }
#ifdef ENDLESS
uniform vec2 uGustPhase; // keeps gusts unbroken when the world is re-centred (terrain.js)
#endif
vec3 windAt(vec2 p){ // gusts rolling across the field
#ifdef ENDLESS
  float g = lattice(p*.35 - uTime*vec2(.55,.32), vec2(70.));
  float f = sin(uTime*2.1 + p.x*1.7 + p.y*1.1 + uGustPhase.x)*.5 + sin(uTime*3.7 + p.x*3.1 - p.y*2.3 + uGustPhase.y)*.25;
#else
  float g = vnoise(p*.35 - uTime*vec2(.55,.32));
  float f = sin(uTime*2.1 + p.x*1.7 + p.y*1.1)*.5 + sin(uTime*3.7 + p.x*3.1 - p.y*2.3)*.25;
#endif
  return vec3(.8,0.,.6)*(g*g*1.3 + f*.22*(.35+g));
}
`;function p7(e){return new r_({...e,uniforms:{...u7,...e.uniforms??{}}})}var m7=[0,.655,.345],h7=1.1,g7=[0,.475,.14],_7=[0,.615,.285],v7=[0,.455,-.315],y7={size:1,x:.0325,y:.0115,z:.0535,r:.0122,yaw:.38,pitch:.02},b7=Math.cos(.1),x7=Math.sin(.1),S7=e=>{let t=[e[0],b7*e[1]-x7*e[2],x7*e[1]+b7*e[2]],n=h7;return[t[0]*n+m7[0],t[1]*n+m7[1],t[2]*n+m7[2]]},C7=(e,t,n=.5)=>e.map((e,r)=>e+(t[r]-e)*n),w7=C7(g7,_7),T7=[[0,.455,-.3],[0,.415,-.37],[0,.34,-.412],[.004,.262,-.445],[.01,.208,-.498],[.022,.238,-.604]],E7=(e,t)=>[[e*.045,.495,.075],[e*.07,.385,.148],[e*.084,.29,.085+t*.4],[e*.08,.13,.115+t],[e*.08,.045,.118+t],[e*.081,.012,.162+t]],e9=(e,t)=>[[e*.055,.41,-.245],[e*.083,.285,-.215+t*.3],[e*.08,.15,-.36+t],[e*.081,.045,-.342+t],[e*.082,.012,-.296+t]],t9={FL:{side:1,front:!0,j:E7(1,.035)},FR:{side:-1,front:!0,j:E7(-1,-.02)},HL:{side:1,front:!1,j:e9(1,-.032)},HR:{side:-1,front:!1,j:e9(-1,.045)}},n9=[`FL`,`FR`,`HL`,`HR`],r9=[],i9=(e,t,n)=>{r9.push({name:e,pivot:t,cores:n})};i9(`pelvis`,[0,.43,-.25],[[[0,.42,-.29],[0,.43,-.19],.03],...[1,-1].map(e=>[[e*.042,.468,-.285],[e*.042,.472,-.175],.034])]),i9(`loin`,[0,.44,-.15],[[[0,.425,-.135],[0,.425,-.075],.026],[[0,.34,-.12],[0,.34,-.08],.012]]),i9(`back`,[0,.44,-.05],[[[0,.42,-.03],[0,.42,.02],.035],[[0,.32,-.03],[0,.31,.01],.02]]),i9(`chest`,[0,.44,.05],[[[0,.42,.07],[0,.43,.12],.045],[[0,.31,.05],[0,.35,.19],.03]]),i9(`neckA`,g7,[[C7(g7,w7,.45),C7(g7,w7,.9),.022]]),i9(`neckB`,w7,[[C7(w7,_7,.2),C7(w7,_7,.65),.022]]),i9(`head`,_7,[]);for(let e=0;e<5;e++)i9(`tail${e}`,T7[e],[[C7(T7[e],T7[e+1],.25),C7(T7[e],T7[e+1],.8),.006]]);for(let[e,t]of Object.entries(t9)){let n=t.front?[`scapula`,`humerus`,`forearm`,`pastern`,`paw`]:[`thigh`,`shank`,`hock`,`paw`],r=t.front?[.014,.018,.013,.012,.014]:[.034,.018,.012,.014],i=t.front?[.15,.25,.2,.2,0]:[.25,.25,.2,0];n.forEach((n,a)=>i9(`${e}.${n}`,t.j[a],[[C7(t.j[a],t.j[a+1],i[a]),C7(t.j[a],t.j[a+1],1-i[a]*.8),r[a]]]))}var a9=Object.fromEntries(r9.map((e,t)=>[e.name,t])),o9=[[`pelvis`,[0,.415,-.27],[0,.415,-.19],.078],[`loin`,[0,.41,-.15],[0,.41,-.06],.082],[`back`,[0,.395,-.04],[0,.39,.03],.094],[`chest`,[0,.385,.05],[0,.38,.13],.092],[`neckA`,g7,w7,.082],[`neckB`,w7,_7,.068],...Object.entries(t9).flatMap(([e,t])=>t.front?[[`${e}.humerus`,t.j[1],t.j[2],.038],[`${e}.forearm`,t.j[2],t.j[3],.022]]:[[`${e}.thigh`,t.j[0],t.j[1],.055],[`${e}.shank`,t.j[1],t.j[2],.028]])],s9=r9.length,c9=o9.length,l9=-.21,u9=[.008,.002,.2],X={uSunCol:{value:new G},uHeadRot:{value:new U},uWag:{value:new H},uBreath:{value:0},uGaze:{value:new H},uBlink:{value:0},uEar:{value:new H},uEarAim:{value:new H},uPant:{value:new H},uSeal:{value:new U(...u9)},uTongue:{value:1},uDeep:{value:new H},uBones:{value:Array.from({length:s9*2},(e,t)=>new wi(0,0,0,t%2?0:1))}},d9={uSway:{value:Array.from({length:s9},()=>new U)},uSolidA:{value:o9.map(([,e,,t])=>new wi(...e,t))},uSolidB:{value:o9.map(([,,e])=>new wi(...e,0))},uGround:{value:0},uTilt:{value:new H},uSettle:{value:2},uStill:{value:1}},f9=e=>e.toFixed(5),p9=e=>`vec3(${e.map(f9).join(`,`)})`,m9=`
uniform vec3 uSeal, uHeadRot; uniform float uBreath, uBlink, uTongue; uniform vec2 uWag, uEar, uEarAim, uGaze, uPant;
uniform vec4 uBones[${s9*2}];
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
mat3 rotZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0, -s,c,0, 0,0,1); }
float gTail = 0.; // 1 on the tail, set before calling rig()
float gLids = 1.; // 0 for the eyeball, which his lids slide over
float gSkull = -1.; // whether to treat a point as part of his head (-1: work it out)
float gJaw = -1., gTongue = 0.; // how far a point moves with the jaw (-1: work it out), and how far along the tongue it is
const vec3 HEAD=${p9(m7)}, NB=${p9(g7)}, HP=${p9(_7)}, TP=${p9(v7)};
void turn(inout vec3 p, inout mat3 R, vec3 c, mat3 M){ p = c + M*(p-c); R = M*R; }
vec3 inSkull(vec3 p){ return transpose(rotX(${.1.toFixed(4)}))*(p-HEAD)/${h7.toFixed(3)}; }
bool ofSkull(vec3 p){ vec3 ax=HP-NB; return smoothstep(.5,1.05,dot(p-NB,ax)/dot(ax,ax)) > .9; }
float jawShare(vec3 h){ float a = .016-.013*smoothstep(.028,.054,h.z);  // the same split as jawWeight() in anatomy.js
  return smoothstep(-a, a, ${(-.035).toFixed(4)}-${.215.toFixed(4)}*(h.z-${.002.toFixed(4)})-h.y)*smoothstep(-.01,.02,h.z)*smoothstep(-.155,-.115,h.y); }
void rig(inout vec3 p, inout mat3 R){
  vec3 ax = HP-NB; float al = dot(ax,ax);
  float k = dot(p-NB, ax)/al;
  float w1 = smoothstep(-.05, .75, k), w2 = smoothstep(.5, 1.05, k);
  if (gSkull < 0. ? w2 > .9 : gSkull > .5) {
    mat3 H = rotX(${.1.toFixed(4)});
    vec3 h = transpose(H)*(p-HEAD)/${h7.toFixed(3)};
    if (uBlink*gLids > .001) {                                             // lids and the fur on them roll shut over the eyeball
      float sd = sign(h.x); vec3 C = HEAD+H*vec3(sd*${f9(y7.x)},${f9(y7.y)},${f9(y7.z)})*${h7.toFixed(3)};
      mat3 E = H*rotY(sd*${f9(y7.yaw)})*rotX(${f9(-y7.pitch)}); vec3 l = transpose(E)*(p-C)/${h7.toFixed(3)}; float er = length(l);
      float near = smoothstep(.0275,.0150,er)*smoothstep(-.004,.006,l.z)*uBlink;
      if (near > 0.) {
        float ring = length(l.yz), line = -.0042+14.*l.x*l.x, y = mix(l.y, line, near*.95*(l.y > line ? 1. : .8));
        y = clamp(y, -ring*.98, ring*.98);
        turn(p, R, C, E*rotX(atan(l.y,l.z)-asin(y/ring))*transpose(E)); h = transpose(H)*(p-HEAD)/${h7.toFixed(3)};
      }
    }
    float e = smoothstep(.034,.075,abs(h.x))*smoothstep(.02,.06,h.y);
    if (e > 0.) { float sd = sign(h.x); vec2 t = sd > 0. ? vec2(uEar.x,uEarAim.x) : vec2(uEar.y,uEarAim.y); turn(p, R, HEAD+H*vec3(sd*.045,.045,-.015), rotY(-sd*t.y*e)*rotZ(sd*t.x*e)); }
    float j = gJaw < 0. ? jawShare(h) : gJaw;
    if (gTongue > 0. && uTongue < 1.) {                              // drawn back in, flat along the floor of his mouth
      const float Y[9] = float[9](${[-.0551,-.0537,-.0553,-.063,-.068,-.0721,-.0797,-.0893,-.0983].map(f9).join(`,`)});
      float q = clamp(gTongue,0.,.999)*8.; int i = int(q); float yc = mix(Y[i], Y[i+1], fract(q));
      vec3 g = vec3(h.x*.9, 0., .018+gTongue*.080); g.y = -.0535-.13*(g.z-.02)+(h.y-yc)*.55;
      p = HEAD + H*mix(g, h, uTongue)*${h7.toFixed(3)};
    }
    if (gTongue > .5) { float s = smoothstep(.5,1.,gTongue); turn(p, R, HEAD+H*vec3(0.,-.0755,.1225)*${h7.toFixed(3)}, rotX(uPant.y*s*uTongue)); }
    if (j > 0.) turn(p, R, HEAD+H*vec3(0.,${(-.035).toFixed(4)},${.002.toFixed(4)})*${h7.toFixed(3)}, rotX(uPant.x*j));
    float seal = smoothstep(.10,.21,-uPant.x);                       // shut: the lower lip tucks up behind the upper, but his chin still shows
    if (j > 0. && seal > 0.) { vec3 u = inSkull(p); p += H*vec3(-u.x*.10, uSeal.x+clamp(-.050-u.y,0.,.022)*uSeal.z, uSeal.y)*seal*j*smoothstep(.02,.09,h.z); }
  }
  if (w1 > 0.) {
    vec3 r = uHeadRot;
    turn(p, R, HP, rotY(r.x*.55*w2)*rotX(r.y*.7*w2)*rotZ(r.z*w2));
    turn(p, R, NB, rotY(r.x*.45*w1)*rotX(r.y*.3*w1));
  }
  if (gTail > .5) { // a loose pendulum swing that builds toward the tip
    float s = sat(length(p-TP)/.38), a = uWag.x*s*(.5+.5*s);
    turn(p, R, TP, rotY(a)*rotZ(-a*.8)*rotX(uWag.y*s));
  }
  // Ribs swell with each breath.
  vec3 b = (p-vec3(0.,.4,.03))/vec3(.2,.2,.24);
  float g = exp(-dot(b,b)*1.4)*uBreath;
  p += vec3(p.x*.9, (p.y-.43)*.45, 0.)*g;
}
mat3 quatMat(vec4 q){ vec3 a=q.xyz*2.; float xx=q.x*a.x, yy=q.y*a.y, zz=q.z*a.z, xy=q.x*a.y, xz=q.x*a.z, yz=q.y*a.z; vec3 w=q.w*a;
  return mat3(1.-yy-zz, xy+w.z, xz-w.y,  xy-w.z, 1.-xx-zz, yz+w.x,  xz+w.y, yz-w.x, 1.-xx-yy); }
// Blends the bones into one turn and one shift.
void blendBones(vec4 bone, vec4 w, out mat3 M, out vec3 T){
  ivec4 i = ivec4(bone+.5)*2;
  vec4 q0 = uBones[i.x], q = q0*w.x, d = uBones[i.x+1]*w.x;
  if (w.y > 0.) { vec4 a = uBones[i.y]; float s = dot(q0,a) < 0. ? -w.y : w.y; q += a*s; d += uBones[i.y+1]*s; }
  if (w.z > 0.) { vec4 a = uBones[i.z]; float s = dot(q0,a) < 0. ? -w.z : w.z; q += a*s; d += uBones[i.z+1]*s; }
  if (w.w > 0.) { vec4 a = uBones[i.w]; float s = dot(q0,a) < 0. ? -w.w : w.w; q += a*s; d += uBones[i.w+1]*s; }
  float l = 1./length(q); q *= l; d *= l;
  M = quatMat(q); T = 2.*(q.w*d.xyz - d.w*q.xyz + cross(q.xyz, d.xyz));
}
void skin(inout vec3 p, inout mat3 R, vec4 bone, vec4 w){ mat3 M; vec3 T; blendBones(bone, w, M, T); p = M*p+T; R = M*R; }
void skinHead(inout vec3 p, inout mat3 R){ skin(p, R, vec4(${a9.head}.,0.,0.,0.), vec4(1.,0.,0.,0.)); }
`,h9=`
uniform vec3 uSway[${s9}]; uniform vec4 uSolidA[${c9}], uSolidB[${c9}]; uniform float uGround, uStill, uSettle; uniform vec2 uTilt;
float groundAt(vec2 p){ return uGround + dot(p-uDog.xy, uTilt); }
const vec4 REST_A[${c9}] = vec4[${c9}](${o9.map(([,e,,t])=>`vec4(${[...e,t].map(f9).join(`,`)})`).join(`,`)});
const vec3 REST_B[${c9}] = vec3[${c9}](${o9.map(([,,e])=>p9(e)).join(`,`)});
float solid(vec3 p, vec4 a, vec3 b, out vec3 dir){ vec3 e=b-a.xyz, q=p-a.xyz; vec3 o=q-e*clamp(dot(q,e)/dot(e,e),0.,1.); float l=length(o)+1e-6; dir=o/l; return l-a.w; }
`,g9=r9.map(e=>new U(...e.pivot)),_9=o9.map(([e,t,n])=>[a9[e],new U(...t),new U(...n)]),v9=new U,y9=class{constructor(){this.pos=g9.map(e=>e.clone()),this.rot=g9.map(()=>new ai)}copy(e){return e.pos.forEach((e,t)=>this.pos[t].copy(e)),e.rot.forEach((e,t)=>this.rot[t].copy(e)),this}point(e,t,n=new U){return n.copy(t).sub(g9[e]).applyQuaternion(this.rot[e]).add(this.pos[e])}place(e,t){return g9.forEach((n,r)=>{this.pos[r].copy(n).applyQuaternion(t).add(e),this.rot[r].copy(t)}),this}},b9=g9,x9=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},S9=(e,t)=>Math.sin(e*.37+t)*.5+Math.sin(e*.83+t*2.3)*.3+Math.sin(e*1.71+t*4.1)*.2,C9={yaw:0,pitch:0,t:0},w9=(e,t,n)=>ii.smoothstep(n,e,t);function T9(e,t,n=!1){let r=n?10:Math.min(.05,Math.max(0,e-C9.t));C9.t=e;let i=t.x-m7[0],a=t.y-m7[1],o=t.z-m7[2],s=Math.atan2(i,o),c=1-ii.smoothstep(Math.abs(s),1.5,2.3),l=ii.clamp(s,-1,1)*.78*c+S9(e,1)*.07,u=-Math.atan2(a,Math.hypot(i,o))*.6*c+.02+S9(e,5)*.03,d=1-Math.exp(-r*2.6);C9.yaw+=(l-C9.yaw)*d,C9.pitch+=(u-C9.pitch)*d;let f=Math.sin(e*Math.PI*2*.42);X.uHeadRot.value.set(C9.yaw,C9.pitch+f*.006,S9(e,9)*.05-C9.yaw*.06+function(e){let t=Math.floor(e/9),n=e-t*9;return x9(t+.3)>.3?(x9(t+.6)>.5?1:-1)*.17*w9(4,4.45,n)*(1-w9(6.2,6.9,n)):0}(e)*c);let p=e*Math.PI*2*1.6+Math.sin(e*.6)*.6,m=.6+.4*S9(e,17);X.uPant.value.set(Math.sin(p)*.018*m+.008*S9(e,21),Math.sin(p-1.1)*.045*m),X.uBreath.value=f*.028+Math.sin(p)*.004*m,X.uWag.value.set(Math.sin(e*5.2)*(.24+.08*S9(e,7)),S9(e,2)*.05);let h=t=>{let n=Math.floor(e/3.7+t),r=e/3.7+t-n;return x9(n+t)>.5?Math.exp(-(((r-.5)*26)**2))*.22:0};X.uEar.value.set(S9(e,11)*.05+h(.2),S9(e,13)*.05+h(.7));let g=ii.clamp((s-C9.yaw)*c,-.32,.32),_=function(e){let t=e=>x9(e+.17)>.55?(x9(e+.71)-.5)*.2:0,n=Math.floor(e/1.1);return ii.lerp(t(n-1),t(n),w9(0,.06,e-n*1.1))}(e);X.uGaze.value.set(g+_,ii.clamp(Math.atan2(a,Math.hypot(i,o))*c+C9.pitch-.01,-.22,.12));let v=Math.floor(e/2.9),y=v*2.9+.4+x9(v)*2;X.uBlink.value=Math.exp(-(((e-y)/.075)**2)),X.uEarAim.value.set(0,0),X.uTongue.value=1}var E9=128,eS=2048;function tS(e,t,n){let r=[],i=[];for(let t=0;t<E9;t++){let n=r.length/3;for(let n=0;n<e;n++)r.push(-.5,n/e,t,.5,n/e,t);r.push(0,1,t);for(let t=0;t<e-1;t++){let e=n+t*2;i.push(e,e+1,e+2,e+1,e+3,e+2)}let a=n+(e-1)*2;i.push(a,a+1,a+2)}let a=new av;a.setAttribute(`position`,new K(r,3)),a.setIndex(i);let o=Math.floor(n/E9),s=new Float32Array(o);for(let e=0;e<o;e++)s[e]=t+e*E9;return a.setAttribute(`aStart`,new od(s,1)),a.instanceCount=o,a}var nS={Int16Array:[ae,x,`RGBA16I`],Uint8Array:[P,y,`RGBA8`],Int8Array:[P,b,`RGBA8_SNORM`],Float32Array:[P,T,`RGBA32F`]};function rS(e){let t=Math.ceil(e.length/4/eS),n=new e.constructor(eS*t*4);n.set(e);let[r,i,a]=nS[e.constructor.name],o=new nd(n,eS,t,r,i);return o.internalFormat=a,o.needsUpdate=!0,o}var iS=`
attribute float aStart;
ivec2 cell(int i){ return ivec2(i & 2047, i >> ${Math.log2(eS)}); }
int ribbonId(){ return int(aStart + position.z + .5); }
`,aS=new U(...m7),oS={Float32Array,Int16Array,Uint8Array,Int8Array,Uint32Array},sS=`
#define COAT .74
vec3 coatAmbient(vec3 n){ return mix(vec3(.36,.335,.26), uSkyAmb*1.4, n.y*.5+.55)+fill(n); }
// Sun on his white chest, thrown back up under his chin.
vec3 chestGlow(vec3 p, vec3 n){ vec3 d = p-uChin.xyz; return uSunCol*(uChin.w*sat(.25-n.y)*exp(-dot(d,d)*120.)); }
// Light left among tall grass, less the lower down.
uniform vec2 uDeep; float inGrass(vec3 p){ return mix(.36, 1., smoothstep(-1.,.25,(p.y-uDeep.x)/uDeep.y)); }`,cS=`
attribute vec4 aNrm, aCol, aBone, aWt;
varying vec3 vN, vC, vP; varying float vAo, vWet;
${f7}${m9}${sS}
void main(){
  vec3 p = position; mat3 R = mat3(1.);
#if defined(BODY)
  gTail = aCol.a; vWet = 0.;
#elif defined(TONGUE)
  gJaw = 1.; gTongue = aCol.a; vWet = .5;
#else
  vWet = aCol.a;
#endif
  rig(p, R); skin(p, R, aBone, aWt);
  vN = R*aNrm.xyz; vAo = aNrm.w; vC = aCol.rgb*aCol.rgb*COAT; vP = p;
#if !defined(NOSE) && !defined(BODY)
  { float shut = smoothstep(.10,.21,-uPant.x)*smoothstep(.12,.3,vWet); vC *= 1.-.94*shut; vAo *= 1.-.9*shut; }   // no light gets in between closed lips
#endif
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}`,lS=`
varying vec3 vN, vC, vP; varying float vAo, vWet;
${f7}${sS}
uniform samplerCube uSky;
vec3 mirror(vec3 r, vec3 n){
  vec3 s = textureCube(uSky, r).rgb;
#ifndef NOSE
  s = mix(vec3(.03,.04,.016)*uSunCol, s, smoothstep(0.,.3,r.y)*smoothstep(-.5,.1,n.y));  // wet things that face down see grass
#endif
  return s;
}
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition-vP), H = normalize(V+uSunDir);
  float sh = sunThrough(vP, 60., .02, .003);
#ifdef NOSE
  if (vWet > .16) { vec2 q = vP.xy*1300.+vP.z*900.; N = normalize(N + (vec3(vnoise(q), vnoise(q+31.7), vnoise(q+77.1))-.5)*.5); } // pebbled leather
#endif
#ifdef TONGUE
  { vec2 q = vP.xy*2300.+vP.z*1700.; N = normalize(N + (vec3(vnoise(q), vnoise(q+31.7), vnoise(q+77.1))-.5)*.28); }
#endif
#ifndef NOSE
  sh *= mix(1., smoothstep(.34,.74,vAo), smoothstep(.2,.45,vWet));           // sun only reaches the front of his mouth
#endif
  float wrap = sat((dot(N,uSunDir)+.25)/1.25);
  vec3 amb = coatAmbient(N)+chestGlow(vP, N);
#ifndef NOSE
  amb = mix(amb, dot(coatAmbient(vec3(0.,.3,.95)), vec3(.3,.55,.15))*vec3(1.45,.86,.82), smoothstep(.2,.45,vWet)*(1.-.55*vAo));   // light in there has bounced off pink
#endif
  vec3 c = vC*(uSunCol*wrap*sh + amb*vAo);
  c += vC*vec3(.55,.16,.12)*uSunCol*sat(dot(N,uSunDir)*-.4+.35)*.25*sh*vWet; // light bleeding through skin
  float F = .035+.5*pow(1.-sat(dot(N,V)),5.);
  float glint = 1.1;
#ifndef NOSE
  glint *= smoothstep(.17,.4,vWet)*smoothstep(.35,.8,vAo);                     // dry lips don't sparkle
#endif
  c += vWet*(uSunCol*pow(sat(dot(N,H)),70.)*glint*sh + mirror(reflect(-V,N),N)*F*vAo*1.4 + uSkyAmb*pow(sat(dot(N,normalize(V+vec3(0,1,0)))),14.)*.12*vAo);
  if (uDeep.y > 0.) c *= inGrass(vP);
  gl_FragColor = vec4(c,1.);
}`,uS=`
precision highp isampler2D;

#ifdef BITS
layout(location=0) out highp uvec4 o0;
#define POSED floatBitsToUint
#else
layout(location=0) out vec4 o0;
#define POSED
#endif
layout(location=1) out vec4 o1; layout(location=2) out vec4 o2; layout(location=3) out vec4 o3;
uniform isampler2D uPts; uniform sampler2D uCol, uNrm, uSkin;
${f7}${m9}${h9}
ivec2 cell(int i){ return ivec2(i & 2047, i >> 11); }
vec4 pt(int i){ return vec4(texelFetch(uPts, cell(i), 0))/32767.; }
float packNormal(vec3 n){ n /= abs(n.x)+abs(n.y)+abs(n.z); vec2 o = n.z >= 0. ? n.xy : (1.-abs(n.yx))*vec2(n.x>=0.?1.:-1., n.y>=0.?1.:-1.); o = floor((o*.5+.5)*2047.+.5); return o.x*2048.+o.y; }
mat3 M, Q; vec3 T, root0, q; vec4 root; float L, soft; vec3 sway;
vec4 point(vec4 a, int k){
  vec3 p = a.xyz; mat3 R = mat3(1.); rig(p, R);
  vec3 still = p; float len = length(still-root0); p = M*p+T;
#ifdef LONG
  if (uStill < .5) {
  // Long hair hangs from wherever he has turned it to, and trails behind when he moves.
  float t = float(k)/3., loose = soft*t*t;
  p += sway*L*loose; p = q + normalize(p-q+1e-6)*len;
  // Keep it outside his body: never deeper in any part of him than it was groomed.
  if (k > 1) for (int i = 0; i < ${d9.uSolidA.value.length}; i++) {
    vec3 dir; float now = solid(p, uSolidA[i], uSolidB[i].xyz, dir);
    if (now > .012) continue;
    vec3 u; float was = solid(still, REST_A[i], REST_B[i], u);
    p += dir*max(0., min(was, .012*t)-now);
  }
  float floor_ = groundAt(p.xz) + .003 + .012*a.w*float(k==1);
  if (p.y < floor_) { vec3 o = p-q; p.xz += normalize(o.xz+1e-5)*(floor_-p.y)*.35; p.y = floor_; }
  }
#endif
  return vec4(p-q, a.w);
}
void main(){
  int id = int(gl_FragCoord.x) + int(gl_FragCoord.y)*2048;
  root = pt(id*4); vec4 a1 = pt(id*4+1), a2 = pt(id*4+2), a3 = pt(id*4+3); L = a2.w; soft = a3.w;
  gTail = texelFetch(uCol, cell(id), 0).a;
  vec4 bone = texelFetch(uSkin, cell(id*2), 0)*255., w = texelFetch(uSkin, cell(id*2+1), 0);
  gSkull = float(ofSkull(root.xyz)); gJaw = jawShare(inSkull(root.xyz));                // a whole hair moves with the lip it grows from
  blendBones(bone, w, M, T);
  q = root.xyz; Q = mat3(1.); rig(q, Q); root0 = q; q = M*q+T; q.y = max(q.y, groundAt(q.xz)+.002); Q = M*Q;
  ivec4 b = ivec4(bone+.5);
#ifdef LONG
  // Gravity re-hangs hair on a part of him that has tipped over. It may bend a hair but never shove it back up its own length,
  // and hair left pointing higher than it was groomed settles down again: otherwise his ruff bristles whenever he lowers his head.
  vec3 lay = normalize(a3.xyz-root.xyz+1e-6), now = Q*lay, hang = vec3(0.,-1.,0.) - Q*vec3(0.,-1.,0.);
  if (gTail < .5) { hang -= now*min(0., dot(hang,now)); hang.y -= uSettle*max(0., now.y-lay.y); }
  sway = uSway[b.x]*w.x + uSway[b.y]*w.y + uSway[b.z]*w.z + uSway[b.w]*w.w + hang*.42*smoothstep(.02,.07,L);
#endif
  o0 = POSED(vec4(q, packNormal(normalize(Q*texelFetch(uNrm, cell(id), 0).xyz))));
  o1 = point(a1, 1); o2 = point(a2, 2); o3 = point(a3, 3);
}`,dS=`
uniform highp isampler2D uPts;
#ifdef BITS
uniform highp usampler2D uPosed0;
#define POSED uintBitsToFloat
#else
uniform highp sampler2D uPosed0;
#define POSED
#endif
uniform highp sampler2D uPosed1, uPosed2, uPosed3; uniform sampler2D uCol, uNrm;
varying vec3 vC;
${f7}${iS}
${sS}
vec3 unpackNormal(float f){ vec2 o = vec2(floor(f/2048.), mod(f,2048.))/2047.*2.-1.; vec3 n = vec3(o, 1.-abs(o.x)-abs(o.y)); float t = max(-n.z,0.); n.x += n.x>=0.?-t:t; n.y += n.y>=0.?-t:t; return normalize(n); }
uniform float uWidth;
void main(){
  int id = ribbonId();
  ivec2 at = cell(id); vec4 a0=POSED(texelFetch(uPosed0,at,0)), a1=texelFetch(uPosed1,at,0), a2=texelFetch(uPosed2,at,0), a3=texelFetch(uPosed3,at,0); // the first is a place, the rest are offsets from it
  vec3 N = unpackNormal(a0.w);
#ifndef SHADOW
  // Skip hairs on the far side of the dog. Decided from the root so the whole hair agrees.
  if (dot(N, normalize(cameraPosition-a0.xyz)) < -.3-.25*a3.w) { gl_Position = vec4(2.,2.,2.,1.); vC = vec3(0.); return; }
#endif
  float width = float(texelFetch(uPts, cell(id*4), 0).w)/32767.;
  float t = position.y, m = 1.-t;
  vec3 b0=vec3(0.), b1=a1.xyz, b2=a2.xyz, b3=a3.xyz;
  vec3 p = a0.xyz + 3.*m*m*t*b1 + 3.*m*t*t*b2 + t*t*t*b3;
  vec3 T = m*m*(b1-b0) + 2.*m*t*(b2-b1) + t*t*(b3-b2) + (b3-b0)*.001;
  float rnd = a1.w, L = a2.w, soft = a3.w;
  T = normalize(T);
  // Breeze lifts the long tips.
  vec3 w = windAt(p.xz*2.2 + vec2(p.y*1.5, rnd*.35));
  p += w*(L*soft*t*t*.24);
#ifdef SHADOW
  vec3 S = normalize(cross(T, uSunDir));
  p += S*position.x*width*.01*uWidth*(1.-.8*t*t*t);
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
#else
  vec3 toCam = cameraPosition-p; float dist = length(toCam); vec3 V = toCam/dist;
  vec3 S = normalize(cross(T,V)+1e-5);
  float wd = max(width*.01*uWidth, uPixel*dist*(width < .045 ? .45 : .95))*(1.-.82*t*t*t);
  vec4 aCol = texelFetch(uCol, cell(id), 0);
  float ao = texelFetch(uNrm, cell(id), 0).w;
  vec3 base = aCol.rgb*aCol.rgb*COAT;
  float lum = dot(base, vec3(.3,.6,.1));
  // Roots sit in the shade of the coat, tips are sun-bleached.
  float depth = mix(mix(.30,.66,sat(lum*1.8)), 1., smoothstep(0.,.8,t));
  depth = mix(depth, 1., 1.-smoothstep(.004,.03,L));
  base *= mix(.9,1.14,rnd)*mix(.94,1.1,t);
  float shK = mix(52., 24., sat(lum*1.3));
  float sun = sunThin(p + N*.002 + uSunDir*.006, shK, .0007);
  float TL = dot(T,uSunDir), TV = dot(T,V), sTL = sqrt(sat(1.-TL*TL)), sTV = sqrt(sat(1.-TV*TV));
  float ndl = dot(N,uSunDir);
  float dif = mix(sat((ndl+.35)/1.35), sTL*sat(ndl*1.6+.65), .5);
  vec3 c = base*(uSunCol*dif*sun*depth*mix(.62,1.,smoothstep(.2,.85,ao)) + (coatAmbient(N)+chestGlow(a0.xyz, N))*ao*depth);
  // Two shifted highlights: a clear one off the surface, a coloured one through the hair.
  float sh = (rnd-.5)*.16;
  float cosD = TL*TV;
  float s1 = pow(sat(sTL*sTV - (TL+.1+sh)*(TV+.1+sh)), 80.), s2 = pow(sat(sTL*sTV - (TL-.12+sh)*(TV-.12+sh)), 20.);
  float vis = sat(ndl*2.+.6)*sun*depth;
  c += uSunCol*vis*(s1*.055 + s2*.2*sqrt(base));
  // Backlight glowing through the edge of the coat.
  float back = pow(sat(dot(-V,uSunDir)), 5.), edge = pow(1.-abs(dot(N,V)), 1.5);
  c += uSunCol*sqrt(base)*back*edge*sun*t*(.35+soft)*2.4;
  c += uSkyAmb*sqrt(base)*edge*.07*ao*t;
  if (uDeep.y > 0.) c *= inGrass(p);
  vC = c;
  p += S*position.x*wd;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
#endif
}`,fS=async e=>{let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);return t},pS=Math.PI*2,mS=Math.PI/180,Z={x:0,z:0},hS=[[337,24,4.4,.6],[211,108,2.9,2.1],[127,161,1.25,4],[83,63,.72,1.2],[47,131,.27,5.1],[23.3,17,.085,.4],[14.1,82,.036,2.7],[283,71,0,1.9],[167,146,0,3.3],[127,71,0,3.6],[83,15,0,1.3],[53,128,0,.7],[31,49,0,5.2],[17.3,99,0,1.8]].map(([e,t,n,r])=>({kx:Math.sin(t*mS)*pS/e,kz:Math.cos(t*mS)*pS/e,start:r,high:n})),gS=7,_S=(e,t,n,r=0)=>Math.sin(e.kx*t+e.kz*n+e.start+r);function vS(e,t){let n=_S(hS[0],e,t),r=_S(hS[1],e,t),i=n*1.3-r*.9,a=n*hS[0].high+r*hS[1].high;for(let n=2;n<gS;n++)a+=_S(hS[n],e,t,i)*hS[n].high;return a}var yS=(e,t,n=.2)=>({x:(vS(e+n,t)-vS(e-n,t))/(2*n),z:(vS(e,t+n)-vS(e,t-n))/(2*n)}),bS=1.05;function xS(e,t){let n=(n,r=0)=>_S(hS[n],e,t,r),r=n(10);return ii.smoothstep(.6*n(9,1.5*r)+.36*n(11,1.2*r)+.13*n(12)+.1*n(13),.1,.88)}var SS={value:hS.map(()=>new wi)},CS={value:new H},wS={uWave:SS,uGustPhase:CS},TS=e=>e-pS*Math.floor(e/pS);function ES(e,t,n=300,r=!1){return!r&&Math.abs(e-Z.x)<n&&Math.abs(t-Z.z)<n?!1:(Z.x=Math.round(e/200)*200,Z.z=Math.round(t/200)*200,hS.forEach((e,t)=>SS.value[t].set(e.kx,e.kz,TS(e.start+e.kx*Z.x+e.kz*Z.z),e.high)),CS.value.set(TS(Z.x*1.7+Z.z*1.1),TS(Z.x*3.1-Z.z*2.3)),!0)}ES(0,0,0,!0);var eC=`
#ifndef HILLS
#define HILLS
uniform vec4 uWave[${hS.length}];
float wave(int i, vec2 p, float bend){ return sin(dot(uWave[i].xy,p)+uWave[i].z+bend); }
float height(vec2 p){ // the same hills as height() in terrain.js
  float a=wave(0,p,0.), b=wave(1,p,0.), bend=a*1.3-b*.9, h=a*uWave[0].w+b*uWave[1].w;
  for(int i=2;i<${gS};i++) h+=wave(i,p,bend)*uWave[i].w;
  return h; }
float wild(vec2 p){ return smoothstep(-.9,1.1,wave(7,p,1.7*wave(8,p,0.))); }      // 0 lush, 1 dry and golden
float bloom(vec2 p){ float a=wave(8,p,2.1*wave(3,p,0.)); return .07+.93*smoothstep(-.35,.85,a); } // share of the daisies that grow here
float deep(vec2 p){ float b=wave(10,p,0.); return smoothstep(.10,.88,.60*wave(9,p,1.5*b)+.36*wave(11,p,1.2*b)+.13*wave(12,p,0.)+.10*wave(13,p,0.)); } // the same as deep() in terrain.js
#endif
`,tC=(e,t,n=0)=>{let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x4bf19f61);return r=Math.imul(r^r>>>13,0x41c64e6d),(((r=Math.imul(r^r>>>16,0x85ebca77))^r>>>15)>>>0)/4294967296},nC=e=>e*e*(3-2*e);function rC(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=nC(e-r),o=nC(t-i);return(tC(r,i,n)*(1-a)+tC(r+1,i,n)*a)*(1-o)+(tC(r,i+1,n)*(1-a)+tC(r+1,i+1,n)*a)*o}function iC(e,t){let n=rC(e/74,t/74,1)*.62+rC(e/31+9.3,t/31,2)*.38,r=rC(e/390,t/390,3);return ii.smoothstep(n+(r-.5)*.28,.6,.74)}var aC={uPart:{value:null},uPartAt:{value:new U}},oC=8.5,sC=.17,cC=.034,lC=14,uC=class{constructor(e){this.renderer=e,this.at={x:0,z:0},this.idle=lC,this.fresh=!0;let t=()=>new Ei(512,512,{count:2,type:E,depthBuffer:!1,wrapS:o,wrapT:o,minFilter:m,magFilter:m});this.a=t(),this.b=t(),this.u={uA:{value:null},uB:{value:null},uAt:{value:new H},uWas:{value:new H},uDt:{value:0},uBody:{value:new wi},uGo:{value:new wi},uTouch:{value:0},uLand:{value:0}},this.scene=new _o,this.cam=new p0;let n=new J(new dg(2,2),new r_({glslVersion:Cn,depthTest:!1,depthWrite:!1,uniforms:this.u,vertexShader:`out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      in vec2 vUv; layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
      uniform sampler2D uA, uB; uniform vec2 uAt, uWas; uniform float uDt, uTouch, uLand; uniform vec4 uBody, uGo; // hips and chest; heading and speed along it
      const float SIZE=25., PX=1./512.;
      void main(){
        vec2 p=uAt+(fract(vUv-uAt/SIZE+.5)-.5)*SIZE, gone=abs(p-uWas);            // the spot this texel stands for just now
        vec4 a=texture(uA,vUv); vec2 lie=texture(uB,vUv).xy;
        if(max(gone.x,gone.y)>SIZE*.5){ a=vec4(0.); lie=vec2(0.); }                // it has just come into reach
        vec2 d=a.xy, v=a.zw, by=(texture(uA,vUv+vec2(PX,0.)).xy+texture(uA,vUv-vec2(PX,0.)).xy+texture(uA,vUv+vec2(0.,PX)).xy+texture(uA,vUv-vec2(0.,PX)).xy)*.25;
        v+=(by-d)*70.*uDt;                                                           // neighbours lean on one another
        // No two tufts swing quite in time.
        vec2 n=fract(floor(vUv*256.)*vec2(.754877,.569840)); float w=${oC.toFixed(2)}*(.82+.36*fract(n.x+n.y)), z=${sC}, wd=w*sqrt(1.-z*z), e=exp(-z*w*uDt), c=cos(wd*uDt), s=sin(wd*uDt);
        vec2 x=d-lie; d=lie+e*(x*c+(v+z*w*x)/wd*s); v=e*(v*c-(v*z*w+w*w*x)/wd*s);
        lie*=exp(-uDt/6.5);
        // His body: a line from hips to chest with grass pressed out all round it.
        vec2 ab=uBody.zw-uBody.xy, r=p-(uBody.xy+ab*clamp(dot(p-uBody.xy,ab)/dot(ab,ab),0.,1.)); float l=length(r), fast=min(1.,abs(uGo.z)*.6);
        vec2 off=r/max(l,.001);
        float hit=(1.-.52*smoothstep(.05,.21,l)-.48*smoothstep(.17,.42,l))*uTouch;     // flat under his feet; at his sides they only lean, as he is pushing on long stems part way up
        if(hit>.001){
          vec2 way=normalize(off*smoothstep(0.,.13,l)+uGo.xy*(sign(uGo.z+.001)*fast*(1.1-smoothstep(.02,.3,l))+.15)), want=way*hit;
          if(dot(d,way)<hit){ vec2 to=mix(d,want,1.-exp(-uDt*mix(16.,50.,fast))); v=(to-d)/max(uDt,.004)*.25; d=to; }
          lie=mix(lie,want*.62,1.-exp(-uDt*4.5*hit)); }
        // Air dragged along with him stirs the grass on either side, and landing throws it outward.
        v+=(off*.55+uGo.xy*sign(uGo.z)*.5)*abs(uGo.z)*uDt*2.6*smoothstep(1.3,.42,l)*(1.-hit)*uTouch+off*uLand*smoothstep(1.5,.2,l);
        v*=min(1.,14./max(length(v),.001)); d/=max(1.,length(d));
        oA=vec4(d,v); oB=vec4(lie,0.,1.); }`}));n.frustumCulled=!1,this.scene.add(n)}step(e,t,n){if(!e)return;this.idle=n>.01?0:this.idle+e;let r=this.idle<lC;if(aC.uPartAt.value.z=+!!r,!r){this.fresh=!0;return}let{u:i,renderer:a}=this,o=Math.sin(t.heading),s=Math.cos(t.heading),c=t.x-Z.x,l=t.z-Z.z,u=t.Y-t.ground(t.x,t.z);i.uBody.value.set(c-o*.4,l-s*.4,c+o*.3,l+s*.3),i.uGo.value.set(o,s,t.v,0),i.uTouch.value=1-.75*ii.smoothstep(u,.15,bS-.25),i.uLand.value=t.events.some(e=>e.type===`land`)?5:0;let d=Math.ceil(e/cC-1e-6);i.uDt.value=e/d;for(let e=0;e<d;e++)this.fresh?i.uWas.value.set(c+999,l+999):i.uWas.value.set(this.at.x-Z.x,this.at.z-Z.z),this.fresh=!1,this.at={x:t.x,z:t.z},i.uAt.value.set(c,l),[i.uA.value,i.uB.value]=this.a.textures,a.setRenderTarget(this.b),a.render(this.scene,this.cam),a.setRenderTarget(null),[this.a,this.b]=[this.b,this.a],i.uLand.value=0;aC.uPart.value=this.a.texture,this.show()}show(){aC.uPartAt.value.x=this.at.x-Z.x,aC.uPartAt.value.y=this.at.z-Z.z}off(){aC.uPartAt.value.z=0,this.idle=lC,this.fresh=!0}},{sin:dC,cos:fC,hypot:pC,abs:mC,max:hC,min:gC,sqrt:_C,exp:vC,sign:yC,PI:bC}=Math,xC=(e,t,n)=>gC(n,hC(t,e)),SC=(e,t,n)=>{let r=xC((n-e)/(t-e),0,1);return r*r*(3-2*r)},CC={half:3.5,hole:1.3,outer:1.6,up:.8},wC=_C(CC.hole**2-CC.up**2),TC=_C(CC.outer**2-CC.up**2),EC={along:CC.half+.75,aside:1.85};function ew(e,t,n){let r=dC(n),i=fC(n),a=yS(e,t,CC.half),o=a.x*r+a.z*i,s=l7,c=s.x*r+s.z*i;return{x:e,z:t,heading:n,s:r,c:i,y:vS(e,t),tilt:o,sun:{along:c,across:s.x*i-s.z*r,up:s.y-o*c}}}var tw=(e,t,n)=>{let r=t-e.x,i=n-e.z;return{along:r*e.s+i*e.c,across:r*e.c-i*e.s}},nw=(e,t,n=0)=>({x:e.x+e.s*t+e.c*n,z:e.z+e.c*t-e.s*n}),rw={x:9,z:12,heading:3.25},iw=300,aw=ew(9.1,-14,3.27),ow=new Map,sw=e=>Math.floor(e/iw);function cw(e,t,n){for(let n of[0,4,9])for(let r=0;r<(n?8:1);r++){let i=e+dC(r*bC/4)*n,a=t+fC(r*bC/4)*n;if(xS(i,a)>.01||iC(i,a)>.02)return!1}let r=yS(e,t,3);return mC(r.x*fC(n)-r.z*dC(n))<.05&&mC(r.x*dC(n)+r.z*fC(n))<.12}function lw(e,t){let n=`${e},${t}`;if(ow.has(n))return ow.get(n);let r=e===sw(aw.x)&&t===sw(aw.z)?aw:null;for(let n=0;n<90&&!r;n++){let i=(e+.14+.72*tC(e,t,40+n*3))*iw,a=(t+.14+.72*tC(e,t,41+n*3))*iw,o=tC(e,t,42+n*3)*bC*2;pC(i-aw.x,a-aw.z)>170&&cw(i,a,o)&&(r=ew(i,a,o))}return ow.size>900&&ow.clear(),ow.set(n,r),r}function uw(e,t,n=1){let r=[],i=sw(e),a=sw(t);for(let n=i-1;n<=i+1;n++)for(let i=a-1;i<=a+1;i++){let a=lw(n,i);a&&r.push({h:a,d:pC(a.x-e,a.z-t)})}return r.sort((e,t)=>e.d-t.d).slice(0,n)}function dw(e,t,n,r){let{along:i,across:a}=tw(e,t,n);if(mC(i)>CC.half+3||mC(a)>4)return null;let o=(wC+TC)/2,s=(TC-wC)/2,c=(t,n,r)=>({gap:t,x:n*e.s+r*e.c,z:n*e.c-r*e.s}),l=yC(i)||1,u=i-l*EC.along,d=a-fw(l),f=pC(u,d);if(f<r+.05)return c(r+.05-f,u/(f||1),d/(f||1));let p=i-xC(i,-CC.half,CC.half),m=a-(a<0?-o:o),h=pC(p,m)||1e-6,g=s+r-h;return g>0?c(g,p/h,m/h):null}var fw=e=>e*EC.aside;function pw(e,t,n,r){let{along:i,across:a}=tw(e,t,n),o=mC(i)-CC.half-.2,s=mC(a)-TC;if(o>r||s>r)return null;let c=yC(i)||1,l=yC(a)||1,u;if(o>0&&s>0){let e=pC(o,s);if((u=r-e)<=0)return null;c*=o/e,l*=s/e}else o>s?(u=r-o,l=0):(u=r-s,c=0);return{gap:u,x:c*e.s+l*e.c,z:c*e.c-l*e.s}}function mw(e,t,n,r=.4){let{along:i,across:a}=tw(e,t,n);if(mC(i)>18||mC(a)>12)return{sun:1,sky:1};let{sun:o}=e,s=r-CC.up,c=o.across**2+o.up**2,l=(a*o.across+s*o.up)/c,u=pC(a-o.across*l,s-o.up*l),d=_C(hC(0,2.1025-u*u)/c),f=e=>e>.02?SC(CC.half+.15,CC.half-.15,mC(i+o.along*e)):0,p=SC(1.45,1.25,pC(a,s));return{sun:1-SC(1.45,1.3,u)*hC(f(-l-d),f(d-l)),sky:1-p*(.95-.95*vC(-hC(0,CC.half-mC(i)+.1)*.75))}}var hw=e=>e.toFixed(3),gw=`
uniform vec4 uLog, uLogSun; // the nearest hollow log: x, z, sine and cosine of the way it points; then where the sun is as seen from inside it, and 1 if there is one
vec2 inLog(vec2 p){ p-=uLog.xy; return vec2(p.x*uLog.z+p.y*uLog.w, p.x*uLog.w-p.y*uLog.z); }   // along it and across
// Sun and sky left at q (along, across, up): the ray to the sun may meet the wall going in, or coming out.
vec2 logLight(vec3 q, vec3 s){
  if(abs(q.x)>18.||abs(q.y)>12.) return vec2(1.);
  vec2 o=vec2(q.y,q.z-${hw(CC.up)}); float A=dot(s.yz,s.yz), B=dot(o,s.yz)/A, near=length(o-s.yz*B), root=sqrt(max(0.,2.1025-near*near)/A);
  vec2 t=vec2(-B-root,root-B), hit=step(.02,t)*smoothstep(vec2(${hw(CC.half+.15)}),vec2(${hw(CC.half-.15)}),abs(q.x+s.x*t));
  float inside=smoothstep(1.45,1.25,length(o)), deepIn=${hw(CC.half)}-abs(q.x), base=smoothstep(1.2,.0,abs(q.y)-${hw(TC)})*smoothstep(-.6,.3,deepIn)*smoothstep(1.,.0,q.z);
  return vec2(1.-smoothstep(1.45,1.30,near)*max(hit.x,hit.y), (1.-inside*.95*(1.-exp(-max(0.,deepIn+.1)*.75)))*(1.-.45*base)); }
// Bare earth, 0 to 1: the floor inside, and the path trodden up to each end.
float worn(vec2 p){
  if(uLogSun.w<.5) return 0.; vec2 q=inLog(p); float a=abs(q.x)-${hw(CC.half)}; if(a>7.||abs(q.y)>2.4) return 0.;
  float n=vnoise(q*3.7+40.)*.6+vnoise(q*11.+7.)*.4; return a<0.?smoothstep(1.52,1.30,abs(q.y)):smoothstep(.12,-.30,abs(q.y+sin(a*.9)*.22*a*.2)-mix(1.15,.42,sat(a/4.5))+(n-.5)*.75)*smoothstep(6.5,2.,a+n*2.); }
`,_w=7,vw=()=>(_w=_w*16807%0x7fffffff)/0x7fffffff,yw=ii.smoothstep;function bw(e,t){let n=Math.hypot(e,t),r=Math.atan2(t,e),i=Math.sin(e*.045+1.3)*Math.cos(t*.038-.4)*1.1+Math.sin(e*.021-t*.017)*1.3;return yw(n,6,70)*i+yw(n,30,130)*(2.6+2.8*Math.sin(r*2+.7)+1.4*Math.sin(r*3-1))+yw(n,92,210)*15}var xw=`varying vec2 vUv; ${f7}
void main(){ vec2 p=(vUv-.5)*180.;
  // patches of lime, deep green and straw
  float a=fbm2(p*.16), b=fbm2(p*.7+9.), s=smoothstep(.62,.82,fbm2(p*.33+31.));
  vec3 c=mix(vec3(.085,.2,.018), vec3(.235,.385,.036), smoothstep(.25,.75,a*.6+b*.4));
  gl_FragColor=vec4(sqrt(mix(c, vec3(.33,.31,.09), s*.35)), fbm2(p*1.3+5.)); }`,Sw={uHue:{value:null}},Cw=e=>p7({...e,uniforms:{...Sw,...e.uniforms??{}}}),ww=`
#ifndef ENDLESS
float height(vec2 p){ // the same hills as height() above
  float r=length(p), a=atan(p.y,p.x);
  float roll=sin(p.x*.045+1.3)*cos(p.y*.038-.4)*1.1+sin(p.x*.021-p.y*.017)*1.3;
  return smoothstep(6.,70.,r)*roll+smoothstep(30.,130.,r)*(2.6+2.8*sin(a*2.+.7)+1.4*sin(a*3.-1.))+smoothstep(92.,210.,r)*15.; }
#endif
uniform sampler2D uTread; uniform vec3 uTreadAt; uniform vec4 uToy;
vec3 trodden(vec2 p){ // which way the grass is pushed, and how flat
  if(uTreadAt.z<=0.) return vec3(0.,0.,1.-mix(.5,1.,smoothstep(.2,1.05,length(besideDog(p)/vec2(.8,1.15)))));
  vec2 u=(p-uTreadAt.xy)/uTreadAt.z+.5; if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))) return vec3(0.);
  vec3 t=textureLod(uTread,u,0.).rgb; return vec3(t.xy/max(1.,length(t.xy)),min(t.z,.92)); }
`,Tw=`
uniform sampler2D uHue;
#ifdef ENDLESS
${eC}
uniform sampler2D uShade, uCast; uniform vec3 uShadeAt, uCastAt; uniform vec4 uRing;
// The colour map tiles, so a slow drift between lush and sun-dried hides the repeat. uRing is the chalk line round the sheepfold: x, z, radius (0 for none), and how brightly it shines.
vec4 fieldMap(vec2 p){ vec4 c=texture2D(uHue, p/200.); c=vec4(c.rgb*c.rgb*mix(vec3(.80,.98,.92), vec3(1.42,1.13,.85), wild(p)), c.a);
  if(uRing.z>0.){ float r=distance(p,uRing.xy)-uRing.z; c.rgb=mix(c.rgb, vec3(.80,.78,.70)*(1.+uRing.w*vec3(1.5,1.1,.3)), smoothstep(.15,.08,abs(r))*.85); c.rgb*=1.+uRing.w*vec3(1.1,.85,.2)*smoothstep(.1,-.1,r); }
  return c; }
${gw}
// Sun and sky left after the flock and the fold (sheep.js), and the hollow log; 1 where nothing stands in the way.
vec2 openTo(vec2 p){ vec2 o=uLogSun.w>.5?logLight(vec3(inLog(p),0.),uLogSun.xyz):vec2(1.); if(uCastAt.z<=0.) return o; vec2 u=(p-uCastAt.xy)*uCastAt.z+.5, e=abs(u-.5); float k=smoothstep(.5,.46,max(e.x,e.y)); return k<=0.?o:o*(1.-texture2D(uCast,u).rg*k); }
float treeShade(vec2 p){ vec2 u=(p-uShadeAt.xy)*uShadeAt.z+.5, e=abs(u-.5); return 1.-texture2D(uShade,u).r*smoothstep(.5,.45,max(e.x,e.y)); } // sun left after the trees
#else
vec4 fieldMap(vec2 p){ vec4 c=texture2D(uHue, p/180.+.5); return vec4(c.rgb*c.rgb, c.a); }
#endif
float dogShade(vec2 p){ // sky blocked by the dog standing overhead
  float r=length((besideDog(p)-vec2(0.,-.08))/vec2(.34,.62)); return mix(1.-.58*uDogShade,1.,smoothstep(.25,1.35,r)); }
vec3 haze(vec3 c, vec3 wp){
  vec3 d=wp-cameraPosition; float l=length(d); float s=pow(max(dot(d/l,uSunDir),0.),4.);
  c=mix(c, mix(mix(vec3(.46,.62,.80),vec3(.60,.58,.60),uWarm), mix(vec3(1.0,.84,.58),vec3(1.25,.78,.42),uWarm), s*.8),
#ifdef ENDLESS
    1.-exp(-l*mix(.0024,.0044,s)));   // thicker, to hide where the ground stops
#else
    1.-exp(-l*mix(.0013,.0036,s)));
#endif
  return mist(c,d/l,l); }
`,Ew=`varying vec3 vP, vN;
#ifdef ENDLESS
uniform vec2 uCentre;
${eC}
void main(){ vec2 p=position.xz+uCentre; float e=.4, h=height(p); vP=vec3(p.x,h-.004+deep(p)*${(bS*.7).toFixed(2)}*smoothstep(60.,100.,length(position.xz)),p.y);  // past the last blades, the ground itself stands in for tall grass
 
  vN=normalize(vec3(h-height(p+vec2(e,0.)), e, h-height(p+vec2(0.,e)))); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }
#else
void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }
#endif`,eT=`varying vec3 vP, vN; ${f7}${Tw}
      void main(){
        vec3 N=normalize(vN); float d=length(vP-cameraPosition), far=smoothstep(8.,45.,d);
        vec4 m=fieldMap(vP.xz); vec3 g=m.rgb;
#ifdef ENDLESS
        vec2 q=mod(vP.xz,8.);
        float tuft=d<30.?lattice(q*9.,vec2(72.))*.4+m.a*.6:m.a;
        float fine=d<9.?lattice(q*vec2(150.,95.),vec2(1200.,760.))*lattice(q.yx*vec2(130.,170.),vec2(1040.,1360.)):.25;
#else
        float tuft=d<30.?vnoise(vP.xz*9.)*.4+m.a*.6:m.a;
        float fine=d<9.?vnoise(vP.xz*vec2(150.,95.))*vnoise(vP.zx*vec2(130.,170.)+7.):.25; // matted stems and soil
#endif
        vec3 near=mix(vec3(.022,.026,.009), g*.55, smoothstep(.05,.6,fine+tuft*.18));
        vec3 c=mix(near, g*vec3(.95,1.1,.7)*(.78+.5*tuft), far);
        float sh=sunThrough(vP,40.,.0,.004), ds=dogShade(vP.xz);
#ifdef ENDLESS
        vec2 past=openTo(vP.xz); sh*=treeShade(vP.xz)*past.x; ds*=past.y;
#endif
#ifdef ENDLESS
        float T=deep(vP.xz); c*=mix(1.,.42,T*(1.-far)); c=mix(c,c*vec3(1.12,1.02,1.05)+vec3(.030,.026,.010),T*far);   // dark between tall stems; from afar, their pale tops
        float earth=worn(vP.xz); if(earth>0.) c=mix(c, mix(vec3(.060,.040,.022),vec3(.185,.130,.075),smoothstep(.1,.85,tuft*.6+fine*.7)), earth*.94);
#endif
        float back=pow(sat(dot(normalize(vP-cameraPosition),uSunDir)),3.);
        c=c*(uSunCol*mix(sat(N.y*.55), .62+.5*back, far)*sh + ambient(N)*mix(.5,.9,far)*ds);
        gl_FragColor=vec4(haze(c,vP),1.); }`,tT=[{r0:0,r1:3.2,n:52e3,seg:3,w:.0062,h:.125,sectors:1},{r0:3.2,r1:7,n:92e3,seg:2,w:.0092,h:.155,sectors:14},{r0:7,r1:15,n:1e5,seg:1,w:.018,h:.17,sectors:14},{r0:15,r1:34,n:11e4,seg:1,w:.041,h:.22,sectors:14},{r0:34,r1:80,n:8e4,seg:1,w:.12,h:.32,sectors:14}],nT=`
uniform sampler2D uB, uR; varying vec3 vC;
#ifdef SEEDS
varying vec4 vS; // across, along the head in spikelets, whether it is head or stalk, how much detail can be seen
#define L_EAR 9.
#endif
uniform float uW, uH; uniform vec2 uGrassAt;
#ifdef ENDLESS
uniform vec2 uCentre, uBand, uSee; uniform float uShare, uStout;

uniform sampler2D uPart; uniform vec3 uPartAt;
vec2 parted(vec2 p){ // which way tall grass leans here, 1 being flat on the ground
  if(uPartAt.z<=0.) return vec2(0.); vec2 e=abs(p-uPartAt.xy); float k=smoothstep(12.2,9.5,max(e.x,e.y));
  return k<=0.?vec2(0.):textureLod(uPart,p/25.,0.).xy*k; }

#define LONG ${(bS*1.09).toFixed(3)}
#define BELOW 3.2
#else
#define BELOW .75
#define W uW
#define rise h
#endif
${f7}${Tw}${ww}${iS}
void main(){
  int id=ribbonId(); vec4 aB=texelFetch(uB,cell(id),0), aR=texelFetch(uR,cell(id),0);
#ifdef ENDLESS
  // Each patch of blades is planted at its own spot in the world. One layer hands over to the next, blade by blade, as he comes closer.
  vec2 xz=aB.xy+modelMatrix[3].xz; float R=distance(xz,uCentre), late=mix(.78,.95,fract(aR.y*7.3+aR.z*13.7));
  float grow=smoothstep(uBand.y*(late+.05),uBand.y*late,R)*(uBand.x>0.?smoothstep(uBand.x*late,uBand.x*(late+.05),R):1.);
  if(grow<=0.) { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  aB.z=height(xz);
#else
  vec2 xz=aB.xy+uGrassAt; float R=length(aB.xy);
  if(uGrassAt!=vec2(0.)) aB.z=height(xz);
#endif
  vec4 q=projectionMatrix*viewMatrix*vec4(xz.x,aB.z,xz.y,1.);     // skip blades that are out of frame
  if (q.w < -.3 || abs(q.x) > q.w+.45 || q.y > q.w+.3 || q.y < -q.w-BELOW) { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
  float t=position.y;
  vec4 map=fieldMap(xz); float tuft=map.a;
  float h=uH*(.5+.75*aR.x)*(.6+.8*tuft);
#ifdef ENDLESS
  h*=grow;
  { float bare=worn(xz); h*=1.-bare*(.72+.28*step(.35,bare+aR.w*.5)); if(h<.004){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; } }
  // Where the grass is deep, first a few blades grow long, then most; the rest fill in underneath.
  float K=deep(xz), up=0., W=uW; vec2 give=vec2(0.);
  if(K>0.){ float luck=fract(aR.x*5.3+aR.w*9.1), most=step(fract(aR.z*7.7+aR.y*3.9),uShare); up=smoothstep(luck*.62,luck*.62+.38,K*(.42+1.16*tuft));
#ifdef SEEDS
    h=LONG*(1.04+.26*aR.x)*mix(.40,1.,K)*up*grow; if(up<.02){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#else
    // Undergrowth stays low, and thins out where the stems above would hide it.
    float under=.24*step(.62*smoothstep(.55,1.,up),fract(aR.y*11.3+aR.x*3.1));
    h=mix(h,LONG*(.62+.5*aR.x)*(.78+.4*tuft)*mix(.34,1.,K)*mix(under,1.,most)*grow,up); W*=1.+uStout*up*most; if(h<.004){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#endif
    if(R<18.) give=parted(xz)*up;
    // Between the lens and him, stems lean aside just far enough to leave his back in view.
    vec2 to=cameraPosition.xz-uDog.xy, d=xz-uDog.xy; float len=length(to); to/=max(len,.001); float along=dot(d,to), off=d.x*to.y-d.y*to.x;
    float open=smoothstep(-.45,-.05,along)*step(along,len)*smoothstep(.85,.35,abs(off))*up, room=max(.12, mix(uSee.x-.04,cameraPosition.y,sat(along/len))-aB.z);
    if(open>0.&&h>room){ float need=sqrt(h*h/(room*room)-1.); need=min(.955,1.02*need/(1.+need))*open; vec2 aside=vec2(to.y,-to.x)*off/.22+to; aside/=length(aside);
      give+=aside*max(0.,need-dot(give,aside)); } }
#ifdef SEEDS
  else { gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
#endif
#endif
  vec3 tr=R<16.?trodden(xz):vec3(0.);
#ifdef ENDLESS
  tr*=1.-.8*up;
#endif
  float tall=h; h*=1.-tr.z;              // trodden down where he is, and where he has been
  float a=aR.y*6.2832; vec2 face=vec2(cos(a),sin(a)), lean=vec2(-face.y,face.x);
  vec3 wind=windAt(xz);
  vec2 bend=lean*(.25+.75*aR.z)*h*.7 + wind.xz*h*.75 + tr.xy*tall*.9;
  vec3 root=vec3(xz.x, aB.z-.005, xz.y);
#ifdef ENDLESS
  // A long blade keeps its length: the further it leans, the lower it lies.
#ifdef SEEDS
  t=t<.43?t/.43*.76:.76+(t-.43)/.57*.24; float ear=sat((t-.76)/.24);
#endif
  float gave=min(length(give),.955); vec2 lay=bend/(h+1e-5)*mix(1.,.8,up)*(1.-.6*gave)+give/max(length(give),1e-4)*gave/(1.02-gave);
  if(gave>.05){ vec2 w=vec2(-give.y,give.x)/length(give); face=normalize(mix(face, dot(w,face)<0.?-w:w, smoothstep(.05,.5,gave))); }   // pushed over, it turns its flat side to the push
  float slack=inversesqrt(1.+dot(lay,lay)), rise=h*mix(1.,slack,up); vec2 b0=bend; bend=mix(bend,lay*h*slack,up);
  vec3 p=root+vec3(bend.x*t*t, mix(h*t*(1.-.28*t*dot(b0,b0)/(h*h+1e-5)*.5), h*t*mix(1.,slack,mix(t,1.,gave)), up), bend.y*t*t);
#else
  vec3 p=root+vec3(bend.x*t*t, h*t*(1.-.28*t*dot(bend,bend)/(h*h+1e-5)*.5), bend.y*t*t);
#endif
  vec3 toCam=cameraPosition-p; float dist=length(toCam); vec3 V=toCam/dist;
  float wd=max(W*(.6+.8*aR.w), uPixel*dist*.9)*(1.-t*t*.9);
#ifdef SEEDS
  vec3 wide=normalize(cross(vec3(bend.x*2.*t,rise,bend.y*2.*t),V)+vec3(1e-5)); face=normalize(vec2(-V.z,V.x)); wd=max(W*(.16+step(.001,ear)*(.75+.5*aR.w)*pow(sin(3.14159*mix(.12,1.,pow(ear,.75))),.6)), uPixel*dist*mix(.45,.9,step(.001,ear))*step(t,.999));
  vS=vec4(position.x*2.,ear*L_EAR,step(.001,ear),smoothstep(.0035,.0012,uPixel*dist));
#endif
#ifdef SEEDS
  p+=wide*position.x*wd;
#else
  p.xz+=face*position.x*wd;
#endif
  // Keep the lens clear when the camera brushes the grass tops.
  p.y=mix(root.y-.02,p.y,smoothstep(.28,.6,length(cameraPosition.xz-xz)));
  vec3 T=normalize(vec3(bend.x*2.*t,rise,bend.y*2.*t)), S=vec3(face.x,0.,face.y);
  vec3 N=normalize(cross(S,T)); if(dot(N,V)<0.) N=-N;
  N=normalize(mix(N+S*position.x*.9, vec3(0,1,0), .5));
  vec3 g=map.rgb*mix(.72,1.35,aR.x);
  g=mix(g, vec3(.42,.37,.15), step(.955,aR.w)*.75);                  // a few dry blades
  g=mix(g*.55, g*1.25, t);
#ifdef ENDLESS
  if(up>0.){ float far=smoothstep(10.,45.,R); g*=mix(vec3(1.), mix(vec3(.60,.80,.95),vec3(1.12,.98,.95),fract(aR.y*5.1+aR.x*2.3)), up*.9);   // no two alike: blue-green to straw
    g=mix(g, vec3(.36,.31,.15), K*up*smoothstep(.45,1.,t)*(.10+.5*step(.80,aR.w)+.18*far));
    g=mix(g, map.rgb*vec3(1.18,1.08,1.05)+vec3(.032,.029,.010), up*far*.8); }                            // far off, the colour the ground takes on there
#ifdef SEEDS
  g=mix(map.rgb*vec3(1.2,1.,.9)*mix(.6,1.15,t), mix(vec3(.47,.38,.21),vec3(.34,.25,.19),aR.y), max(ear>0.?1.:0.,.35*t));
#endif
#endif
  float occ=mix(.16,1.,smoothstep(0.,.85,t));
#ifdef ENDLESS
  occ=mix(occ, mix(mix(.10,.85,smoothstep(14.,42.,R)),1.,smoothstep(.08,.92,h*t/LONG)), K);                 // light fails lower down among long stems
#endif
  occ=mix(occ,1.,smoothstep(12.,40.,R)*.6);
  float sh=distance(xz,uDog.xy)<5.?sunThin(p,34.,.0012):1., ds=dogShade(xz);
#ifdef ENDLESS
  vec2 past=openTo(xz); sh*=treeShade(xz)*past.x; ds*=past.y;
#endif
  float back=sat(dot(-V,uSunDir));
  if(R<16.){ vec3 b=p-uToy.xyz; ds*=1.-.6*smoothstep(.11,.03,length(b))*step(uToy.y,.2); }
  vec3 c=g*(uSunCol*sat(dot(N,uSunDir)*.75+.25)*occ*sh + ambient(N)*occ*ds);
  c+=g*vec3(1.25,1.3,.35)*uSunCol*pow(back,2.5)*.75*occ*sh*t;        // light through the blades
  vec3 H=normalize(V+uSunDir); c+=uSunCol*pow(sat(dot(N,H)),26.)*.045*occ*sh*t;
  vC=haze(c,p);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,rT=`varying vec3 vC; varying vec4 vS;
void main(){ float x=vS.x, side=step(0.,x), y=vS.y+side*.5-abs(x)*.9, f=fract(y), lit=1.;
  if(vS.z>.5){ float edge=mix(1.,.24+.76*smoothstep(0.,.55,f)*smoothstep(1.02,.8,f),vS.w); if(abs(x)>edge) discard; lit=mix(1.,.62+.5*f,vS.w); }
  gl_FragColor=vec4(vC*lit,1.); }`,iT=`varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }`,aT=`
    attribute vec4 aB; attribute float aK, aY; varying vec3 vC; ${f7}${Tw}${ww}
#ifdef ENDLESS
    uniform vec2 uCentre, uBand;
#endif
    void main(){ vec2 xz=aB.xy; float base=aY, grow=1.; 
#ifdef ENDLESS
      xz+=modelMatrix[3].xz; grow=smoothstep(uBand.y,uBand.y*.8,distance(xz,uCentre))*smoothstep(-.05,.05,bloom(xz)*(1.-.9*deep(xz))-aY)*step(worn(xz),.15);
      if(grow<=0.){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
      base=height(xz);
#endif
      float yel=step(.72,aB.w), s=mix(.0105,.0135,aB.z), h=mix(.085,.17,fract(aB.z*7.3)); s*=grow;
#ifdef ENDLESS
      h=h*1.25+.085; s*=1.75;               // seen from further off and above, so they stand clear of the grass
#endif
     
      vec3 tr=trodden(xz); h*=1.-tr.z*.8*step(.001,uTreadAt.z); vec3 w=windAt(xz)+vec3(tr.x,0.,tr.y)*1.6; vec3 top=vec3(xz.x,base+h,xz.y)+vec3(w.x,0.,w.z)*h*.5;
      float a=aB.z*40.; mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
      vec3 p; vec3 l=position; 
      if(aK>2.5){ vec3 sd=normalize(cross(cameraPosition-top,vec3(0,1,0))); p=mix(vec3(xz.x,base,xz.y),top,step(aK,3.5))+sd*l.x*.03; }
      else { l.xz=r*l.xz; vec3 tilt=normalize(vec3(sin(a*3.)*.35+uSunDir.x*.3,1.,cos(a*3.)*.35+uSunDir.z*.3)); vec3 u=normalize(cross(tilt,vec3(0,0,1))), v=cross(u,tilt); p=top+(u*l.x+tilt*l.y+v*l.z)*s*mix(1.,.8,yel); }
      vec3 alb=aK>2.5?vec3(.12,.2,.03):(aK>1.5||yel>.5)?vec3(.85,.52,.03):vec3(.82,.8,.76);
      vec3 V=normalize(cameraPosition-p); float sh=sunThrough(p,34.,0.,.003);
#ifdef ENDLESS
      sh*=treeShade(xz)*openTo(xz).x;
#endif
#ifdef ENDLESS
      p.y=mix(base-.05,p.y,smoothstep(.3,.6,length(cameraPosition.xz-xz)));
#else
      p.y=mix(-.05,p.y,smoothstep(.3,.6,length(cameraPosition.xz-xz)));
#endif
      vC=haze(alb*(uSunCol*(.42+.3*pow(sat(dot(-V,uSunDir)),2.))*sh+uSkyAmb*.8*dogShade(xz)),p);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;function oT(){let e=[],t=[],n=[],r=(n,r,i,a)=>(e.push(n,r,i),t.push(a),e.length/3-1);for(let e=0;e<11;e++){let t=e/11*Math.PI*2,i=Math.cos,a=Math.sin,o=r(i(t)*.3,.06,a(t)*.3,1),s=r(i(t-.2)*.75,.13,a(t-.2)*.75,1),c=r(i(t+.2)*.75,.13,a(t+.2)*.75,1),l=r(i(t)*1.02,.08,a(t)*1.02,1);n.push(o,s,c,s,l,c)}let i=r(0,.24,0,2),a=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.push(r(Math.cos(t)*.34,.08,Math.sin(t)*.34,2))}for(let e=0;e<8;e++)n.push(i,a[e],a[(e+1)%8]);let o=r(-.05,0,0,3),s=r(.05,0,0,3),c=r(-.05,-1,0,4),l=r(.05,-1,0,4);n.push(o,s,c,s,l,c);let u=new av;return u.setAttribute(`position`,new K(e,3)),u.setAttribute(`aK`,new K(t,1)),u.setIndex(n),u}function sT(e={}){let t=new Float32Array(780);for(let e=0;e<780;e++)t[e]=vw();let n=new q;n.setAttribute(`position`,new ws(t,3));let r=new sp(n,p7({defines:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float vA; ${f7}
      void main(){ vec3 q=position; vec3 p=vec3(q.x*9.-4.5+sin(uTime*.3+q.y*30.)*.3, .1+q.y*1.9+sin(uTime*.5+q.x*40.)*.08, q.z*9.-4.5+cos(uTime*.23+q.x*20.)*.3);
#ifdef ENDLESS
        p.xz=mod(p.xz+uTime*vec2(.13,.09)-cameraPosition.xz+4.5,9.)-4.5+cameraPosition.xz; p.y+=cameraPosition.y-1.1;
#else
        p.xz=mod(p.xz+uTime*vec2(.13,.09)+4.5,9.)-4.5;
#endif
        vec3 d=p-cameraPosition; float l=length(d); float b=pow(sat(dot(d/l,uSunDir)),6.);
        vA=(.05+b*.9)*smoothstep(.5,1.1,l)*(.6+.4*sin(uTime*2.+q.z*50.));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(.0032/(uPixel*l),1.5,9.); }`,fragmentShader:`varying float vA; ${f7} void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(uSunCol*vA*smoothstep(1.,.1,r)*.4,1.); }`}));return r.frustumCulled=!1,r.renderOrder=11,r}var cT=`
varying vec3 vD;
${f7}
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm3(vec3 p, int o){ float a=.5,s=0.; for(int i=0;i<6;i++){ if(i>=o) break; s+=a*n3(p); p=p*2.07+vec3(3.1,7.7,1.3); a*=.5; } return s; }
const float LO=1.5, HI=2.75;
float dens(vec3 p, int o){
  float h=(p.y-LO)/(HI-LO); if(h<0.||h>1.) return 0.;
  float cover=smoothstep(.44,.66,fbm3(vec3(p.xz*.23+vec2(4.3,1.2),2.),3));
  float shape=smoothstep(0.,.12,h)*smoothstep(1.,.25,h);
  return sat((fbm3(p*1.15,o)*1.12-.80+cover*.52*shape)*3.4)*shape;
}
vec3 atmosphere(vec3 d){
  float y=max(d.y,0.), s=max(dot(d,uSunDir),0.);
  vec3 c=mix(vec3(.42,.67,1.02), vec3(.045,.185,.66), 1.-exp(-y*3.2));
  c=mix(c, vec3(.95,.83,.66), exp(-y*7.)*(.25+.45*pow(s,3.)));
  c+=vec3(1.,.72,.42)*(pow(s,6.)*.16+pow(s,48.)*.42);
  // Just after sunrise: a paler dome, peach along the horizon, gold around the sun.
  vec3 w=mix(vec3(.36,.52,.78), vec3(.12,.24,.52), 1.-exp(-y*2.2));
  w=mix(w, vec3(1.05,.70,.46), exp(-y*5.5)*(.42+.5*pow(s,2.)));
  w+=vec3(1.,.58,.26)*(pow(s,5.)*.34+pow(s,40.)*.7);
  c=mix(c,w,uWarm);
  return c;
}
void main(){
  vec3 d=normalize(vD), c=atmosphere(d);
  if(d.y>.015){
    float t0=LO/d.y, t1=min(HI/d.y,t0+9.), dt=(t1-t0)/44., tr=1.; vec3 sum=vec3(0.);
    float mu=dot(d,uSunDir), ph=.55+.9*pow(sat(mu),8.)+.35*sat(mu);
    float j=h31(d*913.);
    for(int i=0;i<44;i++){
      vec3 p=d*(t0+(float(i)+j)*dt); float n=dens(p,6);
      if(n>.004){
        float od=0.; for(int k=1;k<=4;k++) od+=dens(p+uSunDir*float(k)*.13,4)*.13;
        float h=(p.y-LO)/(HI-LO);
        vec3 L=mix(vec3(1.85,1.56,1.2),vec3(1.7,1.02,.62),uWarm)*ph*(exp(-od*4.5)+.38*exp(-od*1.1)) + mix(vec3(.52,.58,.70),vec3(.70,.78,.92),h);
        float a=1.-exp(-n*dt*8.);
        sum+=tr*a*L*.82; tr*=1.-a; if(tr<.02) break;
      }
    }
    float fade=smoothstep(.015,.13,d.y);
    c=mix(c, c*tr+sum, fade*exp(-t0*.022));
  }
  gl_FragColor=vec4(c,1.);
}`,lT=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,uT=4,dT=class{constructor(e){this.r=e;let t=d7(e)?{type:j,format:N,internalFormat:`R11F_G11F_B10F`}:{type:E},n={...t,depthBuffer:!1};this.main=new Ei(4,4,{...t,samples:4,resolveDepthBuffer:!1,depthTexture:new vp(4,4,w)}),this.near=new Ei(4,4,{type:E,depthBuffer:!1}),this.soft=this.near.clone(),this.blur=0,this.focus=2,this.down=Array.from({length:uT},()=>new Ei(4,4,n)),this.up=Array.from({length:3},()=>new Ei(4,4,n)),this.quad=new J(new dg(2,2)),this.quad.frustumCulled=!1,this.cam=new p0;let r=(e,t)=>new r_({vertexShader:lT,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1});this.mDown=r(`varying vec2 vUv; uniform sampler2D tA; uniform vec2 uT; uniform float uFirst;
      vec3 s(vec2 o){ vec3 c=min(texture2D(tA,vUv+o*uT).rgb,vec3(30.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.9,2.6,l)+.035; } return c; }
      void main(){ gl_FragColor=vec4(s(vec2(0))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625,1.); }`,{tA:{value:null},uT:{value:new H},uFirst:{value:0}}),this.mUp=r(`varying vec2 vUv; uniform sampler2D tA,tB; uniform vec2 uT;
      void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) c+=texture2D(tA,vUv+vec2(i,j)*uT).rgb*float((2-abs(i))*(2-abs(j)))/16.;
        gl_FragColor=vec4(texture2D(tB,vUv).rgb+c*.95,1.); }`,{tA:{value:null},tB:{value:null},uT:{value:new H}});let i={tA:{value:null},tD:{value:null},uT:{value:new H},uLens:{value:new wi},uAspect:{value:1}};this.mNear=r(`varying vec2 vUv; uniform sampler2D tA; uniform highp sampler2D tD; uniform vec2 uT; uniform vec4 uLens;
      float coc(vec2 u){ float z=texture2D(tD,u).r, d=uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); return clamp(uLens.z*(d-uLens.w)/d,-1.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+(vec2(i&1,i>>1)-.5)*uT; c+=min(texture2D(tA,u).rgb,vec3(12.))*.25; m+=coc(u)*.25; } gl_FragColor=vec4(c,m); }`,i),this.mSoft=r(`varying vec2 vUv; uniform sampler2D tA; uniform float uAspect;
      void main(){ vec4 a=texture2D(tA,vUv); vec3 c=a.rgb; float w=1., near=max(-a.a,0.);
        const float R=.016; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283;
        for(int i=1;i<=16;i++){ float r=sqrt(float(i)/16.), t=float(i)*2.39996+j; vec4 s=texture2D(tA,vUv+vec2(cos(t)/uAspect,sin(t))*r*R);
          float reach=s.a<0.?-s.a:min(s.a,max(a.a,0.)); float k=smoothstep(r-.12,r+.02,reach); c+=s.rgb*k; w+=k; near=max(near,-s.a*k); }
        gl_FragColor=vec4(c/w,smoothstep(.06,.30,max(near,a.a))); }`,i),this.mOut=r(`varying vec2 vUv; uniform sampler2D tA,tB,tC,tE; uniform float uBlur; uniform vec3 uSun; uniform float uAspect, uTime, uExposure, uFade;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 film(vec3 x){ // ACES fit (Hill)
        x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;
        x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
        return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.); }
      void main(){
        vec3 c=texture2D(tA,vUv).rgb; if(uBlur>0.){ vec4 b=texture2D(tE,vUv); c=mix(c,b.rgb,b.a); } c+=texture2D(tB,vUv).rgb*.085;
        if(uSun.z>0.){ // glare and faint lens ghosts, only while the sun is unobstructed
          vec2 a=vec2(uAspect,1.), p=(vUv-uSun.xy)*a; float r=length(p);
          float vis=smoothstep(2.,9.,texture2D(tC,uSun.xy).r)*uSun.z;
          c+=vec3(1.,.72,.42)*vis*(.10*exp(-r*2.6)+.16*exp(-r*9.));
          vec2 q=(vUv-.5)*a, s=(.5-uSun.xy)*a;
          c+=vis*(vec3(.5,.8,.35)*smoothstep(.055,.045,length(q-s*.45))+vec3(.9,.5,.25)*smoothstep(.10,.085,length(q-s*.8))+vec3(.3,.55,.9)*smoothstep(.03,.022,length(q-s*.22)))*.012;
        }
        vec2 v=vUv-.5; c*=1.-dot(v,v)*.62;
        c=film(c*uExposure);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
        c+=(h(vUv*913.+fract(uTime)*7.)-.5)*.014;
        gl_FragColor=vec4(c*uFade,1.); }`,{tA:{value:null},tB:{value:null},tC:{value:null},uSun:{value:new U},uAspect:{value:1},uTime:{value:0},tE:{value:null},uBlur:{value:0},uExposure:{value:1.22},uFade:{value:1}}),this.exposure=1.22,this.fade=1,this.veil=1}setSize(e,t){this.main.setSize(e,t),this.near.setSize(e>>1,t>>1),this.soft.setSize(e>>1,t>>1),this.mNear.uniforms.uAspect.value=e/t,this.down.forEach((n,r)=>n.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2))),this.up.forEach((n,r)=>n.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2))),this.mOut.uniforms.uAspect.value=e/t}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.quad,this.cam)}render(e,t,n,r){let i=this.r;this.main.resolveDepthBuffer=this.blur>0,i.setRenderTarget(this.main),i.clear(),i.render(e,t);let a=this.main;this.down.forEach((e,t)=>{let n=this.mDown.uniforms;n.tA.value=a.texture,n.uT.value.set(1/a.width,1/a.height),n.uFirst.value=+!t,this.pass(this.mDown,e),a=e});for(let e=2;e>=0;e--){let t=this.mUp.uniforms;t.tA.value=a.texture,t.tB.value=this.down[e].texture,t.uT.value.set(1/a.width,1/a.height),this.pass(this.mUp,this.up[e]),a=this.up[e]}if(this.blur>0){let e=this.mNear.uniforms;e.tA.value=this.main.texture,e.tD.value=this.main.depthTexture,e.uT.value.set(1/this.main.width,1/this.main.height),e.uLens.value.set(t.near,t.far,this.blur,this.focus),this.pass(this.mNear,this.near),e.tA.value=this.near.texture,this.pass(this.mSoft,this.soft)}let o=n.clone().multiplyScalar(1e3).add(t.position).project(t),s=this.mOut.uniforms,c=t.getWorldDirection(new U).dot(n)>0,l=Math.max(Math.abs(o.x),Math.abs(o.y));s.uSun.value.set(o.x*.5+.5,o.y*.5+.5,c?ii.smoothstep(1.02-l,0,.08):0),s.tA.value=this.main.texture,s.tB.value=a.texture,s.tC.value=this.down[0].texture,s.uTime.value=r,s.tE.value=this.soft.texture,s.uBlur.value=this.blur,s.uExposure.value=this.exposure,s.uFade.value=this.fade*this.veil,this.pass(this.mOut,null)}},fT=e({CONTROLS:()=>CT,POSTURES:()=>TT,REST_SOLE:()=>eE,STAND:()=>ST,TAIL_JOINTS:()=>T7,blend:()=>fE,pawState:()=>aE,pawTarget:()=>dE,solveBody:()=>uE}),pT=(e=0,t=0,n=0)=>new U(e,t,n),mT=()=>new ai,{clamp:hT,lerp:gT}=ii,_T=pT(1,0,0),vT=pT(0,1,0),yT=pT(0,0,1),bT=new pa,xT=(e,t,n,r=mT())=>r.setFromEuler(bT.set(e,t,n,`YXZ`)),ST={cx:0,cy:.44,cz:.05,cp:0,cw:0,cr:0,hx:0,hy:.43,pp:0,pw:0,pr:0,len:1,arch:0,np:0,nw:0,nl:1,hdp:0,hdw:0,hdr:0,tl:0,tc:0,ts:0,fx:.081,fz:.145,fs:.028,bx:.082,bz:-.312,bs:-.038,fm:0,fw:0,bm:0,bw:0,fo:.12,bo:.1,fy:0,by:0,sl:0},CT=Object.keys(ST),wT=e=>({...ST,...e}),TT={stand:ST,alert:wT({cy:.447,np:-.12,hdp:-.04,tl:.5,cz:.056}),sit:wT({cy:.352,cz:.035,cp:.36,hy:.142,pp:-.1,arch:.012,np:-.12,hdp:0,tl:.72,tc:.25,fz:.142,fs:.012,fx:.074,bz:-.112,bs:.01,bx:.128,bm:-1.38,bw:1,bo:.55,by:.22}),lie:wT({cy:.205,cz:.05,cp:.02,hy:.132,pp:-.1,np:-.05,hdp:.02,tl:.72,tc:.35,ts:.25,fx:.098,fz:.395,fs:.02,fm:-1.42,fw:1,fo:.35,bz:-.2,bs:.015,bx:.138,bm:-1.42,bw:1,bo:.75,by:.22}),sleep:wT({cy:.1,cz:.05,cp:.02,cr:.06,hy:.1,pp:-.06,pr:.22,arch:.012,np:1.5,nl:1.18,nw:-.2,hdp:0,hdw:-.15,hdr:-.12,tl:.7,tc:.45,ts:.75,fx:.07,fz:.39,fs:.02,fm:-1.42,fw:1,fo:.35,bz:-.2,bs:.03,bx:.138,bm:-1.42,bw:1,bo:.75,by:.22}),bow:wT({cy:.262,cz:0,cp:.1,hy:.452,pp:.12,len:1.05,arch:-.03,np:-.55,hdp:-.1,tl:1.25,tc:-.3,fz:.38,fs:.02,fx:.092,fm:-1.15,fw:.9,fo:.2,bz:-.312,bs:-.03}),reach:wT({cy:.452,cz:.125,cp:-.05,hy:.405,len:1.05,arch:-.02,np:.25,nl:1.08,hdp:0,tl:.7,bz:-.312,bs:-.05}),sniff:wT({cy:.372,cz:.075,cp:.2,hy:.425,np:1.62,nl:1.12,hdp:.62,tl:.75,fz:.165,fs:.05})},ET=n9.map(e=>{let t=t9[e],n=t.j.map(e=>pT(...e)),r=n.slice(1).map((e,t)=>e.distanceTo(n[t])),i=t.front?4:3,a=(t.front?[`scapula`,`humerus`,`forearm`,`pastern`,`paw`]:[`thigh`,`shank`,`hock`,`paw`]).map(t=>a9[`${e}.${t}`]),o=pT(n[i].x,0,n[i].z+.022),s=n.slice(1).map((e,t)=>tE(e.clone().sub(n[t]).normalize(),_T,new W).transpose());return{name:e,...t,j:n,len:r,bones:a,sole:o,toFet:n[i].clone().sub(o),toe:pT(0,0,.026),frames:s}}),eE=ET.map(e=>e.sole);function tE(e,t,n){let r=t.clone().addScaledVector(e,-t.dot(e)).normalize();return n.makeBasis(e,r,pT().crossVectors(e,r))}var nE=new W,rE=(e,t,n,r,i,a)=>a.setFromRotationMatrix(tE(pT().subVectors(r,n).normalize(),i,nE).multiply(e.frames[t]));function iE(e,t,n,r,i){let a=pT().subVectors(t,e),o=a.length(),s=hT(o/((n+r)*.9985),1,1.06);n*=s,r*=s;let c=hT(o,Math.abs(n-r)+1e-4,(n+r)*.9985);a.normalize();let l=(n*n-r*r+c*c)/(2*c),u=Math.sqrt(Math.max(0,n*n-l*l)),d=i.clone().addScaledVector(a,-i.dot(a)).normalize();return{mid:e.clone().addScaledVector(a,l).addScaledVector(d,u),over:Math.max(0,o-(n+r)*.9985)}}var aE=()=>({pos:pT(),yaw:0,pitch:0,curl:0}),oE=pT(...g7),sE=b9[a9.neckB],cE=pT(..._7),lE=b9[a9.chest].distanceTo(b9[a9.pelvis]);function uE(e,t,n,r){let i=xT(0,t.heading,0),a=pT(t.x,t.y,t.z),o=(e,t,n)=>pT(e,t,n).applyQuaternion(i).add(a),s=(e,t,n)=>{r.pos[e].copy(t),r.rot[e].copy(n)},c=lE*e.len,l=c*.7,u=e.cy-e.hy,d=u>l?l+c*.12*(1-Math.exp(-(u-l)/(c*.12))):Math.max(u,-c*.9),f=Math.sqrt(c*c-d*d),p=-Math.asin(d/c)+.033,m=o(e.cx,e.hy+d,e.cz),h=o(e.hx,e.hy,e.cz-f),g=Math.atan2(e.cx-e.hx,f),_=xT(p+e.cp,e.cw+g,e.cr).premultiply(i),v=xT(p+e.pp,e.pw+g,e.pr).premultiply(i),y=c*.95,b=yT.clone().applyQuaternion(v).multiplyScalar(y),x=yT.clone().applyQuaternion(_).multiplyScalar(y),S=vT.clone().applyQuaternion(i),C=t=>{let n=t*t,r=n*t;return h.clone().multiplyScalar(2*r-3*n+1).addScaledVector(b,r-2*n+t).addScaledVector(m,3*n-2*r).addScaledVector(x,r-n).addScaledVector(S,e.arch*Math.sin(Math.PI*t))};s(a9.pelvis,h,v),s(a9.chest,m,_);for(let[e,t]of[[`loin`,1/3],[`back`,2/3]]){let n=C(t),r=C(t+.05).sub(C(t-.05)).normalize(),i=v.clone().slerp(_,t);i.premultiply(mT().setFromUnitVectors(yT.clone().applyQuaternion(i),r)),s(a9[e],n,i)}let w=r.point(a9.chest,oE),T=xT(e.np,e.nw,e.hdr*.25).premultiply(i),E=xT(e.hdp,e.hdw,e.hdr).premultiply(i),D=_.clone().slerp(T,.72),O=T.clone().slerp(E,.3),k=w.clone().add(sE.clone().sub(oE).multiplyScalar(e.nl).applyQuaternion(D)),A=k.clone().add(cE.clone().sub(sE).multiplyScalar(e.nl).applyQuaternion(O));s(a9.neckA,w,D),s(a9.neckB,k,O),s(a9.head,A,E);let j=v.clone(),M=r.point(a9.pelvis,b9[a9.tail0]),N=[.42,.28,.14,.09,.07],P=[0,.1,.25,.32,.33],F=[.3,.24,.18,.15,.13];for(let t=0;t<5;t++)j=j.clone().multiply(xT(e.tl*N[t]+e.tc*P[t],0,0)).premultiply(mT().setFromAxisAngle(S,(r.tailWave?.[t]??0)+e.ts*F[t])),s(a9.tail0+t,M,j),t<4&&(M=M.clone().add(b9[a9.tail0+t+1].clone().sub(b9[a9.tail0+t]).applyQuaternion(j)));let ee=0,I=0;return ET.forEach((t,a)=>{let o=n[a],c=t.front,l=c?a9.chest:a9.pelvis,u=c?_:v,d=t.side,f=r.point(l,t.j[0]),p=c?e.fm:e.bm,m=c?e.fw:e.bw,h=c?e.fo:e.bo,g=o.pitch,y,b,x=0,S;for(let n=0;n<7;n++){b=xT(g,o.yaw+d*(c?e.fy:e.by),0);let n=xT(0,o.yaw+d*(c?e.fy:e.by),0);y=o.pos.clone().add(t.toe.clone().applyQuaternion(n)).add(t.toFet.clone().sub(t.toe).applyQuaternion(b));let r=yT.clone().applyQuaternion(n),a=vT,s=e=>y.clone().addScaledVector(a,Math.cos(e)*t.len[c?3:2]).addScaledVector(r,Math.sin(e)*t.len[c?3:2]),l=_T.clone().multiplyScalar(d*h).applyQuaternion(u);if(c){let n=pT().subVectors(y,f).applyQuaternion(i.clone().invert()),r=Math.atan2(-n.z+.043,-n.y),c=s(gT(r*(r<0?.95:.55)+g*.55+o.curl,p,m)),d=hT(-r*(r<0?.95:.6),-.45,.6)*(1-m)+m*.25,h=u.clone().multiply(xT(-d,0,0)),_=f.clone().addScaledVector(a,e.sl).addScaledVector(yT.clone().applyQuaternion(u),d*.045),v=_.clone().add(t.j[1].clone().sub(t.j[0]).applyQuaternion(h)),b=iE(v,c,t.len[1],t.len[2],yT.clone().negate().applyQuaternion(u).add(l).addScaledVector(a,-.15));if(x=b.over,S=[_,v,b.mid,c,y],x>.002&&r<0){let e=pT().subVectors(v,c).normalize().multiplyScalar(x);y.add(e),c.add(e),b.mid.copy(iE(v,c,t.len[1],t.len[2],yT.clone().negate().applyQuaternion(u).add(l)).mid),I=Math.max(I,o.down===0?0:x);break}}else{let e=t.len[0],n=t.len[1],a=t.len[2],c=yT.clone().applyQuaternion(u).add(l),h=iE(f,y,e+a,n,c),g=h.mid.clone().sub(f).clone().negate(),_=s(gT(Math.atan2(g.dot(r),g.y)+o.curl,p,m)),v=iE(f,_,e,n,c.lerp(pT(d*.3,.22,.94).applyQuaternion(i),m));x=Math.max(h.over*(1-m),v.over),S=[f,v.mid,_,y]}if(x<.002||g>1)break;g+=.17}o.down!==0&&(ee=Math.max(ee,x));let C=S.length,w=_T.clone().applyQuaternion(u),T=S[+!!c],E=S[c?2:1],D=S[c?3:2],O=pT().crossVectors(pT().subVectors(E,T),pT().subVectors(D,E));O.lengthSq()>1e-9&&(O.normalize(),O.dot(w)<0&&O.negate(),w.lerp(O,.75).normalize());for(let e=0;e<C-1;e++)s(t.bones[e],S[e],rE(t,e,S[e],S[e+1],w,mT()));s(t.bones[C-1],y,b)}),r.strain=ee,r.short=I,r}function dE(e,t,n,r=pT()){let i=ET[n],a=i.side;return r.set(a*(i.front?e.fx:e.bx),0,(i.front?e.fz:e.bz)+a*(i.front?e.fs:e.bs)).applyAxisAngle(vT,t.heading).add(pT(t.x,t.y,t.z))}var fE=(e,t,n,r={})=>{for(let i of CT)r[i]=e[i]+(t[i]-e[i])*n;return r},{clamp:pE,lerp:mE,smoothstep:hE}=ii,gE=(e=0,t=0,n=0)=>new U(e,t,n),_E=(e,t,n)=>hE(n,e,t),vE=Math.PI*2,yE=e=>e-vE*Math.round(e/vE),bE={soft:e=>e*e*e*(e*(e*6-15)+10),out:e=>1-(1-e)**3,in:e=>e*e*e,drop:e=>e<.72?1.06*_E(-.15,.72,e)-.06*_E(-.15,0,0):1+.06*(1-_E(.72,1,e)),push:e=>e<1?1+2.1*(e-1)**3+1.1*(e-1)**2:1},xE=e=>_E(1.05,1.65,e),SE=e=>.3+.32*e,CE=e=>mE(.62,.42,xE(e)),wE=e=>{let t=xE(e);return{HL:0,FL:mE(.25,.5,t),HR:.5,FR:mE(.75,1,t)}},TE={jaw:l9,tongue:0,lid:0,earL:0,earR:0,aimL:0,aimR:0,pant:0,breath:1,rate:.3,wag:0,wagHz:2.2,look:0,tilt:0,sniff:0,bite:0,gazeX:0,gazeY:0,shake:0,dx:0,dz:0},EE=[...CT,...Object.keys(TE)],eD=.034,tD=gE(0,.012,-.01),nD=gE(...S7([0,-.066,.102])),rD=class{constructor({x:e=0,z:t=0,heading:n=0,posture:r=`stand`,height:i=()=>0}={}){this.t=0,this.height=i,this.home={x:e,z:t,heading:n},this.travels=[],this.start={...TT[r],...TE},this.tracks=Object.fromEntries(EE.map(e=>[e,[]])),this.steps=n9.map((e,t)=>[{t0:-1,t1:-.5,lift:0,pos:dE(this.start,{y:0,...this.home},t),yaw:n}]),this.looks=[],this.events=[],this.bumps=[],this.blinks=[],this.toys=[]}value(e,t){let n=this.tracks[e],r=this.start[e];for(let e of n){if(t<e.t0)break;r=t>=e.t1?e.to:mE(e.from,e.to,e.ease((t-e.t0)/(e.t1-e.t0)))}return r}to(e,t,n,r=`soft`){let i=this.t+t,a=i+Math.max(n,.001);for(let t in e){let n=this.tracks[t];if(!n)throw Error(`no such channel: ${t}`);let o=this.value(t,i);for(;n.length&&n[n.length-1].t0>=i;)n.pop();n.push({t0:i,t1:a,from:o,to:e[t],ease:bE[r]})}return this}shape(e,t,n,r,i){let a=TT[e];return this.to(Object.fromEntries(t.map(e=>[e,a[e]])),n,r,i)}bump(e,t,n){return this.bumps.push({t:this.t+e,chest:t,hips:n}),this}event(e,t=0,n={}){return this.events.push({type:e,t:this.t+t,...n}),this}wait(e){return this.t+=e,this}rootAt(e){let t=this.home;for(let n of this.travels)e>=n.t0&&(t=n.at(e));let n=this.value(`dx`,e),r=this.value(`dz`,e),i=Math.cos(t.heading),a=Math.sin(t.heading);return{heading:t.heading,x:t.x+i*n+a*r,z:t.z-a*n+i*r,speed:t.speed??0,phase:t.phase??0,bend:t.bend??0,push:t.push??0}}step(e,t,n,r,i=.05,a){let o=n9.indexOf(e),s=this.t+t,c=this.rootAt(a??s+n);return this.steps[o].push({t0:s,t1:s+n,lift:i,pos:dE(r,{y:0,...c},o),yaw:c.heading}),this.events.push({type:`step`,t:s+n,gain:.35,leg:e}),this}lookAt(e,{at:t=0,speed:n=9,amount:r=1}={}){return this.looks.push({t:this.t+t,target:e,speed:n,amount:r}),this}blink(e=0,t=.16){return this.blinks.push({t:this.t+e,dur:t}),this}tilt(e,t=0,n=.42){return this.to({tilt:e},t,n,`push`)}ears(e,t=0,n=0,r=.18){return this.to({earL:e,earR:e,aimL:t,aimR:t},n,r,`out`)}flick(e,t=0,n=.42){let r=e===`L`?`earL`:`earR`,i=e===`L`?`aimL`:`aimR`,a=this.value(r,this.t+t),o=this.value(i,this.t+t);return this.event(`flick`,t),this.to({[r]:a+n,[i]:o-.5},t,.07,`out`).to({[r]:a-.06,[i]:o},t+.09,.1).to({[r]:a},t+.2,.16)}wag(e,t=2.6,n=0,r=.6){return this.to({wag:e,wagHz:t},n,r)}mouth(e,t=0,n=0,r=.3){return this.to({jaw:e,tongue:t},n,r)}pant(e,t=0){return this.to({pant:e},t,.8).to(e?{jaw:0,tongue:1}:{jaw:l9,tongue:0},t,.5)}stand({dur:e=1.5}={}){let t=TT.stand,n=e/1.5;if(this.value(`hy`,this.t)>.35)return this.to(t,0,.6*n),this.wait(.6*n);let r=this.value(`cy`,this.t)<.29;r?(this.to({np:.15,cz:.075},0,.35*n),this.step(`FR`,.08*n,.26*n,t,.045).step(`FL`,.32*n,.26*n,t,.045),this.to({fw:0,fm:0},.12*n,.5*n).shape(`stand`,[`cy`,`cp`,`cr`,`fo`,`sl`],.22*n,.68*n,`soft`),this.shape(`stand`,[`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`],.45*n,.6*n)):this.to({cz:.105,np:.1},0,.4*n).shape(`stand`,[`cy`,`cp`,`cr`,`fo`,`fw`,`fm`],.1*n,.7*n);let i=(r?.56:.18)*n;return this.to({cz:.1},i-.05,.35*n).to({cz:t.cz},i+.42*n,.45*n),this.shape(`stand`,[`hy`,`pp`,`pw`,`pr`,`arch`,`len`,`tl`,`tc`,`ts`,`cw`,`cx`,`hx`],i,.62*n),this.to({bw:0,bm:0},i+.02,.4*n).shape(`stand`,[`bo`,`by`,`fy`],i,.5*n),this.step(`HL`,i+.16*n,.24*n,t,.05).step(`HR`,i+.36*n,.24*n,t,.05),this.bump(i+.66*n,.2,.5),this.event(`rustle`,.1,{gain:.6,dur:e*.7}),r||this.shape(`stand`,[`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`],.5*n,.5*n),this.wait(Math.max(e,i+.9*n))}sit({dur:e=1.15}={}){let t=TT.sit,n=e/1.15;return this.value(`cy`,this.t)<.29?(this.step(`FR`,.05*n,.26*n,t,.045).step(`FL`,.28*n,.26*n,t,.045),this.to({fw:0,fm:0},.1*n,.45*n).shape(`sit`,CT.filter(e=>![`fw`,`fm`].includes(e)),.2*n,.75*n),this.step(`HL`,.55*n,.2*n,t,.02).step(`HR`,.7*n,.2*n,t,.02)):(this.to({cz:.062,np:-.02,hdp:.03},0,.22*n),this.shape(`sit`,[`hy`,`pp`,`arch`],.12*n,.78*n,`drop`).shape(`sit`,[`cy`,`cp`,`cz`],.2*n,.72*n),this.step(`HL`,.06*n,.24*n,t,.045).step(`HR`,.27*n,.24*n,t,.045),this.shape(`sit`,[`bm`,`bw`],.36*n,.44*n).shape(`sit`,[`bo`,`by`,`fx`,`fz`,`fs`],.15*n,.5*n),this.shape(`sit`,[`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`],.45*n,.5*n).shape(`sit`,[`tl`,`tc`,`ts`],.2*n,.7*n),this.bump(.72*n,.35,.7),this.event(`settle`,.72*n,{gain:.7})),this.wait(e)}lie({dur:e=1.7}={}){let t=TT.lie,n=e/1.7;return this.value(`hy`,this.t)>.3&&this.sit({dur:.95*n}),this.step(`FL`,.02,.26*n,t,.03).step(`FR`,.24*n,.26*n,t,.03),this.shape(`lie`,[`cy`,`cp`,`cz`,`arch`,`hy`,`pp`],.12*n,.72*n,`drop`).shape(`lie`,[`fm`,`fw`,`fo`],.18*n,.5*n).shape(`lie`,[`bm`,`bw`,`bo`,`by`],.2*n,.5*n),this.step(`HL`,.38*n,.2*n,t,.015).step(`HR`,.5*n,.2*n,t,.015),this.shape(`lie`,[`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`,`tl`,`tc`,`ts`],.25*n,.6*n),this.bump(.66*n,.7,.3),this.event(`settle`,.66*n,{gain:.8}),this.wait(.95*n)}stretch({hold:e=1.2,yawn:t=!0}={}){let n=TT.bow;this.value(`cy`,this.t)<.29?(this.to({cz:.065,np:-.1},0,.35),this.step(`HL`,.22,.26,n,.04).step(`HR`,.44,.26,n,.04),this.to({bw:0,bm:0},.18,.5),this.shape(`bow`,[`hy`,`pp`,`pr`,`arch`,`len`,`cp`,`cr`],.12,1).shape(`bow`,[`cy`,`cz`],.35,.9),this.shape(`bow`,[`fm`,`fw`,`fo`,`bo`,`by`,`tl`,`tc`,`ts`],.3,.9).shape(`bow`,[`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`],.5,.8),this.event(`rustle`,.2,{gain:.7,dur:.9}),this.wait(1.15)):(this.step(`FL`,.05,.26,n,.05).step(`FR`,.26,.26,n,.05),this.to(Object.fromEntries(CT.map(e=>[e,n[e]])),.12,.95),this.wait(1.05)),this.to({cy:n.cy-.018,cz:n.cz-.025,hy:n.hy+.008,np:n.np-.12},0,e),t&&(this.to({jaw:.34,tongue:.45,hdp:-.32,earL:-.12,earR:-.12,aimL:-.6,aimR:-.6},.05,.55).to({lid:.93},.1,.35),this.to({jaw:.4,tongue:.6},.6,.3).to({jaw:l9,tongue:0},e-.18,.26,`out`).to({lid:0,hdp:n.hdp,earL:0,earR:0,aimL:0,aimR:0},e-.05,.35),this.event(`yawn`,.1,{gain:.7,dur:e-.1})),this.wait(e);let r=TT.stand,i=n.fz-r.fz,a=this.value(`dz`,this.t)+i;return this.to({dz:a},0,.95).shape(`reach`,CT.filter(e=>![`fx`,`fz`,`fs`,`bx`,`bz`,`bs`,`bw`,`bm`].includes(e)),0,.85),this.step(`HL`,.72,.28,r,.05,this.t+1.4).step(`HR`,1.08,.26,r,.05,this.t+1.4),this.wait(.85),this.to(Object.fromEntries(CT.map(e=>[e,r[e]])),0,.55),this.bump(.45,.2,.35),this.wait(.5)}travel(e,{gait:t=`trot`,speed:n=t===`trot`?2.1:.95,endHeading:r,startUp:i=.55,slowDown:a=.7,tension:o=.5,carry:s}={}){let c=this.rootAt(this.t),l=this.t,u=[gE(c.x,0,c.z),...e.map(([e,t])=>gE(e,0,t))],d=gE(Math.sin(c.heading),0,Math.cos(c.heading)),f=u.map((e,t)=>t===0?d.clone().multiplyScalar(u[1].distanceTo(e)):t===u.length-1?r===void 0?e.clone().sub(u[t-1]):gE(Math.sin(r),0,Math.cos(r)).multiplyScalar(e.distanceTo(u[t-1])):u[t+1].clone().sub(u[t-1]).multiplyScalar(o)),p=[];for(let e=0;e<u.length-1;e++)for(let t=+!!e;t<=160;t++){let n=t/160,r=n*n,i=r*n;p.push(u[e].clone().multiplyScalar(2*i-3*r+1).addScaledVector(f[e],i-2*r+n).addScaledVector(u[e+1],3*r-2*i).addScaledVector(f[e+1],i-r))}let m=[0];for(let e=1;e<p.length;e++)m.push(m[e-1]+p[e].distanceTo(p[e-1]));let h=m[m.length-1],g=e=>{let t=1;for(;t<m.length-1&&m[t]<e;)t++;let n=pE((e-m[t-1])/(m[t]-m[t-1]||1),0,1),r=p[t].clone().sub(p[t-1]);return{x:mE(p[t-1].x,p[t].x,n),z:mE(p[t-1].z,p[t].z,n),heading:Math.atan2(r.x,r.z)}},_=1/240,v=[],y=0,b=0,x=.1,S=c.heading,C=n/i,w=n/a;for(let e=0;e<60;e+=_){let e=h-y,t=Math.sqrt(Math.max(0,2*w*.62*e)),r=Math.min(n,t),i=b;b+=pE(r-b,-w*2*_,C*_),b=Math.max(b,e>.004?.05:0);let a=g(y);if(S+=yE(a.heading-S)*(1-Math.exp(-.06666666666666667)),v.push({s:y,v:b,phase:x,x:a.x,z:a.z,h:S,a:(b-i)/_}),y+=b*_,x+=Math.max(b,.22)/SE(b)*_,e<=.004)break}let T=l+v.length*_,E=v[v.length-1];E.v=0;for(let e=0;e<v.length;e++){let t=v[Math.max(0,e-24)],n=v[Math.min(v.length-1,e+24)],r=Math.max(.02,n.s-t.s);v[e].k=yE(n.h-t.h)/r*_E(.02,.12,n.s-t.s)}let D=e=>{let t=pE((e-l)/_,0,v.length-1),n=v[Math.floor(t)],r=v[Math.min(v.length-1,Math.floor(t)+1)],i=t%1;return{x:mE(n.x,r.x,i),z:mE(n.z,r.z,i),heading:n.h+(r.h-n.h)*i,speed:e>T?0:mE(n.v,r.v,i),phase:mE(n.phase,r.phase,i),bend:n.k,push:e>T?0:n.a}},O={dx:this.value(`dx`,l),dz:this.value(`dz`,l)};(O.dx||O.dz)&&this.to({dx:0,dz:0},0,0),this.travels.push({t0:l,t1:T,at:D}),n9.forEach((e,t)=>{let n=eE[t],r=t<2,i=t%2?-1:1,a=[],o=!0,s=null,c=t=>{let n=t.phase-wE(t.v)[e];return n-Math.floor(n)};for(let e=0;e<v.length;e++){let t=v[e],n=c(t)<CE(t.v);o&&!n?(s=e,o=!1):!o&&n&&(a.push([s,e]),o=!0)}o||a.push([s,Math.min(v.length+10,Math.max(v.length-1,s+60))]);let u=e=>{let t=xE(e.v),a=i*mE(Math.abs(n.x),r?.052:.058,pE(e.v/2,0,1)),o=n.z+(r?-.035:.015)*pE(e.v/1.5,0,1)+t*0,s=Math.cos(e.h),c=Math.sin(e.h);return gE(e.x+s*a+c*o,0,e.z-c*a+s*o)},d=this.steps[t][this.steps[t].length-1].pos;a.forEach(([n,r],i)=>{let o=a[i+1]?.[0]??v.length+1e4,s=o>v.length?v.length-1:Math.min(v.length-1,Math.round((r+o)/2)),c=v[s],f=u(c),p=v[Math.min(r,v.length-1)].v,m=l+r*_,h=Math.max(l+n*_,m-mE(.36,.27,xE(p))),g=f.distanceTo(d);g<.012||(this.steps[t].push({t0:h,t1:m,pos:f,yaw:c.h,lift:mE(.045,.085,pE(p/2,0,1))*pE(g/.2,.35,1),run:!0}),this.events.push({type:`step`,t:m,gain:mE(.35,.8,pE(p/2,0,1)),leg:e}),d=f)});let f=u(E);if(f.distanceTo(d)>.03){let n=Math.max(T-.05,this.steps[t][this.steps[t].length-1].t1+.04)+t*.03;this.steps[t].push({t0:n,t1:n+.24,pos:f,yaw:E.h,lift:.035}),this.events.push({type:`step`,t:n+.24,gain:.3,leg:e})}});let k=t===`trot`,A=T-l;return this.to(s??(k?{np:.16,hdp:.02,tl:1.25,tc:.15,cy:.432,hy:.424}:{np:.24,hdp:.08,tl:.75,tc:.1}),0,.5),this.to({cy:.44,hy:.43},Math.max(0,A-.45),.5),this.t=T,this}trotTo(e,t={}){return this.travel(e,{gait:`trot`,...t})}walkTo(e,t={}){return this.travel(e,{gait:`walk`,...t})}standFor(e,t){let n=this.reachDown();return[e.x-Math.sin(t)*n.z,e.z-Math.cos(t)*n.z]}reachDown(){if(this.grab)return this.grab;let e=new y9,t={x:0,y:0,z:0,heading:0},n=n9.map((e,t)=>({...aE(),pos:eE[t].clone()})),r=gE(),i=i=>{let a={...TT.sniff,cy:TT.sniff.cy-i,fz:.145};return uE(a,t,n,e),e.point(a9.head,nD,r),a},a=-.06,o=.14;for(let e=0;e<30;e++){let e=(a+o)/2;i(e),r.y>.034+tD.y?a=e:o=e}let s=i((a+o)/2);return this.grab={controls:s,z:r.z,y:r.y},this.grab}sniff(e=1.2,{hover:t=.055}={}){let n=this.reachDown().controls,r=Object.fromEntries([`cy`,`cz`,`cp`,`hy`,`np`,`nl`,`hdp`,`tl`].map(e=>[e,n[e]]));return this.to({...r,cy:n.cy+t*.7,hdp:n.hdp-.12,cz:n.cz-.045},0,.6).to({sniff:1},.4,.2).to({sniff:0},.6+e-.15,.15),this.to({hdw:.1,cz:n.cz-.03},.6+e*.3,.22).to({hdw:-.06},.6+e*.62,.22).to({hdw:0},.6+e*.85,.15),this.event(`sniff`,.45,{dur:e+.1,gain:.8}),this.wait(.6+e)}pickUp({lift:e=.7}={}){let t=this.reachDown().controls,n=Object.fromEntries([`cy`,`cz`,`cp`,`hy`,`np`,`nl`,`hdp`].map(e=>[e,t[e]]));return this.to({jaw:.36,tongue:0},0,.24).to(n,.06,.34),this.wait(.42),this.to({jaw:iD},0,.12,`out`),this.wait(.12),this.toys.push({t:this.t,held:!0}),this.event(`grab`,-.02,{gain:.8}),this.to({np:t.np+.05},0,.12),this.shape(`stand`,[`cp`,`cz`,`nl`],.1,e).to({cy:.445,hy:.43},.1,e).to({np:-.05,hdp:-.04,tl:.95},.12,e+.08,`push`),this.wait(e+.15)}squeak({hold:e=.1,gain:t=.8}={}){let n=this.value(`np`,this.t),r=this.value(`earL`,this.t),i=.2+e;return this.to({jaw:iD+.1,bite:-.6,np:n-.05},0,.13).to({jaw:aD,bite:1},.13,.07,`out`).to({np:n+.11},.13,.1,`out`),this.to({jaw:iD,bite:0},i,.15).to({np:n},i,.24),this.ears(r+.16,.6,.13,.09).ears(r,.2,i+.05,.25),this.event(`squeak`,.15,{gain:t,dur:.07+e}),this.wait(i+.15)}drop(){let e=this.reachDown().controls,t=(t,n)=>mE(TT.stand[t],e[t],n);return this.to({cy:t(`cy`,.35),cp:t(`cp`,.5),np:t(`np`,.62),hdp:.5,nl:t(`nl`,.6)},0,.42),this.wait(.4),this.to({jaw:.34},0,.13,`out`),this.wait(.09),this.toys.push({t:this.t,held:!1}),this.wait(.22),this.to({jaw:-.05},0,.25),this.to({cy:.44,hy:.43,cp:0,nl:1,np:-.08,hdp:0},.12,.55),this.wait(.5)}record(e,{toy:t=gE(0,eD,2),facing:n=0}={}){return new yD(this,e,t,n)}},iD=.17,aD=.02,oD=gE(0,1,0),sD=new ai().setFromEuler(new pa(-.55,1.05,0,`YXZ`)),cD=.62,lD=.45,uD=gE(...S7([0,.01,.06])),dD=(e,t,n,r)=>{let i=e.length-1;for(;i>0&&t<e[i].t0;)i--;let a=e[i],o=e[Math.max(0,i-1)],s=e[i+1];if(i>0&&t<a.t1){let e=(t-a.t0)/(a.t1-a.t0),i=a.run,s=pE(a.lift/.06,0,1.2),c=mE(e,bE.soft(e),i?.62:.85),l=Math.sin(Math.PI*e**.78)**1.25;n.pos.lerpVectors(o.pos,a.pos,c),n.pos.y=a.lift*l,n.yaw=mE(o.yaw,o.yaw+yE(a.yaw-o.yaw),c),n.pitch=(i?.42:.2)*(1-_E(0,.2,e))+s*.75*Math.sin(Math.PI*pE(e/.72,0,1))-.16*s*_E(.6,.86,e)*(1-_E(.93,1,e)),n.curl=s*(r?.75:.62)*Math.sin(Math.PI*pE(e/.85,0,1))**1.3,n.down=0}else if(n.pos.copy(a.pos),n.pos.y=0,n.yaw=a.yaw,n.curl=0,n.down=1,n.pitch=0,s){let e=s.run?.13:.08;n.pitch=(s.run?.42:.2)*_E(s.t0-e,s.t0,t)}return n},fD=r9.length*7,pD=r9.length*3,mD=fD+pD+44,hD=class{constructor(e,t,n=1){this.w=e*vE,this.d=t,this.x=new Float64Array(n),this.v=new Float64Array(n)}step(e,t,n,r=0){let i=n/3;for(let n=0;n<3;n++)this.v[e]+=((t-this.x[e])*this.w*this.w-2*this.d*this.w*this.v[e]+r)*i,this.x[e]+=this.v[e]*i;return this.x[e]}},gD=class{constructor(){let e=r9.length;this.ear=new hD(4.2,.28,4),this.fur=new hD(2.6,.34,e*3),this.sway=new Float64Array(e*3),this.ears=[0,0,0,0],this.fresh=!0,this.was=Array.from({length:e},()=>gE()),this.vel=Array.from({length:e},()=>gE()),this.headVel=gE(),this.headWas=gE(),this.headAcc=gE()}step(e,t,n,r,i){let{ear:a,fur:o,was:s,vel:c,headVel:l,headWas:u,headAcc:d}=this,f=this.fresh;this.fresh=!1,e.point(a9.head,uD,_D),vD.copy(_D).sub(u).divideScalar(i),f&&vD.set(0,0,0),d.copy(vD).sub(l).divideScalar(i).clampLength(0,60),l.copy(vD),u.copy(_D);let p=d.y;for(let e of[0,1])this.ears[e]=a.step(e,n[e],i,pE(-p*13,-260,260));for(let e of[0,1])this.ears[2+e]=a.step(2+e,r[e],i,pE((d.x*Math.sin(t)+d.z*Math.cos(t))*-7,-160,160));for(let t=0;t<s.length;t++){_D.copy(b9[t]),_D.y-=.05,e.point(t,_D,vD),f&&s[t].copy(vD);let n=(vD.x-s[t].x)/i,r=(vD.y-s[t].y)/i,a=(vD.z-s[t].z)/i,l=pE((n-c[t].x)/i,-45,45),u=pE((r-c[t].y)/i,-45,45),d=pE((a-c[t].z)/i,-45,45);c[t].set(n,r,a),s[t].copy(vD);let p=o.step(t*3,-n*.1,i,-l*16),m=o.step(t*3+1,-r*.1,i,-u*16),h=o.step(t*3+2,-a*.1,i,-d*16),g=Math.min(1,1.1/(Math.hypot(p,m,h)+1e-6));this.sway[t*3]=p*g,this.sway[t*3+1]=m*g,this.sway[t*3+2]=h*g}}},_D=gE(),vD=gE(),yD=class{constructor(e,t,n,r){this.seconds=t,this.frames=Math.ceil(t*60)+2,this.data=new Float32Array(this.frames*mD),this.events=e.events.sort((e,t)=>e.t-t.t),this.steps=e.steps,this.strain=0,this.#e(e,n,r)}#e(e,t,n){let r=1/60,i=new y9,a={},o=n9.map(()=>aE()),s=r9.length,c=new hD(7.5,1,CT.length),l=new hD(1.6,.92,3),u=new gD,d=new hD(1.9,.42,2),f=new hD(2.6,1),p=gE(),m=0,h=0,g=0,_=0,v=null,y=2.2,b=3,x=()=>(b=b*16807%0x7fffffff)/0x7fffffff,S=[...e.blinks],C={pos:t.clone(),vel:gE(),rot:new ai().setFromAxisAngle(oD,n),held:!1,flop:new hD(2.4,.26,3),squeeze:new hD(7,.55,1),was:gE()};CT.forEach((t,n)=>{c.x[n]=e.value(t,0)}),l.x.set([e.value(`hdw`,0),e.value(`hdp`,0),0]);for(let t=-90;t<this.frames;t++){let n=Math.max(0,t*r),b=Object.fromEntries(Object.keys(TE).map(t=>[t,e.value(t,n)]));CT.forEach((t,i)=>{a[t]=c.step(i,e.value(t,n),r)});let w=e.rootAt(n),T={x:w.x,y:0,z:w.z,heading:w.heading},E=w.speed,D=pE(E/.5,0,1),O=xE(E),k=w.phase*vE,A=CE(E)/2*vE,j=D*mE(.0055*Math.cos(2*(k-.07*vE)),-.0135*Math.cos(2*(k-A)),O),M=D*mE(.0055*Math.cos(2*(k-.32*vE)),-.0125*Math.cos(2*(k-A)-.35),O);a.cy+=j,a.hy+=M,a.pw+=D*mE(.075,.045,O)*Math.cos(k-A+Math.PI),a.cw+=-D*mE(.05,.035,O)*Math.cos(k-A+Math.PI+mE(.6,0,O)),a.pr+=D*mE(.055,.025,O)*Math.sin(k-.1*vE),a.cr+=-D*mE(.04,.02,O)*Math.sin(k-.1*vE),a.hx+=D*mE(.01,.004,O)*Math.sin(k),a.cx+=-D*mE(.007,.003,O)*Math.sin(k),a.np+=D*mE(.045*Math.cos(2*(k-.07*vE)+.6),.03*Math.cos(2*(k-A)-.8),O),a.cp+=D*mE(0,.016*Math.cos(2*(k-A)+.9),O);let N=pE(w.bend,-2.2,2.2)*D,P=pE(E*E*w.bend/9.8,-.22,.22)*.8;a.cw+=N*.1,a.pw-=N*.09,a.cr-=P,a.pr-=P,a.nw+=N*.26,a.hdw+=N*.34;let F=f.step(0,pE(w.push,-5,5),r);a.cz+=F*.006,a.cy-=Math.max(-F,0)*.004,a.hy-=Math.max(F,0)*.004;for(let t of e.bumps){let e=n-t.t;if(e>0&&e<1.2){let n=Math.exp(-e*6.5)*Math.sin(e*17)*.018;a.cy-=n*t.chest,a.hy-=n*t.hips,a.np+=n*1.6*t.chest}}h+=b.rate*r,g+=r*3.1,m+=b.wagHz*r,b.sniff>.01&&(_+=r*5.6);let ee=Math.sin(h*vE),I=Math.sin(g*vE)*b.pant,te=b.sniff*Math.max(0,Math.sin(_*vE))**.6;a.np+=ee*.007*b.breath+I*.004-te*.01,a.hdp+=ee*.004*b.breath-te*.028,a.cy+=ee*.0012*b.breath,b.shake>.001&&(a.hdr+=Math.sin(n*vE*5.2)*.5*b.shake);let ne=null;for(let t of e.looks)n>=t.t&&(ne=t);let re=a.hdw,ie=a.hdp,ae=0,oe=0,se=1.4;if(ne?.target){let e=typeof ne.target==`function`?ne.target(n):ne.target,t=i.point(a9.head,uD,p),r=e.x-t.x,o=e.y-t.y,s=e.z-t.z,c=yE(Math.atan2(r,s)-T.heading),u=-Math.atan2(o,Math.hypot(r,s));re=mE(a.hdw,pE(c,-1.25,1.25),ne.amount),ie=mE(a.hdp,pE(u,-.7,.9)+.04,ne.amount),se=ne.speed/vE,ae=c-l.x[0],oe=-(u-l.x[1])}l.w=se*vE;let ce=l.step(0,re,r),le=l.step(1,ie,r),ue=b.tilt,de=ce-a.hdw;a.nw+=de*.52,a.cw+=de*.06,a.np+=(le-a.hdp)*.3,a.hdw=ce,a.hdp=le,a.hdr+=ue,a.nw-=ue*.12,a.hdw+=ue*.1;let fe=v===null?0:yE(T.heading-v)/r;v=T.heading;let pe=d.step(0,pE(-fe*.1,-.5,.5),r),me=d.step(1,pE(M*-7,-.3,.3),r);i.tailWave=[0,1,2,3,4].map(e=>[.2,.24,.26,.24,.2][e]*b.wag*Math.sin(m*vE-e*.55)+pe*[.2,.25,.3,.3,.3][e]+D*.03*Math.sin(k-e*.5)+.012*Math.sin(n*.9+e)),a.tl+=me,a.pw+=b.wag*.075*Math.sin(m*vE+.7),a.hx+=b.wag*.006*Math.sin(m*vE+.7),o.forEach((t,r)=>dD(e.steps[r],n,t,O>.5)),T.y=O*D*0,uE(a,T,o,i),t>=0&&i.strain>this.strain&&(this.strain=i.strain,this.strainAt=n),t>=0&&i.short>(this.short??0)&&(this.short=i.short,this.shortAt=n),u.step(i,T.heading,[b.earL,b.earR],[b.aimL,b.aimR],r);let he=Math.max(0,t)*mD,ge=this.data,_e=u.ears;if(t>=0){for(let e=0;e<s;e++)ge.set([i.pos[e].x,i.pos[e].y,i.pos[e].z,i.rot[e].x,i.rot[e].y,i.rot[e].z,i.rot[e].w],he+e*7);ge.set(u.sway,he+fD)}if(this.#t(e,C,i,n,t>=0?r:0,b.bite),t<0)continue;n>y&&(b.lid<.4&&S.push({t:n,dur:.15}),y=n+1.6+x()*3.2);let ve=b.lid;for(let e of S){let t=(n-e.t)/e.dur;t>0&&t<1.4&&(ve=Math.max(ve,t<.4?_E(0,.4,t):1-_E(.5,1.4,t)))}let ye=he+fD+pD;ge.set([T.x,T.z,T.heading,b.jaw+I*.03,I*-.05,b.tongue,ve,_e[0],_e[1],_e[2],_e[3],pE(ae+b.gazeX,-.34,.34)/.7,pE(oe+b.gazeY,-.24,.18),ee*.026*b.breath+I*.012+te*.012,C.pos.x,C.pos.y,C.pos.z,C.rot.x,C.rot.y,C.rot.z,C.rot.w,+!!C.held,E,a.cy,a.hy,...o.flatMap(e=>[e.pos.x,e.pos.y,e.pos.z]),ee*b.breath,b.pant,...C.flop.x,C.squeeze.x[0]],ye)}this.blinks=S}#t(e,t,n,r,i,a){let o=!1,s=-1;for(let t of e.toys)r>=t.t&&(o=t.held,s=t.t);if(t.was.copy(t.vel),o){let e=n.rot[a9.head];t.held||=(t.grip=e.clone().invert().multiply(t.rot),t.from=t.pos.clone(),!0),t.rot.copy(e).multiply(t.grip.clone().slerp(sD,_E(.15,.75,r-s)));let a=n.point(a9.head,gE(0,0,-.014*_E(.15,.75,r-s)).add(nD)).sub(tD.clone().applyQuaternion(t.rot));a.lerpVectors(t.from,a,_E(0,.12,r-s)),i&&t.vel.copy(a).sub(t.pos).divideScalar(i),t.pos.copy(a)}else if(t.held){let n=e.rootAt(r).heading;t.held=!1,t.free=!0,t.vel.multiplyScalar(.4),t.vel.y=Math.min(t.vel.y,-.1),t.vel.x+=Math.sin(n)*cD,t.vel.z+=Math.cos(n)*cD,t.lie=new ai().setFromAxisAngle(oD,n+lD)}if(t.free&&!t.held&&i&&(t.vel.y-=9.8*i,t.pos.addScaledVector(t.vel,i),t.rot.slerp(t.lie,1-Math.exp(-i*(t.pos.y<.064?16:5))),t.pos.y<.034)){if(t.pos.y=eD,t.vel.y<-.35){e.events.push({type:`flop`,t:r,gain:Math.min(1,-t.vel.y/2.2)}),t.squeeze.v[0]+=2.5;for(let e of[0,1,2])t.flop.v[e]+=[0,-9,0][e];t.vel.y*=-.16}else t.vel.y=0;t.vel.x*=.72,t.vel.z*=.72,Math.hypot(t.vel.x,t.vel.z)<.02&&t.vel.set(0,t.vel.y,0)}if(i){let e=Math.max(0,a-(t.bite??0));t.flop.v[1]+=e*9,t.flop.v[2]+=e*3,t.bite=a}let c=gE(0,0,0);t.held&&(c.set(0,-1,0),i&&c.addScaledVector(t.was.sub(t.vel).divideScalar(i*9.8).clampLength(0,1.6),.8),c.applyQuaternion(t.rot.clone().invert())),[c.x,c.y,c.z].forEach((e,n)=>t.flop.step(n,e,i||1/60)),t.squeeze.step(0,t.held?.36+.46*a:0,i||1/60)}root(e){let t=Math.min(this.frames-1,Math.round(e*60))*mD+fD+pD;return{x:this.data[t],z:this.data[t+1],heading:this.data[t+2]}}headAround(e,t,n=.3,r=gE()){let i=gE(),a=new ai,o=b9[a9.head],s=this.data,c=this.frames-1,l=0;r.set(0,0,0);for(let u=Math.ceil((e-n)*60);u<=(e+n)*60;u++){let d=pE(u,0,c)*mD+a9.head*7,f=1+Math.cos(Math.PI*(u/60-e)/n);r.addScaledVector(i.copy(t).sub(o).applyQuaternion(a.fromArray(s,d+3)).add(gE(s[d],s[d+1],s[d+2])),f),l+=f}return r.divideScalar(l)}low(e){let t=Math.min(this.frames-1,Math.round(e*60))*mD,n=this.data,r=n[t+fD+pD+2];return[[a9.chest,.27,.19],[a9.pelvis,.25,.15]].map(([e,i,a])=>{let o=t+e*7;return{x:n[o],z:n[o+2],h:r,press:1-_E(a,i,n[o+1])}})}air(e){let t=pE(Math.round(e*60),1,this.frames-1)*mD+fD+pD,n=t-mD,r=this.data;return{breath:r[t+37],pant:r[t+38],speed:r[t+22],vx:(r[t]-r[n])*60,vz:(r[t+1]-r[n+1])*60}}tail(e){let t=pE(Math.round(e*60),1,this.frames-1),n=this.data;return[a9.tail3,a9.tail4].map(e=>{let r=t*mD+e*7,i=r-mD;return{x:n[r],y:n[r+1],z:n[r+2],vx:(n[r]-n[i])*60,vz:(n[r+2]-n[i+2])*60}})}show(e,t,n=this.now??={root:{},toy:{pos:gE(),rot:new ai,flop:gE()},paws:n9.map(()=>gE())}){let r=pE(e,0,this.seconds)*60,i=Math.min(this.frames-2,Math.floor(r)),a=r-i,o=this.data,s=i*mD,c=s+mD,l=e=>o[s+e]+(o[c+e]-o[s+e])*a,u=(e,t)=>{let n=o[s+e]*o[c+e]+o[s+e+1]*o[c+e+1]+o[s+e+2]*o[c+e+2]+o[s+e+3]*o[c+e+3]<0?-1:1,r=t=>o[s+e+t]*(1-a)+o[c+e+t]*a*n;return t.set(r(0),r(1),r(2),r(3)).normalize()};for(let e=0;e<r9.length;e++)t.pos[e].set(l(e*7),l(e*7+1),l(e*7+2)),u(e*7+3,t.rot[e]),d9.uSway.value[e].set(l(fD+e*3),l(fD+e*3+1),l(fD+e*3+2));let d=e=>l(fD+pD+e),f=fD+pD;return n.root.x=d(0),n.root.z=d(1),n.root.heading=d(2),X.uHeadRot.value.set(0,0,0),X.uWag.value.set(0,0),X.uPant.value.set(d(3),d(4)),X.uTongue.value=d(5),X.uBlink.value=d(6),X.uEar.value.set(d(7),d(8)),X.uEarAim.value.set(d(9),d(10)),X.uGaze.value.set(d(11),d(12)),X.uBreath.value=d(13),n.toy.pos.set(d(14),d(15),d(16)),u(f+17,n.toy.rot),n.toy.held=o[s+f+21]>.5,n.toy.flop.set(d(39),d(40),d(41)),n.toy.squeeze=d(42),n.speed=d(22),n.chest=d(23),n.hips=d(24),n.paws.forEach((e,t)=>e.set(d(25+t*3),d(26+t*3),d(27+t*3))),n}},bD=(e,t,n)=>new U(e,t,n),xD=e=>e.toFixed(4),SD=e=>`vec3(${xD(e.x)},${xD(e.y)},${xD(e.z)})`,CD=[.15,.255,.37],wD=[.6,.47,.31],TD=[.62,.33,.035],ED=[.19,.035,.105],eO=[.012,.01,.012],tO=bD(0,.014,.04),nO=[{pivot:tO,axis:bD(0,.35,1),give:.55},{pivot:bD(.022,.04,.054),axis:bD(1,-.45,-.15),give:1.5},{pivot:bD(-.022,.04,.054),axis:bD(-1,-.45,-.15),give:1.5},{pivot:bD(.021,-.012,.026),axis:bD(.42,-.22,1),give:1.3},{pivot:bD(-.021,-.012,.026),axis:bD(-.42,-.22,1),give:1.3},{pivot:bD(.024,-.012,-.044),axis:bD(.75,-.22,-.8),give:1.3},{pivot:bD(-.024,-.012,-.044),axis:bD(-.75,-.22,-.8),give:1.3}];nO.forEach(e=>e.axis.normalize());var rO=`
attribute vec3 aJoint; attribute vec2 aWho; attribute vec3 aPile;
uniform mat3 uTurn; uniform vec4 uToy, uLimb[${nO.length}]; uniform vec3 uFlop, uJaw, uSide; uniform float uSqueeze;
const vec3 GRIP=${SD(tD)}, HEAD=${SD(tO)};
vec3 spin(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void plush(inout vec3 p, inout vec3 n){
  int i=int(aWho.x+.5)-1;
  if(i>=0){ vec4 q=normalize(mix(vec4(0.,0.,0.,1.),uLimb[i],aWho.y)); p=aJoint+spin(q,p-aJoint); n=spin(q,n);
    if(i==1||i==2){ p=HEAD+spin(uLimb[0],p-HEAD); n=spin(uLimb[0],n); } }
  vec3 d=p-GRIP; float a=dot(d,uSide), h=dot(d,uJaw), w=exp(-a*a/.00075);
  p-=uJaw*h*w*uSqueeze; p+=(d-uJaw*h)*(1.-w)*uSqueeze*.26;            // pinched between his teeth, and plumper either side
  float z=p.z-GRIP.z; p+=uFlop*4.2*z*z/(1.+z*z*170.);                  // both ends sag
  p=uToy.xyz+uTurn*p; n=uTurn*n; p.y=max(p.y,.002+.12*max(p.y,0.));    // flattened where he lies
}`,iO=e({adapt:()=>tA,camera:()=>lO,dog:()=>wO,eyeInDogFrame:()=>hk,field:()=>SO,followPose:()=>sk,headBone:()=>mk,headRest:()=>pk,light:()=>EO,pace:()=>Ek,pose:()=>tk,post:()=>uO,render:()=>xk,renderer:()=>sO,resize:()=>vk,scene:()=>cO,setLens:()=>_k,setLight:()=>ek,shadowTarget:()=>ak,sheet:()=>nA,sky:()=>xO,spend:()=>yk,standAt:()=>ik,stats:()=>eA,timeFrame:()=>bk,toy:()=>CO}),aO=17e5,oO=aO,sO=new a7({antialias:!1,powerPreference:`high-performance`});sO.autoClear=!1,sO.info.autoReset=!1,document.body.prepend(sO.domElement);var cO=new _o,lO=new _0(34,1,.08,900),uO=new dT(sO),dO=1024,fO=new Ei(dO,dO,{depthTexture:new vp(dO,dO,w)});fO.depthTexture.minFilter=fO.depthTexture.magFilter=l;var pO=new S0(-.86,.86,.76,-.68,.5,9);pO.layers.set(1),u7.uShadowDepth.value=pO.far-pO.near;var mO=new nd(new Uint8Array([255,255,255,255]),1,1);mO.needsUpdate=!0;var hO=new W,gO=new U,_O=new U,vO=new U,yO=new U,bO=new U(0,.43,-.04);{let e=new Ei(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:_,wrapS:c,wrapT:c,anisotropy:4}),t=new J(new dg(2,2),p7({fragmentShader:xw,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`}));t.frustumCulled=!1,sO.setRenderTarget(e),sO.render(t,new p0),sO.setRenderTarget(null),Sw.uHue.value=e.texture}var xO=function(e){let t=new J(new xp(2,2,2),p7({side:1,depthTest:!1,depthWrite:!1,fragmentShader:cT,vertexShader:`varying vec3 vD; void main(){ vD=(modelMatrix*vec4(position,0.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`})),n=new _o;n.add(t);let r=()=>{let t=new f3(1024,{type:E,generateMipmaps:!0,minFilter:_});return new wv(.1,10,t).update(e,n),t.texture},i=new J(new dg(2,2),p7({depthWrite:!1,depthFunc:3,uniforms:{uInv:{value:new W}},vertexShader:`uniform mat4 uInv; varying vec3 vD;
      void main(){ vec4 w=uInv*vec4(position.xy,1.,1.); vD=w.xyz/w.w-cameraPosition; gl_Position=vec4(position.xy,.999999,1.); }`,fragmentShader:`varying vec3 vD; uniform samplerCube uSky; ${f7}
      void main(){ vec3 d=normalize(vD); vec3 c=textureCube(uSky,d).rgb; float s=dot(d,uSunDir);
        c+=mix(vec3(1.,.86,.62),vec3(1.,.70,.40),uWarm)*(smoothstep(.99982,.9999,s)*42.+pow(max(s,0.),1800.)*3.+pow(max(s,0.),180.)*.35);
        gl_FragColor=vec4(d.y>-.05?mist(c,d,d.y>.02?400.:900.):c,1.); }`}));return i.frustumCulled=!1,i.renderOrder=10,i.onBeforeRender=(e,t,n)=>i.material.uniforms.uInv.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),i.paint=r,i}(sO),SO=function(){let e=new oo,t=function(){let e=new oo;return tT.forEach((t,n)=>{let r=Math.floor(t.n/t.sectors/128)*128,i=new Float32Array(r*t.sectors*4),a=new Uint8Array(r*t.sectors*4);for(let e=0;e<t.sectors;e++)for(let o=0;o<r;o++){let s=Math.sqrt(t.r0**2+(n?vw():vw()**1.35)*(t.r1**2-t.r0**2)),c=(e+vw())/t.sectors*Math.PI*2,l=Math.cos(c)*s,u=Math.sin(c)*s;if(n<3&&vw()<.6){let e=.11+n*.05,t=()=>(vw()-.5)*e*.75;l=(Math.round(l/e)+Math.sin(Math.round(u/e)*7.1)*.35)*e+t(),u=(Math.round(u/e)+Math.sin(Math.round(l/e)*5.3)*.35)*e+t()}let d=(e*r+o)*4;i[d]=l,i[d+1]=u,i[d+2]=bw(l,u);for(let e=0;e<4;e++)a[d+e]=vw()*255}let o=Cw({vertexShader:nT,fragmentShader:iT,side:2,uniforms:{uW:{value:t.w},uH:{value:t.h},uB:{value:rS(i)},uR:{value:rS(a)}}});for(let i=0;i<t.sectors;i++){let a=tS(t.seg,i*r,r),s=(i+.5)/t.sectors*Math.PI*2,c=Math.PI/t.sectors,l=t.sectors===1?0:(t.r0+t.r1)/2,u=new U(Math.cos(s)*l,0,Math.sin(s)*l),d=t.sectors===1?t.r1:Math.hypot(t.r1*Math.cos(c)-l,t.r1*Math.sin(c));u.y=bw(u.x,u.z),a.boundingSphere=new lc(u,Math.max(d,(t.r1-t.r0)/2)+1.5);let f=new J(a,o);f.renderOrder=2+n,f.name=`grass-${n}`,e.add(f)}}),e}(),n=function(){let e=oT(),t=1500,n=new Float32Array(t*4),r=new Float32Array(t);for(let e=0;e<t;){let i=.95+19*vw()**1.5,a=vw()*6.283;for(let o=0,s=1+Math.floor(vw()*6);o<s&&e<t;o++,e++)n.set([Math.cos(a)*i+(vw()-.5)*.7,Math.sin(a)*i+(vw()-.5)*.7,vw(),vw()],e*4),Math.hypot(n[e*4],n[e*4+1])<.85&&(n[e*4]+=1.4),r[e]=bw(n[e*4],n[e*4+1])}e.setAttribute(`aB`,new od(n,4)),e.setAttribute(`aY`,new od(r,1)),e.instanceCount=t;let i=new J(e,Cw({side:2,fragmentShader:iT,vertexShader:aT}));return i.frustumCulled=!1,i.renderOrder=2,i}();return e.add(function(){let e=[],t=[],n=[0];for(let e=.6;e<420;e*=1.11)n.push(e);for(let t of n)for(let n=0;n<=128;n++){let r=n/128*Math.PI*2,i=Math.cos(r)*t,a=Math.sin(r)*t;e.push(i,bw(i,a)-.004,a)}for(let e=0;e<n.length-1;e++)for(let n=0;n<128;n++){let r=e*129+n,i=r+128+1;t.push(r,r+1,i,r+1,i+1,i)}let r=new q;r.setAttribute(`position`,new K(e,3)),r.setIndex(t),r.computeVertexNormals();let i=new J(r,Cw({vertexShader:Ew,fragmentShader:eT,side:2}));return i.renderOrder=6,i}(),t,n,function(){let e=new oo,t=Array.from({length:12},()=>({leaf:[],trunk:[]}));for(let e=0;e<380;e++){let n=e/380*Math.PI*2+(vw()-.5)*.03,r=e%3,i=74+16*Math.sin(n*2+1.9)+9*Math.sin(n*5+.4)+r*7+vw()*5,a=Math.cos(n)*i,o=Math.sin(n)*i,s=bw(a,o),c=r===0&&vw()<.45,l=c?2.6+vw()*2.2:7+vw()*5.5+r*1.6,u=l*(c?.62:.34+vw()*.14),d=vw(),f=t[Math.floor((n/(Math.PI*2)%1+1)%1*12)%12];f.trunk.push(a,s-.3,o,l);let p=Array.from({length:11},()=>{let e=vw()*6.283,t=vw()**.85;return[Math.cos(e)*u*.58*(1-t*.45),l*((c?.02:.1)+t*.72),Math.sin(e)*u*.58*(1-t*.45),u*(.3+vw()*.24)]});for(let e=0;e<(c?200:520);e++){let[t,n,r,i]=p[e%11],c=vw()*2-1,u=vw()*6.283,m=Math.sqrt(1-c*c),h=i*(.66+vw()*.42),g=m*Math.cos(u),_=m*Math.sin(u);f.leaf.push(a+t+g*h,s+n+c*h*.85,o+r+_*h,.29+vw()*.28,g,c*.9+.12,_,d*.6+vw()*.4,(n+c*h)/l,vw())}}let n=Cw({side:2,fragmentShader:iT,vertexShader:`
    attribute vec4 aP, aN; attribute vec2 aQ; varying vec3 vC; ${f7}${Tw}
    void main(){ float a=aQ.y*6.283; vec3 N=normalize(aN.xyz);
      vec3 u=normalize(cross(N,vec3(sin(a),.35,cos(a)))), v=cross(u,N);
      vec3 p=aP.xyz+(u*position.x+v*position.y+N*position.z)*aP.w; p.x+=sin(uTime*1.3+aP.x+aP.y)*.05; p.z+=sin(uTime*1.7+aP.z)*.04;
      vec3 V=normalize(cameraPosition-p);
      vec3 g=mix(vec3(.034,.088,.014), vec3(.125,.2,.026), aN.w);
      float ao=mix(.3,1.,smoothstep(.12,.85,aQ.x))*mix(.6,1.,N.y*.5+.5);
      float ndl=sat(dot(N,uSunDir)*.8+.2), back=pow(sat(dot(-V,uSunDir)),3.);
      vec3 c=g*(uSunCol*ndl*ao+ambient(N)*ao*1.05)+g*vec3(1.4,1.35,.4)*uSunCol*back*.35*ao;
      vC=haze(c,p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`}),r=Cw({fragmentShader:iT,vertexShader:`
    attribute vec4 aP; varying vec3 vC; ${f7}${Tw}
    void main(){ vec3 p=aP.xyz+vec3(position.x*aP.w*.022,position.y*aP.w*.55,position.z*aP.w*.022); vec3 N=normalize(vec3(position.x,0.,position.z));
      vC=haze(vec3(.075,.055,.04)*(uSunCol*sat(dot(N,uSunDir))*.6+ambient(N)*.6),p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`}),i=[],a=[];for(let e=0;e<4;e++){let t=e*1.62,n=Math.cos(t),r=Math.sin(t);i.push(n*.12,r*.12,.12,n*.6-r*.27,r*.6+n*.27,0,n*1.08,r*1.08,-.2,n*.6+r*.27,r*.6-n*.27,0);let o=e*4;a.push(o,o+1,o+3,o+1,o+2,o+3)}let o=new wp(.7,1,1,6,1,!0).translate(0,.5,0);return t.forEach((t,s)=>{let c=(s+.5)/12*Math.PI*2,l=new lc(new U(Math.cos(c)*90,8,Math.sin(c)*90),44),u=new av;u.setAttribute(`position`,new K(i,3)),u.setIndex(a);let d=new ov(new Float32Array(t.leaf),10);u.setAttribute(`aP`,new Sc(d,4,0)),u.setAttribute(`aN`,new Sc(d,4,4)),u.setAttribute(`aQ`,new Sc(d,2,8)),u.instanceCount=t.leaf.length/10,u.boundingSphere=l;let f=new J(u,n);f.renderOrder=7,f.name=`trees`,e.add(f);let p=new av;p.setAttribute(`position`,o.attributes.position),p.setIndex(o.index),p.setAttribute(`aP`,new od(new Float32Array(t.trunk),4)),p.instanceCount=t.trunk.length/4,p.boundingSphere=l;let m=new J(p,r);m.renderOrder=7,e.add(m)}),e}(),sT()),e.plantAt=(e,n)=>{u7.uGrassAt.value.set(e,n),t.position.set(e,bw(e,n),n),t.updateMatrixWorld(!0)},e.pick=e=>{let t=n.geometry.attributes.aB,r=n.geometry.attributes.aY;for(let n=0;n<r.count;n++)e.some(([e,r,i])=>Math.hypot(t.getX(n)-e,t.getY(n)-r)<i)&&r.setX(n,-9);r.needsUpdate=!0},e}(),CO=function(){let e=new oo,{out:t,index:n}=function(){let e={position:[],normal:[],aCol:[],aPile:[],aJoint:[],aWho:[]},t=[],n=(n,{col:r,pile:i,who:a=0,weigh:o=()=>1,gloss:s=0})=>{let c=e.position.length/3,l=n.attributes.position,u=n.attributes.normal,d=n.attributes.uv,f=bD(),p=bD(),m=a?nO[a-1].pivot:bD(0,0,0);for(let t=0;t<l.count;t++)f.fromBufferAttribute(l,t),p.fromBufferAttribute(u,t).normalize(),e.position.push(...f),e.normal.push(...p),e.aCol.push(...typeof r==`function`?r(f,p,d.getY(t)):r),e.aPile.push(...i,s),e.aJoint.push(...m),e.aWho.push(a,o(f));for(let e of n.index.array)t.push(c+e)},r=(e,t,n=null,r=40,i=28)=>{let a=new mg(1,r,i);return a.scale(...t),n&&a.applyQuaternion(n),a.translate(...e),a},i=(e,t,n=28,r=18)=>{let i=[],a=[],o=[],s=[],c=bD(),l=bD(),u=bD(),d=bD(),f=bD(.3,1,.2);for(let s=0;s<=n;s++){let p=s/n;c.copy(e(p)),l.copy(e(Math.min(1,p+.01))).sub(e(Math.max(0,p-.01))).normalize(),u.copy(f).addScaledVector(l,-f.dot(l)).normalize(),d.crossVectors(l,u),f.copy(u);let m=t(p),h=(t(Math.min(1,p+.01))-t(Math.max(0,p-.01)))/e(Math.min(1,p+.01)).distanceTo(e(Math.max(0,p-.01)));for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,n=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(d,Math.sin(t));i.push(...c.clone().addScaledVector(n,m)),a.push(...n.addScaledVector(l,-Math.max(-4,Math.min(4,h))).normalize()),o.push(e/r,p)}}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t;s.push(n,n+1,n+r+1,n+1,n+r+2,n+r+1)}let p=new q;return p.setAttribute(`position`,new K(i,3)),p.setAttribute(`normal`,new K(a,3)),p.setAttribute(`uv`,new K(o,2)),p.setIndex(s),p},a=(e,t=.16)=>Math.sqrt(Math.max(4e-4,1-Math.max(0,(t-e)/t,(e-1+t)/t)**2)),o=[.0085,1],s=[.0016,0],c=[9e-4,0];n(r([0,.001,-.01],[.034,.03,.052],null,64,44),{col:CD,pile:o}),n(r([0,.012,-.066],[.01,.01,.011]),{col:CD,pile:[.007,1]}),n(r([0,.031,.06],[.0255,.0245,.025]),{col:wD,pile:s,who:1}),n(r([0,.0225,.08],[.0175,.014,.015]),{col:wD,pile:s,who:1}),n(r([0,.03,.0925],[.0056,.0036,.003],null,24,18),{col:ED,pile:c,who:1}),n(r([0,.0465,.052],[.0225,.015,.021]),{col:CD,pile:[.0075,1],who:1});for(let e of[1,-1]){n(r([e*.0125,.0355,.0825],[.0036,.0042,.003],null,18,14),{col:eO,pile:[0,0],who:1,gloss:1}),n(i(t=>{let n=1.9-t*5,r=.0135*(1-.5*t);return bD(e*(.0215+.01*t),.0455+Math.sin(n)*r-.004,.05-Math.cos(n)*r)},e=>.0066*(1-.62*e)*a(e,.1),48,14),{col:(e,t,n)=>{let r=.72+.28*Math.min(1,Math.abs(Math.sin(n*28))*2.2);return TD.map(e=>e*r)},pile:c,who:1});let t=nO[e>0?1:2],o=new ai().setFromUnitVectors(bD(0,1,0),t.axis);n(r([...t.pivot.clone().addScaledVector(t.axis,.019)],[.0105,.0215,.0038],o,28,24),{col:(e,t)=>t.z>.25?ED.map(e=>e*1.5):CD,pile:s,who:e>0?2:3});for(let[t,r]of[[e>0?4:5,.052],[e>0?6:7,.05]]){let e=nO[t-1];n(i(t=>e.pivot.clone().addScaledVector(e.axis,r*t),e=>(.0112+.0022*ii.smoothstep(e,.5,.9))*a(e,.22),36,22),{col:(e,t,n)=>n>.66?ED:wD,pile:s,who:t,weigh:t=>ii.smoothstep(t.clone().sub(e.pivot).dot(e.axis)/r,-.15,.55)})}}return{out:e,index:t}}(),r=new W,i={position:3,normal:3,aCol:3,aPile:3,aJoint:3,aWho:2},a={uTurn:{value:new ci},uLimb:{value:nO.map(()=>new wi(0,0,0,1))},uFlop:{value:bD(0,0,0)},uJaw:{value:bD(0,1,0)},uSide:{value:bD(0,0,1)},uSqueeze:{value:0}},o=new q;for(let e in t)o.setAttribute(e,new K(t[e],i[e]));o.setIndex(n);let s=new av;s.index=o.index;for(let e in t)s.setAttribute(e,o.attributes[e]);s.setAttribute(`aShell`,new od(new Float32Array(16).map((e,t)=>t/15),1)),s.instanceCount=16;let c=new J(s,p7({uniforms:a,vertexShader:`attribute float aShell; attribute vec3 aCol; varying vec3 vL, vN, vP, vC, vG; varying float vS; varying mat3 vM; ${f7} ${rO}
      void main(){ vL=position; vS=aShell; vC=aCol; vG=aPile; vec3 p=position+normal*aPile.x*(aShell-.25), n=normal; plush(p,n); vN=n; vP=p; vP.y-=aShell*aShell*aPile.x*.16; vM=uTurn;
        gl_Position=aPile.x<=0.&&aShell>0. ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`varying vec3 vL, vN, vP, vC, vG; varying float vS; varying mat3 vM; ${f7}
      vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
      float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
        return mix(mix(mix(h33(i).x,h33(i+e.yxx).x,f.x),mix(h33(i+e.xyx).x,h33(i+e.yyx).x,f.x),f.y),mix(mix(h33(i+e.xxy).x,h33(i+e.yxy).x,f.x),mix(h33(i+e.xyy).x,h33(i+e.yyy).x,f.x),f.y),f.z); }
      void main(){
        vec3 N=normalize(vN), V=normalize(cameraPosition-vP), alb=vC; float occ, shine=0.;
        if(vG.y>.5){                                                       // fleece: small tight curls, each a coil of yarn
          vec3 q=vL*128., c=floor(q), o=vec3(0.); float best=9.; for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) for(int k=-1;k<=1;k++){ vec3 g=c+vec3(i,j,k), r=g+.5+(h33(g)-.5)*.8-q; float d=dot(r,r); if(d<best){ best=d; o=r; } }
          float r=sqrt(best), coil=.5+.5*sin(r*17.+atan(o.y,o.x+.001)*1.+n3(vL*400.)*3.), top=1.08-r*r*1.25+coil*.10+n3(vL*1100.)*.22-.12;
          if(vS>0.&&vS>top) discard;
          N=normalize(N-vM*o*.95); occ=mix(.30,1.,sat(vS*.75+.25*coil+.1))*mix(.62,1.,smoothstep(.85,.25,r)); alb*=.82+.36*coil*vS; alb=mix(alb,alb*1.25+.02,smoothstep(.55,1.,vS));
        } else if(vG.x>0.){ float s=n3(vL*vec3(2100.)), t=n3(vL*260.); if(vS>0.&&s*.8+t*.25<vS*.8+.1) discard; occ=mix(.62,1.,vS); alb*=.86+.26*t; } // velour and felt
        else { occ=1.; shine=1.; }
        float ground=mix(.35,1.,smoothstep(-.9,.5,N.y+max(vP.y-.06,0.)*8.)), sh=sunThrough(vP,42.,.022,.0022);
        float d=sat(dot(N,uSunDir)*.78+.22), rim=pow(1.-sat(dot(normalize(vN),V)),2.5)*pow(sat(dot(-V,uSunDir)*.6+.4),2.);
        vec3 c=alb*(uSunCol*d*sh*occ+(ambient(N)+fill(N))*occ*ground)+alb*uSunCol*(rim*1.5+.16*sat(dot(-V,uSunDir)))*sh*vS*(1.-shine);
        if(shine>0.){ vec3 R=reflect(-V,N); c+=.30*pow(sat(dot(R,normalize(vec3(.2,1.,.1)+V))),40.)*uSkyAmb*3.+uSunCol*pow(sat(dot(R,uSunDir)),120.)*sh*2.+ambient(R)*.05; }
        gl_FragColor=vec4(mist(c,-V,length(vP-cameraPosition)),1.); }`})),l=new J(o,p7({uniforms:a,vertexShader:`${rO} void main(){ vec3 p=position+normal*aPile.x*.4, n=normal; plush(p,n); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`void main(){ gl_FragColor=vec4(0.); }`}));l.layers.set(1),c.renderOrder=1;for(let t of[c,l])t.frustumCulled=!1,e.add(t);e.visible=!1;let u=new ai,d=bD(0,0,0);return e.show=({pos:t,rot:n,flop:i,squeeze:o},s)=>{e.visible=!0,u7.uToy.value.set(t.x,t.y,t.z,.05),a.uTurn.value.setFromMatrix4(r.makeRotationFromQuaternion(n)),a.uFlop.value.copy(i),a.uSqueeze.value=o,nO.forEach((e,t)=>{u.setFromUnitVectors(e.axis,d.copy(e.axis).addScaledVector(i,e.give).normalize()),a.uLimb.value[t].set(u.x,u.y,u.z,u.w)}),s&&(u.copy(n).invert().multiply(s),a.uJaw.value.set(0,1,0).applyQuaternion(u),a.uSide.value.set(1,0,0).applyQuaternion(u))},e.hide=()=>{e.visible=!1,u7.uToy.value.set(0,-9,0,.05)},e}();cO.add(xO,SO,CO);var wO=await async function(e){let[t,n]=await Promise.all([fS(`dog/dog.json`).then(e=>e.json()),fS(`dog/dog.bin`).then(e=>e.arrayBuffer())]),r=e=>{let r=t.buffers[e];return new oS[r.type](n,r.offset,r.count)},i=new oo,a=e=>(e.frustumCulled=!1,i.add(e),e),o=p7({vertexShader:cS,fragmentShader:lS,uniforms:X}),s=p7({vertexShader:cS,fragmentShader:lS,uniforms:X,side:2}),c=p7({vertexShader:cS,fragmentShader:lS,uniforms:X,defines:{BODY:1}}),u=e=>p7({uniforms:X,defines:e,side:2,fragmentShader:`void main(){ gl_FragColor=vec4(1.); }`,vertexShader:`attribute vec4 aCol, aBone, aWt; ${f7}${m9} void main(){ gTail=aCol.a;
#ifdef TONGUE
 gTail=0.; gJaw=1.; gTongue=aCol.a;
#endif
 vec3 p=position; mat3 R=mat3(1.); rig(p,R); skin(p,R,aBone,aWt); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`}),d=p7({vertexShader:cS,fragmentShader:lS,uniforms:X,defines:{NOSE:1}}),f=p7({vertexShader:cS,fragmentShader:lS,uniforms:X,defines:{TONGUE:1}}),p=u({}),m=u({TONGUE:1}),h={body:c,nose:d,tongue:f,earL:s,earR:s};for(let e of[`body`,`head`,`nose`,`teeth`,`tongue`,`earL`,`earR`]){let t=new q;t.setAttribute(`position`,new ws(r(`${e}.pos`),3)),t.setAttribute(`aNrm`,new ws(r(`${e}.nrm`),4,!0)),t.setAttribute(`aCol`,new ws(r(`${e}.col`),4,!0)),t.setAttribute(`aBone`,new ws(r(`${e}.bone`),4)),t.setAttribute(`aWt`,new ws(r(`${e}.wt`),4,!0)),t.setIndex(new ws(r(`${e}.idx`),1)),a(new J(t,h[e]??o)).renderOrder=1,(e===`body`||e===`tongue`||e.startsWith(`ear`))&&a(new J(t,e===`tongue`?m:p)).layers.set(1)}let g=d7(e)?{}:{BITS:1},_=[];i.share=i.far=1;let v=[],y=new J(new dg(2,2)),b=new p0;y.frustumCulled=!1;for(let[e,n,o,s]of[[`long`,4,1,.3],[`short`,2,1,.06]]){let c={uPts:{value:rS(r(`${e}.pts`))},uCol:{value:rS(r(`${e}.col`))},uNrm:{value:rS(r(`${e}.nrm`))}},u=t.buffers[`${e}.col`].count/4,d=new Ei(2048,Math.ceil(u/2048),{count:4,type:T,format:P,minFilter:l,magFilter:l,depthBuffer:!1});d.textures.forEach((e,t)=>{t?e.type=E:g.BITS&&Object.assign(e,{type:w,format:ae,internalFormat:`RGBA32UI`})}),v.push([d,p7({vertexShader:`void main(){ gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:uS,glslVersion:Cn,defines:e===`long`?{LONG:1,...g}:g,depthTest:!1,depthWrite:!1,uniforms:{...X,...d9,...c,uSkin:{value:rS(r(`${e}.skin`))}}})]),d.textures.forEach((e,t)=>{c[`uPosed${t}`]={value:e}});let f=(e,t)=>p7({vertexShader:dS,fragmentShader:`varying vec3 vC; void main(){ 
#ifdef SHADOW
 gl_FragColor=vec4(1.);
#else
 gl_FragColor=vec4(vC,1.);
#endif
}`,defines:{...e,...g},side:2,uniforms:{...X,...c,uWidth:{value:t}}}),p=a(new J(tS(n,0,u),f({},1)));p.renderOrder=0,p.name=`hair-${e}`;let m=p.geometry.instanceCount;d.scissorTest=!0,_.push(t=>{let n=t.position.distanceTo(aS),r=(1-.3*ii.smoothstep(n,1.1,1.8))*(e===`long`?i.share:1)*ii.lerp(1,i.far,ii.smoothstep(n,1.8,3.4));p.geometry.instanceCount=Math.ceil(m*r),p.material.uniforms.uWidth.value=1/Math.sqrt(r),d.scissor.set(0,0,2048,Math.ceil(u*Math.max(r,s)/2048)+1)}),a(new J(tS(o,0,u*s),f({SHADOW:1},3.6))).layers.set(1)}return function(e){let t=`
    uniform vec3 uC; uniform float uSide, uLid;
    varying vec3 vL, vP, vN; varying mat3 vR;
    ${f7}${m9}
    void main(){
      vec3 l = position; 
      if (uLid > .5) l = rotX(mix(-1.25, .60, uBlink))*l;
      vL = normalize(l);
      mat3 E = rotX(.1)*rotY(uSide*${y7.yaw})*rotX(${-y7.pitch});
      vec3 p = uC + E*l; mat3 R = mat3(1.); gLids = 0.; rig(p, R); skinHead(p, R);
      vR = R*E; vN = vR*vL; vP = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
    }`,n=`
    uniform float uSide, uLid; uniform vec2 uGaze; uniform samplerCube uSky;
    varying vec3 vL, vP, vN; varying mat3 vR;
    ${f7}
    void main(){
      vec3 N = normalize(vN), V = normalize(cameraPosition-vP);
      float sh = sunThrough(vP+N*.004, 60., .012, .002);
      if (uLid > .5) { // short brown fur, darkening to the lash line where the lids meet
        float s = vnoise(vec2(vL.x*70., vL.y*9.))*.6 + vnoise(vec2(vL.x*150.+7., vL.y*16.))*.4;
        vec3 fur = mix(vec3(.034,.021,.016), vec3(.088,.058,.046), s*s*1.3)*mix(1., 1.35, smoothstep(.1,.9,vL.y));
        fur = mix(fur, vec3(.006,.004,.003), smoothstep(-.22, -.36, vL.y + .34*vL.x*vL.x));
        gl_FragColor = vec4(fur*(uSunCol*sat(dot(N,uSunDir)*.8+.2)*sh+ambient(N)+fill(N)), 1.); return;
      }
      float yaw = uGaze.x*.7 + uSide*-.09, pit = uGaze.y + .17; // rests a little high, with a sliver of pale eye below
      vec3 g = normalize(vec3(sin(yaw), sin(pit), cos(yaw)*cos(pit)));
      vec3 l = normalize(vL), v = normalize(transpose(vR)*V);
      // Refract into the eye so the iris sits behind the cornea.
      vec3 q = l - (v - l*dot(v,l)*.35)*.06*smoothstep(.55,1.,dot(l,g));
      vec3 e = q - g*dot(q,g);
      float r = length(e)*1.12;
      vec3 rx = normalize(cross(vec3(0,1,0), g)); float a = atan(e.y, dot(e,rx));
      // Hazel: amber around the pupil, olive brown further out, fine radial fibres.
      float fib = vnoise(vec2(a*11., r*5.))*.5 + vnoise(vec2(a*27.+9., r*11.))*.5;
      vec3 iris = mix(vec3(.140,.080,.034), vec3(.080,.050,.026), smoothstep(.36,.6,r))*(.62+.76*fib);
      if (uSide < 0.) { // his right eye has a pale blue wedge, low and toward the nose
        float w = abs(a + 1.22 + (vnoise(vec2(r*9., a*2.))-.5)*.3);
        iris = mix(iris, vec3(.25,.30,.37)*(.75+.4*fib), smoothstep(.70, .36, w)*smoothstep(.36,.48,r));
      }
      iris = mix(iris, vec3(.022,.013,.009), smoothstep(.57,.69,r));             // soft dark limbal ring
      vec3 c = mix(iris, vec3(.17,.135,.12), smoothstep(.72,.80,r));          // sclera
      c = mix(vec3(.006,.0045,.004), c, smoothstep(.36,.42,r));                // pupil
      // Light pools in the iris opposite the sun; the upper lid shades the top.
      vec3 ls = transpose(vR)*uSunDir;
      float pool = 1.+.45*sat(-dot(normalize(e+1e-4), normalize(ls-g*dot(ls,g)+1e-4)))*smoothstep(.3,.6,r);
      float lid = smoothstep(.70,.24,l.y);
      vec3 col = c*(uSunCol*sat(dot(N,uSunDir)*.8+.2)*sh*pool*.85 + (ambient(N)+fill(N))*1.2)*mix(.32,1.,lid);
      vec3 H = normalize(V+uSunDir), Rf = reflect(-V,N);
      float F = .028+.25*pow(1.-sat(dot(N,V)),4.);
      col += textureCube(uSky, Rf).rgb*F*mix(.1,1.,lid);
      col += uSunCol*pow(sat(dot(N,H)),700.)*6.*sh;
      // Soft window of bright sky, the catchlight that makes eyes look alive.
      vec3 up = normalize(V + vec3(.08*sign(uSunDir.x)+.16*uSide,.25,0.));
      col += uSkyAmb*smoothstep(.983,.992,dot(N,up))*1.1;
      vec3 low = normalize(V - normalize(vec3(.30*sign(uSunDir.x),.42,0.)));   // grass light bouncing back up
      col += uSkyAmb*vec3(.9,1.,.7)*smoothstep(.988,.999,dot(N,low))*.10;
      gl_FragColor = vec4(col,1.);
    }`;for(let r of[1,-1]){let i={value:new U(...S7([r*y7.x,y7.y,y7.z]))},a=(a,o)=>{let s=e(new J(a,p7({vertexShader:t,fragmentShader:n,side:o?2:0,uniforms:{...X,uC:i,uSide:{value:r},uLid:{value:o}}})));s.renderOrder=1};a(new mg(y7.r*h7,40,28),0),a(new mg((y7.r+5e-4*y7.size)*h7,28,14,0,Math.PI*2,0,Math.PI/2),1)}}(a),i.poseFur=t=>{_.forEach(e=>e(t));for(let[t,n]of v)y.material=n,e.setRenderTarget(t),e.render(y,b);e.setRenderTarget(null)},i}(sO);cO.add(wO);var TO={day:{sun:l7.clone(),col:[2.42,2.12,1.68],sky:[.36,.45,.6],ground:[.2,.22,.1],warm:0,mist:[0,2],mistCol:[.62,.62,.62],exposure:1.22},morning:{sun:new U().setFromSphericalCoords(1,ii.degToRad(77.5),ii.degToRad(62)),col:[2.75,1.86,1.05],sky:[.4,.43,.54],ground:[.25,.21,.1],warm:1,mist:[.02,1.7],mistCol:[.66,.58,.52],exposure:1.3}},EO={onDog:1};function ek(e){let t=TO[e];ek.now!==e&&(ek.now=e,l7.copy(t.sun),u7.uSunCol.value.setRGB(...t.col),u7.uSkyAmb.value.setRGB(...t.sky),u7.uGndAmb.value.setRGB(...t.ground),u7.uWarm.value=t.warm,u7.uMist.value.set(...t.mist),u7.uMistCol.value.setRGB(...t.mistCol),uO.exposure=t.exposure,u7.uSky.value=t.cube??=xO.paint())}ek(`day`);var tk=new y9,nk={position:new U,turn:new ai,heading:0},rk=new U(0,1,0);function ik(e=0,t=0,n=0){nk.position.set(e,bw(e,t),t),nk.turn.setFromAxisAngle(rk,n),nk.heading=n,tk.place(nk.position,nk.turn),u7.uDog.value.set(e,t,Math.sin(n),Math.cos(n)),d9.uGround.value=nk.position.y,d9.uStill.value=1,d9.uTilt.value.set(0,0),ak.copy(bO).applyQuaternion(nk.turn).add(nk.position)}var ak=bO.clone(),ok=new U;function sk(e,t=bw,n){let r=tk.pos[a9.pelvis],i=tk.pos[a9.chest];ok.addVectors(r,i).multiplyScalar(.5),u7.uDog.value.set(ok.x+.06*Math.sin(e),ok.z+.06*Math.cos(e),Math.sin(e),Math.cos(e)),nk.position.set(ok.x,t(ok.x,ok.z),ok.z),d9.uTilt.value.set(n?.x??0,n?.z??0),nk.turn.setFromAxisAngle(rk,e),nk.heading=e,d9.uGround.value=nk.position.y,d9.uStill.value=0,ak.copy(ok)}var ck=new U(...S7([0,-.08,.035])),lk=new U,uk=new U,dk=new ai,fk=new U(...m7),pk=fk,mk=a9.head,hk=()=>uk.copy(lO.position).sub(nk.position).applyQuaternion(dk.copy(nk.turn).invert());ik();var gk=1;function _k(e){lO.fov!==e&&(lO.fov=e,lO.updateProjectionMatrix()),u7.uPixel.value=2*Math.tan(ii.degToRad(e/2))/uO.main.height}function vk(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,2),r=Math.min(1,Math.sqrt(oO/(e*t*n*n)));sO.setPixelRatio(n*r*gk),sO.setSize(e,t);let i=sO.getDrawingBufferSize(new H);uO.setSize(i.x,i.y),lO.aspect=e/t,lO.updateProjectionMatrix(),_k(lO.fov)}addEventListener(`resize`,vk),vk(),addEventListener(`orientationchange`,()=>setTimeout(vk,350));function yk(e=aO){oO=e,gk=1,vk()}function bk(e){let t=sO.getContext(),n=new Uint8Array(4),r=()=>{sO.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n)};for(let t=0;t<3;t++)e();r();let i=performance.now();for(let t=0;t<5;t++)e();return r(),(performance.now()-i)/5}function xk(e){u7.uTime.value=e,X.uSunCol.value.copy(u7.uSunCol.value).multiplyScalar(EO.onDog),function(e){let t=X.uBones.value;for(let n=0;n<s9;n++){let r=e.rot[n],i=v9.copy(g9[n]).applyQuaternion(r).sub(e.pos[n]).negate();t[n*2].set(r.x,r.y,r.z,r.w),t[n*2+1].set(.5*(i.x*r.w+i.y*r.z-i.z*r.y),.5*(i.y*r.w+i.z*r.x-i.x*r.z),.5*(i.z*r.w+i.x*r.y-i.y*r.x),-.5*(i.x*r.x+i.y*r.y+i.z*r.z))}_9.forEach(([t,n,r],i)=>{e.point(t,n,v9),d9.uSolidA.value[i].set(v9.x,v9.y,v9.z,o9[i][3]),e.point(t,r,v9),d9.uSolidB.value[i].set(v9.x,v9.y,v9.z,0)})}(tk),tk.point(a9.head,fk,aS),function(){let e=Math.max(0,lk.set(0,0,1).applyQuaternion(tk.rot[a9.chest]).dot(l7));tk.point(a9.head,ck,lk),u7.uChin.value.set(lk.x,lk.y,lk.z,.42*e)}(),sO.info.reset(),wO.poseFur(lO),function(e){pO.position.copy(l7).multiplyScalar(2.5).add(e),pO.lookAt(e),pO.updateMatrixWorld(),pO.matrixWorld.extractBasis(gO,_O,vO);let t=(pO.right-pO.left)/dO,n=(pO.top-pO.bottom)/dO,r=(t,n,r)=>{let i=yO.copy(e).sub(bO).dot(t);pO.position.addScaledVector(t,Math.round(i/n)*n-i+r)};r(gO,t,0),r(_O,n,0),pO.updateMatrixWorld(),u7.uShadowMat.value.copy(hO.makeScale(.5,.5,.5).setPosition(.5,.5,.5)).multiply(pO.projectionMatrix).multiply(pO.matrixWorldInverse)}(ak),u7.uShadowMap.value=mO,sO.setRenderTarget(fO),sO.clear(),sO.render(cO,pO),u7.uShadowMap.value=fO.depthTexture,uO.render(cO,lO,l7,e)}var Sk=0,Ck=0,wk=0,Tk=0,Ek={target:16.666666666666668,slower:null},eA={fps:0,scale:1};function tA(e){let t=e-Sk;if(Sk=e,t>100||e<4e3||(Tk+=t,++wk<45))return;let n=Tk/wk;eA.fps=1e3/n,Tk=wk=0,(Ck=n>Ek.target*1.06?Ck+1:0)>=2&&Ek.slower?.(n)?Ck=0:Ck>=2&&gk>.5&&(gk*=.92,Ck=0,vk()),eA.scale=gk}function nA(e,t=4,n=480,r=.88){let i=sO.domElement,a=Math.round(n*i.height/i.width),o=document.createElement(`canvas`);o.width=t*n,o.height=Math.ceil(e.length/t)*a;let s=o.getContext(`2d`);return s.imageSmoothingQuality=`high`,s.font=`14px sans-serif`,s.fillStyle=`#ff0`,e.forEach((e,r)=>{let o=e(),c=r%t*n,l=Math.floor(r/t)*a;s.drawImage(i,c,l,n,a),o!==void 0&&s.fillText(o,c+6,l+16)}),o.toDataURL(`image/jpeg`,r)}var rA=14,iA=512,aA=400,{clamp:oA}=ii,sA=class{constructor(e,t=[0,0]){this.renderer=e,this.center=t,this.n=0,this.target=new Ei(iA,iA,{type:E,depthBuffer:!1});let n=new av,r=new dg(2,2);n.index=r.index,n.setAttribute(`position`,r.attributes.position),this.a=new od(new Float32Array(aA*4),4),this.b=new od(new Float32Array(aA*4),4),n.setAttribute(`aA`,this.a),n.setAttribute(`aB`,this.b),this.geometry=n,this.mesh=new J(n,new r_({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,vertexShader:`attribute vec4 aA, aB; varying vec2 vQ; varying vec4 vB; varying float vH;
        void main(){ vQ=position.xy; vB=aB; vH=aB.w; float c=cos(aB.w), s=sin(aB.w); vec2 q=position.xy*aA.zw; // x across him, y along him
          vec2 p=aA.xy+vec2(c*q.x+s*q.y,-s*q.x+c*q.y); gl_Position=vec4(p,0.,1.); }`,fragmentShader:`varying vec2 vQ; varying vec4 vB; varying float vH;
        void main(){ float r=length(vQ); if(r>1.) discard; float w=smoothstep(1.,.35,r), c=cos(vH), s=sin(vH);
          vec2 out1=vec2(c*vQ.x+s*vQ.y,-s*vQ.x+c*vQ.y)*smoothstep(1.,.7,r)*abs(vB.z)*.7;   // edges lean outward
          gl_FragColor=vec4(vB.xy*w+out1, vB.z*w, 1.); }`})),this.mesh.frustumCulled=!1,this.scene=new _o,this.scene.add(this.mesh),this.cam=new p0}begin(e=this.center[0],t=this.center[1]){let n=rA/iA;this.n=0,this.center=[Math.round(e/n)*n,Math.round(t/n)*n]}add(e,t,n,r,i,a,o=0,s=0){if(this.n>=aA)return;let c=2/rA,l=this.n++*4;this.a.array.set([(e-this.center[0])*c,(t-this.center[1])*c,n*c,r*c],l),this.b.array.set([o,s,a,i],l)}draw(e={x:0,z:0}){this.a.needsUpdate=this.b.needsUpdate=!0,this.geometry.instanceCount=this.n;let t=this.renderer;t.setRenderTarget(this.target),t.clear(),t.render(this.scene,this.cam),t.setRenderTarget(null),u7.uTread.value=this.target.texture,u7.uTreadAt.value.set(this.center[0]-e.x,this.center[1]-e.z,rA)}off(){u7.uTreadAt.value.z=0}},cA=e=>.62*Math.exp(-e/7)+.38*Math.exp(-e*3.2)*Math.cos(e*13),lA=class extends sA{constructor(e,t,n){super(e,n),this.perf=t,this.beds=this.#e(),this.paw={pos:new U},this.was={pos:new U}}#e(){let e=[],t=this.perf;for(let n=0;n<=t.seconds;n+=.1)for(let[r,i]of t.low(n).entries()){if(i.press<.03)continue;let t=e.find(e=>e.i===r&&Math.hypot(e.x-i.x,e.z-i.z)<.12);t||e.push(t={i:r,x:i.x,z:i.z,h:i.h,log:[]}),t.log.push([n,i.press])}return e}update(e,t,n=[]){this.n=0;for(let e of n)this.add(...e);for(let t of this.beds){let n=0;for(let[r,i]of t.log)r<=e&&(n=Math.max(n,i*Math.exp(-Math.max(0,e-r-.1)/9)));n>.02&&this.add(t.x,t.z,t.i?.25:.24,t.i?.34:.36,t.h,n*.8)}this.perf.steps.forEach((t,n)=>{for(let n=0;n<t.length;n++){let r=t[n],i=t[n+1];if(e<r.t1-.04)break;let a=i?i.t0:1e9,o=oA((e-r.t1+.04)/.06,0,1)*(e<a?1:cA(e-a));Math.abs(o)>.02&&this.add(r.pos.x+Math.sin(r.yaw)*.012,r.pos.z+Math.cos(r.yaw)*.012,.055,.072,r.yaw,.85*o)}dD(t,e,this.paw,!0),dD(t,e-1/60,this.was,!0);let r=(this.paw.pos.x-this.was.pos.x)*60,i=(this.paw.pos.z-this.was.pos.z)*60,a=Math.hypot(r,i);if(a>.1){let e=Math.min(1,a/2.5)*.9/a;this.add(this.paw.pos.x+r*.012,this.paw.pos.z+i*.012,.075,.1,Math.atan2(r,i),.18*Math.min(1,a),r*e,i*e)}});for(let t of this.perf.tail(e))if(t.y<.13){let e=.5*oA((.13-t.y)/.06,0,1),n=oA(Math.hypot(t.vx,t.vz),.01,9);this.add(t.x,t.z,.09,.09,0,e,t.vx/n*e*Math.min(1,n),t.vz/n*e*Math.min(1,n))}t&&t.pos.y<.12&&this.add(t.pos.x,t.pos.z,.125,.125,0,.74*oA((.12-t.pos.y)/.08,0,1)),this.draw()}},{lerp:uA,smoothstep:dA,degToRad:fA}=ii,pA=(e=0,t=0,n=0)=>new U(e,t,n),mA=e=>(e=Math.min(1,Math.max(0,e)))*e*e*(e*(e*6-15)+10),hA=(e,t)=>[e.x+Math.sin(e.heading)*t,e.z+Math.cos(e.heading)*t],gA=(e,t,n,r)=>pA(e.x+Math.sin(fA(t))*n,r,e.z+Math.cos(fA(t))*n),_A={x:-.9,z:2.4,heading:fA(160)},vA=pA(.87,eD,-4.17),yA=fA(188),bA={x:.1,z:1.9,heading:fA(14)},xA=gA(bA,16,1.75,.5),{clamp:SA,lerp:CA,smoothstep:wA}=ii,TA=Math.PI*2,EA=(e=0,t=0,n=0)=>new U(e,t,n),ej=(e,t,n)=>wA(n,e,t),tj=e=>e-TA*Math.round(e/TA),nj=e=>e*e*e*(e*(e*6-15)+10),rj=(e,t,n,r=n)=>e+SA(t-e,-r,n),ij=1/60,aj={walk:1.05,trot:2.6,run:7.2,back:-.55},oj=1.3,sj=3.1,cj=10.5,lj=e=>e>3.2?sj:e>1.5?oj:0,uj=e=>ej(3.3,4.6,e),dj=[.48,.61,0,.13];function fj(e,t){let n=wE(e),r=uj(e);return n9.forEach((e,i)=>{t[i]=CA(n[e],dj[i],r)}),t}var pj=TT.stand,mj=e=>({...pj,...e}),hj=[pj,mj({np:.24,hdp:.08,tl:.75,tc:.1}),mj({np:.16,hdp:.02,tl:1.25,tc:.15,cy:.432,hy:.424}),mj({np:.5,hdp:.06,nl:1.03,tl:1.3,tc:-.05,cy:.412,hy:.408,cz:.055})],gj=[[[0,0,0,0,.4],[.2,.05,.15,1,.5],[.48,.14,.18,.95,.25],[.78,.19,.07,.3,-.05],[1,.16,0,0,-.1]],[[0,-.16,0,0,.7],[.2,-.27,.05,.15,.85],[.5,-.17,.14,.75,.6],[.8,.06,.13,.7,.2],[1,.13,.05,.2,0]]];function _j(e,t,n){let r=0;for(;r<e.length-2&&t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=e[r-1]??i,s=e[r+2]??a,c=a[0]-i[0],l=SA((t-i[0])/c,0,1),u=l*l,d=u*l,f=(a[n]-o[n])/(a[0]-o[0])*c,p=(s[n]-i[n])/(s[0]-i[0])*c;return i[n]*(2*d-3*u+1)+f*(d-2*u+l)+a[n]*(3*u-2*d)+p*(d-u)}var vj=EA(...S7([0,.01,.06])),yj=[`x`,`y`,`z`,`heading`,`ground`,`tiltX`,`tiltZ`,`speed`,`high`,`jaw`,`swing`,`tongue`,`lid`,`earL`,`earR`,`aimL`,`aimR`,`gazeX`,`gazeY`,`breath`,`seat`,`bend`],bj=Object.fromEntries(yj.map((e,t)=>[e,r9.length*10+t])),xj=r9.length*10+yj.length,Sj=class{constructor({ground:e,slope:t,block:n=()=>null,deep:r=()=>0}){this.deepAt=r,this.ground=e,this.slope=t,this.block=n,this.pose=new y9,this.now=new Float64Array(xj),this.was=new Float64Array(xj),this.place(0,0,0)}place(e,t,n){Object.assign(this,{x:e,z:t,heading:n,v:0,spin:0,held:0,phase:0,going:!1,air:null,squat:0,crouch:0,wish:0,t:0,idle:0,seat:0,heat:0,airy:0,wagging:.3,open:0,turning:0,woof:9,deep:this.deepAt(e,t),Y:this.ground(e,t)}),this.prints=[],this.falls=fj(0,[]),this.order=[],this.paws=n9.map(()=>aE()),this.events=[],this.smooth=new hD(2.6,1,CT.length),CT.forEach((e,t)=>{this.smooth.x[t]=pj[e]}),this.head=new hD(1.4,.92,2),this.tail=new hD(1.9,.42,2),this.push=new hD(2.6,1),this.dip=new hD(2.7,.5,2),this.coat=new gD,this.clocks={breath:0,pant:0,wag:0,blink:2,blinkAt:-9,look:1.5},this.look={yaw:0,pitch:0,eye:!1},this.legs=n9.map((e,t)=>{let r=this.#i(t,0,0,0),i={down:!0,pos:this.#t(r.x,r.z,EA()),yaw:n,x:r.x,z:r.z,u:0,T:0,dur:0,fx:0,fz:0,y0:0,curl0:0,pitch0:0,turn0:0,lift:0};return this.#r(i),i});for(let e=0;e<60;e++)this.step({});this.was.set(this.now),this.events.length=0}bark(e=1){this.woof=0,this.loud=e,this.idle=0,this.#e(`bark`,e,{x:this.x+Math.sin(this.heading)*.4,z:this.z+Math.cos(this.heading)*.4})}#e(e,t=1,n=this){this.events.push({type:e,gain:t,x:n.x,z:n.z,speed:Math.abs(this.v),deep:this.deep,at:this.t})}#t(e,t,n){let r=Math.cos(this.heading),i=Math.sin(this.heading);return n.set(this.x+r*e+i*t,0,this.z-i*e+r*t),n.y=this.ground(n.x,n.z),n}#n(e){let t=Math.cos(this.heading),n=Math.sin(this.heading),r=e.x-this.x,i=e.z-this.z;return{x:t*r-n*i,z:n*r+t*i}}#r(e){this.prints.push(e.print={x:e.pos.x,z:e.pos.z,yaw:e.yaw,at:this.t,left:null})}#i(e,t,n,r,i=Math.abs(t)){let a=e<2,o=e%2?-1:1,s=SA(i/2,0,1),c=uj(i),l=this.seat?nj(this.seat):0,u=TT.sit,d=a?`f`:`b`,f=e=>CA(pj[d+e],u[d+e],l),p=o*CA(f(`x`),CA(a?.052:.058,a?.05:.074,c),s),m=f(`z`)+o*f(`s`)*(1-s)+CA((a?-.035:.015)*s,a?-.105:.085,c),h=n*r/2,g=Math.cos(h),_=Math.sin(h);return{x:g*p+_*(m- -.09),z:-.09-_*p+g*(m- -.09)+t*r/2}}#a(e,t,n){let r=this.legs[e],i=this.#n(r.pos),a=this.paws[e];Object.assign(r,{down:!1,u:0,T:t,dur:t,fx:i.x,fz:i.z,y0:Math.max(0,r.pos.y-this.ground(r.pos.x,r.pos.z)),curl0:a.curl,pitch0:a.pitch,turn0:tj(r.yaw-this.heading),lift:n*(1+.45*this.deep)}),r.print&&=(r.print.left=this.t,null)}#o(e){let t=this.legs[e];t.down=!0,t.pos.y=this.ground(t.pos.x,t.pos.z),this.#r(t)}step({forward:e=0,turn:t=0,back:n=!1,jump:r=!1,eye:i=null,most:a=1/0}){let o=ij;this.t+=o,this.was.set(this.now);let s=e>0||n||t!==0||r;this.idle=s?0:this.idle+o;let c=this.seat;this.seat=SA(c+(this.idle>9&&!this.going?+o:-.03968253968253968),0,1),c<.8&&this.seat>=.8&&this.#e(`sit`,.55),c===1&&this.seat<1&&this.#e(`rise`,.7);let l=this.seat<.4,u=0;e>0&&l?(this.held+=o,u=Math.min(a,(e=>e<oj?aj.walk:e<sj?aj.trot:aj.run)(this.held)*CA(.6,1,e))):(this.held=Math.min(this.held,lj(this.v)),n&&this.v<.15&&(u=aj.back)),this.deep+=(this.deepAt(this.x+Math.sin(this.heading)*.3,this.z+Math.cos(this.heading)*.3)-this.deep)*(1-Math.exp(-.06666666666666667));let d=this.deep;u>0&&(u*=1-.15*d*SA(u/4,.3,1));let f=this.v,p=Math.abs(this.v);this.air||(this.v=rj(this.v,u,(this.v<1.2?2.6:this.v<2.7?1.9:2.8)*o,(n?7:CA(2.4,4.6,SA(p/7,0,1)))*o));let m=this.v,h=Math.abs(m),g=xE(h),_=uj(h),v=t!==0&&h<.2&&!u&&l,y=(l?t:0)*(v?2.1:CA(2.1,1.35,SA(h/7,0,1)))*(m<-.1?-.6:1)*(this.air?.35:1);this.spin+=(y-this.spin)*(1-Math.exp(-.13333333333333333)),this.turning+=(t-this.turning)*(1-Math.exp(-.1));let b=-.09,x=this.heading;this.heading+=this.spin*o,this.x+=(Math.sin(x)-Math.sin(this.heading))*b+Math.sin(this.heading)*m*o,this.z+=(Math.cos(x)-Math.cos(this.heading))*b+Math.cos(this.heading)*m*o;for(let e of[.42,-.1]){let t=Math.sin(this.heading),n=Math.cos(this.heading),r=this.block(this.x+t*e,this.z+n*e,e>0?.1:.17);if(!r)continue;let i=-(t*r.x+n*r.z)*Math.sign(m||1),a=Math.min(r.gap,.05+h*o);this.x+=r.x*a,this.z+=r.z*a,i>.2&&(this.v*=1-Math.min(1,i*i*o*14),this.held=Math.min(this.held,lj(this.v)))}if(r?this.wish=.14:this.wish-=o,this.wish>0&&!this.air&&!this.crouch&&l&&(this.wish=0,this.crouch=h>1.5?.085:.15),this.crouch>0&&(this.crouch-=o)<=0){this.crouch=0;let e=CA(.42,.74,SA(h/7,0,1));this.air={t:0,vy:Math.sqrt(2*cj*e)},this.#e(`leap`,CA(.6,1,SA(h/6,0,1))),this.legs.forEach(e=>{let t=this.#n(e.pos);e.fx=t.x,e.fz=t.z,e.y0=Math.max(0,e.pos.y-this.Y),e.down=!1,e.print&&=(e.print.left=this.t,null)})}let S=0,C=0,w=this.ground(this.x,this.z);if(this.air){let e=this.air;e.t+=o,e.vy-=cj*o,this.Y+=e.vy*o;let t=(e.vy+Math.sqrt(Math.max(0,e.vy*e.vy+2*cj*Math.max(0,this.Y-w))))/cj;S=SA(e.t/(e.t+t),0,1),this.Y<=w&&e.vy<0&&(C=-e.vy,this.air=null,this.Y=w,this.#e(`land`,SA(C/3.9,.4,1.1)))}else this.Y=w;this.squat=rj(this.squat,+!!this.crouch,o/.09,o/.12),this.airy=rj(this.airy,+!!this.air,o/.09,o/.12);let T=u!==0||h>.07;T&&!this.going&&(this.phase=m<0||u<0?.6:.1),this.going=T;let E=Math.max(h,.3)/(e=>CA(SE(e),.55+.245*e,uj(e)))(h),D=(e=>CA(CE(e),CA(.36,.25,ej(4,7,e)),uj(e)))(h),O=this.falls;this.going&&!this.air&&(this.phase+=E*o),fj(h,this.order).forEach((e,t)=>{O[t]=this.air||!this.going?e:rj(O[t],e,.22*E*o,.9*E*o)}),C&&(this.phase=Math.floor(this.phase)+1+O[0],this.dip.v[0]-=C*.62,this.dip.v[1]-=C*.4,this.legs.forEach((e,t)=>{let n=this.#n(e.pos);e.fx=n.x,e.fz=n.z,t===0||t===1&&!(_>.5)?this.#o(t):this.#a(t,t<2?.05:.1,.02)})),this.air?this.legs.forEach((e,t)=>this.#c(e,t,S)):this.#s(E,D,O,v,C);let k={},A=SA(h/.5,0,1),j=nj(this.seat);CT.forEach((e,t)=>{let[n,r,i,a]=hj;k[e]=this.smooth.step(t,CA(CA(CA(CA(n[e],r[e],A),i[e],g),a[e],_),TT.sit[e],j),o)});let M=A*(1-this.airy)*(m<0?.6:1),N=this.phase*TA,P=CE(h)/2*TA,F=e=>Math.cos(N-e*TA),ee=(e,t,n)=>M*CA(CA(e,t,g),n,_),I=ee(.0055*Math.cos(2*(N-.32*TA)),-.0125*Math.cos(2*(N-P)-.35),.03*F(.7));k.cy+=ee(.0055*Math.cos(2*(N-.07*TA)),-.0135*Math.cos(2*(N-P)),.032*F(.14)),k.hy+=I,k.pw+=ee(.075,.045,0)*Math.cos(N-P+Math.PI)+M*_*.03*F(.1),k.cw+=-ee(.05,.035,0)*Math.cos(N-P+Math.PI+CA(.6,0,g))+M*_*.03*F(.6),k.pr+=ee(.055,.025,.03)*Math.sin(N-.1*TA),k.cr+=-ee(.04,.02,.02)*Math.sin(N-.1*TA),k.hx+=ee(.01,.004,0)*Math.sin(N),k.cx+=-ee(.007,.003,0)*Math.sin(N),k.np+=ee(.045*Math.cos(2*(N-.07*TA)+.6),.03*Math.cos(2*(N-P)-.8),.075*F(.6)),k.cp+=ee(0,.016*Math.cos(2*(N-P)+.9),.1*F(.93));let te=M*_*F(.93);k.arch+=.03*te,k.len-=.04*te,k.pp-=.24*te,k.cz+=.012*te,k.np-=d*CA(.1*A,.3,_),k.hdp+=d*CA(.03*A,.12,_),k.cy+=d*M*(.004+_*.014*F(.14)),k.hy+=d*M*(.003+_*.013*F(.7));let ne=SA(h>.3?this.spin/h:this.spin*.9,-2.2,2.2)*(v?.8:A)*(m<0?-1:1),re=SA(m*this.spin/9.8,-.3,.3)*.8;k.cw+=ne*.1,k.pw-=ne*.09,k.cr-=re,k.pr-=re,k.nw+=ne*.16+this.turning*.14,k.hdw+=ne*.2+this.turning*.24;let ie=this.push.step(0,SA((m-f)/o,-5,5),o);k.cz+=ie*.006,k.cy-=Math.max(-ie,0)*.005,k.hy-=Math.max(ie,0)*.005;let ae=nj(this.squat);if(k.cy-=.035*ae,k.hy-=.075*ae,k.arch+=.015*ae,k.np-=.15*ae,this.airy){let e=this.airy,t=this.air?_j([[0,.055],[.3,.045],[.62,-.015],[1,-.065]],S,1):-.03;k.cy+=e*(t+.015),k.hy+=e*(.02-t),k.np+=e*(.1-t),k.hdp+=e*.05,k.tl+=e*.35*(this.air?CA(-.5,1,S):0),k.arch+=e*.016*Math.sin(Math.PI*S)}let oe=this.dip.step(0,0,o),se=this.dip.step(1,0,o);k.cy+=Math.max(oe,-.12),k.hy+=Math.max(se,-.1),k.np-=oe*1.6;let ce=Math.sin(this.heading),le=Math.cos(this.heading),ue=1-this.airy,de=this.slope(this.x+ce*b,this.z+le*b);k.cy+=(this.ground(this.x+ce*.1,this.z+le*.1)-w)*ue,k.hy+=(this.ground(this.x-ce*.27,this.z-le*.27)-w)*ue;let fe=(de.x*le-de.z*ce)*ue;k.cr+=fe*.3,k.pr+=fe*.35;let pe=this.clocks;this.heat=SA(this.heat+o*(_>.5?1/9:g>.5?1/45:-1/14),0,1);let me=Math.max(this.heat,_*.55);this.open=rj(this.open,+(me>.22),o*2.4);let he=ej(.15,.7,this.heat)*(1-.6*_),ge=pe.pant;pe.breath+=CA(.3,.7,this.heat)*o,pe.pant+=(3.1+(this.air?0:_)*1.4*Math.sin(TA*(this.phase-.82-pe.pant)))*o;let _e=Math.floor(pe.pant*2+.5);if(!this.air&&_e>Math.floor(ge*2+.5)){let e=CA(he,ej(.03,.4,this.heat),_);e>.04&&this.#e(_e%2?`in`:`out`,e,{x:this.x+Math.sin(this.heading)*.35,z:this.z+Math.cos(this.heading)*.35})}let ve=Math.sin(pe.breath*TA),ye=Math.sin(pe.pant*TA)*he;if(k.np+=ve*.007+ye*.004,k.hdp+=ve*.004,k.cy+=ve*.0012,!this.going&&!v&&(pe.look-=o)<0){let e=Math.random();pe.look=1.2+Math.random()*2.6,this.look=e<.4?{yaw:0,pitch:0,eye:!0}:e<.65?{yaw:0,pitch:0}:{yaw:(Math.random()-.5)*1.8,pitch:(Math.random()-.6)*.3}}let be=this.look.yaw,xe=this.look.pitch,Se=this.pose.point(a9.head,vj,EA());this.look.eye&&i&&(be=tj(Math.atan2(i.x-Se.x,i.z-Se.z)-this.heading),xe=-Math.atan2(i.y-Se.y,Math.hypot(i.x-Se.x,i.z-Se.z))*.8);let Ce=1-SA(A+ +!!v,0,1);be=SA(be,-1.25,1.25),xe=SA(xe,-.5,.5),this.head.w=CA(1.1,2.4,A)*TA;let we=this.head.step(0,k.hdw+be*Ce,o),Te=this.head.step(1,k.hdp+xe*Ce,o),Ee=we-k.hdw;k.nw+=Ee*.52,k.cw+=Ee*.06,k.np+=(Te-k.hdp)*.3,k.hdw=we,k.hdp=Te,k.hdr-=Ee*.06;let et=this.woof+=o,tt=et<.4?this.loud*ej(0,.055,et)*(1-ej(.1,.27,et)):0,nt=et<.5?this.loud*ej(.01,.09,et)*(1-ej(.13,.42,et)):0;k.np-=.24*nt,k.hdp-=.13*nt,k.cz+=.014*nt,k.cy+=.01*nt,k.hy-=.008*nt,this.wagging=rj(this.wagging,this.going?.12:this.look.eye||this.seat>.5?1:.25,o*1.2),pe.wag+=CA(2.1,2.9,this.wagging)*o;let rt=this.tail.step(0,SA(-this.spin*.14,-.5,.5),o),it=this.tail.step(1,SA(I*-7-(this.air?this.air.vy*.05:0),-.3,.3),o),at=this.wagging;this.pose.tailWave=[0,1,2,3,4].map(e=>[.2,.24,.26,.24,.2][e]*at*Math.sin(pe.wag*TA-e*.55)+rt*[.2,.25,.3,.3,.3][e]+A*.03*Math.sin(N-e*.5)+.012*Math.sin(this.t*.9+e)),k.tl+=it,k.pw+=at*.075*Math.sin(pe.wag*TA+.7)*(1-A),k.hx+=at*.006*Math.sin(pe.wag*TA+.7)*(1-A),uE(k,{x:this.x,y:this.Y,z:this.z,heading:this.heading},this.paws,this.pose);let ot=.08*(1-A)+.05*g*(1-_),st=CA(.2*(1-A),-.75,_);this.coat.step(this.pose,this.heading,[ot,ot],[st,st],o),(pe.blink-=o)<0&&(pe.blinkAt=this.t,pe.blink=1.6+Math.random()*3.2);let ct=(this.t-pe.blinkAt)/.15,L=ct>0&&ct<1.4?ct<.4?ej(0,.4,ct):1-ej(.5,1.4,ct):0,lt=this.now;for(let e=0;e<r9.length;e++){let t=this.pose.pos[e],n=this.pose.rot[e],r=e*10;lt[r]=t.x,lt[r+1]=t.y,lt[r+2]=t.z,lt[r+3]=n.x,lt[r+4]=n.y,lt[r+5]=n.z,lt[r+6]=n.w;for(let t=0;t<3;t++)lt[r+7+t]=this.coat.sway[e*3+t]}let ut=nj(this.open),dt=this.coat.ears,R={x:this.x,y:this.Y,z:this.z,heading:this.heading,ground:w,tiltX:de.x,tiltZ:de.z,speed:m,high:this.Y-w,jaw:CA(CA(l9,0,ut),.1,tt)+ye*.03*(1-tt),swing:ye*-.05,tongue:ej(.3,1,ut),lid:Math.max(L,.12*_),earL:dt[0],earR:dt[1],aimL:dt[2],aimR:dt[3],gazeX:SA((k.hdw-we+be*Ce+(k.hdw+be*Ce-we))*.5+this.turning*.12,-.34,.34)/.7,gazeY:0,breath:ve*.026+ye*.012,seat:this.seat,bend:this.turning};for(let e of yj)lt[bj[e]]=R[e];this.strain=this.pose.strain,(this.prints.length>240||this.t-(this.prints[0]?.left??this.t)>18)&&this.prints.shift()}#s(e,t,n,r,i){let a=ij,o=this.v,s=Math.abs(o),c=xE(s),l=uj(s),u=CA(.36,.3,c),d=t/e,f=[];if(!this.going){let e=this.legs.map((e,t)=>{let n=this.#i(t,0,this.spin,.2),r=this.#n(e.pos);return e.down?Math.hypot(n.x-r.x,n.z-r.z):-1});for(let t of[0,1,2,3].sort((t,n)=>e[n]-e[t]))e[t]>(r?.05:.024)&&this.legs.every((e,n)=>e.down||n===3-t||n===t)&&f.every(e=>e===3-t)&&f.push(t)}this.legs.forEach((c,p)=>{let m=this.paws[p],h=(e=>e-Math.floor(e))(this.phase-n[p]),g=(1-h)/e,_=1;this.going?(c.down&&o>.2?this.#i(p,0,0,0,s).z-this.#n(c.pos).z-s*d*.62-.05:0)>0?this.#a(p,Math.max(.13,Math.min(g,.2)),CA(.05,.1,l)):c.down?h>=t&&g<=u&&g>.05?this.#a(p,g,CA(CA(.042,.085,SA(s/2,0,1)),p<2?.115:.1,l)):_=Math.max(0,t-h)/e+Math.max(0,(1-Math.max(h,t))/e-u):i||(c.T=h>=t?g:Math.min(c.T-a,.1)):c.down?f.includes(p)&&this.#a(p,r?.17:.21,.035):i||(c.T=Math.min(c.T-a,.22));let v=SA(s/1.5,0,1),y=CA(.2,.42,v);if(c.down){let e=CA(.08,.13,v)*CA(1,.45,l);m.pos.copy(c.pos),m.yaw=c.yaw,m.curl=0,m.down=1,m.pitch=this.going?y*ej(e,0,_):0,i&&(m.pitch=0);return}c.u+=(1-c.u)*Math.min(1,a/Math.max(c.T,1e-4));let b=c.T<=a*.5?1:c.u,x=this.going?this.#i(p,o,this.spin,d):this.#i(p,0,this.spin,.2),S=-o*c.dur*CA(.2,.34,l),C=b*b,w=C*b,T=nj(b);if(c.x=CA(c.fx,x.x,T),c.z=c.fz*(2*w-3*C+1)+S*(w-2*C+b)+x.z*(3*C-2*w)+S*(w-C),this.#t(c.x,c.z,c.pos),c.yaw=this.heading+c.turn0*(1-T),b>=1){this.#o(p),this.#e(`step`,s<.4?.22:CA(CA(.35,.6,SA(s/2,0,1)),1,l),c.pos),m.pos.copy(c.pos),m.yaw=c.yaw,m.curl=m.pitch=0,m.down=1;return}let E=SA(c.lift/.06,0,1.3)*SA(Math.hypot(x.x-c.fx,x.z-c.fz)/.1,.4,1),D=Math.sin(Math.PI*b**.78)**1.25;c.pos.y+=c.lift*D+c.y0*(1-T),m.pos.copy(c.pos),m.yaw=c.yaw,m.down=0,m.pitch=Math.max(c.pitch0*(1-ej(0,.25,b)),0)+E*.75*Math.sin(Math.PI*SA(b/.72,0,1))-.16*E*ej(.6,.86,b)*(1-ej(.93,1,b)),m.curl=c.curl0*(1-ej(0,.3,b))+E*CA(.68,p<2?.85:.55,l)*Math.sin(Math.PI*SA(b/.85,0,1))**1.3})}#c(e,t,n){let r=t<2,i=gj[+!r],a=this.paws[t],o=this.air.t,s=1-ej(0,r?.1:.16,o),c=t%2?-1:1,l=c*(r?.02:-.02),u=(r?pj.fz:pj.bz)+_j(i,n,1)+l;e.x=CA(c*(r?.062:.072),e.fx,s),e.z=CA(u,Math.max(e.fz-this.v*o*.5,-.62),s),this.#t(e.x,e.z,e.pos);let d=e.pos.y;e.pos.y=Math.max(d,this.Y+CA(_j(i,n,2),e.y0,s)),e.yaw=this.heading,a.pos.copy(e.pos),a.yaw=e.yaw,a.down=0,a.curl=CA(_j(i,n,3),a.curl,s*.8),a.pitch=CA(_j(i,n,4),a.pitch,s*.8)}show(e,t,n,r=this.shown??={}){let i=this.was,a=this.now,o=t=>i[t]+(a[t]-i[t])*e;for(let r=0;r<r9.length;r++){let s=r*10,c=i[s+3]*a[s+3]+i[s+4]*a[s+4]+i[s+5]*a[s+5]+i[s+6]*a[s+6]<0?-1:1,l=t=>i[s+t]*(1-e)+a[s+t]*e*c;t.pos[r].set(o(s)-n.x,o(s+1),o(s+2)-n.z),t.rot[r].set(l(3),l(4),l(5),l(6)).normalize(),d9.uSway.value[r].set(o(s+7),o(s+8),o(s+9))}for(let e of yj)r[e]=o(bj[e]);return X.uHeadRot.value.set(0,0,0),X.uWag.value.set(0,0),X.uPant.value.set(r.jaw,r.swing),X.uTongue.value=r.tongue,X.uBlink.value=r.lid,X.uEar.value.set(r.earL,r.earR),X.uEarAim.value.set(r.aimL,r.aimR),X.uGaze.value.set(r.gazeX,r.gazeY),X.uBreath.value=r.breath,r}},{clamp:Cj,lerp:wj,smoothstep:Tj}=ii,{sin:Ej,cos:eM,hypot:tM,abs:nM,max:rM,min:iM,PI:aM}=Math,oM=e=>e-aM*2*Math.round(e/(aM*2)),sM=(e,t)=>1-Math.exp(-e*t),cM=(e,t,n,r=n)=>e+Cj(t-e,-r,n),lM={x:2840,z:2360,heading:2.29},Q={x:lM.x+16,z:lM.z-14,r:5.2,posts:10},uM=ew(lM.x-Ej(lM.heading)*(CC.half+2.2),lM.z-eM(lM.heading)*(CC.half+2.2),lM.heading),dM={ewe:{points:100,top:5,nerve:1,size:1},lamb:{points:150,top:5.3,nerve:1.1,size:.6},black:{points:300,top:5.7,nerve:1.3,size:1.07}},fM=[`ewe`,`ewe`,`ewe`,`ewe`,`ewe`,`ewe`,`ewe`,`lamb`,`lamb`,`black`],pM=fM.length,mM=10,hM=4,gM=300,_M=5,vM=[[`Gold`,4e3],[`Silver`,2800],[`Bronze`,0]],yM=46;function bM(e,t,n,r){return{kind:e,...dM[e],x:t,z:n,y:vS(t,n),heading:r()*aM*2,v:0,spin:0,fear:0,drive:0,up:0,vy:0,phase:r(),home:!1,far:0,luck:r(),mother:null,down:1,graze:!0,look:0,call:0,watch:0,to:null,next:1+r()*5,bleat:2+r()*9,tilt:{x:0,z:0},since:0}}var xM=class{constructor({block:e=()=>null}={}){this.trees=e,this.sheep=[],this.events=[],this.on=!1,this.posts=Array.from({length:Q.posts},(e,t)=>{let n=(t+.5)/Q.posts*aM*2;return{x:Q.x+Ej(n)*Q.r,z:Q.z+eM(n)*Q.r,r:.05}}),this.posts.push({x:Q.x,z:Q.z,r:.08})}begin(e=Math.random){this.on=!0,this.events.length=0,this.sheep=[],this.quiet=.6,this.again=0,this.line=[],this.time=0,this.running=!1,this.tally={score:0,home:0,time:0,times:0,until:0,best:0,barks:0,parts:{sheep:0,together:0,barks:0,time:0},done:!1,rosette:null};let t=Ej(lM.heading),n=eM(lM.heading),r=(e()-.5)*1.6,i=e()*aM*2,a=0;fM.forEach((o,s)=>{if(s===0){let i=bM(o,lM.x+t*8.5+n*r,lM.z+n*8.5-t*r,e);return i.heading=lM.heading+aM/2+(e()-.5),this.sheep.push(i)}if(o===`lamb`){let t=this.sheep[++a];for(let n=0;n<40;n++){let r=e()*aM*2,i=t.x+Ej(r)*1.5,a=t.z+eM(r)*1.5;if(n<39&&!this.#e(i,a))continue;let s=bM(o,i,a,e);s.mother=t,this.sheep.push(s);break}return}i+=aM*2*.382;let c=null;for(let t=0;t<400&&!c;t++){let n=iM(1,t/200),r=i+(e()-.5)*(.5+5.7*n),a=o===`black`?yM-e()*5:wj(15,39,Math.sqrt(e())),s=lM.x+Ej(r)*a,l=lM.z+eM(r)*a;tM(s-Q.x,l-Q.z)>Q.r+9&&this.#e(s,l)&&this.#t(s,l)&&this.sheep.every(e=>tM(e.x-s,e.z-l)>9*(1-n*.7))&&(c=[s,l])}this.sheep.push(bM(o,...c??[lM.x+t*14-n*s*2,lM.z+n*14+t*s*2],e))});for(let e of this.sheep)e.far=tM(e.x-Q.x,e.z-Q.z)}end(){this.on=!1,this.sheep=[],this.events.length=0,this.line=[]}#e(e,t){for(let[n,r]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])if(xS(e+n,t+r)>.03)return!1;return!this.trees(e,t,1.8)&&!pw(uM,e,t,2.5)}#t(e,t){let n=0;for(let r=1;r<24;r++){let i=wj(e,Q.x,r/24),a=wj(t,Q.z,r/24);if(pw(uM,i,a,1.2))return!1;n+=xS(i,a)}return n/23<.14}block(e,t,n,r=!1){let i=this.trees(e,t,n);if(!this.on)return i;let a=(r,a)=>{let o=e-r.x,s=t-r.z,c=tM(o,s),l=a+n-c;l>0&&(!i||l>i.gap)&&(i={gap:l,x:o/(c||1),z:s/(c||1)})};if(tM(e-Q.x,t-Q.z)<Q.r+1)for(let e of this.posts)a(e,e.r);let o=(r?dw:pw)(uM,e,t,n);if(o&&(!i||o.gap>i.gap)&&(i=o),r)for(let e of this.sheep)e.up<.3&&a(e,.27*e.size);return i}pace(e){let t=1/0;if(!this.on)return t;for(let n of this.sheep){if(n.home)continue;let r=n.x-e.x,i=n.z-e.z,a=tM(r,i),o=nM(oM(Math.atan2(r,i)-e.heading));a<9&&o<.62&&(t=iM(t,wj(wj(1.2,3.5,Tj(a,1,3.2)),7.2,Tj(a,4.5,9))+3.7*Tj(o,.35,.62)))}return t}step(e){if(!this.on)return;this.time+=ij;let t=this.tally;this.running&&!t.done&&(t.time+=ij),this.time>.7&&this.time-.016666666666666666<=.7&&this.events.push({type:`whistle`}),this.#r(e);for(let t of this.sheep)this.#o(t,e);for(let e of this.sheep)this.#c(e);t.times&&t.time>t.until&&(t.times=0)}#n(e){let t=Q.x-e.x,n=Q.z-e.z,r=tM(t,n),i=Ej(e.heading),a=eM(e.heading);return r<Q.r+.6?[]:this.sheep.filter(o=>{if(o.home)return!1;let s=o.x-e.x,c=o.z-e.z,l=tM(s,c),u=(s*t+c*n)/r,d=nM(s*n-c*t)/r;return u>.7&&u<iM(9.5,r)&&d<.6+u*.26&&(s*i+c*a)/l>.6})}#r(e){let t=this.line.length;if(this.line=this.#n(e),this.quiet-=ij,this.line.length&&!t&&(this.quiet=iM(this.quiet,.12)),this.again>0&&(this.again-=.016666666666666666)<=0&&e.bark(.85),!this.line.length||this.quiet>0||e.air||!this.running)return;e.bark(),Math.random()<.4&&(this.again=.27),this.quiet=1.7+Math.random()*.9;let n=this.tally,r=0;for(let e of this.sheep){if(e.home)continue;let t=this.line.includes(e),n=!t&&this.line.some(t=>tM(t.x-e.x,t.z-e.z)<3.5);if(!t&&!n)continue;e.drive=t?1.5:1,e.to=null,e.up<=0&&t&&(e.vy=(e.kind===`lamb`?1.9:1.1)*(.8+Math.random()*.4));let i=tM(e.x-Q.x,e.z-Q.z);t&&e.far-i>hM&&(e.far=i,r++)}r&&(n.barks+=r,this.#i(`barks`,r*mM),this.events.push({type:`sent`,points:r*mM,x:this.line[0].x,z:this.line[0].z,y:this.line[0].y+1.2}))}#i(e,t){let n=this.tally;n.parts[e]+=t,n.score+=t}#a(e){let t=this.tally;if(e.home=!0,e.since=this.time,e.drive=0,e.to=null,e.next=.8+Math.random(),t.home++,t.times=t.times&&t.time<=t.until?iM(5,t.times+1):1,t.until=t.time+10,t.best=rM(t.best,t.times),this.#i(`sheep`,e.points),this.#i(`together`,e.points*(t.times-1)),this.events.push({type:`home`,kind:e.kind,points:e.points*t.times,times:t.times,left:pM-t.home,x:e.x,z:e.z,y:e.y+1.2}),!(t.home<pM)){t.done=!0,this.#i(`time`,rM(0,Math.ceil(gM-t.time))*_M),t.rosette=vM.find(([,e])=>t.score>=e)[0],this.events.push({type:`done`});for(let e of this.sheep)e.next=Math.random()*.6}}#o(e,t){let n=ij,r=e.x-t.x,i=e.z-t.z,a=tM(r,i)||.01,o=Cj(nM(t.v)/7,0,1),s=Q.x-e.x,c=Q.z-e.z,l=tM(s,c)||.01,u=(Ej(t.heading)*r+eM(t.heading)*i)/a*Math.sign(t.v||1),d=wj(4.2,8.2,o)*e.nerve*(1-.35*t.deep)*(e.home?.42:1),f=(1-Tj(a,d*.26,d))*wj(.5,1,Tj(u,-.4,.5));e.fear+=(f-e.fear)*sM(f>e.fear?9:1.3,n),e.drive=rM(0,e.drive-n),e.watch=+(!e.home&&a<d*1.9);let p=0,m=0,h=(e,t,n)=>{p+=e*n,m+=t*n},g=0;if(e.fear>.05||e.drive>0){h(r/a,i/a,1.5*f+.2),e.to=null,e.next=1.5+Math.random()*3;let t=0,n=0,o=0,u=0,d=0;for(let r of this.sheep){if(r===e||r.home!==e.home)continue;let i=r.x-e.x,a=r.z-e.z;tM(i,a)>11||(t+=i,n+=a,o+=Ej(r.heading)*r.v,u+=eM(r.heading)*r.v,d++)}if(d){let e=tM(t,n)/d;e>.01&&h(t/d/e,n/d/e,.55*iM(1,e/3)),h(o/d/5,u/d/5,.4)}if(e.home||h(s/l,c/l,e.drive>0?2.1:(l<13?.6:.2)+1.6*Tj(tM(e.x-lM.x,e.z-lM.z),51,66)),e.kind===`black`&&!e.home&&e.drive<=0){let t=.75*Ej(this.time*1.9+e.luck*9)*e.fear;h(i/a,-r/a,t)}g=wj(.6,e.top,e.fear**1.1),e.drive>0&&(g=rM(g,e.top*.76))}else this.#s(e,a,h,e=>{g=e});e.home&&l>Q.r-1.5&&h(s/l,c/l,3*Tj(l,Q.r-1.5,Q.r-.5));for(let t of this.sheep){if(t===e)continue;let n=e.x-t.x,r=e.z-t.z,i=tM(n,r)||.01,a=.62*(e.size+t.size);i<a&&h(n/i,r/i,1.7*(1-i/a))}let _=tM(p,m);if(_>.01&&g>0){let t=p/_,n=m/_,r=this.block(e.x+t*1.1,e.z+n*1.1,.4);if(r){let e=Math.sign(t*r.z-n*r.x)||1;h(r.x+r.z*e*.8,r.z-r.x*e*.8,1.6*_)}let i=e.x+t*1.8,a=e.z+n*1.8,o=xS(i,a);if(o>.05){let t=xS(i+.8,a)-xS(i-.8,a),n=xS(i,a+.8)-xS(i,a-.8),r=tM(t,n)||1;h(-t/r,-n/r,(e.drive>0?.15:wj(1.3,.5,e.fear))*_*iM(1,o*2.5))}_=tM(p,m)}let v=_>.02&&g>0?oM(Math.atan2(p,m)-e.heading):0,y=wj(1.6,5.2,rM(e.fear,e.drive>0?.8:0));nM(v)>1&&(g*=.45),e.spin+=(Cj(v*5,-y,y)-e.spin)*sM(12,n),e.want=g;let b=e.v<.5&&e.fear<.05&&!e.watch&&e.drive<=0;e.call=rM(0,e.call-n/.8),e.down+=((b&&e.graze&&!e.call?1:0)-e.down)*sM(b?2.2:7,n);let x=e.watch&&e.v<1?Cj(oM(Math.atan2(-r,-i)-e.heading),-1.1,1.1):Cj(e.spin*.15,-.4,.4);e.look+=(x-e.look)*sM(5,n),(e.bleat-=n)<0&&(e.bleat=(e.kind===`lamb`?5:8)+Math.random()*13,e.call=1,this.events.push({type:e.kind===`lamb`?`maa`:`baa`,x:e.x,z:e.z,rate:(e.kind===`black`?.84:.93)+e.luck*.16}))}#s(e,t,n,r){if((e.next-=.016666666666666666)<0){if(this.tally.done&&e.up<=0&&Math.random()<.7){e.vy=1.5+Math.random()*(e.kind===`lamb`?1.3:.8),e.next=.5+Math.random()*1.6,e.graze=!1;return}e.next=2.5+Math.random()*7,e.graze=Math.random()<.8;let t=Math.random()*aM*2,n=.8+Math.random()*2.2,r=e.mother;e.to=e.home?{x:Q.x+Ej(t)*n*1.35,z:Q.z+eM(t)*n*1.35}:r&&!r.home?{x:r.x+Ej(t)*1.3,z:r.z+eM(t)*1.3}:Math.random()<.6&&tM(e.x+Ej(t)*n-lM.x,e.z+eM(t)*n-lM.z)<48?{x:e.x+Ej(t)*n,z:e.z+eM(t)*n}:null}if(!e.to)return;let i=e.to.x-e.x,a=e.to.z-e.z,o=tM(i,a);o<.35?e.to=null:(n(i/o,a/o,1),r(e.home&&this.time-e.since<4?1.3:e.kind===`lamb`?.8:.5))}#c(e){let t=ij;e.v=cM(e.v,e.want,(e.v<2?5:7)*t,5.5*t),e.up<=0&&(e.heading+=e.spin*t);let n=1-.3*xS(e.x,e.z);e.x+=Ej(e.heading)*e.v*n*t,e.z+=eM(e.heading)*e.v*n*t;let r=this.block(e.x,e.z,.26*e.size);r&&(e.x+=r.x*r.gap,e.z+=r.z*r.gap);for(let t of this.sheep){if(t===e)continue;let n=e.x-t.x,r=e.z-t.z,i=tM(n,r)||.01,a=.3*(e.size+t.size)-i;if(a>0){let o=a*.25;e.x+=n/i*o,e.z+=r/i*o,t.x-=n/i*o,t.z-=r/i*o}}let i=e.x-Q.x,a=e.z-Q.z,o=tM(i,a);if(e.home){let t=Q.r-.45;o>t&&(e.x-=i/o*(o-t)*.2,e.z-=a/o*(o-t)*.2)}else o<Q.r-.1&&this.#a(e);let s=e.phase;e.up<=0&&(e.phase+=e.v/(e=>.62+.27*e)(e.v)/e.size*t),e.v>1.2&&Math.floor(e.phase*2)!==Math.floor(s*2)&&this.events.push({type:`hoof`,x:e.x,z:e.z,gain:e.size*wj(.4,1,e.v/5)}),(e.vy||e.up>0)&&(e.up+=e.vy*t,e.vy-=9.8*t,e.up<=0&&(e.up=e.vy=0,this.events.push({type:`hoof`,x:e.x,z:e.z,gain:e.size}))),e.y=vS(e.x,e.z);let c=yS(e.x,e.z,.4);e.tilt.x=c.x,e.tilt.z=c.z}},{lerp:SM,smoothstep:CM}=ii,wM=23,TM=()=>(wM=wM*16807%0x7fffffff)/0x7fffffff,EM=860,eN={size:320,res:1024,step:10},tN={...wS,...aC,uHue:{value:null},uShade:{value:null},uShadeAt:{value:new U(0,0,1/eN.size)},uCentre:{value:new H},uSee:{value:new H},uCast:{value:null},uCastAt:{value:new U},uRing:{value:new wi},uLog:{value:new wi},uLogSun:{value:new wi}},nN=e=>Cw({...e,defines:{ENDLESS:1,...e.defines},uniforms:{...tN,...e.uniforms}}),rN=class{constructor({size:e,near:t=0,far:n,kinds:r,mat:i,order:a,tall:o,grows:s}){this.grows=s,this.size=e,this.near=t,this.far=n,this.kinds=r,this.tall=o,this.group=new oo,this.across=Math.ceil(2*n/e)+1,this.slots=Array.from({length:this.across**2},()=>{let e=new J(r[0],i);return e.renderOrder=a,this.group.add(e),e});let c=e*Math.SQRT1_2;for(let t of r)t.boundingSphere=new lc(new U,c+e*.12+o)}thin(e){this.full??=this.kinds.map(e=>e.instanceCount),this.kinds.forEach((t,n)=>{t.instanceCount=Math.ceil(this.full[n]*e)});let t=this.slots[0].material.uniforms.uW;t&&(this.wide??=t.value,t.value=this.wide*e**-.45)}update(e,t){let{size:n,across:r}=this,i=Math.floor((e-this.far)/n),a=Math.floor((t-this.far)/n);for(let o=i;o<i+r;o++)for(let i=a;i<a+r;i++){let a=this.slots[(o%r+r)%r*r+(i%r+r)%r],s=(o+.5)*n,c=(i+.5)*n,l=Math.abs(s-e),u=Math.abs(c-t),d=n/2;a.visible=Math.hypot(Math.max(0,l-d),Math.max(0,u-d))<this.far&&Math.hypot(l+d,u+d)>this.near*.78,a.visible&&((a.i!==o||a.j!==i)&&(a.i=o,a.j=i,a.lie=vS(s,c),a.geometry=this.kinds[Math.floor(tC(o,i,7)*this.kinds.length)],a.bare=this.grows?!this.grows(s,c,n):!1),a.bare?a.visible=!1:a.position.set(s-Z.x,a.lie,c-Z.z))}}},iN=[{dense:1450,share:.24,stout:1.05,near:0,far:3.6,size:1.8,seg:3,w:.0062,h:.125,tuft:.11},{dense:700,share:.36,stout:1.05,near:3.6,far:8,size:4,seg:2,w:.0092,h:.155,tuft:.16},{dense:180,share:.72,stout:.95,near:8,far:17,size:8,seg:1,w:.018,h:.17,tuft:.21},{dense:38,share:1,near:17,far:38,size:17,seg:1,w:.041,h:.22},{dense:5.2,share:1,near:38,far:95,size:40,seg:1,w:.12,h:.32}],aN=[{dense:20,near:0,far:18,size:5,seg:7,w:.0068},{dense:4,near:18,far:58,size:14.5,seg:3,w:.015}].map(e=>({...e,h:1,share:1,defines:{SEEDS:1},grows:(e,t,n)=>{for(let r of[-.5,-.17,.17,.5])for(let i of[-.5,-.17,.17,.5])if(xS(e+r*n,t+i*n)>.01)return!0;return!1}})),oN=430,sN=[{near:0,far:24,leaves:4200,size:[.115,.115]},{near:24,far:110,leaves:760,size:[.28,.24]},{near:110,far:oN,leaves:105,size:[.8,.62]}],cN=[{H:9.2,W:3.3,low:.26},{H:11,W:3.6,low:.3},{H:7.6,W:3.4,low:.25},{H:10,W:2.7,low:.22},{H:2.3,W:1.35,low:0,shrub:!0},{H:1.6,W:1.2,low:0,shrub:!0}];function lN({H:e,W:t,low:n,shrub:r}){let i=(e,t,n)=>new U(e,t,n),a=[],o=r?9:15;for(let i=0;i<o;i++){let s=r?TM()*.6+.12:SM(n+.1,.9,((i+TM())/o)**.9),c=i*2.4+TM(),l=r?.62:Math.sin(Math.PI*Math.min(1,Math.max(.12,(s-n+.12)/(1.12-n))))**.7;a.push([Math.cos(c)*t*.62*l*(.45+TM()*.55),e*s,Math.sin(c)*t*.62*l*(.45+TM()*.55),t*(.3+TM()*.2)])}let s=[];for(let e=0;e<4;e++){let t=e*1.62,n=Math.cos(t),r=Math.sin(t);s.push([n*.12,r*.12,.12],[n*.6-r*.27,r*.6+n*.27,0],[n*1.08,r*1.08,-.2],[n*.6+r*.27,r*.6-n*.27,0])}let c=({leaves:t,size:n})=>{let c=r?Math.round(t*.36):t,l=r?.62:1,u=[],d=[],f=[],p=[],m=[],h=[],g=i(),_=i(),v=i();for(let t=0;t<c;t++){let[r,c,y,b]=a[t%o],x=TM()*2-1,S=TM()*6.283,C=Math.sqrt(1-x*x),w=b*(.62+TM()*.46),T=(n[0]+TM()*n[1])*l;v.set(C*Math.cos(S),x*.9+.12,C*Math.sin(S)).normalize();let E=TM()*6.283,D=TM(),O=u.length/3,k=r+v.x*w,A=Math.max(c+x*w*.85,.1),j=y+v.z*w;g.crossVectors(v,i(Math.sin(E),.35,Math.cos(E))).normalize(),_.crossVectors(g,v);for(let[t,n,r]of s)u.push(k,A,j),d.push((g.x*t+_.x*n+v.x*r)*T,(g.y*t+_.y*n+v.y*r)*T,(g.z*t+_.z*n+v.z*r)*T),f.push(v.x,v.y,v.z),p.push(A/e,D);for(let e=0;e<4;e++){let e=TM();for(let t=0;t<4;t++)m.push(Math.min(1,(w/b-.62)/.4),e+(t===2?.25:t===0?-.2:0))}for(let e=0;e<4;e++){let t=O+e*4;h.push(t,t+1,t+3,t+1,t+2,t+3)}}return{position:[u,3],aOff:[d,3],aNrm:[f,3],aQ:[p,2],aLeaf:[m,2],idx:h}},l=(n,o)=>{let s=[],c=[],l=[],u=i(0,1,0),d=(e,t,r,a=0)=>{let o=s.length/3,d=e.length;e.forEach((o,l)=>{let f=l/(d-1),p=e[Math.min(d-1,l+1)].clone().sub(e[Math.max(0,l-1)]).normalize(),m=i().crossVectors(p,Math.abs(p.y)>.9?i(1,0,0):u).normalize(),h=i().crossVectors(p,m);for(let e=0;e<=n;e++){let i=e/n*Math.PI*2,l=SM(t,r,f)*(1+a*Math.exp(-f*14)*(1+.35*Math.sin(i*3))),u=m.clone().multiplyScalar(Math.cos(i)).addScaledVector(h,Math.sin(i));s.push(o.x+u.x*l,o.y+u.y*l,o.z+u.z*l),c.push(u.x,u.y,u.z)}});for(let e=0;e<d-1;e++)for(let t=0;t<n;t++){let r=o+e*(n+1)+t,i=r+n+1;l.push(r,r+1,i,r+1,i+1,i)}},f=r?.03:e*.021,p=n=>i(Math.sin(n*2.6+e)*e*.018,n*e*.82,Math.sin(n*3.3+t)*e*.018).sub(i(Math.sin(e)*e*.018*(1-n),.25*(1-n),Math.sin(t)*e*.018*(1-n)));return r||d(Array.from({length:o?11:4},(e,t,n=o?10:3)=>p(t/n)),f,f*.2,o?.7:.2),a.slice(0,o).forEach(([t,n,a])=>{let o=r?0:Math.max(.16,(n/e-.17)/.82),s=r?i(0,-.05,0):p(o),c=i(t*.85,n,a*.85),l=s.clone().lerp(c,.5);l.y-=r?0:e*.022,d([s,l,c],f*(r?.9:.42),f*.12)}),{position:[s,3],aNrm:[c,3],idx:l}},u=({idx:e,...t})=>{let n=new av;for(let e in t)n.setAttribute(e,new K(...t[e]));return n.setIndex(e),n.instanceCount=0,n};return sN.map((e,t)=>[u(c(e)),u([()=>l(9,o),()=>l(6,r?3:7),()=>l(4,0)][t]())])}var uN=(e,t,n)=>{let{along:r,across:i}=tw(e,t,n);return Math.abs(r)<13&&Math.abs(i)<5.5},dN=(e,t)=>Math.hypot(e-Q.x,t-Q.z)>12&&!uN(uM,e,t)&&!uw(e,t).some(({h:n})=>uN(n,e,t)),fN=72,pN=8,mN=class{constructor(e){this.group=new oo,this.chunks=new Map,this.renderer=e,this.shadeAt=null;let t=`vec3 spun(vec3 v){ float c=cos(aSpin.x), s=sin(aSpin.x); return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z); }`,n=(e,n)=>nN({side:2,fragmentShader:iT,uniforms:{uBand:{value:new H(e.near,e.far)}},vertexShader:`
      attribute vec4 aTree; attribute vec2 aSpin, aQ, aLeaf; attribute vec3 aOff, aNrm; uniform vec2 uCentre, uBand, uSee; varying vec3 vC; ${f7}${Tw}${t}
      void main(){
        vec3 c0=aTree.xyz+spun(position)*aTree.w; float R=distance(aTree.xz,uCentre), late=mix(.80,.94,aQ.y);
        float grow=smoothstep(uBand.y*(late+.06),uBand.y*late,R)*(uBand.x>0.?smoothstep(uBand.x*late,uBand.x*(late+.06),R):1.);
        vec3 to=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition, q=c0-cameraPosition; float along=clamp(dot(q,to)/dot(to,to),0.,1.);
        grow*=smoothstep(.45,1.15,length(q-to*along));                              // nothing hangs between the lens and him
        if(grow<=0.){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
        vec3 N=spun(aNrm), p=c0+spun(aOff)*aTree.w*grow; p.x+=sin(uTime*1.3+c0.x+c0.y)*.035; p.z+=sin(uTime*1.7+c0.z)*.03; p.y+=sin(uTime*2.3+c0.x*3.+c0.z*2.)*.012;
        vec3 V=normalize(cameraPosition-p);
        float tone=sat(aSpin.y*.5+aQ.y*.25+aLeaf.y*.3); vec3 g=mix(vec3(.040,.098,.014), vec3(.150,.225,.028), tone); g=mix(g,g*vec3(1.5,1.12,.75),smoothstep(.75,1.,aSpin.y)*.8);
        float ao=mix(.42,1.,smoothstep(.12,.85,aQ.x))*mix(.55,1.,N.y*.5+.5)*mix(.55,1.05,aLeaf.x);
        float ndl=sat(dot(N,uSunDir)*.8+.2), back=pow(sat(dot(-V,uSunDir)),3.);
        vec3 c=g*(uSunCol*ndl*ao+ambient(N)*ao*1.05)+g*vec3(1.4,1.35,.4)*uSunCol*(back*.35+.07*sat(-dot(N,uSunDir)))*ao;
        vC=haze(c,p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`}),r=nN({side:2,vertexShader:`
      attribute vec4 aTree; attribute vec2 aSpin; attribute vec3 aNrm; uniform vec2 uCentre; varying vec3 vP, vN, vL; ${t}
      void main(){ vL=position*aTree.w+vec3(aSpin.y*40.,0.,0.); vN=spun(aNrm); vP=aTree.xyz+spun(position)*aTree.w*smoothstep(${(oN*.9).toFixed(1)},${(oN*.8).toFixed(1)},distance(aTree.xz,uCentre));   // gone by the time its leaves are
      gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`varying vec3 vP, vN, vL; uniform vec2 uSee; ${f7}${Tw}
      void main(){ vec3 V=cameraPosition-vP; float d=length(V); if(d<.55) discard;
        { vec3 to=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(-V,to)/dot(to,to),0.,.92), o=length(-V-to*k); if(o<.5&&k>0.&&k<.9&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))>smoothstep(.28,.5,o)+.12) discard; } vec3 N=normalize(vN);
        float a=atan(vN.z,vN.x), ridge=vnoise(vec2(a*7.,vL.y*2.6+vL.x))*.6+vnoise(vec2(a*17.,vL.y*7.))*.4, near=smoothstep(40.,8.,d);
        vec3 c=mix(vec3(.10,.076,.054), mix(vec3(.034,.026,.020),vec3(.185,.150,.112),smoothstep(.22,.74,ridge)), near); c=mix(c,c*vec3(.7,1.05,.45),sat(.55-vL.y*.5)*near*.7);   // mossy at the foot
        N=normalize(N+(ridge-.5)*near*.5*vec3(-vN.z,0.,vN.x));
        gl_FragColor=vec4(haze(c*(uSunCol*sat(dot(N,uSunDir))*mix(.18,.62,smoothstep(3.2,1.2,vL.y))+ambient(N)*.8*mix(.55,1.,sat(vL.y*1.5+.2))),vP),1.); }`}),i=sN.map(n);this.sets=cN.map(e=>lN(e).map(([e,t],n)=>{let a=new od(new Float32Array(3600),4),o=new od(new Float32Array(1800),2);return a.setUsage(hn),o.setUsage(hn),{tree:a,spin:o,parts:[[e,i[n]],[t,r]].map(([e,t])=>{e.setAttribute(`aTree`,a),e.setAttribute(`aSpin`,o);let n=new J(e,t);return n.frustumCulled=!1,n.renderOrder=5,this.group.add(n),n}),n:0}})),this.#t()}chunk(e,t){let n=`${e},${t}`,r=this.chunks.get(n);if(r)return r;let i=fN/pN,a=[];for(let n=0;n<i;n++)for(let r=0;r<i;r++){let o=e*i+n,s=t*i+r,c=(o+.12+tC(o,s,1)*.76)*pN,l=(s+.12+tC(o,s,2)*.76)*pN,u=iC(c,l),d=tC(o,s,3),f=u*(1-u)*4,p=d<u*.62+.004,m=!p&&tC(o,s,4)<.006+f*.34;if(!p&&!m||Math.hypot(c-rw.x,l-rw.z)<16||!dN(c,l))continue;let h=p?Math.floor(tC(o,s,5)*4):4+Math.floor(tC(o,s,5)*2),g=cN[h],_=.72+tC(o,s,6)*.55;a.push({x:c,z:l,y:vS(c,l)-.03,kind:h,scale:_,spin:tC(o,s,8)*6.283,hue:tC(o,s,9),solid:g.shrub?g.W*_*.62:g.H*_*.024,H:g.H*_,W:g.W*_,low:g.low})}let o=(e+.5)*fN,s=(t+.5)*fN;return r={x:o,z:s,i:e,j:t,y:vS(o,s),trees:a},this.chunks.set(n,r),r}around(e,t,n,r){for(let i=Math.floor((e-n)/fN);i<=Math.floor((e+n)/fN);i++)for(let e=Math.floor((t-n)/fN);e<=Math.floor((t+n)/fN);e++)r(this.chunk(i,e))}update(e,t,n){if(this.chunks.size>500)for(let[n,r]of this.chunks)Math.hypot(r.x-e,r.z-t)>574&&this.chunks.delete(n);for(let e of this.sets.flat())e.n=0;let r=new lc,i=(e,t)=>{let n=this.sets[e.kind][t],r=n.n;if(r>=900)return;n.n++;let i=n.tree.array,a=n.spin.array;i[r*4]=e.x-Z.x,i[r*4+1]=e.y,i[r*4+2]=e.z-Z.z,i[r*4+3]=e.scale,a[r*2]=e.spin,a[r*2+1]=e.hue};this.around(e,t,oN,a=>{if(a.trees.length&&(r.center.set(a.x-Z.x,a.y+4,a.z-Z.z),r.radius=64,n.intersectsSphere(r)))for(let o of a.trees){let a=Math.hypot(o.x-e,o.z-t);a>oN||(r.center.set(o.x-Z.x,o.y+o.H/2,o.z-Z.z),r.radius=o.H*.62+1,n.intersectsSphere(r)&&sN.forEach((e,t)=>{a<e.far*1.01&&a>e.near*.79&&!(cN[o.kind].shrub&&a>240)&&i(o,t)}))}});for(let e of this.sets.flat())for(let t of e.parts)t.geometry.instanceCount=e.n,t.visible=e.n>0;for(let e of this.sets.flat())if(e.n)for(let t of[e.tree,e.spin])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*t.itemSize),t.needsUpdate=!0;this.#n(e,t)}#e(e){let t=Math.hypot(l7.x,l7.z),n=-l7.x/t,r=-l7.z/t,i=t/l7.y,a=e.H*(e.low||.02),o=(a+e.H*.97)/2,s=(e.H*.97-a)/2;return{x:e.x+n*o*i,z:e.z+r*o*i,sx:n,sz:r,long:s*i+e.W*.35,wide:e.W*.95,stem:a*i+1}}#t(){this.shadeRT=new Ei(eN.res,eN.res,{format:I,depthBuffer:!1}),tN.uShade.value=this.shadeRT.texture;let e=new av,t=new dg(2,2);e.index=t.index,e.setAttribute(`position`,t.attributes.position),this.sa=new od(new Float32Array(5600),4),this.sb=new od(new Float32Array(5600),4),e.setAttribute(`aA`,this.sa),e.setAttribute(`aB`,this.sb);let n=new J(e,p7({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`attribute vec4 aA, aB; varying vec2 vQ, vW; varying float vStem; void main(){ vQ=position.xy; vStem=aB.z; vec2 l=vec2(position.x*aA.w,position.y*aA.z); vW=l+aB.w; gl_Position=vec4(aA.xy+vec2(aB.y*l.x+aB.x*l.y,-aB.x*l.x+aB.y*l.y),0.,1.); }`,fragmentShader:`varying vec2 vQ, vW; varying float vStem; ${f7} void main(){ float r=length(vQ), n=fbm2(vW*150.);
        float a=vStem>.5?smoothstep(1.,.3,abs(vQ.x))*.8:smoothstep(1.02,.62,r+(n-.5)*.75)*mix(.80,1.,smoothstep(.35,.6,n)); gl_FragColor=vec4(a*.93); }`}));n.frustumCulled=!1,this.shadeScene=new _o,this.shadeScene.add(n),this.shadeG=e,this.shadeMax=1400}#n(e,t){let n=this.shadeAt;if(n&&Math.abs(n.x-e)<eN.step&&Math.abs(n.z-t)<eN.step&&n.ox===Z.x&&n.oz===Z.z)return;let r=eN.size/eN.res;e=Math.round(e/r)*r,t=Math.round(t/r)*r,this.shadeAt={x:e,z:t,ox:Z.x,oz:Z.z};let i=2/eN.size,a=0,o=(n,r,o,s,c,l,u)=>{a>=this.shadeMax||(this.sa.array.set([(n-e)*i,(r-t)*i,o*i,s*i],a*4),this.sb.array.set([c.sx,c.sz,l,u*9],a*4),a++)};this.around(e,t,eN.size/2+30,e=>{for(let t of e.trees){let e=this.#e(t);o(e.x,e.z,e.long,e.wide,e,0,t.hue),cN[t.kind].shrub||o(t.x+e.sx*e.stem/2,t.z+e.sz*e.stem/2,e.stem/2,.42,e,1,t.hue)}}),this.sa.needsUpdate=this.sb.needsUpdate=!0,this.shadeG.instanceCount=a;let s=this.renderer;s.setRenderTarget(this.shadeRT),s.clear(),s.render(this.shadeScene,new p0),s.setRenderTarget(null),tN.uShadeAt.value.set(e-Z.x,t-Z.z,1/eN.size)}sunAt(e,t){let n=1;return this.around(e,t,45,r=>{for(let i of r.trees){let r=this.#e(i),a=e-r.x,o=t-r.z,s=(a*r.sx+o*r.sz)/r.long,c=(a*r.sz-o*r.sx)/r.wide;n=Math.min(n,.12+.88*CM(Math.hypot(s,c),.72,1.02))}}),n}block(e,t,n){let r=null;return this.around(e,t,3,i=>{for(let a of i.trees){let i=e-a.x,o=t-a.z,s=Math.hypot(i,o),c=a.solid+n-s;c>0&&(!r||c>r.gap)&&(r={gap:c,x:i/(s||1),z:o/(s||1)})}}),r}},{hypot:hN,min:gN,max:_N,abs:vN,sign:yN}=Math,bN=50,xN=260,SN=12;function CN({leap:e,look:t}){let n=document.getElementById(`stick`),r=n.firstElementChild,i=new Map,a=null,o=!1,s={get looking(){for(let e of i.values())if(e!==a&&e.far>SN)return!0;return!1}},c=()=>{if(n.classList.toggle(`held`,!!a),!a){n.style.cssText=``,r.style.transform=``;return}n.style.left=`${a.x0}px`,n.style.top=`${a.y0}px`;let e=a.x-a.x0,t=a.y-a.y0,i=gN(1,bN/_N(1,hN(e,t)));r.style.transform=`translate(${e*i}px, ${t*i}px)`};return s.down=e=>{let t={x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,far:0,at:performance.now()};i.set(e.pointerId,t),!a&&(innerHeight>innerWidth||t.x<innerWidth*.55)&&(a=t,o=!1,c())},s.move=e=>{let n=i.get(e.pointerId);if(!n)return;let r=e.clientX-n.x,o=e.clientY-n.y;if(n.x=e.clientX,n.y=e.clientY,n!==a){n.far=_N(n.far,hN(n.x-n.x0,n.y-n.y0)),n.far>SN&&t(r,o);return}let s=n.x-n.x0,l=n.y-n.y0,u=hN(s,l);if(n.far=_N(n.far,u),u>bN*1.2){let e=1-bN*1.2/u;n.x0+=s*e,n.y0+=l*e}c()},s.up=t=>{let n=i.get(t.pointerId);n&&(i.delete(t.pointerId),n===a&&(a=null,o=!1,c()),n.far<=SN&&performance.now()-n.at<xN&&e())},s.cancel=e=>{let t=i.get(e.pointerId);i.delete(e.pointerId),t&&t===a&&(a=null,o=!1,c())},s.clear=()=>{i.clear(),a=null,o=!1,c()},s.read=()=>{if(!a||a.far<=SN)return null;let e=a.x-a.x0,t=a.y0-a.y,n=e=>gN(bN,_N(16,e-6)),r=e/n(e<0?a.x0:innerWidth-a.x0),i=t/n(t<0?innerHeight-a.y0:a.y0),s=gN(1,hN(r,i)),c=_N(0,vN(r)-.16)/.74;return i>.24?o=!0:(i<-.3||s<.22)&&(o=!1),{forward:o?gN(1,_N(.3,(s-.15)/.6)):0,back:i<-.6,turn:-yN(r)*gN(1,c)**1.4}},s}var wN=new Float64Array(1),TN=new Int32Array(wN.buffer);function EN(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)wN[0]=u[e+t],n^=TN[0]^TN[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,eP(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>eP(e,y,b));return x.setIndex(v>65535?new ic(_.buffer,1):new nc(_,1)),x}function eP(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var{clamp:tP,lerp:nP,smoothstep:rP}=ii,{sin:iP,cos:aP,hypot:oP,sqrt:sP,abs:cP,min:lP,max:uP,PI:dP}=Math,fP=(e=0,t=0,n=0)=>new U(e,t,n),pP=e=>e.toFixed(4),mP=e=>`vec3(${pP(e.x)},${pP(e.y)},${pP(e.z)})`,hP=fP(0,.66,.3),gP=fP(0,.915,.535),_P=[fP(.105,.47,.24),fP(-.105,.47,.24),fP(.115,.48,-.27),fP(-.115,.48,-.27)],vP=[fP(.05,.03,0),fP(-.05,.03,0)],yP=[[9,26],[3.4,15]];function bP(e,t,n){let r=e.x/t,i=e.y/t,a=e.z/t,o=Math.floor(r),s=Math.floor(i),c=Math.floor(a),l=9,u=0;for(let e=o-1;e<=o+1;e++)for(let t=s-1;t<=s+1;t++)for(let o=c-1;o<=c+1;o++){let s=e*57+o*131,c=e+.15+.7*tC(s,t,n)-r,d=t+.15+.7*tC(s,t,n+1)-i,f=o+.15+.7*tC(s,t,n+2)-a,p=c*c+d*d+f*f;p<l&&(l=p,u=tC(s,t,n+3))}return{up:uP(0,1-l/.62),tone:u}}var xP=[[0,.6,-.02,.205,.215,.41],[0,.615,-.27,.195,.205,.2],[0,.6,.25,.185,.215,.2],[0,.71,.34,.115,.14,.13],[.1,.49,-.27,.095,.17,.14],[-.1,.49,-.27,.095,.17,.14],[.1,.5,.24,.08,.15,.11],[-.1,.5,.24,.08,.15,.11]];function SP(e){let t=0;for(let[n,r,i,a,o,s]of xP){let c=oP((e.x-n)/a,(e.y-r)/o,(e.z-i)/s);t+=Math.exp(-(c-1)*lP(a,o,s)*26)}return-Math.log(t)/26}var CP=0,wP=1,TP=2;function EP({body:e,sides:t,rings:n,wool:r}){let i={position:[],normal:[],aTint:[],aKind:[],aBone:[]},a=[],o=(e,t,n,r)=>{let o=i.position.length/3,s=e.attributes.position,c=fP();e.computeVertexNormals();for(let a=0;a<s.count;a++)c.fromBufferAttribute(s,a),i.position.push(c.x,c.y,c.z),i.normal.push(e.attributes.normal.getX(a),e.attributes.normal.getY(a),e.attributes.normal.getZ(a)),i.aTint.push(...n(c,a)),i.aKind.push(t),i.aBone.push(...typeof r==`function`?r(c,a):r);for(let t of e.index.array)a.push(o+t)},s=e=>{let t=new cg(1,e);return t.deleteAttribute(`normal`),t.deleteAttribute(`uv`),EN(t,1e-4)},c=(e,t,n,i,a)=>{let s=e.attributes.position,c=[],l=fP(),u=fP();e.computeVertexNormals();for(let i=0;i<s.count;i++){l.fromBufferAttribute(s,i),a?a(l,u):u.fromBufferAttribute(e.attributes.normal,i);let o=bP(l,n,11),d=bP(l,n*3.1,31),f=o.up**.65;l.addScaledVector(u,t*(.62+.38*f)*(.9+.2*d.up)),l.y-=t*.25*(1-cP(u.y)),s.setXYZ(i,l.x,l.y,l.z),c.push([.86+.24*o.tone,nP(.34,1,r?f:.7),0])}o(e,CP,(e,t)=>c[t],i)},l=(e,t,n)=>{let r=[],i=[];for(let i=0;i<=t;i++){let[a,o,s,c,l,u=0,d=1]=e(i/t);for(let e=0;e<n;e++){let t=e/n*dP*2,i=aP(t)*c,f=iP(t)*l;r.push(a+i,o+f*d,s-f*u)}}for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,a=e*n+(t+1)%n;i.push(r,a,r+n,a,a+n,r+n)}let a=new q;return a.setAttribute(`position`,new K(r,3)),a.setIndex(i),a},u=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[n],i=e[n+1],a=tP((t-r[0])/(i[0]-r[0]),0,1),o=a*a*(3-2*a);return r.map((e,t)=>nP(e,i[t],o))};{let t=s(e),n=t.attributes.position,i=fP(0,.6,-.02),a=fP(),o=fP();for(let e=0;e<n.count;e++){a.fromBufferAttribute(n,e).multiply(fP(.23,.24,.48));let t=.2,r=1.8;for(let e=0;e<18;e++){let e=(t+r)/2;SP(o.copy(a).multiplyScalar(e).add(i))>0?r=e:t=e}o.copy(a).multiplyScalar(t).add(i),n.setXYZ(e,o.x,o.y,o.z)}c(t,.06,r?.036:.06,[0,0])}let d=fP().subVectors(gP,hP),f=d.length(),p=d.clone().normalize();c(l(e=>{let t=nP(.128,.076,rP(e,0,1))*(e>.93?sP(uP(.02,1-((e-.93)/.07)**2)):1),n=hP.clone().addScaledVector(d,e*1.02-.12);return[n.x,n.y,n.z,t*.92,t,p.y,p.z]},n*3,t*3),.042,r?.034:.05,e=>[1,tP(e.clone().sub(hP).dot(p)/f,0,1)]);{let t=s(uP(3,e>>1));t.scale(.05,.036,.058),t.translate(gP.x,gP.y+.052,gP.z-.012),c(t,.03,.028,[2,1])}{let t=s(uP(2,e>>2));t.scale(.042,.1,.04),t.translate(0,.565,-.505),c(t,.03,.032,[0,0])}let m=[[0,-.075,0,.012,.014],[.07,-.062,0,.04,.044],[.22,-.015,.002,.058,.064],[.42,.055,.016,.054,.06],[.62,.12,.04,.04,.047],[.8,.172,.06,.035,.04],[.92,.2,.072,.031,.034],[1,.214,.078,.01,.012]];o(l(e=>{let[,t,n,r,i]=u(m,e);return[gP.x,gP.y-n,gP.z+t,r,i,-.32,.947]},n*3,t*2),wP,e=>{let t=rP(e.z-gP.z,.185,.205);return[1+.5*rP(e.z-gP.z,.12,.17)-.9*t,1,rP(e.y-(gP.y-(e.z-gP.z)*.38),.012,.03)*rP(.024-cP(e.x),0,.008)*rP(e.z-gP.z,.03,.07)]},[2,1]);for(let e of[1,-1]){let n=s(uP(1,t>>2));n.scale(.0125,.0135,.0145),n.translate(gP.x+e*.0485,gP.y+.012,gP.z+.05),o(n,TP,()=>[1,1,0],[2,1]);let r=s(uP(2,t>>1));r.scale(.08,.0095,.036);{let t=r.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n),i=(r+.08)/.16;t.setXYZ(n,r*e,t.getY(n)-.026*i*i-.1*t.getZ(n)**2*40*i,t.getZ(n)*nP(1.1,.7,i)+.012*i)}if(e<0)for(let e=0;e<r.index.count;e+=3){let t=r.index.getX(e);r.index.setX(e,r.index.getX(e+1)),r.index.setX(e+1,t)}}let i=vP[e>0?0:1];r.translate(gP.x+i.x+e*.07,gP.y+i.y-.004,gP.z+i.z-.012),o(r,wP,e=>[1.15,1,0],[e>0?3:4,1])}let h=[[0,.47,0,.062],[.3,.33,0,.04],[.5,.235,.006,.0265],[.62,.18,.003,.0185],[.82,.075,0,.018],[.9,.045,.004,.0225],[.93,.036,.006,.0255],[.99,.002,.014,.0275],[1,0,.014,.001]],g=[[0,.48,.02,.08],[.3,.34,.012,.048],[.5,.235,-.042,.0275],[.62,.18,-.036,.02],[.82,.075,-.012,.0185],[.9,.045,-.004,.0225],[.93,.036,0,.0255],[.99,.002,.008,.0275],[1,0,.008,.001]];_P.forEach((e,r)=>{o(l(t=>{let[,n,i,a]=u(r<2?h:g,t);return[e.x*nP(1,.86,t),n,e.z+i,a,a*1.12,-1,0]},n*4,t),wP,e=>[e.y<.04?.45:1,nP(.45,1,rP(.46-e.y,0,.2)),0],[5+r,1])});let _=new q,v={position:3,normal:3,aTint:3,aKind:1,aBone:2};for(let e in i)_.setAttribute(e,new K(i[e],v[e]));return _.setIndex(a),_.boundingSphere=new lc(fP(0,.55,.05),1.15),_}var eF=`
attribute vec3 aTint; attribute float aKind; attribute vec2 aBone;
uniform mat3 uTurn; uniform vec3 uAt; uniform vec4 uNeck; uniform vec2 uLeg[4], uEarSet; uniform float uSize, uLamb;
mat3 aboutX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 aboutY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 aboutZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
const vec3 NECK=${mP(hP)}, POLL=${mP(gP)};
const vec3 HIP[4]=vec3[4](${_P.map(mP).join(`,`)});
const vec3 EAR[2]=vec3[2](${vP.map(e=>mP(e.clone().add(gP))).join(`,`)});
void move(inout vec3 p, inout vec3 n){
  int b=int(aBone.x+.5);
  if(b>=5){ int i=b-5; float fold=uLeg[i].y, k=smoothstep(${pP(.265)},${pP(.205)},p.y); mat3 K=aboutX(fold*k); vec3 c=vec3(p.x,${pP(.235)},HIP[i].z); p=c+K*(p-c); n=K*n;
    mat3 S=aboutX(-uLeg[i].x); p=HIP[i]+S*(p-HIP[i]); n=S*n; }
  else if(b>=1){
    if(b>=3){ int i=b-3; float s=i==0?1.:-1.; mat3 E=aboutZ(s*uEarSet.x)*aboutY(-s*uEarSet.y); p=EAR[i]+E*(p-EAR[i]); n=E*n; }
    if(b>=2){ mat3 H=aboutY(uNeck.y*.55)*aboutX(uNeck.z); p=POLL+H*(p-POLL)*mix(1.,1.28,uLamb); n=H*n; }
    float w=b==1?aBone.y:1.; mat3 N=aboutY(uNeck.y*.45*w)*aboutX(uNeck.x*smoothstep(-.1,.75,w)); p=NECK+N*(p-NECK+(POLL-NECK)*w*uNeck.w); n=N*n; }
  else { vec3 c=vec3(0.,.58,0.); p=c+(p-c)*mix(vec3(1.),vec3(.80,.78,.84),uLamb); }              // a lamb is all legs and head
  p=uAt+uTurn*(p*uSize); n=normalize(uTurn*n);
}`,tF=`varying vec3 vP, vN, vL, vT; varying float vK, vShade; uniform vec3 uWool; uniform float uBlaze; uniform vec2 uSee; ${f7}${Tw}
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
  return mix(mix(mix(h31(i),h31(i+e.yxx),f.x),mix(h31(i+e.xyx),h31(i+e.yyx),f.x),f.y),mix(mix(h31(i+e.xxy),h31(i+e.yxy),f.x),mix(h31(i+e.xyy),h31(i+e.yyy),f.x),f.y),f.z); }
void main(){
  vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN);
  // Between the lens and him, or right against the lens, it dissolves.
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.95,.45,l), k<.86?smoothstep(.62,.30,o)*.9:0.);
    if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  vec3 alb; float occ=vT.y, soft=0., gloss=0.;
  if(vK<.5){
    float near=smoothstep(9.,2.5,l); alb=uWool*vT.x;
    if(near>0.){ float a=n3(vL*vec3(210.,150.,210.)), b=n3(vL*520.); N=normalize(N+(vec3(a,b,n3(vL.zxy*210.))-.5)*.75*near); alb*=mix(1.,.78+.44*b,near); occ*=mix(1.,.80+.40*a,near); }      // crimped fibres
    alb=mix(alb*vec3(.72,.55,.38),alb,smoothstep(.30,.95,vT.y));                       // yellower and darker down in the fleece
    alb*=mix(vec3(.74,.66,.50),vec3(1.),smoothstep(.28,.60,vL.y)); soft=1.; }          // and grubby underneath
  else if(vK<1.5){ alb=mix(vec3(.030,.026,.025)*vT.x, vec3(.62,.56,.48), vT.z*uBlaze); float s=n3(vL*vec3(420.,300.,420.)); alb*=.75+.5*s; gloss=.22; }
  else { alb=vec3(.10,.055,.015)*step(.0045,abs(vL.y-${pP(gP.y+.012)}))+.004; gloss=1.6; }      // amber, with a slot for a pupil
  float sun=vShade*sunThrough(vP,30.,.01,.004), down=smoothstep(-1.,.35,N.y), d=soft>0.?sat(dot(N,uSunDir)*.72+.28):sat(dot(N,uSunDir)*.88+.12), low=mix(.45,1.,smoothstep(.10,.55,vL.y));
  vec3 c=alb*(uSunCol*d*sun*occ+ambient(N)*occ*mix(.5,1.,down)*low);
  float rim=pow(1.-sat(dot(N,V)),2.2)*pow(sat(dot(-V,uSunDir)*.6+.4),2.); c+=alb*uSunCol*sun*(rim*1.25+.10*sat(dot(-V,uSunDir)))*soft;           // light caught in the edge of the wool
  if(gloss>0.){ vec3 H=normalize(V+uSunDir); c+=uSunCol*sun*(pow(sat(dot(N,H)),gloss>1.?160.:18.)*gloss*mix(.10,1.,step(1.,gloss)))+uSkyAmb*pow(1.-sat(dot(N,V)),3.)*.10*gloss; }
  gl_FragColor=vec4(haze(c,vP),1.); }`,nF=6.4,rF=1.95,iF=4.9,aF=[[.62,.06,.045],[.8,.72,.55],[.74,.4,.045],[.1,.25,.4]],oF=`attribute vec3 aCol; attribute vec2 aSway; uniform vec3 uAt;
vec3 blown(vec3 p){ vec3 w=windAt(p.xz+uAt.xz); if(aSway.x>=0.) return p+vec3(w.x,.12*length(w.xz)*step(1.,aSway.x),w.z)*aSway.x*.10+vec3(1.,0.,.6)*max(aSway.x-.4,0.)*.05*sin(uTime*5.+aSway.y);
  float u=-aSway.x; return p+vec3(-.6,.12,.8)*u*.17*sin(aSway.y*1.5-uTime*6.5)+vec3(0.,.10,0.)*u*sin(uTime*1.7); }`,sF=720,cF={size:64,res:1024},{lerp:lF,smoothstep:uF,clamp:dF}=ii,{sin:fF,cos:pF,hypot:mF,abs:hF,min:gF,max:_F,PI:vF}=Math,yF=vF*2,bF=(e=0,t=0,n=0)=>new U(e,t,n),xF=e=>e.toFixed(4),SF=77,CF=()=>(SF=SF*16807%0x7fffffff)/0x7fffffff,wF=(e,t)=>e+(t-e)*CF(),{half:TF,hole:EF,outer:eI,up:tI}=CC,nI=e=>e*e*(3-2*e);function rI(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=nI(e-i),c=nI(t-a),l=nI(n-o),u=(e,t,n)=>tC(i+e,a+t,(o+n)*57+r);return lF(lF(lF(u(0,0,0),u(1,0,0),s),lF(u(0,1,0),u(1,1,0),s),c),lF(lF(u(0,0,1),u(1,0,1),s),lF(u(0,1,1),u(1,1,1),s),c),l)}var iI=0,aI=1,oI=2,sI=3,cI=4,lI=5,uI=6,dI=(e,t)=>.02+.11*rI(pF(e)*2.5,fF(e)*2.5,t*9,5)+.16*rI(pF(e)*8,fF(e)*8,t*9+3,6)**2+.12*rI(pF(e)*21,fF(e)*21,t*9+5,8)**3,fI=(e,t)=>{let n=pF(e),r=fF(e),i=Math.exp(-(t+TF)/.6);return eI+.07*fF(2*e+.8)+.1*(rI(n*1.6,r*1.6,t*.55,1)-.5)+.075*(1-hF(2*rI(n*7,r*7,t*.8,2)-1))+.03*rI(n*17,r*17,t*2.6,3)+i*(.1+.16*_F(0,fF(5*e+.6)))},pI=(e,t)=>EF-.03+.07*(rI(pF(e)*2.2,fF(e)*2.2,t*.7,4)-.5)+.035*rI(pF(e)*11,fF(e)*11,t*.9,7);function mI({round:e,long:t,leaves:n}){let r=[],i=[],a=[],o=[],s=[],c=(e,t,n,s,c=0)=>(r.push(e.x,e.y,e.z),i.push(t.x,t.y,t.z),a.push(n,c),o.push(...s),r.length/3-1),l=(e,t,n,i,a,o=1,l=()=>0)=>{let u=r.length/3,d=.001;for(let r=0;r<=e;r++)for(let s=0;s<=t;s++){let u=r/e,f=s/t,p=n(u,f),m=n(u+d,f).sub(n(u-d,f)),h=n(u,f+d).sub(n(u,f-d)),g=m.cross(h).multiplyScalar(o).normalize();c(p,g,i,a(u,f,p),l(u,f))}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=u+n*(t+1)+e,i=r+t+1;s.push(r,i,r+1,r+1,i,i+1)}},u=(e,t)=>(n,r)=>{let i=r*yF,a=lF(-TF-dI(i,0)+t,TF+dI(i,1)-t,n),o=e(i,a);return bF(pF(i)*o,tI+fF(i)*o,a)},d=u(fI,0),f=u(pI,.05);l(t,e,d,iI,(e,t,n)=>[t*10,n.z,0],-1),l(Math.round(t*.6),Math.round(e*.7),f,aI,(e,t,n)=>[t*8,n.z,0],1);for(let t of[0,1])l(4,e,(e,n)=>{let r=d(t,n).lerp(f(t,n),e);return r.z+=(t?1:-1)*.045*fF(vF*dF(e,0,1))*(rI(pF(n*yF)*6,fF(n*yF)*6,e*3,9)*2.4-1),r},oI,(e,t,n)=>[mF(n.x,n.y-tI),t,0],t?-1:1);let p=(t,n,r,i,a)=>{let o=bF(pF(t),fF(t),a).normalize(),s=bF(pF(t)*(eI-.15),tI+fF(t)*(eI-.15),n),c=bF(0,0,1).cross(o).normalize(),u=o.clone().cross(c),d=e>60?14:7,f=(e,t)=>{let n=t*yF,a=r*lF(1.35,.72,gF(1,e*1.6))*(1+.16*rI(pF(n)*3,fF(n)*3,e*3,11)),l=i*e+(e>.99?.1*rI(pF(n)*5,fF(n)*5,0,12):0);return s.clone().addScaledVector(o,l).addScaledVector(c,pF(n)*a).addScaledVector(u,fF(n)*a).add(bF(0,.1*e*e,0))};l(6,d,f,iI,(e,n)=>[n*1.2+30,e*i+t*9,0],1),l(1,d,(e,t)=>f(1,t).lerp(s.clone().addScaledVector(o,i*.97).add(bF(0,.1,0)),e),oI,e=>[(1-e)*r,0,0],1)};p(1.25,1.35,.15,.85,.35),p(2.45,-1.2,.11,.5,-.3),p(.35,-.5,.09,.32,.2);let m=(t,n,r,i,a,o)=>{let s=e>60?12:7;l(5,s,(e,i)=>bF(t.x+pF(i*yF)*n*fF(e*vF*.5),t.y+r*pF(e*vF*.5),t.z+fF(i*yF)*n*fF(e*vF*.5)),i,(e,t)=>[e,t,a],-1),o&&l(1,s,(e,r)=>bF(t.x+pF(r*yF)*n*e,t.y+.012*(1-e),t.z+fF(r*yF)*n*e),sI,()=>[.62,.55,.42],1)},h=(e,t,n,r)=>{l(3,8,(i,a)=>{let o=r*lF(.34,.2,i);return bF(e+pF(a*yF)*o+.02*i*i,-.019999999999999997+(n+.03)*i,t+fF(a*yF)*o)},sI,()=>[.74,.68,.55],-1),m(bF(e+.02,.01+n,t),r,r*.72,uI,tC(e*99,t*99,1),!0)};for(let[e,t,n,r]of[[1.72,3.42,.17,.085],[1.9,3.3,.11,.06],[1.8,3.62,.075,.042],[-1.74,-3.35,.15,.08],[-1.92,-3.52,.1,.055],[-1.7,1.1,.12,.062],[-1.84,1.24,.08,.045]])h(e,t,n,r);for(let[e,t,n]of[[.02,2.2,.2],[.16,2.42,.15],[-.1,2.5,.13],[3.02,-2,.21],[3.18,-1.72,.15],[2.92,-2.35,.12]]){let r=fI(e,t)-.03,i=bF(pF(e)*r,tI+fF(e)*r,t),a=(t,r)=>{let a=lF(-vF/2,vF/2,r),o=pF(e)>0?1:-1;return bF(i.x+o*pF(a)*n*t,i.y+.045*(1-t*t)+.02*t,i.z+fF(a)*n*1.15*t)},o=pF(e)>0?-1:1;l(5,9,a,sI,e=>{let t=.72+.28*fF(e*16);return[lF(.3,.72,e**3)*t,lF(.17,.56,e**3)*t,lF(.08,.36,e**3)*t]},o),l(1,9,(e,t)=>{let n=a(e,t);return n.y=i.y-.03*(1-e)+.018*e,n},sI,()=>[.55,.48,.36],-o)}let g=(e,t,n,i,a)=>{let o=(e,t,r)=>bF(pF(n)*e+fF(n)*r,t,-fF(n)*e+pF(n)*r),[l,u,d]=t;for(let[t,n,f]of[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]]]){let p=r.length/3;for(let[r,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let p=[0,1,2].map(e=>t[e]+n[e]*r+f[e]*s);c(o(p[0]*l,p[1]*u,p[2]*d).add(e),o(...t),hF(t[2])?i:sI,hF(t[2])&&i===lI?[r*l/u,s,0]:a)}s.push(p,p+1,p+2,p,p+2,p+3)}};for(let e of[1,-1]){let t=fw(e),n=e*EC.along,r=(e>0?0:vF)+.16*e;g(bF(t,.42,n),[.034,.62,.034],r,sI,[.2,.145,.095]),g(bF(t,.8,n).add(bF(fF(r)*.052,0,pF(r)*.052)),[.33,.2,.018],r,lI,[.3,.215,.135])}let _=(e,t,n,i)=>{let a=CF()*yF,o=bF(fF(a),.4*pF(a*1.7),pF(a)).cross(t).normalize(),l=o.clone().cross(t).normalize();l.y>0&&l.negate();let u=wF(.7,1.25),d=CF()<.1?[.2*u,.2*u,.035]:[.04*u,.105*u,.022*u],f=r.length/3,p=t.clone().addScaledVector(o,wF(-.4,.4)).normalize();for(let[r,a,s]of[[0,0,0],[.55,.35,.12],[0,1,-.06],[-.55,.35,.12]])c(e.clone().addScaledVector(o,r*n).addScaledVector(l,a*n).addScaledVector(t,s*n),p,cI,d,i);s.push(f,f+1,f+2,f,f+2,f+3)};for(let e of[0,1])for(let t=0;t<34*n;t++){let t=vF/2+wF(-1.25,1.25),n=d(e,t/yF).lerp(f(e,t/yF),wF(0,.8)),r=wF(.12,.55)*(.55+.75*hF(pF(t))),i=e?1:-1,a=bF(0,.15,i).normalize(),o=wF(0,6);for(let e=0;e<r;e+=.042)_(n.clone().add(bF(.03*fF(e*13+o),-e,i*(.05+.02*fF(e*9+o)))),a.clone().add(bF(wF(-.5,.5),wF(-.2,.5),0)).normalize(),wF(.045,.075)*(1-.35*e/r),e)}for(let e=0;e<17*n;e++){let e=vF/2+wF(-.9,.9),t=(CF()<.5?-1:1)*wF(1.4,TF),n=wF(-.05,.05),r=-Math.sign(t)*wF(.03,.06);for(let i=0;i<36;i++){e+=n+wF(-.03,.03),t+=r;let i=fI(e,t)+.012,a=bF(pF(e),fF(e),0);for(let n=0;n<4;n++)_(bF(pF(e)*i,tI+fF(e)*i,t).add(bF(wF(-.11,.11)*hF(fF(e)),0,wF(-.1,.1))),a.clone().add(bF(wF(-.4,.4),wF(-.1,.5),wF(-.4,.4))).normalize(),wF(.05,.085),0)}}let v=new q;for(let[e,t,n]of[[`position`,r,3],[`normal`,i,3],[`aK`,a,2],[`aC`,o,3]])v.setAttribute(e,new K(t,n));return v.setIndex(s),v.boundingSphere=new lc(bF(0,1,0),5.5),v}var hI=`
float oval(vec2 p, vec2 r){ return (length(p/r)-1.)*min(r.x,r.y); }
vec2 sheepMark(vec2 p, float e){
  vec2 q=p-vec2(.10,.08); float a=atan(q.y/.50,q.x/.68), w=length(q/vec2(.68,.50))-(.93+.10*abs(sin(a*4.5+.4)));
  float d=oval(mat2(.88,.47,-.47,.88)*(p-vec2(-.72,.20)),vec2(.17,.25)); d=min(d,oval(mat2(.80,-.6,.6,.80)*(p-vec2(-.53,.36)),vec2(.15,.055)));
  for(int i=0;i<4;i++){ float x=vec4(-.28,-.12,.32,.50)[i]; vec2 l=abs(p-vec2(x,-.56))-vec2(.045,.20); d=min(d,max(l.x,l.y)); }
  float face=smoothstep(e,-e,d), wool=smoothstep(e,-e,w*.5); face*=1.-wool*step(-.45,p.x); return vec2(wool*(1.-face),face); }
`,gI=`attribute vec2 aK; attribute vec3 aC; uniform vec3 uAt, uLie; varying vec3 vP, vN, vL, vC; varying float vK; ${f7}
vec3 turned(vec3 v){ return vec3(uLie.y*v.x+uLie.x*v.z, v.y, uLie.y*v.z-uLie.x*v.x); }
void main(){ vL=position; vC=aC; vK=aK.x; vP=uAt+turned(position); vP.y+=uLie.z*position.z; vN=turned(normal); if(aK.y>0.) vP+=windAt(vP.xz)*aK.y*.35+vec3(sin(uTime*2.1+position.x*4.+aK.y*3.),0.,cos(uTime*1.7+position.x*5.))*aK.y*.035;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,_I=`varying vec3 vP, vN, vL, vC; varying float vK; uniform vec3 uSunIn; uniform vec2 uSee; ${f7}${Tw}${hI}
float n2(vec2 p){ return vnoise(p)*.6+vnoise(p*2.3+5.)*.4; }
float furrow(vec2 p){ float a=1.-abs(2.*vnoise(p*vec2(5.,1.1))-1.), b=1.-abs(2.*vnoise(p*vec2(11.,2.6)+3.)-1.); return a*.62+b*.38; }
float plates(vec2 p){ p.x+=.10*vnoise(p*vec2(3.,2.)); float a=abs(2.*vnoise(p*vec2(7.5,.85))-1.), b=abs(2.*vnoise(p*vec2(13.,2.4)+3.)-1.), c=abs(2.*vnoise(p*vec2(5.,5.5)+11.)-1.); return smoothstep(.02,.42,a)*(.45+.55*smoothstep(.0,.40,b))*(.72+.28*smoothstep(.0,.22,c)); }  // long plates of bark with cracks between
void main(){
  vec3 to=vP-cameraPosition; float l=length(to); vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.&&vK>3.5&&vK<4.5) N=-N;
  // What stands between the lens and him, or right against the lens, dissolves.
  { vec3 h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(.70,.35,l), k<.88&&k>0.?smoothstep(.75,.38,o)*.93:0.);
    if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
  float near=smoothstep(26.,5.,l), occ=1., gloss=0., soft=0.; vec3 alb;
  vec3 q=vec3(vL.z,vL.x,vL.y); vec2 lit=logLight(q,uSunIn);
  if(vK<1.5){
    vec2 p=vC.xy; bool rot=vK>.5; if(rot) p=p.yx*vec2(.55,1.)*vec2(1.,1.)+20.; else p=vec2(p.x,p.y*.9);
    float a=rot?furrow(p.yx*vec2(1.2,.55)):plates(p), e=.012; vec2 d=near>0.?vec2(rot?furrow((p+vec2(0.,e)).yx*vec2(1.2,.55))-a:plates(p+vec2(e,0.))-a, rot?furrow((p+vec2(e,0.)).yx*vec2(1.2,.55))-a:plates(p+vec2(0.,e))-a)/e:vec2(0.);
    vec3 A=normalize(cross(N,vec3(0.,1.,.001))), B=cross(A,N); N=normalize(N-(A*d.x+B*d.y)*(rot?.05:.045)*near); a=mix(.55,a,mix(.45,1.,near)); occ=mix(.35,1.,smoothstep(.15,.75,a));
    float fine=n2(p*vec2(60.,22.)); alb=rot?mix(vec3(.050,.028,.015),vec3(.24,.150,.080),a)*(.7+.6*fine):mix(vec3(.030,.022,.017),vec3(.245,.195,.150),a*(.62+.55*fine));
    if(rot) alb=mix(alb,vec3(.10,.115,.040),smoothstep(.55,.8,n2(p*1.7+9.))*.4*smoothstep(${xF(TF-1.4)},${xF(TF)},abs(vL.z)));
    // Moss lies along the top and down the shady side, thickest in the furrows.
    float m=rot?0.:smoothstep(.40,.72,vN.y*.62+.22*sat(-dot(vN,uSunDir))+n2(vL.xz*2.3+vL.y)*.55-a*.10); if(m>0.){ float fz=n2(vL.xz*90.+vL.y*70.), t=n2(vL.xz*9.+vL.y*6.); alb=mix(alb,mix(vec3(.050,.085,.014),vec3(.215,.270,.045),t*.6+fz*.5)*(.65+.7*fz),m); occ=mix(occ,.72+.4*fz,m); N=normalize(mix(N,vN+(vec3(fz,t,n2(vL.zx*80.))-.5)*.8*near,m)); soft=m*.6; }
    if(!rot) alb*=mix(.62,1.,smoothstep(.0,.5,vL.y)); }
  else if(vK<2.5){ float r=vC.x, g=.5+.5*sin(r*135.+n2(vL.xy*2.2)*5.), s=n2(vL.xy*vec2(26.,30.)), crack=smoothstep(.0,.10,abs(vnoise(vec2(vC.y*46.,r*1.6))*2.-1.)+.05*s); alb=mix(vec3(.150,.092,.048),vec3(.44,.315,.190),g*.38+s*.45+.15)*mix(1.,.62,smoothstep(1.50,1.62,r)); occ=mix(.45,1.,crack)*mix(.75,1.,s); }
  else if(vK<3.5) alb=vC*(.72+.5*n2(vL.xy*vec2(40.,8.)+vL.z*30.));
  else if(vK<4.5){ alb=vC; soft=1.; gloss=.35; }
  else if(vK<5.5){ float g=n2(vec2(vC.x*1.5+3.,vC.y*13.)); alb=mix(vec3(.24,.165,.098),vec3(.42,.305,.185),g); vec2 b=vec2(1.65,1.)-abs(vC.xy); alb*=.55+.45*smoothstep(0.,.10,min(b.x,b.y)); float wear=.82+.18*step(.30,g);
    vec2 s=sheepMark((vC.xy-vec2(.38,.02))/.86,.02); alb=mix(alb,vec3(.86,.82,.72)*wear,s.x*.96); alb=mix(alb,vec3(.045,.035,.030),s.y*.95);
    vec2 w=vC.xy-vec2(-1.02,0.); float shaft=max(abs(w.x-.10)-.22,abs(w.y)-.075), tip=max(abs(w.y)*.95+(-w.x-.36),w.x+.10); alb=mix(alb,vec3(.92,.62,.16)*wear,smoothstep(.02,-.02,min(shaft,tip))); }
  else { alb=vec3(.60,.050,.030); vec2 c=vec2(vC.y*7.,vC.x*2.6+vC.z*3.), i=floor(c), o=fract(c)-.5-(vec2(hash21(i),hash21(i+7.))-.5)*.45; alb=mix(alb,vec3(.88,.84,.74),smoothstep(.24,.17,length(o*vec2(max(vC.x,.15)*1.1,1.)))*step(.10,vC.x)); alb=mix(vec3(.88,.84,.74),alb,smoothstep(.02,.10,abs(vC.x-.06)+vC.x)); gloss=.5; }
  float s=dot(N,uSunDir), sun=lit.x*treeShade(vP.xz)*sunThrough(vP,34.,.01,.004); if(vK<.5||vK>1.5) sun=treeShade(vP.xz)*sunThrough(vP,34.,.01,.004)*mix(lit.x,1.,max(step(1.52,length(vec2(vL.x,vL.y-${xF(tI)}))),step(${xF(TF-.05)},abs(vL.z))));
  vec3 c=alb*(uSunCol*sun*occ*(soft>0.?sat(s*mix(1.,.72,soft)+.28*soft):sat(s))+ambient(N)*occ*lit.y*1.05);
  if(vK>3.5&&vK<4.5) c+=alb*vec3(1.4,1.35,.4)*uSunCol*sun*(.10+.45*pow(sat(dot(-V,uSunDir)),3.));                 // light through the ivy
  if(vK>.5&&vK<1.5) c+=alb*vec3(.34,.40,.20)*lit.y*sat(-N.y*.6+.5)*.5;                                             // and off the grass outside
  if(gloss>0.) c+=uSunCol*sun*pow(sat(dot(N,normalize(V+uSunDir))),40.)*.10*gloss;
  gl_FragColor=vec4(haze(c,vP),1.); }`,vI=bF(pF(1.25)*2.2,tI+fF(1.25)*2.2+.1,1.62),yI=0,bI=1,xI=2,SI=`attribute float aK; uniform vec3 uKite, uTie; uniform float uSize; varying vec3 vP, vQ, vN; varying float vK; ${f7}
void main(){ vK=aK; vQ=position; vec3 to=normalize(vec3(cameraPosition.x-uKite.x,0.,cameraPosition.z-uKite.z)), R=normalize(cross(vec3(0.,1.,0.),to)); float roll=.13*sin(uTime*.9)+.06*sin(uTime*2.3); R=normalize(R+vec3(0.,roll,0.));
  vec3 U=normalize(cross(to,R)-to*.30), F=cross(R,U); vN=F;
  if(aK<.5){ vec2 p=position.xy; float bulge=.22*(1.-dot(p,p)*.7)+.03*sin(uTime*7.+p.x*4.)*length(p); vP=uKite+(R*p.x+U*p.y+F*bulge)*uSize; vN=normalize(F+(R*p.x+U*p.y)*.5); }
  else if(aK<1.5){ float u=position.x, i=position.z-1.; vec3 c=uKite+(R*(.42*i+.10)-U*.62)*uSize; float w=u*uSize*(2.3+.5*i*i); c+=normalize(vec3(.62,-.50+.12*i,.46))*w+(vec3(-.6,0.,.8)*sin(u*7.-uTime*4.2+i*2.)+vec3(0.,1.,0.)*sin(u*5.-uTime*3.1+i))*.13*w; float bow=.5+.5*cos(u*31.4159*1.); vP=c+U*position.y*uSize*(.045+.11*bow*bow); vN=F; }
  else { float u=position.x; vec3 a=uTie, b=uKite-U*.25*uSize; vP=mix(a,b,u); vP.y-=(b.y-a.y)*.22*4.*u*(1.-u)*(1.-u*.4); vec3 s=normalize(cross(b-a,vP-cameraPosition)); vP+=s*position.y*max(.008,uPixel*distance(vP,cameraPosition)*.8); vN=F; }
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,CI=`varying vec3 vP, vQ, vN; varying float vK; ${f7}${Tw}${hI}
void main(){ vec3 N=normalize(vN), alb; float a=1.;
  if(vK<.5){ float e=max(fwidth(vQ.x),fwidth(vQ.y)); vec2 m=sheepMark(vQ.xy,e*.8+.004); if(m.x+m.y<.5) discard; vec2 q=vQ.xy-vec2(.10,.08); float seam=min(abs(q.x*.8+q.y*.35),abs(q.y-.02)); float half_=step(0.,q.x*.8+q.y*.35), up=step(.02,q.y); alb=half_==up?vec3(.80,.060,.035):vec3(.95,.56,.07);                 // patches of red and gold, to stand out against cloud
    alb=mix(alb,vec3(.93,.88,.76),max(smoothstep(e+.022,.012,seam),smoothstep(.80-e,.84,length(q/vec2(.68,.50))-.10*abs(sin(atan(q.y/.50,q.x/.68)*4.5+.4)))));   // with a curly white hem
    alb=mix(alb,vec3(.085,.060,.050),m.y);
    { vec2 w=vQ.xy-vec2(-.76,.24); alb=mix(alb,vec3(.95),smoothstep(e+.036,.030,length(w))*m.y); alb=mix(alb,vec3(.02),smoothstep(e+.016,.012,length(w+vec2(.010,0.)))); } }
  else if(vK<1.5){ float s=mod(floor(vQ.x*10.+.5)+vQ.z,3.); alb=s<.5?vec3(.80,.075,.050):s<1.5?vec3(.90,.52,.06):vec3(.13,.32,.52); }
  else alb=vec3(.60,.56,.46);
  float s=dot(N,uSunDir); vec3 c=alb*(uSunCol*(max(sat(s),sat(-s)*.75)*.75+.22)+ambient(vec3(0.,.4,0.))); gl_FragColor=vec4(haze(c,cameraPosition+(vP-cameraPosition)*.35),1.); }`;function wI(e=!1){let t=new oo,n=mI({round:144,long:76,leaves:1}),r=mI({round:80,long:32,leaves:.6}),i=mI({round:44,long:16,leaves:.3}),a=function(){let e=[],t=[],n=(n,r,i,a)=>{let o=e.length/4;for(let t=0;t<=n;t++)for(let o=0;o<=r;o++)e.push(...a(t/n,o/r),i);for(let e=0;e<n;e++)for(let n=0;n<r;n++){let i=o+e*(r+1)+n,a=i+r+1;t.push(i,a,i+1,i+1,a,a+1)}};n(12,10,yI,(e,t)=>[e*2.1-1.05,t*1.75-.9,0]);for(let e of[0,1,2])n(26,1,bI,(t,n)=>[t,n-.5,e]);n(30,1,xI,(e,t)=>[e,t-.5,0]);let r=new q;return r.setAttribute(`position`,new K(e.filter((e,t)=>t%4<3),3)),r.setAttribute(`aK`,new K(e.filter((e,t)=>t%4==3),1)),r.setIndex(t),r}(),o=[0,1].map(()=>{let e={uAt:{value:bF()},uLie:{value:bF()},uSunIn:{value:bF()},uKite:{value:bF()},uTie:{value:bF()},uSize:{value:1}},n=new J(i,nN({side:2,uniforms:e,vertexShader:gI,fragmentShader:_I})),r=new J(a,nN({side:2,uniforms:e,vertexShader:SI,fragmentShader:CI}));return n.renderOrder=1,r.renderOrder=7,r.frustumCulled=!1,t.add(n,r),{u:e,log:n,fly:r,at:null}});return t.show=(t,a,s,c=e)=>{let l=o.filter(e=>!t.includes(e.at));for(let e of t)!o.some(t=>t.at===e)&&l.length&&(l.shift().at=e);for(let e of o){let o=e.at;if(e.log.visible=e.fly.visible=!!o&&t.includes(o),!e.log.visible){e.at=null;continue}let{u:l,log:u}=e,d=mF(o.x-a,o.z-s);l.uAt.value.set(o.x-Z.x,o.y,o.z-Z.z),l.uLie.value.set(o.s,o.c,o.tilt),l.uSunIn.value.set(o.sun.along,o.sun.across,o.sun.up),u.position.copy(l.uAt.value),u.geometry=d<11&&!c?n:d<(c?13:32)?r:i;let f=l.uTie.value.copy((e=>bF(l.uAt.value.x+o.c*e.x+o.s*e.z,o.y+e.y+o.tilt*e.z,l.uAt.value.z+o.c*e.z-o.s*e.x))(vI)),p=4+6*uF(d,10,60),m=f.x+.8*p,h=f.z+.6*p,g=mF(m+Z.x-a,h+Z.z-s);l.uSize.value=1.05*_F(1,g/32)**.86,l.uKite.value.set(m,_F(o.y,vS(a,s))+1.2+dF(g*.105,3.2,46)+.35*fF(u7.uTime.value*.8),h)}let u=t[0];u&&mF(u.x-a,u.z-s)<60?(tN.uLog.value.set(u.x-Z.x,u.z-Z.z,u.s,u.c),tN.uLogSun.value.set(u.sun.along,u.sun.across,u.sun.up,1)):tN.uLogSun.value.w=0},t.shapes=[n,r,i],t}var{clamp:TI,lerp:EI,smoothstep:eL}=ii,tL=e=>e-Math.PI*2*Math.round(e/(Math.PI*2)),nL=(e,t)=>1-Math.exp(-e*t),rL=[{pixels:13e5,grass:.8,coat:.38,cost:1},{pixels:11e5,grass:.56,coat:.34,cost:.83},{pixels:9e5,grass:.38,coat:.3,cost:.71},{pixels:7e5,grass:.25,coat:.26,cost:.62},{pixels:5e5,grass:.16,coat:.22,cost:.56}],iL=11,aL={KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Space:`jump`},oL=`(hover: none) and (pointer: coarse)`,sL=44100;function cL(e){let t=new Worker(new URL(new URL(`synth-D4S6rNki.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return new Promise((n,r)=>{t.onmessage=e=>n(e.data),t.onerror=e=>r(Error(e.message)),t.postMessage(e)}).finally(()=>t.terminate())}function lL(e,t){let n=e.sampleRate,r=e.createGain(),i=e.createDynamicsCompressor(),a=e.createGain(),o=e.createConvolver(),s=e.createGain(),c=e.createBuffer(2,n*1.8,n),l=5,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<2;e++){let t=c.getChannelData(e),r=0;for(let e=0;e<t.length;e++){let i=e/n;r+=(u()*2-1-r)*(.35*Math.exp(-i*2.2)+.03),t[e]=i<.03?0:r*Math.exp(-i*3.6)}}return o.buffer=c,s.gain.value=.55,i.threshold.value=-9,i.ratio.value=6,i.attack.value=.004,i.release.value=.2,a.gain.value=1.44,o.connect(s).connect(r),r.connect(i).connect(a).connect(t),{out:r,echo:o,end:a}}async function uL({perf:e,duration:t},n){let r=Math.ceil(t*60)+1,i=new Float32Array(r*8);for(let a=0;a<r;a++){let r=Math.min(a/60,t-.02),o=n(r),s=e.air(r),c=e.air(r-1/60),l=e.tail(r)[1];i.set([o.near,o.pan,s.breath,(s.breath-c.breath)*60,s.pant,s.speed,Math.hypot(l.vx-s.vx,l.vz-s.vz),l.y],a*8)}let{dry:a,echo:o}=await cL({duration:t,events:e.events.map(e=>({gain:.7,...e})),track:i,step:8}),s=new OfflineAudioContext(2,a[0].length,sL),c=e=>{let t=s.createBuffer(2,e[0].length,sL),n=s.createBufferSource();return e.forEach((e,n)=>t.copyToChannel(e,n)),n.buffer=t,n.start(0),n},l=lL(s,s.destination),u=l.out.gain;return u.setValueAtTime(0,0),u.linearRampToValueAtTime(1.7,1.8),u.setValueAtTime(1.7,t-1.8),u.linearRampToValueAtTime(0,t-.05),c(a).connect(l.out),c(o).connect(l.echo),s.startRendering()}var dL=class{constructor(){this.muted=!1}wake(){return this.ctx??=new AudioContext,this.gain||(this.gain=this.ctx.createGain(),this.gain.gain.value=+!this.muted,this.gain.connect(this.ctx.destination)),this.ctx.resume()}mute(e){this.muted=e,this.gain&&this.gain.gain.setTargetAtTime(+!e,this.ctx.currentTime,.03)}stop(){if(!this.src)return;let{src:e,fade:t}=this;t.gain.setTargetAtTime(0,this.ctx.currentTime,.012),e.stop(this.ctx.currentTime+.08),this.src=null}follow(e){this.buffer&&this.ctx?.state===`running`&&(this.src&&Math.abs(this.ctx.currentTime-this.from-e)<.07||(this.stop(),e>=this.buffer.duration||(this.src=this.ctx.createBufferSource(),this.src.buffer=this.buffer,this.fade=this.ctx.createGain(),this.fade.gain.value=0,this.fade.gain.setTargetAtTime(1,this.ctx.currentTime,.012),this.src.connect(this.fade).connect(this.gain),this.src.start(0,e),this.from=this.ctx.currentTime-e)))}},{min:fL,max:pL,sin:mL,exp:hL,hypot:gL,floor:_L,random:vL,PI:yL}=Math,bL=(e,t,n)=>fL(n,pL(t,e)),xL=(e,t,n)=>{let r=bL((n-e)/(t-e),0,1);return r*r*(3-2*r)},SL={step:[10,.36,.016,{}],pound:[10,.4,.012,{}],brush:[9,.62,0,{}],leap:[3,.5,.01,{}],land:[3,.85,.012,{}],sit:[2,.95,.09,{type:`settle`}],rise:[2,.7,0,{type:`rustle`,dur:.4}],out:[8,.2,0,{}],in:[8,.2,0,{}],tit:[6,1.25,0,{type:`bird`,kind:0}],warbler:[7,2.6,0,{type:`bird`,kind:1}],blackbird:[6,1.5,0,{type:`bird`,kind:2}],pigeon:[2,1.45,0,{type:`bird`,kind:3}],bark:[6,.42,.01,{}],baa:[5,1.05,0,{}],maa:[4,.72,0,{}],chime:[1,1.9,0,{}],whistle:[1,1.2,0,{}]},CL=.8,wL=1.9,TL=[[`tit`,3.2,6,.026],[`warbler`,4.5,8,.022],[`blackbird`,7,12,.026],[`pigeon`,15,24,.022]],EL=[0,2,4,7,9,12,14,16,19,24],eR=e=>2**(e/12),tR=95,nR=9,rR=class{constructor(e,t){this.ctx=e,this.to=t,this.on=!1,this.last={},this.singing=[],this.birds=TL.map(([e,t,n,r],i)=>({name:e,least:t,most:n,gain:r,next:1.2+i*1.7+vL()*2,left:0,perch:null}));let n=sL*5,r=(this.noise=e.createBuffer(1,n,sL)).getChannelData(0);for(let e=0;e<n;e++)r[e]=vL()*2-1;this.ready=this.#e().catch(e=>console.warn(`Only the wind will be heard:`,e))}async#e(){let e=[],t=[],n=.2;for(let[r,[i,a,o,s]]of Object.entries(SL))for(let c=0;c<i;c++)e.push({type:r,gain:1,...s,t:n+.1}),t.push([r,n+.1-o,a+o]),n+=a+.35;let{dry:r}=await cL({duration:n+1,events:e,track:new Float32Array([1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]),step:8,takes:!0}),i={};for(let[e,n,a]of t){let t=_L(n*sL),o=_L(a*sL),s=this.ctx.createBuffer(1,o,sL),c=s.getChannelData(0);c.set(r[0].subarray(t,t+o));for(let e=0;e<90;e++)c[e]*=e/90;for(let e=0;e<400;e++)c[o-1-e]*=e/400;(i[e]??=[]).push(s)}this.takes=i}start(){if(this.on)return;this.on=!0;let{ctx:e}=this,t=e.currentTime;this.air=lL(e,this.to);let n=this.air.out.gain;n.setValueAtTime(0,t),n.linearRampToValueAtTime(1.7,t+1.6),this.beds=[[-.8,.45],[.8,.45],[.1,.45],[.35,.6],[0,.5],[0,.6]].map(([n,r],i)=>{let a=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain(),c=e.createStereoPanner();return a.buffer=this.noise,a.loop=!0,o.type=`bandpass`,o.Q.value=r,s.gain.value=0,c.pan.value=n,a.connect(o).connect(s).connect(c).connect(this.air.out),a.start(t,i*.77),{src:a,f:o.frequency,g:s.gain}}),this.steered=-1,this.wood=0;for(let e of this.birds)e.perch=null,e.next=t+1+vL()*e.least}stop(){if(!this.on)return;this.on=!1;let{ctx:e,air:t,beds:n}=this,r=e.currentTime,i=t.out.gain;i.cancelScheduledValues(r),i.setTargetAtTime(0,r,.05);for(let e of n)e.src.stop(r+.4);this.singing.length=0,setTimeout(()=>t.end.disconnect(),700)}#t(e,t,n){let r=n.matrixWorld.elements,i=e-Z.x-r[12],a=t-Z.z-r[14],o=gL(i,a)||1;return{pan:bL((i*r[0]+a*r[2])/o,-1,1)*.85,d:o,behind:i*r[8]+a*r[10]>0}}#n(e,{gain:t,pan:n=0,echo:r=0,when:i=0,rate:a=1,dull:o=0}){let s=this.takes?.[e];if(!s||t<.004)return null;let{ctx:c,air:l}=this,u=this.last[e]=((this.last[e]??0)+1+_L(vL()*(s.length-1)))%s.length,d=c.createBufferSource(),f=c.createGain(),p=c.createStereoPanner();d.buffer=s[u],d.playbackRate.value=a,f.gain.value=t,p.pan.value=n;let m=d;if(o&&(m=c.createBiquadFilter(),m.type=`lowpass`,m.frequency.value=o,m.Q.value=0,d.connect(m)),m.connect(f).connect(p).connect(l.out),r){let e=c.createGain();e.gain.value=r/t,f.connect(e).connect(l.echo)}return d.start(c.currentTime+i),p.pan}update({him:e,world:t,herd:n,hollow:r=0},i){if(this.hollow=r,!this.on)return;let a=this.ctx.currentTime,o=e.events[0]?.at??0;for(let t of e.events)this.#r(t,t.at-o,i);for(let e of n.events)this.#i(e,i);for(let e of this.singing)e.pan.setTargetAtTime(this.#t(e.x,e.z,i).pan,a,.05);if(this.singing.length&&this.singing[0].until<a&&this.singing.shift(),this.takes)for(let n of this.birds)a>n.next&&this.#a(n,e,t,i,a);a-this.steered>.05&&(this.steered=a,this.#o(e,a))}#r(e,t,n){let{pan:r,d:i}=this.#t(e.x,e.z,n),a=CL*bL(2.7/i,.5,1.3),o=.9+vL()*.2,s={pan:bL(r*1.6,-.5,.5),when:t,rate:.94+vL()*.12},c=this.hollow*.55;if(e.type===`step`){let t=xL(3.2,4.8,e.speed),n=a*o*e.gain*(1+.15*t)*(1-.35*e.deep);t<1&&this.#n(`step`,{...s,gain:n*(1-t),echo:n*(.05+c)}),t>0&&this.#n(`pound`,{...s,gain:n*t,echo:n*(.07+c)}),e.deep>.05&&this.#n(`brush`,{...s,gain:a*o*e.deep*(.25+.55*fL(1,e.speed/5))*(t>.5?.75:1),echo:0})}else if(SL[e.type]){e.deep>.05&&(e.type===`leap`||e.type===`land`)&&this.#n(`brush`,{...s,gain:a*o*e.deep*.8*e.gain,echo:0});let t=a*e.gain*(e.type===`in`||e.type===`out`?wL:1);this.#n(e.type,{...s,gain:t*o,echo:t*(e.type===`bark`?.3:.05+c)})}}#i(e,t){if(e.type===`through`)return(e.into?[0,4,7,11,14]:[14,11,7,4,0]).forEach((e,t)=>this.#n(`chime`,{gain:.34,echo:.45,rate:eR(e-5),when:.05+t*.11,pan:(t-2)*.12}));if(e.type===`whistle`)return this.#n(`whistle`,{gain:.55,pan:-.25,echo:.5});if(e.type===`done`)return[0,4,7,12,16,19,24].forEach((e,t)=>this.#n(`chime`,{gain:.7,echo:.3,rate:eR(e),when:.55+t*.12,pan:(t-3)*.1}));if(e.x===void 0)return;let{pan:n,d:r,behind:i}=this.#t(e.x,e.z,t),a=bL(15e3*hL(-r/45),1500,14e3)*(i?.75:1);if(e.type===`baa`||e.type===`maa`)this.#n(e.type,{gain:.62*bL(5/r,.05,1),echo:.1*bL(12/r,.25,1),pan:n,dull:a,rate:e.rate});else if(e.type===`hoof`&&r<18)this.#n(`pound`,{gain:.34*e.gain*bL(3.2/r,0,1),pan:n,dull:a,rate:.86+vL()*.2});else if(e.type===`home`){let t=EL[EL.length-1-e.left]??0;this.#n(`chime`,{gain:.85,echo:.35,pan:n*.4,rate:eR(t)}),e.times>1&&this.#n(`chime`,{gain:.5,echo:.3,pan:n*.4,rate:eR(t+7),when:.1})}}#a(e,t,n,r,i){if(e.perch&&(e.left<=0||gL(e.perch.x-t.x,e.perch.z-t.z)>tR*1.3)&&(e.perch=null),e.perch&&gL(e.perch.x-t.x,e.perch.z-t.z)<nR){e.perch=null,e.next=i+2+vL()*3;return}if(!e.perch){let r=[];n.trees.around(t.x,t.z,tR,e=>{for(let n of e.trees){let e=gL(n.x-t.x,n.z-t.z);n.kind<4&&e>nR*1.6&&e<tR&&r.push(n)}});let i=vL()*yL*2;e.left=2+_L(vL()*4),e.perch=r.length?r[_L(vL()*r.length)]:{x:t.x+mL(i)*tR,z:t.z+Math.cos(i)*tR}}let{x:a,z:o}=e.perch,{pan:s,d:c,behind:l}=this.#t(a,o,r),u=bL(42/c,.45,2)*(l?.8:1),d=this.#n(e.name,{gain:e.gain*1.3*u,echo:e.gain*1.8*Math.sqrt(u),pan:s,rate:.96+vL()*.08,dull:bL(16e3*hL(-c/90),3500,14e3)*(l?.75:1)});d&&(this.singing.push({pan:d,x:a,z:o,until:i+3}),this.singing.sort((e,t)=>e.until-t.until)),e.left--,e.next=i+e.least+vL()*(e.most-e.least)}#o(e,t){let n=bL(Math.abs(e.v)/7.2,0,1),r=(e,n,r)=>{let i=this.beds[e];i.g.setTargetAtTime(n,t,.07),i.f.setTargetAtTime(r,t,.07)},i=(e,n)=>pL(.12,.55+.3*mL(t*.42+e*3)+.2*mL(t*1.13+n));[[-.8,320,.085],[.8,390,.085],[.1,2600,.013]].forEach(([e,t,n],a)=>{let o=i(e,t);r(a,n*1.3*o,t*(.8+.4*o))}),this.wood+=(iC(e.x,e.z)-this.wood)*.06;let a=i(.4,5);r(3,this.wood*.03*a*a*1.6,3300+1200*a),r(4,n*n*.075*(.8+.2*mL(t*5.1)),420+420*n),r(5,.02*n*(e.air?.15:1)+.05*e.deep*fL(1,n*1.5)*(e.air?.6:1)+.012*e.deep*a*a,2600+1500*n)}},{sin:iR,cos:aR,hypot:oR,min:sR,max:cR,PI:lR}=Math,uR=(e,t,n)=>sR(n,cR(t,e)),dR=e=>document.getElementById(e),fR=e=>e.toLocaleString(`en`),pR=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,mR=`#fffdf4`,hR=`#ffc94d`,gR=`dog-in-a-field.herding`,_R={black:`The black sheep! `,lamb:`A lamb! `,ewe:``},vR=()=>{try{return JSON.parse(localStorage.getItem(gR))}catch{return null}},yR=e=>{try{localStorage.setItem(gR,JSON.stringify(e))}catch{}},{camera:bR}=iO,xR=34,SR=new URLSearchParams(location.search),CR=ii.degToRad,wR=new U;new U(0,1,0);var TR=SR.get(`cam`)?.split(`,`).map(Number),ER=(SR.get(`at`)??`0,0,0`).split(`,`).map(Number);function ez(e,t,n){(function(e){if(TR){let[t,n,r,i,a,o=xR]=TR;bR.position.set(r+Math.sin(e)*t,n,a+Math.cos(e)*t),wR.set(r,i,a),_k(o)}else{let t=Math.atan2(l7.x,l7.z),n=Math.cos(e-t-Math.PI),r=ii.smoothstep(n,.2,1),i=Math.max(1,1.25/bR.aspect),a=(2.36+.16*Math.cos(e*2))*i,o=ii.lerp(.74,.36,r);bR.position.set(Math.sin(e)*a,o,Math.cos(e)*a),wR.set(0,ii.lerp(.47,.56,r),0),_k(xR)}bR.position.x+=ER[0],bR.position.z+=ER[1],wR.x+=ER[0],wR.z+=ER[1],bR.lookAt(wR),bR.updateMatrixWorld()})(t),ik(ER[0],ER[1],CR(ER[2])),T9(e,hk(),n),SR.has(`head`)&&(X.uHeadRot.value.set(...SR.get(`head`).split(`,`).map(e=>CR(+e))),X.uGaze.value.set(0,0)),xk(e)}var $=e=>document.getElementById(e),tz=document.body.classList,nz=new dL,rz,iz=`portrait`,az=0,oz=!1,sz=0,cz=1,lz=1,uz=.45,dz=null,fz=0,pz=()=>rz||(rz=function(e){let{perf:t,at:n}=function(){let e=new rD({..._A,posture:`sleep`}),t={},n=n=>{t[n]=e.t};e.start.lid=1,e.start.rate=.24,e.start.breath=1.5,e.start.earL=-.05,e.start.earR=-.05;let r=pA(vA.x+.3,.25,vA.z-2.5);e.wait(4.6),n(`face`),e.wait(1),e.event(`faint`,0,{gain:.5}),e.wait(.45),e.flick(`L`),e.wait(.85),e.flick(`L`,0,.3),e.flick(`R`,.12,.34),e.wait(.75),e.to({lid:.52},0,.35).to({gazeY:.05},0,.1),e.wait(.75),e.to({lid:.8},0,.3),e.wait(.65),e.event(`faint`,0,{gain:.8}),e.wait(.22),e.to({lid:0,rate:.36,breath:1},0,.14),e.ears(.16,.5,.02,.2),e.wait(.35),e.shape(`lie`,[`cy`,`cp`,`cr`,`hy`,`pp`,`arch`,`np`,`nw`,`nl`,`hdp`,`hdw`,`hdr`,`pr`],0,.75,`push`),e.lookAt(r,{at:.1,speed:8}),e.event(`rustle`,.1,{gain:.35,dur:.6}),e.wait(1),n(`listen`),e.to({rate:.2,breath:.4},0,.3),e.ears(.24,.8,.2),e.wait(1.05),e.event(`faint`,-.2,{gain:.6}),e.tilt(.36),e.wait(1.2),e.tilt(-.4,0,.5),e.wait(1.3),e.tilt(0,0,.35),e.blink(.1),e.to({rate:.32,breath:1},0,.5),e.wait(.45),n(`rise`),e.wait(.25),e.lookAt(null,{at:.3,speed:5}),e.ears(0,0,.2,.4),e.stretch({hold:1.35}),e.lookAt(r,{speed:8}),e.ears(.14,.4),e.wait(.55),n(`go`);let i=fA(125),a=e.standFor(vA,i);e.lookAt(e=>pA(vA.x,.3,vA.z),{at:.4,speed:5,amount:.7}),e.trotTo([[uA(_A.x,a[0],.55)-.25,uA(_A.z,a[1],.55)],a],{speed:2.15,endHeading:i,startUp:.7}),n(`found`),e.lookAt(vA,{speed:11}),e.ears(.22,.7),e.to({tl:.9},0,.3),e.wait(.75),e.tilt(.2,-.45,.3),e.tilt(0,0,.3),e.lookAt(null,{speed:6}),e.ears(.05,.3),e.sniff(1.15),e.wag(.7,2.4,0,.5),e.pickUp(),e.ears(.12,.2),e.lookAt(gA(vA,200,2.2,.36),{speed:8}),e.wag(1,2.8),e.wait(1.15),n(`back`),e.wag(.25,2.2),e.lookAt(xA,{at:.35,speed:5,amount:.75}),e.trotTo([[vA.x+1.15,vA.z+.55],[.55,-1.2],[bA.x,bA.z]],{speed:2.3,endHeading:bA.heading,startUp:.8,slowDown:.6}),n(`arrive`),e.wag(.8,2.5),e.lookAt(xA,{speed:8}),e.wait(.9),n(`squeak`),e.squeak({hold:.17}),e.wait(.3),e.squeak({hold:.09}),e.wait(.55),n(`letgo`),e.lookAt(null,{speed:9}),e.drop(),n(`dropped`),e.mouth(l9,0,.1,.4);let o=pA(bA.x+Math.sin(bA.heading)*.5,.03,bA.z+Math.cos(bA.heading)*.5);return e.lookAt(o,{speed:10}),e.wait(.35),e.lookAt(xA,{speed:9}),e.ears(.15,.4),e.wait(.35),e.wag(.5,2.6),e.sit(),e.to({tl:2.3,tc:.5},-.45,.6),e.wag(1.5,2.9,0,.4),n(`sat`),e.blink(.5),e.wait(1.7),e.lookAt(o,{speed:12}),e.wait(.6),e.lookAt(xA,{speed:11}),e.wait(.75),e.tilt(.3,0,.45),e.ears(.25,.6),e.wait(1.5),e.tilt(.04,0,.5),e.ears(.08,.1,.1,.4),e.pant(1,.35),e.wag(1.6,3.1),e.blink(1.6),e.wait(3.9),n(`end`),{perf:e.record(e.t,{toy:vA,facing:yA}),at:t}}(),r=function(e){let t=pA(_A.x,0,_A.z),n=pA(_A.x+Math.sin(_A.heading)*.55,0,_A.z+Math.cos(_A.heading)*.55),r=(e,t,n,r,i,a=.7)=>{let o=gA(e,t,n,0);return[o.x,o.z,r,i,fA(t),a]},i=[[n.x,n.z,.4,.36,_A.heading,.42],r(n,215,.45,.42,.5,.34)];return[{name:`Asleep`,start:0,plant:t,patches:i,fill:.5,soft:.25,cam:e=>({pos:gA(t,222,uA(3.5,2.75,e),uA(.56,.46,e)),look:pA(t.x+.12,uA(.34,.27,e),t.z-.1),fov:27})},{name:`An ear`,start:e.face,plant:t,patches:[...i,r(n,196,.42,.36,.42,.22)],fill:.6,soft:.95,cam:(e,t,r)=>{let i=mA(t-4.45),a=r.calm;return{pos:gA(n,196,1.12,uA(.4,.36,i)),look:pA(a.x+.03,a.y-uA(.02,.03,i),a.z),fov:uA(20,25,i)}}},{name:`Listening`,start:e.listen,plant:t,patches:i,fill:.35,soft:.5,cam:e=>({pos:gA(t,172,uA(2.15,1.95,e),.4),look:pA(t.x+.1,.34,t.z-.3),fov:21})},{name:`The stretch`,start:e.rise,plant:t,patches:[...i,r(n,246,.5,.6,.7,.35)],fill:.5,soft:.3,cam:(e,n)=>{let r=mA((n-4.6)/1.4);return{pos:gA(t,243,3.1,.42),look:pA(t.x+uA(.06,.32,r),.35,t.z-uA(.12,.75,r)),fov:28}}},{name:`Trotting`,start:e.go+.6,plant:pA(0,0,-.9),fill:.45,soft:.3,cam:(e,t,n)=>({pos:pA(n.x-2.4,.4,n.z-.85+e*.35),look:pA(n.x,.36,n.z-.14),fov:29})},{name:`The toy`,start:e.found-1,plant:vA,patches:[r(vA,216,.24,.17,.42,.68),r(vA,216,.9,.4,.5,.45)],fill:.5,soft:.8,rack:e.found-.15,cam:(e,t)=>{let n=mA((t-.5)/1.6);return{pos:gA(vA,216,uA(1.15,1.84,n),uA(.15,.24,n)),look:pA(vA.x-uA(.1,.17,n),uA(.13,.3,n),vA.z+uA(.05,.11,n)),fov:33}}},{name:`Coming home`,start:e.back+.45,plant:pA(.3,0,.6),fill:.1,soft:.5,cam:(e,t,n)=>({pos:pA(xA.x+.1,.28,xA.z+.8),look:pA(uA(.8,n.x,.25+.72*mA(e)),uA(.3,.36,mA(e)),uA(-2,n.z,.8*mA(e))),fov:uA(15,17,e)})},{name:`For you`,start:e.arrive-.6,plant:pA(bA.x,0,bA.z),patches:[r(bA,14,.62,.35,.35,.5)],fill:.1,soft:.35,cam:()=>({pos:gA(bA,40,2.15,.44),look:pA(bA.x+.1,.31,bA.z+.06),fov:32})},{name:`Squeak`,start:e.squeak-.35,plant:pA(bA.x,0,bA.z),fill:.12,soft:.6,cam:(e,t,n)=>({pos:gA(bA,36,uA(1.42,1.34,e),.5),look:pA(n.calm.x+.02,n.calm.y-.035,n.calm.z),fov:24})},{name:`All yours`,start:e.letgo-.05,plant:pA(bA.x,0,bA.z),patches:[r(bA,14,.62,.35,.35,.5)],fill:.1,soft:.35,cam:()=>({pos:gA(bA,40,2.15,.44),look:pA(bA.x+.1,.31,bA.z+.06),fov:32})},{name:`Well?`,start:e.sat+1.4,plant:pA(bA.x,0,bA.z),patches:[r(bA,14,.62,.35,.35,.5)],fill:.12,soft:.7,cam:(e,t)=>{let n=mA(t/7.5);return{pos:xA.clone().lerp(gA(bA,15,1.32,.53),n),look:pA(bA.x+.05,uA(.47,.52,n),bA.z+.16),fov:uA(25,22,n)}}}]}(n),i=t.seconds;r.forEach((e,t)=>{e.end=r[t+1]?.start??i,e.index=t});let a=new lA(e.renderer,t,[0,-1]),o=pA(),s=pA(),c=pA(),l=e.headRest;e.field.pick([[...hA(_A,.24),.4],[...hA(_A,-.2),.4],[...hA(bA,.05),.36],[-.02,-4.78,.08]]);let u=e=>{let t=r[0];for(let n of r)e>=n.start&&(t=n);return t},d=(e,t)=>Math.sin(e*.9+t)*.5+Math.sin(e*1.7+t*2.1)*.3+Math.sin(e*2.9+t*3.7)*.2,f=null,p=pA(),m=pA();return{shots:r,duration:i,hear:function(e){let n=u(e),r=e-n.start,i=t.root(e);p.set(i.x+Math.sin(i.heading)*.2,.3,i.z+Math.cos(i.heading)*.2);let a=n.cam(r/(n.end-n.start),r,{...i,head:p,calm:p}),o=a.pos.distanceTo(p);return m.subVectors(a.look,a.pos).normalize().cross(pA(0,1,0)),{near:1.5/(o*Math.tan(fA(a.fov/2))*4),pan:Math.max(-1,Math.min(1,p.clone().sub(a.pos).dot(m)/(o*.45)))}},show:function(n){n=Math.min(i,Math.max(0,n));let r=u(n),p=n-r.start,m=p/(r.end-r.start),h=t.show(n,e.pose),{camera:g}=e;e.setLight(`morning`),e.dog.share=.82,e.followPose(h.root.heading),e.pose.point(e.headBone,l,s);let _=r.cam(m,p,{x:h.root.x,z:h.root.z,heading:h.root.heading,head:s,calm:t.headAround(n,l,.3,c)});g.position.copy(_.pos),o.copy(_.look);let v=.0022*g.position.distanceTo(o)*Math.tan(fA(_.fov/2))*4;o.x+=d(n,1)*v,o.y+=d(n,5)*v,o.z+=d(n,9)*v;let y=Math.min(1,g.aspect/1.6);e.setLens(2*ii.radToDeg(Math.atan(Math.tan(fA(_.fov/2))/Math.max(.5,y)))),g.lookAt(o),g.updateMatrixWorld(),f!==r&&(f=r,e.field.plantAt(r.plant.x,r.plant.z)),e.toy.show(h.toy,e.pose.rot[e.headBone]),a.update(n,h.toy,r.patches);let b=r.fill??0;u7.uFill.value.setRGB(.62*b,.52*b,.42*b);let x=g.position.distanceTo(s)-.03,S=r.rack?mA((n-r.rack)/.7):1;return e.post.blur=r.soft??0,e.post.focus=uA(g.position.distanceTo(h.toy.pos),x,S),e.post.fade=Math.min(dA(n,0,1.4),1-dA(n,i-1.3,i-.1)),e.render(n+40),r},leave:function(){f=null,e.field.plantAt(0,0),e.toy.hide(),a.off(),e.post.fade=1,e.post.blur=0,e.dog.share=1,u7.uFill.value.setRGB(0,0,0),e.setLight(`day`)},shotAt:u,perf:t,at:n}}(iO),$(`shots`).innerHTML=rz.shots.slice(1).map(e=>`<i style="left:${e.start/rz.duration*100}%"></i>`).join(``),$(`track`).setAttribute(`aria-valuemax`,rz.duration.toFixed(1)),uL(rz,rz.hear).then(e=>{nz.buffer=e},e=>console.warn(`The film will be silent:`,e)),rz),mz=e=>{oz=e,tz.toggle(`paused`,!e),$(`toggle`).setAttribute(`aria-label`,e?`Pause`:`Play`),e||nz.stop(),_z()},hz=e=>{az=Math.min(rz.duration,Math.max(0,e)),_z()},gz=e=>{let t=rz.shotAt(az).index,n=e<0&&az-rz.shots[t].start>.6?0:e;hz(rz.shots[Math.min(rz.shots.length-1,Math.max(0,t+n))].start+.001)},_z=()=>{fz=performance.now()+2200,tz.remove(`idle`)},vz=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function yz(e){nz.mute(e),tz.toggle(`muted`,e);for(let t of[`mute`,`hush`])$(t).setAttribute(`aria-label`,e?`Unmute`:`Mute`)}function bz(e,t=.45){return!dz&&(lz=0,uz=t,tz.add(`busy`),!!(dz=e))}function xz(e=0,t=!0){pz(),iz=`film`,az=e,mz(t),$(`menu`).hidden=!0,$(`bar`).hidden=!1}function Sz(){mz(!1),rz?.leave(),iz=`portrait`,$(`bar`).hidden=!0,$(`menu`).hidden=!1,tz.remove(`idle`)}$(`play`).onclick=()=>{nz.wake(),bz(()=>xz())},$(`leave`).onclick=()=>bz(Sz);var Cz,wz,Tz=0;function Ez(){wz&&nz.ctx.state===`running`||(nz.wake(),wz??=new rR(nz.ctx,nz.gain),iz===`game`&&wz.start())}var eB=()=>Cz||(Cz=function(e){let{camera:t,renderer:n}=e,r=function(e){{let t=new Ei(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:_,wrapS:o,wrapT:o,anisotropy:4}),n=new J(new dg(2,2),p7({vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 vUv; ${f7}
    float tiled(float cells, float k){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*lattice(vUv*cells+k*float(i+1),vec2(cells)); cells*=2.; a*=.5; } return s/.9375; }
    void main(){ float a=tiled(32.,0.), b=tiled(140.,9.), s=smoothstep(.62,.82,tiled(66.,31.));
      vec3 c=mix(vec3(.085,.2,.018), vec3(.235,.385,.036), smoothstep(.25,.75,a*.6+b*.4));
      gl_FragColor=vec4(sqrt(mix(c, vec3(.33,.31,.09), s*.35)), tiled(260.,5.)); }`}));n.frustumCulled=!1,e.setRenderTarget(t),e.render(n,new p0),e.setRenderTarget(null),tN.uHue.value=t.texture}let t=new oo,n=[...[...iN,...aN].map((e,t)=>{let n=Math.round(e.dense*e.size**2/128)*128,r=new Float32Array(n*3*4),i=new Uint8Array(n*3*4);for(let t=0;t<n*3;t++){let n=TM()*e.size,a=TM()*e.size;if(e.tuft&&TM()<.6){let t=e.tuft,r=()=>(TM()-.5)*t*.75,i=Math.round(n/t),o=Math.round(a/t);n=(i+Math.sin(o*7.1)*.35)*t+r(),a=(o+Math.sin(i*5.3)*.35)*t+r()}r.set([n-e.size/2,a-e.size/2,0,0],t*4);for(let e=0;e<4;e++)i[t*4+e]=TM()*255}let a=nN({vertexShader:nT,fragmentShader:e.defines?rT:iT,side:2,defines:e.defines,uniforms:{uShare:{value:e.share},uStout:{value:e.stout??.7},uW:{value:e.w},uH:{value:e.h},uB:{value:rS(r)},uR:{value:rS(i)},uBand:{value:new H(e.near,e.far)}}});return new rN({...e,mat:a,kinds:Array.from({length:3},(t,r)=>tS(e.seg,r*n,n)),order:2+t%5,tall:bS*1.5})}),function(){let e=oT();return new rN({size:7,far:21,kinds:Array.from({length:5},()=>{let t=new av;t.index=e.index;for(let n of[`position`,`aK`])t.setAttribute(n,e.attributes[n]);let n=new Float32Array(1920),r=new Float32Array(480);for(let e=0;e<480;){let t=(TM()-.5)*7,i=(TM()-.5)*7,a=TM();for(let o=0,s=1+Math.floor(TM()*9);o<s&&e<480;o++,e++)n.set([t+(TM()-.5)*.7,i+(TM()-.5)*.7,TM(),TM()],e*4),r[e]=a}return t.setAttribute(`aB`,new od(n,4)),t.setAttribute(`aY`,new od(r,1)),t.instanceCount=480,t}),order:2,tall:.8,mat:nN({side:2,vertexShader:aT,fragmentShader:iT,uniforms:{uBand:{value:new H(0,21)}}})})}()],r=new mN(e),i=new vd,a=new W;return t.add(function(){let e=[],t=[],n=[0];for(let e=.5;e<EM;e*=1.065)n.push(e);n.push(EM);for(let t of n)for(let n=0;n<=192;n++){let r=n/192*Math.PI*2;e.push(Math.cos(r)*t,0,Math.sin(r)*t)}for(let e=0;e<n.length-1;e++)for(let n=0;n<192;n++){let r=e*193+n,i=r+192+1;t.push(r,r+1,i,r+1,i+1,i)}let r=new q;r.setAttribute(`position`,new K(e,3)),r.setIndex(t);let i=new J(r,nN({vertexShader:Ew,fragmentShader:eT,side:2}));return i.frustumCulled=!1,i.renderOrder=6,i}(),...n.map(e=>e.group),r.group,sT({ENDLESS:1})),{group:t,trees:r,height:vS,origin:Z,update(e,t,o,s=0){tN.uSee.value.x=s,tN.uCentre.value.set(e-Z.x,t-Z.z);for(let r of n)r.update(e,t);i.setFromProjectionMatrix(a.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),r.update(e,t,i)},centreOn:ES,thin:e=>{for(let t of n)t.thin(e)}}}(n),i=new xM({block:(e,t,n)=>r.trees.block(e,t,n)});r.group.visible=!1,e.scene.add(r.group);let a=uw(rw.x,rw.z,2).map(e=>e.h),s={h:a[0],to:1},c=null,l=!0,u=3,d=null,f=new Sj({ground:vS,slope:yS,block:(e,t,n)=>{let r=i.block(e,t,n,!0);if(!i.on)for(let i of a){let a=dw(i,e,t,n);a&&(!r||a.gap>r.gap)&&(r=a)}return r},deep:xS}),p=new sA(n),m=new uC(n),h=new Set,g={x:0,y:0},v=!1,y=0,b=1,x=0,S={yaw:rw.heading,dist:2.7,y:0,lift:0,turn:0,tip:0,idle:9,dragging:!1,fov:40,deep:0,herd:0},C=new U,w=new U,T=new U,E={him:f,world:r,view:S,herd:i,flock:null,glow:0,started:!1,onStart:null,onPass:null,asking:!1,hollow:0,get logs(){return a},get passing(){return!!c},level:null,levels:rL,lighten:e=>P(e)};function D(e){Object.assign(S,{yaw:e,dist:2.7,y:vS(f.x,f.z),herd:0,lift:0,turn:0,tip:0,idle:9,fov:40}),y=0,E.started=!1,m.off()}function O(e=rw){c=null,l=!0,s={h:uw(e.x,e.z)[0].h,to:1},f.place(e.x,e.z,e.heading),D(e.heading),h.clear(),I.clear()}function k(e,t){a=[e];let n=nw(e,-t*.55),r=e.heading+(t<0?Math.PI:0);f.place(n.x,n.z,r),f.held=1.4;for(let e=0;e<50;e++)f.step({forward:1,most:2.6});f.events.length=0,D(r),c={h:e,to:t,out:!0},l=!1}function A(){let e=c?.h??a[0],{along:t,across:n}=tw(e,f.x,f.z);if(c){c.out&&t*c.to>CC.half+2.1?c=null:c.out||(c.told||=E.onPass?.()??!1);return}if(Math.abs(n)>1.1||Math.abs(t)>CC.half){l=!0;return}let r=t<0?1:-1;!l||Math.abs(t)>CC.half-.7||Math.cos(f.heading-e.heading)*r<.4||(c={h:e,to:r,out:!1,told:!1,eye:w.clone()},l=!1,i.on||(s={h:e,to:r}),i.events.push({type:`through`,into:!i.on}))}function j(){let{h:e,to:t,out:n}=c,r=tw(e,f.x,f.z).across*t,i=e.heading+(t<0?Math.PI:0)-TI(r*.8,-.5,.5);return f.held=Math.max(f.held,1.4),{forward:1,turn:TI(tL(i-f.heading)*3,-1,1),limit:n?2.6:3.2}}E.gather=()=>{E.flock??=function(){let e=function(e,t){let n=new oo,r=[EP({body:52,sides:12,rings:8,wool:!0}),EP({body:22,sides:8,rings:4,wool:!0}),EP({body:8,sides:5,rings:2,wool:!1})],i=`varying vec3 vP, vN, vL, vT; varying float vK, vShade; ${f7}${Tw}${eF}
    void main(){ vL=position; vT=aTint; vK=aKind; vec3 p=position, n=normal; move(p,n); vP=p; vN=n; vShade=treeShade(p.xz); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,a=Math.hypot(l7.x,l7.z)/l7.y,o=[-l7.x/Math.hypot(l7.x,l7.z)*a,-l7.z/Math.hypot(l7.x,l7.z)*a],s={value:new U(0,0,2/cF.size)},c=`uniform vec3 uSpot; vec4 lay(vec3 p, float ground){ return vec4((p.xz+vec2(${pP(o[0])},${pP(o[1])})*max(0.,p.y-ground)-uSpot.xy)*uSpot.z,0.,1.); }`,l={side:2,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201},u=new Ei(cF.res,cF.res,{format:ne,depthBuffer:!1}),d=new _o,f=new p0;tN.uCast.value=u.texture;let p=Array.from({length:pM},()=>{let e={uTurn:{value:new ci},uAt:{value:fP()},uNeck:{value:new wi},uLeg:{value:[0,1,2,3].map(()=>new H)},uEarSet:{value:new H},uSize:{value:1},uLamb:{value:0},uWool:{value:new G},uBlaze:{value:0}},t=new J(r[0],nN({uniforms:e,side:2,vertexShader:i,fragmentShader:tF}));t.renderOrder=1,n.add(t);let a=new J(r[2],p7({...l,uniforms:{...e,uSpot:s},vertexShader:`${eF}${c} void main(){ vec3 p=position, n=normal; move(p,n); gl_Position=lay(p,uAt.y); }`,fragmentShader:`void main(){ gl_FragColor=vec4(.93,0.,0.,1.); }`}));a.frustumCulled=!1,d.add(a);let o=new J(new dg(2,2),p7({...l,uniforms:{...e,uSpot:s},vertexShader:`uniform mat3 uTurn; uniform vec3 uAt, uSpot; uniform float uSize; varying vec2 vQ; void main(){ vQ=position.xy; vec3 p=uAt+uTurn*vec3(position.x*.42,0.,position.y*.72)*uSize; gl_Position=vec4((p.xz-uSpot.xy)*uSpot.z,0.,1.); }`,fragmentShader:`varying vec2 vQ; void main(){ gl_FragColor=vec4(0.,.62*smoothstep(1.,.15,length(vQ)),0.,1.); }`}));return o.frustumCulled=!1,d.add(o),{u:e,mesh:t,dark:a,under:o}}),m={value:fP()},h=function(e){let t=[],n=[],r=[],i=[],a=[],o=vS(Q.x,Q.z),s=(e,a,o,s=0,c=0)=>(t.push(e.x,e.y,e.z),n.push(a.x,a.y,a.z),r.push(...o),i.push(s,c),t.length/3-1),c=(e,n,r,i,o,c,l)=>{let u=t.length/3;for(let t=0;t<=5;t++)for(let a=0;a<=10;a++){let u=a/10*dP*2,d=t/5,f=nP(o,c,d),p=fP(aP(u),0,iP(u));s(fP(e+p.x*f,nP(r,i,d),n+p.z*f),p,l.map(e=>e*(.8+.35*tC(a,t,3))))}for(let e=0;e<5;e++)for(let t=0;t<10;t++){let n=u+e*11+t,r=n+10+1;a.push(n,r,n+1,n+1,r,r+1)}},l=[.24,.165,.1],u=[.72,.68,.6];c(0,0,-.3,nF,.06,.034,u);let d=e.slice(0,Q.posts).map(e=>{let t=e.x-Q.x,n=e.z-Q.z,r=vS(e.x,e.z)-o;return c(t,n,r-.2,r+rF,.045,.036,l),fP(t,r+rF-.04,n)}),f=0,p=(e,t,n,r)=>{let i=e.distanceTo(t),o=uP(4,Math.round(i/.4)),c=r=>e.clone().lerp(t,r).add(fP(0,-n*4*r*(1-r),0)),l=fP().subVectors(t,e).setY(0).normalize(),d=fP(-l.z,.05,l.x).normalize();for(let e=0;e<o;e++){let t=c(e/o),n=c((e+1)/o),r=fP(0,.007,0),i=e=>.35*iP(dP*e),l=s(t,d,u,i(e/o),e*.3);s(t.clone().add(r),d,u,i(e/o),e*.3),s(n,d,u,i((e+1)/o),e*.3+.3),s(n.clone().add(r),d,u,i((e+1)/o),e*.3+.3),a.push(l,l+2,l+1,l+1,l+2,l+3)}let p=Math.floor((i-.2)/r);for(let e=0;e<p;e++){let t=(e+.5)/p,n=.115/i,r=c(t-n),o=c(t+n),l=c(t).add(fP(0,-.3,0)),u=aF[f++%aF.length],m=f*1.7,h=.35*iP(dP*t),g=s(r,d,u,h,t*p*.3);s(o,d,u,h,t*p*.3),s(l,d,u.map(e=>e*.94),h+1,m),a.push(g,g+1,g+2)}};d.forEach((e,t)=>{p(e,d[(t+1)%d.length],.22,.36),p(e,fP(0,iF,0),.42,.42)});let m=t.length/3;for(let e=0;e<=14;e++)for(let t=0;t<=8;t++){let n=e/14,r=t/8,i=cP(r-.5)<.17?aF[1]:aF[0];s(fP(.03+n*1.5*.8,6.340000000000001-r*.95*(1-.35*n)-.16*n,n*1.5*.6),fP(-.6,0,.8),i,-n,n*5)}for(let e=0;e<14;e++)for(let t=0;t<8;t++){let n=m+e*9+t,r=n+8+1;a.push(n,r,n+1,n+1,r,r+1)}let h=new q;for(let[e,a,o]of[[`position`,t,3],[`normal`,n,3],[`aCol`,r,3],[`aSway`,i,2]])h.setAttribute(e,new K(a,o));return h.setIndex(a),h.boundingSphere=new lc(fP(0,3,0),8),h}(t),g=new J(h,nN({side:2,uniforms:{uAt:m},fragmentShader:`varying vec3 vP, vN, vC; varying float vCloth; ${f7}${Tw}
      void main(){ vec3 to=vP-cameraPosition; float l=length(to); if(l<.5) discard; vec3 V=-to/l, N=normalize(vN); if(dot(N,V)<0.) N=-N; float s=dot(N,uSunDir);
        vec3 c=vC*(uSunCol*(vCloth>0.?max(sat(s),sat(-s)*.62)*.9+.08:sat(s))*treeShade(vP.xz)+ambient(N)); gl_FragColor=vec4(haze(c,vP),1.); }`,vertexShader:`varying vec3 vP, vN, vC; varying float vCloth; ${f7}${oF} void main(){ vC=aCol; vCloth=step(.001,abs(aSway.x)); vP=uAt+blown(position); vN=normal+vec3(sin(aSway.y*1.5-uTime*6.5))*.35*step(.5,abs(aSway.x)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`}));g.renderOrder=1,n.add(g);let _=new J(h,p7({...l,defines:{ENDLESS:1},uniforms:{...tN,uAt:m,uSpot:s},vertexShader:`${f7}${oF}${c} void main(){ vec3 p=uAt+blown(position); gl_Position=lay(p,uAt.y); }`,fragmentShader:`void main(){ gl_FragColor=vec4(.80,0.,0.,1.); }`}));_.frustumCulled=!1,d.add(_);let v=function(){let e=new av,t=new dg(1,1,2,1);{let e=t.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,.35*e.getX(t)**2*4*.5)}e.index=t.index,e.setAttribute(`position`,t.attributes.position);let n=new od(new Float32Array(sF*4),4),r=new od(new Float32Array(sF*4).fill(-99),4),i=new od(new Float32Array(sF*3),3);e.setAttribute(`aFrom`,n),e.setAttribute(`aGo`,r),e.setAttribute(`aCol`,i),e.instanceCount=sF;let a=new J(e,nN({side:2,fragmentShader:iT,uniforms:{uOrigin:{value:new H}},vertexShader:`attribute vec4 aFrom, aGo; attribute vec3 aCol; uniform vec2 uOrigin; varying vec3 vC; ${f7}${Tw}
    void main(){ float t=uTime-aGo.w, end=2.6+aFrom.w*1.6; if(t<0.||t>end){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
      float k=1.7, e=(1.-exp(-k*t))/k; vec3 p=aFrom.xyz-vec3(uOrigin.x,0.,uOrigin.y)+aGo.xyz*e+vec3(.35,0.,.26)*t; p.y-=1.15*(t-e)*1.05; float s=aFrom.w*40.; p.xz+=vec2(sin(t*3.+s),cos(t*2.6+s*1.3))*.12*min(t,1.);
      float a=t*(3.+aFrom.w*5.)+s, b=t*2.3+s*2.; vec3 u=vec3(cos(a),sin(a)*.6,sin(b)*.5), v=normalize(cross(u,vec3(sin(b),.4,cos(a)))); u=normalize(u); float w=.055*(.7+.6*aFrom.w)*smoothstep(end,end-.5,t); w=max(w,uPixel*distance(p,cameraPosition)*1.6*step(.001,w));
      vec3 q=p+(u*position.x+v*position.y+cross(u,v)*position.z)*w, N=cross(u,v), V=normalize(cameraPosition-q); float g=height(q.xz); q.y=max(q.y,g+.10);
      vC=haze(aCol*(uSunCol*(.30+.5*abs(dot(N,uSunDir))+.35*pow(sat(dot(-V,uSunDir)),2.))+ambient(N)),q); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`}));a.frustumCulled=!1,a.renderOrder=7;let o=0;return a.throwUp=(e,t,a,s,c,l=.5,u=1)=>{for(let d=0;d<c;d++){let c=o++%sF,d=Math.random()*dP*2,f=sP(Math.random())*l,p=sP(Math.random())*1.7*u;n.setXYZW(c,e+iP(d)*f,t,a+aP(d)*f,Math.random()),r.setXYZW(c,iP(d)*p,(2.6+Math.random()*3.2)*u,aP(d)*p,s+Math.random()*.12),i.setXYZ(c,...Math.random()<.55?[.86,.83,.78]:aF[Math.floor(Math.random()*4)])}n.needsUpdate=r.needsUpdate=i.needsUpdate=!0},a.clear=()=>{r.array.fill(-99),r.needsUpdate=!0},a}();n.add(v);let y=new W,b=new ai,x=new ai,S=fP(0,1,0),C=fP(),w={walk:[.25,.75,0,.5],run:[.42,.52,0,.1]};return n.visible=!1,n.show=(t,n,i,a,o,c=!1)=>{let[l,h]=yP[+!!c],_=cF.size/cF.res;s.value.x=Math.round((n-Z.x)/_)*_,s.value.y=Math.round((i-Z.z)/_)*_,tN.uCastAt.value.set(s.value.x,s.value.y,1/cF.size),tN.uRing.value.set(Q.x-Z.x,Q.z-Z.z,Q.r,o),m.value.set(Q.x-Z.x,vS(Q.x,Q.z),Q.z-Z.z),g.position.copy(m.value),v.material.uniforms.uOrigin.value.set(Z.x,Z.z),p.forEach(({u:e,mesh:n,dark:i,under:o},s)=>{let c=t.sheep[s];if(n.visible=i.visible=o.visible=!!c,!c)return;let u=rP(c.v,2.2,3.6),d=rP(c.v,.05,.8),f=c.phase*dP*2,p=+(c.kind===`lamb`),m=c.size;e.uAt.value.set(c.x-Z.x,c.y+c.up+(.045*u*uP(0,iP(f+.6))-.012*d*(1-u)*cP(aP(f)))*m,c.z-Z.z),n.position.copy(e.uAt.value);let g=u*.11*iP(f-.5)-tP(c.vy*.1,-.25,.25)*+(c.up>0),_=tP(-c.spin*c.v*.035,-.22,.22);x.setFromAxisAngle(C.set(c.tilt.z,0,-c.tilt.x).normalize(),Math.atan(oP(c.tilt.x,c.tilt.z))*.8),b.setFromAxisAngle(S,c.heading).premultiply(x).multiply(x.setFromEuler(new pa(g,0,_))),e.uTurn.value.setFromMatrix4(y.makeRotationFromQuaternion(b));let v=nP(.62,.36,u),T=d*nP(.36,.72,u)*lP(1,.45+c.v*.35);for(let t=0;t<4;t++){let n=((c.phase-nP(w.walk[t],w.run[t],u))%1+1)%1,r=n<v,i=r?1-2*n/v:-aP((n-v)/(1-v)*dP),a=r?0:iP((n-v)/(1-v)*dP),o=+(c.up>.02);e.uLeg.value[t].set(nP(i*T,t<2?.55:-.5,o*.8),nP(a*d*nP(.75,1.25,u),t<2?.9:.4,o*.8))}let E=.05*d*iP(f*2)*(1-u)+.1*u*iP(f),D=c.down>.8?.05*iP(t.time*5+s*2)+.05*iP(t.time*1.3+s):0;if(e.uNeck.value.set(nP(.1+.38*u-.16*c.watch*(1-u)-.35*c.call,p?1.95:2.12,c.down)+E,c.look,nP(.15-.3*u+.1*c.watch-.25*c.call,-.7,c.down)+D,.34*c.down),e.uEarSet.value.set(nP(-.35,.1,c.watch)+.12*iP(t.time*.9+s*3)-.3*u,.35*c.watch-.5*u),e.uSize.value=m,e.uLamb.value=p,e.uBlaze.value=+(c.kind===`black`),c.kind===`black`)e.uWool.value.setRGB(.052,.04,.035);else{let t=.92+.16*c.luck;e.uWool.value.setRGB(.7*t,.625*t,.5*t*(.94+.12*c.luck)),p&&e.uWool.value.setRGB(.78,.73,.63)}let O=oP(n.position.x-a.position.x,n.position.z-a.position.z)/m;n.geometry=r[O<l?0:O<h?1:2],i.geometry=r[O<l?1:2],o.material.visible=O<40}),e.setRenderTarget(u),e.clear(),e.render(d,f),e.setRenderTarget(null)},n.throwUp=v.throwUp,n.shapes=r,n.hide=()=>{n.visible=!1,tN.uCastAt.value.z=0,tN.uRing.value.z=0,v.clear()},n}(n,i.posts);return r.group.add(e),e}(),i.begin(),E.flock.hide(),E.flock.visible=!0,E.glow=0,k(uM,1)},E.scatter=()=>{M(),k(s.h,-s.to),E.started=!0};let M=()=>{i.end(),E.flock?.hide()};E.enter=()=>{if(d||(d=wI(matchMedia(oL).matches),r.group.add(d)),O(),a=uw(f.x,f.z,2).map(e=>e.h),e.field.visible=!1,e.toy.hide(),r.group.visible=!0,e.setLight(`day`),e.dog.far=.42,e.post.blur=0,e.post.fade=1,u7.uFill.value.setRGB(0,0,0),matchMedia(oL).matches&&P(E.level??1),E.draw(0),m.step(ij,f,1),m.off(),E.level!==null&&!E.timed){E.timed=!0;let t=e.timeFrame(()=>E.draw(0))/rL[E.level].cost,n=rL.findIndex(e=>t*e.cost<iL);P(n<0?rL.length-1:n),E.draw(0)}};let N=1;function P(t){let n=rL[E.level=t];e.spend(n.pixels),e.dog.far=n.coat,e.pace.slower=F,E.started||r.thin(N=n.grass)}function F(t){let n=rL.length-1;return E.level<n?(P(Math.min(n,E.level+(t>28?2:1))),!0):t>31&&t<36&&e.pace.target<20&&(e.pace.target=1e3/30,P(2),!0)}E.leave=()=>{M(),c=null,r.group.visible=!1,e.field.visible=!0,e.dog.far=1,e.light.onDog=1,u7.uDogShade.value=1,E.level!==null&&(e.pace.slower=null,e.spend()),d9.uTilt.value.set(0,0),X.uDeep.value.set(0,0),p.off(),m.off(),h.clear()},E.key=(e,t)=>{let n=aL[e];return n?(t?(n===`jump`&&!h.has(n)&&(v=!0),h.add(n)):h.delete(n),!0):!1},E.release=()=>{h.clear(),I.clear(),S.dragging=!1},E.leap=()=>{v=!0};let ee=(e,t)=>{S.turn=tL(S.turn-e*.006),S.tip=TI(S.tip+t*.004,-.22,.7),S.idle=0},I=CN({leap:E.leap,look:ee});function te(){let e=v,t=I.read();if(v=!1,t)return{...t,jump:e};let n=h.has(`down`);return{forward:h.has(`up`)&&!n?1:0,back:n,turn:+!!h.has(`left`)-!!h.has(`right`),jump:e}}return E.pointer=(e,t)=>{if(t.pointerType===`touch`)return I[e](t);e===`down`?(S.dragging=!0,g.x=t.clientX,g.y=t.clientY):e===`move`&&S.dragging?(ee(t.clientX-g.x,t.clientY-g.y),g.x=t.clientX,g.y=t.clientY):e!==`move`&&(S.dragging=!1)},E.update=(t,n)=>{for(f.events.length=i.events.length=0,y=Math.min(y+t,.12),x+=t,i.on||(a=c?[c.h]:uw(f.x,f.z,2).map(e=>e.h));y>=ij-1e-6;){let e=n??te();A(),E.asking=!c&&!!(e.forward||e.back||e.turn||e.jump),!E.started&&E.asking&&(E.started=i.running=!0,E.onStart?.()),c&&(e=j()),f.step({...e,eye:w,most:Math.min(e.limit??1/0,i.pace(f))}),i.step(f),y-=ij,n&&={...n,jump:!1}}for(let e of i.events)if(e.type===`home`)E.glow=1,E.flock?.throwUp(e.x,e.y-.6,e.z,x+40,26+10*e.times);else if(e.type===`done`)for(let e=0;e<6;e++)E.flock?.throwUp(Q.x,vS(Q.x,Q.z)+1,Q.z,x+40+e*.45,70,Q.r,1.35);if(!i.on&&(u-=t)<0){let e=a[0];u=4+Math.random()*6,Math.hypot(e.x-f.x,e.z-f.z)<80&&i.events.push({type:Math.random()<.3?`maa`:`baa`,x:e.x,z:e.z,rate:.9+Math.random()*.2})}if(E.glow*=Math.exp(-t*1.6),m.step(t,f,f.deep),function(t){let n=f.show(TI(y/ij,0,1),e.pose,Z),r=Math.abs(n.speed),a=eL(r,1,7);S.idle=S.dragging||I.looking?0:S.idle+t,c&&(S.turn*=Math.exp(-t*4),S.tip*=Math.exp(-t*4)),S.yaw+=tL(n.heading-S.yaw)*nL(EI(n.speed<-.1?.4:1.7,3.6,a),t),r>.4&&S.idle>.9&&(S.turn*=Math.exp(-t*1.8),S.tip*=Math.exp(-t*1.8)),S.dist+=(EI(2.5,3.15,a)-S.dist)*nL(1.5,t),S.fov+=(EI(40,50,a)-S.fov)*nL(1.5,t),S.y+=(n.ground-S.y)*nL(EI(6,10,a),t),S.lift+=(n.high-S.lift)*nL(7,t),S.deep+=(f.deep-S.deep)*nL(1.2,t),S.herd+=(+!!i.on-S.herd)*nL(1,t)}(t),E.level!==null&&N!==rL[E.level].grass){let e=rL[E.level].grass;r.thin(N=e<N?Math.max(e,N-t*.25):Math.min(e,N+t*.25))}},E.draw=(n=x)=>{ES(f.x,f.z)&&p.off(),m.show();let o=f.show(TI(y/ij,0,1),e.pose,Z),s=Z.x,l=Z.z,u=o.x+Math.sin(o.heading)*-.08,h=o.z+Math.cos(o.heading)*-.08,g=S.yaw+S.turn,_=.245+S.tip+.26*S.deep+.05*S.herd,v=TI((1.15-t.aspect)/.65,0,1),D=(S.dist+.45*S.deep+.7*S.herd)*(1+.12*v);T.set(u,S.y+.46+S.lift*.55,h),w.set(T.x-Math.sin(g)*Math.cos(_)*D,T.y+Math.sin(_)*D,T.z-Math.cos(g)*Math.cos(_)*D),c&&!c.out&&w.copy(c.eye),w.y=Math.max(w.y,vS(w.x,w.z)+.34+(bS-.05)*xS(w.x,w.z)),t.position.set(w.x-s,w.y,w.z-l);let O=.9*(1-Math.min(1,Math.abs(S.turn)));C.set(T.x+Math.sin(g)*O-s,T.y+.1+.08*S.deep,T.z+Math.cos(g)*O-l),e.setLens(S.fov+5*S.deep+15*v),t.lookAt(C),t.updateMatrixWorld(),e.followPose(o.heading,(e,t)=>vS(e+s,t+l),{x:o.tiltX,z:o.tiltZ});let k=mw(a[0],u,h),A=E.hollow=1-k.sky;A>.02?X.uDeep.value.set(o.ground+EI(-.3,2.1,A),1.2):X.uDeep.value.set(o.ground+bS*f.deep,bS*f.deep),u7.uDogShade.value=1-.85*eL(o.high,0,.8),b+=(r.trees.sunAt(u,h)*k.sun-b)*.25,e.light.onDog=b,p.begin(u,h);for(let e of f.prints){let t=TI((f.t-e.at+.04)/.06,0,1)*(e.left===null?1:cA(f.t-e.left));Math.abs(t)>.03&&Math.abs(e.x-u)<7&&Math.abs(e.z-h)<7&&p.add(e.x+Math.sin(e.yaw)*.012,e.z+Math.cos(e.yaw)*.012,.058,.076,e.yaw,.85*t)}if(o.high<.12){for(let e of f.legs)if(!e.down){let t=TI(Math.abs(o.speed)/2,.15,1),n=Math.sign(o.speed||1);p.add(e.pos.x,e.pos.z,.08,.13,o.heading,.2*t,Math.sin(o.heading)*.8*t*n,Math.cos(o.heading)*.8*t*n)}}o.seat>.05&&p.add(o.x-Math.sin(o.heading)*.2,o.z-Math.cos(o.heading)*.2,.25,.3,o.heading,.7*o.seat);for(let e of i.sheep)Math.abs(e.x-u)<7&&Math.abs(e.z-h)<7&&e.up<.1&&p.add(e.x,e.z,.2*e.size,.42*e.size,e.heading,.45);return p.draw(Z),r.update(u,h,t,o.y+.45),d.show(a,u,h),i.on&&E.flock.show(i,u,h,t,E.glow,E.level!==null),e.render(n+40),o},E}(iO),Cz.onPass=()=>bz(iB?sB:oB,.7),Cz.onStart=()=>{$(`hint`).classList.add(`gone`),clearTimeout(Tz),Tz=setTimeout(()=>$(`brief`).classList.add(`gone`),8500)},Cz);function tB(){eB().enter(),iz=`game`,tz.add(`playing`),$(`menu`).hidden=!0,$(`hint`).hidden=$(`quit`).hidden=$(`hush`).hidden=!1,$(`hint`).classList.remove(`gone`),aB.find(),wz?.start()}function nB(){Cz.leave(),aB.close(),wz?.stop(),iz=`portrait`,tz.remove(`playing`),$(`hint`).hidden=$(`quit`).hidden=$(`hush`).hidden=!0,$(`place`).classList.remove(`on`),$(`menu`).hidden=!1}var rB=e=>{let t=$(`place`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`)},iB=!1,aB=function(){let e=dR(`map`),t=e.getContext(`2d`),n=dR(`mark`),r=dR(`pops`),i=dR(`card`),a=new U,o={},s=(e,t)=>{o[e]!==t&&(o[e]=t,dR(e).textContent=t)},c=!1,l=!1,u=0,d=0,f=!1,p=0,m=(e,t,n,r)=>(a.set(e-Z.x,t,n-Z.z).project(r),{x:(a.x*.5+.5)*innerWidth,y:(.5-a.y*.5)*innerHeight,behind:a.z>1});function h(e,t,n,i){let a=m(t.x,t.y,t.z,n),o=document.createElement(`b`);o.textContent=e,i&&(o.className=`big`),a.behind&&(a.x=innerWidth/2,a.y=innerHeight*.4),o.style.left=`${uR(a.x,70,innerWidth-70)}px`,o.style.top=`${uR(a.y,130,innerHeight-120)}px`,r.append(o),o.onanimationend=()=>o.remove()}function g(n,r,i,a){let o=e.clientWidth,s=sR(devicePixelRatio,2),c=Math.round(o*s);if(!c)return;e.width!==c&&(e.width=e.height=c),t.setTransform(s,0,0,s,0,0),t.clearRect(0,0,o,o);let u=o/2,d=(u-7)/(l?130:52),f=(e,t)=>{let n=e-r.x,a=t-r.z,o=-n*aR(i)+a*iR(i),s=n*iR(i)+a*aR(i),c=oR(o,s)*d,l=c>u-7?(u-7)/c:1;return[u+o*d*l,u-s*d*l,l<1]},p=(e,n,r,i,a)=>{t.beginPath(),t.arc(e,n,r,0,lR*2),t.fillStyle=i,t.fill(),a&&(t.strokeStyle=a,t.lineWidth=1.4,t.stroke())};t.strokeStyle=`rgb(255 255 255 / 0.14)`,t.lineWidth=1;for(let e of l?[50,100]:[20,40])t.beginPath(),t.arc(u,u,e*d,0,lR*2),t.stroke();let m=(e,t)=>{let[n,r,i]=f(e.x,e.z);p(n,r,t,`#1d140c`,i||l?hR:`rgb(255 253 244 / 0.8)`)};if(l)a.slice(0,2).reverse().forEach((e,n,r)=>{t.globalAlpha=n===r.length-1?1:.45,m(e,n===r.length-1?5:3.5)}),t.globalAlpha=1;else{m(uM,3.5);let[e,r,i]=f(Q.x,Q.z),a=cR(5.5,Q.r*d);n.line.length&&(t.setLineDash([3,3]),t.strokeStyle=hR,t.lineWidth=1.5,t.beginPath(),t.moveTo(u,u),t.lineTo(e,r),t.stroke(),t.setLineDash([])),p(e,r,i?4:a,i?hR:`rgb(255 201 77 / 0.35)`,hR);for(let e of n.sheep){if(e.home)continue;let[n,r,i]=f(e.x,e.z);t.globalAlpha=i?.6:1,p(n,r,e.kind===`lamb`?2.1:3.1,e.kind===`black`?`#1c1512`:mR,e.kind===`black`?mR:null)}t.globalAlpha=1}let h=i-r.heading;t.save(),t.translate(u,u),t.rotate(h),t.beginPath(),t.moveTo(0,-7),t.lineTo(4.6,5),t.lineTo(0,2.6),t.lineTo(-4.6,5),t.closePath(),t.fillStyle=hR,t.strokeStyle=`rgb(22 26 14 / 0.7)`,t.lineWidth=1,t.fill(),t.stroke(),t.restore()}return{find(){this.close();for(let e in o)delete o[e];l=!0,dR(`tally`).classList.add(`finding`),dR(`tally`).hidden=!1},open(){c=!0,l=!1,dR(`tally`).classList.remove(`finding`),u=0,i.hidden=!0,r.replaceChildren();for(let e of[`tally`,`mark`])dR(e).hidden=!1;for(let e in o)delete o[e]},close(){c=l=!1,i.hidden=!0,r.replaceChildren();for(let e of[`tally`,`mark`])dR(e).hidden=!0},update({herd:e,him:t,view:r,logs:a,asking:o},_,v){if(l){let n=a[0],i=oR(n.x-t.x,n.z-t.z);s(`lead`,`Sheep to herd`),s(`range`,i<16&&iR(t.heading)*(n.x-t.x)+aR(t.heading)*(n.z-t.z)>i*.5?`Run through the log`:`${Math.round(i)} m`),g(e,t,r.yaw+r.turn,a)}if(!c)return;let y=e.tally;i.hidden||(o?f&&(p+=v)>.5&&(i.hidden=!0):(f=!0,p=0));for(let t of e.events)t.type===`sent`?h(`+${t.points}`,t,_):t.type===`home`?(h(`${_R[t.kind]}+${t.points}${t.times>1?` ×${t.times}`:``}`,{...t,y:t.y+.4},_,!0),d=1):t.type===`done`&&(u=2.6);if(u>0&&(u-=v)<=0&&function(e){dR(`brief`).classList.add(`gone`);let t=vR(),n=!t||e.score>t.score;n&&yR({score:e.score,time:e.time}),i.className=`card ${e.rosette.toLowerCase()}`,dR(`won`).textContent=`${e.rosette} rosette`,dR(`took`).textContent=`All ${pM} home in ${pR(e.time)}`,dR(`parts`).innerHTML=[[`Sheep brought home`,e.parts.sheep],[`Kept together${e.best>1?`, up to ×${e.best}`:``}`,e.parts.together],[`Barks that sent them on`,e.parts.barks],[`Time to spare`,e.parts.time]].map(([e,t])=>`<dt>${e}</dt><dd>${fR(t)}</dd>`).join(``),dR(`sum`).textContent=fR(e.score),dR(`best`).textContent=n?t?`Your best yet. It was ${fR(t.score)}.`:`Your first round. That is the one to beat.`:`Your best is ${fR(t.score)}.`,i.hidden=!1,f=!1,p=0}(y),s(`score`,fR(y.score)),s(`count`,`${y.home} of ${pM} home`),s(`time`,pR(y.time)),d){d=0;let e=dR(`score`);e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}let b=y.times&&!y.done?uR((y.until-y.time)/10,0,1):0;dR(`chain`).classList.toggle(`on`,b>0),b>0&&(s(`times`,`Next one ×${sR(5,y.times+1)}`),dR(`left`).style.transform=`scaleX(${b.toFixed(3)})`),g(e,t,r.yaw+r.turn),function(e,t,r){let a=e.tally.done,o=a?uM:Q,c=a?3:Q.r,l=oR(o.x-t.x,o.z-t.z),d=l<c+4||a&&(u>0||!i.hidden);if(n.classList.toggle(`exit`,a),n.classList.toggle(`gone`,d),d)return;let f=m(o.x,vS(o.x,o.z)+(a?3:7.1),o.z,r),p=innerWidth,h=innerHeight,g=a?84:46,_=p<560?132:38,v=f.x,y=f.y,b=f.behind||v<g||v>p-g;if(b){let e=(f.behind?-1:1)*(f.x-p/2)<0?-1:1;v=e<0?g:p-g,y=h*.42,dR(`point`).style.transform=`rotate(${e<0?180:0}deg)`}else y=uR(y,_,h*.6);n.classList.toggle(`out`,b),n.classList.toggle(`left`,b&&v<p/2),n.classList.toggle(`lined`,e.line.length>0),n.style.transform=`translate(${v.toFixed(1)}px, ${y.toFixed(1)}px)`,s(`away`,`${a?`Way out, `:``}${Math.round(cR(0,l-c))} m`)}(e,t,_)}}}();function oB(){clearTimeout(Tz),Cz.gather(),iB=!0,tz.add(`herding`),aB.open(),$(`hint`).classList.add(`gone`),$(`brief`).hidden=!1,$(`brief`).classList.remove(`gone`),$(`quit`).setAttribute(`aria-label`,`Stop herding`),$(`quit`).title=`Stop herding`,rB(`The Sheepfold`)}function sB(){Cz.scatter(),iB=!1,tz.remove(`herding`),aB.find(),rB(`The Meadow`),$(`brief`).hidden=!0,$(`quit`).setAttribute(`aria-label`,`Leave the game`),$(`quit`).title=`Leave`}var cB=()=>bz(iB?sB:nB);$(`rerun`).onclick=e=>{e.currentTarget.blur(),Ez(),bz(oB)},$(`roam`).onclick=()=>bz(sB),$(`run`).onclick=e=>{e.currentTarget.blur(),Ez(),bz(tB)},tz.toggle(`touch`,matchMedia(`(hover: none) and (pointer: coarse)`).matches),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&tz.add(`touch`)},!0),$(`leap`).onpointerdown=e=>{e.preventDefault(),Cz.leap(),Ez()},$(`leap`).onpointerup=()=>Ez(),$(`leap`).onclick=e=>{e.detail===0&&Cz.leap()};for(let e of[`touchstart`,`contextmenu`])addEventListener(e,e=>{iz===`game`&&e.cancelable&&!e.target.closest?.(`.quit, .card`)&&e.preventDefault()},{passive:!1});$(`hush`).onclick=e=>{e.currentTarget.blur(),Ez(),yz(!nz.muted)},$(`quit`).onclick=e=>{e.currentTarget.blur(),cB()},addEventListener(`keydown`,e=>{if(!(iz!==`game`||e.metaKey||e.ctrlKey||e.altKey)){if(e.key===`Escape`)return cB(),e.preventDefault();e.code===`Space`&&e.target.closest?.(`button`)||(e.key===`m`&&!e.repeat&&(Ez(),yz(!nz.muted)),Cz.key(e.code,!0)&&(tz.remove(`touch`),Ez(),e.preventDefault()))}}),addEventListener(`keyup`,e=>{iz===`game`&&Cz.key(e.code,!1)}),addEventListener(`blur`,()=>Cz?.release()),sO.domElement.addEventListener(`pointerdown`,e=>{iz===`game`&&(e.target.setPointerCapture(e.pointerId),Cz.pointer(`down`,e),Ez())});for(let e of[`move`,`up`,`cancel`])sO.domElement.addEventListener(`pointer${e}`,t=>{iz===`game`&&(Cz.pointer(e,t),e===`up`&&Ez())});function lB(){nz.wake(),!oz&&az>rz.duration-.1&&(az=0),mz(!oz)}$(`toggle`).onclick=()=>lB(),$(`mute`).onclick=()=>{nz.wake(),yz(!nz.muted)},sO.domElement.addEventListener(`click`,()=>{iz===`film`&&lB()}),addEventListener(`pointermove`,()=>{iz===`film`&&_z()});{let e=$(`track`),t=t=>{let n=e.getBoundingClientRect();return Math.min(1,Math.max(0,(t.clientX-n.left)/n.width))*rz.duration},n=e=>{let t=rz.shotAt(e);$(`tip`).textContent=`${t.index+1}. ${t.name}  ${vz(e)}`,$(`tip`).style.left=`${e/rz.duration*100}%`},r=!1;e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),e.classList.add(`drag`),r=oz,mz(!1),hz(t(i)),n(az)},e.onpointermove=r=>{n(t(r)),e.classList.contains(`drag`)&&hz(t(r))},e.onpointerup=e.onpointercancel=()=>{e.classList.contains(`drag`)&&(e.classList.remove(`drag`),mz(r))}}if(addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey||iz!==`film`||dz)return;let t=e.target.closest?.(`button`),n=e.key;if(n===` `||n===`k`){if(t&&n===` `)return;lB()}else if(n===`ArrowLeft`||n===`ArrowRight`){let t=n===`ArrowLeft`?-1:1;e.shiftKey?(mz(!1),hz(az+t/24)):hz(az+t)}else if(n===`ArrowUp`||n===`[`)gz(-1);else if(n===`ArrowDown`||n===`]`)gz(1);else if(n>=`1`&&n<=`9`&&+n<=rz.shots.length)hz(rz.shots[n-1].start+.001);else if(n===`Home`)hz(0);else if(n===`m`)yz(!nz.muted);else if(n===`f`)document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();else if(n===`Escape`)bz(Sz);else return;e.preventDefault()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&oz&&mz(!1),document.hidden&&Cz?.release(),iz===`game`&&wz&&nz.ctx[document.hidden?`suspend`:`resume`]()}),SR.has(`a`)){let e=()=>ez(+(SR.get(`t`)??3),CR(+SR.get(`a`)),!0);e(),addEventListener(`resize`,e),requestAnimationFrame(e)}else SR.has(`film`)?xz(+(SR.get(`t`)??0),!SR.has(`t`)):SR.has(`game`)||SR.has(`herd`)?(tB(),SR.has(`herd`)&&oB()):$(`menu`).hidden=!1,sO.setAnimationLoop(function(e){let t=Math.min(.1,(e-sz)/1e3);if(sz=e,cz+=Math.sign(lz-cz)*Math.min(Math.abs(lz-cz),t/uz),dz&&cz<=0){let e=dz;dz=null,e(),lz=1,tz.remove(`busy`),sz=performance.now()}if(uO.veil=cz*cz*(3-2*cz),tA(e),iz===`game`){Cz.update(t),Cz.draw(),wz?.update(Cz,bR),aB.update(Cz,bR,t);return}if(iz===`portrait`)return ez(e/1e3,.55+e/1e3/32*Math.PI*2);oz&&(az+=t,nz.follow(az),az>=rz.duration&&(az=rz.duration,oz=!1,nz.stop(),bz(Sz),cz=0),e>fz&&tz.add(`idle`)),rz.show(az);let n=az/rz.duration;$(`fill`).style.transform=`scaleX(${n})`,$(`knob`).style.left=`${n*100}%`;let r=vz(az);$(`clock`).textContent!==r&&($(`clock`).textContent=r,$(`track`).setAttribute(`aria-valuenow`,az.toFixed(0)),$(`track`).setAttribute(`aria-valuetext`,`${r}, ${rz.shotAt(az).name}`))});Object.assign(window,{dogScene:{...iO,draw:ez,at:ER,RIG:X,THREE:c3,showPosture:function(e,t,{seal:n,cam:r=[1.9,.5,.3],face:i={},tweak:a={},fov:o=34}={}){let s={...TT[e],...a},c={x:0,y:0,z:0,heading:0};ik(0,0,0),uE(s,c,eE.map((e,t)=>({...aE(),pos:dE(s,c,t)})),tk);for(let e in X)if(e!==`uBones`){let t=X[e].value;t.set?t.set(0,0,0):X[e].value=0}X.uSeal.value.set(...n??u9),X.uPant.value.set(i.jaw??l9,0),X.uTongue.value=i.tongue??0,X.uBlink.value=i.blink??0;let[l,u,d,f=0]=r;return bR.position.set(Math.sin(t)*l,u,Math.cos(t)*l+f),_k(o),bR.lookAt(wR.set(0,d,f)),bR.updateMatrixWorld(),xk(3),`${e} ${Math.round(t*57.3)}° strain ${tk.strain.toFixed(3)}`},showMoment:function(e,t,{angle:n=Math.PI/2,dist:r=1.9,h:i=.45,y:a=.3,fov:o=34,still:s}={}){let c=e.show(t,tk).root,l=s?n:c.heading+n,u=s?s[0]:c.x,d=s?s[1]:c.z;return sk(c.heading),bR.position.set(u+Math.sin(l)*r,i,d+Math.cos(l)*r),_k(o),bR.lookAt(wR.set(u,a,d)),bR.updateMatrixWorld(),xk(t),t.toFixed(2)},Actor:rD,body:fT,getFilm:pz,getGame:eB,sound:nz,renderSound:uL,Meadow:rR,getMeadow:()=>wz}});