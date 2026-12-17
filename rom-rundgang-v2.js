import RomaStatuen from './rom-v2/statuen.js';
import RomaKoerper from './rom-v2/bewegung.js';
import RomaKleidung from './rom-v2/kleidung.js';
var Zu=0,Zc=1,Ju=2,hs=1,Ku=2,tr=3,qi=0,en=1,Un=2,us=0,er=1,Jc=2,Kc=3,$c=4,$u=5,ds=100,Qu=101,ju=102,td=103,ed=104,nd=200,id=201,sd=202,rd=203,Qc=204,jc=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,pa=0,ma=1,ga=2,ks=3,xa=4,_a=5,ya=6,va=7,th=0,md=1,gd=2,ri=0,eh=1,nh=2,ih=3,uo=4,sh=5,rh=6,oh=7,ah=300,fs=301,nr=302,ja=303,tl=304,Hs=1e3,bn=1001,Ma=1002,$e=1003,xd=1004,fo=1005,pn=1006,el=1007,Ti=1008,_n=1009,lh=1010,ch=1011,ir=1012,nl=1013,Xn=1014,Fn=1015,qn=1016,il=1017,sl=1018,ps=1020,hh=35902,uh=35899,dh=1021,fh=1022,Yn=1023,vi=1026,wi=1027,rl=1028,ol=1029,Yi=1030,al=1031,ll=1033,po=33776,mo=33777,go=33778,xo=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,_o=37490,_l=37491,yl=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,El=37813,Tl=37814,wl=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,yo=36285,Bl=36286,Pr=2300,Sa=2301,da=2302,Oc=2303,Bc=2400,zc=2401,kc=2402,_d=3200,zl=0,yd=1,Zn="",fn="srgb",Lr="srgb-linear",Dr="linear",ve="srgb",fa=7680,vd=519,Md=512,Sd=513,bd=514,ph=515,Ed=516,Td=517,mh=518,gh=519,xh=35044,sr=35048,_h="300 es",Dn=2e3,Gs=2001;function yp(A){for(let e=A.length-1;e>=0;--e)if(A[e]>=65535)return!0;return!1}function vp(A){return ArrayBuffer.isView(A)&&!(A instanceof DataView)}function Nr(A){return document.createElementNS("http://www.w3.org/1999/xhtml",A)}function wd(){let A=Nr("canvas");return A.style.display="block",A}var hu={},Vs=null;function Ur(...A){let e="THREE."+A.shift();Vs?Vs("log",e,...A):console.log(e,...A)}function Ad(A){let e=A[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=A[1];t&&t.isStackTrace?A[0]+=" "+t.getLocation():A[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return A}function Xt(...A){A=Ad(A);let e="THREE."+A.shift();if(Vs)Vs("warn",e,...A);else{let t=A[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...A)}}function Zt(...A){A=Ad(A);let e="THREE."+A.shift();if(Vs)Vs("error",e,...A);else{let t=A[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...A)}}function Rr(...A){let e=A.join(" ");e in hu||(hu[e]=!0,Xt(...A))}function Rd(A,e,t){return new Promise(function(B,n){function o(){switch(A.clientWaitSync(e,A.SYNC_FLUSH_COMMANDS_BIT,0)){case A.WAIT_FAILED:n();break;case A.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:B()}}setTimeout(o,t)})}var Cd={[pa]:pa,[ga]:ya,[xa]:xa,[ks]:_a,[ma]:ma,[ya]:ga,[va]:va,[_a]:ks},ti=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){let t=this._listeners;return t===void 0?!1:t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){let t=this._listeners;if(t===void 0)return;let B=t[A];if(B!==void 0){let n=B.indexOf(e);n!==-1&&B.splice(n,1)}}dispatchEvent(A){let e=this._listeners;if(e===void 0)return;let t=e[A.type];if(t!==void 0){A.target=this;let B=t.slice(0);for(let n=0,o=B.length;n<o;n++)B[n].call(this,A);A.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=Math.PI/180,ba=180/Math.PI;function Zi(){let A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,B=Math.random()*4294967295|0;return(rn[A&255]+rn[A>>8&255]+rn[A>>16&255]+rn[A>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[B&255]+rn[B>>8&255]+rn[B>>16&255]+rn[B>>24&255]).toLowerCase()}function le(A,e,t){return Math.max(e,Math.min(t,A))}function Mp(A,e){return(A%e+e)%e}function uc(A,e,t){return(1-t)*A+t*e}function Id(A){return Math.pow(2,Math.floor(Math.log(A)/Math.LN2))}function kl(A){switch(A.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(A,e){if(e.constructor===Float32Array)return A;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(A/t,-1)}function Ld(A,e){if(e.constructor===Float32Array)return A;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(A*t)}var Eh=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,B=this.y,n=e.elements;return this.x=n[0]*t+n[3]*B+n[6],this.y=n[1]*t+n[4]*B+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=le(this.x,e.x,t.x),this.y=le(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=le(this.x,e,t),this.y=le(this.y,e,t),this}clampLength(e,t){let B=this.length();return this.divideScalar(B||1).multiplyScalar(le(B,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let B=this.dot(e)/t;return Math.acos(le(B,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,B=this.y-e.y;return t*t+B*B}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,B){return this.x=e.x+(t.x-e.x)*B,this.y=e.y+(t.y-e.y)*B,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let B=Math.cos(t),n=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*B-a*n+e.x,this.y=o*n+a*B+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var ht=Eh,Oe=class{constructor(A=0,e=0,t=0,B=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=B}static slerpFlat(A,e,t,B,n,o,a){let s=t[B+0],r=t[B+1],i=t[B+2],g=t[B+3],C=n[o+0],l=n[o+1],w=n[o+2],Q=n[o+3];if(g!==Q||s!==C||r!==l||i!==w){let m=s*C+r*l+i*w+g*Q;m<0&&(C=-C,l=-l,w=-w,Q=-Q,m=-m);let u=1-a;if(m<.9995){let I=Math.acos(m),p=Math.sin(I);u=Math.sin(u*I)/p,a=Math.sin(a*I)/p,s=s*u+C*a,r=r*u+l*a,i=i*u+w*a,g=g*u+Q*a}else{s=s*u+C*a,r=r*u+l*a,i=i*u+w*a,g=g*u+Q*a;let I=1/Math.sqrt(s*s+r*r+i*i+g*g);s*=I,r*=I,i*=I,g*=I}}A[e]=s,A[e+1]=r,A[e+2]=i,A[e+3]=g}static multiplyQuaternionsFlat(A,e,t,B,n,o){let a=t[B],s=t[B+1],r=t[B+2],i=t[B+3],g=n[o],C=n[o+1],l=n[o+2],w=n[o+3];return A[e]=a*w+i*g+s*l-r*C,A[e+1]=s*w+i*C+r*g-a*l,A[e+2]=r*w+i*l+a*C-s*g,A[e+3]=i*w-a*g-s*C-r*l,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,B){return this._x=A,this._y=e,this._z=t,this._w=B,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,B=A._y,n=A._z,o=A._order,a=Math.cos,s=Math.sin,r=a(t/2),i=a(B/2),g=a(n/2),C=s(t/2),l=s(B/2),w=s(n/2);switch(o){case"XYZ":this._x=C*i*g+r*l*w,this._y=r*l*g-C*i*w,this._z=r*i*w+C*l*g,this._w=r*i*g-C*l*w;break;case"YXZ":this._x=C*i*g+r*l*w,this._y=r*l*g-C*i*w,this._z=r*i*w-C*l*g,this._w=r*i*g+C*l*w;break;case"ZXY":this._x=C*i*g-r*l*w,this._y=r*l*g+C*i*w,this._z=r*i*w+C*l*g,this._w=r*i*g-C*l*w;break;case"ZYX":this._x=C*i*g-r*l*w,this._y=r*l*g+C*i*w,this._z=r*i*w-C*l*g,this._w=r*i*g+C*l*w;break;case"YZX":this._x=C*i*g+r*l*w,this._y=r*l*g+C*i*w,this._z=r*i*w-C*l*g,this._w=r*i*g-C*l*w;break;case"XZY":this._x=C*i*g-r*l*w,this._y=r*l*g-C*i*w,this._z=r*i*w+C*l*g,this._w=r*i*g+C*l*w;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,B=Math.sin(t);return this._x=A.x*B,this._y=A.y*B,this._z=A.z*B,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],B=e[4],n=e[8],o=e[1],a=e[5],s=e[9],r=e[2],i=e[6],g=e[10],C=t+a+g;if(C>0){let l=.5/Math.sqrt(C+1);this._w=.25/l,this._x=(i-s)*l,this._y=(n-r)*l,this._z=(o-B)*l}else if(t>a&&t>g){let l=2*Math.sqrt(1+t-a-g);this._w=(i-s)/l,this._x=.25*l,this._y=(B+o)/l,this._z=(n+r)/l}else if(a>g){let l=2*Math.sqrt(1+a-t-g);this._w=(n-r)/l,this._x=(B+o)/l,this._y=.25*l,this._z=(s+i)/l}else{let l=2*Math.sqrt(1+g-t-a);this._w=(o-B)/l,this._x=(n+r)/l,this._y=(s+i)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<1e-8?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(le(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let B=Math.min(1,e/t);return this.slerp(A,B),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,B=A._y,n=A._z,o=A._w,a=e._x,s=e._y,r=e._z,i=e._w;return this._x=t*i+o*a+B*r-n*s,this._y=B*i+o*s+n*a-t*r,this._z=n*i+o*r+t*s-B*a,this._w=o*i-t*a-B*s-n*r,this._onChangeCallback(),this}slerp(A,e){let t=A._x,B=A._y,n=A._z,o=A._w,a=this.dot(A);a<0&&(t=-t,B=-B,n=-n,o=-o,a=-a);let s=1-e;if(a<.9995){let r=Math.acos(a),i=Math.sin(r);s=Math.sin(s*r)/i,e=Math.sin(e*r)/i,this._x=this._x*s+t*e,this._y=this._y*s+B*e,this._z=this._z*s+n*e,this._w=this._w*s+o*e,this._onChangeCallback()}else this._x=this._x*s+t*e,this._y=this._y*s+B*e,this._z=this._z*s+n*e,this._w=this._w*s+o*e,this.normalize();return this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),B=Math.sqrt(1-t),n=Math.sqrt(t);return this.set(B*Math.sin(A),B*Math.cos(A),n*Math.sin(e),n*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class{constructor(e=0,t=0,B=0){this.x=e,this.y=t,this.z=B}set(e,t,B){return B===void 0&&(B=this.z),this.x=e,this.y=t,this.z=B,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,B=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[3]*B+o[6]*n,this.y=o[1]*t+o[4]*B+o[7]*n,this.z=o[2]*t+o[5]*B+o[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,B=this.y,n=this.z,o=e.elements,a=1/(o[3]*t+o[7]*B+o[11]*n+o[15]);return this.x=(o[0]*t+o[4]*B+o[8]*n+o[12])*a,this.y=(o[1]*t+o[5]*B+o[9]*n+o[13])*a,this.z=(o[2]*t+o[6]*B+o[10]*n+o[14])*a,this}applyQuaternion(e){let t=this.x,B=this.y,n=this.z,o=e.x,a=e.y,s=e.z,r=e.w,i=2*(a*n-s*B),g=2*(s*t-o*n),C=2*(o*B-a*t);return this.x=t+r*i+a*C-s*g,this.y=B+r*g+s*i-o*C,this.z=n+r*C+o*g-a*i,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,B=this.y,n=this.z,o=e.elements;return this.x=o[0]*t+o[4]*B+o[8]*n,this.y=o[1]*t+o[5]*B+o[9]*n,this.z=o[2]*t+o[6]*B+o[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=le(this.x,e.x,t.x),this.y=le(this.y,e.y,t.y),this.z=le(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=le(this.x,e,t),this.y=le(this.y,e,t),this.z=le(this.z,e,t),this}clampLength(e,t){let B=this.length();return this.divideScalar(B||1).multiplyScalar(le(B,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,B){return this.x=e.x+(t.x-e.x)*B,this.y=e.y+(t.y-e.y)*B,this.z=e.z+(t.z-e.z)*B,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let B=e.x,n=e.y,o=e.z,a=t.x,s=t.y,r=t.z;return this.x=n*r-o*s,this.y=o*a-B*r,this.z=B*s-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let B=e.dot(this)/t;return this.copy(e).multiplyScalar(B)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let B=this.dot(e)/t;return Math.acos(le(B,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,B=this.y-e.y,n=this.z-e.z;return t*t+B*B+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,B){let n=Math.sin(t)*e;return this.x=n*Math.sin(B),this.y=Math.cos(t)*e,this.z=n*Math.cos(B),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,B){return this.x=e*Math.sin(t),this.y=B,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),B=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=B,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,B=Math.sqrt(1-t*t);return this.x=B*Math.cos(e),this.y=t,this.z=B*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var N=Th,dc=new N,uu=new Oe,wh=class{constructor(e,t,B,n,o,a,s,r,i){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,B,n,o,a,s,r,i)}set(e,t,B,n,o,a,s,r,i){let g=this.elements;return g[0]=e,g[1]=n,g[2]=s,g[3]=t,g[4]=o,g[5]=r,g[6]=B,g[7]=a,g[8]=i,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,B=e.elements;return t[0]=B[0],t[1]=B[1],t[2]=B[2],t[3]=B[3],t[4]=B[4],t[5]=B[5],t[6]=B[6],t[7]=B[7],t[8]=B[8],this}extractBasis(e,t,B){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),B.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let B=e.elements,n=t.elements,o=this.elements,a=B[0],s=B[3],r=B[6],i=B[1],g=B[4],C=B[7],l=B[2],w=B[5],Q=B[8],m=n[0],u=n[3],I=n[6],p=n[1],G=n[4],H=n[7],c=n[2],h=n[5],E=n[8];return o[0]=a*m+s*p+r*c,o[3]=a*u+s*G+r*h,o[6]=a*I+s*H+r*E,o[1]=i*m+g*p+C*c,o[4]=i*u+g*G+C*h,o[7]=i*I+g*H+C*E,o[2]=l*m+w*p+Q*c,o[5]=l*u+w*G+Q*h,o[8]=l*I+w*H+Q*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],B=e[1],n=e[2],o=e[3],a=e[4],s=e[5],r=e[6],i=e[7],g=e[8];return t*a*g-t*s*i-B*o*g+B*s*r+n*o*i-n*a*r}invert(){let e=this.elements,t=e[0],B=e[1],n=e[2],o=e[3],a=e[4],s=e[5],r=e[6],i=e[7],g=e[8],C=g*a-s*i,l=s*r-g*o,w=i*o-a*r,Q=t*C+B*l+n*w;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/Q;return e[0]=C*m,e[1]=(n*i-g*B)*m,e[2]=(s*B-n*a)*m,e[3]=l*m,e[4]=(g*t-n*r)*m,e[5]=(n*o-s*t)*m,e[6]=w*m,e[7]=(B*r-i*t)*m,e[8]=(a*t-B*o)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,B,n,o,a,s){let r=Math.cos(o),i=Math.sin(o);return this.set(B*r,B*i,-B*(r*a+i*s)+a+e,-n*i,n*r,-n*(-i*a+r*s)+s+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),B=Math.sin(e);return this.set(t,-B,0,B,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,B=e.elements;for(let n=0;n<9;n++)if(t[n]!==B[n])return!1;return!0}fromArray(e,t=0){for(let B=0;B<9;B++)this.elements[B]=e[B+t];return this}toArray(e=[],t=0){let B=this.elements;return e[t]=B[0],e[t+1]=B[1],e[t+2]=B[2],e[t+3]=B[3],e[t+4]=B[4],e[t+5]=B[5],e[t+6]=B[6],e[t+7]=B[7],e[t+8]=B[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var Jt=wh,fc=new Jt,du=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let A={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===ve&&(n.r=yi(n.r),n.g=yi(n.g),n.b=yi(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zn?Dr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],B=[.3127,.329];return A.define({[Lr]:{primaries:e,whitePoint:B,transfer:Dr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:B,transfer:ve,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),A}var de=Sp();function yi(A){return A<.04045?A*.0773993808:Math.pow(A*.9478672986+.0521327014,2.4)}function zs(A){return A<.0031308?A*12.92:1.055*Math.pow(A,.41666)-.055}var Ms,Ea=class{static getDataURL(A,e="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let t;if(A instanceof HTMLCanvasElement)t=A;else{Ms===void 0&&(Ms=Nr("canvas")),Ms.width=A.width,Ms.height=A.height;let B=Ms.getContext("2d");A instanceof ImageData?B.putImageData(A,0,0):B.drawImage(A,0,0,A.width,A.height),t=Ms}return t.toDataURL(e)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=Nr("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let B=t.getImageData(0,0,A.width,A.height),n=B.data;for(let o=0;o<n.length;o++)n[o]=yi(n[o]/255)*255;return t.putImageData(B,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(yi(e[t]/255)*255):e[t]=yi(e[t]);return{data:e,width:A.width,height:A.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},bp=0,Ws=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Zi(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?A.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?A.set(e.displayWidth,e.displayHeight,0):e!==null?A.set(e.width||0,e.height||0,e.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},B=this.data;if(B!==null){let n;if(Array.isArray(B)){n=[];for(let o=0,a=B.length;o<a;o++)B[o].isDataTexture?n.push(pc(B[o].image)):n.push(pc(B[o]))}else n=pc(B);t.url=n}return e||(A.images[this.uuid]=t),t}};function pc(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap?Ea.getDataURL(A):A.data?{data:Array.from(A.data),width:A.width,height:A.height,type:A.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Ep=0,mc=new N,mn=class tt extends ti{constructor(e=tt.DEFAULT_IMAGE,t=tt.DEFAULT_MAPPING,B=bn,n=bn,o=pn,a=Ti,s=Yn,r=_n,i=tt.DEFAULT_ANISOTROPY,g=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Zi(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=B,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=i,this.format=s,this.internalFormat=null,this.type=r,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let B=e[t];if(B===void 0){Xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Xt(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&B&&n.isVector2&&B.isVector2||n&&B&&n.isVector3&&B.isVector3||n&&B&&n.isMatrix3&&B.isMatrix3?n.copy(B):this[t]=B}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let B={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(B.userData=this.userData),t||(e.textures[this.uuid]=B),B}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null,mn.DEFAULT_MAPPING=ah,mn.DEFAULT_ANISOTROPY=1;var Ah=class{constructor(e=0,t=0,B=0,n=1){this.x=e,this.y=t,this.z=B,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,B,n){return this.x=e,this.y=t,this.z=B,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,B=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*B+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*B+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*B+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*B+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,B,n,o,a=e.elements,s=a[0],r=a[4],i=a[8],g=a[1],C=a[5],l=a[9],w=a[2],Q=a[6],m=a[10];if(Math.abs(r-g)<.01&&Math.abs(i-w)<.01&&Math.abs(l-Q)<.01){if(Math.abs(r+g)<.1&&Math.abs(i+w)<.1&&Math.abs(l+Q)<.1&&Math.abs(s+C+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(s+1)/2,p=(C+1)/2,G=(m+1)/2,H=(r+g)/4,c=(i+w)/4,h=(l+Q)/4;return I>p&&I>G?I<.01?(B=0,n=.707106781,o=.707106781):(B=Math.sqrt(I),n=H/B,o=c/B):p>G?p<.01?(B=.707106781,n=0,o=.707106781):(n=Math.sqrt(p),B=H/n,o=h/n):G<.01?(B=.707106781,n=.707106781,o=0):(o=Math.sqrt(G),B=c/o,n=h/o),this.set(B,n,o,t),this}let u=Math.sqrt((Q-l)*(Q-l)+(i-w)*(i-w)+(g-r)*(g-r));return Math.abs(u)<.001&&(u=1),this.x=(Q-l)/u,this.y=(i-w)/u,this.z=(g-r)/u,this.w=Math.acos((s+C+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=le(this.x,e.x,t.x),this.y=le(this.y,e.y,t.y),this.z=le(this.z,e.z,t.z),this.w=le(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=le(this.x,e,t),this.y=le(this.y,e,t),this.z=le(this.z,e,t),this.w=le(this.w,e,t),this}clampLength(e,t){let B=this.length();return this.divideScalar(B||1).multiplyScalar(le(B,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,B){return this.x=e.x+(t.x-e.x)*B,this.y=e.y+(t.y-e.y)*B,this.z=e.z+(t.z-e.z)*B,this.w=e.w+(t.w-e.w)*B,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ah.prototype.isVector4=!0;var Ie=Ah,Ta=class extends ti{constructor(A=1,e=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},t),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=t.depth,this.scissor=new Ie(0,0,A,e),this.scissorTest=!1,this.viewport=new Ie(0,0,A,e),this.textures=[];let B=t.count;for(let n=0;n<B;n++)this.textures[n]=new mn({width:A,height:e,depth:t.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture}_setTextureOptions(A={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(e.mapping=A.mapping),A.wrapS!==void 0&&(e.wrapS=A.wrapS),A.wrapT!==void 0&&(e.wrapT=A.wrapT),A.wrapR!==void 0&&(e.wrapR=A.wrapR),A.magFilter!==void 0&&(e.magFilter=A.magFilter),A.minFilter!==void 0&&(e.minFilter=A.minFilter),A.format!==void 0&&(e.format=A.format),A.type!==void 0&&(e.type=A.type),A.anisotropy!==void 0&&(e.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(e.colorSpace=A.colorSpace),A.flipY!==void 0&&(e.flipY=A.flipY),A.generateMipmaps!==void 0&&(e.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(e.internalFormat=A.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(e)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let B=0,n=this.textures.length;B<n;B++)this.textures[B].image.width=A,this.textures[B].image.height=e,this.textures[B].image.depth=t,this.textures[B].isData3DTexture!==!0&&(this.textures[B].isArrayTexture=this.textures[B].image.depth>1);this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let e=0,t=A.textures.length;e<t;e++){this.textures[e]=A.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let B=Object.assign({},A.textures[e].image);this.textures[e].source=new Ws(B)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let e=A.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ta{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},Fr=class extends mn{constructor(A=null,e=1,t=1,B=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:B},this.magFilter=$e,this.minFilter=$e,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}},wa=class extends mn{constructor(A=null,e=1,t=1,B=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:B},this.magFilter=$e,this.minFilter=$e,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}},Qa=class Et{constructor(e,t,B,n,o,a,s,r,i,g,C,l,w,Q,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,B,n,o,a,s,r,i,g,C,l,w,Q,m,u)}set(e,t,B,n,o,a,s,r,i,g,C,l,w,Q,m,u){let I=this.elements;return I[0]=e,I[4]=t,I[8]=B,I[12]=n,I[1]=o,I[5]=a,I[9]=s,I[13]=r,I[2]=i,I[6]=g,I[10]=C,I[14]=l,I[3]=w,I[7]=Q,I[11]=m,I[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){let t=this.elements,B=e.elements;return t[0]=B[0],t[1]=B[1],t[2]=B[2],t[3]=B[3],t[4]=B[4],t[5]=B[5],t[6]=B[6],t[7]=B[7],t[8]=B[8],t[9]=B[9],t[10]=B[10],t[11]=B[11],t[12]=B[12],t[13]=B[13],t[14]=B[14],t[15]=B[15],this}copyPosition(e){let t=this.elements,B=e.elements;return t[12]=B[12],t[13]=B[13],t[14]=B[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,B){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),B.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),B.setFromMatrixColumn(this,2),this)}makeBasis(e,t,B){return this.set(e.x,t.x,B.x,0,e.y,t.y,B.y,0,e.z,t.z,B.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,B=e.elements,n=1/Ss.setFromMatrixColumn(e,0).length(),o=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=B[0]*n,t[1]=B[1]*n,t[2]=B[2]*n,t[3]=0,t[4]=B[4]*o,t[5]=B[5]*o,t[6]=B[6]*o,t[7]=0,t[8]=B[8]*a,t[9]=B[9]*a,t[10]=B[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,B=e.x,n=e.y,o=e.z,a=Math.cos(B),s=Math.sin(B),r=Math.cos(n),i=Math.sin(n),g=Math.cos(o),C=Math.sin(o);if(e.order==="XYZ"){let l=a*g,w=a*C,Q=s*g,m=s*C;t[0]=r*g,t[4]=-r*C,t[8]=i,t[1]=w+Q*i,t[5]=l-m*i,t[9]=-s*r,t[2]=m-l*i,t[6]=Q+w*i,t[10]=a*r}else if(e.order==="YXZ"){let l=r*g,w=r*C,Q=i*g,m=i*C;t[0]=l+m*s,t[4]=Q*s-w,t[8]=a*i,t[1]=a*C,t[5]=a*g,t[9]=-s,t[2]=w*s-Q,t[6]=m+l*s,t[10]=a*r}else if(e.order==="ZXY"){let l=r*g,w=r*C,Q=i*g,m=i*C;t[0]=l-m*s,t[4]=-a*C,t[8]=Q+w*s,t[1]=w+Q*s,t[5]=a*g,t[9]=m-l*s,t[2]=-a*i,t[6]=s,t[10]=a*r}else if(e.order==="ZYX"){let l=a*g,w=a*C,Q=s*g,m=s*C;t[0]=r*g,t[4]=Q*i-w,t[8]=l*i+m,t[1]=r*C,t[5]=m*i+l,t[9]=w*i-Q,t[2]=-i,t[6]=s*r,t[10]=a*r}else if(e.order==="YZX"){let l=a*r,w=a*i,Q=s*r,m=s*i;t[0]=r*g,t[4]=m-l*C,t[8]=Q*C+w,t[1]=C,t[5]=a*g,t[9]=-s*g,t[2]=-i*g,t[6]=w*C+Q,t[10]=l-m*C}else if(e.order==="XZY"){let l=a*r,w=a*i,Q=s*r,m=s*i;t[0]=r*g,t[4]=-C,t[8]=i*g,t[1]=l*C+m,t[5]=a*g,t[9]=w*C-Q,t[2]=Q*C-w,t[6]=s*g,t[10]=m*C+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,wp)}lookAt(e,t,B){let n=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ni.crossVectors(B,Mn),Ni.lengthSq()===0&&(Math.abs(B.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ni.crossVectors(B,Mn)),Ni.normalize(),Bo.crossVectors(Mn,Ni),n[0]=Ni.x,n[4]=Bo.x,n[8]=Mn.x,n[1]=Ni.y,n[5]=Bo.y,n[9]=Mn.y,n[2]=Ni.z,n[6]=Bo.z,n[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let B=e.elements,n=t.elements,o=this.elements,a=B[0],s=B[4],r=B[8],i=B[12],g=B[1],C=B[5],l=B[9],w=B[13],Q=B[2],m=B[6],u=B[10],I=B[14],p=B[3],G=B[7],H=B[11],c=B[15],h=n[0],E=n[4],d=n[8],J=n[12],X=n[1],D=n[5],K=n[9],W=n[13],M=n[2],S=n[6],U=n[10],x=n[14],AA=n[3],k=n[7],v=n[11],$=n[15];return o[0]=a*h+s*X+r*M+i*AA,o[4]=a*E+s*D+r*S+i*k,o[8]=a*d+s*K+r*U+i*v,o[12]=a*J+s*W+r*x+i*$,o[1]=g*h+C*X+l*M+w*AA,o[5]=g*E+C*D+l*S+w*k,o[9]=g*d+C*K+l*U+w*v,o[13]=g*J+C*W+l*x+w*$,o[2]=Q*h+m*X+u*M+I*AA,o[6]=Q*E+m*D+u*S+I*k,o[10]=Q*d+m*K+u*U+I*v,o[14]=Q*J+m*W+u*x+I*$,o[3]=p*h+G*X+H*M+c*AA,o[7]=p*E+G*D+H*S+c*k,o[11]=p*d+G*K+H*U+c*v,o[15]=p*J+G*W+H*x+c*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],B=e[4],n=e[8],o=e[12],a=e[1],s=e[5],r=e[9],i=e[13],g=e[2],C=e[6],l=e[10],w=e[14],Q=e[3],m=e[7],u=e[11],I=e[15],p=r*w-i*l,G=s*w-i*C,H=s*l-r*C,c=a*w-i*g,h=a*l-r*g,E=a*C-s*g;return t*(m*p-u*G+I*H)-B*(Q*p-u*c+I*h)+n*(Q*G-m*c+I*E)-o*(Q*H-m*h+u*E)}determinantAffine(){let e=this.elements,t=e[0],B=e[4],n=e[8],o=e[1],a=e[5],s=e[9],r=e[2],i=e[6],g=e[10];return t*(a*g-s*i)-B*(o*g-s*r)+n*(o*i-a*r)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,B){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=B),this}invert(){let e=this.elements,t=e[0],B=e[1],n=e[2],o=e[3],a=e[4],s=e[5],r=e[6],i=e[7],g=e[8],C=e[9],l=e[10],w=e[11],Q=e[12],m=e[13],u=e[14],I=e[15],p=t*s-B*a,G=t*r-n*a,H=t*i-o*a,c=B*r-n*s,h=B*i-o*s,E=n*i-o*r,d=g*m-C*Q,J=g*u-l*Q,X=g*I-w*Q,D=C*u-l*m,K=C*I-w*m,W=l*I-w*u,M=p*W-G*K+H*D+c*X-h*J+E*d;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=(s*W-r*K+i*D)*S,e[1]=(n*K-B*W-o*D)*S,e[2]=(m*E-u*h+I*c)*S,e[3]=(l*h-C*E-w*c)*S,e[4]=(r*X-a*W-i*J)*S,e[5]=(t*W-n*X+o*J)*S,e[6]=(u*H-Q*E-I*G)*S,e[7]=(g*E-l*H+w*G)*S,e[8]=(a*K-s*X+i*d)*S,e[9]=(B*X-t*K-o*d)*S,e[10]=(Q*h-m*H+I*p)*S,e[11]=(C*H-g*h-w*p)*S,e[12]=(s*J-a*D-r*d)*S,e[13]=(t*D-B*J+n*d)*S,e[14]=(m*G-Q*c-u*p)*S,e[15]=(g*c-C*G+l*p)*S,this}scale(e){let t=this.elements,B=e.x,n=e.y,o=e.z;return t[0]*=B,t[4]*=n,t[8]*=o,t[1]*=B,t[5]*=n,t[9]*=o,t[2]*=B,t[6]*=n,t[10]*=o,t[3]*=B,t[7]*=n,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],B=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,B,n))}makeTranslation(e,t,B){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,B,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),B=Math.sin(e);return this.set(1,0,0,0,0,t,-B,0,0,B,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),B=Math.sin(e);return this.set(t,0,B,0,0,1,0,0,-B,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),B=Math.sin(e);return this.set(t,-B,0,0,B,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let B=Math.cos(t),n=Math.sin(t),o=1-B,a=e.x,s=e.y,r=e.z,i=o*a,g=o*s;return this.set(i*a+B,i*s-n*r,i*r+n*s,0,i*s+n*r,g*s+B,g*r-n*a,0,i*r-n*s,g*r+n*a,o*r*r+B,0,0,0,0,1),this}makeScale(e,t,B){return this.set(e,0,0,0,0,t,0,0,0,0,B,0,0,0,0,1),this}makeShear(e,t,B,n,o,a){return this.set(1,B,o,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,B){let n=this.elements,o=t._x,a=t._y,s=t._z,r=t._w,i=o+o,g=a+a,C=s+s,l=o*i,w=o*g,Q=o*C,m=a*g,u=a*C,I=s*C,p=r*i,G=r*g,H=r*C,c=B.x,h=B.y,E=B.z;return n[0]=(1-(m+I))*c,n[1]=(w+H)*c,n[2]=(Q-G)*c,n[3]=0,n[4]=(w-H)*h,n[5]=(1-(l+I))*h,n[6]=(u+p)*h,n[7]=0,n[8]=(Q+G)*E,n[9]=(u-p)*E,n[10]=(1-(l+m))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,B){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let o=this.determinantAffine();if(o===0)return B.set(1,1,1),t.identity(),this;let a=Ss.set(n[0],n[1],n[2]).length(),s=Ss.set(n[4],n[5],n[6]).length(),r=Ss.set(n[8],n[9],n[10]).length();o<0&&(a=-a),kn.copy(this);let i=1/a,g=1/s,C=1/r;return kn.elements[0]*=i,kn.elements[1]*=i,kn.elements[2]*=i,kn.elements[4]*=g,kn.elements[5]*=g,kn.elements[6]*=g,kn.elements[8]*=C,kn.elements[9]*=C,kn.elements[10]*=C,t.setFromRotationMatrix(kn),B.x=a,B.y=s,B.z=r,this}makePerspective(e,t,B,n,o,a,s=Dn,r=!1){let i=this.elements,g=2*o/(t-e),C=2*o/(B-n),l=(t+e)/(t-e),w=(B+n)/(B-n),Q,m;if(r)Q=o/(a-o),m=a*o/(a-o);else if(s===Dn)Q=-(a+o)/(a-o),m=-2*a*o/(a-o);else if(s===Gs)Q=-a/(a-o),m=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return i[0]=g,i[4]=0,i[8]=l,i[12]=0,i[1]=0,i[5]=C,i[9]=w,i[13]=0,i[2]=0,i[6]=0,i[10]=Q,i[14]=m,i[3]=0,i[7]=0,i[11]=-1,i[15]=0,this}makeOrthographic(e,t,B,n,o,a,s=Dn,r=!1){let i=this.elements,g=2/(t-e),C=2/(B-n),l=-(t+e)/(t-e),w=-(B+n)/(B-n),Q,m;if(r)Q=1/(a-o),m=a/(a-o);else if(s===Dn)Q=-2/(a-o),m=-(a+o)/(a-o);else if(s===Gs)Q=-1/(a-o),m=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return i[0]=g,i[4]=0,i[8]=0,i[12]=l,i[1]=0,i[5]=C,i[9]=0,i[13]=w,i[2]=0,i[6]=0,i[10]=Q,i[14]=m,i[3]=0,i[7]=0,i[11]=0,i[15]=1,this}equals(e){let t=this.elements,B=e.elements;for(let n=0;n<16;n++)if(t[n]!==B[n])return!1;return!0}fromArray(e,t=0){for(let B=0;B<16;B++)this.elements[B]=e[B+t];return this}toArray(e=[],t=0){let B=this.elements;return e[t]=B[0],e[t+1]=B[1],e[t+2]=B[2],e[t+3]=B[3],e[t+4]=B[4],e[t+5]=B[5],e[t+6]=B[6],e[t+7]=B[7],e[t+8]=B[8],e[t+9]=B[9],e[t+10]=B[10],e[t+11]=B[11],e[t+12]=B[12],e[t+13]=B[13],e[t+14]=B[14],e[t+15]=B[15],e}};Qa.prototype.isMatrix4=!0;var jt=Qa,Ss=new N,kn=new jt,Tp=new N(0,0,0),wp=new N(1,1,1),Ni=new N,Bo=new N,Mn=new N,pu=new jt,mu=new Oe,Ge=class Ht{constructor(e=0,t=0,B=0,n=Ht.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=B,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,B,n=this._order){return this._x=e,this._y=t,this._z=B,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,B=!0){let n=e.elements,o=n[0],a=n[4],s=n[8],r=n[1],i=n[5],g=n[9],C=n[2],l=n[6],w=n[10];switch(t){case"XYZ":this._y=Math.asin(le(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-g,w),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(l,i),this._z=0);break;case"YXZ":this._x=Math.asin(-le(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(s,w),this._z=Math.atan2(r,i)):(this._y=Math.atan2(-C,o),this._z=0);break;case"ZXY":this._x=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-C,w),this._z=Math.atan2(-a,i)):(this._y=0,this._z=Math.atan2(r,o));break;case"ZYX":this._y=Math.asin(-le(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(l,w),this._z=Math.atan2(r,o)):(this._x=0,this._z=Math.atan2(-a,i));break;case"YZX":this._z=Math.asin(le(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-g,i),this._y=Math.atan2(-C,o)):(this._x=0,this._y=Math.atan2(s,w));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,i),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-g,w),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,B===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,B){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,B)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Ap=0,gu=new N,bs=new Oe,fi=new jt,zo=new N,xr=new N,Rp=new N,Cp=new Oe,xu=new N(1,0,0),_u=new N(0,1,0),yu=new N(0,0,1),vu={type:"added"},Ip={type:"removed"},Es={type:"childadded",child:null},gc={type:"childremoved",child:null},Qe=class Bt extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();let e=new N,t=new Ge,B=new Oe,n=new N(1,1,1);function o(){B.setFromEuler(t,!1)}function a(){t.setFromQuaternion(B,void 0,!1)}t._onChange(o),B._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:B},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Jt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,B){e.isVector3?zo.copy(e):zo.set(e,t,B);let n=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(xr,zo,this.up):fi.lookAt(zo,xr,this.up),this.quaternion.setFromRotationMatrix(fi),n&&(fi.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(fi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Es.child=e,this.dispatchEvent(Es),Es.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let B=0;B<arguments.length;B++)this.remove(arguments[B]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let B=0,n=this.children.length;B<n;B++){let o=this.children[B].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,B=[]){this[e]===t&&B.push(this);let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(e,t,B);return B}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let B=0,n=t.length;B<n;B++)t[B].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let B=0,n=t.length;B<n;B++)t[B].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,B=e.y,n=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*B-o[8]*n,o[13]+=B-o[1]*t-o[5]*B-o[9]*n,o[14]+=n-o[2]*t-o[6]*B-o[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let B=0,n=t.length;B<n;B++)t[B].updateMatrixWorld(e)}updateWorldMatrix(e,t,B=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||B)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,B=!0),t===!0){let o=this.children;for(let a=0,s=o.length;a<s;a++)o[a].updateWorldMatrix(!1,!0,B)}}toJSON(e){let t=e===void 0||typeof e=="string",B={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},B.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(s,r){return s[r.uuid]===void 0&&(s[r.uuid]=r.toJSON(e)),r.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let r=s.shapes;if(Array.isArray(r))for(let i=0,g=r.length;i<g;i++){let C=r[i];o(e.shapes,C)}else o(e.shapes,r)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let r=0,i=this.material.length;r<i;r++)s.push(o(e.materials,this.material[r]));n.material=s}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let r=this.animations[s];n.animations.push(o(e.animations,r))}}if(t){let s=a(e.geometries),r=a(e.materials),i=a(e.textures),g=a(e.images),C=a(e.shapes),l=a(e.skeletons),w=a(e.animations),Q=a(e.nodes);s.length>0&&(B.geometries=s),r.length>0&&(B.materials=r),i.length>0&&(B.textures=i),g.length>0&&(B.images=g),C.length>0&&(B.shapes=C),l.length>0&&(B.skeletons=l),w.length>0&&(B.animations=w),Q.length>0&&(B.nodes=Q)}return B.object=n,B;function a(s){let r=[];for(let i in s){let g=s[i];delete g.metadata,r.push(g)}return r}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let B=0;B<e.children.length;B++){let n=e.children[B];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new N(0,1,0),Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0,Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let e=this._hand;if(e)for(let t of A.hand.values())this._getHandJoint(e,t)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,e,t){let B=null,n=null,o=null,a=this._targetRay,s=this._grip,r=this._hand;if(A&&e.session.visibilityState!=="visible-blurred"){if(r&&A.hand){o=!0;for(let Q of A.hand.values()){let m=e.getJointPose(Q,t),u=this._getHandJoint(r,Q);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let i=r.joints["index-finger-tip"],g=r.joints["thumb-tip"],C=i.position.distanceTo(g.position),l=.02,w=.005;r.inputState.pinching&&C>l+w?(r.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!r.inputState.pinching&&C<=l-w&&(r.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else s!==null&&A.gripSpace&&(n=e.getPose(A.gripSpace,t),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(B=e.getPose(A.targetRaySpace,t),B===null&&n!==null&&(B=n),B!==null&&(a.matrix.fromArray(B.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,B.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(B.linearVelocity)):a.hasLinearVelocity=!1,B.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(B.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=B!==null),s!==null&&(s.visible=n!==null),r!==null&&(r.visible=o!==null),this}_getHandJoint(A,e){if(A.joints[e.jointName]===void 0){let t=new Te;t.matrixAutoUpdate=!1,t.visible=!1,A.joints[e.jointName]=t,A.add(t)}return A.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ko={h:0,s:0,l:0};function xc(A,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?A+(e-A)*6*t:t<1/2?e:t<2/3?A+(e-A)*6*(2/3-t):A}var qt=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let B=A;B&&B.isColor?this.copy(B):typeof B=="number"?this.setHex(B):typeof B=="string"&&this.setStyle(B)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=fn){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(A,e,t,B=de.workingColorSpace){return this.r=A,this.g=e,this.b=t,de.colorSpaceToWorking(this,B),this}setHSL(A,e,t,B=de.workingColorSpace){if(A=Mp(A,1),e=le(e,0,1),t=le(t,0,1),e===0)this.r=this.g=this.b=t;else{let n=t<=.5?t*(1+e):t+e-t*e,o=2*t-n;this.r=xc(o,n,A+1/3),this.g=xc(o,n,A),this.b=xc(o,n,A-1/3)}return de.colorSpaceToWorking(this,B),this}setStyle(A,e=fn){function t(n){n!==void 0&&parseFloat(n)<1&&Xt("Color: Alpha component of "+A+" will be ignored.")}let B;if(B=/^(\w+)\(([^\)]*)\)/.exec(A)){let n,o=B[1],a=B[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return t(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return t(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,e);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return t(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:Xt("Color: Unknown color model "+A)}}else if(B=/^\#([A-Fa-f\d]+)$/.exec(A)){let n=B[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(n,16),e);Xt("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=fn){let t=Dd[A.toLowerCase()];return t!==void 0?this.setHex(t,e):Xt("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=yi(A.r),this.g=yi(A.g),this.b=yi(A.b),this}copyLinearToSRGB(A){return this.r=zs(A.r),this.g=zs(A.g),this.b=zs(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=fn){return de.workingToColorSpace(on.copy(this),A),Math.round(le(on.r*255,0,255))*65536+Math.round(le(on.g*255,0,255))*256+Math.round(le(on.b*255,0,255))}getHexString(A=fn){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=de.workingColorSpace){de.workingToColorSpace(on.copy(this),e);let t=on.r,B=on.g,n=on.b,o=Math.max(t,B,n),a=Math.min(t,B,n),s,r,i=(a+o)/2;if(a===o)s=0,r=0;else{let g=o-a;switch(r=i<=.5?g/(o+a):g/(2-o-a),o){case t:s=(B-n)/g+(B<n?6:0);break;case B:s=(n-t)/g+2;break;case n:s=(t-B)/g+4;break}s/=6}return A.h=s,A.s=r,A.l=i,A}getRGB(A,e=de.workingColorSpace){return de.workingToColorSpace(on.copy(this),e),A.r=on.r,A.g=on.g,A.b=on.b,A}getStyle(A=fn){de.workingToColorSpace(on.copy(this),A);let e=on.r,t=on.g,B=on.b;return A!==fn?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${B.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(B*255)})`}offsetHSL(A,e,t){return this.getHSL(Ui),this.setHSL(Ui.h+A,Ui.s+e,Ui.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(Ui),A.getHSL(ko);let t=uc(Ui.h,ko.h,e),B=uc(Ui.s,ko.s,e),n=uc(Ui.l,ko.l,e);return this.setHSL(t,B,n),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,B=this.b,n=A.elements;return this.r=n[0]*e+n[3]*t+n[6]*B,this.g=n[1]*e+n[4]*t+n[7]*B,this.b=n[2]*e+n[5]*t+n[8]*B,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qt;qt.NAMES=Dd;var Br=class ct{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(e),this.density=t}clone(){return new ct(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},qs=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new N,pi=new N,_c=new N,mi=new N,Ts=new N,ws=new N,Mu=new N,yc=new N,vc=new N,Mc=new N,Sc=new Ie,bc=new Ie,Ec=new Ie,_i=class Pe{constructor(e=new N,t=new N,B=new N){this.a=e,this.b=t,this.c=B}static getNormal(e,t,B,n){n.subVectors(B,t),Hn.subVectors(e,t),n.cross(Hn);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,B,n,o){Hn.subVectors(n,t),pi.subVectors(B,t),_c.subVectors(e,t);let a=Hn.dot(Hn),s=Hn.dot(pi),r=Hn.dot(_c),i=pi.dot(pi),g=pi.dot(_c),C=a*i-s*s;if(C===0)return o.set(0,0,0),null;let l=1/C,w=(i*r-s*g)*l,Q=(a*g-s*r)*l;return o.set(1-w-Q,Q,w)}static containsPoint(e,t,B,n){return this.getBarycoord(e,t,B,n,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,B,n,o,a,s,r){return this.getBarycoord(e,t,B,n,mi)===null?(r.x=0,r.y=0,"z"in r&&(r.z=0),"w"in r&&(r.w=0),null):(r.setScalar(0),r.addScaledVector(o,mi.x),r.addScaledVector(a,mi.y),r.addScaledVector(s,mi.z),r)}static getInterpolatedAttribute(e,t,B,n,o,a){return Sc.setScalar(0),bc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,B),Ec.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Sc,o.x),a.addScaledVector(bc,o.y),a.addScaledVector(Ec,o.z),a}static isFrontFacing(e,t,B,n){return Hn.subVectors(B,t),pi.subVectors(e,t),Hn.cross(pi).dot(n)<0}set(e,t,B){return this.a.copy(e),this.b.copy(t),this.c.copy(B),this}setFromPointsAndIndices(e,t,B,n){return this.a.copy(e[t]),this.b.copy(e[B]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,B,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,B),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pe.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pe.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,B,n,o){return Pe.getInterpolation(e,this.a,this.b,this.c,t,B,n,o)}containsPoint(e){return Pe.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pe.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let B=this.a,n=this.b,o=this.c,a,s;Ts.subVectors(n,B),ws.subVectors(o,B),yc.subVectors(e,B);let r=Ts.dot(yc),i=ws.dot(yc);if(r<=0&&i<=0)return t.copy(B);vc.subVectors(e,n);let g=Ts.dot(vc),C=ws.dot(vc);if(g>=0&&C<=g)return t.copy(n);let l=r*C-g*i;if(l<=0&&r>=0&&g<=0&&r-g>0)return a=r/(r-g),t.copy(B).addScaledVector(Ts,a);Mc.subVectors(e,o);let w=Ts.dot(Mc),Q=ws.dot(Mc);if(Q>=0&&w<=Q)return t.copy(o);let m=w*i-r*Q;if(m<=0&&i>=0&&Q<=0)return s=i/(i-Q),t.copy(B).addScaledVector(ws,s);let u=g*Q-w*C;if(u<=0&&C-g>=0&&w-Q>=0)return Mu.subVectors(o,n),s=(C-g)/(C-g+(w-Q)),t.copy(n).addScaledVector(Mu,s);let I=1/(u+m+l);return a=m*I,s=l*I,t.copy(B).addScaledVector(Ts,a).addScaledVector(ws,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(A=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(Gn.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(Gn.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=Gn.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let n=t.getAttribute("position");if(e===!0&&n!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let o=0,a=n.count;o<a;o++)A.isMesh===!0?A.getVertexPosition(o,Gn):Gn.fromBufferAttribute(n,o),Gn.applyMatrix4(A.matrixWorld),this.expandByPoint(Gn);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ho.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)),Ho.applyMatrix4(A.matrixWorld),this.union(Ho)}let B=A.children;for(let n=0,o=B.length;n<o;n++)this.expandByObject(B[n],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,Gn),Gn.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(_r),Go.subVectors(this.max,_r),As.subVectors(A.a,_r),Rs.subVectors(A.b,_r),Cs.subVectors(A.c,_r),Fi.subVectors(Rs,As),Oi.subVectors(Cs,Rs),is.subVectors(As,Cs);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-is.z,is.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,is.z,0,-is.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-is.y,is.x,0];return!Tc(e,As,Rs,Cs,Go)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,As,Rs,Cs,Go))?!1:(Vo.crossVectors(Fi,Oi),e=[Vo.x,Vo.y,Vo.z],Tc(e,As,Rs,Cs,Go))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,Gn).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(Gn).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(gi),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Ho=new ei,As=new N,Rs=new N,Cs=new N,Fi=new N,Oi=new N,is=new N,_r=new N,Go=new N,Vo=new N,ss=new N;function Tc(A,e,t,B,n){for(let o=0,a=A.length-3;o<=a;o+=3){ss.fromArray(A,o);let s=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),r=e.dot(ss),i=t.dot(ss),g=B.dot(ss);if(Math.max(-Math.max(r,i,g),Math.min(r,i,g))>s)return!1}return!0}var ke=new N,Wo=new ht,Lp=0,De=class extends ti{constructor(A,e,t=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=xh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=A!==void 0?kl(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let B=0,n=this.itemSize;B<n;B++)this.array[A+B]=e.array[t+B];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(A),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(A),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(A),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(A),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(A),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=this._denormalize(t)),t}setComponent(A,e,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(A,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(A,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(A,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(A,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,B){return A*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t),B=this._normalize(B)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=B,this}setXYZW(A,e,t,B,n){return A*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t),B=this._normalize(B),n=this._normalize(n)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=B,this.array[A+3]=n,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let e=this._normalizationScale;return e!==void 0?Math.max(A/e,-1):Pd(A,this.array)}_normalize(A){let e=this._normalizationScale;return e!==void 0?Math.round(A*e):Ld(A,this.array)}},zr=class extends De{constructor(A,e,t){super(new Uint16Array(A),e,t)}},kr=class extends De{constructor(A,e,t){super(new Uint32Array(A),e,t)}},kt=class extends De{constructor(A,e,t){super(new Float32Array(A),e,t)}},Dp=new ei,yr=new N,wc=new N,Wn=class{constructor(A=new N,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):Dp.setFromPoints(A).getCenter(t);let B=0;for(let n=0,o=A.length;n<o;n++)B=Math.max(B,t.distanceToSquared(A[n]));return this.radius=Math.sqrt(B),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;yr.subVectors(A,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),B=(t-this.radius)*.5;this.center.addScaledVector(yr,B/t),this.radius+=B}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(wc.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(yr.copy(A.center).add(wc)),this.expandByPoint(yr.copy(A.center).sub(wc))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},Np=0,Ln=new jt,Ac=new Qe,Is=new N,Sn=new ei,vr=new ei,Ke=new N,xe=class Ft extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,B=0){this.groups.push({start:e,count:t,materialIndex:B})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let B=this.attributes.normal;if(B!==void 0){let o=new Jt().getNormalMatrix(e);B.applyNormalMatrix(o),B.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,B){return Ln.makeTranslation(e,t,B),this.applyMatrix4(Ln),this}scale(e,t,B){return Ln.makeScale(e,t,B),this.applyMatrix4(Ln),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let B=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];B.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(B,3))}else{let B=Math.min(e.length,t.count);for(let n=0;n<B;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let B=0,n=t.length;B<n;B++){let o=t[B];Sn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let B=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];vr.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(Sn.min,vr.min),Sn.expandByPoint(Ke),Ke.addVectors(Sn.max,vr.max),Sn.expandByPoint(Ke)):(Sn.expandByPoint(vr.min),Sn.expandByPoint(vr.max))}Sn.getCenter(B);let n=0;for(let o=0,a=e.count;o<a;o++)Ke.fromBufferAttribute(e,o),n=Math.max(n,B.distanceToSquared(Ke));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],r=this.morphTargetsRelative;for(let i=0,g=s.count;i<g;i++)Ke.fromBufferAttribute(s,i),r&&(Is.fromBufferAttribute(e,i),Ke.add(Is)),n=Math.max(n,B.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let B=t.position,n=t.normal,o=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==B.count)&&(a=new De(new Float32Array(4*B.count),4),this.setAttribute("tangent",a));let s=[],r=[],i=new Uint8Array(B.count);for(let J=0;J<B.count;J++)s[J]=new N,r[J]=new N;let g=new N,C=new N,l=new N,w=new ht,Q=new ht,m=new ht,u=new N,I=new N;function p(J,X,D){i[J]=i[X]=i[D]=1,g.fromBufferAttribute(B,J),C.fromBufferAttribute(B,X),l.fromBufferAttribute(B,D),w.fromBufferAttribute(o,J),Q.fromBufferAttribute(o,X),m.fromBufferAttribute(o,D),C.sub(g),l.sub(g),Q.sub(w),m.sub(w);let K=1/(Q.x*m.y-m.x*Q.y);isFinite(K)&&(u.copy(C).multiplyScalar(m.y).addScaledVector(l,-Q.y).multiplyScalar(K),I.copy(l).multiplyScalar(Q.x).addScaledVector(C,-m.x).multiplyScalar(K),s[J].add(u),s[X].add(u),s[D].add(u),r[J].add(I),r[X].add(I),r[D].add(I))}let G=this.groups;G.length===0&&(G=[{start:0,count:e.count}]);for(let J=0,X=G.length;J<X;++J){let D=G[J],K=D.start,W=D.count;for(let M=K,S=K+W;M<S;M+=3)p(e.getX(M+0),e.getX(M+1),e.getX(M+2))}let H=new N,c=new N,h=new N,E=new N;function d(J){h.fromBufferAttribute(n,J),E.copy(h);let X=s[J];H.copy(X),H.sub(h.multiplyScalar(h.dot(X))).normalize(),c.crossVectors(E,X);let D=c.dot(r[J])<0?-1:1;a.setXYZW(J,H.x,H.y,H.z,D)}for(let J=0,X=B.count;J<X;++J)i[J]&&d(J);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let B=this.getAttribute("normal");if(B===void 0||B.count!==t.count)B=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",B);else for(let l=0,w=B.count;l<w;l++)B.setXYZ(l,0,0,0);let n=new N,o=new N,a=new N,s=new N,r=new N,i=new N,g=new N,C=new N;if(e)for(let l=0,w=e.count;l<w;l+=3){let Q=e.getX(l+0),m=e.getX(l+1),u=e.getX(l+2);n.fromBufferAttribute(t,Q),o.fromBufferAttribute(t,m),a.fromBufferAttribute(t,u),g.subVectors(a,o),C.subVectors(n,o),g.cross(C),s.fromBufferAttribute(B,Q),r.fromBufferAttribute(B,m),i.fromBufferAttribute(B,u),s.add(g),r.add(g),i.add(g),B.setXYZ(Q,s.x,s.y,s.z),B.setXYZ(m,r.x,r.y,r.z),B.setXYZ(u,i.x,i.y,i.z)}else for(let l=0,w=t.count;l<w;l+=3)n.fromBufferAttribute(t,l+0),o.fromBufferAttribute(t,l+1),a.fromBufferAttribute(t,l+2),g.subVectors(a,o),C.subVectors(n,o),g.cross(C),B.setXYZ(l+0,g.x,g.y,g.z),B.setXYZ(l+1,g.x,g.y,g.z),B.setXYZ(l+2,g.x,g.y,g.z);this.normalizeNormals(),B.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,B=e.count;t<B;t++)Ke.fromBufferAttribute(e,t),Ke.normalize(),e.setXYZ(t,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function e(s,r){let i=s.array,g=s.itemSize,C=s.normalized,l=new i.constructor(r.length*g),w=0,Q=0;for(let m=0,u=r.length;m<u;m++){s.isInterleavedBufferAttribute?w=r[m]*s.data.stride+s.offset:w=r[m]*g;for(let I=0;I<g;I++)l[Q++]=i[w++]}return new De(l,g,C)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Ft,B=this.index.array,n=this.attributes;for(let s in n){let r=n[s],i=e(r,B);t.setAttribute(s,i)}let o=this.morphAttributes;for(let s in o){let r=[],i=o[s];for(let g=0,C=i.length;g<C;g++){let l=i[g],w=e(l,B);r.push(w)}t.morphAttributes[s]=r}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,r=a.length;s<r;s++){let i=a[s];t.addGroup(i.start,i.count,i.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let r=this.parameters;for(let i in r)r[i]!==void 0&&(e[i]=r[i]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let B=this.attributes;for(let r in B){let i=B[r];e.data.attributes[r]=i.toJSON(e.data)}let n={},o=!1;for(let r in this.morphAttributes){let i=this.morphAttributes[r],g=[];for(let C=0,l=i.length;C<l;C++){let w=i[C];g.push(w.toJSON(e.data))}g.length>0&&(n[r]=g,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let B=e.index;B!==null&&this.setIndex(B.clone());let n=e.attributes;for(let i in n){let g=n[i];this.setAttribute(i,g.clone(t))}let o=e.morphAttributes;for(let i in o){let g=[],C=o[i];for(let l=0,w=C.length;l<w;l++)g.push(C[l].clone(t));this.morphAttributes[i]=g}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let i=0,g=a.length;i<g;i++){let C=a[i];this.addGroup(C.start,C.count,C.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let r=e.boundingSphere;return r!==null&&(this.boundingSphere=r.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let B=0,n=this.stride;B<n;B++)this.array[A+B]=e.array[t+B];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let e=Su(this.array);A.arrayBuffers[e]===void 0&&(A.arrayBuffers[e]=this.array.slice(0).buffer);let t=new this.array.constructor(A.arrayBuffers[e]),B=new this.constructor(t,this.stride);return B.setUsage(this.usage),B}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let e=Su(this.array);A.arrayBuffers[e]===void 0&&(A.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let t={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}};function Su(A){return A.buffer._uuid===void 0&&(A.buffer._uuid=Zi()),A.byteOffset===0&&A.byteLength===A.buffer.byteLength?A.buffer._uuid:A.buffer._uuid+":"+A.byteOffset+":"+A.byteLength}var dn=new N,Ys=class Yt{constructor(e,t,B,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=B,this.normalized=n,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,B=this.data.count;t<B;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,B=this.count;t<B;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,B=this.count;t<B;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let B=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(B=this._denormalize(B)),B}setComponent(e,t,B){return this.normalized&&(B=this._normalize(B)),this.data.array[e*this.data.stride+this.offset+t]=B,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,B){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),B=this._normalize(B)),this.data.array[e+0]=t,this.data.array[e+1]=B,this}setXYZ(e,t,B,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),B=this._normalize(B),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=B,this.data.array[e+2]=n,this}setXYZW(e,t,B,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),B=this._normalize(B),n=this._normalize(n),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=B,this.data.array[e+2]=n,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let B=0;B<this.count;B++){let n=B*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yt(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let B=0;B<this.count;B++){let n=B*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[n+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ld(e,this.data.array)}},Rc=new N,Up=new N,Fp=new Jt,Vn=class{constructor(A=new N(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,B){return this.normal.set(A,e,t),this.constant=B,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let B=Rc.subVectors(t,e).cross(Up.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(B,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e,t=!0){let B=A.delta(Rc),n=this.normal.dot(B);if(n===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let o=-(A.start.dot(this.normal)+this.constant)/n;return t===!0&&(o<0||o>1)?null:e.copy(A.start).addScaledVector(B,o)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Fp.getNormalMatrix(A),B=this.coplanarPoint(Rc).applyMatrix4(A),n=this.normal.applyMatrix3(t).normalize();return this.constant=-B.dot(n),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},Op=0,ni=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=er,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=jc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let B=this[e];if(B===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}B&&B.isColor?B.set(t):B&&B.isVector2&&t&&t.isVector2||B&&B.isEuler&&t&&t.isEuler||B&&B.isVector3&&t&&t.isVector3?B.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,t.blending=this.blending,t.side=this.side,t.shadowSide=this.shadowSide,t.vertexColors=this.vertexColors,t.opacity=this.opacity,t.transparent=this.transparent,t.blendSrc=this.blendSrc,t.blendDst=this.blendDst,t.blendEquation=this.blendEquation,t.blendSrcAlpha=this.blendSrcAlpha,t.blendDstAlpha=this.blendDstAlpha,t.blendEquationAlpha=this.blendEquationAlpha,t.blendColor=this.blendColor.getHex(),t.blendAlpha=this.blendAlpha,t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.clipIntersection=this.clipIntersection,t.clipShadows=this.clipShadows,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,t.stencilWrite=this.stencilWrite,t.polygonOffset=this.polygonOffset,t.polygonOffsetFactor=this.polygonOffsetFactor,t.polygonOffsetUnits=this.polygonOffsetUnits,t.dithering=this.dithering,t.alphaTest=this.alphaTest,t.alphaHash=this.alphaHash,t.alphaToCoverage=this.alphaToCoverage,t.premultipliedAlpha=this.premultipliedAlpha,t.forceSinglePass=this.forceSinglePass,t.allowOverride=this.allowOverride,t.visible=this.visible,t.toneMapped=this.toneMapped,t.name=this.name,this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(t.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(t.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(t.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(t.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(t.rotation=this.rotation),this.depthPacking!==void 0&&(t.depthPacking=this.depthPacking),this.linewidth!==void 0&&(t.linewidth=this.linewidth),this.linecap!==void 0&&(t.linecap=this.linecap),this.linejoin!==void 0&&(t.linejoin=this.linejoin),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.wireframe!==void 0&&(t.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(t.flatShading=this.flatShading),this.fog!==void 0&&(t.fog=this.fog),Object.keys(this.userData).length>0&&(t.userData=this.userData);function B(n){let o=[];for(let a in n){let s=n[a];delete s.metadata,o.push(s)}return o}if(e){let n=B(A.textures),o=B(A.images);n.length>0&&(t.textures=n),o.length>0&&(t.images=o)}return t}fromJSON(A,e){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(t=>new Vn().fromJSON(t))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=e[A.map]||null),A.matcap!==void 0&&(this.matcap=e[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=e[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=e[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=e[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let t=A.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ht().fromArray(t)}return A.displacementMap!==void 0&&(this.displacementMap=e[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=e[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=e[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=e[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=e[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=e[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=e[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=e[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=e[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=e[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=e[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=e[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=e[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=e[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=e[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=e[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let B=e.length;t=new Array(B);for(let n=0;n!==B;++n)t[n]=e[n].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},Zs=class extends ni{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Ps,Mr=new N,Ls=new N,Ds=new N,Ns=new ht,Sr=new ht,Nd=new jt,Xo=new N,br=new N,qo=new N,bu=new ht,Cc=new ht,Eu=new ht,Gr=class extends Qe{constructor(A=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new Hr(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Ys(t,3,0,!1)),Ps.setAttribute("uv",new Ys(t,2,3,!1))}this.geometry=Ps,this.material=A,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,e){A.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Nd.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ds.z);let t=this.material.rotation,B,n;t!==0&&(n=Math.cos(t),B=Math.sin(t));let o=this.center;Yo(Xo.set(-.5,-.5,0),Ds,o,Ls,B,n),Yo(br.set(.5,-.5,0),Ds,o,Ls,B,n),Yo(qo.set(.5,.5,0),Ds,o,Ls,B,n),bu.set(0,0),Cc.set(1,0),Eu.set(1,1);let a=A.ray.intersectTriangle(Xo,br,qo,!1,Mr);if(a===null&&(Yo(br.set(-.5,.5,0),Ds,o,Ls,B,n),Cc.set(0,1),a=A.ray.intersectTriangle(Xo,qo,br,!1,Mr),a===null))return;let s=A.ray.origin.distanceTo(Mr);s<A.near||s>A.far||e.push({distance:s,point:Mr.clone(),uv:_i.getInterpolation(Mr,Xo,br,qo,bu,Cc,Eu,new ht),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}toJSON(A){let e=super.toJSON(A);return e.object.center=this.center.toArray(),e}};function Yo(A,e,t,B,n,o){Ns.subVectors(A,t).addScalar(.5).multiply(B),n!==void 0?(Sr.x=o*Ns.x-n*Ns.y,Sr.y=n*Ns.x+o*Ns.y):Sr.copy(Ns),A.copy(e),A.x+=Sr.x,A.y+=Sr.y,A.applyMatrix4(Nd)}var xi=new N,Ic=new N,Zo=new N,Jo=new N,Vr=class{constructor(A=new N,e=new N(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,xi)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=xi.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(A))}distanceSqToSegment(A,e,t,B){Ic.copy(A).add(e).multiplyScalar(.5),Zo.copy(e).sub(A).normalize(),Jo.copy(this.origin).sub(Ic);let n=A.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Jo.dot(this.direction),s=-Jo.dot(Zo),r=Jo.lengthSq(),i=Math.abs(1-o*o),g,C,l,w;if(i>0)if(g=o*s-a,C=o*a-s,w=n*i,g>=0)if(C>=-w)if(C<=w){let Q=1/i;g*=Q,C*=Q,l=g*(g+o*C+2*a)+C*(o*g+C+2*s)+r}else C=n,g=Math.max(0,-(o*C+a)),l=-g*g+C*(C+2*s)+r;else C=-n,g=Math.max(0,-(o*C+a)),l=-g*g+C*(C+2*s)+r;else C<=-w?(g=Math.max(0,-(-o*n+a)),C=g>0?-n:Math.min(Math.max(-n,-s),n),l=-g*g+C*(C+2*s)+r):C<=w?(g=0,C=Math.min(Math.max(-n,-s),n),l=C*(C+2*s)+r):(g=Math.max(0,-(o*n+a)),C=g>0?n:Math.min(Math.max(-n,-s),n),l=-g*g+C*(C+2*s)+r);else C=o>0?-n:n,g=Math.max(0,-(o*C+a)),l=-g*g+C*(C+2*s)+r;return t&&t.copy(this.origin).addScaledVector(this.direction,g),B&&B.copy(Ic).addScaledVector(Zo,C),l}intersectSphere(A,e){if(A.radius<0)return null;xi.subVectors(A.center,this.origin);let t=xi.dot(this.direction),B=xi.dot(xi)-t*t,n=A.radius*A.radius;if(B>n)return null;let o=Math.sqrt(n-B),a=t-o,s=t+o;return s<0?null:a<0?this.at(s,e):this.at(a,e)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,B,n,o,a,s,r=1/this.direction.x,i=1/this.direction.y,g=1/this.direction.z,C=this.origin;return r>=0?(t=(A.min.x-C.x)*r,B=(A.max.x-C.x)*r):(t=(A.max.x-C.x)*r,B=(A.min.x-C.x)*r),i>=0?(n=(A.min.y-C.y)*i,o=(A.max.y-C.y)*i):(n=(A.max.y-C.y)*i,o=(A.min.y-C.y)*i),t>o||n>B||((n>t||isNaN(t))&&(t=n),(o<B||isNaN(B))&&(B=o),g>=0?(a=(A.min.z-C.z)*g,s=(A.max.z-C.z)*g):(a=(A.max.z-C.z)*g,s=(A.min.z-C.z)*g),t>s||a>B)||((a>t||t!==t)&&(t=a),(s<B||B!==B)&&(B=s),B<0)?null:this.at(t>=0?t:B,e)}intersectsBox(A){return this.intersectBox(A,xi)!==null}intersectTriangle(A,e,t,B,n){let o=this.origin,a=this.direction,s=a.x,r=a.y,i=a.z,g=A.x-o.x,C=A.y-o.y,l=A.z-o.z,w=e.x-o.x,Q=e.y-o.y,m=e.z-o.z,u=t.x-o.x,I=t.y-o.y,p=t.z-o.z,G=Math.abs(s),H=Math.abs(r),c=Math.abs(i),h,E,d,J,X,D,K,W,M,S,U,x;if(G>=H&&G>=c?(d=s,D=g,M=w,x=u,s>=0?(h=r,E=i,J=C,X=l,K=Q,W=m,S=I,U=p):(h=i,E=r,J=l,X=C,K=m,W=Q,S=p,U=I)):H>=c?(d=r,D=C,M=Q,x=I,r>=0?(h=i,E=s,J=l,X=g,K=m,W=w,S=p,U=u):(h=s,E=i,J=g,X=l,K=w,W=m,S=u,U=p)):(d=i,D=l,M=m,x=p,i>=0?(h=s,E=r,J=g,X=C,K=w,W=Q,S=u,U=I):(h=r,E=s,J=C,X=g,K=Q,W=w,S=I,U=u)),d===0)return null;let AA=h/d,k=E/d,v=1/d,$=J-AA*D,aA=X-k*D,T=K-AA*M,eA=W-k*M,QA=S-AA*x,mA=U-k*x,EA=QA*eA-mA*T,L=$*mA-aA*QA,oA=T*aA-eA*$;if(B){if(EA<0||L<0||oA<0)return null}else if((EA<0||L<0||oA<0)&&(EA>0||L>0||oA>0))return null;let gA=EA+L+oA;if(gA===0)return null;let _=v*(EA*D+L*M+oA*x);return(gA>0?_<0:_>0)?null:this.at(_/gA,n)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends ni{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Tu=new jt,rs=new Vr,Ko=new Wn,wu=new N,$o=new N,Qo=new N,jo=new N,Pc=new N,ta=new N,Au=new N,ea=new N,ce=class extends Qe{constructor(A=new xe,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let A=this.geometry.morphAttributes,e=Object.keys(A);if(e.length>0){let t=A[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let B=0,n=t.length;B<n;B++){let o=t[B].name||String(B);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=B}}}}getVertexPosition(A,e){let t=this.geometry,B=t.attributes.position,n=t.morphAttributes.position,o=t.morphTargetsRelative;e.fromBufferAttribute(B,A);let a=this.morphTargetInfluences;if(n&&a){ta.set(0,0,0);for(let s=0,r=n.length;s<r;s++){let i=a[s],g=n[s];i!==0&&(Pc.fromBufferAttribute(g,A),o?ta.addScaledVector(Pc,i):ta.addScaledVector(Pc.sub(e),i))}e.add(ta)}return e}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,e){let t=this.geometry,B=this.material,n=this.matrixWorld;B!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Ko.copy(t.boundingSphere),Ko.applyMatrix4(n),rs.copy(A.ray).recast(A.near),!(Ko.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ko,wu)===null||rs.origin.distanceToSquared(wu)>(A.far-A.near)**2))&&(Tu.copy(n).invert(),rs.copy(A.ray).applyMatrix4(Tu),!(t.boundingBox!==null&&rs.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,rs)))}_computeIntersections(A,e,t){let B,n=this.geometry,o=this.material,a=n.index,s=n.attributes.position,r=n.attributes.uv,i=n.attributes.uv1,g=n.attributes.normal,C=n.groups,l=n.drawRange;if(a!==null)if(Array.isArray(o))for(let w=0,Q=C.length;w<Q;w++){let m=C[w],u=o[m.materialIndex],I=Math.max(m.start,l.start),p=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let G=I,H=p;G<H;G+=3){let c=a.getX(G),h=a.getX(G+1),E=a.getX(G+2);B=na(this,u,A,t,r,i,g,c,h,E),B&&(B.faceIndex=Math.floor(G/3),B.face.materialIndex=m.materialIndex,e.push(B))}}else{let w=Math.max(0,l.start),Q=Math.min(a.count,l.start+l.count);for(let m=w,u=Q;m<u;m+=3){let I=a.getX(m),p=a.getX(m+1),G=a.getX(m+2);B=na(this,o,A,t,r,i,g,I,p,G),B&&(B.faceIndex=Math.floor(m/3),e.push(B))}}else if(s!==void 0)if(Array.isArray(o))for(let w=0,Q=C.length;w<Q;w++){let m=C[w],u=o[m.materialIndex],I=Math.max(m.start,l.start),p=Math.min(s.count,Math.min(m.start+m.count,l.start+l.count));for(let G=I,H=p;G<H;G+=3){let c=G,h=G+1,E=G+2;B=na(this,u,A,t,r,i,g,c,h,E),B&&(B.faceIndex=Math.floor(G/3),B.face.materialIndex=m.materialIndex,e.push(B))}}else{let w=Math.max(0,l.start),Q=Math.min(s.count,l.start+l.count);for(let m=w,u=Q;m<u;m+=3){let I=m,p=m+1,G=m+2;B=na(this,o,A,t,r,i,g,I,p,G),B&&(B.faceIndex=Math.floor(m/3),e.push(B))}}}};function Bp(A,e,t,B,n,o,a,s){let r;if(e.side===en?r=B.intersectTriangle(a,o,n,!0,s):r=B.intersectTriangle(n,o,a,e.side===qi,s),r===null)return null;ea.copy(s),ea.applyMatrix4(A.matrixWorld);let i=t.ray.origin.distanceTo(ea);return i<t.near||i>t.far?null:{distance:i,point:ea.clone(),object:A}}function na(A,e,t,B,n,o,a,s,r,i){A.getVertexPosition(s,$o),A.getVertexPosition(r,Qo),A.getVertexPosition(i,jo);let g=Bp(A,e,t,B,$o,Qo,jo,Au);if(g){let C=new N;_i.getBarycoord(Au,$o,Qo,jo,C),n&&(g.uv=_i.getInterpolatedAttribute(n,s,r,i,C,new ht)),o&&(g.uv1=_i.getInterpolatedAttribute(o,s,r,i,C,new ht)),a&&(g.normal=_i.getInterpolatedAttribute(a,s,r,i,C,new N),g.normal.dot(B.direction)>0&&g.normal.multiplyScalar(-1));let l={a:s,b:r,c:i,normal:new N,materialIndex:0};_i.getNormal($o,Qo,jo,l.normal),g.face=l,g.barycoord=C}return g}var Wr=class extends mn{constructor(A=null,e=1,t=1,B,n,o,a,s,r=$e,i=$e,g,C){super(null,o,a,s,r,i,B,n,g,C),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Js=class extends De{constructor(A,e,t,B=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=B}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Us=new jt,Ru=new jt,ia=[],Cu=new ei,zp=new jt,Er=new ce,Tr=new Wn,Tn=class extends ce{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let B=0;B<t;B++)this.setMatrixAt(B,zp)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Us),Cu.copy(A.boundingBox).applyMatrix4(Us),this.boundingBox.union(Cu)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Us),Tr.copy(A.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Tr)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){return e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,B=this.morphTexture.source.data.data,n=t.length+1,o=A*n+1;for(let a=0;a<t.length;a++)t[a]=B[o+a]}raycast(A,e){let t=this.matrixWorld,B=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(t),A.ray.intersectsSphere(Tr)!==!1))for(let n=0;n<B;n++){this.getMatrixAt(n,Us),Ru.multiplyMatrices(t,Us),Er.matrixWorld=Ru,Er.raycast(A,ia);for(let o=0,a=ia.length;o<a;o++){let s=ia[o];s.instanceId=n,s.object=this,e.push(s)}ia.length=0}}setColorAt(A,e){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,e){return e.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,e){let t=e.morphTargetInfluences,B=t.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(B*this.count),B,this.count,rl,Fn));let n=this.morphTexture.source.data.data,o=0;for(let r=0;r<t.length;r++)o+=t[r];let a=this.geometry.morphTargetsRelative?1:1-o,s=B*A;return n[s]=a,n.set(t,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new Wn,kp=new ht(.5,.5),sa=new N,zi=class{constructor(A=new Vn,e=new Vn,t=new Vn,B=new Vn,n=new Vn,o=new Vn){this.planes=[A,e,t,B,n,o]}set(A,e,t,B,n,o){let a=this.planes;return a[0].copy(A),a[1].copy(e),a[2].copy(t),a[3].copy(B),a[4].copy(n),a[5].copy(o),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=Dn,t=!1){let B=this.planes,n=A.elements,o=n[0],a=n[1],s=n[2],r=n[3],i=n[4],g=n[5],C=n[6],l=n[7],w=n[8],Q=n[9],m=n[10],u=n[11],I=n[12],p=n[13],G=n[14],H=n[15];if(B[0].setComponents(r-o,l-i,u-w,H-I).normalize(),B[1].setComponents(r+o,l+i,u+w,H+I).normalize(),B[2].setComponents(r+a,l+g,u+Q,H+p).normalize(),B[3].setComponents(r-a,l-g,u-Q,H-p).normalize(),t)B[4].setComponents(s,C,m,G).normalize(),B[5].setComponents(r-s,l-C,u-m,H-G).normalize();else if(B[4].setComponents(r-s,l-C,u-m,H-G).normalize(),e===Dn)B[5].setComponents(r+s,l+C,u+m,H+G).normalize();else if(e===Gs)B[5].setComponents(s,C,m,G).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),os.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(A){os.center.set(0,0,0);let e=kp.distanceTo(A.center);return os.radius=.7071067811865476+e,os.applyMatrix4(A.matrixWorld),this.intersectsSphere(os)}intersectsSphere(A){let e=this.planes,t=A.center,B=-A.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<B)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let B=e[t];if(sa.x=B.normal.x>0?A.max.x:A.min.x,sa.y=B.normal.y>0?A.max.y:A.min.y,sa.z=B.normal.z>0?A.max.z:A.min.z,B.distanceToPoint(sa)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new jt,Aa=class Dt{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,B=this._frustums;for(let n=0;n<t.length;n++){let o=t[n];Iu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),B[n]===void 0&&(B[n]=new zi),B[n].setFromProjectionMatrix(Iu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let B=0;B<this._count;B++)if(t[B].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let B=0;B<this._count;B++)if(t[B].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let B=0;B<this._count;B++)if(t[B].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let B=0;B<this._count;B++)if(t[B].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let B=0;B<this._count;B++)if(t[B].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,B=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new zi),t[n].copy(B[n]);return this._count=e._count,this}clone(){return new Dt().copy(this)}},Ks=class extends ni{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Ra=new N,Ca=new N,Pu=new jt,wr=new Vr,ra=new Wn,Lc=new N,Lu=new N,Ia=class extends Qe{constructor(A=new xe,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let B=1,n=e.count;B<n;B++)Ra.fromBufferAttribute(e,B-1),Ca.fromBufferAttribute(e,B),t[B]=t[B-1],t[B]+=Ra.distanceTo(Ca);A.setAttribute("lineDistance",new kt(t,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,e){let t=this.geometry,B=this.matrixWorld,n=A.params.Line.threshold,o=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere),ra.applyMatrix4(B),ra.radius+=n,A.ray.intersectsSphere(ra)===!1)return;Pu.copy(B).invert(),wr.copy(A.ray).applyMatrix4(Pu);let a=n/((this.scale.x+this.scale.y+this.scale.z)/3),s=a*a,r=this.isLineSegments?2:1,i=t.index,g=t.attributes.position;if(i!==null){let C=Math.max(0,o.start),l=Math.min(i.count,o.start+o.count);for(let w=C,Q=l-1;w<Q;w+=r){let m=i.getX(w),u=i.getX(w+1),I=oa(this,A,wr,s,m,u,w);I&&e.push(I)}if(this.isLineLoop){let w=i.getX(l-1),Q=i.getX(C),m=oa(this,A,wr,s,w,Q,l-1);m&&e.push(m)}}else{let C=Math.max(0,o.start),l=Math.min(g.count,o.start+o.count);for(let w=C,Q=l-1;w<Q;w+=r){let m=oa(this,A,wr,s,w,w+1,w);m&&e.push(m)}if(this.isLineLoop){let w=oa(this,A,wr,s,l-1,C,l-1);w&&e.push(w)}}}updateMorphTargets(){let A=this.geometry.morphAttributes,e=Object.keys(A);if(e.length>0){let t=A[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let B=0,n=t.length;B<n;B++){let o=t[B].name||String(B);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=B}}}}};function oa(A,e,t,B,n,o,a){let s=A.geometry.attributes.position;if(Ra.fromBufferAttribute(s,n),Ca.fromBufferAttribute(s,o),t.distanceSqToSegment(Ra,Ca,Lc,Lu)>B)return;Lc.applyMatrix4(A.matrixWorld);let r=e.ray.origin.distanceTo(Lc);if(!(r<e.near||r>e.far))return{distance:r,point:Lu.clone().applyMatrix4(A.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:A}}var Du=new N,Nu=new N,Xr=class extends Ia{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let B=0,n=e.count;B<n;B+=2)Du.fromBufferAttribute(e,B),Nu.fromBufferAttribute(e,B+1),t[B]=B===0?0:t[B-1],t[B+1]=t[B]+Du.distanceTo(Nu);A.setAttribute("lineDistance",new kt(t,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends mn{constructor(A=[],e=fs,t,B,n,o,a,s,r,i){super(A,e,t,B,n,o,a,s,r,i),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Yr=class extends mn{constructor(A,e,t,B,n,o,a,s,r){super(A,e,t,B,n,o,a,s,r),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class extends mn{constructor(A,e,t=Xn,B,n,o,a=$e,s=$e,r,i=vi,g=1){if(i!==vi&&i!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let C={width:A,height:e,depth:g};super(C,B,n,o,a,s,i,t,r),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new Ws(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return e.compareFunction=this.compareFunction,e}},Zr=class extends Si{constructor(A,e=Xn,t=fs,B,n,o=$e,a=$e,s,r=vi){let i={width:A,height:A,depth:1},g=[i,i,i,i,i,i];super(A,A,e,t,B,n,o,a,s,r),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},Jr=class extends mn{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},ii=class Mt extends xe{constructor(e=1,t=1,B=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:B,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let r=[],i=[],g=[],C=[],l=0,w=0;Q("z","y","x",-1,-1,B,t,e,a,o,0),Q("z","y","x",1,-1,B,t,-e,a,o,1),Q("x","z","y",1,1,e,B,t,n,a,2),Q("x","z","y",1,-1,e,B,-t,n,a,3),Q("x","y","z",1,-1,e,t,B,n,o,4),Q("x","y","z",-1,-1,e,t,-B,n,o,5),this.setIndex(r),this.setAttribute("position",new kt(i,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(C,2));function Q(m,u,I,p,G,H,c,h,E,d,J){let X=H/E,D=c/d,K=H/2,W=c/2,M=h/2,S=E+1,U=d+1,x=0,AA=0,k=new N;for(let v=0;v<U;v++){let $=v*D-W;for(let aA=0;aA<S;aA++){let T=aA*X-K;k[m]=T*p,k[u]=$*G,k[I]=M,i.push(k.x,k.y,k.z),k[m]=0,k[u]=0,k[I]=h>0?1:-1,g.push(k.x,k.y,k.z),C.push(aA/E),C.push(1-v/d),x+=1}}for(let v=0;v<d;v++)for(let $=0;$<E;$++){let aA=l+$+S*v,T=l+$+S*(v+1),eA=l+($+1)+S*(v+1),QA=l+($+1)+S*v;r.push(aA,T,QA),r.push(T,eA,QA),AA+=6}s.addGroup(w,AA,J),w+=AA,l+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ki=class Kt extends xe{constructor(e=1,t=32,B=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:B,thetaLength:n},t=Math.max(3,t);let o=[],a=[],s=[],r=[],i=new N,g=new ht;a.push(0,0,0),s.push(0,0,1),r.push(.5,.5);for(let C=0,l=3;C<=t;C++,l+=3){let w=B+C/t*n;i.x=e*Math.cos(w),i.y=e*Math.sin(w),a.push(i.x,i.y,i.z),s.push(0,0,1),g.x=(a[l]/e+1)/2,g.y=(a[l+1]/e+1)/2,r.push(g.x,g.y)}for(let C=1;C<=t;C++)o.push(C,C+1,0);this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(s,3)),this.setAttribute("uv",new kt(r,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radius,e.segments,e.thetaStart,e.thetaLength)}},si=class Wt extends xe{constructor(e=1,t=1,B=1,n=32,o=1,a=!1,s=0,r=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:B,radialSegments:n,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:r};let i=this;n=Math.floor(n),o=Math.floor(o);let g=[],C=[],l=[],w=[],Q=0,m=[],u=B/2,I=0;p(),a===!1&&(e>0&&G(!0),t>0&&G(!1)),this.setIndex(g),this.setAttribute("position",new kt(C,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(w,2));function p(){let H=new N,c=new N,h=0,E=(t-e)/B;for(let d=0;d<=o;d++){let J=[],X=d/o,D=X*(t-e)+e;for(let K=0;K<=n;K++){let W=K/n,M=W*r+s,S=Math.sin(M),U=Math.cos(M);c.x=D*S,c.y=-X*B+u,c.z=D*U,C.push(c.x,c.y,c.z),H.set(S,E,U).normalize(),l.push(H.x,H.y,H.z),w.push(W,1-X),J.push(Q++)}m.push(J)}for(let d=0;d<n;d++)for(let J=0;J<o;J++){let X=m[J][d],D=m[J+1][d],K=m[J+1][d+1],W=m[J][d+1];(e>0||J!==0)&&(g.push(X,D,W),h+=3),(t>0||J!==o-1)&&(g.push(D,K,W),h+=3)}i.addGroup(I,h,0),I+=h}function G(H){let c=Q,h=new ht,E=new N,d=0,J=H===!0?e:t,X=H===!0?1:-1;for(let K=1;K<=n;K++)C.push(0,u*X,0),l.push(0,X,0),w.push(.5,.5),Q++;let D=Q;for(let K=0;K<=n;K++){let W=K/n*r+s,M=Math.cos(W),S=Math.sin(W);E.x=J*S,E.y=u*X,E.z=J*M,C.push(E.x,E.y,E.z),l.push(0,X,0),h.x=M*.5+.5,h.y=S*.5*X+.5,w.push(h.x,h.y),Q++}for(let K=0;K<n;K++){let W=c+K,M=D+K;H===!0?g.push(M,M+1,W):g.push(M+1,M,W),d+=3}i.addGroup(I,d,H===!0?1:2),I+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,B=this.getPoint(0),n=0;e.push(0);for(let o=1;o<=A;o++)t=this.getPoint(o/A),n+=t.distanceTo(B),e.push(n),B=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e=null){let t=this.getLengths(),B=0,n=t.length,o;e?o=e:o=A*t[n-1];let a=0,s=n-1,r;for(;a<=s;)if(B=Math.floor(a+(s-a)/2),r=t[B]-o,r<0)a=B+1;else if(r>0)s=B-1;else{s=B;break}if(B=s,t[B]===o)return B/(n-1);let i=t[B],g=t[B+1]-i,C=(o-i)/g;return(B+C)/(n-1)}getTangent(A,e){let t=A-1e-4,B=A+1e-4;t<0&&(t=0),B>1&&(B=1);let n=this.getPoint(t),o=this.getPoint(B),a=e||(n.isVector2?new ht:new N);return a.copy(o).sub(n).normalize(),a}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e=!1){let t=new N,B=[],n=[],o=[],a=new N,s=new jt;for(let l=0;l<=A;l++){let w=l/A;B[l]=this.getTangentAt(w,new N)}n[0]=new N,o[0]=new N;let r=Number.MAX_VALUE,i=Math.abs(B[0].x),g=Math.abs(B[0].y),C=Math.abs(B[0].z);i<=r&&(r=i,t.set(1,0,0)),g<=r&&(r=g,t.set(0,1,0)),C<=r&&t.set(0,0,1),a.crossVectors(B[0],t).normalize(),n[0].crossVectors(B[0],a),o[0].crossVectors(B[0],n[0]);for(let l=1;l<=A;l++){if(n[l]=n[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(B[l-1],B[l]),a.length()>Number.EPSILON){a.normalize();let w=Math.acos(le(B[l-1].dot(B[l]),-1,1));n[l].applyMatrix4(s.makeRotationAxis(a,w))}o[l].crossVectors(B[l],n[l])}if(e===!0){let l=Math.acos(le(n[0].dot(n[A]),-1,1));l/=A,B[0].dot(a.crossVectors(n[0],n[A]))>0&&(l=-l);for(let w=1;w<=A;w++)n[w].applyMatrix4(s.makeRotationAxis(B[w],l*w)),o[w].crossVectors(B[w],n[w])}return{tangents:B,normals:n,binormals:o}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends wn{constructor(A=0,e=0,t=1,B=1,n=0,o=Math.PI*2,a=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=B,this.aStartAngle=n,this.aEndAngle=o,this.aClockwise=a,this.aRotation=s}getPoint(A,e=new ht){let t=e,B=Math.PI*2,n=this.aEndAngle-this.aStartAngle,o=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=B;for(;n>B;)n-=B;n<Number.EPSILON&&(o?n=0:n=B),this.aClockwise===!0&&!o&&(n===B?n=-B:n=n-B);let a=this.aStartAngle+A*n,s=this.aX+this.xRadius*Math.cos(a),r=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let i=Math.cos(this.aRotation),g=Math.sin(this.aRotation),C=s-this.aX,l=r-this.aY;s=C*i-l*g+this.aX,r=C*g+l*i+this.aY}return t.set(s,r)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Pa=class extends $s{constructor(A,e,t,B,n,o){super(A,e,t,t,B,n,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let A=0,e=0,t=0,B=0;function n(o,a,s,r){A=o,e=s,t=-3*o+3*a-2*s-r,B=2*o-2*a+s+r}return{initCatmullRom:function(o,a,s,r,i){n(a,s,i*(s-o),i*(r-a))},initNonuniformCatmullRom:function(o,a,s,r,i,g,C){let l=(a-o)/i-(s-o)/(i+g)+(s-a)/g,w=(s-a)/g-(r-a)/(g+C)+(r-s)/C;l*=g,w*=g,n(a,s,l,w)},calc:function(o){let a=o*o,s=a*o;return A+e*o+t*a+B*s}}}var Uu=new N,Fu=new N,Dc=new yh,Nc=new yh,Uc=new yh,La=class extends wn{constructor(A=[],e=!1,t="centripetal",B=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=B}getPoint(A,e=new N){let t=e,B=this.points,n=B.length,o=(n-(this.closed?0:1))*A,a=Math.floor(o),s=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/n)+1)*n:s===0&&a===n-1&&(a=n-2,s=1);let r,i;this.closed||a>0?r=B[(a-1)%n]:(Fu.subVectors(B[0],B[1]).add(B[0]),r=Fu);let g=B[a%n],C=B[(a+1)%n];if(this.closed||a+2<n?i=B[(a+2)%n]:(Uu.subVectors(B[n-1],B[n-2]).add(B[n-1]),i=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,w=Math.pow(r.distanceToSquared(g),l),Q=Math.pow(g.distanceToSquared(C),l),m=Math.pow(C.distanceToSquared(i),l);Q<1e-4&&(Q=1),w<1e-4&&(w=Q),m<1e-4&&(m=Q),Dc.initNonuniformCatmullRom(r.x,g.x,C.x,i.x,w,Q,m),Nc.initNonuniformCatmullRom(r.y,g.y,C.y,i.y,w,Q,m),Uc.initNonuniformCatmullRom(r.z,g.z,C.z,i.z,w,Q,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(r.x,g.x,C.x,i.x,this.tension),Nc.initCatmullRom(r.y,g.y,C.y,i.y,this.tension),Uc.initCatmullRom(r.z,g.z,C.z,i.z,this.tension));return t.set(Dc.calc(s),Nc.calc(s),Uc.calc(s)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let B=A.points[e];this.points.push(B.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let B=this.points[e];A.points.push(B.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let B=A.points[e];this.points.push(new N().fromArray(B))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Ou(A,e,t,B,n){let o=(B-e)*.5,a=(n-t)*.5,s=A*A,r=A*s;return(2*t-2*B+o+a)*r+(-3*t+3*B-2*o-a)*s+o*A+t}function Hp(A,e){let t=1-A;return t*t*e}function Gp(A,e){return 2*(1-A)*A*e}function Vp(A,e){return A*A*e}function Cr(A,e,t,B){return Hp(A,e)+Gp(A,t)+Vp(A,B)}function Wp(A,e){let t=1-A;return t*t*t*e}function Xp(A,e){let t=1-A;return 3*t*t*A*e}function qp(A,e){return 3*(1-A)*A*A*e}function Yp(A,e){return A*A*A*e}function Ir(A,e,t,B,n){return Wp(A,e)+Xp(A,t)+qp(A,B)+Yp(A,n)}var Kr=class extends wn{constructor(A=new ht,e=new ht,t=new ht,B=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=B}getPoint(A,e=new ht){let t=e,B=this.v0,n=this.v1,o=this.v2,a=this.v3;return t.set(Ir(A,B.x,n.x,o.x,a.x),Ir(A,B.y,n.y,o.y,a.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Da=class extends wn{constructor(A=new N,e=new N,t=new N,B=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=B}getPoint(A,e=new N){let t=e,B=this.v0,n=this.v1,o=this.v2,a=this.v3;return t.set(Ir(A,B.x,n.x,o.x,a.x),Ir(A,B.y,n.y,o.y,a.y),Ir(A,B.z,n.z,o.z,a.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},$r=class extends wn{constructor(A=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new ht){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Na=class extends wn{constructor(A=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new N){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Qr=class extends wn{constructor(A=new ht,e=new ht,t=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new ht){let t=e,B=this.v0,n=this.v1,o=this.v2;return t.set(Cr(A,B.x,n.x,o.x),Cr(A,B.y,n.y,o.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ua=class extends wn{constructor(A=new N,e=new N,t=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new N){let t=e,B=this.v0,n=this.v1,o=this.v2;return t.set(Cr(A,B.x,n.x,o.x),Cr(A,B.y,n.y,o.y),Cr(A,B.z,n.z,o.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},jr=class extends wn{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new ht){let t=e,B=this.points,n=(B.length-1)*A,o=Math.floor(n),a=n-o,s=B[o===0?o:o-1],r=B[o],i=B[o>B.length-2?B.length-1:o+1],g=B[o>B.length-3?B.length-1:o+2];return t.set(Ou(a,s.x,r.x,i.x,g.x),Ou(a,s.y,r.y,i.y,g.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let B=A.points[e];this.points.push(B.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let B=this.points[e];A.points.push(B.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let B=A.points[e];this.points.push(new ht().fromArray(B))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:La,CubicBezierCurve:Kr,CubicBezierCurve3:Da,EllipseCurve:$s,LineCurve:$r,LineCurve3:Na,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Ua,SplineCurve:jr}),Fa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),B=this.getCurveLengths(),n=0;for(;n<B.length;){if(B[n]>=t){let o=B[n]-t,a=this.curves[n],s=a.getLength(),r=s===0?0:1-o/s;return a.getPointAt(r,e)}n++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,B=this.curves.length;t<B;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let B=0,n=this.curves;B<n.length;B++){let o=n[B],a=o.isEllipseCurve?A*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?A*o.points.length:A,s=o.getPoints(a);for(let r=0;r<s.length;r++){let i=s[r];t&&t.equals(i)||(e.push(i),t=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let B=A.curves[e];this.curves.push(B.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let B=this.curves[e];A.curves.push(B.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let B=A.curves[e];this.curves.push(new Hc[B.type]().fromJSON(B))}return this.cacheLengths=null,this}},Hi=class extends Fa{constructor(A){super(),this.type="Path",this.currentPoint=new ht,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new $r(this.currentPoint.clone(),new ht(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,B){let n=new Qr(this.currentPoint.clone(),new ht(A,e),new ht(t,B));return this.curves.push(n),this.currentPoint.set(t,B),this}bezierCurveTo(A,e,t,B,n,o){let a=new Kr(this.currentPoint.clone(),new ht(A,e),new ht(t,B),new ht(n,o));return this.curves.push(a),this.currentPoint.set(n,o),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new jr(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,B,n,o){let a=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(A+a,e+s,t,B,n,o),this}absarc(A,e,t,B,n,o){return this.absellipse(A,e,t,t,B,n,o),this}ellipse(A,e,t,B,n,o,a,s){let r=this.currentPoint.x,i=this.currentPoint.y;return this.absellipse(A+r,e+i,t,B,n,o,a,s),this}absellipse(A,e,t,B,n,o,a,s){let r=new $s(A,e,t,B,n,o,a,s);if(this.curves.length>0){let g=r.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(r);let i=r.getPoint(1);return this.currentPoint.copy(i),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},gn=class extends Hi{constructor(A){super(A),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,B=this.holes.length;t<B;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let B=A.holes[e];this.holes.push(B.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let B=this.holes[e];A.holes.push(B.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let B=A.holes[e];this.holes.push(new Hi().fromJSON(B))}return this}};function Zp(A,e,t=2){let B=e&&e.length,n=B?e[0]*t:A.length,o=Ud(A,0,n,t,!0),a=[];if(!o||o.next===o.prev)return a;let s,r,i;if(B&&(o=jp(A,e,o,t)),A.length>80*t){s=A[0],r=A[1];let g=s,C=r;for(let l=t;l<n;l+=t){let w=A[l],Q=A[l+1];w<s&&(s=w),Q<r&&(r=Q),w>g&&(g=w),Q>C&&(C=Q)}i=Math.max(g-s,C-r),i=i!==0?32767/i:0}return to(o,a,t,s,r,i,0),a}function Ud(A,e,t,B,n){let o;if(n===hm(A,e,t,B)>0)for(let a=e;a<t;a+=B)o=Bu(a/B|0,A[a],A[a+1],o);else for(let a=t-B;a>=e;a-=B)o=Bu(a/B|0,A[a],A[a+1],o);return o&&Qs(o,o.next)&&(no(o),o=o.next),o}function as(A,e){if(!A)return A;e||(e=A);let t=A,B;do if(B=!1,!t.steiner&&(Qs(t,t.next)||Le(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;B=!0}else t=t.next;while(B||t!==e);return e}function to(A,e,t,B,n,o,a){if(!A)return;!a&&o&&sm(A,B,n,o);let s=A;for(;A.prev!==A.next;){let r=A.prev,i=A.next;if(o?Kp(A,B,n,o):Jp(A)){e.push(r.i,A.i,i.i),no(A),A=i.next,s=i.next;continue}if(A=i,A===s){a?a===1?(A=$p(as(A),e),to(A,e,t,B,n,o,2)):a===2&&Qp(A,e,t,B,n,o):to(as(A),e,t,B,n,o,1);break}}}function Jp(A){let e=A.prev,t=A,B=A.next;if(Le(e,t,B)>=0)return!1;let n=e.x,o=t.x,a=B.x,s=e.y,r=t.y,i=B.y,g=Math.min(n,o,a),C=Math.min(s,r,i),l=Math.max(n,o,a),w=Math.max(s,r,i),Q=B.next;for(;Q!==e;){if(Q.x>=g&&Q.x<=l&&Q.y>=C&&Q.y<=w&&Ar(n,s,o,r,a,i,Q.x,Q.y)&&Le(Q.prev,Q,Q.next)>=0)return!1;Q=Q.next}return!0}function Kp(A,e,t,B){let n=A.prev,o=A,a=A.next;if(Le(n,o,a)>=0)return!1;let s=n.x,r=o.x,i=a.x,g=n.y,C=o.y,l=a.y,w=Math.min(s,r,i),Q=Math.min(g,C,l),m=Math.max(s,r,i),u=Math.max(g,C,l),I=Gc(w,Q,e,t,B),p=Gc(m,u,e,t,B),G=A.prevZ,H=A.nextZ;for(;G&&G.z>=I&&H&&H.z<=p;){if(G.x>=w&&G.x<=m&&G.y>=Q&&G.y<=u&&G!==n&&G!==a&&Ar(s,g,r,C,i,l,G.x,G.y)&&Le(G.prev,G,G.next)>=0||(G=G.prevZ,H.x>=w&&H.x<=m&&H.y>=Q&&H.y<=u&&H!==n&&H!==a&&Ar(s,g,r,C,i,l,H.x,H.y)&&Le(H.prev,H,H.next)>=0))return!1;H=H.nextZ}for(;G&&G.z>=I;){if(G.x>=w&&G.x<=m&&G.y>=Q&&G.y<=u&&G!==n&&G!==a&&Ar(s,g,r,C,i,l,G.x,G.y)&&Le(G.prev,G,G.next)>=0)return!1;G=G.prevZ}for(;H&&H.z<=p;){if(H.x>=w&&H.x<=m&&H.y>=Q&&H.y<=u&&H!==n&&H!==a&&Ar(s,g,r,C,i,l,H.x,H.y)&&Le(H.prev,H,H.next)>=0)return!1;H=H.nextZ}return!0}function $p(A,e){let t=A;do{let B=t.prev,n=t.next.next;!Qs(B,n)&&Od(B,t,t.next,n)&&eo(B,n)&&eo(n,B)&&(e.push(B.i,t.i,n.i),no(t),no(t.next),t=A=n),t=t.next}while(t!==A);return as(t)}function Qp(A,e,t,B,n,o){let a=A;do{let s=a.next.next;for(;s!==a.prev;){if(a.i!==s.i&&am(a,s)){let r=Bd(a,s);a=as(a,a.next),r=as(r,r.next),to(a,e,t,B,n,o,0),to(r,e,t,B,n,o,0);return}s=s.next}a=a.next}while(a!==A)}function jp(A,e,t,B){let n=[];for(let o=0,a=e.length;o<a;o++){let s=e[o]*B,r=o<a-1?e[o+1]*B:A.length,i=Ud(A,s,r,B,!1);i===i.next&&(i.steiner=!0),n.push(om(i))}n.sort(tm);for(let o=0;o<n.length;o++)t=em(n[o],t);return t}function tm(A,e){let t=A.x-e.x;if(t===0&&(t=A.y-e.y,t===0)){let B=(A.next.y-A.y)/(A.next.x-A.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=B-n}return t}function em(A,e){let t=nm(A,e);if(!t)return e;let B=Bd(t,A);return as(B,B.next),as(t,t.next)}function nm(A,e){let t=e,B=A.x,n=A.y,o=-1/0,a;if(Qs(A,t))return t;do{if(Qs(A,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let C=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(C<=B&&C>o&&(o=C,a=t.x<t.next.x?t:t.next,C===B))return a}t=t.next}while(t!==e);if(!a)return null;let s=a,r=a.x,i=a.y,g=1/0;t=a;do{if(B>=t.x&&t.x>=r&&B!==t.x&&Fd(n<i?B:o,n,r,i,n<i?o:B,n,t.x,t.y)){let C=Math.abs(n-t.y)/(B-t.x);eo(t,A)&&(C<g||C===g&&(t.x>a.x||t.x===a.x&&im(a,t)))&&(a=t,g=C)}t=t.next}while(t!==s);return a}function im(A,e){return Le(A.prev,A,e.prev)<0&&Le(e.next,A,A.next)<0}function sm(A,e,t,B){let n=A;do n.z===0&&(n.z=Gc(n.x,n.y,e,t,B)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==A);n.prevZ.nextZ=null,n.prevZ=null,rm(n)}function rm(A){let e,t=1;do{let B=A,n;A=null;let o=null;for(e=0;B;){e++;let a=B,s=0;for(let i=0;i<t&&(s++,a=a.nextZ,!!a);i++);let r=t;for(;s>0||r>0&&a;)s!==0&&(r===0||!a||B.z<=a.z)?(n=B,B=B.nextZ,s--):(n=a,a=a.nextZ,r--),o?o.nextZ=n:A=n,n.prevZ=o,o=n;B=a}o.nextZ=null,t*=2}while(e>1);return A}function Gc(A,e,t,B,n){return A=(A-t)*n|0,e=(e-B)*n|0,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,A|e<<1}function om(A){let e=A,t=A;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==A);return t}function Fd(A,e,t,B,n,o,a,s){return(n-a)*(e-s)>=(A-a)*(o-s)&&(A-a)*(B-s)>=(t-a)*(e-s)&&(t-a)*(o-s)>=(n-a)*(B-s)}function Ar(A,e,t,B,n,o,a,s){return!(A===a&&e===s)&&Fd(A,e,t,B,n,o,a,s)}function am(A,e){return A.next.i!==e.i&&A.prev.i!==e.i&&!lm(A,e)&&(eo(A,e)&&eo(e,A)&&cm(A,e)&&(Le(A.prev,A,e.prev)||Le(A,e.prev,e))||Qs(A,e)&&Le(A.prev,A,A.next)>0&&Le(e.prev,e,e.next)>0)}function Le(A,e,t){return(e.y-A.y)*(t.x-e.x)-(e.x-A.x)*(t.y-e.y)}function Qs(A,e){return A.x===e.x&&A.y===e.y}function Od(A,e,t,B){let n=la(Le(A,e,t)),o=la(Le(A,e,B)),a=la(Le(t,B,A)),s=la(Le(t,B,e));return!!(n!==o&&a!==s||n===0&&aa(A,t,e)||o===0&&aa(A,B,e)||a===0&&aa(t,A,B)||s===0&&aa(t,e,B))}function aa(A,e,t){return e.x<=Math.max(A.x,t.x)&&e.x>=Math.min(A.x,t.x)&&e.y<=Math.max(A.y,t.y)&&e.y>=Math.min(A.y,t.y)}function la(A){return A>0?1:A<0?-1:0}function lm(A,e){let t=A;do{if(t.i!==A.i&&t.next.i!==A.i&&t.i!==e.i&&t.next.i!==e.i&&Od(t,t.next,A,e))return!0;t=t.next}while(t!==A);return!1}function eo(A,e){return Le(A.prev,A,A.next)<0?Le(A,e,A.next)>=0&&Le(A,A.prev,e)>=0:Le(A,e,A.prev)<0||Le(A,A.next,e)<0}function cm(A,e){let t=A,B=!1,n=(A.x+e.x)/2,o=(A.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&n<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(B=!B),t=t.next;while(t!==A);return B}function Bd(A,e){let t=Vc(A.i,A.x,A.y),B=Vc(e.i,e.x,e.y),n=A.next,o=e.prev;return A.next=e,e.prev=A,t.next=n,n.prev=t,B.next=t,t.prev=B,o.next=B,B.prev=o,B}function Bu(A,e,t,B){let n=Vc(A,e,t);return B?(n.next=B.next,n.prev=B,B.next.prev=n,B.next=n):(n.prev=n,n.next=n),n}function no(A){A.next.prev=A.prev,A.prev.next=A.next,A.prevZ&&(A.prevZ.nextZ=A.nextZ),A.nextZ&&(A.nextZ.prevZ=A.prevZ)}function Vc(A,e,t){return{i:A,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(A,e,t,B){let n=0;for(let o=e,a=t-B;o<t;o+=B)n+=(A[a]-A[o])*(A[o+1]+A[a+1]),a=o;return n}var Wc=class{static triangulate(A,e,t=2){return Zp(A,e,t)}},jn=class St{static area(e){let t=e.length,B=0;for(let n=t-1,o=0;o<t;n=o++)B+=e[n].x*e[o].y-e[o].x*e[n].y;return B*.5}static isClockWise(e){return St.area(e)<0}static triangulateShape(e,t){let B=[],n=[],o=[];zu(e),ku(B,e);let a=e.length;t.forEach(zu);for(let r=0;r<t.length;r++)n.push(a),a+=t[r].length,ku(B,t[r]);let s=Wc.triangulate(B,n);for(let r=0;r<s.length;r+=3)o.push(s.slice(r,r+3));return o}};function zu(A){let e=A.length;e>2&&A[e-1].equals(A[0])&&A.pop()}function ku(A,e){for(let t=0;t<e.length;t++)A.push(e[t].x),A.push(e[t].y)}var ls=class ft extends xe{constructor(e=new gn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let B=this,n=[],o=[];for(let s=0,r=e.length;s<r;s++){let i=e[s];a(i)}this.setAttribute("position",new kt(n,3)),this.setAttribute("uv",new kt(o,2)),this.computeVertexNormals();function a(s){let r=[],i=t.curveSegments!==void 0?t.curveSegments:12,g=t.steps!==void 0?t.steps:1,C=t.depth!==void 0?t.depth:1,l=t.bevelEnabled!==void 0?t.bevelEnabled:!0,w=t.bevelThickness!==void 0?t.bevelThickness:.2,Q=t.bevelSize!==void 0?t.bevelSize:w-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,I=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:um,G,H=!1,c,h,E,d;if(I){G=I.getSpacedPoints(g),H=!0,l=!1;let P=I.isCatmullRomCurve3?I.closed:!1;c=I.computeFrenetFrames(g,P),h=new N,E=new N,d=new N}l||(u=0,w=0,Q=0,m=0);let J=s.extractPoints(i),X=J.shape,D=J.holes;if(!jn.isClockWise(X)){X=X.reverse();for(let P=0,tA=D.length;P<tA;P++){let nA=D[P];jn.isClockWise(nA)&&(D[P]=nA.reverse())}}function K(P){let tA=10000000000000001e-36,nA=P[0];for(let lA=1;lA<=P.length;lA++){let wA=lA%P.length,JA=P[wA],ZA=JA.x-nA.x,xA=JA.y-nA.y,LA=ZA*ZA+xA*xA,bA=Math.max(Math.abs(JA.x),Math.abs(JA.y),Math.abs(nA.x),Math.abs(nA.y)),O=tA*bA*bA;if(LA<=O){P.splice(wA,1),lA--;continue}nA=JA}}K(X),D.forEach(K);let W=D.length,M=X;for(let P=0;P<W;P++){let tA=D[P];X=X.concat(tA)}function S(P,tA,nA){return tA||Zt("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(tA,nA)}let U=X.length;function x(P,tA,nA){let lA,wA,JA,ZA=P.x-tA.x,xA=P.y-tA.y,LA=nA.x-P.x,bA=nA.y-P.y,O=ZA*ZA+xA*xA,se=ZA*bA-xA*LA;if(Math.abs(se)>Number.EPSILON){let UA=Math.sqrt(O),Be=Math.sqrt(LA*LA+bA*bA),HA=tA.x-xA/UA,TA=tA.y+ZA/UA,NA=nA.x-bA/Be,OA=nA.y+LA/Be,ae=((NA-HA)*bA-(OA-TA)*LA)/(ZA*bA-xA*LA);lA=HA+ZA*ae-P.x,wA=TA+xA*ae-P.y;let Z=lA*lA+wA*wA;if(Z<=2)return new ht(lA,wA);JA=Math.sqrt(Z/2)}else{let UA=!1;ZA>Number.EPSILON?LA>Number.EPSILON&&(UA=!0):ZA<-Number.EPSILON?LA<-Number.EPSILON&&(UA=!0):Math.sign(xA)===Math.sign(bA)&&(UA=!0),UA?(lA=-xA,wA=ZA,JA=Math.sqrt(O)):(lA=ZA,wA=xA,JA=Math.sqrt(O/2))}return new ht(lA/JA,wA/JA)}let AA=[];for(let P=0,tA=M.length,nA=tA-1,lA=P+1;P<tA;P++,nA++,lA++)nA===tA&&(nA=0),lA===tA&&(lA=0),AA[P]=x(M[P],M[nA],M[lA]);let k=[],v,$=AA.concat();for(let P=0,tA=W;P<tA;P++){let nA=D[P];v=[];for(let lA=0,wA=nA.length,JA=wA-1,ZA=lA+1;lA<wA;lA++,JA++,ZA++)JA===wA&&(JA=0),ZA===wA&&(ZA=0),v[lA]=x(nA[lA],nA[JA],nA[ZA]);k.push(v),$=$.concat(v)}let aA;if(u===0)aA=jn.triangulateShape(M,D);else{let P=[],tA=[];for(let nA=0;nA<u;nA++){let lA=nA/u,wA=w*Math.cos(lA*Math.PI/2),JA=Q*Math.sin(lA*Math.PI/2)+m;for(let ZA=0,xA=M.length;ZA<xA;ZA++){let LA=S(M[ZA],AA[ZA],JA);L(LA.x,LA.y,-wA),lA===0&&P.push(LA)}for(let ZA=0,xA=W;ZA<xA;ZA++){let LA=D[ZA];v=k[ZA];let bA=[];for(let O=0,se=LA.length;O<se;O++){let UA=S(LA[O],v[O],JA);L(UA.x,UA.y,-wA),lA===0&&bA.push(UA)}lA===0&&tA.push(bA)}}aA=jn.triangulateShape(P,tA)}let T=aA.length,eA=Q+m;for(let P=0;P<U;P++){let tA=l?S(X[P],$[P],eA):X[P];H?(E.copy(c.normals[0]).multiplyScalar(tA.x),h.copy(c.binormals[0]).multiplyScalar(tA.y),d.copy(G[0]).add(E).add(h),L(d.x,d.y,d.z)):L(tA.x,tA.y,0)}for(let P=1;P<=g;P++)for(let tA=0;tA<U;tA++){let nA=l?S(X[tA],$[tA],eA):X[tA];H?(E.copy(c.normals[P]).multiplyScalar(nA.x),h.copy(c.binormals[P]).multiplyScalar(nA.y),d.copy(G[P]).add(E).add(h),L(d.x,d.y,d.z)):L(nA.x,nA.y,C/g*P)}for(let P=u-1;P>=0;P--){let tA=P/u,nA=w*Math.cos(tA*Math.PI/2),lA=Q*Math.sin(tA*Math.PI/2)+m;for(let wA=0,JA=M.length;wA<JA;wA++){let ZA=S(M[wA],AA[wA],lA);L(ZA.x,ZA.y,C+nA)}for(let wA=0,JA=D.length;wA<JA;wA++){let ZA=D[wA];v=k[wA];for(let xA=0,LA=ZA.length;xA<LA;xA++){let bA=S(ZA[xA],v[xA],lA);H?L(bA.x,bA.y+G[g-1].y,G[g-1].x+nA):L(bA.x,bA.y,C+nA)}}}QA(),mA();function QA(){let P=n.length/3;if(l){let tA=0,nA=U*tA;for(let lA=0;lA<T;lA++){let wA=aA[lA];oA(wA[2]+nA,wA[1]+nA,wA[0]+nA)}tA=g+u*2,nA=U*tA;for(let lA=0;lA<T;lA++){let wA=aA[lA];oA(wA[0]+nA,wA[1]+nA,wA[2]+nA)}}else{for(let tA=0;tA<T;tA++){let nA=aA[tA];oA(nA[2],nA[1],nA[0])}for(let tA=0;tA<T;tA++){let nA=aA[tA];oA(nA[0]+U*g,nA[1]+U*g,nA[2]+U*g)}}B.addGroup(P,n.length/3-P,0)}function mA(){let P=n.length/3,tA=0;EA(M,tA),tA+=M.length;for(let nA=0,lA=D.length;nA<lA;nA++){let wA=D[nA];EA(wA,tA),tA+=wA.length}B.addGroup(P,n.length/3-P,1)}function EA(P,tA){let nA=P.length;for(;--nA>=0;){let lA=nA,wA=nA-1;wA<0&&(wA=P.length-1);for(let JA=0,ZA=g+u*2;JA<ZA;JA++){let xA=U*JA,LA=U*(JA+1),bA=tA+lA+xA,O=tA+wA+xA,se=tA+wA+LA,UA=tA+lA+LA;gA(bA,O,se,UA)}}}function L(P,tA,nA){r.push(P),r.push(tA),r.push(nA)}function oA(P,tA,nA){_(P),_(tA),_(nA);let lA=n.length/3,wA=p.generateTopUV(B,n,lA-3,lA-2,lA-1);pA(wA[0]),pA(wA[1]),pA(wA[2])}function gA(P,tA,nA,lA){_(P),_(tA),_(lA),_(tA),_(nA),_(lA);let wA=n.length/3,JA=p.generateSideWallUV(B,n,wA-6,wA-3,wA-2,wA-1);pA(JA[0]),pA(JA[1]),pA(JA[3]),pA(JA[1]),pA(JA[2]),pA(JA[3])}function _(P){n.push(r[P*3+0]),n.push(r[P*3+1]),n.push(r[P*3+2])}function pA(P){o.push(P.x),o.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,B=this.parameters.options;return dm(t,B,e)}static fromJSON(e,t){let B=[];for(let o=0,a=e.shapes.length;o<a;o++){let s=t[e.shapes[o]];B.push(s)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Hc[n.type]().fromJSON(n)),new ft(B,e.options)}},um={generateTopUV:function(A,e,t,B,n){let o=e[t*3],a=e[t*3+1],s=e[B*3],r=e[B*3+1],i=e[n*3],g=e[n*3+1];return[new ht(o,a),new ht(s,r),new ht(i,g)]},generateSideWallUV:function(A,e,t,B,n,o){let a=e[t*3],s=e[t*3+1],r=e[t*3+2],i=e[B*3],g=e[B*3+1],C=e[B*3+2],l=e[n*3],w=e[n*3+1],Q=e[n*3+2],m=e[o*3],u=e[o*3+1],I=e[o*3+2];return Math.abs(s-g)<Math.abs(a-i)?[new ht(a,1-r),new ht(i,1-C),new ht(l,1-Q),new ht(m,1-I)]:[new ht(s,1-r),new ht(g,1-C),new ht(w,1-Q),new ht(u,1-I)]}};function dm(A,e,t){if(t.shapes=[],Array.isArray(A))for(let B=0,n=A.length;B<n;B++){let o=A[B];t.shapes.push(o.uuid)}else t.shapes.push(A.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class xt extends xe{constructor(e=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],t=12,B=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:B,phiLength:n},t=Math.floor(t),n=le(n,0,Math.PI*2);let o=[],a=[],s=[],r=[],i=[],g=1/t,C=new N,l=new ht,w=new N,Q=new N,m=new N,u=0,I=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:u=e[p+1].x-e[p].x,I=e[p+1].y-e[p].y,w.x=I*1,w.y=-u,w.z=I*0,m.copy(w),w.normalize(),r.push(w.x,w.y,w.z);break;case e.length-1:m.normalize(),r.push(m.x,m.y,m.z);break;default:u=e[p+1].x-e[p].x,I=e[p+1].y-e[p].y,w.x=I*1,w.y=-u,w.z=I*0,Q.copy(w),w.x+=m.x,w.y+=m.y,w.z+=m.z,w.normalize(),r.push(w.x,w.y,w.z),m.copy(Q)}for(let p=0;p<=t;p++){let G=B+p*g*n,H=Math.sin(G),c=Math.cos(G);for(let h=0;h<=e.length-1;h++){C.x=e[h].x*H,C.y=e[h].y,C.z=e[h].x*c,a.push(C.x,C.y,C.z),l.x=p/t,l.y=h/(e.length-1),s.push(l.x,l.y);let E=r[3*h+0]*H,d=r[3*h+1],J=r[3*h+0]*c;i.push(E,d,J)}}for(let p=0;p<t;p++)for(let G=0;G<e.length-1;G++){let H=G+p*e.length,c=H,h=H+e.length,E=H+e.length+1,d=H+1;o.push(c,h,d),o.push(E,d,h)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(s,2)),this.setAttribute("normal",new kt(i,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.points,e.segments,e.phiStart,e.phiLength)}},Ve=class Rt extends xe{constructor(e=1,t=1,B=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:B,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(B),r=Math.floor(n),i=s+1,g=r+1,C=e/s,l=t/r,w=[],Q=[],m=[],u=[];for(let I=0;I<g;I++){let p=I*l-a;for(let G=0;G<i;G++){let H=G*C-o;Q.push(H,-p,0),m.push(0,0,1),u.push(G/s),u.push(1-I/r)}}for(let I=0;I<r;I++)for(let p=0;p<s;p++){let G=p+i*I,H=p+i*(I+1),c=p+1+i*(I+1),h=p+1+i*I;w.push(G,H,h),w.push(H,c,h)}this.setIndex(w),this.setAttribute("position",new kt(Q,3)),this.setAttribute("normal",new kt(m,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class Ot extends xe{constructor(e=.5,t=1,B=32,n=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:B,phiSegments:n,thetaStart:o,thetaLength:a},B=Math.max(3,B),n=Math.max(1,n);let s=[],r=[],i=[],g=[],C=e,l=(t-e)/n,w=new N,Q=new ht;for(let m=0;m<=n;m++){for(let u=0;u<=B;u++){let I=o+u/B*a;w.x=C*Math.cos(I),w.y=C*Math.sin(I),r.push(w.x,w.y,w.z),i.push(0,0,1),Q.x=(w.x/t+1)/2,Q.y=(w.y/t+1)/2,g.push(Q.x,Q.y)}C+=l}for(let m=0;m<n;m++){let u=m*(B+1);for(let I=0;I<B;I++){let p=I+u,G=p,H=p+B+1,c=p+B+2,h=p+1;s.push(G,H,h),s.push(H,c,h)}}this.setIndex(s),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(i,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},bi=class yt extends xe{constructor(e=new gn([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let B=[],n=[],o=[],a=[],s=0,r=0;if(Array.isArray(e)===!1)i(e);else for(let g=0;g<e.length;g++)i(e[g]),this.addGroup(s,r,g),s+=r,r=0;this.setIndex(B),this.setAttribute("position",new kt(n,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(a,2));function i(g){let C=n.length/3,l=g.extractPoints(t),w=l.shape,Q=l.holes;jn.isClockWise(w)===!1&&(w=w.reverse());for(let u=0,I=Q.length;u<I;u++){let p=Q[u];jn.isClockWise(p)===!0&&(Q[u]=p.reverse())}let m=jn.triangulateShape(w,Q);for(let u=0,I=Q.length;u<I;u++){let p=Q[u];w=w.concat(p)}for(let u=0,I=w.length;u<I;u++){let p=w[u];n.push(p.x,p.y,0),o.push(0,0,1),a.push(p.x,p.y)}for(let u=0,I=m.length;u<I;u++){let p=m[u],G=p[0]+C,H=p[1]+C,c=p[2]+C;B.push(G,H,c),r+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return fm(t,e)}static fromJSON(e,t){let B=[];for(let n=0,o=e.shapes.length;n<o;n++){let a=t[e.shapes[n]];B.push(a)}return new yt(B,e.curveSegments)}};function fm(A,e){if(e.shapes=[],Array.isArray(A))for(let t=0,B=A.length;t<B;t++){let n=A[t];e.shapes.push(n.uuid)}else e.shapes.push(A.uuid);return e}var Ei=class Ut extends xe{constructor(e=1,t=32,B=16,n=0,o=Math.PI*2,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:B,phiStart:n,phiLength:o,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),B=Math.max(2,Math.floor(B));let r=Math.min(a+s,Math.PI),i=0,g=[],C=new N,l=new N,w=[],Q=[],m=[],u=[];for(let I=0;I<=B;I++){let p=[],G=I/B,H=a+G*s,c=e*Math.cos(H),h=Math.sqrt(e*e-c*c),E=0;I===0&&a===0?E=.5/t:I===B&&r===Math.PI&&(E=-.5/t);for(let d=0;d<=t;d++){let J=d/t,X=n+J*o;C.x=-h*Math.cos(X),C.y=c,C.z=h*Math.sin(X),Q.push(C.x,C.y,C.z),l.copy(C).normalize(),m.push(l.x,l.y,l.z),u.push(J+E,1-G),p.push(i++)}g.push(p)}for(let I=0;I<B;I++)for(let p=0;p<t;p++){let G=g[I][p+1],H=g[I][p],c=g[I+1][p],h=g[I+1][p+1];(I!==0||a>0)&&w.push(G,H,h),(I!==B-1||r<Math.PI)&&w.push(H,c,h)}this.setIndex(w),this.setAttribute("position",new kt(Q,3)),this.setAttribute("normal",new kt(m,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},so=class bt extends xe{constructor(e=1,t=.4,B=12,n=48,o=Math.PI*2,a=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:B,tubularSegments:n,arc:o,thetaStart:a,thetaLength:s},B=Math.floor(B),n=Math.floor(n);let r=[],i=[],g=[],C=[],l=new N,w=new N,Q=new N;for(let m=0;m<=B;m++){let u=a+m/B*s;for(let I=0;I<=n;I++){let p=I/n*o;w.x=(e+t*Math.cos(u))*Math.cos(p),w.y=(e+t*Math.cos(u))*Math.sin(p),w.z=t*Math.sin(u),i.push(w.x,w.y,w.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),Q.subVectors(w,l).normalize(),g.push(Q.x,Q.y,Q.z),C.push(I/n),C.push(m/B)}}for(let m=1;m<=B;m++)for(let u=1;u<=n;u++){let I=(n+1)*m+u-1,p=(n+1)*(m-1)+u-1,G=(n+1)*(m-1)+u,H=(n+1)*m+u;r.push(I,p,H),r.push(p,G,H)}this.setIndex(r),this.setAttribute("position",new kt(i,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(C,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(A){let e={};for(let t in A){e[t]={};for(let B in A[t]){let n=A[t][B];if(Hu(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][B]=null):e[t][B]=n.clone();else if(Array.isArray(n))if(Hu(n[0])){let o=[];for(let a=0,s=n.length;a<s;a++)o[a]=n[a].clone();e[t][B]=o}else e[t][B]=n.slice();else e[t][B]=n}}return e}function ln(A){let e={};for(let t=0;t<A.length;t++){let B=ms(A[t]);for(let n in B)e[n]=B[n]}return e}function Hu(A){return A&&(A.isColor||A.isMatrix3||A.isMatrix4||A.isVector2||A.isVector3||A.isVector4||A.isTexture||A.isQuaternion)}function pm(A){let e=[];for(let t=0;t<A.length;t++)e.push(A[t].clone());return e}function vh(A){let e=A.getRenderTarget();return e===null?A.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:de.workingColorSpace}var Hl={clone:ms,merge:ln},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ni{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=ms(A.uniforms),this.uniformsGroups=pm(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let B in this.uniforms){let n=this.uniforms[B].value;n&&n.isTexture?e.uniforms[B]={type:"t",value:n.toJSON(A).uuid}:n&&n.isColor?e.uniforms[B]={type:"c",value:n.getHex()}:n&&n.isVector2?e.uniforms[B]={type:"v2",value:n.toArray()}:n&&n.isVector3?e.uniforms[B]={type:"v3",value:n.toArray()}:n&&n.isVector4?e.uniforms[B]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?e.uniforms[B]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?e.uniforms[B]={type:"m4",value:n.toArray()}:e.uniforms[B]={value:n}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let B in this.extensions)this.extensions[B]===!0&&(t[B]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}fromJSON(A,e){if(super.fromJSON(A,e),A.uniforms!==void 0)for(let t in A.uniforms){let B=A.uniforms[t];switch(this.uniforms[t]={},B.type){case"t":this.uniforms[t].value=e[B.value]||null;break;case"c":this.uniforms[t].value=new qt().setHex(B.value);break;case"v2":this.uniforms[t].value=new ht().fromArray(B.value);break;case"v3":this.uniforms[t].value=new N().fromArray(B.value);break;case"v4":this.uniforms[t].value=new Ie().fromArray(B.value);break;case"m3":this.uniforms[t].value=new Jt().fromArray(B.value);break;case"m4":this.uniforms[t].value=new jt().fromArray(B.value);break;default:this.uniforms[t].value=B.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let t in A.extensions)this.extensions[t]=A.extensions[t];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},Oa=class extends Nn{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gi=class extends ni{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},Ba=class extends ni{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},za=class extends ni{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Fs(A,e){return!A||A.constructor===e?A:typeof e.BYTES_PER_ELEMENT=="number"?new e(A):Array.prototype.slice.call(A)}function ca(A){return A!==void 0&&A.inTangents!==void 0&&A.outTangents!==void 0}var Vi=class{constructor(A,e,t,B){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=B!==void 0?B:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,B=e[t],n=e[t-1];t:{A:{let o;e:{B:if(!(A<B)){for(let a=t+2;;){if(B===void 0){if(A<n)break B;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===a)break;if(n=B,B=e[++t],A<B)break A}o=e.length;break e}if(!(A>=n)){let a=e[1];A<a&&(t=2,n=a);for(let s=t-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===s)break;if(B=n,n=e[--t-1],A>=n)break A}o=t,t=0;break e}break t}for(;t<o;){let a=t+o>>>1;A<e[a]?o=a:t=a+1}if(B=e[t],n=e[t-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(B===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,n,B)}return this.interpolate_(t,n,A,B)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,B=this.valueSize,n=A*B;for(let o=0;o!==B;++o)e[o]=t[n+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Vi{constructor(A,e,t,B){super(A,e,t,B),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(A,e,t){let B=this.parameterPositions,n=A-2,o=A+1,a=B[n],s=B[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:n=A,a=2*e-t;break;case kc:n=B.length-2,a=e+B[n]-B[n+1];break;default:n=A,a=t}if(s===void 0)switch(this.getSettings_().endingEnd){case zc:o=A,s=2*t-e;break;case kc:o=1,s=t+B[1]-B[0];break;default:o=A-1,s=e}let r=(t-e)*.5,i=this.valueSize;this._weightPrev=r/(e-a),this._weightNext=r/(s-t),this._offsetPrev=n*i,this._offsetNext=o*i}interpolate_(A,e,t,B){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,s=A*a,r=s-a,i=this._offsetPrev,g=this._offsetNext,C=this._weightPrev,l=this._weightNext,w=(t-e)/(B-e),Q=w*w,m=Q*w,u=-C*m+2*C*Q-C*w,I=(1+C)*m+(-1.5-2*C)*Q+(-.5+C)*w+1,p=(-1-l)*m+(1.5+l)*Q+.5*w,G=l*m-l*Q;for(let H=0;H!==a;++H)n[H]=u*o[i+H]+I*o[r+H]+p*o[s+H]+G*o[g+H];return n}},Ha=class extends Vi{constructor(A,e,t,B){super(A,e,t,B)}interpolate_(A,e,t,B){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,s=A*a,r=s-a,i=(t-e)/(B-e),g=1-i;for(let C=0;C!==a;++C)n[C]=o[r+C]*g+o[s+C]*i;return n}},Ga=class extends Vi{constructor(A,e,t,B){super(A,e,t,B)}interpolate_(A){return this.copySampleValue_(A-1)}},Va=class extends Vi{interpolate_(A,e,t,B){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,s=A*a,r=s-a,i=this.inTangents,g=this.outTangents;if(!i||!g){let w=(t-e)/(B-e),Q=1-w;for(let m=0;m!==a;++m)n[m]=o[r+m]*Q+o[s+m]*w;return n}let C=a*2,l=A-1;for(let w=0;w!==a;++w){let Q=o[r+w],m=o[s+w],u=l*C+w*2,I=g[u],p=g[u+1],G=A*C+w*2,H=i[G],c=i[G+1],h=_m(t,e,I,H,B);n[w]=zd(h,Q,p,c,m)}return n}};function zd(A,e,t,B,n){let o=1-A;return o*o*o*e+3*o*o*A*t+3*o*A*A*B+A*A*A*n}function xm(A,e,t,B,n){let o=1-A;return 3*o*o*(t-e)+6*o*A*(B-t)+3*A*A*(n-B)}function _m(A,e,t,B,n){let o=(A-e)/(n-e);for(let a=0;a<8;a++){let s=zd(o,e,t,B,n)-A;if(Math.abs(s)<1e-10)break;let r=xm(o,e,t,B,n);if(Math.abs(r)<1e-10)break;o=Math.max(0,Math.min(1,o-s/r))}return o}var An=class{constructor(A,e,t,B){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Fs(e,this.TimeBufferType),this.values=Fs(t,this.ValueBufferType),this.setInterpolation(B||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:Fs(A.times,Array),values:Fs(A.values,Array)};let B=A.getInterpolation();B!==A.DefaultInterpolation&&(t.interpolation=B),ca(A.settings)&&(t.settings={inTangents:Fs(A.settings.inTangents,Array),outTangents:Fs(A.settings.outTangents,Array)})}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new Ga(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new Ha(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ka(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let e=new Va(this.times,this.values,this.getValueSize(),A);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(A){let e;switch(A){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return Xt("KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,B=e.length;t!==B;++t)e[t]+=A;ca(this.settings)&&(Gu(this.settings.inTangents,A),Gu(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,B=e.length;t!==B;++t)e[t]*=A;ca(this.settings)&&(Vu(this.settings.inTangents,A),Vu(this.settings.outTangents,A))}return this}trim(A,e){let t=this.times,B=t.length,n=0,o=B-1;for(;n!==B&&t[n]<A;)++n;for(;o!==-1&&t[o]>e;)--o;if(++o,n!==0||o!==B){n>=o&&(o=Math.max(o,1),n=o-1);let a=this.getValueSize();this.times=t.slice(n,o),this.values=this.values.slice(n*a,o*a)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,B=this.values,n=t.length;n===0&&(Zt("KeyframeTrack: Track is empty.",this),A=!1);let o=null;for(let a=0;a!==n;a++){let s=t[a];if(typeof s=="number"&&isNaN(s)){Zt("KeyframeTrack: Time is not a valid number.",this,a,s),A=!1;break}if(o!==null&&o>s){Zt("KeyframeTrack: Out of order keys.",this,a,s,o),A=!1;break}o=s}if(B!==void 0&&vp(B))for(let a=0,s=B.length;a!==s;++a){let r=B[a];if(isNaN(r)){Zt("KeyframeTrack: Value is not a valid number.",this,a,r),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),B=this.getInterpolation()===da,n=A.length-1,o=1;for(let a=1;a<n;++a){let s=!1,r=A[a],i=A[a+1];if(r!==i&&(a!==1||r!==A[0]))if(B)s=!0;else{let g=a*t,C=g-t,l=g+t;for(let w=0;w!==t;++w){let Q=e[g+w];if(Q!==e[C+w]||Q!==e[l+w]){s=!0;break}}}if(s){if(a!==o){A[o]=A[a];let g=a*t,C=o*t;for(let l=0;l!==t;++l)e[C+l]=e[g+l]}++o}}if(n>0){A[o]=A[n];for(let a=n*t,s=o*t,r=0;r!==t;++r)e[s+r]=e[a+r];++o}return o!==A.length?(this.times=A.slice(0,o),this.values=e.slice(0,o*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,B=new t(this.name,A,e);return B.createInterpolant=this.createInterpolant,ca(this.settings)&&(B.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),B}};function Gu(A,e){for(let t=0,B=A.length;t!==B;t+=2)A[t]+=e}function Vu(A,e){for(let t=0,B=A.length;t!==B;t+=2)A[t]*=e}An.prototype.ValueTypeName="",An.prototype.TimeBufferType=Float32Array,An.prototype.ValueBufferType=Float32Array,An.prototype.DefaultInterpolation=Sa;var Wi=class extends An{constructor(A,e,t){super(A,e,t)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=Pr,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends An{constructor(A,e,t,B){super(A,e,t,B)}};Wa.prototype.ValueTypeName="color";var Xa=class extends An{constructor(A,e,t,B){super(A,e,t,B)}};Xa.prototype.ValueTypeName="number";var qa=class extends Vi{constructor(A,e,t,B){super(A,e,t,B)}interpolate_(A,e,t,B){let n=this.resultBuffer,o=this.sampleValues,a=this.valueSize,s=(t-e)/(B-e),r=A*a;for(let i=r+a;r!==i;r+=4)Oe.slerpFlat(n,0,o,r-a,o,r,s);return n}},ro=class extends An{constructor(A,e,t,B){super(A,e,t,B)}InterpolantFactoryMethodLinear(A){return new qa(this.times,this.values,this.getValueSize(),A)}};ro.prototype.ValueTypeName="quaternion",ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends An{constructor(A,e,t){super(A,e,t)}};Xi.prototype.ValueTypeName="string",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=Pr,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends An{constructor(A,e,t,B){super(A,e,t,B)}};Ya.prototype.ValueTypeName="vector";var Za=class{constructor(A,e,t){let B=this,n=!1,o=0,a=0,s,r=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this._abortController=null,this.itemStart=function(i){a++,n===!1&&B.onStart!==void 0&&B.onStart(i,o,a),n=!0},this.itemEnd=function(i){o++,B.onProgress!==void 0&&B.onProgress(i,o,a),o===a&&(n=!1,B.onLoad!==void 0&&B.onLoad())},this.itemError=function(i){B.onError!==void 0&&B.onError(i)},this.resolveURL=function(i){return i=i.normalize("NFC"),s?s(i):i},this.setURLModifier=function(i){return s=i,this},this.addHandler=function(i,g){return r.push(i,g),this},this.removeHandler=function(i){let g=r.indexOf(i);return g!==-1&&r.splice(g,2),this},this.getHandler=function(i){for(let g=0,C=r.length;g<C;g+=2){let l=r[g],w=r[g+1];if(l.global&&(l.lastIndex=0),l.test(i))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new Za,Ja=class{constructor(A){this.manager=A!==void 0?A:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,e){let t=this;return new Promise(function(B,n){t.load(A,B,e,n)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends Qe{static registerNode(A){this.prototype._lightNode=A}constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(A),this.intensity=e}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ao=class extends oo{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}toJSON(A){let e=super.toJSON(A);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new jt,Wu=new N,Xu=new N,Ka=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera;Wu.setFromMatrixPosition(A.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(A,e,t,B){Fc.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),t.setFromProjectionMatrix(Fc,A.coordinateSystem,A.reversedDepth);let n=this._frameExtents,o=B?B.z/n.x:1,a=B?B.w/n.y:1,s=B?B.x/n.x:0,r=B?B.y/n.y:0;A.coordinateSystem===Gs||A.reversedDepth?e.set(.5*o,0,0,.5*o+s,0,.5*a,0,.5*a+r,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+s,0,.5*a,0,.5*a+r,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},ha=new N,ua=new Oe,Qn=new N,lo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(ha,ua,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Qn.set(1,1,1)).invert()}updateWorldMatrix(A,e,t=!1){super.updateWorldMatrix(A,e,t),this.matrixWorld.decompose(ha,ua,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new N,qu=new ht,Yu=new ht,an=class extends lo{constructor(A=50,e=1,t=.1,B=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=B,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-A/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-A/Bi.z)}getViewSize(A,e){return this.getViewBounds(A,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(A,e,t,B,n,o){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=B,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(hc*.5*this.fov)/this.zoom,t=2*e,B=this.aspect*t,n=-.5*B,o=this.view;if(this.view!==null&&this.view.enabled){let s=o.fullWidth,r=o.fullHeight;n+=o.offsetX*B/s,e-=o.offsetY*t/r,B*=o.width/s,t*=o.height/r}let a=this.filmOffset;a!==0&&(n+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+B,e,e-t,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},co=class extends lo{constructor(A=-1,e=1,t=1,B=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=B,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,B,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=B,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,B=(this.top+this.bottom)/2,n=t-A,o=t+A,a=B+e,s=B-e;if(this.view!==null&&this.view.enabled){let r=(this.right-this.left)/this.view.fullWidth/this.zoom,i=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=r*this.view.offsetX,o=n+r*this.view.width,a-=i*this.view.offsetY,s=a-i*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xc=class extends Ka{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends oo{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let e=super.toJSON(A);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Os=-90,Bs=1,js=class extends Qe{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let B=new an(Os,Bs,A,e);B.layers=this.layers,this.add(B);let n=new an(Os,Bs,A,e);n.layers=this.layers,this.add(n);let o=new an(Os,Bs,A,e);o.layers=this.layers,this.add(o);let a=new an(Os,Bs,A,e);a.layers=this.layers,this.add(a);let s=new an(Os,Bs,A,e);s.layers=this.layers,this.add(s);let r=new an(Os,Bs,A,e);r.layers=this.layers,this.add(r)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,B,n,o,a,s]=e;for(let r of e)this.remove(r);if(A===Dn)t.up.set(0,1,0),t.lookAt(1,0,0),B.up.set(0,1,0),B.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(A===Gs)t.up.set(0,-1,0),t.lookAt(-1,0,0),B.up.set(0,-1,0),B.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let r of e)this.add(r),r.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:B}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[n,o,a,s,r,i]=this.children,g=A.getRenderTarget(),C=A.getActiveCubeFace(),l=A.getActiveMipmapLevel(),w=A.xr.enabled;A.xr.enabled=!1;let Q=t.texture.mipmapsAutoUpdate;t.texture.mipmapsAutoUpdate=!1;let m=!1;A.isWebGLRenderer===!0?m=A.state.buffers.depth.getReversed():m=A.reversedDepthBuffer,A.setRenderTarget(t,0,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,n),A.setRenderTarget(t,1,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,o),A.setRenderTarget(t,2,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,a),A.setRenderTarget(t,3,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,s),A.setRenderTarget(t,4,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,r),t.texture.mipmapsAutoUpdate=Q,A.setRenderTarget(t,5,B),m&&A.autoClear===!1&&A.clearDepth(),A.render(e,i),A.setRenderTarget(g,C,l),A.xr.enabled=w,t.texture.needsPMREMUpdate=!0}},$a=class extends an{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}},Mh="\\[\\]\\.:\\/",ym=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",vm="[^"+Mh.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Sm=/(WCOD+)?/.source.replace("WCOD",vm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Tm=new RegExp("^"+Mm+Sm+bm+Em+"$"),wm=["material","materials","bones","map"],qc=class{constructor(A,e,t){let B=t||Ce.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,B)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,B=this._bindings[t];B!==void 0&&B.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let B=this._targetGroup.nCachedObjects_,n=t.length;B!==n;++B)t[B].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},Ce=class ze{constructor(e,t,B){this.path=t,this.parsedPath=B||ze.parseTrackName(t),this.node=ze.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,B){return e&&e.isAnimationObjectGroup?new ze.Composite(e,t,B):new ze(e,t,B)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let B={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=B.nodeName&&B.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let o=B.nodeName.substring(n+1);wm.indexOf(o)!==-1&&(B.nodeName=B.nodeName.substring(0,n),B.objectName=o)}if(B.propertyName===null||B.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return B}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let B=e.skeleton.getBoneByName(t);if(B!==void 0)return B}if(e.children){let B=function(o){for(let a=0;a<o.length;a++){let s=o[a];if(s.name===t||s.uuid===t)return s;let r=B(s.children);if(r)return r}return null},n=B(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let B=this.resolvedProperty;for(let n=0,o=B.length;n!==o;++n)e[t++]=B[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let B=this.resolvedProperty;for(let n=0,o=B.length;n!==o;++n)B[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let B=this.resolvedProperty;for(let n=0,o=B.length;n!==o;++n)B[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let B=this.resolvedProperty;for(let n=0,o=B.length;n!==o;++n)B[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,B=t.objectName,n=t.propertyName,o=t.propertyIndex;if(e||(e=ze.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(B){let i=t.objectIndex;switch(B){case"materials":if(!e.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===i){i=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[B]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[B]}if(i!==void 0){if(e[i]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[i]}}let a=e[n];if(a===void 0){let i=t.nodeName;Zt("PropertyBinding: Trying to update property for track: "+i+"."+n+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let r=this.BindingType.Direct;if(o!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}r=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(r=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(r=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[r],this.setValue=this.SetterByBindingTypeAndVersioning[r][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=qc,Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray],Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1),Rh=class{constructor(e,t,B,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,B,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let B=0;B<4;B++)this.elements[B]=e[B+t];return this}set(e,t,B,n){let o=this.elements;return o[0]=e,o[2]=t,o[1]=B,o[3]=n,this}};Rh.prototype.isMatrix2=!0;var Yc=Rh;function bh(A,e,t,B){let n=Am(B);switch(t){case dh:return A*e;case rl:return A*e/n.components*n.byteLength;case ol:return A*e/n.components*n.byteLength;case Yi:return A*e*2/n.components*n.byteLength;case al:return A*e*2/n.components*n.byteLength;case fh:return A*e*3/n.components*n.byteLength;case Yn:return A*e*4/n.components*n.byteLength;case ll:return A*e*4/n.components*n.byteLength;case po:case mo:return Math.floor((A+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((A+3)/4)*Math.floor((e+3)/4)*16;case hl:case dl:return Math.max(A,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(A,8)*Math.max(e,8)/2;case fl:case pl:case gl:case xl:return Math.floor((A+3)/4)*Math.floor((e+3)/4)*8;case ml:case _o:case _l:return Math.floor((A+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((A+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((A+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((A+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((A+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((A+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((A+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((A+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((A+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((A+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((A+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((A+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((A+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((A+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((A+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(A/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(A/4)*Math.ceil(e/4)*8;case yo:case Bl:return Math.ceil(A/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(A){switch(A){case _n:case lh:return{byteLength:1,components:1};case ir:case ch:case qn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Xn:case nl:case Fn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${A}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cf(){let A=null,e=!1,t=null,B=null;function n(o,a){B=A.requestAnimationFrame(n),t(o,a)}return{start:function(){e!==!0&&t!==null&&A!==null&&(B=A.requestAnimationFrame(n),e=!0)},stop:function(){A!==null&&A.cancelAnimationFrame(B),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){A=o}}}function Dm(A){let e=new WeakMap;function t(s,r){let i=s.array,g=s.usage,C=i.byteLength,l=A.createBuffer();A.bindBuffer(r,l),A.bufferData(r,i,g),s.onUploadCallback();let w;if(i instanceof Float32Array)w=A.FLOAT;else if(typeof Float16Array<"u"&&i instanceof Float16Array)w=A.HALF_FLOAT;else if(i instanceof Uint16Array)s.isFloat16BufferAttribute?w=A.HALF_FLOAT:w=A.UNSIGNED_SHORT;else if(i instanceof Int16Array)w=A.SHORT;else if(i instanceof Uint32Array)w=A.UNSIGNED_INT;else if(i instanceof Int32Array)w=A.INT;else if(i instanceof Int8Array)w=A.BYTE;else if(i instanceof Uint8Array)w=A.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)w=A.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+i);return{buffer:l,type:w,bytesPerElement:i.BYTES_PER_ELEMENT,version:s.version,size:C}}function B(s,r,i){let g=r.array,C=r.updateRanges;if(A.bindBuffer(i,s),C.length===0)A.bufferSubData(i,0,g);else{C.sort((w,Q)=>w.start-Q.start);let l=0;for(let w=1;w<C.length;w++){let Q=C[l],m=C[w];m.start<=Q.start+Q.count+1?Q.count=Math.max(Q.count,m.start+m.count-Q.start):(++l,C[l]=m)}C.length=l+1;for(let w=0,Q=C.length;w<Q;w++){let m=C[w];A.bufferSubData(i,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}r.clearUpdateRanges()}r.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let r=e.get(s);r&&(A.deleteBuffer(r.buffer),e.delete(s))}function a(s,r){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let g=e.get(s);(!g||g.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let i=e.get(s);if(i===void 0)e.set(s,t(s,r));else if(i.version<s.version){if(i.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");B(i.buffer,s,r),i.version=s.version}}return{get:n,remove:o,update:a}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,P0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,t1=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,o1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,u1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:km,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Qm,color_fragment:jm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:T0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:E0,lights_toon_fragment:w0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:I0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:z0,map_fragment:k0,map_pars_fragment:H0,map_particle_fragment:G0,map_particle_pars_fragment:V0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:$0,normal_fragment_maps:Q0,normal_pars_fragment:j0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:vg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:wg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:zg,depth_frag:kg,distance_vert:Hg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:$g,meshmatcap_frag:Qg,meshnormal_vert:jg,meshnormal_frag:t1,meshphong_vert:e1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:o1,points_vert:a1,points_frag:l1,shadow_vert:c1,shadow_frag:h1,sprite_vert:u1,sprite_frag:d1},Lt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ai={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new qt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Gl={r:0,b:0,g:0},f1=new jt,hf=new Jt;hf.set(-1,0,0,0,1,0,0,0,1);function p1(A,e,t,B,n,o){let a=new qt(0),s=n===!0?0:1,r,i,g=null,C=0,l=null;function w(p){let G=p.isScene===!0?p.background:null;if(G&&G.isTexture){let H=p.backgroundBlurriness>0;G=e.get(G,H)}return G}function Q(p){let G=!1,H=w(p);H===null?u(a,s):H&&H.isColor&&(u(H,1),G=!0);let c=A.xr.getEnvironmentBlendMode();c==="additive"?t.buffers.color.setClear(0,0,0,1,o):c==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(A.autoClear||G)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil))}function m(p,G){let H=w(G);H&&H.isCubeTexture?(i===void 0&&(i=new ce(new ii(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ms(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),i.geometry.deleteAttribute("normal"),i.geometry.deleteAttribute("uv"),i.onBeforeRender=function(c,h,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(i.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),B.update(i)),i.material.uniforms.envMap.value=H,i.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,i.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,i.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(G.backgroundRotation)).transpose(),H.isRenderTargetTexture===!1&&i.material.uniforms.backgroundRotation.value.premultiply(hf),i.material.toneMapped=de.getTransfer(H.colorSpace)!==ve,(g!==H||C!==H.version||l!==A.toneMapping)&&(i.material.needsUpdate=!0,g=H,C=H.version,l=A.toneMapping),i.layers.enableAll(),p.unshift(i,i.geometry,i.material,0,0,null)):H&&H.isTexture&&(r===void 0&&(r=new ce(new Ve(2,2),new Nn({name:"BackgroundMaterial",uniforms:ms(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),r.geometry.deleteAttribute("normal"),Object.defineProperty(r.material,"map",{get:function(){return this.uniforms.t2D.value}}),B.update(r)),r.material.uniforms.t2D.value=H,r.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,r.material.toneMapped=de.getTransfer(H.colorSpace)!==ve,H.matrixAutoUpdate===!0&&H.updateMatrix(),r.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||C!==H.version||l!==A.toneMapping)&&(r.material.needsUpdate=!0,g=H,C=H.version,l=A.toneMapping),r.layers.enableAll(),p.unshift(r,r.geometry,r.material,0,0,null))}function u(p,G){p.getRGB(Gl,vh(A)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,G,o)}function I(){i!==void 0&&(i.geometry.dispose(),i.material.dispose(),i=void 0),r!==void 0&&(r.geometry.dispose(),r.material.dispose(),r=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,G=1){a.set(p),s=G,u(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(p){s=p,u(a,s)},render:Q,addToRenderList:m,dispose:I}}function m1(A,e){let t=A.getParameter(A.MAX_VERTEX_ATTRIBS),B={},n=l(null),o=n,a=!1;function s(D,K,W,M,S){let U=!1,x=C(D,M,W,K);o!==x&&(o=x,i(o.object)),U=w(D,M,W,S),U&&Q(D,M,W,S),S!==null&&e.update(S,A.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,H(D,K,W,M),S!==null&&A.bindBuffer(A.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))}function r(){return A.createVertexArray()}function i(D){return A.bindVertexArray(D)}function g(D){return A.deleteVertexArray(D)}function C(D,K,W,M){let S=M.wireframe===!0,U=B[K.id];U===void 0&&(U={},B[K.id]=U);let x=D.isInstancedMesh===!0?D.id:0,AA=U[x];AA===void 0&&(AA={},U[x]=AA);let k=AA[W.id];k===void 0&&(k={},AA[W.id]=k);let v=k[S];return v===void 0&&(v=l(r()),k[S]=v),v}function l(D){let K=[],W=[],M=[];for(let S=0;S<t;S++)K[S]=0,W[S]=0,M[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:W,attributeDivisors:M,object:D,attributes:{},index:null}}function w(D,K,W,M){let S=o.attributes,U=K.attributes,x=0,AA=W.getAttributes();for(let k in AA)if(AA[k].location>=0){let v=S[k],$=U[k];if($===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),v===void 0||v.attribute!==$||$&&v.data!==$.data)return!0;x++}return o.attributesNum!==x||o.index!==M}function Q(D,K,W,M){let S={},U=K.attributes,x=0,AA=W.getAttributes();for(let k in AA)if(AA[k].location>=0){let v=U[k];v===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(v=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(v=D.instanceColor));let $={};$.attribute=v,v&&v.data&&($.data=v.data),S[k]=$,x++}o.attributes=S,o.attributesNum=x,o.index=M}function m(){let D=o.newAttributes;for(let K=0,W=D.length;K<W;K++)D[K]=0}function u(D){I(D,0)}function I(D,K){let W=o.newAttributes,M=o.enabledAttributes,S=o.attributeDivisors;W[D]=1,M[D]===0&&(A.enableVertexAttribArray(D),M[D]=1),S[D]!==K&&(A.vertexAttribDivisor(D,K),S[D]=K)}function p(){let D=o.newAttributes,K=o.enabledAttributes;for(let W=0,M=K.length;W<M;W++)K[W]!==D[W]&&(A.disableVertexAttribArray(W),K[W]=0)}function G(D,K,W,M,S,U,x){x===!0?A.vertexAttribIPointer(D,K,W,S,U):A.vertexAttribPointer(D,K,W,M,S,U)}function H(D,K,W,M){m();let S=M.attributes,U=W.getAttributes(),x=K.defaultAttributeValues;for(let AA in U){let k=U[AA];if(k.location>=0){let v=S[AA];if(v===void 0&&(AA==="instanceMatrix"&&D.instanceMatrix&&(v=D.instanceMatrix),AA==="instanceColor"&&D.instanceColor&&(v=D.instanceColor)),v!==void 0){let $=v.normalized,aA=v.itemSize,T=e.get(v);if(T===void 0)continue;let eA=T.buffer,QA=T.type,mA=T.bytesPerElement,EA=QA===A.INT||QA===A.UNSIGNED_INT||v.gpuType===nl;if(v.isInterleavedBufferAttribute){let L=v.data,oA=L.isInterleavedBuffer===!0?L.stride:L.itemSize,gA=v.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let _=0;_<k.locationSize;_++)I(k.location+_,L.meshPerAttribute);D.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let _=0;_<k.locationSize;_++)u(k.location+_);A.bindBuffer(A.ARRAY_BUFFER,eA);for(let _=0;_<k.locationSize;_++)G(k.location+_,aA/k.locationSize,QA,$,oA*mA,(gA+aA/k.locationSize*_)*mA,EA)}else{if(v.isInstancedBufferAttribute){for(let L=0;L<k.locationSize;L++)I(k.location+L,v.meshPerAttribute);D.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let L=0;L<k.locationSize;L++)u(k.location+L);A.bindBuffer(A.ARRAY_BUFFER,eA);for(let L=0;L<k.locationSize;L++)G(k.location+L,aA/k.locationSize,QA,$,aA*mA,aA/k.locationSize*L*mA,EA)}}else if(x!==void 0){let $=x[AA];if($!==void 0)switch($.length){case 2:A.vertexAttrib2fv(k.location,$);break;case 3:A.vertexAttrib3fv(k.location,$);break;case 4:A.vertexAttrib4fv(k.location,$);break;default:A.vertexAttrib1fv(k.location,$)}}}}p()}function c(){J();for(let D in B){let K=B[D];for(let W in K){let M=K[W];for(let S in M){let U=M[S];for(let x in U)g(U[x].object),delete U[x];delete M[S]}}delete B[D]}}function h(D){if(B[D.id]===void 0)return;let K=B[D.id];for(let W in K){let M=K[W];for(let S in M){let U=M[S];for(let x in U)g(U[x].object),delete U[x];delete M[S]}}delete B[D.id]}function E(D){for(let K in B){let W=B[K];for(let M in W){let S=W[M];if(S[D.id]===void 0)continue;let U=S[D.id];for(let x in U)g(U[x].object),delete U[x];delete S[D.id]}}}function d(D){for(let K in B){let W=B[K],M=D.isInstancedMesh===!0?D.id:0,S=W[M];if(S!==void 0){for(let U in S){let x=S[U];for(let AA in x)g(x[AA].object),delete x[AA];delete S[U]}delete W[M],Object.keys(W).length===0&&delete B[K]}}}function J(){X(),a=!0,o!==n&&(o=n,i(o.object))}function X(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:J,resetDefaultState:X,dispose:c,releaseStatesOfGeometry:h,releaseStatesOfObject:d,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:u,disableUnusedAttributes:p}}function g1(A,e,t){let B;function n(r){B=r}function o(r,i){A.drawArrays(B,r,i),t.update(i,B,1)}function a(r,i,g){g!==0&&(A.drawArraysInstanced(B,r,i,g),t.update(i,B,g))}function s(r,i,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(B,r,0,i,0,g);let C=0;for(let l=0;l<g;l++)C+=i[l];t.update(C,B,1)}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s}function x1(A,e,t,B){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=A.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==Yn&&B.convert(E)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){let d=E===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==_n&&E!==Fn&&!d&&B.convert(E)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE))}function r(E){if(E==="highp"){if(A.getShaderPrecisionFormat(A.VERTEX_SHADER,A.HIGH_FLOAT).precision>0&&A.getShaderPrecisionFormat(A.FRAGMENT_SHADER,A.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&A.getShaderPrecisionFormat(A.VERTEX_SHADER,A.MEDIUM_FLOAT).precision>0&&A.getShaderPrecisionFormat(A.FRAGMENT_SHADER,A.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let i=t.precision!==void 0?t.precision:"highp",g=r(i);g!==i&&(Xt("WebGLRenderer:",i,"not supported, using",g,"instead."),i=g);let C=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=A.getParameter(A.MAX_TEXTURE_IMAGE_UNITS),Q=A.getParameter(A.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=A.getParameter(A.MAX_TEXTURE_SIZE),u=A.getParameter(A.MAX_CUBE_MAP_TEXTURE_SIZE),I=A.getParameter(A.MAX_VERTEX_ATTRIBS),p=A.getParameter(A.MAX_VERTEX_UNIFORM_VECTORS),G=A.getParameter(A.MAX_VARYING_VECTORS),H=A.getParameter(A.MAX_FRAGMENT_UNIFORM_VECTORS),c=A.getParameter(A.MAX_SAMPLES),h=A.getParameter(A.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:r,textureFormatReadable:a,textureTypeReadable:s,precision:i,logarithmicDepthBuffer:l,reversedDepthBuffer:C,maxTextures:w,maxVertexTextures:Q,maxTextureSize:m,maxCubemapSize:u,maxAttributes:I,maxVertexUniforms:p,maxVaryings:G,maxFragmentUniforms:H,maxSamples:c,samples:h}}function _1(A){let e=this,t=null,B=0,n=!1,o=!1,a=new Vn,s=new Jt,r={value:null,needsUpdate:!1};this.uniform=r,this.numPlanes=0,this.numIntersection=0,this.init=function(C,l){let w=C.length!==0||l||B!==0||n;return n=l,B=C.length,w},this.beginShadows=function(){o=!0,g(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(C,l){t=g(C,l,0)},this.setState=function(C,l,w){let Q=C.clippingPlanes,m=C.clipIntersection,u=C.clipShadows,I=A.get(C);if(!n||Q===null||Q.length===0||o&&!u)o?g(null):i();else{let p=o?0:B,G=p*4,H=I.clippingState||null;r.value=H,H=g(Q,l,G,w);for(let c=0;c!==G;++c)H[c]=t[c];I.clippingState=H,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=p}};function i(){r.value!==t&&(r.value=t,r.needsUpdate=B>0),e.numPlanes=B,e.numIntersection=0}function g(C,l,w,Q){let m=C!==null?C.length:0,u=null;if(m!==0){if(u=r.value,Q!==!0||u===null){let I=w+m*4,p=l.matrixWorldInverse;s.getNormalMatrix(p),(u===null||u.length<I)&&(u=new Float32Array(I));for(let G=0,H=w;G!==m;++G,H+=4)a.copy(C[G]).applyMatrix4(p,s),a.normal.toArray(u,H),u[H+3]=a.constant}r.value=u,r.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,u}}var So=class extends En{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},B=[t,t,t,t,t,t];this.texture=new qr(B),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},B=new ii(5,5,5),n=new Nn({name:"CubemapFromEquirect",uniforms:ms(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:en,blending:us});n.uniforms.tEquirect.value=e;let o=new ce(B,n),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=pn),new js(1,10,this).update(A,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(A,e=!0,t=!0,B=!0){let n=A.getRenderTarget();for(let o=0;o<6;o++)A.setRenderTarget(this,o),A.clear(e,t,B);A.setRenderTarget(n)}},Hd=256,y1=3,v1=20,uf=256,df=16,M1=3,S1=new N,b1=new qt,or=class vt{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new ce(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,B=.1,n=100,o={}){let{size:a=256,position:s=S1}=o,r=this._renderer;this._setSize(a);let i=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let C=r.autoClear,l=r.autoClearColor,w=r.autoClearDepth,Q=r.autoClearStencil,m=e.background;r.autoClear=!0,r.autoClearColor=!0,r.autoClearDepth=!0,r.autoClearStencil=!0,m===null&&(e.background=r.getClearColor(b1));let u=new js(B,n,g);return u.position.copy(s),u.update(r,e),r.autoClear=C,r.autoClearColor=l,r.autoClearDepth=w,r.autoClearStencil=Q,e.background=m,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(i,t)),this._applyPMREM(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Id(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===nr?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let B=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(B),B}_allocateTarget(){let e=this._cubeSize,t=Gd(e,!1,!1),B=Math.log2(e)-y1;for(let n=0;n<=B;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,B=this._sourceTarget;return(B===null||B.width!==t||e&&B.depthBuffer===!1)&&(B!==null&&B.dispose(),this._sourceTarget=Gd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,B){let n=this._boxMesh,o=this._cubeCamera;n.material=B,o.renderTarget=e,o.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),o.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E1(),this._integrationMaterial=T1());let t=this._cubeSize,B=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/df);for(let a=0;a<=B;a++){let s=vt.lodToRoughness(a,B);if(a>B-M1)o.roughness.value=s,this._renderCube(e,a,this._integrationMaterial);else{let r=s>0?Math.log2(t)+.5*Math.log2(6/(uf*Math.pow(s,4)))+.5:0;n.roughness.value=s,n.lodBias.value=r,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w1());let B=this._blurMaterial,n=B.uniforms,o=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=o.texture,this._renderCube(e,0,B),n.envMap.value=e.texture,this._renderCube(o,0,B)}};function Gd(A,e,t){return new So(A,{minFilter:Ti,generateMipmaps:e,type:qn,colorSpace:Lr,depthBuffer:t})}function bo(A,e,t){return new Nn({name:A,uniforms:e,vertexShader:re.cube_vert,fragmentShader:t,side:en,blending:us,depthTest:!1,depthWrite:!1})}function E1(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function T1(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`)}function w1(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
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
	`)}function Vd(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A1(A){let e=new WeakMap,t=new WeakMap,B=null;function n(l,w=!1){return l==null?null:w?a(l):o(l)}function o(l){if(l&&l.isTexture){let w=l.mapping;if(w===ja||w===tl)if(e.has(l)){let Q=e.get(l).texture;return s(Q,l.mapping)}else{let Q=l.image;if(Q&&Q.height>0){let m=new So(Q.height);return m.fromEquirectangularTexture(A,l),e.set(l,m),l.addEventListener("dispose",i),s(m.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let w=l.mapping,Q=w===ja||w===tl,m=w===fs||w===nr;if(Q||m){let u=t.get(l),I=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==I)return B===null&&(B=new or(A)),u=Q?B.fromEquirectangular(l,u):B.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let p=l.image;return Q&&p&&p.height>0||m&&p&&r(p)?(B===null&&(B=new or(A)),u=Q?B.fromEquirectangular(l):B.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",g),u.texture):null}}}return l}function s(l,w){return w===ja?l.mapping=fs:w===tl&&(l.mapping=nr),l}function r(l){let w=0,Q=6;for(let m=0;m<Q;m++)l[m]!==void 0&&w++;return w===Q}function i(l){let w=l.target;w.removeEventListener("dispose",i);let Q=e.get(w);Q!==void 0&&(e.delete(w),Q.dispose())}function g(l){let w=l.target;w.removeEventListener("dispose",g);let Q=t.get(w);Q!==void 0&&(t.delete(w),Q.dispose())}function C(){e=new WeakMap,t=new WeakMap,B!==null&&(B.dispose(),B=null)}return{get:n,dispose:C}}function R1(A){let e={};function t(B){if(e[B]!==void 0)return e[B];let n=A.getExtension(B);return e[B]=n,n}return{has:function(B){return t(B)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(B){let n=t(B);return n===null&&Rr("WebGLRenderer: "+B+" extension not supported."),n}}}function C1(A,e,t,B){let n={},o=new WeakMap,a=new FinalizationRegistry(Q=>delete n[Q]);function s(Q){r(Q.target)}function r(Q){Q.index!==null&&e.remove(Q.index);for(let u in Q.attributes)e.remove(Q.attributes[u]);Q.removeEventListener("dispose",s),delete n[Q.id],a.unregister(Q);let m=o.get(Q);m&&(e.remove(m),o.delete(Q)),B.releaseStatesOfGeometry(Q),Q.isInstancedBufferGeometry===!0&&delete Q._maxInstanceCount,t.memory.geometries--}function i(Q,m){return n[m.id]!==void 0||(m.addEventListener("dispose",s),n[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function g(Q){let m=Q.attributes;for(let u in m)e.update(m[u],A.ARRAY_BUFFER)}function C(Q){let m=Q.index,u=Q.attributes.position,I=0;if(u===void 0)return;let p=m!==null?m.array.length:u.array.length/3-1,G=u.count>=65535?kr:zr,H=new G(Math.ceil(p/3)*6,1),c=H.array;if(m!==null){let E=m.array;I=m.version;for(let d=0,J=0;d<p;d+=3){let X=E[d+0],D=E[d+1],K=E[d+2];c[J++]=X,c[J++]=D,c[J++]=D,c[J++]=K,c[J++]=K,c[J++]=X}}else{I=u.version;for(let E=0,d=0;E<p;E+=3){let J=E+0,X=E+1,D=E+2;c[d++]=J,c[d++]=X,c[d++]=X,c[d++]=D,c[d++]=D,c[d++]=J}}H.version=I;let h=o.get(Q);h&&e.remove(h),o.set(Q,H)}function l(Q){let m=o.get(Q);if(m){let u=Q.index;u!==null&&m.version<u.version&&C(Q)}else C(Q);return o.get(Q)}function w(){for(let Q in n){let m=n[Q].deref();m!==void 0&&r(m)}}return{get:i,update:g,getWireframeAttribute:l,dispose:w}}function I1(A,e,t){let B;function n(C){B=C}let o,a;function s(C){o=C.type,a=C.bytesPerElement}function r(C,l){A.drawElements(B,l,o,C*a),t.update(l,B,1)}function i(C,l,w){w!==0&&(A.drawElementsInstanced(B,l,o,C*a,w),t.update(l,B,w))}function g(C,l,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(B,l,0,o,C,0,w);let Q=0;for(let m=0;m<w;m++)Q+=l[m];t.update(Q,B,1)}this.setMode=n,this.setIndex=s,this.render=r,this.renderInstances=i,this.renderMultiDraw=g}function P1(A){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function B(o,a,s){switch(t.calls++,a){case A.TRIANGLES:t.triangles+=s*(o/3);break;case A.LINES:t.lines+=s*(o/2);break;case A.LINE_STRIP:t.lines+=s*(o-1);break;case A.LINE_LOOP:t.lines+=s*o;break;case A.POINTS:t.points+=s*o;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:B}}function L1(A,e,t){let B=new WeakMap,n=new Ie;function o(a,s,r){let i=a.morphTargetInfluences,g=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,C=g!==void 0?g.length:0,l=B.get(s);if(l===void 0||l.count!==C){let w=function(){d.dispose(),B.delete(s),s.removeEventListener("dispose",w)};l!==void 0&&l.texture.dispose();let Q=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,u=s.morphAttributes.color!==void 0,I=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],G=s.morphAttributes.color||[],H=0;Q===!0&&(H=1),m===!0&&(H=2),u===!0&&(H=3);let c=s.attributes.position.count*H,h=1;c>e.maxTextureSize&&(h=Math.ceil(c/e.maxTextureSize),c=e.maxTextureSize);let E=new Float32Array(c*h*4*C),d=new Fr(E,c,h,C);d.type=Fn,d.needsUpdate=!0;let J=H*4;for(let X=0;X<C;X++){let D=I[X],K=p[X],W=G[X],M=c*h*4*X;for(let S=0;S<D.count;S++){let U=S*J;Q===!0&&(n.fromBufferAttribute(D,S),E[M+U+0]=n.x,E[M+U+1]=n.y,E[M+U+2]=n.z,E[M+U+3]=0),m===!0&&(n.fromBufferAttribute(K,S),E[M+U+4]=n.x,E[M+U+5]=n.y,E[M+U+6]=n.z,E[M+U+7]=0),u===!0&&(n.fromBufferAttribute(W,S),E[M+U+8]=n.x,E[M+U+9]=n.y,E[M+U+10]=n.z,E[M+U+11]=W.itemSize===4?n.w:1)}}l={count:C,texture:d,size:new ht(c,h)},B.set(s,l),s.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)r.getUniforms().setValue(A,"morphTexture",a.morphTexture,t);else{let w=0;for(let m=0;m<i.length;m++)w+=i[m];let Q=s.morphTargetsRelative?1:1-w;r.getUniforms().setValue(A,"morphTargetBaseInfluence",Q),r.getUniforms().setValue(A,"morphTargetInfluences",i)}r.getUniforms().setValue(A,"morphTargetsTexture",l.texture,t),r.getUniforms().setValue(A,"morphTargetsTextureSize",l.size)}return{update:o}}function D1(A,e,t,B,n){let o=new WeakMap;function a(i){let g=n.render.frame,C=i.geometry,l=e.get(i,C);if(o.get(l)!==g&&(e.update(l),o.set(l,g)),i.isInstancedMesh&&(i.hasEventListener("dispose",r)===!1&&i.addEventListener("dispose",r),o.get(i)!==g&&(t.update(i.instanceMatrix,A.ARRAY_BUFFER),i.instanceColor!==null&&t.update(i.instanceColor,A.ARRAY_BUFFER),o.set(i,g))),i.isSkinnedMesh){let w=i.skeleton;o.get(w)!==g&&(w.update(),o.set(w,g))}return l}function s(){o=new WeakMap}function r(i){let g=i.target;g.removeEventListener("dispose",r),B.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:a,dispose:s}}var N1={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function U1(A,e,t,B,n,o){let a=new En(e,t,{type:A,depthBuffer:n,stencilBuffer:o,samples:B?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,r=null,i=null,g=new xe;g.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new kt([0,2,0,0,2,0],2));let C=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ce(g,C),w=new co(-1,1,1,-1,0,1),Q=null,m=null,u=!1,I,p=null,G=[],H=!1;this.setSize=function(c,h){a.setSize(c,h),s!==null&&s.setSize(c,h),r!==null&&r.setSize(c,h);for(let E=0;E<G.length;E++){let d=G[E];d.setSize&&d.setSize(c,h)}},this.setEffects=function(c){G=c,H=G.length>0&&G[0].isRenderPass===!0;let h=a.width,E=a.height;G.length>0&&s===null&&(s=new En(h,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}),r=new En(h,E,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let d=n===!0&&G.some(J=>J.needsDepthTexture===!0);d!==(a.depthTexture!==null)&&(d===!0&&i===null&&(i=new Si(h,E),o===!0&&(i.format=wi,i.type=ps)),a.dispose(),a.depthTexture=d?i:null,a.resolveDepthBuffer=d,a.storeMultisampledDepthBuffer=d);for(let J=0;J<G.length;J++){let X=G[J];X.setSize&&X.setSize(h,E),d&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(i)}},this.begin=function(c,h){if(u||c.toneMapping===ri&&G.length===0)return!1;if(p=h,h!==null){let E=h.width,d=h.height;(a.width!==E||a.height!==d)&&this.setSize(E,d)}return H===!1&&c.setRenderTarget(a),I=c.toneMapping,c.toneMapping=ri,!0},this.hasRenderPass=function(){return H},this.end=function(c,h){c.toneMapping=I,u=!0;let E=a,d=s;for(let J=0;J<G.length;J++){let X=G[J];X.enabled!==!1&&(X.render(c,d,E,h),X.needsSwap!==!1&&(E=d,d=d===s?r:s))}if(Q!==c.outputColorSpace||m!==c.toneMapping){Q=c.outputColorSpace,m=c.toneMapping,C.defines={},de.getTransfer(Q)===ve&&(C.defines.SRGB_TRANSFER="");let J=N1[m];J&&(C.defines[J]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=E.texture,c.setRenderTarget(p),c.render(l,w),p=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),r!==null&&r.dispose(),g.dispose(),C.dispose()}}var ff=new mn,pf=new Si(1,1),mf=new Zr(1),gf=new Fr,xf=new wa,_f=new qr,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function ar(A,e,t){let B=A[0];if(B<=0||B>0)return A;let n=e*t,o=Xd[n];if(o===void 0&&(o=new Float32Array(n),Xd[n]=o),e!==0){B.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,A[a].toArray(o,s)}return o}function We(A,e){if(A.length!==e.length)return!1;for(let t=0,B=A.length;t<B;t++)if(A[t]!==e[t])return!1;return!0}function Xe(A,e){for(let t=0,B=e.length;t<B;t++)A[t]=e[t]}function Xl(A,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let B=0;B!==e;++B)t[B]=A.allocateTextureUnit();return t}function F1(A,e){let t=this.cache;t[0]!==e&&(A.uniform1f(this.addr,e),t[0]=e)}function O1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(A.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(We(t,e))return;A.uniform2fv(this.addr,e),Xe(t,e)}}function B1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(A.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(A.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(We(t,e))return;A.uniform3fv(this.addr,e),Xe(t,e)}}function z1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(A.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(We(t,e))return;A.uniform4fv(this.addr,e),Xe(t,e)}}function k1(A,e){let t=this.cache,B=e.elements;if(B===void 0){if(We(t,e))return;A.uniformMatrix2fv(this.addr,!1,e),Xe(t,e)}else{if(We(t,B))return;Jd.set(B),A.uniformMatrix2fv(this.addr,!1,Jd),Xe(t,B)}}function H1(A,e){let t=this.cache,B=e.elements;if(B===void 0){if(We(t,e))return;A.uniformMatrix3fv(this.addr,!1,e),Xe(t,e)}else{if(We(t,B))return;Zd.set(B),A.uniformMatrix3fv(this.addr,!1,Zd),Xe(t,B)}}function G1(A,e){let t=this.cache,B=e.elements;if(B===void 0){if(We(t,e))return;A.uniformMatrix4fv(this.addr,!1,e),Xe(t,e)}else{if(We(t,B))return;Yd.set(B),A.uniformMatrix4fv(this.addr,!1,Yd),Xe(t,B)}}function V1(A,e){let t=this.cache;t[0]!==e&&(A.uniform1i(this.addr,e),t[0]=e)}function W1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(A.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(We(t,e))return;A.uniform2iv(this.addr,e),Xe(t,e)}}function X1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(A.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(We(t,e))return;A.uniform3iv(this.addr,e),Xe(t,e)}}function q1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(A.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(We(t,e))return;A.uniform4iv(this.addr,e),Xe(t,e)}}function Y1(A,e){let t=this.cache;t[0]!==e&&(A.uniform1ui(this.addr,e),t[0]=e)}function Z1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(A.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(We(t,e))return;A.uniform2uiv(this.addr,e),Xe(t,e)}}function J1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(A.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(We(t,e))return;A.uniform3uiv(this.addr,e),Xe(t,e)}}function K1(A,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(A.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(We(t,e))return;A.uniform4uiv(this.addr,e),Xe(t,e)}}function ql(A){return A.version===0&&(A.compareFunction=gh,A.needsUpdate=!0),A}function $1(A,e,t){let B=this.cache,n=t.allocateTextureUnit();B[0]!==n&&(A.uniform1i(this.addr,n),B[0]=n);let o;this.type===A.SAMPLER_2D_SHADOW?o=ql(pf):o=ff,t.setTexture2D(e||o,n)}function Q1(A,e,t){let B=this.cache,n=t.allocateTextureUnit();B[0]!==n&&(A.uniform1i(this.addr,n),B[0]=n),t.setTexture3D(e||xf,n)}function j1(A,e,t){let B=this.cache,n=t.allocateTextureUnit();B[0]!==n&&(A.uniform1i(this.addr,n),B[0]=n);let o;this.type===A.SAMPLER_CUBE_SHADOW?o=ql(mf):o=_f,t.setTextureCube(e||o,n)}function tx(A,e,t){let B=this.cache,n=t.allocateTextureUnit();B[0]!==n&&(A.uniform1i(this.addr,n),B[0]=n),t.setTexture2DArray(e||gf,n)}function ex(A){switch(A){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return z1;case 35674:return k1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return V1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(A,e){A.uniform1fv(this.addr,e)}function ix(A,e){let t=ar(e,this.size,2);A.uniform2fv(this.addr,t)}function sx(A,e){let t=ar(e,this.size,3);A.uniform3fv(this.addr,t)}function rx(A,e){let t=ar(e,this.size,4);A.uniform4fv(this.addr,t)}function ox(A,e){let t=ar(e,this.size,4);A.uniformMatrix2fv(this.addr,!1,t)}function ax(A,e){let t=ar(e,this.size,9);A.uniformMatrix3fv(this.addr,!1,t)}function lx(A,e){let t=ar(e,this.size,16);A.uniformMatrix4fv(this.addr,!1,t)}function cx(A,e){A.uniform1iv(this.addr,e)}function hx(A,e){A.uniform2iv(this.addr,e)}function ux(A,e){A.uniform3iv(this.addr,e)}function dx(A,e){A.uniform4iv(this.addr,e)}function fx(A,e){A.uniform1uiv(this.addr,e)}function px(A,e){A.uniform2uiv(this.addr,e)}function mx(A,e){A.uniform3uiv(this.addr,e)}function gx(A,e){A.uniform4uiv(this.addr,e)}function xx(A,e,t){let B=this.cache,n=e.length,o=Xl(t,n);We(B,o)||(A.uniform1iv(this.addr,o),Xe(B,o));let a;this.type===A.SAMPLER_2D_SHADOW?a=ql(pf):a=ff;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||a,o[s])}function _x(A,e,t){let B=this.cache,n=e.length,o=Xl(t,n);We(B,o)||(A.uniform1iv(this.addr,o),Xe(B,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||xf,o[a])}function yx(A,e,t){let B=this.cache,n=e.length,o=Xl(t,n);We(B,o)||(A.uniform1iv(this.addr,o),Xe(B,o));let a;this.type===A.SAMPLER_CUBE_SHADOW?a=ql(mf):a=_f;for(let s=0;s!==n;++s)t.setTextureCube(e[s]||a,o[s])}function vx(A,e,t){let B=this.cache,n=e.length,o=Xl(t,n);We(B,o)||(A.uniform1iv(this.addr,o),Xe(B,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||gf,o[a])}function Mx(A){switch(A){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}var Ph=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},Lh=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},Dh=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let B=this.seq;for(let n=0,o=B.length;n!==o;++n){let a=B[n];a.setValue(A,e[a.id],t)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Kd(A,e){A.seq.push(e),A.map[e.id]=e}function Sx(A,e,t){let B=A.name,n=B.length;for(Ch.lastIndex=0;;){let o=Ch.exec(B),a=Ch.lastIndex,s=o[1],r=o[2]==="]",i=o[3];if(r&&(s=s|0),i===void 0||i==="["&&a+2===n){Kd(t,i===void 0?new Ph(s,A,e):new Lh(s,A,e));break}else{let g=t.map[s];g===void 0&&(g=new Dh(s),Kd(t,g)),t=g}}}var rr=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let o=0;o<t;++o){let a=A.getActiveUniform(e,o),s=A.getUniformLocation(e,a.name);Sx(a,s,this)}let B=[],n=[];for(let o of this.seq)o.type===A.SAMPLER_2D_SHADOW||o.type===A.SAMPLER_CUBE_SHADOW||o.type===A.SAMPLER_2D_ARRAY_SHADOW?B.push(o):n.push(o);B.length>0&&(this.seq=B.concat(n))}setValue(A,e,t,B){let n=this.map[e];n!==void 0&&n.setValue(A,t,B)}setOptional(A,e,t){let B=e[t];B!==void 0&&this.setValue(A,t,B)}static upload(A,e,t,B){for(let n=0,o=e.length;n!==o;++n){let a=e[n],s=t[a.id];s.needsUpdate!==!1&&a.setValue(A,s.value,B)}}static seqWithValue(A,e){let t=[];for(let B=0,n=A.length;B!==n;++B){let o=A[B];o.id in e&&t.push(o)}return t}};function $d(A,e,t){let B=A.createShader(e);return A.shaderSource(B,t),A.compileShader(B),B}var bx=37297,Ex=0;function Tx(A,e){let t=A.split(`
`),B=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;B.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return B.join(`
`)}var Qd=new Jt;function wx(A){de._getMatrix(Qd,de.workingColorSpace,A);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(de.getTransfer(A)){case Dr:return[e,"LinearTransferOETF"];case ve:return[e,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",A),[e,"LinearTransferOETF"]}}function jd(A,e,t){let B=A.getShaderParameter(e,A.COMPILE_STATUS),n=(A.getShaderInfoLog(e)||"").trim();if(B&&n==="")return"";let o=/ERROR: 0:(\d+)/.exec(n);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+Tx(A.getShaderSource(e),a)}else return n}function Ax(A,e){let t=wx(e);return[`vec4 ${A}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rx={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[uo]:"ACESFilmic",[rh]:"AgX",[oh]:"Neutral",[sh]:"Custom"};function Cx(A,e){let t=Rx[e];return t===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+A+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+A+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new N;function Ix(){de.getLuminanceCoefficients(Vl);let A=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${A}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(A){return[A.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",A.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Lx(A){let e=[];for(let t in A){let B=A[t];B!==!1&&e.push("#define "+t+" "+B)}return e.join(`
`)}function Dx(A,e){let t={},B=A.getProgramParameter(e,A.ACTIVE_ATTRIBUTES);for(let n=0;n<B;n++){let o=A.getActiveAttrib(e,n),a=o.name,s=1;o.type===A.FLOAT_MAT2&&(s=2),o.type===A.FLOAT_MAT3&&(s=3),o.type===A.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:A.getAttribLocation(e,a),locationSize:s}}return t}function Mo(A){return A!==""}function tf(A,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return A.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ef(A,e){return A.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(A){return A.replace(Nx,Ux)}function Ux(A,e){let t=re[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nh(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(A){return A.replace(Fx,Ox)}function Ox(A,e,t,B){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=B.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function sf(A){let e=`precision ${A.precision} float;
	precision ${A.precision} int;
	precision ${A.precision} sampler2D;
	precision ${A.precision} samplerCube;
	precision ${A.precision} sampler3D;
	precision ${A.precision} sampler2DArray;
	precision ${A.precision} sampler2DShadow;
	precision ${A.precision} samplerCubeShadow;
	precision ${A.precision} sampler2DArrayShadow;
	precision ${A.precision} isampler2D;
	precision ${A.precision} isampler3D;
	precision ${A.precision} isamplerCube;
	precision ${A.precision} isampler2DArray;
	precision ${A.precision} usampler2D;
	precision ${A.precision} usampler3D;
	precision ${A.precision} usamplerCube;
	precision ${A.precision} usampler2DArray;
	`;return A.precision==="highp"?e+=`
#define HIGH_PRECISION`:A.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:A.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Bx={[hs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function zx(A){return Bx[A.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[nr]:"ENVMAP_MODE_REFRACTION"};function Hx(A){return A.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[A.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gx={[th]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Vx(A){return A.envMap===!1?"ENVMAP_BLENDING_NONE":Gx[A.combine]||"ENVMAP_BLENDING_NONE"}function Wx(A,e,t,B){let n=A.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,r=zx(t),i=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Hx(t),C=Vx(t),l=Px(t),w=Lx(o),Q=n.createProgram(),m,u,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Mo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Mo).join(`
`),u.length>0&&(u+=`
`)):(m=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),u=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+i:"",t.envMap?"#define "+g:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+r:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?re.tonemapping_pars_fragment:"",t.toneMapping!==ri?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),a=Nh(a),a=tf(a,t),a=ef(a,t),s=Nh(s),s=tf(s,t),s=ef(s,t),a=nf(a),s=nf(s),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let p=I+m+a,G=I+u+s,H=$d(n,n.VERTEX_SHADER,p),c=$d(n,n.FRAGMENT_SHADER,G);n.attachShader(Q,H),n.attachShader(Q,c),t.index0AttributeName!==void 0?n.bindAttribLocation(Q,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(Q,0,"position"),n.linkProgram(Q);function h(X){if(A.debug.checkShaderErrors){let D=n.getProgramInfoLog(Q)||"",K=n.getShaderInfoLog(H)||"",W=n.getShaderInfoLog(c)||"",M=D.trim(),S=K.trim(),U=W.trim(),x=!0,AA=!0;if(n.getProgramParameter(Q,n.LINK_STATUS)===!1)if(x=!1,typeof A.debug.onShaderError=="function")A.debug.onShaderError(n,Q,H,c);else{let k=jd(n,H,"vertex"),v=jd(n,c,"fragment");Zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(Q,n.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+M+`
`+k+`
`+v)}else M!==""?Xt("WebGLProgram: Program Info Log:",M):(S===""||U==="")&&(AA=!1);AA&&(X.diagnostics={runnable:x,programLog:M,vertexShader:{log:S,prefix:m},fragmentShader:{log:U,prefix:u}})}n.deleteShader(H),n.deleteShader(c),E=new rr(n,Q),d=Dx(n,Q)}let E;this.getUniforms=function(){return E===void 0&&h(this),E};let d;this.getAttributes=function(){return d===void 0&&h(this),d};let J=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=n.getProgramParameter(Q,bx)),J},this.destroy=function(){B.releaseStatesOfProgram(this),n.deleteProgram(Q),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ex++,this.cacheKey=e,this.usedTimes=1,this.program=Q,this.vertexShader=H,this.fragmentShader=c,this}var Xx=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,e,t){let B=this._getShaderCacheForMaterial(A);return B.has(e)===!1&&(B.add(e),e.usedTimes++),B.has(t)===!1&&(B.add(t),t.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let t of e)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,t=e.get(A);return t===void 0&&(t=new Set,e.set(A,t)),t}_getShaderStage(A){let e=this.shaderCache,t=e.get(A);return t===void 0&&(t=new Fh(A),e.set(A,t)),t}},Fh=class{constructor(A){this.id=Xx++,this.code=A,this.usedTimes=0}};function qx(A){return A===Yi||A===_o||A===yo}function Yx(A,e,t,B,n,o){let a=new Or,s=new Uh,r=new Set,i=[],g=new Map,C=B.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(E){return r.add(E),E===0?"uv":`uv${E}`}function Q(E,d,J,X,D,K){let W=X.fog,M=D.geometry,S=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,U=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,x=e.get(E.envMap||S,U),AA=l[E.type],k=B.precision;E.precision!==null&&(k=B.getMaxPrecision(E.precision),k!==E.precision&&Xt("WebGLProgram.getParameters:",E.precision,"not supported, using",k,"instead."));let v=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,$=v!==void 0?v.length:0,aA=0;M.morphAttributes.position!==void 0&&(aA=1),M.morphAttributes.normal!==void 0&&(aA=2),M.morphAttributes.color!==void 0&&(aA=3);let T,eA,QA,mA;if(AA){let XA=ai[AA];T=XA.vertexShader,eA=XA.fragmentShader}else{T=E.vertexShader,eA=E.fragmentShader;let XA=s.getVertexShaderStage(E),$A=s.getFragmentShaderStage(E);s.update(E,XA,$A),QA=XA.id,mA=$A.id}let EA=A.getRenderTarget(),L=A.state.buffers.depth.getReversed(),oA=D.isInstancedMesh===!0,gA=D.isBatchedMesh===!0,_=!!E.map,pA=!!E.matcap,P=!!x,tA=P&&x.isPMREMTexture===!0,nA=!!E.aoMap,lA=!!E.lightMap,wA=!!E.bumpMap&&E.wireframe===!1,JA=!!E.normalMap,ZA=!!E.displacementMap,xA=!!E.emissiveMap,LA=!!E.metalnessMap,bA=!!E.roughnessMap,O=E.anisotropy>0,se=E.clearcoat>0,UA=E.diffuseRoughness>0,Be=E.dispersion>0,HA=E.retroreflectivity>0,TA=E.iridescence>0,NA=E.sheen>0,OA=E.transmission>0,ae=O&&!!E.anisotropyMap,Z=se&&!!E.clearcoatMap,F=se&&!!E.clearcoatNormalMap,q=se&&!!E.clearcoatRoughnessMap,iA=UA&&!!E.diffuseRoughnessMap,BA=TA&&!!E.iridescenceMap,dA=TA&&!!E.iridescenceThicknessMap,GA=NA&&!!E.sheenColorMap,y=NA&&!!E.sheenRoughnessMap,sA=!!E.specularMap,DA=!!E.specularColorMap,f=!!E.specularIntensityMap,j=OA&&!!E.transmissionMap,rA=OA&&!!E.thicknessMap,IA=!!E.gradientMap,FA=!!E.alphaMap,cA=E.alphaTest>0,SA=!!E.alphaHash,CA=!!E.extensions,yA=ri;E.toneMapped&&(EA===null||EA.isXRRenderTarget===!0)&&(yA=A.toneMapping);let RA=tA?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,vA={shaderID:AA,shaderType:E.type,shaderName:E.name,vertexShader:T,fragmentShader:eA,defines:E.defines,customVertexShaderID:QA,customFragmentShaderID:mA,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:k,batching:gA,batchingColor:gA&&D._colorsTexture!==null,instancing:oA,instancingColor:oA&&D.instanceColor!==null,instancingMorph:oA&&D.morphTexture!==null,outputColorSpace:EA===null?A.outputColorSpace:EA.isXRRenderTarget===!0?EA.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:_,matcap:pA,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:tA,envMapMaxLod:tA?RA.length-1:null,envMapSize:tA?RA[0].width:null,aoMap:nA,lightMap:lA,bumpMap:wA,normalMap:JA,displacementMap:ZA,emissiveMap:xA,normalMapObjectSpace:JA&&E.normalMapType===yd,normalMapTangentSpace:JA&&E.normalMapType===zl,packedNormalMap:JA&&E.normalMapType===zl&&qx(E.normalMap.format),metalnessMap:LA,roughnessMap:bA,anisotropy:O,anisotropyMap:ae,clearcoat:se,clearcoatMap:Z,clearcoatNormalMap:F,clearcoatRoughnessMap:q,diffuseRoughness:UA,diffuseRoughnessMap:iA,dispersion:Be,retroreflection:HA,iridescence:TA,iridescenceMap:BA,iridescenceThicknessMap:dA,sheen:NA,sheenColorMap:GA,sheenRoughnessMap:y,specularMap:sA,specularColorMap:DA,specularIntensityMap:f,transmission:OA,transmissionMap:j,thicknessMap:rA,gradientMap:IA,opaque:E.transparent===!1&&E.blending===er&&E.alphaToCoverage===!1,alphaMap:FA,alphaTest:cA,alphaHash:SA,combine:E.combine,mapUv:_&&w(E.map.channel),aoMapUv:nA&&w(E.aoMap.channel),lightMapUv:lA&&w(E.lightMap.channel),bumpMapUv:wA&&w(E.bumpMap.channel),normalMapUv:JA&&w(E.normalMap.channel),displacementMapUv:ZA&&w(E.displacementMap.channel),emissiveMapUv:xA&&w(E.emissiveMap.channel),metalnessMapUv:LA&&w(E.metalnessMap.channel),roughnessMapUv:bA&&w(E.roughnessMap.channel),anisotropyMapUv:ae&&w(E.anisotropyMap.channel),clearcoatMapUv:Z&&w(E.clearcoatMap.channel),clearcoatNormalMapUv:F&&w(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&w(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:iA&&w(E.diffuseRoughnessMap.channel),iridescenceMapUv:BA&&w(E.iridescenceMap.channel),iridescenceThicknessMapUv:dA&&w(E.iridescenceThicknessMap.channel),sheenColorMapUv:GA&&w(E.sheenColorMap.channel),sheenRoughnessMapUv:y&&w(E.sheenRoughnessMap.channel),specularMapUv:sA&&w(E.specularMap.channel),specularColorMapUv:DA&&w(E.specularColorMap.channel),specularIntensityMapUv:f&&w(E.specularIntensityMap.channel),transmissionMapUv:j&&w(E.transmissionMap.channel),thicknessMapUv:rA&&w(E.thicknessMap.channel),alphaMapUv:FA&&w(E.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(JA||O),vertexNormals:!!M.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!M.attributes.uv&&(_||FA),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||M.attributes.normal===void 0&&JA===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:L,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:aA,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbes:d.numLightProbes,numLightProbeGrids:K.filter(XA=>XA.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:A.shadowMap.enabled&&J.length>0,shadowMapType:A.shadowMap.type,toneMapping:yA,decodeVideoTexture:_&&E.map.isVideoTexture===!0&&de.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:xA&&E.emissiveMap.isVideoTexture===!0&&de.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Un,flipSided:E.side===en,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:CA&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(CA&&E.extensions.multiDraw===!0||gA)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vA.vertexUv1s=r.has(1),vA.vertexUv2s=r.has(2),vA.vertexUv3s=r.has(3),r.clear(),vA}function m(E){let d=[];if(E.shaderID?d.push(E.shaderID):(d.push(E.customVertexShaderID),d.push(E.customFragmentShaderID)),E.defines!==void 0)for(let J in E.defines)d.push(J),d.push(E.defines[J]);return E.isRawShaderMaterial===!1&&(u(d,E),I(d,E),d.push(A.outputColorSpace)),d.push(E.customProgramCacheKey),d.join()}function u(E,d){E.push(d.precision),E.push(d.outputColorSpace),E.push(d.envMapMode),E.push(d.envMapPMREM),E.push(d.envMapMaxLod),E.push(d.envMapSize),E.push(d.mapUv),E.push(d.alphaMapUv),E.push(d.lightMapUv),E.push(d.aoMapUv),E.push(d.bumpMapUv),E.push(d.normalMapUv),E.push(d.displacementMapUv),E.push(d.emissiveMapUv),E.push(d.metalnessMapUv),E.push(d.roughnessMapUv),E.push(d.anisotropyMapUv),E.push(d.clearcoatMapUv),E.push(d.clearcoatNormalMapUv),E.push(d.clearcoatRoughnessMapUv),E.push(d.diffuseRoughnessMapUv),E.push(d.iridescenceMapUv),E.push(d.iridescenceThicknessMapUv),E.push(d.sheenColorMapUv),E.push(d.sheenRoughnessMapUv),E.push(d.specularMapUv),E.push(d.specularColorMapUv),E.push(d.specularIntensityMapUv),E.push(d.transmissionMapUv),E.push(d.thicknessMapUv),E.push(d.combine),E.push(d.fogExp2),E.push(d.sizeAttenuation),E.push(d.morphTargetsCount),E.push(d.numSunLights),E.push(d.numDirLights),E.push(d.numPointLights),E.push(d.numSpotLights),E.push(d.numSpotLightMaps),E.push(d.numHemiLights),E.push(d.numRectAreaLights),E.push(d.numSunLightShadows),E.push(d.numDirLightShadows),E.push(d.numPointLightShadows),E.push(d.numSpotLightShadows),E.push(d.numSpotLightShadowsWithMaps),E.push(d.numLightProbes),E.push(d.numLightProbeGrids),E.push(d.shadowMapType),E.push(d.toneMapping),E.push(d.numClippingPlanes),E.push(d.numClipIntersection),E.push(d.depthPacking)}function I(E,d){a.disableAll(),d.instancing&&a.enable(0),d.instancingColor&&a.enable(1),d.instancingMorph&&a.enable(2),d.matcap&&a.enable(3),d.envMap&&a.enable(4),d.normalMapObjectSpace&&a.enable(5),d.normalMapTangentSpace&&a.enable(6),d.clearcoat&&a.enable(7),d.iridescence&&a.enable(8),d.alphaTest&&a.enable(9),d.vertexColors&&a.enable(10),d.vertexAlphas&&a.enable(11),d.vertexUv1s&&a.enable(12),d.vertexUv2s&&a.enable(13),d.vertexUv3s&&a.enable(14),d.vertexTangents&&a.enable(15),d.anisotropy&&a.enable(16),d.alphaHash&&a.enable(17),d.batching&&a.enable(18),d.dispersion&&a.enable(19),d.retroreflection&&a.enable(24),d.diffuseRoughness&&a.enable(25),d.batchingColor&&a.enable(20),d.gradientMap&&a.enable(21),d.packedNormalMap&&a.enable(22),d.vertexNormals&&a.enable(23),E.push(a.mask),a.disableAll(),d.fog&&a.enable(0),d.useFog&&a.enable(1),d.flatShading&&a.enable(2),d.logarithmicDepthBuffer&&a.enable(3),d.reversedDepthBuffer&&a.enable(4),d.skinning&&a.enable(5),d.morphTargets&&a.enable(6),d.morphNormals&&a.enable(7),d.morphColors&&a.enable(8),d.premultipliedAlpha&&a.enable(9),d.shadowMapEnabled&&a.enable(10),d.doubleSided&&a.enable(11),d.flipSided&&a.enable(12),d.useDepthPacking&&a.enable(13),d.dithering&&a.enable(14),d.transmission&&a.enable(15),d.sheen&&a.enable(16),d.opaque&&a.enable(17),d.pointsUvs&&a.enable(18),d.decodeVideoTexture&&a.enable(19),d.decodeVideoTextureEmissive&&a.enable(20),d.alphaToCoverage&&a.enable(21),d.numLightProbeGrids>0&&a.enable(22),d.hasPositionAttribute&&a.enable(23),E.push(a.mask)}function p(E){let d=l[E.type],J;if(d){let X=ai[d];J=Hl.clone(X.uniforms)}else J=E.uniforms;return J}function G(E,d){let J=g.get(d);return J!==void 0?++J.usedTimes:(J=new Wx(A,d,E,n),i.push(J),g.set(d,J)),J}function H(E){if(--E.usedTimes===0){let d=i.indexOf(E);i[d]=i[i.length-1],i.pop(),g.delete(E.cacheKey),E.destroy()}}function c(E){s.remove(E)}function h(){s.dispose()}return{getParameters:Q,getProgramCacheKey:m,getUniforms:p,acquireProgram:G,releaseProgram:H,releaseShaderCache:c,programs:i,dispose:h}}function Zx(){let A=new WeakMap;function e(a){return A.has(a)}function t(a){let s=A.get(a);return s===void 0&&(s={},A.set(a,s)),s}function B(a){A.delete(a)}function n(a,s,r){A.get(a)[s]=r}function o(){A=new WeakMap}return{has:e,get:t,remove:B,update:n,dispose:o}}function Jx(A,e){return A.groupOrder!==e.groupOrder?A.groupOrder-e.groupOrder:A.renderOrder!==e.renderOrder?A.renderOrder-e.renderOrder:A.material.id!==e.material.id?A.material.id-e.material.id:A.materialVariant!==e.materialVariant?A.materialVariant-e.materialVariant:A.z!==e.z?A.z-e.z:A.id-e.id}function rf(A,e){return A.groupOrder!==e.groupOrder?A.groupOrder-e.groupOrder:A.renderOrder!==e.renderOrder?A.renderOrder-e.renderOrder:A.z!==e.z?e.z-A.z:A.id-e.id}function of(){let A=[],e=0,t=[],B=[],n=[];function o(){e=0,t.length=0,B.length=0,n.length=0}function a(l){let w=0;return l.isInstancedMesh&&(w+=2),l.isSkinnedMesh&&(w+=1),w}function s(l,w,Q,m,u,I){let p=A[e];return p===void 0?(p={id:l.id,object:l,geometry:w,material:Q,materialVariant:a(l),groupOrder:m,renderOrder:l.renderOrder,z:u,group:I},A[e]=p):(p.id=l.id,p.object=l,p.geometry=w,p.material=Q,p.materialVariant=a(l),p.groupOrder=m,p.renderOrder=l.renderOrder,p.z=u,p.group=I),e++,p}function r(l,w,Q,m,u,I,p){p.reversedDepth===!0&&(u=-u);let G=s(l,w,Q,m,u,I);Q.transmission>0?B.push(G):Q.transparent===!0?n.push(G):t.push(G)}function i(l,w,Q,m,u,I){let p=s(l,w,Q,m,u,I);Q.transmission>0?B.unshift(p):Q.transparent===!0?n.unshift(p):t.unshift(p)}function g(l,w){t.length>1&&t.sort(l||Jx),B.length>1&&B.sort(w||rf),n.length>1&&n.sort(w||rf)}function C(){for(let l=e,w=A.length;l<w;l++){let Q=A[l];if(Q.id===null)break;Q.id=null,Q.object=null,Q.geometry=null,Q.material=null,Q.group=null}}return{opaque:t,transmissive:B,transparent:n,init:o,push:r,unshift:i,finish:C,sort:g}}function Kx(){let A=new WeakMap;function e(B,n){let o=A.get(B),a;return o===void 0?(a=new of,A.set(B,[a])):n>=o.length?(a=new of,o.push(a)):a=o[n],a}function t(){A=new WeakMap}return{get:e,dispose:t}}function $x(){let A={};return{get:function(e){if(A[e.id]!==void 0)return A[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qt};break;case"SpotLight":t={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":t={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return A[e.id]=t,t}}}function Qx(){let A={};return{get:function(e){if(A[e.id]!==void 0)return A[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return A[e.id]=t,t}}}var jx=0;function t_(A,e){return(e.castShadow?2:0)-(A.castShadow?2:0)+(e.map?1:0)-(A.map?1:0)}function e_(A){let e=new $x,t=Qx(),B={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let i=0;i<9;i++)B.probe.push(new N);let n=new N,o=new jt,a=new jt;function s(i){let g=0,C=0,l=0;for(let K=0;K<9;K++)B.probe[K].set(0,0,0);let w=0,Q=0,m=0,u=0,I=0,p=0,G=0,H=0,c=0,h=0,E=0,d=0,J=0,X=0;i.sort(t_);for(let K=0,W=i.length;K<W;K++){let M=i[K],S=M.color,U=M.intensity,x=M.distance,AA=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Yi?AA=M.shadow.map.texture:AA=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)g+=S.r*U,C+=S.g*U,l+=S.b*U;else if(M.isLightProbe){for(let k=0;k<9;k++)B.probe[k].addScaledVector(M.sh.coefficients[k],U);X++}else if(M.isSunLight){let k=e.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let v=M.shadow,$=t.get(M);$.shadowIntensity=v.intensity,$.shadowBias=v.bias,$.shadowNormalBias=v.normalBias,$.shadowRadius=v.radius,$.shadowMapSize.copy(v.mapSize).multiply(v.getFrameExtents()),B.sunShadow[Q]=$,B.sunShadowMap[Q]=AA;let aA=v.getViewportCount();for(let T=0;T<aA;T++)B.sunShadowMatrix[m+T]=v.getMatrix(T),B.sunShadowCascade[m+T]=v._cascadeData[T];m+=aA,Q++}B.sun[w]=k,w++}else if(M.isDirectionalLight){let k=e.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let v=M.shadow,$=t.get(M);$.shadowIntensity=v.intensity,$.shadowBias=v.bias,$.shadowNormalBias=v.normalBias,$.shadowRadius=v.radius,$.shadowMapSize=v.mapSize,B.directionalShadow[u]=$,B.directionalShadowMap[u]=AA,B.directionalShadowMatrix[u]=M.shadow.matrix,c++}B.directional[u]=k,u++}else if(M.isSpotLight){let k=e.get(M);k.position.setFromMatrixPosition(M.matrixWorld),k.color.copy(S).multiplyScalar(U),k.distance=x,k.coneCos=Math.cos(M.angle),k.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),k.decay=M.decay,B.spot[p]=k;let v=M.shadow;if(M.map&&(B.spotLightMap[d]=M.map,d++,v.updateMatrices(M),M.castShadow&&J++),B.spotLightMatrix[p]=v.matrix,M.castShadow){let $=t.get(M);$.shadowIntensity=v.intensity,$.shadowBias=v.bias,$.shadowNormalBias=v.normalBias,$.shadowRadius=v.radius,$.shadowMapSize=v.mapSize,B.spotShadow[p]=$,B.spotShadowMap[p]=AA,E++}p++}else if(M.isRectAreaLight){let k=e.get(M);k.color.copy(S).multiplyScalar(U),k.halfWidth.set(M.width*.5,0,0),k.halfHeight.set(0,M.height*.5,0),B.rectArea[G]=k,G++}else if(M.isPointLight){let k=e.get(M);if(k.color.copy(M.color).multiplyScalar(M.intensity),k.distance=M.distance,k.decay=M.decay,M.castShadow){let v=M.shadow,$=t.get(M);$.shadowIntensity=v.intensity,$.shadowBias=v.bias,$.shadowNormalBias=v.normalBias,$.shadowRadius=v.radius,$.shadowMapSize=v.mapSize,$.shadowCameraNear=v.camera.near,$.shadowCameraFar=v.camera.far,B.pointShadow[I]=$,B.pointShadowMap[I]=AA,B.pointShadowMatrix[I]=M.shadow.matrix,h++}B.point[I]=k,I++}else if(M.isHemisphereLight){let k=e.get(M);k.skyColor.copy(M.color).multiplyScalar(U),k.groundColor.copy(M.groundColor).multiplyScalar(U),B.hemi[H]=k,H++}}G>0&&(A.has("OES_texture_float_linear")===!0?(B.rectAreaLTC1=Lt.LTC_FLOAT_1,B.rectAreaLTC2=Lt.LTC_FLOAT_2):(B.rectAreaLTC1=Lt.LTC_HALF_1,B.rectAreaLTC2=Lt.LTC_HALF_2)),B.ambient[0]=g,B.ambient[1]=C,B.ambient[2]=l;let D=B.hash;(D.sunLength!==w||D.directionalLength!==u||D.pointLength!==I||D.spotLength!==p||D.rectAreaLength!==G||D.hemiLength!==H||D.numSunShadows!==Q||D.numDirectionalShadows!==c||D.numPointShadows!==h||D.numSpotShadows!==E||D.numSpotMaps!==d||D.numLightProbes!==X)&&(B.sun.length=w,B.directional.length=u,B.spot.length=p,B.rectArea.length=G,B.point.length=I,B.hemi.length=H,B.sunShadow.length=Q,B.sunShadowMap.length=Q,B.sunShadowMatrix.length=m,B.sunShadowCascade.length=m,B.directionalShadow.length=c,B.directionalShadowMap.length=c,B.directionalShadowMatrix.length=c,B.pointShadow.length=h,B.pointShadowMap.length=h,B.pointShadowMatrix.length=h,B.spotShadow.length=E,B.spotShadowMap.length=E,B.spotLightMatrix.length=E+d-J,B.spotLightMap.length=d,B.numSpotLightShadowsWithMaps=J,B.numLightProbes=X,D.sunLength=w,D.directionalLength=u,D.pointLength=I,D.spotLength=p,D.rectAreaLength=G,D.hemiLength=H,D.numSunShadows=Q,D.numDirectionalShadows=c,D.numPointShadows=h,D.numSpotShadows=E,D.numSpotMaps=d,D.numLightProbes=X,B.version=jx++)}function r(i,g){let C=0,l=0,w=0,Q=0,m=0,u=0,I=g.matrixWorldInverse;for(let p=0,G=i.length;p<G;p++){let H=i[p];if(H.isSunLight){let c=B.sun[C];c.direction.setFromMatrixPosition(H.matrixWorld),c.direction.transformDirection(I),C++}else if(H.isDirectionalLight){let c=B.directional[l];c.direction.setFromMatrixPosition(H.matrixWorld),n.setFromMatrixPosition(H.target.matrixWorld),c.direction.sub(n),c.direction.transformDirection(I),l++}else if(H.isSpotLight){let c=B.spot[Q];c.position.setFromMatrixPosition(H.matrixWorld),c.position.applyMatrix4(I),c.direction.setFromMatrixPosition(H.matrixWorld),n.setFromMatrixPosition(H.target.matrixWorld),c.direction.sub(n),c.direction.transformDirection(I),Q++}else if(H.isRectAreaLight){let c=B.rectArea[m];c.position.setFromMatrixPosition(H.matrixWorld),c.position.applyMatrix4(I),a.identity(),o.copy(H.matrixWorld),o.premultiply(I),a.extractRotation(o),c.halfWidth.set(H.width*.5,0,0),c.halfHeight.set(0,H.height*.5,0),c.halfWidth.applyMatrix4(a),c.halfHeight.applyMatrix4(a),m++}else if(H.isPointLight){let c=B.point[w];c.position.setFromMatrixPosition(H.matrixWorld),c.position.applyMatrix4(I),w++}else if(H.isHemisphereLight){let c=B.hemi[u];c.direction.setFromMatrixPosition(H.matrixWorld),c.direction.transformDirection(I),u++}}}return{setup:s,setupView:r,state:B}}function af(A){let e=new e_(A),t=[],B=[],n=[];function o(C){g.camera=C,t.length=0,B.length=0,n.length=0}function a(C){C.isLightProbeGrid?n.push(C):t.push(C)}function s(C){B.push(C)}function r(){e.setup(t),n.sort((C,l)=>C.priority-l.priority||C.id-l.id)}function i(C){e.setupView(t,C)}let g={lightsArray:t,shadowsArray:B,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:r,setupLightsView:i,pushLight:a,pushShadow:s}}function n_(A){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new af(A),e.set(n,[s])):o>=a.length?(s=new af(A),a.push(s)):s=a[o],s}function B(){e=new WeakMap}return{get:t,dispose:B}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],o_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],lf=new jt,vo=new N,Ih=new N;function a_(A,e,t){let B=new zi,n=new ht,o=new ht,a=new Ie,s=new Ba,r=new za,i={},g=t.maxTextureSize,C={[qi]:en,[en]:qi,[Un]:Un},l=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),w=l.clone();w.defines.HORIZONTAL_PASS=1;let Q=new xe;Q.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ce(Q,l),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let I=this.type;this.render=function(h,E,d){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||h.length===0)return;this.type===Ku&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let J=A.getRenderTarget(),X=A.getActiveCubeFace(),D=A.getActiveMipmapLevel(),K=A.state;K.setBlending(us),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let W=I!==this.type;W&&E.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(S=>S.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,S=h.length;M<S;M++){let U=h[M],x=U.shadow;if(x===void 0){Xt("WebGLShadowMap:",U,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;n.copy(x.mapSize);let AA=x.getFrameExtents();n.multiply(AA),o.copy(x.mapSize),(n.x>g||n.y>g)&&(n.x>g&&(o.x=Math.floor(g/AA.x),n.x=o.x*AA.x,x.mapSize.x=o.x),n.y>g&&(o.y=Math.floor(g/AA.y),n.y=o.y*AA.y,x.mapSize.y=o.y));let k=A.state.buffers.depth.getReversed();if(x.camera._reversedDepth=k,x.map===null||W===!0){if(x.map!==null&&(x.map.depthTexture!==null&&(x.map.depthTexture.dispose(),x.map.depthTexture=null),x.map.dispose()),this.type===tr){if(U.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new En(n.x,n.y,{format:Yi,type:qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),x.map.texture.name=U.name+".shadowMap",x.map.depthTexture=new Si(n.x,n.y,Fn),x.map.depthTexture.name=U.name+".shadowMapDepth",x.map.depthTexture.format=vi,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=$e,x.map.depthTexture.magFilter=$e}else U.isPointLight?(x.map=new So(n.x),x.map.depthTexture=new Zr(n.x,Xn)):(x.map=new En(n.x,n.y),x.map.depthTexture=new Si(n.x,n.y,Xn)),x.map.depthTexture.name=U.name+".shadowMap",x.map.depthTexture.format=vi,this.type===hs?(x.map.depthTexture.compareFunction=k?mh:ph,x.map.depthTexture.minFilter=pn,x.map.depthTexture.magFilter=pn):(x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=$e,x.map.depthTexture.magFilter=$e);x.camera.updateProjectionMatrix()}x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==n.x||x.map.height!==n.y)&&x.map.setSize(n.x,n.y);let v=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();U.isPointLight!==!0&&x.updateMatrices(U,d);let $=x.camera.layers.mask&4294967294?x.camera.layers:d.layers;for(let aA=0;aA<v;aA++){let T=x.getCamera(aA);if(U.isPointLight){let eA=x.camera,QA=x.matrix,mA=U.distance||eA.far;mA!==eA.far&&(eA.far=mA,eA.updateProjectionMatrix()),vo.setFromMatrixPosition(U.matrixWorld),eA.position.copy(vo),Ih.copy(eA.position),Ih.add(r_[aA]),eA.up.copy(o_[aA]),eA.lookAt(Ih),eA.updateMatrixWorld(),QA.makeTranslation(-vo.x,-vo.y,-vo.z),lf.multiplyMatrices(eA.projectionMatrix,eA.matrixWorldInverse),x._frustum.setFromProjectionMatrix(lf,eA.coordinateSystem,eA.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)A.setRenderTarget(x.map,aA),A.clear();else{aA===0&&(A.setRenderTarget(x.map),A.clear());let eA=x.getViewport(aA);a.set(o.x*eA.x,o.y*eA.y,o.x*eA.z,o.y*eA.w),K.viewport(a)}B=x.getFrustum(aA),H(E,d,T,U,$,this.type)}x.isPointLightShadow!==!0&&this.type===tr&&p(x,d),x.needsUpdate=!1}I=this.type,u.needsUpdate=!1,A.setRenderTarget(J,X,D)};function p(h,E){let d=e.update(m);l.defines.VSM_SAMPLES!==h.blurSamples&&(l.defines.VSM_SAMPLES=h.blurSamples,w.defines.VSM_SAMPLES=h.blurSamples,l.needsUpdate=!0,w.needsUpdate=!0),h.mapPass===null?h.mapPass=new En(n.x,n.y,{format:Yi,type:qn}):(h.mapPass.width!==h.map.width||h.mapPass.height!==h.map.height)&&h.mapPass.setSize(h.map.width,h.map.height),l.uniforms.shadow_pass.value=h.map.depthTexture,l.uniforms.resolution.value.set(h.map.width,h.map.height),l.uniforms.radius.value=h.radius,A.setRenderTarget(h.mapPass),A.clear(),A.renderBufferDirect(E,null,d,l,m,null),w.uniforms.shadow_pass.value=h.mapPass.texture,w.uniforms.resolution.value.set(h.map.width,h.map.height),w.uniforms.radius.value=h.radius,A.setRenderTarget(h.map),A.clear(),A.renderBufferDirect(E,null,d,w,m,null)}function G(h,E,d,J){let X=null,D=d.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(D!==void 0)X=D;else if(X=d.isPointLight===!0?r:s,A.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let K=X.uuid,W=E.uuid,M=i[K];M===void 0&&(M={},i[K]=M);let S=M[W];S===void 0&&(S=X.clone(),M[W]=S,E.addEventListener("dispose",c)),X=S}if(X.visible=E.visible,X.wireframe=E.wireframe,J===tr?X.side=E.shadowSide!==null?E.shadowSide:E.side:X.side=E.shadowSide!==null?E.shadowSide:C[E.side],X.alphaMap=E.alphaMap,X.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,X.map=E.map,X.clipShadows=E.clipShadows,X.clippingPlanes=E.clippingPlanes,X.clipIntersection=E.clipIntersection,X.displacementMap=E.displacementMap,X.displacementScale=E.displacementScale,X.displacementBias=E.displacementBias,X.wireframeLinewidth=E.wireframeLinewidth,X.linewidth=E.linewidth,d.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let K=A.properties.get(X);K.light=d}return X}function H(h,E,d,J,X,D){if(h.visible===!1)return;if(h.layers.test(X)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&D===tr)&&(!h.frustumCulled||h.intersectsFrustum(B))){h.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,h.matrixWorld);let W=e.update(h),M=h.material;if(Array.isArray(M)){let S=W.groups;for(let U=0,x=S.length;U<x;U++){let AA=S[U],k=M[AA.materialIndex];if(k&&k.visible){let v=G(h,k,J,D);h.onBeforeShadow(A,h,E,d,W,v,AA),A.renderBufferDirect(d,null,W,v,h,AA),h.onAfterShadow(A,h,E,d,W,v,AA)}}}else if(M.visible){let S=G(h,M,J,D);h.onBeforeShadow(A,h,E,d,W,S,null),A.renderBufferDirect(d,null,W,S,h,null),h.onAfterShadow(A,h,E,d,W,S,null)}}let K=h.children;for(let W=0,M=K.length;W<M;W++)H(K[W],E,d,J,X,D)}function c(h){h.target.removeEventListener("dispose",c);for(let E in i){let d=i[E],J=h.target.uuid;J in d&&(d[J].dispose(),delete d[J])}}}function l_(A,e){function t(){let f=!1,j=new Ie,rA=null,IA=new Ie(0,0,0,0);return{setMask:function(FA){rA!==FA&&!f&&(A.colorMask(FA,FA,FA,FA),rA=FA)},setLocked:function(FA){f=FA},setClear:function(FA,cA,SA,CA,yA){yA===!0&&(FA*=CA,cA*=CA,SA*=CA),j.set(FA,cA,SA,CA),IA.equals(j)===!1&&(A.clearColor(FA,cA,SA,CA),IA.copy(j))},reset:function(){f=!1,rA=null,IA.set(-1,0,0,0)}}}function B(){let f=!1,j=!1,rA=null,IA=null,FA=null;return{setReversed:function(cA){if(j!==cA){let SA=e.get("EXT_clip_control");cA?SA.clipControlEXT(SA.LOWER_LEFT_EXT,SA.ZERO_TO_ONE_EXT):SA.clipControlEXT(SA.LOWER_LEFT_EXT,SA.NEGATIVE_ONE_TO_ONE_EXT),j=cA;let CA=FA;FA=null,this.setClear(CA)}},getReversed:function(){return j},setTest:function(cA){cA?L(A.DEPTH_TEST):oA(A.DEPTH_TEST)},setMask:function(cA){rA!==cA&&!f&&(A.depthMask(cA),rA=cA)},setFunc:function(cA){if(j&&(cA=Cd[cA]),IA!==cA){switch(cA){case pa:A.depthFunc(A.NEVER);break;case ma:A.depthFunc(A.ALWAYS);break;case ga:A.depthFunc(A.LESS);break;case ks:A.depthFunc(A.LEQUAL);break;case xa:A.depthFunc(A.EQUAL);break;case _a:A.depthFunc(A.GEQUAL);break;case ya:A.depthFunc(A.GREATER);break;case va:A.depthFunc(A.NOTEQUAL);break;default:A.depthFunc(A.LEQUAL)}IA=cA}},setLocked:function(cA){f=cA},setClear:function(cA){FA!==cA&&(FA=cA,j&&(cA=1-cA),A.clearDepth(cA))},reset:function(){f=!1,rA=null,IA=null,FA=null,j=!1}}}function n(){let f=!1,j=null,rA=null,IA=null,FA=null,cA=null,SA=null,CA=null,yA=null;return{setTest:function(RA){f||(RA?L(A.STENCIL_TEST):oA(A.STENCIL_TEST))},setMask:function(RA){j!==RA&&!f&&(A.stencilMask(RA),j=RA)},setFunc:function(RA,vA,XA){(rA!==RA||IA!==vA||FA!==XA)&&(A.stencilFunc(RA,vA,XA),rA=RA,IA=vA,FA=XA)},setOp:function(RA,vA,XA){(cA!==RA||SA!==vA||CA!==XA)&&(A.stencilOp(RA,vA,XA),cA=RA,SA=vA,CA=XA)},setLocked:function(RA){f=RA},setClear:function(RA){yA!==RA&&(A.clearStencil(RA),yA=RA)},reset:function(){f=!1,j=null,rA=null,IA=null,FA=null,cA=null,SA=null,CA=null,yA=null}}}let o=new t,a=new B,s=new n,r={},i=new WeakMap,g={},C={},l={},w=new WeakMap,Q=[],m=null,u=!1,I=null,p=null,G=null,H=null,c=null,h=null,E=null,d=new qt(0,0,0),J=0,X=!1,D=null,K=null,W=null,M=null,S=null,U=A.getParameter(A.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,AA=0,k=A.getParameter(A.VERSION);k.indexOf("WebGL")!==-1?(AA=parseFloat(/^WebGL (\d)/.exec(k)[1]),x=AA>=1):k.indexOf("OpenGL ES")!==-1&&(AA=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),x=AA>=2);let v=null,$={},aA=A.getParameter(A.SCISSOR_BOX),T=A.getParameter(A.VIEWPORT),eA=new Ie().fromArray(aA),QA=new Ie().fromArray(T);function mA(f,j,rA,IA){let FA=new Uint8Array(4),cA=A.createTexture();A.bindTexture(f,cA),A.texParameteri(f,A.TEXTURE_MIN_FILTER,A.NEAREST),A.texParameteri(f,A.TEXTURE_MAG_FILTER,A.NEAREST);for(let SA=0;SA<rA;SA++)f===A.TEXTURE_3D||f===A.TEXTURE_2D_ARRAY?A.texImage3D(j,0,A.RGBA,1,1,IA,0,A.RGBA,A.UNSIGNED_BYTE,FA):A.texImage2D(j+SA,0,A.RGBA,1,1,0,A.RGBA,A.UNSIGNED_BYTE,FA);return cA}let EA={};EA[A.TEXTURE_2D]=mA(A.TEXTURE_2D,A.TEXTURE_2D,1),EA[A.TEXTURE_CUBE_MAP]=mA(A.TEXTURE_CUBE_MAP,A.TEXTURE_CUBE_MAP_POSITIVE_X,6),EA[A.TEXTURE_2D_ARRAY]=mA(A.TEXTURE_2D_ARRAY,A.TEXTURE_2D_ARRAY,1,1),EA[A.TEXTURE_3D]=mA(A.TEXTURE_3D,A.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),L(A.DEPTH_TEST),a.setFunc(ks),wA(!1),JA(Zc),L(A.CULL_FACE),nA(us);function L(f){g[f]!==!0&&(A.enable(f),g[f]=!0)}function oA(f){g[f]!==!1&&(A.disable(f),g[f]=!1)}function gA(f,j){return l[f]!==j?(A.bindFramebuffer(f,j),l[f]=j,f===A.DRAW_FRAMEBUFFER&&(l[A.FRAMEBUFFER]=j),f===A.FRAMEBUFFER&&(l[A.DRAW_FRAMEBUFFER]=j),!0):!1}function _(f,j){let rA=Q,IA=!1;if(f){rA=w.get(j),rA===void 0&&(rA=[],w.set(j,rA));let FA=f.textures;if(rA.length!==FA.length||rA[0]!==A.COLOR_ATTACHMENT0){for(let cA=0,SA=FA.length;cA<SA;cA++)rA[cA]=A.COLOR_ATTACHMENT0+cA;rA.length=FA.length,IA=!0}}else rA[0]!==A.BACK&&(rA[0]=A.BACK,IA=!0);IA&&A.drawBuffers(rA)}function pA(f){return m!==f?(A.useProgram(f),m=f,!0):!1}let P={[ds]:A.FUNC_ADD,[Qu]:A.FUNC_SUBTRACT,[ju]:A.FUNC_REVERSE_SUBTRACT};P[td]=A.MIN,P[ed]=A.MAX;let tA={[nd]:A.ZERO,[id]:A.ONE,[sd]:A.SRC_COLOR,[Qc]:A.SRC_ALPHA,[hd]:A.SRC_ALPHA_SATURATE,[ld]:A.DST_COLOR,[od]:A.DST_ALPHA,[rd]:A.ONE_MINUS_SRC_COLOR,[jc]:A.ONE_MINUS_SRC_ALPHA,[cd]:A.ONE_MINUS_DST_COLOR,[ad]:A.ONE_MINUS_DST_ALPHA,[ud]:A.CONSTANT_COLOR,[dd]:A.ONE_MINUS_CONSTANT_COLOR,[fd]:A.CONSTANT_ALPHA,[pd]:A.ONE_MINUS_CONSTANT_ALPHA};function nA(f,j,rA,IA,FA,cA,SA,CA,yA,RA){if(f===us){u===!0&&(oA(A.BLEND),u=!1);return}if(u===!1&&(L(A.BLEND),u=!0),f!==$u){if(f!==I||RA!==X){if((p!==ds||c!==ds)&&(A.blendEquation(A.FUNC_ADD),p=ds,c=ds),RA)switch(f){case er:A.blendFuncSeparate(A.ONE,A.ONE_MINUS_SRC_ALPHA,A.ONE,A.ONE_MINUS_SRC_ALPHA);break;case Jc:A.blendFunc(A.ONE,A.ONE);break;case Kc:A.blendFuncSeparate(A.ZERO,A.ONE_MINUS_SRC_COLOR,A.ZERO,A.ONE);break;case $c:A.blendFuncSeparate(A.DST_COLOR,A.ONE_MINUS_SRC_ALPHA,A.ZERO,A.ONE);break;default:Zt("WebGLState: Invalid blending: ",f);break}else switch(f){case er:A.blendFuncSeparate(A.SRC_ALPHA,A.ONE_MINUS_SRC_ALPHA,A.ONE,A.ONE_MINUS_SRC_ALPHA);break;case Jc:A.blendFuncSeparate(A.SRC_ALPHA,A.ONE,A.ONE,A.ONE);break;case Kc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",f);break}G=null,H=null,h=null,E=null,d.set(0,0,0),J=0,I=f,X=RA}return}FA=FA||j,cA=cA||rA,SA=SA||IA,(j!==p||FA!==c)&&(A.blendEquationSeparate(P[j],P[FA]),p=j,c=FA),(rA!==G||IA!==H||cA!==h||SA!==E)&&(A.blendFuncSeparate(tA[rA],tA[IA],tA[cA],tA[SA]),G=rA,H=IA,h=cA,E=SA),(CA.equals(d)===!1||yA!==J)&&(A.blendColor(CA.r,CA.g,CA.b,yA),d.copy(CA),J=yA),I=f,X=!1}function lA(f,j){f.side===Un?oA(A.CULL_FACE):L(A.CULL_FACE);let rA=f.side===en;j&&(rA=!rA),wA(rA),f.blending===er&&f.transparent===!1?nA(us):nA(f.blending,f.blendEquation,f.blendSrc,f.blendDst,f.blendEquationAlpha,f.blendSrcAlpha,f.blendDstAlpha,f.blendColor,f.blendAlpha,f.premultipliedAlpha),a.setFunc(f.depthFunc),a.setTest(f.depthTest),a.setMask(f.depthWrite),o.setMask(f.colorWrite);let IA=f.stencilWrite;s.setTest(IA),IA&&(s.setMask(f.stencilWriteMask),s.setFunc(f.stencilFunc,f.stencilRef,f.stencilFuncMask),s.setOp(f.stencilFail,f.stencilZFail,f.stencilZPass)),xA(f.polygonOffset,f.polygonOffsetFactor,f.polygonOffsetUnits),f.alphaToCoverage===!0?L(A.SAMPLE_ALPHA_TO_COVERAGE):oA(A.SAMPLE_ALPHA_TO_COVERAGE)}function wA(f){D!==f&&(f?A.frontFace(A.CW):A.frontFace(A.CCW),D=f)}function JA(f){f!==Zu?(L(A.CULL_FACE),f!==K&&(f===Zc?A.cullFace(A.BACK):f===Ju?A.cullFace(A.FRONT):A.cullFace(A.FRONT_AND_BACK))):oA(A.CULL_FACE),K=f}function ZA(f){f!==W&&(x&&A.lineWidth(f),W=f)}function xA(f,j,rA){f?(L(A.POLYGON_OFFSET_FILL),(M!==j||S!==rA)&&(M=j,S=rA,a.getReversed()&&(j=-j,rA=-rA),A.polygonOffset(j,rA))):oA(A.POLYGON_OFFSET_FILL)}function LA(f){f?L(A.SCISSOR_TEST):oA(A.SCISSOR_TEST)}function bA(f){f===void 0&&(f=A.TEXTURE0+U-1),v!==f&&(A.activeTexture(f),v=f)}function O(f,j,rA){rA===void 0&&(v===null?rA=A.TEXTURE0+U-1:rA=v);let IA=$[rA];IA===void 0&&(IA={type:void 0,texture:void 0},$[rA]=IA),(IA.type!==f||IA.texture!==j)&&(v!==rA&&(A.activeTexture(rA),v=rA),A.bindTexture(f,j||EA[f]),IA.type=f,IA.texture=j)}function se(){let f=$[v];f!==void 0&&f.type!==void 0&&(A.bindTexture(f.type,null),f.type=void 0,f.texture=void 0)}function UA(){try{A.compressedTexImage2D(...arguments)}catch(f){Zt("WebGLState:",f)}}function Be(){try{A.compressedTexImage3D(...arguments)}catch(f){Zt("WebGLState:",f)}}function HA(){try{A.texSubImage2D(...arguments)}catch(f){Zt("WebGLState:",f)}}function TA(){try{A.texSubImage3D(...arguments)}catch(f){Zt("WebGLState:",f)}}function NA(){try{A.compressedTexSubImage2D(...arguments)}catch(f){Zt("WebGLState:",f)}}function OA(){try{A.compressedTexSubImage3D(...arguments)}catch(f){Zt("WebGLState:",f)}}function ae(){try{A.texStorage2D(...arguments)}catch(f){Zt("WebGLState:",f)}}function Z(){try{A.texStorage3D(...arguments)}catch(f){Zt("WebGLState:",f)}}function F(){try{A.texImage2D(...arguments)}catch(f){Zt("WebGLState:",f)}}function q(){try{A.texImage3D(...arguments)}catch(f){Zt("WebGLState:",f)}}function iA(f){return C[f]!==void 0?C[f]:A.getParameter(f)}function BA(f,j){C[f]!==j&&(A.pixelStorei(f,j),C[f]=j)}function dA(f){eA.equals(f)===!1&&(A.scissor(f.x,f.y,f.z,f.w),eA.copy(f))}function GA(f){QA.equals(f)===!1&&(A.viewport(f.x,f.y,f.z,f.w),QA.copy(f))}function y(f,j){let rA=i.get(j);rA===void 0&&(rA=new WeakMap,i.set(j,rA));let IA=rA.get(f);IA===void 0&&(IA=A.getUniformBlockIndex(j,f.name),A.uniformBlockBinding(j,IA,IA),rA.set(f,IA))}function sA(f,j,rA){let IA=i.get(j).get(f);r[IA]!==rA&&(A.bindBufferBase(A.UNIFORM_BUFFER,IA,rA),r[IA]=rA)}function DA(){A.disable(A.BLEND),A.disable(A.CULL_FACE),A.disable(A.DEPTH_TEST),A.disable(A.POLYGON_OFFSET_FILL),A.disable(A.SCISSOR_TEST),A.disable(A.STENCIL_TEST),A.disable(A.SAMPLE_ALPHA_TO_COVERAGE),A.blendEquation(A.FUNC_ADD),A.blendFunc(A.ONE,A.ZERO),A.blendFuncSeparate(A.ONE,A.ZERO,A.ONE,A.ZERO),A.blendColor(0,0,0,0),A.colorMask(!0,!0,!0,!0),A.clearColor(0,0,0,0),A.depthMask(!0),A.depthFunc(A.LESS),a.setReversed(!1),A.clearDepth(1),A.stencilMask(4294967295),A.stencilFunc(A.ALWAYS,0,4294967295),A.stencilOp(A.KEEP,A.KEEP,A.KEEP),A.clearStencil(0),A.cullFace(A.BACK),A.frontFace(A.CCW),A.polygonOffset(0,0),A.activeTexture(A.TEXTURE0),A.bindFramebuffer(A.FRAMEBUFFER,null),A.bindFramebuffer(A.DRAW_FRAMEBUFFER,null),A.bindFramebuffer(A.READ_FRAMEBUFFER,null),A.useProgram(null),A.lineWidth(1),A.scissor(0,0,A.canvas.width,A.canvas.height),A.viewport(0,0,A.canvas.width,A.canvas.height),A.pixelStorei(A.PACK_ALIGNMENT,4),A.pixelStorei(A.UNPACK_ALIGNMENT,4),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,!1),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL,A.BROWSER_DEFAULT_WEBGL),A.pixelStorei(A.PACK_ROW_LENGTH,0),A.pixelStorei(A.PACK_SKIP_PIXELS,0),A.pixelStorei(A.PACK_SKIP_ROWS,0),A.pixelStorei(A.UNPACK_ROW_LENGTH,0),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,0),A.pixelStorei(A.UNPACK_SKIP_PIXELS,0),A.pixelStorei(A.UNPACK_SKIP_ROWS,0),A.pixelStorei(A.UNPACK_SKIP_IMAGES,0),g={},C={},v=null,$={},l={},r={},w=new WeakMap,Q=[],m=null,u=!1,I=null,p=null,G=null,H=null,c=null,h=null,E=null,d=new qt(0,0,0),J=0,X=!1,D=null,K=null,W=null,M=null,S=null,eA.set(0,0,A.canvas.width,A.canvas.height),QA.set(0,0,A.canvas.width,A.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:L,disable:oA,bindFramebuffer:gA,drawBuffers:_,useProgram:pA,setBlending:nA,setMaterial:lA,setFlipSided:wA,setCullFace:JA,setLineWidth:ZA,setPolygonOffset:xA,setScissorTest:LA,activeTexture:bA,bindTexture:O,unbindTexture:se,compressedTexImage2D:UA,compressedTexImage3D:Be,texImage2D:F,texImage3D:q,pixelStorei:BA,getParameter:iA,updateUBOMapping:y,uniformBlockBinding:sA,texStorage2D:ae,texStorage3D:Z,texSubImage2D:HA,texSubImage3D:TA,compressedTexSubImage2D:NA,compressedTexSubImage3D:OA,scissor:dA,viewport:GA,reset:DA}}function c_(A,e,t,B,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,r=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),i=new ht,g=new WeakMap,C=new Set,l,w=new WeakMap,Q=new Set,m=new FinalizationRegistry(Z=>Q.delete(Z)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(Z,F){return u?new OffscreenCanvas(Z,F):Nr("canvas")}function p(Z,F,q){let iA=1,BA=ae(Z);if((BA.width>q||BA.height>q)&&(iA=q/Math.max(BA.width,BA.height)),iA<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let dA=Math.floor(iA*BA.width),GA=Math.floor(iA*BA.height);l===void 0&&(l=I(dA,GA));let y=F?I(dA,GA):l;return y.width=dA,y.height=GA,y.getContext("2d").drawImage(Z,0,0,dA,GA),Xt("WebGLRenderer: Texture has been resized from ("+BA.width+"x"+BA.height+") to ("+dA+"x"+GA+")."),y}else return"data"in Z&&Xt("WebGLRenderer: Image in DataTexture is too big ("+BA.width+"x"+BA.height+")."),Z;return Z}function G(Z){return Z.generateMipmaps}function H(Z){A.generateMipmap(Z)}function c(Z){return Z.isWebGLCubeRenderTarget?A.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?A.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?A.TEXTURE_2D_ARRAY:A.TEXTURE_2D}function h(Z,F,q,iA,BA,dA=!1){if(Z!==null){if(A[Z]!==void 0)return A[Z];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let GA;iA&&(GA=e.get("EXT_texture_norm16"),GA||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let y=F;if(F===A.RED&&(q===A.FLOAT&&(y=A.R32F),q===A.HALF_FLOAT&&(y=A.R16F),q===A.UNSIGNED_BYTE&&(y=A.R8),q===A.UNSIGNED_SHORT&&GA&&(y=GA.R16_EXT),q===A.SHORT&&GA&&(y=GA.R16_SNORM_EXT)),F===A.RED_INTEGER&&(q===A.UNSIGNED_BYTE&&(y=A.R8UI),q===A.UNSIGNED_SHORT&&(y=A.R16UI),q===A.UNSIGNED_INT&&(y=A.R32UI),q===A.BYTE&&(y=A.R8I),q===A.SHORT&&(y=A.R16I),q===A.INT&&(y=A.R32I)),F===A.RG&&(q===A.FLOAT&&(y=A.RG32F),q===A.HALF_FLOAT&&(y=A.RG16F),q===A.UNSIGNED_BYTE&&(y=A.RG8),q===A.UNSIGNED_SHORT&&GA&&(y=GA.RG16_EXT),q===A.SHORT&&GA&&(y=GA.RG16_SNORM_EXT)),F===A.RG_INTEGER&&(q===A.UNSIGNED_BYTE&&(y=A.RG8UI),q===A.UNSIGNED_SHORT&&(y=A.RG16UI),q===A.UNSIGNED_INT&&(y=A.RG32UI),q===A.BYTE&&(y=A.RG8I),q===A.SHORT&&(y=A.RG16I),q===A.INT&&(y=A.RG32I)),F===A.RGB_INTEGER&&(q===A.UNSIGNED_BYTE&&(y=A.RGB8UI),q===A.UNSIGNED_SHORT&&(y=A.RGB16UI),q===A.UNSIGNED_INT&&(y=A.RGB32UI),q===A.BYTE&&(y=A.RGB8I),q===A.SHORT&&(y=A.RGB16I),q===A.INT&&(y=A.RGB32I)),F===A.RGBA_INTEGER&&(q===A.UNSIGNED_BYTE&&(y=A.RGBA8UI),q===A.UNSIGNED_SHORT&&(y=A.RGBA16UI),q===A.UNSIGNED_INT&&(y=A.RGBA32UI),q===A.BYTE&&(y=A.RGBA8I),q===A.SHORT&&(y=A.RGBA16I),q===A.INT&&(y=A.RGBA32I)),F===A.RGB&&(q===A.UNSIGNED_SHORT&&GA&&(y=GA.RGB16_EXT),q===A.SHORT&&GA&&(y=GA.RGB16_SNORM_EXT),q===A.UNSIGNED_INT_5_9_9_9_REV&&(y=A.RGB9_E5),q===A.UNSIGNED_INT_10F_11F_11F_REV&&(y=A.R11F_G11F_B10F)),F===A.RGBA){let sA=dA?Dr:de.getTransfer(BA);q===A.FLOAT&&(y=A.RGBA32F),q===A.HALF_FLOAT&&(y=A.RGBA16F),q===A.UNSIGNED_BYTE&&(y=sA===ve?A.SRGB8_ALPHA8:A.RGBA8),q===A.UNSIGNED_SHORT&&GA&&(y=GA.RGBA16_EXT),q===A.SHORT&&GA&&(y=GA.RGBA16_SNORM_EXT),q===A.UNSIGNED_SHORT_4_4_4_4&&(y=A.RGBA4),q===A.UNSIGNED_SHORT_5_5_5_1&&(y=A.RGB5_A1)}return(y===A.R16F||y===A.R32F||y===A.RG16F||y===A.RG32F||y===A.RGBA16F||y===A.RGBA32F)&&e.get("EXT_color_buffer_float"),y}function E(Z,F){let q;return Z?F===null||F===Xn||F===ps?q=A.DEPTH24_STENCIL8:F===Fn?q=A.DEPTH32F_STENCIL8:F===ir&&(q=A.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===Xn||F===ps?q=A.DEPTH_COMPONENT24:F===Fn?q=A.DEPTH_COMPONENT32F:F===ir&&(q=A.DEPTH_COMPONENT16),q}function d(Z,F){return G(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==$e&&Z.minFilter!==pn?Math.log2(Math.max(F.width,F.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?F.mipmaps.length:1}function J(Z){let F=new WeakRef(Z);B.get(Z).__ref=F,Q.add(F),m.register(Z,F,F)}function X(Z){let F=B.get(Z).__ref;F!==void 0&&(Q.delete(F),m.unregister(F))}function D(Z){W(Z.target)}function K(Z){M(Z.target)}function W(Z){Z.removeEventListener("dispose",D),X(Z),U(Z),Z.isVideoTexture&&g.delete(Z),Z.isHTMLTexture&&C.delete(Z)}function M(Z){Z.removeEventListener("dispose",K),X(Z),AA(Z)}function S(){for(let Z of Q){let F=Z.deref();F!==void 0&&(F.isRenderTarget===!0?M(F):W(F))}Q.clear(),C.clear()}function U(Z){let F=B.get(Z);if(F.__webglInit===void 0)return;let q=Z.source,iA=w.get(q);if(iA){let BA=iA[F.__cacheKey];BA.usedTimes--,BA.usedTimes===0&&x(Z),Object.keys(iA).length===0&&w.delete(q)}B.remove(Z)}function x(Z){let F=B.get(Z);A.deleteTexture(F.__webglTexture);let q=Z.source,iA=w.get(q);delete iA[F.__cacheKey],a.memory.textures--}function AA(Z){let F=B.get(Z);F.__depthDisposeCallback&&F.__depthDisposeCallback();let q=Z.depthTexture;if(q&&q.renderTarget===Z&&W(q),Z.isWebGLCubeRenderTarget)for(let BA=0;BA<6;BA++){if(Array.isArray(F.__webglFramebuffer[BA]))for(let dA=0;dA<F.__webglFramebuffer[BA].length;dA++)A.deleteFramebuffer(F.__webglFramebuffer[BA][dA]);else A.deleteFramebuffer(F.__webglFramebuffer[BA]);F.__webglDepthbuffer&&A.deleteRenderbuffer(F.__webglDepthbuffer[BA])}else{if(Array.isArray(F.__webglFramebuffer))for(let BA=0;BA<F.__webglFramebuffer.length;BA++)A.deleteFramebuffer(F.__webglFramebuffer[BA]);else A.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&A.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&A.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let BA=0;BA<F.__webglColorRenderbuffer.length;BA++)F.__webglColorRenderbuffer[BA]&&A.deleteRenderbuffer(F.__webglColorRenderbuffer[BA]);F.__webglDepthRenderbuffer&&A.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let iA=Z.textures;for(let BA=0,dA=iA.length;BA<dA;BA++){let GA=B.get(iA[BA]);GA.__webglTexture&&(A.deleteTexture(GA.__webglTexture),a.memory.textures--),B.remove(iA[BA])}B.remove(Z)}let k=0;function v(){k=0}function $(){return k}function aA(Z){k=Z}function T(){let Z=k;return Z>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,Z}function eA(Z){let F=[];return F.push(Z.wrapS),F.push(Z.wrapT),F.push(Z.wrapR||0),F.push(Z.magFilter),F.push(Z.minFilter),F.push(Z.anisotropy),F.push(Z.internalFormat),F.push(Z.format),F.push(Z.type),F.push(Z.generateMipmaps),F.push(Z.mipmapsAutoUpdate),F.push(Z.premultiplyAlpha),F.push(Z.flipY),F.push(Z.unpackAlignment),F.push(Z.colorSpace),F.join()}function QA(Z,F){let q=B.get(Z);if(Z.isVideoTexture&&NA(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&q.__version!==Z.version){let iA=Z.image;if(iA===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(iA.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{lA(q,Z,F);return}}else Z.isExternalTexture&&(q.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(A.TEXTURE_2D,q.__webglTexture,A.TEXTURE0+F)}function mA(Z,F){let q=B.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&q.__version!==Z.version){lA(q,Z,F);return}else Z.isExternalTexture&&(q.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(A.TEXTURE_2D_ARRAY,q.__webglTexture,A.TEXTURE0+F)}function EA(Z,F){let q=B.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&q.__version!==Z.version){lA(q,Z,F);return}t.bindTexture(A.TEXTURE_3D,q.__webglTexture,A.TEXTURE0+F)}function L(Z,F){let q=B.get(Z);if(Z.version>0&&q.__version!==Z.version){wA(q,Z,F);return}t.bindTexture(A.TEXTURE_CUBE_MAP,q.__webglTexture,A.TEXTURE0+F)}let oA={[Hs]:A.REPEAT,[bn]:A.CLAMP_TO_EDGE,[Ma]:A.MIRRORED_REPEAT},gA={[$e]:A.NEAREST,[xd]:A.NEAREST_MIPMAP_NEAREST,[fo]:A.NEAREST_MIPMAP_LINEAR,[pn]:A.LINEAR,[el]:A.LINEAR_MIPMAP_NEAREST,[Ti]:A.LINEAR_MIPMAP_LINEAR},_={[Md]:A.NEVER,[gh]:A.ALWAYS,[Sd]:A.LESS,[ph]:A.LEQUAL,[bd]:A.EQUAL,[mh]:A.GEQUAL,[Ed]:A.GREATER,[Td]:A.NOTEQUAL};function pA(Z,F){if(F.type===Fn&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===pn||F.magFilter===el||F.magFilter===fo||F.magFilter===Ti||F.minFilter===pn||F.minFilter===el||F.minFilter===fo||F.minFilter===Ti)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),A.texParameteri(Z,A.TEXTURE_WRAP_S,oA[F.wrapS]),A.texParameteri(Z,A.TEXTURE_WRAP_T,oA[F.wrapT]),(Z===A.TEXTURE_3D||Z===A.TEXTURE_2D_ARRAY)&&A.texParameteri(Z,A.TEXTURE_WRAP_R,oA[F.wrapR]),A.texParameteri(Z,A.TEXTURE_MAG_FILTER,gA[F.magFilter]),A.texParameteri(Z,A.TEXTURE_MIN_FILTER,gA[F.minFilter]),F.compareFunction&&(A.texParameteri(Z,A.TEXTURE_COMPARE_MODE,A.COMPARE_REF_TO_TEXTURE),A.texParameteri(Z,A.TEXTURE_COMPARE_FUNC,_[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===$e||F.minFilter!==fo&&F.minFilter!==Ti||F.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||B.get(F).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");A.texParameterf(Z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,n.getMaxAnisotropy())),B.get(F).__currentAnisotropy=F.anisotropy}}}function P(Z,F){let q=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,F.addEventListener("dispose",D),J(F));let iA=F.source,BA=w.get(iA);BA===void 0&&(BA={},w.set(iA,BA));let dA=eA(F);if(dA!==Z.__cacheKey){BA[dA]===void 0&&(BA[dA]={texture:A.createTexture(),usedTimes:0},a.memory.textures++,q=!0),BA[dA].usedTimes++;let GA=BA[Z.__cacheKey];GA!==void 0&&(BA[Z.__cacheKey].usedTimes--,GA.usedTimes===0&&x(F)),Z.__cacheKey=dA,Z.__webglTexture=BA[dA].texture}return q}function tA(Z,F,q){return Math.floor(Math.floor(Z/q)/F)}function nA(Z,F,q,iA){let BA=Z.updateRanges;if(BA.length===0)t.texSubImage2D(A.TEXTURE_2D,0,0,0,F.width,F.height,q,iA,F.data);else{BA.sort((DA,f)=>DA.start-f.start);let dA=0;for(let DA=1;DA<BA.length;DA++){let f=BA[dA],j=BA[DA],rA=f.start+f.count,IA=tA(j.start,F.width,4),FA=tA(f.start,F.width,4);j.start<=rA+1&&IA===FA&&tA(j.start+j.count-1,F.width,4)===IA?f.count=Math.max(f.count,j.start+j.count-f.start):(++dA,BA[dA]=j)}BA.length=dA+1;let GA=t.getParameter(A.UNPACK_ROW_LENGTH),y=t.getParameter(A.UNPACK_SKIP_PIXELS),sA=t.getParameter(A.UNPACK_SKIP_ROWS);t.pixelStorei(A.UNPACK_ROW_LENGTH,F.width);for(let DA=0,f=BA.length;DA<f;DA++){let j=BA[DA],rA=Math.floor(j.start/4),IA=Math.ceil(j.count/4),FA=rA%F.width,cA=Math.floor(rA/F.width),SA=IA;t.pixelStorei(A.UNPACK_SKIP_PIXELS,FA),t.pixelStorei(A.UNPACK_SKIP_ROWS,cA),t.texSubImage2D(A.TEXTURE_2D,0,FA,cA,SA,1,q,iA,F.data)}Z.clearUpdateRanges(),t.pixelStorei(A.UNPACK_ROW_LENGTH,GA),t.pixelStorei(A.UNPACK_SKIP_PIXELS,y),t.pixelStorei(A.UNPACK_SKIP_ROWS,sA)}}function lA(Z,F,q){let iA=A.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(iA=A.TEXTURE_2D_ARRAY),F.isData3DTexture&&(iA=A.TEXTURE_3D);let BA=P(Z,F),dA=F.source;t.bindTexture(iA,Z.__webglTexture,A.TEXTURE0+q);let GA=B.get(dA);if(dA.version!==GA.__version||BA===!0){if(t.activeTexture(A.TEXTURE0+q),!(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)){let CA=de.getPrimaries(de.workingColorSpace),yA=F.colorSpace===Zn?null:de.getPrimaries(F.colorSpace),RA=F.colorSpace===Zn||CA===yA?A.NONE:A.BROWSER_DEFAULT_WEBGL;t.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL,RA)}t.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let y=p(F.image,!1,n.maxTextureSize);y=OA(F,y);let sA=o.convert(F.format,F.colorSpace),DA=o.convert(F.type),f=h(F.internalFormat,sA,DA,F.normalized,F.colorSpace,F.isVideoTexture);pA(iA,F);let j,rA=F.mipmaps,IA=F.isVideoTexture!==!0,FA=GA.__version===void 0||BA===!0,cA=dA.dataReady,SA=d(F,y);if(F.isDepthTexture)f=E(F.format===wi,F.type),FA&&(IA?t.texStorage2D(A.TEXTURE_2D,1,f,y.width,y.height):t.texImage2D(A.TEXTURE_2D,0,f,y.width,y.height,0,sA,DA,null));else if(F.isDataTexture)if(rA.length>0){IA&&FA&&t.texStorage2D(A.TEXTURE_2D,SA,f,rA[0].width,rA[0].height);for(let CA=0,yA=rA.length;CA<yA;CA++)j=rA[CA],IA?cA&&t.texSubImage2D(A.TEXTURE_2D,CA,0,0,j.width,j.height,sA,DA,j.data):t.texImage2D(A.TEXTURE_2D,CA,f,j.width,j.height,0,sA,DA,j.data);F.generateMipmaps=!1}else IA?(FA&&t.texStorage2D(A.TEXTURE_2D,SA,f,y.width,y.height),cA&&nA(F,y,sA,DA)):t.texImage2D(A.TEXTURE_2D,0,f,y.width,y.height,0,sA,DA,y.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){IA&&FA&&t.texStorage3D(A.TEXTURE_2D_ARRAY,SA,f,rA[0].width,rA[0].height,y.depth);for(let CA=0,yA=rA.length;CA<yA;CA++)if(j=rA[CA],F.format!==Yn)if(sA!==null)if(IA){if(cA)if(F.layerUpdates.size>0){let RA=bh(j.width,j.height,F.format,F.type);for(let vA of F.layerUpdates){let XA=j.data.subarray(vA*RA/j.data.BYTES_PER_ELEMENT,(vA+1)*RA/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY,CA,0,0,vA,j.width,j.height,1,sA,XA)}}else t.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY,CA,0,0,0,j.width,j.height,y.depth,sA,j.data)}else t.compressedTexImage3D(A.TEXTURE_2D_ARRAY,CA,f,j.width,j.height,y.depth,0,j.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else IA?cA&&t.texSubImage3D(A.TEXTURE_2D_ARRAY,CA,0,0,0,j.width,j.height,y.depth,sA,DA,j.data):t.texImage3D(A.TEXTURE_2D_ARRAY,CA,f,j.width,j.height,y.depth,0,sA,DA,j.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{IA&&FA&&t.texStorage2D(A.TEXTURE_2D,SA,f,rA[0].width,rA[0].height);for(let CA=0,yA=rA.length;CA<yA;CA++)j=rA[CA],F.format!==Yn?sA!==null?IA?cA&&t.compressedTexSubImage2D(A.TEXTURE_2D,CA,0,0,j.width,j.height,sA,j.data):t.compressedTexImage2D(A.TEXTURE_2D,CA,f,j.width,j.height,0,j.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):IA?cA&&t.texSubImage2D(A.TEXTURE_2D,CA,0,0,j.width,j.height,sA,DA,j.data):t.texImage2D(A.TEXTURE_2D,CA,f,j.width,j.height,0,sA,DA,j.data)}else if(F.isDataArrayTexture)if(IA){if(FA&&t.texStorage3D(A.TEXTURE_2D_ARRAY,SA,f,y.width,y.height,y.depth),cA)if(F.layerUpdates.size>0){let CA=bh(y.width,y.height,F.format,F.type);for(let yA of F.layerUpdates){let RA=y.data.subarray(yA*CA/y.data.BYTES_PER_ELEMENT,(yA+1)*CA/y.data.BYTES_PER_ELEMENT);t.texSubImage3D(A.TEXTURE_2D_ARRAY,0,0,0,yA,y.width,y.height,1,sA,DA,RA)}F.clearLayerUpdates()}else t.texSubImage3D(A.TEXTURE_2D_ARRAY,0,0,0,0,y.width,y.height,y.depth,sA,DA,y.data)}else t.texImage3D(A.TEXTURE_2D_ARRAY,0,f,y.width,y.height,y.depth,0,sA,DA,y.data);else if(F.isData3DTexture)IA?(FA&&t.texStorage3D(A.TEXTURE_3D,SA,f,y.width,y.height,y.depth),cA&&t.texSubImage3D(A.TEXTURE_3D,0,0,0,0,y.width,y.height,y.depth,sA,DA,y.data)):t.texImage3D(A.TEXTURE_3D,0,f,y.width,y.height,y.depth,0,sA,DA,y.data);else if(F.isFramebufferTexture){if(FA)if(IA)t.texStorage2D(A.TEXTURE_2D,SA,f,y.width,y.height);else{let CA=y.width,yA=y.height;for(let RA=0;RA<SA;RA++)t.texImage2D(A.TEXTURE_2D,RA,f,CA,yA,0,sA,DA,null),CA>>=1,yA>>=1}}else if(F.isHTMLTexture){if("texElementImage2D"in A){let CA=A.canvas;if(CA.hasAttribute("layoutsubtree")||CA.setAttribute("layoutsubtree","true"),y.parentNode!==CA){CA.appendChild(y),C.add(F),CA.onpaint=yA=>{let RA=yA.changedElements;for(let vA of C)RA.includes(vA.image)&&(vA.needsUpdate=!0)},CA.requestPaint();return}if(A.texElementImage2D.length===3)A.texElementImage2D(A.TEXTURE_2D,A.RGBA8,y);else{let yA=A.RGBA,RA=A.RGBA,vA=A.UNSIGNED_BYTE;A.texElementImage2D(A.TEXTURE_2D,0,yA,RA,vA,y)}A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MIN_FILTER,A.LINEAR),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE)}}else if(rA.length>0){if(IA&&FA){let CA=ae(rA[0]);t.texStorage2D(A.TEXTURE_2D,SA,f,CA.width,CA.height)}for(let CA=0,yA=rA.length;CA<yA;CA++)j=rA[CA],IA?cA&&t.texSubImage2D(A.TEXTURE_2D,CA,0,0,sA,DA,j):t.texImage2D(A.TEXTURE_2D,CA,f,sA,DA,j);F.generateMipmaps=!1}else if(IA){if(FA){let CA=ae(y);t.texStorage2D(A.TEXTURE_2D,SA,f,CA.width,CA.height)}cA&&t.texSubImage2D(A.TEXTURE_2D,0,0,0,sA,DA,y)}else t.texImage2D(A.TEXTURE_2D,0,f,sA,DA,y);G(F)&&F.mipmapsAutoUpdate===!0&&H(iA),GA.__version=dA.version,F.onUpdate&&F.onUpdate(F)}Z.__version=F.version}function wA(Z,F,q){if(F.image.length!==6)return;let iA=P(Z,F),BA=F.source;t.bindTexture(A.TEXTURE_CUBE_MAP,Z.__webglTexture,A.TEXTURE0+q);let dA=B.get(BA);if(BA.version!==dA.__version||iA===!0){t.activeTexture(A.TEXTURE0+q);let GA=de.getPrimaries(de.workingColorSpace),y=F.colorSpace===Zn?null:de.getPrimaries(F.colorSpace),sA=F.colorSpace===Zn||GA===y?A.NONE:A.BROWSER_DEFAULT_WEBGL;t.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL,sA);let DA=F.isCompressedTexture||F.image[0].isCompressedTexture,f=F.image[0]&&F.image[0].isDataTexture,j=[];for(let XA=0;XA<6;XA++)!DA&&!f?j[XA]=p(F.image[XA],!0,n.maxCubemapSize):j[XA]=f?F.image[XA].image:F.image[XA],j[XA]=OA(F,j[XA]);let rA=j[0],IA=o.convert(F.format,F.colorSpace),FA=o.convert(F.type),cA=h(F.internalFormat,IA,FA,F.normalized,F.colorSpace),SA=F.isVideoTexture!==!0,CA=dA.__version===void 0||iA===!0,yA=BA.dataReady,RA=d(F,rA);pA(A.TEXTURE_CUBE_MAP,F);let vA;if(F.isDepthTexture){if(cA=E(F.format===wi,F.type),CA)if(SA)t.texStorage2D(A.TEXTURE_CUBE_MAP,1,cA,rA.width,rA.height);else for(let XA=0;XA<6;XA++)t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,0,cA,rA.width,rA.height,0,IA,FA,null)}else if(DA){SA&&CA&&t.texStorage2D(A.TEXTURE_CUBE_MAP,RA,cA,rA.width,rA.height);for(let XA=0;XA<6;XA++){vA=j[XA].mipmaps;for(let $A=0;$A<vA.length;$A++){let Ae=vA[$A];F.format!==Yn?IA!==null?SA?yA&&t.compressedTexSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A,0,0,Ae.width,Ae.height,IA,Ae.data):t.compressedTexImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A,cA,Ae.width,Ae.height,0,Ae.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):SA?yA&&t.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A,0,0,Ae.width,Ae.height,IA,FA,Ae.data):t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A,cA,Ae.width,Ae.height,0,IA,FA,Ae.data)}}}else{if(vA=F.mipmaps,SA&&CA){vA.length>0&&RA++;let XA=ae(j[0]);t.texStorage2D(A.TEXTURE_CUBE_MAP,RA,cA,XA.width,XA.height)}for(let XA=0;XA<6;XA++)if(f){SA?yA&&t.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,0,0,0,j[XA].width,j[XA].height,IA,FA,j[XA].data):t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,0,cA,j[XA].width,j[XA].height,0,IA,FA,j[XA].data);for(let $A=0;$A<vA.length;$A++){let Ae=vA[$A].image[XA].image;SA?yA&&t.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A+1,0,0,Ae.width,Ae.height,IA,FA,Ae.data):t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A+1,cA,Ae.width,Ae.height,0,IA,FA,Ae.data)}}else{SA?yA&&t.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,0,0,0,IA,FA,j[XA]):t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,0,cA,IA,FA,j[XA]);for(let $A=0;$A<vA.length;$A++){let Ae=vA[$A];SA?yA&&t.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A+1,0,0,IA,FA,Ae.image[XA]):t.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+XA,$A+1,cA,IA,FA,Ae.image[XA])}}}G(F)&&F.mipmapsAutoUpdate===!0&&H(A.TEXTURE_CUBE_MAP),dA.__version=BA.version,F.onUpdate&&F.onUpdate(F)}Z.__version=F.version}function JA(Z,F,q,iA,BA,dA){let GA=o.convert(q.format,q.colorSpace),y=o.convert(q.type),sA=h(q.internalFormat,GA,y,q.normalized,q.colorSpace),DA=B.get(F),f=B.get(q);if(f.__renderTarget=F,!DA.__hasExternalTextures){let j=Math.max(1,F.width>>dA),rA=Math.max(1,F.height>>dA);BA===A.TEXTURE_3D||BA===A.TEXTURE_2D_ARRAY?t.texImage3D(BA,dA,sA,j,rA,F.depth,0,GA,y,null):t.texImage2D(BA,dA,sA,j,rA,0,GA,y,null)}t.bindFramebuffer(A.FRAMEBUFFER,Z),TA(F)?s.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,iA,BA,f.__webglTexture,0,HA(F)):(BA===A.TEXTURE_2D||BA>=A.TEXTURE_CUBE_MAP_POSITIVE_X&&BA<=A.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&A.framebufferTexture2D(A.FRAMEBUFFER,iA,BA,f.__webglTexture,dA),t.bindFramebuffer(A.FRAMEBUFFER,null)}function ZA(Z,F,q){if(A.bindRenderbuffer(A.RENDERBUFFER,Z),F.depthBuffer){let iA=F.depthTexture,BA=iA&&iA.isDepthTexture?iA.type:null,dA=E(F.stencilBuffer,BA),GA=F.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT;TA(F)?s.renderbufferStorageMultisampleEXT(A.RENDERBUFFER,HA(F),dA,F.width,F.height):q?A.renderbufferStorageMultisample(A.RENDERBUFFER,HA(F),dA,F.width,F.height):A.renderbufferStorage(A.RENDERBUFFER,dA,F.width,F.height),A.framebufferRenderbuffer(A.FRAMEBUFFER,GA,A.RENDERBUFFER,Z)}else{let iA=F.textures;for(let BA=0;BA<iA.length;BA++){let dA=iA[BA],GA=o.convert(dA.format,dA.colorSpace),y=o.convert(dA.type),sA=h(dA.internalFormat,GA,y,dA.normalized,dA.colorSpace);TA(F)?s.renderbufferStorageMultisampleEXT(A.RENDERBUFFER,HA(F),sA,F.width,F.height):q?A.renderbufferStorageMultisample(A.RENDERBUFFER,HA(F),sA,F.width,F.height):A.renderbufferStorage(A.RENDERBUFFER,sA,F.width,F.height)}}A.bindRenderbuffer(A.RENDERBUFFER,null)}function xA(Z,F,q){let iA=F.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(A.FRAMEBUFFER,Z),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let BA=B.get(F.depthTexture);BA.__renderTarget=F;let dA=iA?F.depthTexture.image[0]:F.depthTexture.image;(!BA.__webglTexture||dA.width!==F.width||dA.height!==F.height)&&(dA.width=F.width,dA.height=F.height,F.depthTexture.needsUpdate=!0),iA?L(F.depthTexture,0):QA(F.depthTexture,0);let GA=BA.__webglTexture,y=HA(F),sA=iA?A.TEXTURE_CUBE_MAP_POSITIVE_X+q:A.TEXTURE_2D,DA=F.depthTexture.format===wi?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT;if(F.depthTexture.format===vi)TA(F)?s.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,DA,sA,GA,0,y):A.framebufferTexture2D(A.FRAMEBUFFER,DA,sA,GA,0);else if(F.depthTexture.format===wi)TA(F)?s.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,DA,sA,GA,0,y):A.framebufferTexture2D(A.FRAMEBUFFER,DA,sA,GA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function LA(Z){let F=B.get(Z),q=Z.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==Z.depthTexture){let iA=Z.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),iA){let BA=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,iA.removeEventListener("dispose",BA)};iA.addEventListener("dispose",BA),F.__depthDisposeCallback=BA}F.__boundDepthTexture=iA}if(Z.depthTexture&&!F.__autoAllocateDepthBuffer)if(q)for(let iA=0;iA<6;iA++)xA(F.__webglFramebuffer[iA],Z,iA);else Z.texture.mipmaps.length>0?xA(F.__webglFramebuffer[0],Z,0):xA(F.__webglFramebuffer,Z,0);else if(q){F.__webglDepthbuffer=[];for(let iA=0;iA<6;iA++)if(t.bindFramebuffer(A.FRAMEBUFFER,F.__webglFramebuffer[iA]),F.__webglDepthbuffer[iA]===void 0)F.__webglDepthbuffer[iA]=A.createRenderbuffer(),ZA(F.__webglDepthbuffer[iA],Z,!1);else{let BA=Z.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,dA=F.__webglDepthbuffer[iA];A.bindRenderbuffer(A.RENDERBUFFER,dA),A.framebufferRenderbuffer(A.FRAMEBUFFER,BA,A.RENDERBUFFER,dA)}}else if(Z.texture.mipmaps.length>0?t.bindFramebuffer(A.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(A.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=A.createRenderbuffer(),ZA(F.__webglDepthbuffer,Z,!1);else{let iA=Z.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,BA=F.__webglDepthbuffer;A.bindRenderbuffer(A.RENDERBUFFER,BA),A.framebufferRenderbuffer(A.FRAMEBUFFER,iA,A.RENDERBUFFER,BA)}t.bindFramebuffer(A.FRAMEBUFFER,null)}function bA(Z,F,q){let iA=B.get(Z);F!==void 0&&JA(iA.__webglFramebuffer,Z,Z.texture,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,0),q!==void 0&&LA(Z)}function O(Z){let F=Z.texture,q=B.get(Z),iA=B.get(F);Z.addEventListener("dispose",K),J(Z);let BA=Z.textures,dA=Z.isWebGLCubeRenderTarget===!0,GA=BA.length>1;if(GA||(iA.__webglTexture===void 0&&(iA.__webglTexture=A.createTexture()),iA.__version=F.version,a.memory.textures++),dA){q.__webglFramebuffer=[];for(let y=0;y<6;y++)if(F.mipmaps.length>0){q.__webglFramebuffer[y]=[];for(let sA=0;sA<F.mipmaps.length;sA++)q.__webglFramebuffer[y][sA]=A.createFramebuffer()}else q.__webglFramebuffer[y]=A.createFramebuffer()}else{if(F.mipmaps.length>0){q.__webglFramebuffer=[];for(let y=0;y<F.mipmaps.length;y++)q.__webglFramebuffer[y]=A.createFramebuffer()}else q.__webglFramebuffer=A.createFramebuffer();if(GA)for(let y=0,sA=BA.length;y<sA;y++){let DA=B.get(BA[y]);DA.__webglTexture===void 0&&(DA.__webglTexture=A.createTexture(),a.memory.textures++)}if(Z.samples>0&&TA(Z)===!1){q.__webglMultisampledFramebuffer=A.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(A.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let y=0;y<BA.length;y++){let sA=BA[y];q.__webglColorRenderbuffer[y]=A.createRenderbuffer(),A.bindRenderbuffer(A.RENDERBUFFER,q.__webglColorRenderbuffer[y]);let DA=o.convert(sA.format,sA.colorSpace),f=o.convert(sA.type),j=h(sA.internalFormat,DA,f,sA.normalized,sA.colorSpace,Z.isXRRenderTarget===!0),rA=HA(Z);A.renderbufferStorageMultisample(A.RENDERBUFFER,rA,j,Z.width,Z.height),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+y,A.RENDERBUFFER,q.__webglColorRenderbuffer[y])}A.bindRenderbuffer(A.RENDERBUFFER,null),Z.depthBuffer&&(q.__webglDepthRenderbuffer=A.createRenderbuffer(),ZA(q.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(A.FRAMEBUFFER,null)}}if(dA){t.bindTexture(A.TEXTURE_CUBE_MAP,iA.__webglTexture),pA(A.TEXTURE_CUBE_MAP,F);for(let y=0;y<6;y++)if(F.mipmaps.length>0)for(let sA=0;sA<F.mipmaps.length;sA++)JA(q.__webglFramebuffer[y][sA],Z,F,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+y,sA);else JA(q.__webglFramebuffer[y],Z,F,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+y,0);G(F)?H(A.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&A.texParameteri(A.TEXTURE_CUBE_MAP,A.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}else if(GA){for(let y=0,sA=BA.length;y<sA;y++){let DA=BA[y],f=B.get(DA),j=A.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(j=Z.isWebGL3DRenderTarget?A.TEXTURE_3D:A.TEXTURE_2D_ARRAY),t.bindTexture(j,f.__webglTexture),pA(j,DA),JA(q.__webglFramebuffer,Z,DA,A.COLOR_ATTACHMENT0+y,j,0),G(DA)&&H(j)}t.unbindTexture()}else{let y=A.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(y=Z.isWebGL3DRenderTarget?A.TEXTURE_3D:A.TEXTURE_2D_ARRAY),t.bindTexture(y,iA.__webglTexture),pA(y,F),F.mipmaps.length>0)for(let sA=0;sA<F.mipmaps.length;sA++)JA(q.__webglFramebuffer[sA],Z,F,A.COLOR_ATTACHMENT0,y,sA);else JA(q.__webglFramebuffer,Z,F,A.COLOR_ATTACHMENT0,y,0);G(F)?H(y):F.mipmaps.length>0&&A.texParameteri(y,A.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}Z.depthBuffer&&LA(Z)}function se(Z){let F=Z.textures;for(let q=0,iA=F.length;q<iA;q++){let BA=F[q];if(G(BA)&&BA.mipmapsAutoUpdate===!0){let dA=c(Z),GA=B.get(BA).__webglTexture;t.bindTexture(dA,GA),H(dA),t.unbindTexture()}}}let UA=[];function Be(Z){if(Z.samples>0){if(TA(Z)===!1){let F=Z.textures,q=Z.width,iA=Z.height,BA=A.COLOR_BUFFER_BIT,dA=Z.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,GA=B.get(Z),y=F.length>1;if(y)for(let sA=0;sA<F.length;sA++)t.bindFramebuffer(A.FRAMEBUFFER,GA.__webglMultisampledFramebuffer),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+sA,A.RENDERBUFFER,null),t.bindFramebuffer(A.FRAMEBUFFER,GA.__webglFramebuffer),A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0+sA,A.TEXTURE_2D,null,0);t.bindFramebuffer(A.READ_FRAMEBUFFER,GA.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?t.bindFramebuffer(A.DRAW_FRAMEBUFFER,GA.__webglFramebuffer[0]):t.bindFramebuffer(A.DRAW_FRAMEBUFFER,GA.__webglFramebuffer);for(let sA=0;sA<F.length;sA++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(BA|=A.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(BA|=A.STENCIL_BUFFER_BIT)),y){A.framebufferRenderbuffer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.RENDERBUFFER,GA.__webglColorRenderbuffer[sA]);let DA=B.get(F[sA]).__webglTexture;A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,DA,0)}A.blitFramebuffer(0,0,q,iA,0,0,q,iA,BA,A.NEAREST),r===!0&&(UA.length=0,UA.push(A.COLOR_ATTACHMENT0+sA),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&UA.push(dA),A.invalidateFramebuffer(A.READ_FRAMEBUFFER,UA))}if(t.bindFramebuffer(A.READ_FRAMEBUFFER,null),t.bindFramebuffer(A.DRAW_FRAMEBUFFER,null),y)for(let sA=0;sA<F.length;sA++){t.bindFramebuffer(A.FRAMEBUFFER,GA.__webglMultisampledFramebuffer),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+sA,A.RENDERBUFFER,GA.__webglColorRenderbuffer[sA]);let DA=B.get(F[sA]).__webglTexture;t.bindFramebuffer(A.FRAMEBUFFER,GA.__webglFramebuffer),A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0+sA,A.TEXTURE_2D,DA,0)}t.bindFramebuffer(A.DRAW_FRAMEBUFFER,GA.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&r){let F=Z.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT;A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER,[F])}}}function HA(Z){return Math.min(n.maxSamples,Z.samples)}function TA(Z){let F=B.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function NA(Z){let F=a.render.frame;g.get(Z)!==F&&(g.set(Z,F),Z.update())}function OA(Z,F){let q=Z.colorSpace,iA=Z.format,BA=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||q!==Lr&&q!==Zn&&(de.getTransfer(q)===ve?(iA!==Yn||BA!==_n)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),F}function ae(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(i.width=Z.naturalWidth||Z.width,i.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(i.width=Z.displayWidth,i.height=Z.displayHeight):(i.width=Z.width,i.height=Z.height),i}this.allocateTextureUnit=T,this.resetTextureUnits=v,this.getTextureUnits=$,this.setTextureUnits=aA,this.setTexture2D=QA,this.setTexture2DArray=mA,this.setTexture3D=EA,this.setTextureCube=L,this.rebindTextures=bA,this.setupRenderTarget=O,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=LA,this.setupFrameBufferTexture=JA,this.useMultisampledRTT=TA,this.dispose=S}function h_(A,e){function t(B,n=Zn){let o,a=de.getTransfer(n);if(B===_n)return A.UNSIGNED_BYTE;if(B===il)return A.UNSIGNED_SHORT_4_4_4_4;if(B===sl)return A.UNSIGNED_SHORT_5_5_5_1;if(B===hh)return A.UNSIGNED_INT_5_9_9_9_REV;if(B===uh)return A.UNSIGNED_INT_10F_11F_11F_REV;if(B===lh)return A.BYTE;if(B===ch)return A.SHORT;if(B===ir)return A.UNSIGNED_SHORT;if(B===nl)return A.INT;if(B===Xn)return A.UNSIGNED_INT;if(B===Fn)return A.FLOAT;if(B===qn)return A.HALF_FLOAT;if(B===dh)return A.ALPHA;if(B===fh)return A.RGB;if(B===Yn)return A.RGBA;if(B===vi)return A.DEPTH_COMPONENT;if(B===wi)return A.DEPTH_STENCIL;if(B===rl)return A.RED;if(B===ol)return A.RED_INTEGER;if(B===Yi)return A.RG;if(B===al)return A.RG_INTEGER;if(B===ll)return A.RGBA_INTEGER;if(B===po||B===mo||B===go||B===xo)if(a===ve)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(B===po)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(B===mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(B===go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(B===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(B===po)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(B===mo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(B===go)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(B===xo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(B===cl||B===hl||B===ul||B===dl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(B===cl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(B===hl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(B===ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(B===dl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(B===fl||B===pl||B===ml||B===gl||B===xl||B===_o||B===_l)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(B===fl||B===pl)return a===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(B===ml)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(B===gl)return o.COMPRESSED_R11_EAC;if(B===xl)return o.COMPRESSED_SIGNED_R11_EAC;if(B===_o)return o.COMPRESSED_RG11_EAC;if(B===_l)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(B===yl||B===vl||B===Ml||B===Sl||B===bl||B===El||B===Tl||B===wl||B===Al||B===Rl||B===Cl||B===Il||B===Pl||B===Ll)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(B===yl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(B===vl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(B===Ml)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(B===Sl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(B===bl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(B===El)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(B===Tl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(B===wl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(B===Al)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(B===Rl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(B===Cl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(B===Il)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(B===Pl)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(B===Ll)return a===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(B===Dl||B===Nl||B===Ul)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(B===Dl)return a===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(B===Nl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(B===Ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(B===Fl||B===Ol||B===yo||B===Bl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(B===Fl)return o.COMPRESSED_RED_RGTC1_EXT;if(B===Ol)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(B===yo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(B===Bl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return B===ps?A.UNSIGNED_INT_24_8:A[B]!==void 0?A[B]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,e){if(this.texture===null){let t=new Jr(A.texture);(A.depthNear!==e.depthNear||A.depthFar!==e.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=t}}getMesh(A){if(this.texture!==null&&this.mesh===null){let e=A.cameras[0].viewport,t=new Nn({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ve(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ti{constructor(A,e){super();let t=this,B=null,n=1,o=null,a="local-floor",s=1,r=null,i=null,g=null,C=null,l=null,w=null,Q=typeof XRWebGLBinding<"u",m=new Oh,u={},I=e.getContextAttributes(),p=null,G=null,H=[],c=[],h=new ht,E=null,d=null,J=new an;J.viewport=new Ie;let X=new an;X.viewport=new Ie;let D=[J,X],K=new $a,W=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let eA=H[T];return eA===void 0&&(eA=new Xs,H[T]=eA),eA.getTargetRaySpace()},this.getControllerGrip=function(T){let eA=H[T];return eA===void 0&&(eA=new Xs,H[T]=eA),eA.getGripSpace()},this.getHand=function(T){let eA=H[T];return eA===void 0&&(eA=new Xs,H[T]=eA),eA.getHandSpace()};function S(T){let eA=c.indexOf(T.inputSource);if(eA===-1)return;let QA=H[eA];QA!==void 0&&(QA.update(T.inputSource,T.frame,r||o),QA.dispatchEvent({type:T.type,data:T.inputSource}))}function U(){B.removeEventListener("select",S),B.removeEventListener("selectstart",S),B.removeEventListener("selectend",S),B.removeEventListener("squeeze",S),B.removeEventListener("squeezestart",S),B.removeEventListener("squeezeend",S),B.removeEventListener("end",U),B.removeEventListener("inputsourceschange",x);for(let T=0;T<H.length;T++){let eA=c[T];eA!==null&&(c[T]=null,H[T].disconnect(eA))}W=null,M=null,m.reset();for(let T in u)delete u[T];if(A.setRenderTarget(p),l=null,C=null,g=null,B=null,G=null,aA.stop(),t.isPresenting=!1,A.setPixelRatio(E),A.setSize(h.width,h.height,!1),d!==null){let T=d.camera;T.fov=d.fov,T.zoom=d.zoom,T.updateProjectionMatrix(),d=null}t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){n=T,t.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,t.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return r||o},this.setReferenceSpace=function(T){r=T},this.getBaseLayer=function(){return C!==null?C:l},this.getBinding=function(){return g===null&&Q&&(g=new XRWebGLBinding(B,e)),g},this.getFrame=function(){return w},this.getSession=function(){return B},this.setSession=async function(T){if(B=T,B!==null){if(p=A.getRenderTarget(),B.addEventListener("select",S),B.addEventListener("selectstart",S),B.addEventListener("selectend",S),B.addEventListener("squeeze",S),B.addEventListener("squeezestart",S),B.addEventListener("squeezeend",S),B.addEventListener("end",U),B.addEventListener("inputsourceschange",x),I.xrCompatible!==!0&&await e.makeXRCompatible(),E=A.getPixelRatio(),A.getSize(h),Q&&"createProjectionLayer"in XRWebGLBinding.prototype){let eA=null,QA=null,mA=null;I.depth&&(mA=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,eA=I.stencil?wi:vi,QA=I.stencil?ps:Xn);let EA={colorFormat:e.RGBA8,depthFormat:mA,scaleFactor:n};g=this.getBinding(),C=g.createProjectionLayer(EA),B.updateRenderState({layers:[C]}),A.setPixelRatio(1),A.setSize(C.textureWidth,C.textureHeight,!1),G=new En(C.textureWidth,C.textureHeight,{format:Yn,type:_n,depthTexture:new Si(C.textureWidth,C.textureHeight,QA,void 0,void 0,void 0,void 0,void 0,void 0,eA),stencilBuffer:I.stencil,colorSpace:A.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:C.ignoreDepthValues===!1,resolveStencilBuffer:C.ignoreDepthValues===!1,storeMultisampledDepthBuffer:C.ignoreDepthValues===!1,storeMultisampledStencilBuffer:C.ignoreDepthValues===!1})}else{let eA={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(B,e,eA),B.updateRenderState({baseLayer:l}),A.setPixelRatio(1),A.setSize(l.framebufferWidth,l.framebufferHeight,!1),G=new En(l.framebufferWidth,l.framebufferHeight,{format:Yn,type:_n,colorSpace:A.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}G.isXRRenderTarget=!0,this.setFoveation(s),r=null,o=await B.requestReferenceSpace(a),aA.setContext(B),aA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(B!==null)return B.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function x(T){for(let eA=0;eA<T.removed.length;eA++){let QA=T.removed[eA],mA=c.indexOf(QA);mA>=0&&(c[mA]=null,H[mA].disconnect(QA))}for(let eA=0;eA<T.added.length;eA++){let QA=T.added[eA],mA=c.indexOf(QA);if(mA===-1){for(let L=0;L<H.length;L++)if(L>=c.length){c.push(QA),mA=L;break}else if(c[L]===null){c[L]=QA,mA=L;break}if(mA===-1)break}let EA=H[mA];EA&&EA.connect(QA)}}function AA(T,eA){eA===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(eA.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(B===null)return;let eA=T.near,QA=T.far;m.texture!==null&&(m.depthNear>0&&(eA=m.depthNear),m.depthFar>0&&(QA=m.depthFar)),K.near=X.near=J.near=eA,K.far=X.far=J.far=QA,(W!==K.near||M!==K.far)&&(B.updateRenderState({depthNear:K.near,depthFar:K.far}),W=K.near,M=K.far),K.layers.mask=T.layers.mask|6,J.layers.mask=K.layers.mask&-5,X.layers.mask=K.layers.mask&-3;let mA=T.parent,EA=K.cameras;AA(K,mA);for(let L=0;L<EA.length;L++)AA(EA[L],mA);K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),d===null&&T.isPerspectiveCamera&&(d={camera:T,fov:T.fov,zoom:T.zoom}),k(T,K,mA)};function k(T,eA,QA){QA===null?T.matrix.copy(eA.matrixWorld):(T.matrix.copy(QA.matrixWorld),T.matrix.invert(),T.matrix.multiply(eA.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(eA.projectionMatrix),T.projectionMatrixInverse.copy(eA.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=ba*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(C===null&&l===null))return s},this.setFoveation=function(T){s=T,C!==null&&(C.fixedFoveation=T),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=T)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(T){return u[T]};let v=null;function $(T,eA){if(i=eA.getViewerPose(r||o),w=eA,i!==null){let QA=i.views;l!==null&&(A.setRenderTargetFramebuffer(G,l.framebuffer),A.setRenderTarget(G));let mA=!1;QA.length!==K.cameras.length&&(K.cameras.length=0,mA=!0);for(let L=0;L<QA.length;L++){let oA=QA[L],gA=null;if(l!==null)gA=l.getViewport(oA);else{let pA=g.getViewSubImage(C,oA);gA=pA.viewport,L===0&&(A.setRenderTargetTextures(G,pA.colorTexture,pA.depthStencilTexture),A.setRenderTarget(G))}let _=D[L];_===void 0&&(_=new an,_.layers.enable(L),_.viewport=new Ie,D[L]=_),_.matrix.fromArray(oA.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(oA.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(gA.x,gA.y,gA.width,gA.height),L===0&&(K.matrix.copy(_.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),mA===!0&&K.cameras.push(_)}let EA=B.enabledFeatures;if(EA&&EA.includes("depth-sensing")&&B.depthUsage=="gpu-optimized"&&Q){g=t.getBinding();let L=g.getDepthInformation(QA[0]);L&&L.isValid&&L.texture&&m.init(L,B.renderState)}if(EA&&EA.includes("camera-access")&&Q){A.state.unbindTexture(),g=t.getBinding();for(let L=0;L<QA.length;L++){let oA=QA[L].camera;if(oA){let gA=u[oA];gA||(gA=new Jr,u[oA]=gA);let _=g.getCameraImage(oA);gA.sourceTexture=_}}}}for(let QA=0;QA<H.length;QA++){let mA=c[QA],EA=H[QA];mA!==null&&EA!==void 0&&EA.update(mA,eA,r||o)}v&&v(T,eA),eA.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:eA}),w=null}let aA=new cf;aA.setAnimationLoop($),this.setAnimationLoop=function(T){v=T},this.dispose=function(){}}},f_=new jt,yf=new Jt;yf.set(-1,0,0,0,1,0,0,0,1);function p_(A,e){function t(u,I){u.matrixAutoUpdate===!0&&u.updateMatrix(),I.value.copy(u.matrix)}function B(u,I){I.color.getRGB(u.fogColor.value,vh(A)),I.isFog?(u.fogNear.value=I.near,u.fogFar.value=I.far):I.isFogExp2&&(u.fogDensity.value=I.density)}function n(u,I,p,G,H){I.isNodeMaterial?I.uniformsNeedUpdate=!1:I.isMeshBasicMaterial?o(u,I):I.isMeshLambertMaterial?(o(u,I),I.envMap&&(u.envMapIntensity.value=I.envMapIntensity)):I.isMeshToonMaterial?(o(u,I),C(u,I)):I.isMeshPhongMaterial?(o(u,I),g(u,I),I.envMap&&(u.envMapIntensity.value=I.envMapIntensity)):I.isMeshStandardMaterial?(o(u,I),l(u,I),I.isMeshPhysicalMaterial&&w(u,I,H)):I.isMeshMatcapMaterial?(o(u,I),Q(u,I)):I.isMeshDepthMaterial?o(u,I):I.isMeshDistanceMaterial?(o(u,I),m(u,I)):I.isMeshNormalMaterial?o(u,I):I.isLineBasicMaterial?(a(u,I),I.isLineDashedMaterial&&s(u,I)):I.isPointsMaterial?r(u,I,p,G):I.isSpriteMaterial?i(u,I):I.isShadowMaterial?(u.color.value.copy(I.color),u.opacity.value=I.opacity):I.isShaderMaterial&&(I.uniformsNeedUpdate=!1)}function o(u,I){u.opacity.value=I.opacity,I.color&&u.diffuse.value.copy(I.color),I.emissive&&u.emissive.value.copy(I.emissive).multiplyScalar(I.emissiveIntensity),I.map&&(u.map.value=I.map,t(I.map,u.mapTransform)),I.alphaMap&&(u.alphaMap.value=I.alphaMap,t(I.alphaMap,u.alphaMapTransform)),I.bumpMap&&(u.bumpMap.value=I.bumpMap,t(I.bumpMap,u.bumpMapTransform),u.bumpScale.value=I.bumpScale,I.side===en&&(u.bumpScale.value*=-1)),I.normalMap&&(u.normalMap.value=I.normalMap,t(I.normalMap,u.normalMapTransform),u.normalScale.value.copy(I.normalScale),I.side===en&&u.normalScale.value.negate()),I.displacementMap&&(u.displacementMap.value=I.displacementMap,t(I.displacementMap,u.displacementMapTransform),u.displacementScale.value=I.displacementScale,u.displacementBias.value=I.displacementBias),I.emissiveMap&&(u.emissiveMap.value=I.emissiveMap,t(I.emissiveMap,u.emissiveMapTransform)),I.specularMap&&(u.specularMap.value=I.specularMap,t(I.specularMap,u.specularMapTransform)),I.alphaTest>0&&(u.alphaTest.value=I.alphaTest);let p=e.get(I),G=p.envMap,H=p.envMapRotation;G&&(u.envMap.value=G,u.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(H)).transpose(),G.isCubeTexture&&G.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(yf),u.reflectivity.value=I.reflectivity,u.ior.value=I.ior,u.refractionRatio.value=I.refractionRatio),I.lightMap&&(u.lightMap.value=I.lightMap,u.lightMapIntensity.value=I.lightMapIntensity,t(I.lightMap,u.lightMapTransform)),I.aoMap&&(u.aoMap.value=I.aoMap,u.aoMapIntensity.value=I.aoMapIntensity,t(I.aoMap,u.aoMapTransform))}function a(u,I){u.diffuse.value.copy(I.color),u.opacity.value=I.opacity,I.map&&(u.map.value=I.map,t(I.map,u.mapTransform))}function s(u,I){u.dashSize.value=I.dashSize,u.totalSize.value=I.dashSize+I.gapSize,u.scale.value=I.scale}function r(u,I,p,G){u.diffuse.value.copy(I.color),u.opacity.value=I.opacity,u.size.value=I.size*p,u.scale.value=G*.5,I.map&&(u.map.value=I.map,t(I.map,u.uvTransform)),I.alphaMap&&(u.alphaMap.value=I.alphaMap,t(I.alphaMap,u.alphaMapTransform)),I.alphaTest>0&&(u.alphaTest.value=I.alphaTest)}function i(u,I){u.diffuse.value.copy(I.color),u.opacity.value=I.opacity,u.rotation.value=I.rotation,I.map&&(u.map.value=I.map,t(I.map,u.mapTransform)),I.alphaMap&&(u.alphaMap.value=I.alphaMap,t(I.alphaMap,u.alphaMapTransform)),I.alphaTest>0&&(u.alphaTest.value=I.alphaTest)}function g(u,I){u.specular.value.copy(I.specular),u.shininess.value=Math.max(I.shininess,1e-4)}function C(u,I){I.gradientMap&&(u.gradientMap.value=I.gradientMap)}function l(u,I){u.metalness.value=I.metalness,I.metalnessMap&&(u.metalnessMap.value=I.metalnessMap,t(I.metalnessMap,u.metalnessMapTransform)),u.roughness.value=I.roughness,I.roughnessMap&&(u.roughnessMap.value=I.roughnessMap,t(I.roughnessMap,u.roughnessMapTransform)),I.envMap&&(u.envMapIntensity.value=I.envMapIntensity)}function w(u,I,p){u.ior.value=I.ior,I.diffuseRoughness>0&&(u.diffuseRoughness.value=I.diffuseRoughness,I.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=I.diffuseRoughnessMap,t(I.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),I.sheen>0&&(u.sheenColor.value.copy(I.sheenColor).multiplyScalar(I.sheen),u.sheenRoughness.value=I.sheenRoughness,I.sheenColorMap&&(u.sheenColorMap.value=I.sheenColorMap,t(I.sheenColorMap,u.sheenColorMapTransform)),I.sheenRoughnessMap&&(u.sheenRoughnessMap.value=I.sheenRoughnessMap,t(I.sheenRoughnessMap,u.sheenRoughnessMapTransform))),I.clearcoat>0&&(u.clearcoat.value=I.clearcoat,u.clearcoatRoughness.value=I.clearcoatRoughness,I.clearcoatMap&&(u.clearcoatMap.value=I.clearcoatMap,t(I.clearcoatMap,u.clearcoatMapTransform)),I.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=I.clearcoatRoughnessMap,t(I.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),I.clearcoatNormalMap&&(u.clearcoatNormalMap.value=I.clearcoatNormalMap,t(I.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(I.clearcoatNormalScale),I.side===en&&u.clearcoatNormalScale.value.negate())),I.dispersion>0&&(u.dispersion.value=I.dispersion),I.retroreflectivity>0&&(u.retroreflectivity.value=I.retroreflectivity),I.iridescence>0&&(u.iridescence.value=I.iridescence,u.iridescenceIOR.value=I.iridescenceIOR,u.iridescenceThicknessMinimum.value=I.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=I.iridescenceThicknessMaximum,I.iridescenceMap&&(u.iridescenceMap.value=I.iridescenceMap,t(I.iridescenceMap,u.iridescenceMapTransform)),I.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=I.iridescenceThicknessMap,t(I.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),I.transmission>0&&(u.transmission.value=I.transmission,u.transmissionSamplerMap.value=p.texture,u.transmissionSamplerSize.value.set(p.width,p.height),I.transmissionMap&&(u.transmissionMap.value=I.transmissionMap,t(I.transmissionMap,u.transmissionMapTransform)),u.thickness.value=I.thickness,I.thicknessMap&&(u.thicknessMap.value=I.thicknessMap,t(I.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=I.attenuationDistance,u.attenuationColor.value.copy(I.attenuationColor)),I.anisotropy>0&&(u.anisotropyVector.value.set(I.anisotropy*Math.cos(I.anisotropyRotation),I.anisotropy*Math.sin(I.anisotropyRotation)),I.anisotropyMap&&(u.anisotropyMap.value=I.anisotropyMap,t(I.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=I.specularIntensity,u.specularColor.value.copy(I.specularColor),I.specularColorMap&&(u.specularColorMap.value=I.specularColorMap,t(I.specularColorMap,u.specularColorMapTransform)),I.specularIntensityMap&&(u.specularIntensityMap.value=I.specularIntensityMap,t(I.specularIntensityMap,u.specularIntensityMapTransform))}function Q(u,I){I.matcap&&(u.matcap.value=I.matcap)}function m(u,I){let p=e.get(I).light;u.referencePosition.value.setFromMatrixPosition(p.matrixWorld),u.nearDistance.value=p.shadow.camera.near,u.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:B,refreshMaterialUniforms:n}}function m_(A,e,t,B){let n={},o={};function a(p,G){let H=G.program;B.uniformBlockBinding(p,H,n[p.id])}function s(p,G){let H=n[p.id];H===void 0&&(Q(p),H=r(p),n[p.id]=H,p.addEventListener("dispose",u));let c=G.program;B.updateUBOMapping(p,c);let h=e.render.frame;o[p.id]!==h&&(i(p),o[p.id]=h)}function r(p){let G=A.createBuffer(),H=p.__size,c=p.usage;return A.bindBuffer(A.UNIFORM_BUFFER,G),A.bufferData(A.UNIFORM_BUFFER,H,c),A.bindBuffer(A.UNIFORM_BUFFER,null),G}function i(p){let G=n[p.id],H=p.uniforms,c=p.__cache;A.bindBuffer(A.UNIFORM_BUFFER,G);for(let h=0,E=H.length;h<E;h++){let d=H[h];if(Array.isArray(d))for(let J=0,X=d.length;J<X;J++)g(d[J],h,J,c);else g(d,h,0,c)}A.bindBuffer(A.UNIFORM_BUFFER,null)}function g(p,G,H,c){if(l(p,G,H,c)===!0){let h=p.__offset,E=p.value;if(Array.isArray(E)){let d=0;for(let J=0;J<E.length;J++){let X=E[J],D=m(X,!0);C(X,p.__data,d),d+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else C(E,p.__data,0);A.bufferSubData(A.UNIFORM_BUFFER,h,p.__data)}}function C(p,G,H){typeof p=="number"||typeof p=="boolean"?G[H]=p:p.isMatrix3?(G[H]=p.elements[0],G[H+1]=p.elements[1],G[H+2]=p.elements[2],G[H+3]=0,G[H+4]=p.elements[3],G[H+5]=p.elements[4],G[H+6]=p.elements[5],G[H+7]=0,G[H+8]=p.elements[6],G[H+9]=p.elements[7],G[H+10]=p.elements[8],G[H+11]=0):ArrayBuffer.isView(p)?G.set(p.subarray(0,G.length-H),H):p.toArray(G,H)}function l(p,G,H,c){let h=p.value,E=G+"_"+H;if(Array.isArray(h)){c[E]===void 0&&(c[E]=[]);let d=c[E],J=!1;for(let X=0;X<h.length;X++)w(h[X],d,X)===!0&&(J=!0);return J}return w(h,c,E)}function w(p,G,H){if(G[H]===void 0)return typeof p=="number"||typeof p=="boolean"?G[H]=p:ArrayBuffer.isView(p)?G[H]=p.slice():G[H]=p.clone(),!0;{let c=G[H];if(typeof p=="number"||typeof p=="boolean"){if(c!==p)return G[H]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(c.equals(p)===!1)return c.copy(p),!0}}return!1}function Q(p){let G=p.uniforms,H=0,c=16;for(let E=0,d=G.length;E<d;E++){let J=Array.isArray(G[E])?G[E]:[G[E]];for(let X=0,D=J.length;X<D;X++){let K=J[X],W=Array.isArray(K.value)?K.value:[K.value],M=Array.isArray(G[E])||Array.isArray(K.value),S=H;for(let x=0,AA=W.length;x<AA;x++){let k=W[x],v=m(k,M),$=H%c,aA=$%v.boundary,T=$+aA;H+=aA,T!==0&&c-T<v.storage&&(H+=c-T),x===0&&(S=H),H+=v.storage}let U=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new U((H-S)/Float32Array.BYTES_PER_ELEMENT),K.__offset=S}}let h=H%c;return h>0&&(H+=c-h),p.__size=H,p.__cache={},this}function m(p,G){let H={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(H.boundary=4,H.storage=4):p.isVector2?(H.boundary=8,H.storage=8):p.isVector3||p.isColor?(H.boundary=16,H.storage=12):p.isVector4?(H.boundary=16,H.storage=16):p.isMatrix3?(H.boundary=16,H.storage=48):p.isMatrix4?(H.boundary=16,H.storage=64):p.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(H.boundary=16,H.storage=p.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",p),G===!0&&(H.boundary=16,H.storage=Math.ceil(H.storage/16)*16),H}function u(p){let G=p.target;G.removeEventListener("dispose",u),A.deleteBuffer(n[G.id]),delete n[G.id],delete o[G.id]}function I(){for(let p in n)A.deleteBuffer(n[p]);n={},o={}}return{bind:a,update:s,dispose:I}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function x_(){return oi===null&&(oi=new Wr(g_,16,16,Yi,qn),oi.name="DFG_LUT",oi.minFilter=pn,oi.magFilter=pn,oi.wrapS=bn,oi.wrapT=bn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Wl=class{constructor(A={}){let{canvas:e=wd(),context:t=null,depth:B=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:r=!1,powerPreference:i="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:C=!1,outputBufferType:l=_n}=A;this.isWebGLRenderer=!0;let w;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=t.getContextAttributes().alpha}else w=o;let Q=l,m=new Set([ll,al,ol]),u=new Set([_n,Xn,ir,ps,il,sl]),I=new Uint32Array(4),p=new Int32Array(4),G={textures:[],min:[],max:[],resolution:[]},H=null,c=null,h=[],E=[],d=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let J=this,X=!1,D=null,K=null,W=null,M=null;this._outputColorSpace=fn;let S=0,U=0,x=null,AA=-1,k=null,v=new Ie,$=new Ie,aA=null,T=new qt(0),eA=0,QA=e.width,mA=e.height,EA=1,L=null,oA=null,gA=new Ie(0,0,QA,mA),_=new Ie(0,0,QA,mA),pA=!1,P=new zi,tA=new Aa,nA=!1,lA=!1,wA=new jt,JA=new N,ZA=new Ie,xA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},LA=!1;function bA(){return x===null?EA:1}let O=t;function se(Y,R){return e.getContext(Y,R)}let UA,Be,HA,TA,NA,OA,ae,Z,F,q,iA,BA,dA,GA,y,sA,DA,f,j,rA,IA,FA,cA;try{let Y={alpha:!0,depth:B,stencil:n,antialias:a,premultipliedAlpha:s,preserveDrawingBuffer:r,powerPreference:i,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",yA,!1),e.addEventListener("webglcontextrestored",RA,!1),e.addEventListener("webglcontextcreationerror",vA,!1),O===null){let R="webgl2";if(O=se(R,Y),O===null)throw se(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}SA()}catch(Y){throw e.removeEventListener("webglcontextlost",yA,!1),e.removeEventListener("webglcontextrestored",RA,!1),e.removeEventListener("webglcontextcreationerror",vA,!1),Zt("WebGLRenderer: "+Y.message),Y}function SA(){UA=new R1(O),UA.init(),IA=new h_(O,UA),Be=new x1(O,UA,A,IA),HA=new l_(O,UA),Be.reversedDepthBuffer&&C&&HA.buffers.depth.setReversed(!0),K=O.createFramebuffer(),W=O.createFramebuffer(),M=O.createFramebuffer(),TA=new P1(O),NA=new Zx,OA=new c_(O,UA,HA,NA,Be,IA,TA),ae=new A1(J),Z=new Dm(O),FA=new m1(O,Z),F=new C1(O,Z,TA,FA),q=new D1(O,F,Z,FA,TA),f=new L1(O,Be,OA),y=new _1(NA),iA=new Yx(J,ae,UA,Be,FA,y),BA=new p_(J,NA),dA=new Kx,GA=new n_(UA),DA=new p1(J,ae,HA,q,w,s),sA=new a_(J,q,Be),cA=new m_(O,TA,Be,HA),j=new g1(O,UA,TA),rA=new I1(O,UA,TA),TA.programs=iA.programs,J.capabilities=Be,J.extensions=UA,J.properties=NA,J.renderLists=dA,J.shadowMap=sA,J.state=HA,J.info=TA}Q!==_n&&(d=new U1(Q,e.width,e.height,a,B,n));let CA=new Bh(J,O);this.xr=CA,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let Y=UA.get("WEBGL_lose_context");Y&&Y.loseContext()},this.forceContextRestore=function(){let Y=UA.get("WEBGL_lose_context");Y&&Y.restoreContext()},this.getPixelRatio=function(){return EA},this.setPixelRatio=function(Y){Y!==void 0&&(EA=Y,this.setSize(QA,mA,!1))},this.getSize=function(Y){return Y.set(QA,mA)},this.setSize=function(Y,R,z=!0){if(CA.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}QA=Y,mA=R,e.width=Math.floor(Y*EA),e.height=Math.floor(R*EA),z===!0&&(e.style.width=Y+"px",e.style.height=R+"px"),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,Y,R)},this.getDrawingBufferSize=function(Y){return Y.set(QA*EA,mA*EA).floor()},this.setDrawingBufferSize=function(Y,R,z){QA=Y,mA=R,EA=z,e.width=Math.floor(Y*z),e.height=Math.floor(R*z),this.setViewport(0,0,Y,R)},this.setEffects=function(Y){if(Q===_n){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Y){for(let R=0;R<Y.length;R++)if(Y[R].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(Y||[])},this.getCurrentViewport=function(Y){return Y.copy(v)},this.getViewport=function(Y){return Y.copy(gA)},this.setViewport=function(Y,R,z,V){Y.isVector4?gA.set(Y.x,Y.y,Y.z,Y.w):gA.set(Y,R,z,V),HA.viewport(v.copy(gA).multiplyScalar(bA()).round())},this.getScissor=function(Y){return Y.copy(_)},this.setScissor=function(Y,R,z,V){Y.isVector4?_.set(Y.x,Y.y,Y.z,Y.w):_.set(Y,R,z,V),HA.scissor($.copy(_).multiplyScalar(bA()).round())},this.getScissorTest=function(){return pA},this.setScissorTest=function(Y){HA.setScissorTest(pA=Y)},this.setOpaqueSort=function(Y){L=Y},this.setTransparentSort=function(Y){oA=Y},this.getClearColor=function(Y){return Y.copy(DA.getClearColor())},this.setClearColor=function(){DA.setClearColor(...arguments)},this.getClearAlpha=function(){return DA.getClearAlpha()},this.setClearAlpha=function(){DA.setClearAlpha(...arguments)},this.clear=function(Y=!0,R=!0,z=!0){let V=0;if(Y){let b=!1;if(x!==null){let uA=x.texture.format;b=m.has(uA)}if(b){let uA=x.texture.type,YA=u.has(uA),hA=DA.getClearColor(),MA=DA.getClearAlpha(),fA=hA.r,kA=hA.g,qA=hA.b;YA?(I[0]=fA,I[1]=kA,I[2]=qA,I[3]=MA,O.clearBufferuiv(O.COLOR,0,I)):(p[0]=fA,p[1]=kA,p[2]=qA,p[3]=MA,O.clearBufferiv(O.COLOR,0,p))}else V|=O.COLOR_BUFFER_BIT}R&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Y){Y.setRenderer(this),D=Y},this.dispose=function(){e.removeEventListener("webglcontextlost",yA,!1),e.removeEventListener("webglcontextrestored",RA,!1),e.removeEventListener("webglcontextcreationerror",vA,!1),DA.dispose(),dA.dispose(),GA.dispose(),OA.dispose(),NA.dispose(),ae.dispose(),q.dispose(),F.dispose(),FA.dispose(),cA.dispose(),iA.dispose(),CA.dispose(),CA.removeEventListener("sessionstart",st),CA.removeEventListener("sessionend",rt),Me.stop()};function yA(Y){Y.preventDefault(),Ur("WebGLRenderer: Context Lost."),X=!0}function RA(){Ur("WebGLRenderer: Context Restored."),X=!1;let Y=TA.autoReset,R=sA.enabled,z=sA.autoUpdate,V=sA.needsUpdate,b=sA.type;SA(),TA.autoReset=Y,sA.enabled=R,sA.autoUpdate=z,sA.needsUpdate=V,sA.type=b}function vA(Y){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",Y.statusMessage)}function XA(Y){let R=Y.target;R.removeEventListener("dispose",XA),$A(R)}function $A(Y){Ae(Y),NA.remove(Y)}function Ae(Y){let R=NA.get(Y).programs;R!==void 0&&(R.forEach(function(z){iA.releaseProgram(z)}),Y.isShaderMaterial&&iA.releaseShaderCache(Y))}this.renderBufferDirect=function(Y,R,z,V,b,uA){R===null&&(R=xA);let YA=b.isMesh&&b.matrixWorld.determinantAffine()<0,hA=zt(Y,R,z,V,b);HA.setMaterial(V,YA);let MA=z.index,fA=1;if(V.wireframe===!0){if(MA=F.getWireframeAttribute(z),MA===void 0)return;fA=2}let kA=z.drawRange,qA=z.attributes.position,KA=kA.start*fA,PA=(kA.start+kA.count)*fA;uA!==null&&(KA=Math.max(KA,uA.start*fA),PA=Math.min(PA,(uA.start+uA.count)*fA)),MA!==null?(KA=Math.max(KA,0),PA=Math.min(PA,MA.count)):qA!=null&&(KA=Math.max(KA,0),PA=Math.min(PA,qA.count));let ne=PA-KA;if(ne<0||ne===1/0)return;FA.setup(b,V,hA,z,MA);let zA,jA=j;if(MA!==null&&(zA=Z.get(MA),jA=rA,jA.setIndex(zA)),b.isMesh)V.wireframe===!0?(HA.setLineWidth(V.wireframeLinewidth*bA()),jA.setMode(O.LINES)):jA.setMode(O.TRIANGLES);else if(b.isLine){let ee=V.linewidth;ee===void 0&&(ee=1),HA.setLineWidth(ee*bA()),b.isLineSegments?jA.setMode(O.LINES):b.isLineLoop?jA.setMode(O.LINE_LOOP):jA.setMode(O.LINE_STRIP)}else b.isPoints?jA.setMode(O.POINTS):b.isSprite&&jA.setMode(O.TRIANGLES);if(b.isBatchedMesh)if(UA.get("WEBGL_multi_draw"))jA.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{let ee=b._multiDrawStarts,WA=b._multiDrawCounts,ue=b._multiDrawCount,Ze=MA?Z.get(MA).bytesPerElement:1,ye=NA.get(V).currentProgram.getUniforms();for(let ge=0;ge<ue;ge++)ye.setValue(O,"_gl_DrawID",ge),jA.render(ee[ge]/Ze,WA[ge])}else if(b.isInstancedMesh)jA.renderInstances(KA,ne,b.count);else if(z.isInstancedBufferGeometry){let ee=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,WA=Math.min(z.instanceCount,ee);jA.renderInstances(KA,ne,WA)}else jA.render(KA,ne)};function at(Y,R,z,V){D!==null&&Y.isNodeMaterial&&D.setObject(V,Y),nA===!0&&y.setState(Y,z,!1),Y.transparent===!0&&Y.side===Un&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,_e(Y,R,V),Y.side=qi,Y.needsUpdate=!0,_e(Y,R,V),Y.side=Un):_e(Y,R,V)}this.compile=function(Y,R,z=null){z===null&&(z=Y),D!==null&&D.renderStart(Y,R,z),c=GA.get(z),c.init(R),E.push(c),z.traverseVisible(function(b){b.isLight&&b.layers.test(R.layers)&&(c.pushLight(b),b.castShadow&&c.pushShadow(b))}),Y!==z&&Y.traverseVisible(function(b){b.isLight&&b.layers.test(R.layers)&&(c.pushLight(b),b.castShadow&&c.pushShadow(b))}),c.setupLights(),D!==null&&D.updateLights(c.state.lightsArray),lA=this.localClippingEnabled,nA=y.init(this.clippingPlanes,lA),nA===!0&&y.setGlobalState(this.clippingPlanes,R),D!==null&&sA.render(c.state.shadowsArray,z,R);let V=new Set;return Y.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let uA=b.material;if(uA)if(Array.isArray(uA))for(let YA=0;YA<uA.length;YA++){let hA=uA[YA];at(hA,z,R,b),V.add(hA)}else at(uA,z,R,b),V.add(uA)}),c=E.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(Y,R,z=null){let V=this.compile(Y,R,z);return new Promise(b=>{function uA(){if(V.forEach(function(YA){let hA=NA.get(YA).currentProgram;(hA===void 0||hA.isReady())&&V.delete(YA)}),V.size===0){b(Y);return}setTimeout(uA,10)}UA.get("KHR_parallel_shader_compile")!==null?uA():setTimeout(uA,10)})};let nt=null;function Pt(Y){nt&&nt(Y)}function st(){Me.stop()}function rt(){Me.start()}let Me=new cf;Me.setAnimationLoop(Pt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(Y){nt=Y,CA.setAnimationLoop(Y),Y===null?Me.stop():Me.start()},CA.addEventListener("sessionstart",st),CA.addEventListener("sessionend",rt),this.render=function(Y,R){if(R!==void 0&&R.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;D!==null&&D.renderStart(Y,R);let z=CA.enabled===!0&&CA.isPresenting===!0,V=d!==null&&(x===null||z)&&d.begin(J,x);if(Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),CA.enabled===!0&&CA.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(CA.cameraAutoUpdate===!0&&CA.updateCamera(R),R=CA.getCamera()),Y.isScene===!0&&Y.onBeforeRender(J,Y,R,x),c=GA.get(Y,E.length),c.init(R),c.state.textureUnits=OA.getTextureUnits(),E.push(c),wA.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?tA.setFromArrayCamera(R):P.setFromProjectionMatrix(wA,Dn,R.reversedDepth),lA=this.localClippingEnabled,nA=y.init(this.clippingPlanes,lA),H=dA.get(Y,h.length),H.init(),h.push(H),this.info.render.frame++,CA.enabled===!0&&CA.isPresenting===!0){let uA=J.xr.getDepthSensingMesh();uA!==null&&ot(uA,R,-1/0,J.sortObjects)}ot(Y,R,0,J.sortObjects),H.finish(),D!==null&&D.updateLights(c.state.lightsArray),J.sortObjects===!0&&H.sort(L,oA),LA=CA.enabled===!1||CA.isPresenting===!1||CA.hasDepthSensing()===!1,LA&&DA.addToRenderList(H,Y),this.info.autoReset===!0&&this.info.reset(),nA===!0&&y.beginShadows();let b=c.state.shadowsArray;if(sA.render(b,Y,R),nA===!0&&y.endShadows(),(V&&d.hasRenderPass())===!1){let uA=H.opaque,YA=H.transmissive;if(c.setupLights(),R.isArrayCamera){let hA=R.cameras;if(YA.length>0)for(let MA=0,fA=hA.length;MA<fA;MA++){let kA=hA[MA];gt(uA,YA,Y,kA)}LA&&DA.render(Y);for(let MA=0,fA=hA.length;MA<fA;MA++){let kA=hA[MA];it(H,Y,kA,kA.viewport)}}else YA.length>0&&gt(uA,YA,Y,R),LA&&DA.render(Y),it(H,Y,R)}x!==null&&U===0&&(OA.updateMultisampleRenderTarget(x),OA.updateRenderTargetMipmap(x)),V&&d.end(J),Y.isScene===!0&&Y.onAfterRender(J,Y,R),FA.resetDefaultState(),AA=-1,k=null,E.pop(),E.length>0?(c=E[E.length-1],OA.setTextureUnits(c.state.textureUnits),nA===!0&&y.setGlobalState(J.clippingPlanes,c.state.camera)):c=null,h.pop(),h.length>0?H=h[h.length-1]:H=null,D!==null&&D.renderEnd()};function ot(Y,R,z,V){if(Y.visible===!1)return;if(Y.layers.test(R.layers)){if(Y.isGroup)z=Y.renderOrder;else if(Y.isLOD)Y.autoUpdate===!0&&Y.update(R);else if(Y.isLight)c.pushLight(Y),Y.castShadow&&c.pushShadow(Y);else if(Y.isSprite){let uA=R.isArrayCamera?tA:P;if(!Y.frustumCulled||Y.intersectsFrustum(uA)){V&&ZA.setFromMatrixPosition(Y.matrixWorld).applyMatrix4(wA);let YA=q.update(Y),hA=Y.material;hA.visible&&H.push(Y,YA,hA,z,ZA.z,null,R)}}else if(Y.isMesh||Y.isLine||Y.isPoints){let uA=R.isArrayCamera?tA:P;if(!Y.frustumCulled||Y.intersectsFrustum(uA)){let YA=q.update(Y),hA=Y.material;if(V&&(Y.boundingSphere!==void 0?(Y.boundingSphere===null&&Y.computeBoundingSphere(),ZA.copy(Y.boundingSphere.center)):(YA.boundingSphere===null&&YA.computeBoundingSphere(),ZA.copy(YA.boundingSphere.center)),ZA.applyMatrix4(Y.matrixWorld).applyMatrix4(wA)),Array.isArray(hA)){let MA=YA.groups;for(let fA=0,kA=MA.length;fA<kA;fA++){let qA=MA[fA],KA=hA[qA.materialIndex];KA&&KA.visible&&H.push(Y,YA,KA,z,ZA.z,qA,R)}}else hA.visible&&H.push(Y,YA,hA,z,ZA.z,null,R)}}}let b=Y.children;for(let uA=0,YA=b.length;uA<YA;uA++)ot(b[uA],R,z,V)}function it(Y,R,z,V){let{opaque:b,transmissive:uA,transparent:YA}=Y;c.setupLightsView(z),nA===!0&&y.setGlobalState(J.clippingPlanes,z),V&&HA.viewport(v.copy(V)),b.length>0&&At(b,R,z),uA.length>0&&At(uA,R,z),YA.length>0&&At(YA,R,z),HA.buffers.depth.setTest(!0),HA.buffers.depth.setMask(!0),HA.buffers.color.setMask(!0),HA.setPolygonOffset(!1)}function gt(Y,R,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(c.state.transmissionRenderTarget[V.id]===void 0){let qA=UA.has("EXT_color_buffer_half_float")||UA.has("EXT_color_buffer_float");c.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:qA?qn:_n,minFilter:Ti,samples:Math.max(4,Be.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let b=c.state.transmissionRenderTarget[V.id],uA=V.viewport||v;b.setSize(uA.z*J.transmissionResolutionScale,uA.w*J.transmissionResolutionScale);let YA=J.getRenderTarget(),hA=J.getActiveCubeFace(),MA=J.getActiveMipmapLevel();J.setRenderTarget(b),J.getClearColor(T),eA=J.getClearAlpha(),eA<1&&J.setClearColor(16777215,.5),J.clear(),LA&&DA.render(z);let fA=J.toneMapping;J.toneMapping=ri;let kA=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),nA===!0&&y.setGlobalState(J.clippingPlanes,V),At(Y,z,V),OA.updateMultisampleRenderTarget(b),OA.updateRenderTargetMipmap(b),UA.has("WEBGL_multisampled_render_to_texture")===!1){let qA=!1;for(let KA=0,PA=R.length;KA<PA;KA++){let ne=R[KA],{object:zA,geometry:jA,material:ee,group:WA}=ne;if(ee.side===Un&&zA.layers.test(V.layers)){let ue=ee.side;ee.side=en,ee.needsUpdate=!0,lt(zA,z,V,jA,ee,WA),ee.side=ue,ee.needsUpdate=!0,qA=!0}}qA===!0&&(OA.updateMultisampleRenderTarget(b),OA.updateRenderTargetMipmap(b))}J.setRenderTarget(YA,hA,MA),J.setClearColor(T,eA),kA!==void 0&&(V.viewport=kA),J.toneMapping=fA}function At(Y,R,z){let V=R.isScene===!0?R.overrideMaterial:null;for(let b=0,uA=Y.length;b<uA;b++){let YA=Y[b],{object:hA,geometry:MA,group:fA}=YA,kA=YA.material;kA.allowOverride===!0&&V!==null&&(kA=V),hA.layers.test(z.layers)&&lt(hA,R,z,MA,kA,fA)}}function lt(Y,R,z,V,b,uA){D!==null&&b.isNodeMaterial&&D.setObject(Y,b),Y.onBeforeRender(J,R,z,V,b,uA),Y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,Y.matrixWorld),Y.normalMatrix.getNormalMatrix(Y.modelViewMatrix),b.onBeforeRender(J,R,z,V,Y,uA),b.transparent===!0&&b.side===Un&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,J.renderBufferDirect(z,R,V,b,Y,uA),b.side=qi,b.needsUpdate=!0,J.renderBufferDirect(z,R,V,b,Y,uA),b.side=Un):J.renderBufferDirect(z,R,V,b,Y,uA),Y.onAfterRender(J,R,z,V,b,uA)}function wt(Y){let R=0;for(let z of Y)z.texture!==null&&R++;return R}function _e(Y,R,z){R.isScene!==!0&&(R=xA);let V=NA.get(Y),b=c.state.lights,uA=c.state.shadowsArray,YA=b.state.version,hA=iA.getParameters(Y,b.state,uA,R,z,c.state.lightProbeGridArray),MA=iA.getProgramCacheKey(hA),fA=V.programs;V.environment=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?R.environment:null,V.fog=R.fog;let kA=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap;V.envMap=ae.get(Y.envMap||V.environment,kA),V.envMapRotation=V.environment!==null&&Y.envMap===null?R.environmentRotation:Y.envMapRotation,fA===void 0&&(Y.addEventListener("dispose",XA),fA=new Map,V.programs=fA,V.programVariants=new Map);let qA=fA.get(MA);if(qA!==void 0){if(V.currentProgram===qA&&V.lightsStateVersion===YA)return ut(Y,hA),qA}else hA.uniforms=iA.getUniforms(Y),D!==null&&Y.isNodeMaterial&&D.build(Y,z,hA),Y.onBeforeCompile(hA,J),qA=iA.acquireProgram(hA,MA),fA.set(MA,qA),V.uniforms=hA.uniforms;let KA=V.uniforms;return(!Y.isShaderMaterial&&!Y.isRawShaderMaterial||Y.clipping===!0)&&(KA.clippingPlanes=y.uniform),ut(Y,hA),V.needsLights=$t(Y),V.lightsStateVersion=YA,V.needsLights&&(KA.ambientLightColor.value=b.state.ambient,KA.lightProbe.value=b.state.probe,KA.sunLights.value=b.state.sun,KA.sunLightShadows.value=b.state.sunShadow,KA.directionalLights.value=b.state.directional,KA.directionalLightShadows.value=b.state.directionalShadow,KA.spotLights.value=b.state.spot,KA.spotLightShadows.value=b.state.spotShadow,KA.rectAreaLights.value=b.state.rectArea,KA.ltc_1.value=b.state.rectAreaLTC1,KA.ltc_2.value=b.state.rectAreaLTC2,KA.pointLights.value=b.state.point,KA.pointLightShadows.value=b.state.pointShadow,KA.hemisphereLights.value=b.state.hemi,KA.sunShadowMatrix.value=b.state.sunShadowMatrix,KA.sunShadowCascade.value=b.state.sunShadowCascade,KA.directionalShadowMatrix.value=b.state.directionalShadowMatrix,KA.spotLightMatrix.value=b.state.spotLightMatrix,KA.spotLightMap.value=b.state.spotLightMap,KA.pointShadowMatrix.value=b.state.pointShadowMatrix),V.numLightProbeGrids=wt(c.state.lightProbeGridArray),V.currentProgram=qA,V.uniformsList=null,qA}function Tt(Y,R,z,V,b){let uA=NA.get(Y),YA=uA.currentProgram.id+","+V+","+b,hA=uA.programVariants.get(YA);return hA===void 0?(hA=_e(Y,R,z),uA.programVariants.set(YA,hA)):(uA.currentProgram=hA,uA.uniformsList=null,uA.outputColorSpace=V,uA.toneMapping=b),hA}function It(Y){if(Y.uniformsList===null){let R=Y.currentProgram.getUniforms();Y.uniformsList=rr.seqWithValue(R.seq,Y.uniforms)}return Y.uniformsList}function ut(Y,R){let z=NA.get(Y);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.batchingColor=R.batchingColor,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.instancingMorph=R.instancingMorph,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function zt(Y,R,z,V,b){R.isScene!==!0&&(R=xA),OA.resetTextureUnits();let uA=R.fog,YA=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?R.environment:null,hA=x===null?J.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:de.workingColorSpace,MA=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,fA=ae.get(V.envMap||YA,MA),kA=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,qA=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),KA=!!z.morphAttributes.position,PA=!!z.morphAttributes.normal,ne=!!z.morphAttributes.color,zA=ri;V.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(zA=J.toneMapping);let jA=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=jA!==void 0?jA.length:0,WA=NA.get(V),ue=c.state.lights;if(nA===!0&&(lA===!0||Y!==k)){let _A=Y===k&&V.id===AA;y.setState(V,Y,_A)}let Ze=!1,ye=!1;V.version===WA.__version?WA.needsLights&&WA.lightsStateVersion!==ue.state.version||b.isBatchedMesh&&WA.batching===!1||!b.isBatchedMesh&&WA.batching===!0||b.isBatchedMesh&&WA.batchingColor===!0&&b._colorsTexture===null||b.isBatchedMesh&&WA.batchingColor===!1&&b._colorsTexture!==null||b.isInstancedMesh&&WA.instancing===!1||!b.isInstancedMesh&&WA.instancing===!0||b.isSkinnedMesh&&WA.skinning===!1||!b.isSkinnedMesh&&WA.skinning===!0||b.isInstancedMesh&&WA.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&WA.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&WA.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&WA.instancingMorph===!1&&b.morphTexture!==null||WA.envMap!==fA||V.fog===!0&&WA.fog!==uA||WA.numClippingPlanes!==void 0&&(WA.numClippingPlanes!==y.numPlanes||WA.numIntersection!==y.numIntersection)||WA.vertexAlphas!==kA||WA.vertexTangents!==qA||WA.morphTargets!==KA||WA.morphNormals!==PA||WA.morphColors!==ne||WA.morphTargetsCount!==ee||WA.numLightProbeGrids!==wt(c.state.lightProbeGridArray)?Ze=!0:(WA.outputColorSpace!==hA||WA.toneMapping!==zA)&&(ye=!0):(Ze=!0,WA.__version=V.version);let ge=WA.currentProgram;(Ze===!0||ye===!0)&&(ge=ye===!0?Tt(V,R,b,hA,zA):_e(V,R,b),D&&V.isNodeMaterial&&D.onUpdateProgram(V,ge,WA));let et=!1,Je=!1,be=!1,VA=ge.getUniforms(),ie=WA.uniforms;if(HA.useProgram(ge.program)&&(et=!0,Je=!0,be=!0),V.id!==AA&&(AA=V.id,Je=!0),et||k!==Y){HA.buffers.depth.getReversed()&&Y.reversedDepth!==!0&&(Y._reversedDepth=!0,Y.updateProjectionMatrix()),VA.setValue(O,"projectionMatrix",Y.projectionMatrix),VA.setValue(O,"viewMatrix",Y.matrixWorldInverse);let _A=VA.map.cameraPosition;_A!==void 0&&_A.setValue(O,JA.setFromMatrixPosition(Y.matrixWorld)),Be.logarithmicDepthBuffer&&VA.setValue(O,"logDepthBufFC",2/(Math.log(Y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&VA.setValue(O,"isOrthographic",Y.isOrthographicCamera===!0),k!==Y&&(k=Y,Je=!0,be=!0)}if(WA.needsLights&&(ue.state.sunShadowMap.length>0&&VA.setValue(O,"sunShadowMap",ue.state.sunShadowMap,OA),ue.state.directionalShadowMap.length>0&&VA.setValue(O,"directionalShadowMap",ue.state.directionalShadowMap,OA),ue.state.spotShadowMap.length>0&&VA.setValue(O,"spotShadowMap",ue.state.spotShadowMap,OA),ue.state.pointShadowMap.length>0&&VA.setValue(O,"pointShadowMap",ue.state.pointShadowMap,OA)),b.isSkinnedMesh){VA.setOptional(O,b,"bindMatrix"),VA.setOptional(O,b,"bindMatrixInverse");let _A=b.skeleton;_A&&(_A.boneTexture===null&&_A.computeBoneTexture(),VA.setValue(O,"boneTexture",_A.boneTexture,OA))}b.isBatchedMesh&&(VA.setOptional(O,b,"batchingTexture"),VA.setValue(O,"batchingTexture",b._matricesTexture,OA),VA.setOptional(O,b,"batchingIdTexture"),VA.setValue(O,"batchingIdTexture",b._indirectTexture,OA),VA.setOptional(O,b,"batchingColorTexture"),b._colorsTexture!==null&&VA.setValue(O,"batchingColorTexture",b._colorsTexture,OA));let he=z.morphAttributes;if((he.position!==void 0||he.normal!==void 0||he.color!==void 0)&&f.update(b,z,ge),(Je||WA.receiveShadow!==b.receiveShadow)&&(WA.receiveShadow=b.receiveShadow,VA.setValue(O,"receiveShadow",b.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&R.environment!==null&&(ie.envMapIntensity.value=R.environmentIntensity),ie.dfgLUT!==void 0&&(ie.dfgLUT.value=x_()),Je){if(VA.setValue(O,"toneMappingExposure",J.toneMappingExposure),WA.needsLights&&_t(ie,be),uA&&V.fog===!0&&BA.refreshFogUniforms(ie,uA),BA.refreshMaterialUniforms(ie,V,EA,mA,c.state.transmissionRenderTarget[Y.id]),WA.needsLights&&WA.numLightProbeGrids>0){let _A=G,Ee=0;for(let Fe of c.state.lightProbeGridArray)Fe.texture!==null&&(_A.textures[Ee]=Fe.texture,_A.min[Ee]=Fe.boundingBox.min,_A.max[Ee]=Fe.boundingBox.max,_A.resolution[Ee]=Fe.resolution,Ee++);for(let Fe in _A)_A[Fe].length=Ee;ie.probesSH.value=_A.textures,ie.probesMin.value=_A.min,ie.probesMax.value=_A.max,ie.probesResolution.value=_A.resolution}rr.upload(O,It(WA),ie,OA)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rr.upload(O,It(WA),ie,OA),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&VA.setValue(O,"center",b.center),VA.setValue(O,"modelViewMatrix",b.modelViewMatrix),VA.setValue(O,"normalMatrix",b.normalMatrix),VA.setValue(O,"modelMatrix",b.matrixWorld),V.uniformsGroups!==void 0){let _A=V.uniformsGroups;for(let Ee=0,Fe=_A.length;Ee<Fe;Ee++){let mt=_A[Ee];cA.update(mt,ge),cA.bind(mt,ge)}}return ge}function _t(Y,R){Y.ambientLightColor.needsUpdate=R,Y.lightProbe.needsUpdate=R,Y.sunLights.needsUpdate=R,Y.sunLightShadows.needsUpdate=R,Y.directionalLights.needsUpdate=R,Y.directionalLightShadows.needsUpdate=R,Y.pointLights.needsUpdate=R,Y.pointLightShadows.needsUpdate=R,Y.spotLights.needsUpdate=R,Y.spotLightShadows.needsUpdate=R,Y.rectAreaLights.needsUpdate=R,Y.hemisphereLights.needsUpdate=R}function $t(Y){return Y.isMeshLambertMaterial||Y.isMeshToonMaterial||Y.isMeshPhongMaterial||Y.isMeshStandardMaterial||Y.isShadowMaterial||Y.isShaderMaterial&&Y.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(Y,R,z){let V=NA.get(Y);V.__autoAllocateDepthBuffer=Y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),NA.get(Y.texture).__webglTexture=R,NA.get(Y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Y,R){let z=NA.get(Y);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(Y,R=0,z=0){x=Y,S=R,U=z;let V=null,b=!1,uA=!1;if(Y){let YA=NA.get(Y);if(YA.__useDefaultFramebuffer!==void 0){HA.bindFramebuffer(O.FRAMEBUFFER,YA.__webglFramebuffer),v.copy(Y.viewport),$.copy(Y.scissor),aA=Y.scissorTest,HA.viewport(v),HA.scissor($),HA.setScissorTest(aA),AA=-1;return}else if(YA.__webglFramebuffer===void 0)OA.setupRenderTarget(Y);else if(YA.__hasExternalTextures)OA.rebindTextures(Y,NA.get(Y.texture).__webglTexture,NA.get(Y.depthTexture).__webglTexture);else if(Y.depthBuffer){let fA=Y.depthTexture;if(YA.__boundDepthTexture!==fA){if(fA!==null&&NA.has(fA)&&(Y.width!==fA.image.width||Y.height!==fA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");OA.setupDepthRenderbuffer(Y)}}let hA=Y.texture;(hA.isData3DTexture||hA.isDataArrayTexture||hA.isCompressedArrayTexture)&&(uA=!0);let MA=NA.get(Y).__webglFramebuffer;Y.isWebGLCubeRenderTarget?(Array.isArray(MA[R])?V=MA[R][z]:V=MA[R],b=!0):Y.samples>0&&OA.useMultisampledRTT(Y)===!1?V=NA.get(Y).__webglMultisampledFramebuffer:Array.isArray(MA)?V=MA[z]:V=MA,v.copy(Y.viewport),$.copy(Y.scissor),aA=Y.scissorTest}else v.copy(gA).multiplyScalar(EA).floor(),$.copy(_).multiplyScalar(EA).floor(),aA=pA;if(z!==0&&(V=K),HA.bindFramebuffer(O.FRAMEBUFFER,V)&&HA.drawBuffers(Y,V),HA.viewport(v),HA.scissor($),HA.setScissorTest(aA),b){let YA=NA.get(Y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+R,YA.__webglTexture,z)}else if(uA){let YA=R;for(let hA=0;hA<Y.textures.length;hA++){let MA=NA.get(Y.textures[hA]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+hA,MA.__webglTexture,z,YA)}}else if(Y!==null&&z!==0){let YA=NA.get(Y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,YA.__webglTexture,z)}AA=-1};function pt(Y){let R=NA.get(Y);return(R.__readFormat!==Y.format||R.__readType!==Y.type)&&(R.__readFormat=Y.format,R.__readType=Y.type,R.__formatReadable=Be.textureFormatReadable(Y.format),R.__typeReadable=Be.textureTypeReadable(Y.type)),R}this.readRenderTargetPixels=function(Y,R,z,V,b,uA,YA,hA=0){if(!(Y&&Y.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let MA=NA.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&YA!==void 0&&(MA=MA[YA],Array.isArray(MA)&&(MA=MA[0])),MA){HA.bindFramebuffer(O.FRAMEBUFFER,MA);try{let fA=Y.textures[hA],kA=fA.format,qA=fA.type;Y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+hA);let KA=pt(fA);if(KA.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(KA.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=Y.width-V&&z>=0&&z<=Y.height-b&&O.readPixels(R,z,V,b,IA.convert(kA),IA.convert(qA),uA)}finally{let fA=x!==null?NA.get(x).__webglFramebuffer:null;HA.bindFramebuffer(O.FRAMEBUFFER,fA)}}},this.readRenderTargetPixelsAsync=async function(Y,R,z,V,b,uA,YA,hA=0){if(!(Y&&Y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let MA=NA.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&YA!==void 0&&(MA=MA[YA],Array.isArray(MA)&&(MA=MA[0])),MA)if(R>=0&&R<=Y.width-V&&z>=0&&z<=Y.height-b){HA.bindFramebuffer(O.FRAMEBUFFER,MA);let fA=Y.textures[hA],kA=fA.format,qA=fA.type;Y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+hA);let KA=pt(fA);if(KA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(KA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let PA=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,PA),O.bufferData(O.PIXEL_PACK_BUFFER,uA.byteLength,O.STREAM_READ),O.readPixels(R,z,V,b,IA.convert(kA),IA.convert(qA),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ne=x!==null?NA.get(x).__webglFramebuffer:null;HA.bindFramebuffer(O.FRAMEBUFFER,ne);let zA=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rd(O,zA,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,PA),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,uA),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(PA),O.deleteSync(zA),uA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Y,R=null,z=0){let V=Math.pow(2,-z),b=Math.floor(Y.image.width*V),uA=Math.floor(Y.image.height*V),YA=R!==null?R.x:0,hA=R!==null?R.y:0;OA.setTexture2D(Y,0),O.copyTexSubImage2D(O.TEXTURE_2D,z,0,0,YA,hA,b,uA),HA.unbindTexture()},this.copyTextureToTexture=function(Y,R,z=null,V=null,b=0,uA=0){let YA,hA,MA,fA,kA,qA,KA,PA,ne,zA=Y.isCompressedTexture?Y.mipmaps[uA]:Y.image;if(z!==null)YA=z.max.x-z.min.x,hA=z.max.y-z.min.y,MA=z.isBox3?z.max.z-z.min.z:1,fA=z.min.x,kA=z.min.y,qA=z.isBox3?z.min.z:0;else{let VA=Math.pow(2,-b);YA=Math.floor(zA.width*VA),hA=Math.floor(zA.height*VA),Y.isDataArrayTexture?MA=zA.depth:Y.isData3DTexture?MA=Math.floor(zA.depth*VA):MA=1,fA=0,kA=0,qA=0}V!==null?(KA=V.x,PA=V.y,ne=V.z):(KA=0,PA=0,ne=0);let jA=IA.convert(R.format),ee=IA.convert(R.type),WA;R.isData3DTexture?(OA.setTexture3D(R,0),WA=O.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(OA.setTexture2DArray(R,0),WA=O.TEXTURE_2D_ARRAY):(OA.setTexture2D(R,0),WA=O.TEXTURE_2D),HA.activeTexture(O.TEXTURE0),HA.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,R.flipY),HA.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),HA.pixelStorei(O.UNPACK_ALIGNMENT,R.unpackAlignment);let ue=HA.getParameter(O.UNPACK_ROW_LENGTH),Ze=HA.getParameter(O.UNPACK_IMAGE_HEIGHT),ye=HA.getParameter(O.UNPACK_SKIP_PIXELS),ge=HA.getParameter(O.UNPACK_SKIP_ROWS),et=HA.getParameter(O.UNPACK_SKIP_IMAGES);HA.pixelStorei(O.UNPACK_ROW_LENGTH,zA.width),HA.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zA.height),HA.pixelStorei(O.UNPACK_SKIP_PIXELS,fA),HA.pixelStorei(O.UNPACK_SKIP_ROWS,kA),HA.pixelStorei(O.UNPACK_SKIP_IMAGES,qA);let Je=Y.isDataArrayTexture||Y.isData3DTexture,be=R.isDataArrayTexture||R.isData3DTexture;if(Y.isDepthTexture){let VA=NA.get(Y),ie=NA.get(R),he=NA.get(VA.__renderTarget),_A=NA.get(ie.__renderTarget);HA.bindFramebuffer(O.READ_FRAMEBUFFER,he.__webglFramebuffer),HA.bindFramebuffer(O.DRAW_FRAMEBUFFER,_A.__webglFramebuffer);for(let Ee=0;Ee<MA;Ee++)Je&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,NA.get(Y).__webglTexture,b,qA+Ee),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,NA.get(R).__webglTexture,uA,ne+Ee)),O.blitFramebuffer(fA,kA,fA+YA,kA+hA,KA,PA,KA+YA,PA+hA,O.DEPTH_BUFFER_BIT,O.NEAREST);HA.bindFramebuffer(O.READ_FRAMEBUFFER,null),HA.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(b!==0||Y.isRenderTargetTexture||NA.has(Y)){let VA=NA.get(Y),ie=NA.get(R);HA.bindFramebuffer(O.READ_FRAMEBUFFER,W),HA.bindFramebuffer(O.DRAW_FRAMEBUFFER,M);for(let he=0;he<MA;he++)Je?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,VA.__webglTexture,b,qA+he):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,VA.__webglTexture,b),be?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.__webglTexture,uA,ne+he):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ie.__webglTexture,uA),b!==0?O.blitFramebuffer(fA,kA,fA+YA,kA+hA,KA,PA,KA+YA,PA+hA,O.COLOR_BUFFER_BIT,O.NEAREST):be?O.copyTexSubImage3D(WA,uA,KA,PA,ne+he,fA,kA,YA,hA):O.copyTexSubImage2D(WA,uA,KA,PA,fA,kA,YA,hA);HA.bindFramebuffer(O.READ_FRAMEBUFFER,null),HA.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else be?Y.isDataTexture||Y.isData3DTexture?O.texSubImage3D(WA,uA,KA,PA,ne,YA,hA,MA,jA,ee,zA.data):R.isCompressedArrayTexture?O.compressedTexSubImage3D(WA,uA,KA,PA,ne,YA,hA,MA,jA,zA.data):O.texSubImage3D(WA,uA,KA,PA,ne,YA,hA,MA,jA,ee,zA):Y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,uA,KA,PA,YA,hA,jA,ee,zA.data):Y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,uA,KA,PA,zA.width,zA.height,jA,zA.data):O.texSubImage2D(O.TEXTURE_2D,uA,KA,PA,YA,hA,jA,ee,zA);HA.pixelStorei(O.UNPACK_ROW_LENGTH,ue),HA.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ze),HA.pixelStorei(O.UNPACK_SKIP_PIXELS,ye),HA.pixelStorei(O.UNPACK_SKIP_ROWS,ge),HA.pixelStorei(O.UNPACK_SKIP_IMAGES,et),uA===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&O.generateMipmap(WA),HA.unbindTexture()},this.initRenderTarget=function(Y){NA.get(Y).__webglFramebuffer===void 0&&OA.setupRenderTarget(Y)},this.initTexture=function(Y){Y.isCubeTexture?OA.setTextureCube(Y,0):Y.isData3DTexture?OA.setTexture3D(Y,0):Y.isDataArrayTexture||Y.isCompressedArrayTexture?OA.setTexture2DArray(Y,0):OA.setTexture2D(Y,0),HA.unbindTexture()},this.resetState=function(){S=0,U=0,x=null,HA.reset(),FA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(A),e.unpackColorSpace=de._getUnpackColorSpace()}},lr=class Vt extends ce{constructor(){let e=Vt.SkyShader,t=new Nn({name:e.name,uniforms:Hl.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:en,depthWrite:!1});super(new ii(1,1,1),t),this.isSky=!0}};lr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new N},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function qe(A){return function(){A|=0,A=A+1831565813|0;let e=Math.imul(A^A>>>15,1|A);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function vf(A,e,t){let B=qe(t),n=new Float32Array(A*e);for(let o=0;o<n.length;o++)n[o]=B();return(o,a)=>{let s=Math.floor(o),r=Math.floor(a),i=o-s,g=a-r,C=(s%A+A)%A,l=(r%e+e)%e,w=(C+1)%A,Q=(l+1)%e,m=i*i*(3-2*i),u=g*g*(3-2*g),I=n[l*A+C],p=n[l*A+w],G=n[Q*A+C],H=n[Q*A+w];return I+(p-I)*m+(G-I)*u+(I-p-G+H)*m*u}}function He(A,e,t,B){let n=[];for(let o=0;o<B;o++)n.push(vf(e<<o,t<<o,A+o*101));return(o,a)=>{let s=0,r=.5,i=0;for(let g=0;g<B;g++)s+=n[g](o*(e<<g),a*(t<<g))*r,i+=r,r*=.5;return s/i}}function cr(A,e){let t=vf(512,512,A);return(B,n)=>t(B/e+1e3,n/e+1e3)}var li=(A,e,t)=>Math.max(e,Math.min(t,A));function Ai(A,e,t){let B=li((t-A)/(e-A),0,1);return B*B*(3-2*B)}function Yl(A,e,t){let B=!1;for(let n=0,o=t.length-1;n<t.length;o=n++){let a=t[n][0],s=t[n][1],r=t[o][0],i=t[o][1];s>e!=i>e&&A<(r-a)*(e-s)/(i-s)+a&&(B=!B)}return B}function Mf(A,e,t,B,n,o){let a=n-t,s=o-B,r=a*a+s*s,i=r?((A-t)*a+(e-B)*s)/r:0;return i=li(i,0,1),Math.hypot(A-(t+i*a),e-(B+i*s))}function Eo(A,e,t){let B=1/0;for(let n=0;n<t.length-1;n++)B=Math.min(B,Mf(A,e,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return B}function gs(A,e,t){let B=1/0;for(let n=0,o=t.length-1;n<t.length;o=n++)B=Math.min(B,Mf(A,e,t[o][0],t[o][1],t[n][0],t[n][1]));return B}var Sf=4;function bf(A){Sf=A}function Rn(A,e){let t=document.createElement("canvas");return t.width=A,t.height=e,t}function ci(A,e=!0){let t=new Yr(A);return t.wrapS=t.wrapT=Hs,t.colorSpace=e?fn:Zn,t.anisotropy=Sf,t.needsUpdate=!0,t}function hi(A,e,t,B){let n=Rn(e,t),o=n.getContext("2d"),a=o.createImageData(e,t),s=a.data;for(let r=0;r<t;r++){let i=(r-1+t)%t*e,g=(r+1)%t*e,C=r*e;for(let l=0;l<e;l++){let w=(l-1+e)%e,Q=(l+1)%e,m=(A[C+Q]-A[C+w])*B,u=(A[g+l]-A[i+l])*B,I=-m,p=u,G=1,H=Math.hypot(I,p,G);I/=H,p/=H,G/=H;let c=(C+l)*4;s[c]=(I*.5+.5)*255,s[c+1]=(p*.5+.5)*255,s[c+2]=(G*.5+.5)*255,s[c+3]=255}}return o.putImageData(a,0,0),ci(n,!1)}function To(A,e,t){let B=Rn(e,t),n=B.getContext("2d"),o=n.createImageData(e,t),a=o.data;for(let s=0,r=e*t;s<r;s++)a[s*4]=li(A[s*3],0,255),a[s*4+1]=li(A[s*3+1],0,255),a[s*4+2]=li(A[s*3+2],0,255),a[s*4+3]=255;return n.putImageData(o,0,0),{canvas:B,tex:ci(B,!0)}}function Ef(A,e,t,B,n,o,a){for(let s=0;s<o;s++){let r=n()*t,i=n()*B,g=.8+n()*a,C=g*(.45+n()*.6);for(let l=Math.floor(i-C-1);l<=i+C+1;l++)for(let w=Math.floor(r-g-1);w<=r+g+1;w++){let Q=((w-r)/g)**2+((l-i)/C)**2;if(Q>1)continue;let m=(w%t+t)%t,u=(l%B+B)%B,I=u*t+m,p=1-(1-Q)*.75;A[I]*=p,e[I*3]*=.6+.4*p,e[I*3+1]*=.6+.4*p,e[I*3+2]*=.6+.4*p}}}function Zl(A){let{W:e=512,H:t=512,sizeU:B=4,sizeV:n=4,courseH:o=.8,minLen:a=1.2,maxLen:s=2.4,base:r=[218,206,182],vary:i=.07,seed:g=1,joint:C=.012,jointCol:l=[150,140,122],pits:w=0,pitR:Q=3,veins:m=0,bands:u=0,nStr:I=5,bevel:p=.03,grain:G=.05,macro:H=.18}=A,c=qe(g),h=Math.max(1,Math.round(n/o)),E=n/h,d=[];for(let S=0;S<h;S++){let U=[],x=0;for(;x<B;){let eA=a+c()*(s-a);U.push(eA),x+=eA}let AA=B/x,k=c()*B,v=[],$=[],aA=[],T=0;for(let eA of U)v.push(T),T+=eA*AA,$.push(T),aA.push((c()-.5)*2*i);d.push({off:k,starts:v,ends:$,tones:aA})}let J=He(g+7,4,4,5),X=He(g+13,32,32,2),D=He(g+29,2,16,3),K=He(g+41,3,3,4),W=new Float32Array(e*t),M=new Float32Array(e*t*3);for(let S=0;S<t;S++){let U=S/t*n,x=S/t,AA=Math.min(h-1,Math.floor(U/E)),k=U-AA*E,v=Math.min(k,E-k),$=d[AA];for(let aA=0;aA<e;aA++){let T=aA/e*B,eA=aA/e,QA=(T-$.off)%B;QA<0&&(QA+=B);let mA=0;for(;mA<$.starts.length-1&&QA>=$.ends[mA];)mA++;let EA=Math.min(QA-$.starts[mA],$.ends[mA]-QA),L=Math.min(v,EA),oA=J(eA,x),gA=X(eA,x),_=S*e+aA;if(L<C/2){W[_]=0;let pA=.85+gA*.3;M[_*3]=l[0]*pA,M[_*3+1]=l[1]*pA,M[_*3+2]=l[2]*pA}else{W[_]=Ai(C/2,C/2+p,L)*(.82+.18*oA);let pA=$.tones[mA]+(oA-.5)*H+(gA-.5)*G*2;u&&(pA+=(D(eA,x)-.5)*u);let P=r[0]*(1+pA),tA=r[1]*(1+pA),nA=r[2]*(1+pA);if(m){let lA=Math.abs(Math.sin((eA*3+x*2+K(eA,x)*2.2)*Math.PI*2));if(lA<m){let wA=.82+.18*(lA/m);P*=wA,tA*=wA,nA*=wA*1.01}}M[_*3]=P,M[_*3+1]=tA,M[_*3+2]=nA}}}return w&&Ef(W,M,e,t,c,w,Q),{map:To(M,e,t).tex,normal:hi(W,e,t,I),sizeU:B,sizeV:n}}function Tf({W:A=512,H:e=512,size:t=4,cells:B=7,seed:n=3}={}){let o=qe(n),a=[];for(let C=0;C<B;C++)for(let l=0;l<B;l++)a.push([(l+.15+o()*.7)/B,(C+.15+o()*.7)/B,(o()-.5)*.28]);let s=He(n+5,8,8,4),r=He(n+9,64,64,1),i=new Float32Array(A*e),g=new Float32Array(A*e*3);for(let C=0;C<e;C++){let l=C/e,w=Math.floor(l*B);for(let Q=0;Q<A;Q++){let m=Q/A,u=Math.floor(m*B),I=9,p=9,G=0;for(let d=-1;d<=1;d++)for(let J=-1;J<=1;J++){let X=u+J,D=w+d,K=(X%B+B)%B,W=(D%B+B)%B,M=a[W*B+K],S=M[0]+(X-K)/B,U=M[1]+(D-W)/B,x=Math.hypot((m-S)*t,(l-U)*t);x<I?(p=I,I=x,G=W*B+K):x<p&&(p=x)}let H=p-I,c=C*A+Q,h=s(m,l),E=r(m,l);if(H<.035){i[c]=0;let d=.85+.3*h;g[c*3]=120*d,g[c*3+1]=108*d,g[c*3+2]=90*d}else{i[c]=Ai(.035,.16,H)*(.85+.15*h);let d=1+a[G][2]+(h-.5)*.25+(E-.5)*.12+Ai(.08,.3,H)*.1;g[c*3]=104*d,g[c*3+1]=99*d,g[c*3+2]=92*d}}}return{map:To(g,A,e).tex,normal:hi(i,A,e,2.5),sizeU:t,sizeV:t}}function Jl({W:A=512,H:e=512,size:t=6,seed:B=11,kind:n="sand"}={}){let o=He(B,4,4,5),a=He(B+3,32,32,3),s=He(B+8,128,128,1),r=qe(B+99),i=new Float32Array(A*e),g=new Float32Array(A*e*3);for(let C=0;C<e;C++)for(let l=0;l<A;l++){let w=l/A,Q=C/e,m=C*A+l,u=o(w,Q),I=a(w,Q),p=s(w,Q),G,H,c;if(n==="sand"){let h=.9+(u-.5)*.22+(I-.5)*.12+(p-.5)*.18;G=216*h,H=190*h,c=142*h,i[m]=u*.4+I*.3+p*.3}else{let h=Ai(.35,.7,u+(I-.5)*.4),E=.85+(p-.5)*.35+(I-.5)*.15;G=(104+64*h)*E,H=(114+34*h)*E,c=(58+38*h)*E,i[m]=p*.6+I*.4}g[m*3]=G,g[m*3+1]=H,g[m*3+2]=c}return n==="sand"&&Ef(i,g,A,e,r,60,1.5),{map:To(g,A,e).tex,normal:hi(i,A,e,n==="sand"?2.5:3),sizeU:t,sizeV:t}}function wf({W:A=256,H:e=256,size:t=2,seed:B=21}={}){let n=qe(B),o=.42,a=.5,s=Math.round(t/o),r=Math.round(t/a),i=t/s,g=t/r,C=[];for(let u=0;u<s*r*2;u++)C.push((n()-.5)*.3);let l=He(B+2,4,4,4),w=He(B+5,32,32,2),Q=new Float32Array(A*e),m=new Float32Array(A*e*3);for(let u=0;u<e;u++)for(let I=0;I<A;I++){let p=I/A*t,G=u/e*t,H=I/A,c=u/e,h=u*A+I,E=Math.floor(p/i),d=Math.floor(G/g),J=(p-E*i)/i,X=(G-d*g)/g,D=l(H,c),K=w(H,c),W,M;if(J>.74){let S=(J-.74)/.26;W=.55+.45*Math.sin(Math.PI*S),M=1+C[(d*s+E)*2+1]-.05+(S<.15||S>.85?-.2:0)}else W=.15+.25*X,M=1+C[(d*s+E)*2]-(X<.06?.35:0)-(J>.68?.25*((J-.68)/.06):0);M+=(D-.5)*.3+(K-.5)*.12,Q[h]=W,m[h*3]=170*M,m[h*3+1]=86*M,m[h*3+2]=54*M}return{map:To(m,A,e).tex,normal:hi(Q,A,e,6),sizeU:t,sizeV:t}}function Af({W:A=256,H:e=256,size:t=2,seed:B=31}={}){let n=qe(B),o=He(B,2,24,4),a=He(B+4,8,8,3),s=new Float32Array(A*e),r=new Float32Array(A*e*3),i=.25,g=Math.round(t/i),C=[];for(let l=0;l<g;l++)C.push((n()-.5)*.25);for(let l=0;l<e;l++)for(let w=0;w<A;w++){let Q=w/A,m=l/e,u=l*A+w,I=Math.floor(m*g),p=m*g-I,G=o(Q,m),H=a(Q,m),c=Math.abs(Math.sin((Q*6+G*3)*Math.PI*2)),h=1+C[I]+(G-.5)*.3+(H-.5)*.15-(c<.12?.12:0),E=.8+G*.2;(p<.05||p>.95)&&(h*=.55,E=0),s[u]=E,r[u*3]=132*h,r[u*3+1]=90*h,r[u*3+2]=56*h}return{map:To(r,A,e).tex,normal:hi(s,A,e,3),sizeU:t,sizeV:t}}function __(A,e,t,B,n,o,a){let s=Rn(A,e),r=s.getContext("2d");t(r);let i=Rn(A,e),g=i.getContext("2d");B(g);let C=r.getImageData(0,0,A,e),l=C.data,w=g.getImageData(0,0,A,e).data,Q=He(o,4,4,4),m=He(o+3,32,32,2),u=He(o+7,16,2,3),I=new Float32Array(A*e);for(let p=0;p<e;p++)for(let G=0;G<A;G++){let H=p*A+G,c=G/A,h=p/e,E=1+(Q(c,h)-.5)*n+(m(c,h)-.5)*n*.5-Math.max(0,u(c,h)-.6)*n;l[H*4]*=E,l[H*4+1]*=E,l[H*4+2]*=E,I[H]=w[H*4]/255+(m(c,h)-.5)*.05}return r.putImageData(C,0,0),{map:ci(s,!0),normal:hi(I,A,e,a)}}function Rf(){let A=64.24242424242425,e=B=>212-B*A,t=__(256,212,B=>{B.fillStyle="rgb(236,228,212)",B.fillRect(0,0,256,212),B.fillStyle="rgb(206,196,178)",B.fillRect(0,0,256,.16*A),B.fillStyle="rgb(226,216,196)",B.fillRect(1.47*64,e(2.3),1.06*64,1.32*A),B.fillStyle="rgb(40,32,26)",B.fillRect(1.56*64,e(2.2),.88*64,1.12*A),B.fillStyle="rgb(112,72,42)",B.fillRect(1.12*64,e(2.2),.4*64,1.12*A),B.fillRect(2.48*64,e(2.2),.4*64,1.12*A),B.fillStyle="rgb(84,54,30)";for(let n=0;n<3;n++)B.fillRect((1.16+n*.12)*64,e(2.18),2,1.08*A),B.fillRect((2.52+n*.12)*64,e(2.18),2,1.08*A);B.fillStyle="rgb(210,198,178)",B.fillRect(1.4*64,e(1.08),1.2*64,.1*A)},B=>{B.fillStyle="rgb(150,150,150)",B.fillRect(0,0,256,212),B.fillStyle="rgb(200,200,200)",B.fillRect(0,0,256,.16*A),B.fillStyle="rgb(190,190,190)",B.fillRect(1.47*64,e(2.3),1.06*64,1.32*A),B.fillStyle="rgb(0,0,0)",B.fillRect(1.56*64,e(2.2),.88*64,1.12*A),B.fillStyle="rgb(175,175,175)",B.fillRect(1.12*64,e(2.2),.4*64,1.12*A),B.fillRect(2.48*64,e(2.2),.4*64,1.12*A),B.fillStyle="rgb(230,230,230)",B.fillRect(1.4*64,e(1.08),1.2*64,.1*A)},.2,51,3);return t.sizeU=4,t.sizeV=3.3,t}function Cf(){let A=63.888888888888886,e=n=>230-n*A,t=n=>{n.beginPath(),n.moveTo(.75*64,e(0)),n.lineTo(.75*64,e(2.2)),n.arc(128,e(2.2),1.25*64,Math.PI,0),n.lineTo(3.25*64,e(0)),n.closePath()},B=Kl(256,230,4,3.6,91,n=>{n.fillStyle="rgb(222,212,192)",n.fillRect(0,0,256,.25*A),n.strokeStyle="rgb(214,204,184)",n.lineWidth=.22*64,n.beginPath(),n.arc(128,e(2.2),1.36*64,Math.PI,0),n.stroke(),n.fillStyle="rgb(34,27,22)",t(n),n.fill(),n.fillStyle="rgb(96,64,38)",n.fillRect(.82*64,e(1),2.36*64,.12*A),n.fillStyle="rgb(132,92,52)",n.fillRect(.8*64,e(.95),2.4*64,.95*A)},n=>{n.fillStyle="rgb(255,255,255)",n.fillRect(0,0,256,.25*A),n.fillStyle="rgb(0,0,0)",t(n),n.fill(),n.fillStyle="rgb(140,140,140)",n.fillRect(.8*64,e(.95),2.4*64,.95*A)},3);return B.sizeU=4,B.sizeV=3.6,B}function y_(A,e,t,B,n){let o=qe(n),a=.066,s=Math.round(B/a),r=B/s,i=[];for(let l=0;l<s;l++){let w=[],Q=0;for(;Q<t;){let H=.26+o()*.2;w.push(H),Q+=H}let m=t/Q,u=0,I=[],p=[],G=[];for(let H of w)I.push(u),u+=H*m,p.push(u),G.push((o()-.5)*.26);i.push({off:o()*t,st:I,en:p,to:G})}let g=He(n+3,4,4,4),C=new Float32Array(A*e*4);for(let l=0;l<e;l++){let w=l/e*B,Q=Math.min(s-1,Math.floor(w/r)),m=w-Q*r,u=i[Q];for(let I=0;I<A;I++){let p=(I/A*t-u.off)%t;p<0&&(p+=t);let G=0;for(;G<u.st.length-1&&p>=u.en[G];)G++;let H=m<.019||Math.min(p-u.st[G],u.en[G]-p)<.009,c=g(I/A,l/e),h=(l*A+I)*4;if(H){let E=.9+c*.2;C[h]=196*E,C[h+1]=184*E,C[h+2]=166*E,C[h+3]=.2}else{let E=1+u.to[G]+(c-.5)*.25;C[h]=178*E,C[h+1]=98*E,C[h+2]=64*E,C[h+3]=.75}}}return C}function Kl(A,e,t,B,n,o,a,s){let r=y_(A,e,t,B,n),i=Rn(A,e),g=i.getContext("2d"),C=g.createImageData(A,e);for(let I=0;I<A*e;I++)C.data[I*4]=r[I*4],C.data[I*4+1]=r[I*4+1],C.data[I*4+2]=r[I*4+2],C.data[I*4+3]=255;g.putImageData(C,0,0),o(g);let l=Rn(A,e),w=l.getContext("2d"),Q=w.createImageData(A,e);for(let I=0;I<A*e;I++){let p=r[I*4+3]*255;Q.data[I*4]=p,Q.data[I*4+1]=p,Q.data[I*4+2]=p,Q.data[I*4+3]=255}w.putImageData(Q,0,0),a(w);let m=w.getImageData(0,0,A,e).data,u=new Float32Array(A*e);for(let I=0;I<A*e;I++)u[I]=m[I*4]/255;return{map:ci(i,!0),normal:hi(u,A,e,s)}}function If(){let A=Kl(512,512,2,2.112,61,()=>{},()=>{},2.5);return A.sizeU=2,A.sizeV=2.112,A}function Pf(){let A=64.24242424242425,e=n=>212-n*A,t=n=>{n.beginPath(),n.moveTo(1.5*64,e(.9)),n.lineTo(1.5*64,e(1.95)),n.arc(128,e(1.95),.5*64,Math.PI,0),n.lineTo(2.5*64,e(.9)),n.closePath()},B=Kl(256,212,4,3.3,71,n=>{n.strokeStyle="rgb(150,78,50)",n.lineWidth=.16*64,n.beginPath(),n.arc(128,e(1.95),.58*64,Math.PI,0),n.stroke(),n.fillStyle="rgb(36,30,26)",t(n),n.fill(),n.fillStyle="rgb(214,204,186)",n.fillRect(1.4*64,e(.92),1.2*64,.1*A),n.fillStyle="rgb(206,196,178)",n.fillRect(0,0,256,.1*A)},n=>{n.fillStyle="rgb(0,0,0)",t(n),n.fill(),n.fillStyle="rgb(255,255,255)",n.fillRect(1.4*64,e(.92),1.2*64,.1*A),n.fillRect(0,0,256,.1*A)},3);return B.sizeU=4,B.sizeV=3.3,B}function Lf(){let A=B=>320-B*32,e=B=>{B.beginPath(),B.moveTo(60.8,A(1.2)),B.lineTo(60.8,A(5.6)),B.arc(128,A(5.6),67.2,Math.PI,0),B.lineTo(195.2,A(1.2)),B.closePath()},t=Kl(256,320,8,10,81,B=>{B.fillStyle="rgba(226,214,192,0.92)",B.fillRect(0,0,28.8,320),B.fillRect(227.2,0,28.8,320),B.fillStyle="rgb(218,206,184)",B.fillRect(0,0,256,17.6),B.fillRect(0,A(1.2),256,9.6),B.strokeStyle="rgb(214,202,180)",B.lineWidth=11.2,B.beginPath(),B.arc(128,A(5.6),73.6,Math.PI,0),B.stroke(),B.fillStyle="rgb(70,50,40)",e(B),B.fill(),B.fillStyle="rgba(30,22,18,0.55)",B.fillRect(60.8,A(5.6),134.4,140.8)},B=>{B.fillStyle="rgb(230,230,230)",B.fillRect(0,0,28.8,320),B.fillRect(227.2,0,28.8,320),B.fillStyle="rgb(255,255,255)",B.fillRect(0,0,256,17.6),B.fillRect(0,A(1.2),256,9.6),B.strokeStyle="rgb(240,240,240)",B.lineWidth=11.2,B.beginPath(),B.arc(128,A(5.6),73.6,Math.PI,0),B.stroke(),B.fillStyle="rgb(0,0,0)",e(B),B.fill()},4);return t.sizeU=8,t.sizeV=10,t}function Df(){let A=He(301,4,4,5),e=new Float32Array(256*256);for(let t=0;t<256;t++)for(let B=0;B<256;B++)e[t*256+B]=A(B/256,t/256);return hi(e,256,256,14)}function Nf(){let A=new Float32Array(256);for(let e=0;e<64;e++){let t=e/64,B=1;if(t>.12&&t<.88){let n=(t-.5)/.38;B=1-Math.sqrt(Math.max(0,1-n*n))*.9-.1}for(let n=0;n<4;n++)A[n*64+e]=B}return hi(A,64,4,7)}function Uf(A=91){let e=qe(A),t=Rn(512,256),B=t.getContext("2d");B.fillStyle="rgb(60,60,60)",B.fillRect(0,0,512,256);let n=(s,r,i,g,C)=>{let l=B.createRadialGradient(s,r,0,s,r,Math.max(i,g));l.addColorStop(0,`rgba(255,255,255,${C})`),l.addColorStop(1,"rgba(255,255,255,0)"),B.fillStyle=l,B.save(),B.translate(s,r),B.scale(i/Math.max(i,g),g/Math.max(i,g)),B.translate(-s,-r),B.beginPath(),B.arc(s,r,Math.max(i,g),0,Math.PI*2),B.fill(),B.restore()};for(let s=0;s<16;s++){let r=16+s*31+(e()-.5)*14,i=.8+e()*.35;n(r,150,13*i,64*i,.75),n(r+(e()-.5)*6,70-8*i,10*i,10*i,.9),n(r+(e()-.5)*20,120,18*i,9*i,.5),e()>.6&&n(r+10,205,26,14,.6)}B.fillStyle="rgb(255,255,255)",B.fillRect(0,0,512,10),B.fillRect(0,246,512,10);let o=B.getImageData(0,0,512,256).data,a=new Float32Array(512*256);for(let s=0;s<512*256;s++)a[s]=o[s*4]/255;return hi(a,512,256,5)}function Ff(){let A=Rn(256,16),e=A.getContext("2d");return e.fillStyle="rgb(236,226,200)",e.fillRect(0,0,256/2,16),e.fillStyle="rgb(170,70,44)",e.fillRect(256/2,0,256/2,16),e.fillStyle="rgba(80,50,30,0.35)",e.fillRect(0,0,3,16),e.fillRect(256/2,0,3,16),ci(A,!0)}function Of(){let A=He(401,32,2,3),e=Rn(128,256),t=e.getContext("2d"),B=t.createImageData(128,256);for(let n=0;n<256;n++)for(let o=0;o<128;o++){let a=Ai(.35,.8,A(o/128,n/256))*255,s=(n*128+o)*4;B.data[s]=B.data[s+1]=B.data[s+2]=a,B.data[s+3]=255}return t.putImageData(B,0,0),ci(e,!1)}var hr='"Cinzel", "Trajan Pro", "Times New Roman", serif';function zh(A,{W:e=1024,H:t=620,bg:B="rgb(232,226,214)",ink:n="rgb(92,70,38)"}={}){let o=Rn(e,t),a=o.getContext("2d");a.fillStyle=B,a.fillRect(0,0,e,t),a.strokeStyle="rgba(120,108,90,0.6)",a.lineWidth=10,a.strokeRect(14,14,e-28,t-28),a.textAlign="center",a.textBaseline="middle";let s=(t-70)/A.length;return A.forEach((r,i)=>{let g=Math.min(s*.72,70);for(a.font=`600 ${g}px ${hr}`;a.measureText(r).width>e-80&&g>10;)g-=2,a.font=`600 ${g}px ${hr}`;let C=35+s*(i+.5);a.fillStyle="rgba(40,30,20,0.35)",a.fillText(r,e/2+2,C+3),a.fillStyle=n,a.fillText(r,e/2,C)}),ci(o,!0)}function v_(A){let e=[[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],t="";for(let[B,n]of e)for(;A>=B;)t+=n,A-=B;return t}function Bf(A){let e=Math.ceil(A/8),t=256,B=88,n=Rn(8*t,e*B),o=n.getContext("2d");o.textAlign="center",o.textBaseline="middle";for(let s=0;s<A;s++){let r=v_(s+1),i=s%8*t+t/2,g=Math.floor(s/8)*B+B/2,C=64;for(o.font=`700 ${C}px ${hr}`;o.measureText(r).width>t-20;)C-=2,o.font=`700 ${C}px ${hr}`;o.fillStyle="rgba(255,245,225,0.5)",o.fillText(r,i+1.5,g+2),o.fillStyle="rgba(70,52,36,0.95)",o.fillText(r,i,g)}let a=ci(n,!0);return a.wrapS=a.wrapT=bn,{tex:a,cols:8,rows:e}}function kh(A=!1){let e=Rn(128,128),t=e.getContext("2d"),B=t.createRadialGradient(128*.42,128*.38,4,128/2,128/2,128*.46);A?(B.addColorStop(0,"#f6f0e2"),B.addColorStop(1,"#b9ab8b")):(B.addColorStop(0,"#ffe7a3"),B.addColorStop(.6,"#e0a93a"),B.addColorStop(1,"#a8741c")),t.fillStyle="rgba(40,20,10,0.55)",t.beginPath(),t.arc(128/2,128/2+3,128*.46,0,Math.PI*2),t.fill(),t.fillStyle=B,t.beginPath(),t.arc(128/2,128/2,128*.44,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#5a2a12",t.stroke(),t.fillStyle="#5a2a12",t.beginPath(),t.moveTo(128*.28,128*.42),t.lineTo(128*.5,128*.27),t.lineTo(128*.72,128*.42),t.closePath(),t.fill(),t.fillRect(128*.28,128*.44,128*.44,128*.05);for(let o=0;o<4;o++)t.fillRect(128*(.31+o*.11),128*.5,128*.05,128*.2);t.fillRect(128*.26,128*.71,128*.48,128*.06),A&&(t.strokeStyle="#2f6b2a",t.lineWidth=9,t.beginPath(),t.moveTo(128*.62,128*.78),t.lineTo(128*.72,128*.88),t.lineTo(128*.9,128*.66),t.stroke());let n=ci(e,!0);return n.wrapS=n.wrapT=bn,n}function zf(A,e){let t=Rn(512,200),B=t.getContext("2d");return B.fillStyle="rgb(120,80,48)",B.fillRect(0,0,512,200),B.strokeStyle="rgb(70,44,24)",B.lineWidth=10,B.strokeRect(5,5,502,190),B.fillStyle="rgb(246,236,210)",B.textAlign="center",B.textBaseline="middle",B.font=`700 58px ${hr}`,B.fillText(A,512/2-20,78),B.font=`600 30px ${hr}`,B.fillText(e,512/2-20,145),B.beginPath(),B.moveTo(442,60),B.lineTo(482,100),B.lineTo(442,140),B.closePath(),B.fill(),ci(t,!0)}function Hf(A,e=!1){let t=A[0].index!==null,B=new Set(Object.keys(A[0].attributes)),n=new Set(Object.keys(A[0].morphAttributes)),o={},a={},s=A[0].morphTargetsRelative,r=new xe;r.morphTargetsRelative=s;let i=0;for(let g=0;g<A.length;++g){let C=A[g],l=0,w=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let Q in C.attributes){if(!B.has(Q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+Q+'" attribute exists among all geometries, or in none of them.'),null;o[Q]===void 0&&(o[Q]=[]),o[Q].push(C.attributes[Q]),l++}if(l!==B.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(s!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let Q in C.morphAttributes){if(!n.has(Q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[Q].length!==A[0].morphAttributes[Q].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+Q+'" morph attribute.'),null;a[Q]===void 0&&(a[Q]=[]),a[Q].push(C.morphAttributes[Q]),w++}if(w!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(e){let Q;if(t)Q=C.index.count;else if(C.attributes.position!==void 0)Q=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;r.addGroup(i,Q,g),i+=Q}}if(t){let g=0,C=[];for(let l=0;l<A.length;++l){let w=A[l].index;for(let Q=0;Q<w.count;++Q)C.push(w.getX(Q)+g);g+=A[l].attributes.position.count}r.setIndex(C)}for(let g in o){let C=kf(o[g]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;r.setAttribute(g,C)}for(let g in a){let C=a[g][0].length;if(C!==0){r.morphAttributes=r.morphAttributes||{},r.morphAttributes[g]=[];for(let l=0;l<C;++l){let w=[];for(let m=0;m<a[g].length;++m)w.push(a[g][m][l]);let Q=kf(w);if(!Q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;r.morphAttributes[g].push(Q)}}}return r}function kf(A){let e,t,B,n=-1,o=0;for(let i=0;i<A.length;++i){let g=A[i];if(e===void 0&&(e=g.array.constructor),e!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=g.itemSize),t!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(B===void 0&&(B=g.normalized),B!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=g.gpuType),n!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=g.count*t}let a=new e(o),s=new De(a,t,B),r=0;for(let i=0;i<A.length;++i){let g=A[i];if(g.isInterleavedBufferAttribute){let C=r/t;for(let l=0,w=g.count;l<w;l++)for(let Q=0;Q<t;Q++){let m=g.getComponent(l,Q);s.setComponent(l+C,Q,m)}}else a.set(g.array,r);r+=g.count*t}return n!==void 0&&(s.gpuType=n),s}var yn=94,vn=78,xs=41.5,Ki=24,_s=1/53.25,Ri=A=>[xs+(yn-xs)*A,Ki+(vn-Ki)*A];function $l(A,e,t=4096){let B=new Float64Array(t+1),n=new Float64Array(t+1),o=0,a=A,s=0;for(let i=0;i<=t;i++){let g=i/t*Math.PI*2,C=A*Math.cos(g),l=e*Math.sin(g);i>0&&(o+=Math.hypot(C-a,l-s)),B[i]=g,n[i]=o,a=C,s=l}let r=o;return{total:r,tAt(i){i=(i%r+r)%r;let g=0,C=t;for(;C-g>1;){let w=g+C>>1;n[w]<i?g=w:C=w}let l=(i-n[g])/(n[C]-n[g]||1);return B[g]+(B[C]-B[g])*l},lenAt(i){i=(i%(Math.PI*2)+Math.PI*2)%(Math.PI*2);let g=i/(Math.PI*2)*t,C=Math.min(t-1,Math.floor(g));return n[C]+(n[C+1]-n[C])*(g-C)}}}function xn(A,e,t,B,n,o=1,a=1,s=1){let r=Math.cos(A),i=Math.sin(A),g=-e*i,C=t*r,l=Math.hypot(g,C);g/=l,C/=l;let w=t*r,Q=e*i,m=Math.hypot(w,Q);w/=m,Q/=m;let u=new jt;return u.set(-g*o,0,w*s,e*r+w*B,0,a,0,n,-C*o,0,Q*s,t*i+Q*B,0,0,0,1),u}function S_(A,e){for(let[t,B]of e){let n=((A-t)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;if(Math.abs(n)<B)return!0}return!1}function cn(A,e={}){let{t0:t=0,t1:B=Math.PI*2,seg:n=320,flip:o=!1,axes:a=Ri,gaps:s=null,gapSegs:r=null,colorFn:i=null,uMode:g="len",uScale:C=1,cx:l=0,cz:w=0,sm:Q=1/_s}=e,m=[];for(let h=0;h<=n;h++)m.push(t+(B-t)*h/n);if(s){for(let[h,E]of s)for(let d of[h-E,h+E])for(let J=-1;J<=1;J++){let X=d+J*Math.PI*2;X>t&&X<B&&m.push(X)}m.sort((h,E)=>h-E),m=m.filter((h,E)=>E===0||h-m[E-1]>1e-6)}let u=[],I=[],p=[],G=[],H=0;for(let h=0;h<A.length-1;h++){let[E,d]=A[h],[J,X]=A[h+1],D=Math.hypot((J-E)*Q,X-d),K=s&&(!r||r.includes(h)),W=u.length/3,[M,S]=a(E),[U,x]=a(J),AA=i?i(E,d):[1,1,1],k=i?i(J,X):[1,1,1];e.segColorFn&&(AA=k=e.segColorFn(h,E,d,J,X));let v=0,$=0,aA=0,T=0,eA=0,QA=0;for(let mA=0;mA<m.length;mA++){let EA=m[mA],L=Math.cos(EA),oA=Math.sin(EA),gA=l+M*L,_=w+S*oA,pA=l+U*L,P=w+x*oA;mA>0&&(v+=Math.hypot(gA-aA,_-T),$+=Math.hypot(pA-eA,P-QA)),aA=gA,T=_,eA=pA,QA=P,u.push(gA,d,_,pA,X,P),g==="t"?I.push((EA-t)*C,H,(EA-t)*C,H+D):I.push(v,H,$,H+D),p.push(AA[0],AA[1],AA[2],k[0],k[1],k[2])}for(let mA=0;mA<m.length-1;mA++){if(K&&S_((m[mA]+m[mA+1])/2,s))continue;let EA=W+mA*2,L=EA+1,oA=EA+2,gA=EA+3;o?G.push(EA,oA,L,L,oA,gA):G.push(EA,L,oA,L,gA,oA)}H+=D}let c=new xe;return c.setAttribute("position",new kt(u,3)),c.setAttribute("uv",new kt(I,2)),c.setAttribute("color",new kt(p,3)),c.setIndex(G),c.computeVertexNormals(),c}function b_(A,e=!1){let t=A.index?A.toNonIndexed():A.clone();for(let B of Object.keys(t.attributes))!["position","normal","uv"].includes(B)&&!(e&&B==="color")&&t.deleteAttribute(B);return t.attributes.uv||t.setAttribute("uv",new kt(new Float32Array(t.attributes.position.count*2),2)),t.clearGroups(),t}function te(A){return Hf(A.map(e=>b_(e)),!1)}var pe=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}get count(){return this.p.length/3}quad(A,e,t,B,n,o=[1,1,1],a=null){let s=[e[0]-A[0],e[1]-A[1],e[2]-A[2]],r=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],i=s[1]*r[2]-s[2]*r[1],g=s[2]*r[0]-s[0]*r[2],C=s[0]*r[1]-s[1]*r[0],l=Math.hypot(i,g,C)||1;i/=l,g/=l,C/=l;let w=this.count,Q=a||o,m=[A,e,t,B],u=[o,o,Q,Q];for(let I=0;I<4;I++)this.p.push(m[I][0],m[I][1],m[I][2]),this.n.push(i,g,C),this.u.push(n[I*2],n[I*2+1]),this.c.push(u[I][0],u[I][1],u[I][2]);this.i.push(w,w+1,w+2,w,w+2,w+3)}tri(A,e,t,B,n=[1,1,1]){let o=[e[0]-A[0],e[1]-A[1],e[2]-A[2]],a=[t[0]-A[0],t[1]-A[1],t[2]-A[2]],s=o[1]*a[2]-o[2]*a[1],r=o[2]*a[0]-o[0]*a[2],i=o[0]*a[1]-o[1]*a[0],g=Math.hypot(s,r,i)||1;s/=g,r/=g,i/=g;let C=this.count;for(let[l,w]of[A,e,t].entries())this.p.push(w[0],w[1],w[2]),this.n.push(s,r,i),this.u.push(B[l*2],B[l*2+1]),this.c.push(n[0],n[1],n[2]);this.i.push(C,C+1,C+2)}box(A,e,t,B,n,o,a=0,s={}){let{top:r=!0,bottom:i=!1,sides:g=[1,1,1,1],col:C=[1,1,1],colTop:l=null,u0:w=0,v0:Q=0}=s,m=Math.cos(a),u=Math.sin(a),I=e+n,p=B/2,G=o/2,H=(d,J,X)=>[A+d*m+X*u,J,t-d*u+X*m],c=l||C,h=Q,E=Q+n;g[0]&&this.quad(H(-p,e,G),H(p,e,G),H(p,I,G),H(-p,I,G),[w,h,w+B,h,w+B,E,w,E],C,c),g[1]&&this.quad(H(p,e,-G),H(-p,e,-G),H(-p,I,-G),H(p,I,-G),[w,h,w+B,h,w+B,E,w,E],C,c),g[2]&&this.quad(H(p,e,G),H(p,e,-G),H(p,I,-G),H(p,I,G),[w,h,w+o,h,w+o,E,w,E],C,c),g[3]&&this.quad(H(-p,e,-G),H(-p,e,G),H(-p,I,G),H(-p,I,-G),[w,h,w+o,h,w+o,E,w,E],C,c),r&&this.quad(H(-p,I,G),H(p,I,G),H(p,I,-G),H(-p,I,-G),[0,0,B,0,B,o,0,o],c,c),i&&this.quad(H(-p,e,-G),H(p,e,-G),H(p,e,G),H(-p,e,G),[0,0,B,0,B,o,0,o],C,C)}roof(A,e,t,B,n,o,a=0,s=.6,r=[1,1,1]){let i=Math.cos(a),g=Math.sin(a),C=(I,p,G)=>[A+I*i+G*g,p,t-I*g+G*i],l=B/2+s,w=n/2+s,Q=e+o,m=e-o*s/(n/2),u=Math.hypot(w,Q-m);this.quad(C(-l,m,w),C(l,m,w),C(l,Q,0),C(-l,Q,0),[0,0,2*l,0,2*l,u,0,u],r),this.quad(C(l,m,-w),C(-l,m,-w),C(-l,Q,0),C(l,Q,0),[0,0,2*l,0,2*l,u,0,u],r)}hipRoof(A,e,t,B,n,o,a=0,s=.6,r=[1,1,1]){if(B<n)return this.hipRoof(A,e,t,n,B,o,a+Math.PI/2,s,r);let i=Math.cos(a),g=Math.sin(a),C=(p,G,H)=>[A+p*i+H*g,G,t-p*g+H*i],l=B/2+s,w=n/2+s,Q=(B-n)/2,m=e+o,u=e-o*s/(n/2),I=Math.hypot(w,m-u);this.quad(C(-l,u,w),C(l,u,w),C(Q,m,0),C(-Q,m,0),[0,0,2*l,0,l+Q,I,l-Q,I],r),this.quad(C(l,u,-w),C(-l,u,-w),C(-Q,m,0),C(Q,m,0),[0,0,2*l,0,l+Q,I,l-Q,I],r),this.tri(C(l,u,w),C(l,u,-w),C(Q,m,0),[0,0,2*w,0,w,I],r),this.tri(C(-l,u,-w),C(-l,u,w),C(-Q,m,0),[0,0,2*w,0,w,I],r)}gables(A,e,t,B,n,o,a=0,s=[1,1,1],r=0){let i=Math.cos(a),g=Math.sin(a),C=(Q,m,u)=>[A+Q*i+u*g,m,t-Q*g+u*i],l=B/2,w=n/2;this.tri(C(l,e,w),C(l,e,-w),C(l,e+o,0),[0,r,n,r,n/2,r+o],s),this.tri(C(-l,e,-w),C(-l,e,w),C(-l,e+o,0),[0,r,n,r,n/2,r+o],s)}add(A,e=null,t=[1,1,1]){let B=A.index?A.toNonIndexed():A,n=B.attributes.position,o=B.attributes.normal,a=B.attributes.uv,s=new N,r=new N,i=e?new Jt().getNormalMatrix(e):null,g=this.count;for(let C=0;C<n.count;C++)s.fromBufferAttribute(n,C),r.fromBufferAttribute(o,C),e&&(s.applyMatrix4(e),r.applyMatrix3(i).normalize()),this.p.push(s.x,s.y,s.z),this.n.push(r.x,r.y,r.z),this.u.push(a?a.getX(C):0,a?a.getY(C):0),this.c.push(t[0],t[1],t[2]),this.i.push(g+C)}geometry(A=!0){let e=new xe;return e.setAttribute("position",new kt(this.p,3)),e.setAttribute("normal",new kt(this.n,3)),e.setAttribute("uv",new kt(this.u,2)),A&&e.setAttribute("color",new kt(this.c,3)),e.setIndex(this.i),e.computeBoundingSphere(),e}};function Ct(A,e,t,B,n,o,a={}){let s=new pe;return s.box((A+e)/2,t,(n+o)/2,e-A,B-t,o-n,0,{bottom:!!a.bottom,...a}),s.geometry(!1)}function oe(A,e,t,B,n,o=0,a=0,s={}){let{open:r=!1,meters:i=!0,thetaStart:g=0,thetaLength:C=Math.PI*2}=s,l=new si(e,A,B-t,n,1,r,g,C);if(l.translate(o,(t+B)/2,a),i){let w=l.attributes.uv,Q=Math.PI*(A+e);for(let m=0;m<w.count;m++)w.setXY(m,w.getX(m)*Q,w.getY(m)*(B-t))}return l}function Cn(A,e,t,B,n=10){let o=new N(...A),a=new N(...e),s=new N().subVectors(a,o),r=s.length(),i=new si(B,t,r,n,1,!1);i.translate(0,r/2,0);let g=new Oe().setFromUnitVectors(new N(0,1,0),s.normalize());return i.applyQuaternion(g),i.translate(o.x,o.y,o.z),i}function wo(A,e,t,B,n=1,o=1,a=1,s=12){let r=new Ei(A,s,Math.max(6,s*.75|0));return r.scale(n,o,a),r.translate(e,t,B),r}function Ao(A,e=16,t=1){let B=new cs(A.map(([n,o])=>new ht(n,o)),e);return t!==1&&B.scale(1,1,t),B}function $i(A,e,t,B,n,o,a,s=10){let r=new gn,i=B/2;if(B>0&&Math.abs(n-e)<1e-6)r.moveTo(-A/2,e),r.lineTo(-i,e),r.lineTo(-i,o),r.absarc(0,o,i,Math.PI,0,!0),r.lineTo(i,e),r.lineTo(A/2,e),r.lineTo(A/2,t),r.lineTo(-A/2,t),r.lineTo(-A/2,e);else if(r.moveTo(-A/2,e),r.lineTo(A/2,e),r.lineTo(A/2,t),r.lineTo(-A/2,t),r.lineTo(-A/2,e),B>0){let C=new Hi;C.moveTo(-i,n),C.lineTo(i,n),C.lineTo(i,o),C.absarc(0,o,i,0,Math.PI,!1),C.lineTo(-i,n),r.holes.push(C)}let g=new ls(r,{depth:a,bevelEnabled:!1,curveSegments:s});return g.translate(0,0,-a),g}function Gf(A,e,t,B,n=14){let o=new gn;return o.moveTo(-e,t),o.absarc(0,t,e,Math.PI,0,!0),o.lineTo(A,t),o.absarc(0,t,A,0,Math.PI,!1),o.lineTo(-e,t),new ls(o,{depth:B,bevelEnabled:!1,curveSegments:n})}function Hh(A,e,t=[]){let B=new gn(A.map(([n,o])=>new ht(n,o)));for(let n of t)B.holes.push(new Hi(n.map(([o,a])=>new ht(o,a))));return new ls(B,{depth:e,bevelEnabled:!1,curveSegments:12})}var jl=class extends ce{constructor(A,e,t=!1,B=!1,n=1e4){let o=new xe;super(o,e),this.isMarchingCubes=!0;let a=this,s=new Float32Array(36),r=new Float32Array(36),i=new Float32Array(36);this.enableUvs=t,this.enableColors=B,this.init=function(I){this.resolution=I,this.isolation=80,this.size=I,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let p=n*3;this.positionArray=new Float32Array(p*3);let G=new De(this.positionArray,3);G.setUsage(sr),o.setAttribute("position",G),this.normalArray=new Float32Array(p*3);let H=new De(this.normalArray,3);if(H.setUsage(sr),o.setAttribute("normal",H),this.enableUvs){this.uvArray=new Float32Array(p*2);let c=new De(this.uvArray,2);c.setUsage(sr),o.setAttribute("uv",c)}if(this.enableColors){this.colorArray=new Float32Array(p*3);let c=new De(this.colorArray,3);c.setUsage(sr),o.setAttribute("color",c)}o.boundingSphere=new Wn(new N,1)};function g(I,p,G){return I+(p-I)*G}function C(I,p,G,H,c,h,E,d,J,X){let D=(G-E)/(d-E),K=a.normal_cache;s[p+0]=H+D*a.delta,s[p+1]=c,s[p+2]=h,r[p+0]=g(K[I+0],K[I+3],D),r[p+1]=g(K[I+1],K[I+4],D),r[p+2]=g(K[I+2],K[I+5],D),i[p+0]=g(a.palette[J*3+0],a.palette[X*3+0],D),i[p+1]=g(a.palette[J*3+1],a.palette[X*3+1],D),i[p+2]=g(a.palette[J*3+2],a.palette[X*3+2],D)}function l(I,p,G,H,c,h,E,d,J,X){let D=(G-E)/(d-E),K=a.normal_cache;s[p+0]=H,s[p+1]=c+D*a.delta,s[p+2]=h;let W=I+a.yd*3;r[p+0]=g(K[I+0],K[W+0],D),r[p+1]=g(K[I+1],K[W+1],D),r[p+2]=g(K[I+2],K[W+2],D),i[p+0]=g(a.palette[J*3+0],a.palette[X*3+0],D),i[p+1]=g(a.palette[J*3+1],a.palette[X*3+1],D),i[p+2]=g(a.palette[J*3+2],a.palette[X*3+2],D)}function w(I,p,G,H,c,h,E,d,J,X){let D=(G-E)/(d-E),K=a.normal_cache;s[p+0]=H,s[p+1]=c,s[p+2]=h+D*a.delta;let W=I+a.zd*3;r[p+0]=g(K[I+0],K[W+0],D),r[p+1]=g(K[I+1],K[W+1],D),r[p+2]=g(K[I+2],K[W+2],D),i[p+0]=g(a.palette[J*3+0],a.palette[X*3+0],D),i[p+1]=g(a.palette[J*3+1],a.palette[X*3+1],D),i[p+2]=g(a.palette[J*3+2],a.palette[X*3+2],D)}function Q(I){let p=I*3;a.normal_cache[p]===0&&(a.normal_cache[p+0]=a.field[I-1]-a.field[I+1],a.normal_cache[p+1]=a.field[I-a.yd]-a.field[I+a.yd],a.normal_cache[p+2]=a.field[I-a.zd]-a.field[I+a.zd])}function m(I,p,G,H,c){let h=H+1,E=H+a.yd,d=H+a.zd,J=h+a.yd,X=h+a.zd,D=H+a.yd+a.zd,K=h+a.yd+a.zd,W=0,M=a.field[H],S=a.field[h],U=a.field[E],x=a.field[J],AA=a.field[d],k=a.field[X],v=a.field[D],$=a.field[K];M<c&&(W|=1),S<c&&(W|=2),U<c&&(W|=8),x<c&&(W|=4),AA<c&&(W|=16),k<c&&(W|=32),v<c&&(W|=128),$<c&&(W|=64);let aA=E_[W];if(aA===0)return 0;let T=a.delta,eA=I+T,QA=p+T,mA=G+T;aA&1&&(Q(H),Q(h),C(H*3,0,c,I,p,G,M,S,H,h)),aA&2&&(Q(h),Q(J),l(h*3,3,c,eA,p,G,S,x,h,J)),aA&4&&(Q(E),Q(J),C(E*3,6,c,I,QA,G,U,x,E,J)),aA&8&&(Q(H),Q(E),l(H*3,9,c,I,p,G,M,U,H,E)),aA&16&&(Q(d),Q(X),C(d*3,12,c,I,p,mA,AA,k,d,X)),aA&32&&(Q(X),Q(K),l(X*3,15,c,eA,p,mA,k,$,X,K)),aA&64&&(Q(D),Q(K),C(D*3,18,c,I,QA,mA,v,$,D,K)),aA&128&&(Q(d),Q(D),l(d*3,21,c,I,p,mA,AA,v,d,D)),aA&256&&(Q(H),Q(d),w(H*3,24,c,I,p,G,M,AA,H,d)),aA&512&&(Q(h),Q(X),w(h*3,27,c,eA,p,G,S,k,h,X)),aA&1024&&(Q(J),Q(K),w(J*3,30,c,eA,QA,G,x,$,J,K)),aA&2048&&(Q(E),Q(D),w(E*3,33,c,I,QA,G,U,v,E,D)),W<<=4;let EA,L,oA,gA=0,_=0;for(;Ql[W+_]!=-1;)EA=W+_,L=EA+1,oA=EA+2,u(s,r,i,3*Ql[EA],3*Ql[L],3*Ql[oA]),_+=3,gA++;return gA}function u(I,p,G,H,c,h){let E=a.count*3;if(a.positionArray[E+0]=I[H],a.positionArray[E+1]=I[H+1],a.positionArray[E+2]=I[H+2],a.positionArray[E+3]=I[c],a.positionArray[E+4]=I[c+1],a.positionArray[E+5]=I[c+2],a.positionArray[E+6]=I[h],a.positionArray[E+7]=I[h+1],a.positionArray[E+8]=I[h+2],a.material.flatShading===!0){let d=(p[H+0]+p[c+0]+p[h+0])/3,J=(p[H+1]+p[c+1]+p[h+1])/3,X=(p[H+2]+p[c+2]+p[h+2])/3;a.normalArray[E+0]=d,a.normalArray[E+1]=J,a.normalArray[E+2]=X,a.normalArray[E+3]=d,a.normalArray[E+4]=J,a.normalArray[E+5]=X,a.normalArray[E+6]=d,a.normalArray[E+7]=J,a.normalArray[E+8]=X}else a.normalArray[E+0]=p[H+0],a.normalArray[E+1]=p[H+1],a.normalArray[E+2]=p[H+2],a.normalArray[E+3]=p[c+0],a.normalArray[E+4]=p[c+1],a.normalArray[E+5]=p[c+2],a.normalArray[E+6]=p[h+0],a.normalArray[E+7]=p[h+1],a.normalArray[E+8]=p[h+2];if(a.enableUvs){let d=a.count*2;a.uvArray[d+0]=I[H+0],a.uvArray[d+1]=I[H+2],a.uvArray[d+2]=I[c+0],a.uvArray[d+3]=I[c+2],a.uvArray[d+4]=I[h+0],a.uvArray[d+5]=I[h+2]}a.enableColors&&(a.colorArray[E+0]=G[H+0],a.colorArray[E+1]=G[H+1],a.colorArray[E+2]=G[H+2],a.colorArray[E+3]=G[c+0],a.colorArray[E+4]=G[c+1],a.colorArray[E+5]=G[c+2],a.colorArray[E+6]=G[h+0],a.colorArray[E+7]=G[h+1],a.colorArray[E+8]=G[h+2]),a.count+=3}this.addBall=function(I,p,G,H,c,h){let E=Math.sign(H);H=Math.abs(H);let d=h!=null,J=new qt(I,p,G);if(d)try{J=h instanceof qt?h:Array.isArray(h)?new qt(Math.min(Math.abs(h[0]),1),Math.min(Math.abs(h[1]),1),Math.min(Math.abs(h[2]),1)):new qt(h)}catch{J=new qt(I,p,G)}let X=this.size*Math.sqrt(H/c),D=G*this.size,K=p*this.size,W=I*this.size,M=Math.floor(D-X);M<1&&(M=1);let S=Math.floor(D+X);S>this.size-1&&(S=this.size-1);let U=Math.floor(K-X);U<1&&(U=1);let x=Math.floor(K+X);x>this.size-1&&(x=this.size-1);let AA=Math.floor(W-X);AA<1&&(AA=1);let k=Math.floor(W+X);k>this.size-1&&(k=this.size-1);let v,$,aA,T,eA,QA,mA,EA,L,oA,gA;for(aA=M;aA<S;aA++)for(eA=this.size2*aA,EA=aA/this.size-G,L=EA*EA,$=U;$<x;$++)for(T=eA+this.size*$,mA=$/this.size-p,oA=mA*mA,v=AA;v<k;v++)if(QA=v/this.size-I,gA=H/(1e-6+QA*QA+oA+L)-c,gA>0){this.field[T+v]+=gA*E;let _=Math.sqrt((v-W)*(v-W)+($-K)*($-K)+(aA-D)*(aA-D))/X,pA=1-_*_*_*(_*(_*6-15)+10);this.palette[(T+v)*3+0]+=J.r*pA,this.palette[(T+v)*3+1]+=J.g*pA,this.palette[(T+v)*3+2]+=J.b*pA}},this.addPlaneX=function(I,p){let G=this.size,H=this.yd,c=this.zd,h=this.field,E,d,J,X,D,K,W,M=G*Math.sqrt(I/p);for(M>G&&(M=G),E=0;E<M;E++)if(K=E/G,X=K*K,D=I/(1e-4+X)-p,D>0)for(d=0;d<G;d++)for(W=E+d*H,J=0;J<G;J++)h[c*J+W]+=D},this.addPlaneY=function(I,p){let G=this.size,H=this.yd,c=this.zd,h=this.field,E,d,J,X,D,K,W,M,S=G*Math.sqrt(I/p);for(S>G&&(S=G),d=0;d<S;d++)if(K=d/G,X=K*K,D=I/(1e-4+X)-p,D>0)for(W=d*H,E=0;E<G;E++)for(M=W+E,J=0;J<G;J++)h[c*J+M]+=D},this.addPlaneZ=function(I,p){let G=this.size,H=this.yd,c=this.zd,h=this.field,E,d,J,X,D,K,W,M,S=G*Math.sqrt(I/p);for(S>G&&(S=G),J=0;J<S;J++)if(K=J/G,X=K*K,D=I/(1e-4+X)-p,D>0)for(W=c*J,d=0;d<G;d++)for(M=W+d*H,E=0;E<G;E++)h[M+E]+=D},this.setCell=function(I,p,G,H){let c=this.size2*G+this.size*p+I;this.field[c]=H},this.getCell=function(I,p,G){let H=this.size2*G+this.size*p+I;return this.field[H]},this.blur=function(I=1){let p=this.field,G=p.slice(),H=this.size,c=this.size2;for(let h=0;h<H;h++)for(let E=0;E<H;E++)for(let d=0;d<H;d++){let J=c*d+H*E+h,X=G[J],D=1;for(let K=-1;K<=1;K+=2){let W=K+h;if(!(W<0||W>=H))for(let M=-1;M<=1;M+=2){let S=M+E;if(!(S<0||S>=H))for(let U=-1;U<=1;U+=2){let x=U+d;if(x<0||x>=H)continue;let AA=c*x+H*S+W,k=G[AA];D++,X+=I*(k-X)/D}}}p[J]=X}},this.reset=function(){for(let I=0;I<this.size3;I++)this.normal_cache[I*3]=0,this.field[I]=0,this.palette[I*3]=this.palette[I*3+1]=this.palette[I*3+2]=0},this.update=function(){this.count=0;let I=this.size-2;for(let p=1;p<I;p++){let G=this.size2*p,H=(p-this.halfsize)/this.halfsize;for(let c=1;c<I;c++){let h=G+this.size*c,E=(c-this.halfsize)/this.halfsize;for(let d=1;d<I;d++){let J=(d-this.halfsize)/this.halfsize,X=h+d;m(J,E,H,X,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>n&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(A)}},E_=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Ql=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]),STATUEN=RomaStatuen,statCache={};function statGeo(A){if(statCache[A])return statCache[A];let e=STATUEN[A],t=atob(e.b64),B=new Uint8Array(t.length);for(let i=0;i<t.length;i++)B[i]=t.charCodeAt(i);let n=new Uint16Array(B.buffer,0,e.nv*3),o=new Uint16Array(B.buffer,e.nv*6,e.ni),a=new Float32Array(e.nv*3),s=new Float32Array(e.nv*2);for(let i=0;i<a.length;i++)a[i]=e.lo[i%3]+n[i]/65535*e.size[i%3];for(let i=0;i<e.nv;i++)s[i*2]=(a[i*3]+a[i*3+2])*.35,s[i*2+1]=a[i*3+1]*.35;let r=new xe;return r.setAttribute("position",new De(a,3)),r.setAttribute("uv",new De(s,2)),r.setIndex(Array.from(o)),r.computeVertexNormals(),statCache[A]=r}function Ci(A=2.4,e="togatus"){let t=.96*A/8.3;return statGeo(e).clone().scale(t,t,t)}function Gh(A,e,{capH:t=null,base:B=!0}={}){let n=t??A*2.2,o=oe(A,A*.88,B?A*.55:0,e-n,20,0,0,{meters:!1}),a=[];return B&&a.push(oe(A*1.32,A*1.28,0,A*.22,20),oe(A*1.18,A*1.05,A*.22,A*.55,20)),a.push(oe(A*.9,A*1.32,e-n,e-n*.18,16)),a.push(Ct(-A*1.45,A*1.45,e-n*.18,e,-A*1.45,A*1.45,{bottom:!0})),{shaft:o,cap:te(a)}}function Vf(A=5){let e=qe(A),t=te([Cn([0,0,0],[.6,7,.2],.42,.3,7),Cn([.6,7,.2],[1.2,10.5,.1],.3,.2,6),Cn([.6,7,.2],[-1.5,10.2,.5],.25,.16,6)]),B=[];for(let o=0;o<7;o++){let a=o/6*Math.PI*2+e(),s=o===0?0:2.4+e()*2.6,r=new Ei(2.7+e()*1.1,10,6),i=r.attributes.position;for(let g=0;g<i.count;g++){let C=i.getX(g),l=i.getY(g),w=i.getZ(g),Q=.82+.28*Math.abs(Math.sin(C*2.1+w*1.7+o));i.setXYZ(g,C*Q,(l<0?l*.25:l*.55)*Q,w*Q)}r.computeVertexNormals(),r.translate(Math.cos(a)*s,11.2+e()*1.2-s*.15,Math.sin(a)*s),B.push(r)}let n=te(B);return{trunk:t,crown:n}}function Wf(){let A=Ao([[.001,0],[.5,.2],[1.25,2.5],[1.35,5],[1.05,8.5],[.55,11.5],[.001,13.2]],10),e=A.attributes.position,t=qe(9);for(let B=0;B<e.count;B++){let n=.9+t()*.2;e.setXYZ(B,e.getX(B)*n,e.getY(B),e.getZ(B)*n)}return A.computeVertexNormals(),A}function Vh(A,e,{L:t=34,origin:B=[-17,-1,-17],res:n=92}={}){let o=new jl(n,new Mi,!1,!1,9e4);o.reset();let a=12,s=80,r=(w,Q,m)=>o.addBall((w[0]-B[0])/t,(w[1]-B[1])/t,(w[2]-B[2])/t,m*(s+a)*(Q/t)**2,a);for(let[w,Q,m,u]of A){let I=Math.hypot(Q[0]-w[0],Q[1]-w[1],Q[2]-w[2]),p=Math.max(2,Math.ceil(I/(Math.min(m,u)*.6))+1);for(let G=0;G<p;G++){let H=G/(p-1);r([w[0]+(Q[0]-w[0])*H,w[1]+(Q[1]-w[1])*H,w[2]+(Q[2]-w[2])*H],m+(u-m)*H,.46)}}for(let[w,Q,m=1]of e)r(w,Q,m);o.update();let i=o.count,g=new Float32Array(i*3),C=new Float32Array(i*3);for(let w=0;w<i;w++)for(let Q=0;Q<3;Q++)g[w*3+Q]=(o.positionArray[w*3+Q]+1)/2*t+B[Q],C[w*3+Q]=o.normalArray[w*3+Q];o.geometry.dispose();let l=new xe;return l.setAttribute("position",new De(g,3)),l.setAttribute("normal",new De(C,3)),l.setAttribute("uv",new De(new Float32Array(i*2),2)),l}var Qi=80,Ye={s2:.906,s3:.8};function Xf(A,e){let t=new Te,B=qe(77),n=$l(yn,vn),o=n.total/Qi,a=[],s=[];for(let L=0;L<Qi;L++)a.push(n.tAt(L*o)),s.push(n.tAt((L+.5)*o));Ye.arc=n,Ye.bayW=o,Ye.tc=a;let r=(L,oA,gA,_={})=>{let pA=new Tn(L,oA,gA.length);return gA.forEach((P,tA)=>pA.setMatrixAt(tA,P)),_.colors&&_.colors.forEach((P,tA)=>pA.setColorAt(tA,P)),pA.castShadow=_.cast!==!1,pA.receiveShadow=_.recv!==!1,pA.instanceMatrix.needsUpdate=!0,pA.computeBoundingSphere(),t.add(pA),pA},i=(L,oA,gA={})=>{let _=new ce(L,oA);return _.castShadow=gA.cast!==!1,_.receiveShadow=gA.recv!==!1,t.add(_),_},g=o+.04,C=[],l=[[0,10.5,0,4.95],[10.5,22.35,12,16.35],[22.35,33.95,23.8,27.9]];for(let[L,oA,gA,_]of l)C.push($i(g,L,oA,4.2,gA,_,2)),C.push(Gf(2.1,2.5,_,.14)),C.push(Ct(-g/2,-2.1,_-.22,_,0,.12)),C.push(Ct(2.1,g/2,_-.22,_,0,.12)),C.push(Ct(-.28,.28,_+2,_+2.65,0,.18));C.push($i(g,33.95,48,0,0,0,2));for(let L of[-2,0,2])C.push(Ct(L-.24,L+.24,44.05,44.6,0,.6,{bottom:!0}));let w=te(C),Q=a.map(L=>xn(L,yn,vn,0,0)),m=a.map(()=>new qt().setScalar(.9+B()*.1));r(w,A.trav,Q,{colors:m});let u=-.22,I=[];I.push(oe(.66,.62,0,.4,14,0,u),oe(.52,.48,.4,8.55,14,0,u),oe(.5,.64,8.55,8.8,14,0,u),Ct(-.68,.68,8.8,9,u-.6,.42,{bottom:!0})),I.push(Ct(-.7,.7,10.5,12,-.3,.5),oe(.5,.46,12,20.35,14,0,u),Ct(-.62,.62,20.35,20.62,u-.5,.38,{bottom:!0})),I.push(Cn([-.5,20.48,-.1],[-.5,20.48,.46],.19,.19,10),Cn([.5,20.48,-.1],[.5,20.48,.46],.19,.19,10)),I.push(Ct(-.68,.68,20.62,20.8,u-.55,.42,{bottom:!0})),I.push(Ct(-.7,.7,22.35,23.8,-.3,.5),oe(.48,.44,23.8,31.6,14,0,u),oe(.46,.72,31.6,32.32,14,0,u),Ct(-.78,.78,32.32,32.5,u-.7,.52,{bottom:!0})),I.push(Ct(-.68,.68,33.95,35.4,-.2,.35),Ct(-.5,.5,35.4,45.6,-.2,.22),Ct(-.64,.64,45.6,46.5,-.2,.36,{bottom:!0})),r(te(I),A.trav,s.map(L=>xn(L,yn,vn,0,0)));let p=L=>1+L*_s,G=L=>L.map(([oA,gA])=>[p(oA),gA]),H=[G([[0,9],[.3,9],[.3,9.55],[.22,9.6],[.22,10.05],[.55,10.3],[.62,10.32],[.62,10.5],[0,10.5]]),G([[.12,10.5],[.12,11.85],[.2,11.88],[.2,12],[0,12]]),G([[0,20.8],[.28,20.8],[.28,21.35],[.2,21.4],[.2,21.85],[.5,22.1],[.56,22.12],[.56,22.35],[0,22.35]]),G([[.12,22.35],[.12,23.65],[.2,23.68],[.2,23.8],[0,23.8]]),G([[0,32.5],[.27,32.5],[.27,33],[.19,33.05],[.19,33.45],[.48,33.7],[.54,33.72],[.54,33.95],[0,33.95]]),G([[.1,33.95],[.1,35.25],[.16,35.3],[.16,35.4],[0,35.4]]),G([[0,46.5],[.3,46.5],[.3,46.9],[.85,47.6],[.95,47.65],[.95,48],[-2,48]])];i(te(H.map(L=>cn(L,{seg:320}))),A.trav);let c=new Ve(1.3,2);c.translate(0,38.6,.03),r(c,A.dark,a.filter((L,oA)=>oA%2===0).map(L=>xn(L,yn,vn,0,0)),{cast:!1});let h=oe(.85,.85,0,.12,24,0,0,{meters:!1});h.rotateX(Math.PI/2),h.translate(0,40.6,.02),r(h,A.bronze,a.filter((L,oA)=>oA%2===1).map(L=>xn(L,yn,vn,0,0)),{cast:!1});let E=te([Ci(3.1,"klein").translate(0,12.45,-1),Ct(-.45,.45,12,12.45,-1.45,-.55),Ci(3.1,"klein").translate(0,24.25,-1),Ct(-.45,.45,23.8,24.25,-1.45,-.55)]);r(E,A.marble,a.map(L=>xn(L,yn,vn,0,0)));{let L=new pe,oA=0,gA=new N;for(let _=0;_<Qi;_++){if(_%20===0)continue;let pA=xn(a[_],yn,vn,0,0),P=oA++,tA=P%e.cols,nA=Math.floor(P/e.cols),lA=tA/e.cols,wA=(tA+1)/e.cols,JA=1-nA/e.rows,ZA=1-(nA+1)/e.rows,xA=[[-.8,7.75],[.8,7.75],[.8,8.33],[-.8,8.33]].map(([LA,bA])=>gA.set(LA,bA,.035).applyMatrix4(pA).toArray());L.quad(xA[0],xA[1],xA[2],xA[3],[lA,ZA,wA,ZA,wA,JA,lA,JA])}i(L.geometry(!1),A.numerals,{cast:!1})}let d=Ye.s2,[J,X]=Ri(d),D=$l(J,X),K=D.total/Qi;Ye.bayW2=K;let W=te([$i(K+.04,0,10.5,4.2,0,4.95,1.6),$i(K+.04,10.5,22.35,4,10.5,15.4,1.6),$i(K+.04,22.35,33.95,4,22.35,27,1.6)]);W.translate(0,0,.8);let M=a.map((L,oA)=>{let gA=s[(oA+Qi-1)%Qi],_=s[oA],pA=Math.hypot(J*(Math.cos(_)-Math.cos(gA)),X*(Math.sin(_)-Math.sin(gA)));return xn(L,J,X,0,0,pA/K)});r(W,A.travIn,M);let S=Ye.s3,[U,x]=Ri(S),AA=1.8/x;i(cn([[S,0],[S,3.8],[S,33.95]],{seg:320,gaps:[[0,AA],[Math.PI,AA]],gapSegs:[0]}),A.travIn);let k=te([new Ve(2,3.2).translate(0,1.6,.04),new Ve(2,3.2).translate(0,12.1,.04),new Ve(2,3.2).translate(0,23.95,.04)]);r(k,A.dark,a.filter((L,oA)=>oA%40!==0).map(L=>xn(L,U,x,0,0)),{cast:!1});let v=1-2*_s;Ye.sBack=v;let $=[];for(let[L,oA]of[[9,10.5],[20.8,22.35],[32.5,33.95]])$.push(cn([[S,L],[v,L]],{seg:240})),$.push(cn([[v,oA],[S,oA]],{seg:240}));i(te($),A.travIn),i(cn([[1,.03],[S,.03]],{seg:240}),A.slab,{cast:!1});let aA=(L,oA,gA,_,pA,P)=>{for(let tA=1;tA<=P;tA++){let nA=gA+(pA-gA)*tA/P,lA=oA+(_-oA)*tA/P;L.push([lA-(_-oA)/P,nA]),L.push([lA,nA])}},T=[[0,0],[0,3.8],[0,4],[.045,4],[.045,5]];aA(T,.045,5,.4,19,30);let eA=[[.4,19],[.4,21]];aA(eA,.4,21,.72,33.5,28),eA.push([.72,38.5]);let QA=[[.72,38.5]];aA(QA,.72,38.5,.93,44.5,12),QA.push([v,44.5]);let mA=1.8/Ki,EA=(L,oA,gA,_,pA)=>Math.abs(_-oA)<1e-6?[.78,.76,.73]:[1,1,1];i(cn(T,{seg:240,flip:!0,gaps:[[0,mA],[Math.PI,mA]],gapSegs:[0],segColorFn:EA}),A.marbleV),i(cn(eA,{seg:240,flip:!0,segColorFn:EA}),A.travSeatV),i(cn(QA,{seg:240,flip:!0,segColorFn:EA}),A.woodV);{let L=(P,tA)=>{let nA=new gn,lA=P/2;nA.moveTo(-lA,0),nA.lineTo(lA,0),nA.lineTo(lA,tA-lA),nA.absarc(0,tA-lA,lA,0,Math.PI,!1),nA.lineTo(-lA,0);let wA=new bi(nA,8);return wA.rotateY(Math.PI),wA},oA=L(1.3,1.85).translate(0,19.02,-.03),gA=L(1.8,2.7).translate(0,33.52,-.03),_=[],pA=[];a.forEach((P,tA)=>{if(tA%2===0)return;let[nA,lA]=Ri(.4),[wA,JA]=Ri(.72);_.push(xn(P,nA,lA,0,0)),pA.push(xn(P,wA,JA,0,0))}),r(oA,A.vomDark,_,{cast:!1}),r(gA,A.vomDark,pA,{cast:!1})}{let[L,oA]=Ri(.94),gA=$l(L,oA),_=160,pA=[];for(let P=0;P<_;P++){let tA=gA.tAt(P*gA.total/_);pA.push(xn(tA,L,oA,0,0))}r(oe(.3,.26,44.5,47.6,10),A.marble,pA),i(te([cn([[.925,47.6],[v,47.6]],{seg:240}),cn([[.925,47.6],[.925,48.3]],{seg:240,flip:!0})]),A.marble),i(cn([[p(.98),48.3],[.925,48.3]],{seg:240}),A.roof,{cast:!0})}for(let L of[1,-1]){let oA=new pe,gA=L*23.7,_=L*29.8,pA=(wA,JA)=>[Math.min(wA,JA),Math.max(wA,JA)],[P,tA]=pA(gA,_),nA=[Ct(-5.4,5.4,4,4.55,P,tA),Ct(-5.4,5.4,4.55,5.6,L>0?P:tA-.35,L>0?P+.35:tA)];for(let wA of[-4.9,4.9])for(let JA of[gA+L*.4,_-L*.5])nA.push(oe(.28,.25,4.55,8.9,12,wA,JA));nA.push(Ct(-5.6,5.6,8.9,9.5,P-.2,tA+.2,{bottom:!0})),nA.push(Ct(-5.4,5.4,4.55,8.9,L>0?tA-.4:P,L>0?tA:P+.4)),i(te(nA),A.marble),oA.box(0,9.5,(P+tA)/2,11.4,.25,tA-P+.6,0,{bottom:!0});let lA=L>0?P-.32:tA+.32;oA.box(0,8.1,lA,11.4,.85,.06,0,{}),i(oA.geometry(!1),L>0?A.purple:A.red)}{let L=new gn;L.absellipse(0,0,xs,Ki,0,Math.PI*2,!1,0);let oA=new bi(L,64);oA.rotateX(-Math.PI/2),oA.translate(0,.035,0),i(oA,A.sand,{cast:!1})}{let L=new pe,oA=new pe;for(let gA of[1,-1]){let _=Math.min(gA*41.3,gA*83.7),pA=Math.max(gA*41.3,gA*83.7),P=pA-_,tA=(_+pA)/2;L.box(tA,0,2.2,P,2,.8,0,{top:!1}),L.box(tA,0,-2.2,P,2,.8,0,{top:!1});for(let wA=0;wA<12;wA++){let JA=Math.PI*wA/12,ZA=Math.PI*(wA+1)/12,xA=(LA,bA)=>[LA,2+1.8*Math.sin(bA),1.8*Math.cos(bA)];L.quad(xA(_,JA),xA(_,ZA),xA(pA,ZA),xA(pA,JA),[0,wA*.47,0,(wA+1)*.47,P,(wA+1)*.47,P,wA*.47])}oA.quad([_,.03,1.8],[pA,.03,1.8],[pA,.03,-1.8],[_,.03,-1.8],[0,0,P,0,P,3.6,0,3.6]);let nA=$i(6.4,0,4,3.6,0,2,.5);nA.rotateY(gA>0?-Math.PI/2:Math.PI/2),nA.translate(gA*41.45,0,0);let lA=$i(6.4,0,4.6,3.6,0,2,.5);lA.rotateY(gA>0?Math.PI/2:-Math.PI/2),lA.translate(gA*83.55,0,0),i(nA,A.marble),i(lA,A.travIn)}i(L.geometry(!1),A.travIn),i(oA.geometry(!1),A.slab,{cast:!1})}{let L=te([-2,0,2].map(P=>oe(.16,.13,44.6,56.5,8,P,.42)));r(L,A.wood,a.map(P=>xn(P,yn,vn,0,0)));let oA=[],gA=new N;a.forEach(P=>{let tA=xn(P,yn,vn,0,0);for(let nA of[-2,0,2]){gA.set(nA,56.3,.42).applyMatrix4(tA),oA.push(gA.x,gA.y,gA.z);let lA=Math.atan2(gA.z/vn,gA.x/yn);oA.push(xs*1.02*Math.cos(lA),41.5,Ki*1.02*Math.sin(lA))}});let _=new xe;_.setAttribute("position",new kt(oA,3)),t.add(new Xr(_,A.rope));let pA=[];for(let P=0;P<=6;P++)pA.push([1-.5*P/6,55.6-11.5*P/6-1.3*Math.sin(Math.PI*P/6)]);i(cn(pA,{t0:Math.PI*.55,t1:Math.PI*1.32,seg:180,uMode:"t",uScale:Qi/(Math.PI*2)}),A.cloth)}{i(cn([[p(17.8),.05],[1,.05]],{seg:400}),A.slabRing,{cast:!1});let L=p(17.5),[oA,gA]=Ri(L),_=[];Ye.cippi=[];for(let pA=0;pA<Qi;pA++)for(let P of[a[pA],s[pA]])P===a[pA]&&pA%20===0||(_.push(xn(P,oA,gA,0,0)),Ye.cippi.push([oA*Math.cos(P),gA*Math.sin(P)]));r(te([Ct(-.3,.3,0,1.55,-.24,.24),Ct(-.36,.36,1.55,1.72,-.3,.3)]),A.trav,_)}return t}function qf(A,e,t){if((A/(yn+t+1))**2+(e/(vn+t+1))**2>1)return!1;let B=u=>{let I=xs+(yn-xs)*u,p=Ki+(vn-Ki)*u;return(A/I)**2+(e/p)**2-1},n=t*_s,o=Math.abs(e)<1.8-t;if(B(0)<0)return B(-n*1.6)<0?!1:!o;let a=0,s=1.3;if(B(s)>0)return!1;for(let u=0;u<24;u++){let I=(a+s)/2;B(I)>0?a=I:s=I}let r=(a+s)/2,[i,g]=Ri(r),C=Math.atan2(e/g,A/i),l=Ye.arc.lenAt(C)/Ye.bayW,w=Math.abs(l-Math.round(l));if(r>1+n)return!1;if(r>=Ye.sBack-n)return w*Ye.bayW>2.1-t;let Q=Ye.s2+.8*_s,m=Ye.s2-.8*_s;return r>Q+n?!1:r>=m-n?w*Ye.bayW2>2.1-t:r>Ye.s3+n?!1:!o}function fe(A,e,t,B=!0,n=!0){let o=new ce(e,t);return o.castShadow=B,o.receiveShadow=n,A.add(o),o}function In(A,e,t,B,n=!0){let o=new Tn(e,t,B.length);return B.forEach((a,s)=>o.setMatrixAt(s,a)),o.castShadow=n,o.receiveShadow=!0,o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),A.add(o),o}var je=(A,e,t,B=0,n=1)=>new jt().compose(new N(A,e,t),new Oe().setFromEuler(new Ge(0,B,0)),new N(n,n,n));function Yf(A){let e=new Te,t=te([oe(8.2,8,0,.95,56,0,0,{open:!0}),oe(7.55,7.55,.3,.95,56,0,0,{open:!0})]);fe(e,t,A.marbleDS);let B=new io(7.55,8.05,56,1);B.rotateX(-Math.PI/2),B.translate(0,.95,0),fe(e,B,A.marble);let n=te([oe(4.5,4.4,0,1.2,40),oe(4.2,4.1,1.2,7.2,40),oe(4.45,4.45,7.2,7.7,40),oe(3.85,.95,7.7,15.6,40),oe(1.05,.7,15.6,16.2,24),wo(.75,0,16.7,0,1,1.1,1,16),oe(.12,.05,17.3,17.9,8)]);fe(e,n,A.marble);let o=[];for(let i=0;i<8;i++){let g=i/8*Math.PI*2+.2;o.push(new jt().compose(new N(Math.sin(g)*4.17,3.9,Math.cos(g)*4.17),new Oe().setFromEuler(new Ge(0,g,0)),new N(1,1,1)))}let a=new gn;a.moveTo(-.65,-1.4),a.lineTo(.65,-1.4),a.lineTo(.65,.6),a.absarc(0,.6,.65,0,Math.PI,!1),a.lineTo(-.65,-1.4),In(e,new bi(a,10),A.dark,o,!1);let s=new ki(7.55,56);s.rotateX(-Math.PI/2),s.translate(0,.62,0),fe(e,s,A.water,!1,!0);let r=te([oe(3.95,1.03,7.7,15.6,40,0,0,{open:!0,meters:!1}),oe(4.28,4.18,1.2,7.2,40,0,0,{open:!0,meters:!1})]);return fe(e,r,A.waterFilm,!1,!1),e}function Wh(A,e){let t=new Te,{W:B,Dp:n,H:o,ops:a,cols:s,colR:r,pedH:i,entH:g,atticH:C,insc:l,statues:w=!1,tondi:Q=[],friezes:m=[],panels:u=[]}=e,I=B/2,p=n/2,G=[[-I,0]];for(let W of[...a].sort((M,S)=>M.cx-S.cx)){let M=W.w/2;G.push([W.cx-M,0],[W.cx-M,W.spring]);for(let S=1;S<16;S++){let U=Math.PI-Math.PI*S/16;G.push([W.cx+M*Math.cos(U),W.spring+M*Math.sin(U)])}G.push([W.cx+M,W.spring],[W.cx+M,0])}G.push([I,0],[I,o],[-I,o]);let H=Hh(G,n);H.translate(0,0,-p);let c=[H,Ct(-I-.2,I+.2,o,o+g*.7,-p-.2,p+.2,{bottom:!0}),Ct(-I-.45,I+.45,o+g*.7,o+g,-p-.45,p+.45,{bottom:!0}),Ct(-I+.05,I-.05,o+g,o+g+.35,-p-.05,p+.05),Ct(-I+.15,I-.15,o+g+.35,o+g+C-.4,-p+.15,p-.15),Ct(-I-.1,I+.1,o+g+C-.4,o+g+C,-p-.1,p+.1,{bottom:!0})];for(let W of a){let M=W.w/2;c.push(Ct(W.cx-M-.12,W.cx-M+.02,W.spring-.35,W.spring,-p,p),Ct(W.cx+M-.02,W.cx+M+.12,W.spring-.35,W.spring,-p,p))}let h=r*2.1,E=[],d=[],J=[];for(let W of[1,-1]){let M=W*p,S=W*(p+2*h),U=Math.min(M,S),x=Math.max(M,S),AA=W*(p+h);for(let k of s)c.push(Ct(k-h,k+h,0,i,U,x),Ct(k-h-.12,k+h+.12,0,.45,U-.12,x+.12),Ct(k-h-.1,k+h+.1,i-.3,i,U-.1,x+.1)),c.push(Ct(k-h,k+h,o,o+g*.7,U,x+(W>0,0)),Ct(k-h-.25,k+h+.25,o+g*.7,o+g,U-(W<0?.25:0),x+(W>0?.25:0),{bottom:!0})),c.push(Ct(k-h*.9,k+h*.9,o+g,o+g+1,Math.min(M,W*(p+1.6*h)),Math.max(M,W*(p+1.6*h)))),E.push(je(k,i,AA)),w&&d.push(je(k,o+g+1,W*(p+.8*h),W>0?0:Math.PI)),J.push({type:"box",x:k,z:AA,hw:h+.15,hd:h+.15})}fe(t,te(c),A.marbleArch);let{shaft:X,cap:D}=Gh(r,o-i,{capH:r*2.3});if(In(t,X,e.colMat||A.giallo,E),In(t,D,A.marble,E),w&&In(t,Ci(C*.5,"daker"),A.pavonazzetto,d),l)for(let W of[1,-1]){let M=new Ve(e.inscW,e.inscH);W<0&&M.rotateY(Math.PI),M.translate(0,o+g+C*.5,W*(p-.15+.03)),fe(t,M,l,!1)}for(let W of[1,-1]){for(let[M,S,U]of Q){let x=new ki(U,32);W<0&&x.rotateY(Math.PI),x.translate(M,S,W*(p+.03)),fe(t,x,A.relief,!1)}for(let[M,S,U,x]of m){let AA=new Ve(U,x);W<0&&AA.rotateY(Math.PI),AA.translate(M,S,W*(p+.03)),fe(t,AA,A.relief,!1)}for(let[M,S,U,x]of u){let AA=new Ve(U,x);W<0&&AA.rotateY(Math.PI),AA.translate(M,S,W*(p-.15+.03)),fe(t,AA,A.relief,!1)}}let K=[-I];for(let W of[...a].sort((M,S)=>M.cx-S.cx))K.push(W.cx-W.w/2,W.cx+W.w/2);K.push(I);for(let W=0;W<K.length;W+=2)J.push({type:"box",x:(K[W]+K[W+1])/2,z:0,hw:(K[W+1]-K[W])/2+.1,hd:p+.1});return{group:t,obstacles:J}}function Zf(A){let e=new Te,t=16.4,B=13.7,n=te([Ct(-t/2-.6,t/2+.6,0,.8,-B/2-.6,B/2+.6),Ct(-t/2,t/2,.8,6.2,-B/2,B/2),Ct(-t/2-.4,t/2+.4,6.2,7,-B/2-.4,B/2+.4,{bottom:!0})]);fe(e,n,A.marble);let o=[],a=[[[1.7,.42,-.4],[1.7,.42,2.2],.5,.42],[[-2.4,.42,.9],[-2.55,.42,3.3],.5,.42],[[1.7,.8,.6],[1.72,4.3,.55],.62,1],[[1.72,4.3,.55],[1.8,7.6,.35],1,.85],[[1.8,7.6,.35],[1.95,14.2,0],.92,1.5],[[-2.4,.8,1.9],[-2.3,4,1.75],.62,1],[[-2.3,4,1.75],[-2.1,7.2,1.5],1,.85],[[-2.1,7.2,1.5],[-1.85,14,0],.9,1.48],[[0,24,0],[0,25.2,.1],.85,.8],[[3.6,22.9,0],[4.6,18.6,.6],.82,.66],[[4.6,18.6,.6],[6.3,16,1.6],.64,.48],[[-3.6,22.9,0],[-4.8,18.9,-.4],.82,.66],[[-4.8,18.9,-.4],[-6.1,16.3,.2],.64,.48]],s=[];for(let[C,l,w]of[[15.4,[-1.35,0,1.35],1.55],[17.3,[-1.1,0,1.1],1.45],[19.2,[-1.6,0,1.6],1.58],[21.2,[-2,0,2],1.68],[23,[-2.7,0,2.7],1.35]])for(let Q of l)s.push([[Q,C,0],w,.45]);s.push([[1.35,21.5,.85],1.05,.38],[[-1.35,21.5,.85],1.05,.38],[[0,18.6,.8],1,.4],[[3.75,22.9,0],1,.8],[[-3.75,22.9,0],1,.8]),s.push([[1.78,3.4,.25],.95,.6],[[-2.3,3.2,1.45],.95,.6]),s.push([[6.6,15.7,1.8],.55,1],[[-6.4,15.8,.3],.55,1]),o.push(statGeo("koloss").clone().scale(3.5,3.5,3.5));let r=new so(1.72,.16,8,36);r.rotateX(Math.PI/2-.12),r.translate(0,27.55,-.05),o.push(r);for(let C=0;C<9;C++){let l=(-100+C*25)*Math.PI/180,w=Math.sin(l)*1.72,Q=Math.cos(l)*1.72-.05,m=27.55+.2*Math.cos(l);o.push(Cn([w,m,Q],[w+Math.sin(l)*2.3,m+2.6,Q+Math.cos(l)*2.3],.3,.05,6))}o.push(wo(1.6,7.2,1.6,2.2,1,1,1,18),Cn([7.05,3.2,2],[6.9,17.2,1.9],.32,.28,10),Ct(6.4,7.7,3,6.4,1.8,2.2)),o.push(oe(1.05,.95,0,.6,16,-6.6,.2),oe(.9,.85,.6,14.9,16,-6.6,.2),Ct(-7.8,-5.4,14.9,15.5,-1,1.4));let i=te(o),g=new Te;for(let[C,l]of[[i,A.gold]]){let w=new ce(C,l);w.castShadow=w.receiveShadow=!0,g.add(w)}return g.position.y=7,g.rotation.y=.3,e.add(g),{group:e,obstacles:[{type:"box",x:0,z:0,hw:t/2+.8,hd:B/2+.8}]}}function tc(A,e){let t=new Te,{L:B,Wd:n,nFront:o,nSide:a,colR:s,colH:r,entH:i,rise:g,steps:C=7,stepH:l=.4,roofMat:w,cellaMat:Q}=e,m=[];for(let D=0;D<C;D++){let K=(C-D)*.6;m.push(Ct(-B/2-K,B/2+K,D*l,(D+1)*l,-n/2-K,n/2+K))}let u=C*l,I=u+r;m.push(Ct(-B/2+.2,B/2-.2,I,I+i*.65,-n/2+.2,n/2-.2,{bottom:!0})),m.push(Ct(-B/2-.3,B/2+.3,I+i*.65,I+i,-n/2-.3,n/2+.3,{bottom:!0})),fe(t,te(m),A.marble);let p=B-4*s*2.6-8,G=n-4*s*2.6-4;fe(t,Ct(-p/2,p/2,u,I+i,-G/2,G/2),Q||A.marbleArch);for(let D of[1,-1]){let K=new Ve(Math.min(7,G*.32),Math.min(13,r*.75));K.rotateY(D*Math.PI/2),K.translate(D*(p/2+.04),u+Math.min(13,r*.75)/2,0),fe(t,K,A.door,!1)}let H=s*1.4,c=[];for(let D=0;D<o;D++){let K=-n/2+H+(n-2*H)*D/(o-1);c.push(je(-B/2+H,u,K),je(B/2-H,u,K))}for(let D=1;D<a-1;D++){let K=-B/2+H+(B-2*H)*D/(a-1);c.push(je(K,u,-n/2+H),je(K,u,n/2-H))}if(e.pronaos)for(let D of[1,-1])for(let K of[-.45,-.15,.15,.45])c.push(je(D*(p/2+(B/2-H-p/2)*.55),u,K*G*.7));let{shaft:h,cap:E}=Gh(s,r);In(t,h,A.flutedWhite,c),In(t,E,A.marble,c);let d=new pe,J=new pe;d.roof(0,I+i,0,B+.6,n+.6,g,0,.9),J.gables(0,I+i,0,B+.6,n+.6,g,0),fe(t,d.geometry(!1),w||A.roof),fe(t,J.geometry(!1),A.marble);for(let D of[1,-1]){let K=new xe,W=D*(B/2+.33),M=g*.82,S=n/2*.82,U=I+i+.35,x=D>0?[W,U,S,W,U,-S,W,U+M,0]:[W,U,-S,W,U,S,W,U+M,0];K.setAttribute("position",new kt(x,3)),K.setAttribute("uv",new kt([0,0,1,0,.5,1],2)),K.computeVertexNormals(),fe(t,K,A.relief,!1)}let X=[];for(let D of[1,-1])X.push(je(D*(B/2+.3),I+i+g,0,D>0?Math.PI/2:-Math.PI/2,1.3)),X.push(je(D*(B/2),I+i,n/2,0,1.1)),X.push(je(D*(B/2),I+i,-n/2,0,1.1));return In(t,Ci(2.6),e.statueMat||A.gold,X),t}function Jf(A){let e=new Te,t=145,B=100,n=7,o=new pe;o.box(0,-4,0,t,n+4,B,0,{top:!1}),fe(e,o.geometry(!1),A.trav);let a=Ct(-t/2,t/2,n-.01,n,-B/2,B/2);fe(e,a,A.slab,!1);let s=[];for(let m=0;m<14;m++)s.push(Ct(t/2,t/2+(14-m)*.6,m*.5,(m+1)*.5,-26,26));fe(e,te(s),A.marble);let r=[],i=[],g=[],C=new pe,l=(m,u,I,p,G,H=null)=>{for(let c=0;c<G;c++){let h=m+(I-m)*c/(G-1);H&&h>H[0]&&h<H[1]||r.push(je(h,n,u+(p-u)*c/(G-1)))}},w=n+9.6;i.push(Ct(-t/2+1,t/2-1,n,n+11.8,-B/2,-B/2+1.2)),l(-t/2+6,-B/2+5.2,t/2-10,-B/2+5.2,30),g.push(Ct(-t/2+4,t/2-8,n+8.6,w,-B/2+1.2,-B/2+6,{bottom:!0})),C.quad([t/2-8,w,-B/2+6.4],[-t/2+4,w,-B/2+6.4],[-t/2+4,n+11.8,-B/2+1],[t/2-8,n+11.8,-B/2+1],[0,0,t,0,t,6,0,6]);for(let m of[B/2-1.2,B/2-7.6])l(-t/2+6,m,t/2-10,m,30,[-14.5,10.5]),g.push(Ct(-t/2+4,t/2-8,n+8.6,w,m-.75,m+.75,{bottom:!0}));C.roof(-2,w,B/2-4.4,t-12,7.9,2.4,0,.5);for(let m of[t/2-1.2,t/2-7.6]){for(let u=0;u<21;u++){let I=-B/2+4+(B-8)*u/20;r.push(je(m,n,I))}g.push(Ct(m-.75,m+.75,n+8.6,w,-B/2+1,B/2-1,{bottom:!0}))}C.roof(t/2-4.4,w,0,B-2,7.9,2.4,Math.PI/2,.5),i.push(Ct(-t/2,-t/2+1.2,n,n+11.8,-B/2,B/2)),In(e,oe(.52,.46,0,8.6,12,0,0,{meters:!1}),A.granite,r),In(e,te([Ct(-.7,.7,8.25,8.6,-.7,.7,{bottom:!0}),oe(.66,.6,0,.4,12)]),A.marble,r),fe(e,te(i),A.trav),fe(e,te(g),A.marble),fe(e,C.geometry(!1),A.roofDS);{let m=[];for(let p of[-9,-3,3,9])m.push(je(p-2,n,B/2-1));In(e,oe(.72,.64,0,10.6,14,0,0,{meters:!1}),A.porphyry,m),In(e,te([Ct(-.95,.95,10.2,10.6,-.95,.95,{bottom:!0}),oe(.86,.8,0,.45,12)]),A.marble,m);let u=new pe,I=new pe;I.box(-2,n+10.6,B/2-4.5,24,1.4,9.4,0,{bottom:!0}),u.roof(-2,n+12,B/2-4.5,9.4,24,3.2,Math.PI/2,.6),I.gables(-2,n+12,B/2-4.5,9.4,24,3.2,Math.PI/2),fe(e,I.geometry(!1),A.marble),fe(e,u.geometry(!1),A.roofDS)}let Q=tc(A,{L:110,Wd:53,nFront:10,nSide:20,colR:.9,colH:17.5,entH:3.2,rise:6.5,roofMat:A.goldRoof,cellaMat:A.porphyryWall,pronaos:!0});return Q.position.y=n,e.add(Q),{group:e,obstacles:[{type:"box",x:4.2,z:0,hw:t/2+4.6,hd:B/2}]}}function Xh(A,e={}){let t=new Te,{LX:B=86,LZ:n=68,arena:o=!0,gate:a=!0}=e,s=9,r=7.6,i=1.6,g=new pe,C=new pe,l=[[0,-n/2+s/2,B,0,-1],[0,n/2-s/2,B,0,1],[-B/2+s/2,0,n-2*s,Math.PI/2,-1],[B/2-s/2,0,n-2*s,Math.PI/2,1]],w=new pe;for(let[p,G,H,c,h]of l){let E=Math.cos(c),d=Math.sin(c),J=(S,U,x)=>[p+S*E+x*d,U,G-S*d+x*E];g.box(p,0,G,H,r,s,c,{top:!1});let X=h*(s/2-.6),D=J(-H/2,r+i-.1,X),K=J(H/2,r+i-.1,X),W=J(H/2,r-.2,-h*(s/2+.6)),M=J(-H/2,r-.2,-h*(s/2+.6));C.quad(D,K,W,M,[0,0,H,0,H,s,0,s])}if(w.box(0,r,-n/2+.3,B,i,.6,0),w.box(0,r,n/2-.3,B,i,.6,0),w.box(-B/2+.3,r,0,n,i,.6,Math.PI/2),w.box(B/2-.3,r,0,n,i,.6,Math.PI/2),fe(t,w.geometry(!1),A.brick),fe(t,g.geometry(!1),A.brickFacade),fe(t,C.geometry(!1),A.roofDS),a){let p=new Ve(4.6,5.6);p.rotateY(-Math.PI/2),p.translate(-B/2-.04,2.8,0),fe(t,p,A.woodDoor,!1),fe(t,te([Ct(-B/2-.6,-B/2,0,6.8,-3.5,-2.3),Ct(-B/2-.6,-B/2,0,6.8,2.3,3.5),Ct(-B/2-.7,-B/2,5.6,7,-3.6,3.6,{bottom:!0})]),A.marble)}fe(t,Ct(-B/2+s,B/2-s,0,.04,-n/2+s,n/2-s),A.slab,!1);let Q=[],m=B/2-s-2.2,u=n/2-s-2.2;for(let p=0;p<=14;p++){let G=-m+2*m*p/14;Q.push(je(G,0,-u),je(G,0,u))}for(let p=1;p<10;p++){let G=-u+2*u*p/10;Q.push(je(-m,0,G),je(m,0,G))}In(t,oe(.32,.28,0,5.6,10),A.trav,Q);let I=new pe;if(I.box(0,5.6,-u,2*m+.8,.7,.8,0,{bottom:!0}),I.box(0,5.6,u,2*m+.8,.7,.8,0,{bottom:!0}),I.box(-m,5.6,0,2*u,.7,.8,Math.PI/2,{bottom:!0}),I.box(m,5.6,0,2*u,.7,.8,Math.PI/2,{bottom:!0}),fe(t,I.geometry(!1),A.trav),o){let p=E=>[24+5*E,13+5*E],G=[[0,.05],[0,1.6]];for(let E=1;E<=6;E++)G.push([(E-1)/6,1.6+E*.4],[E/6,1.6+E*.4]);G.push([1,.05]),fe(t,cn(G,{axes:p,seg:120,flip:!0,sm:5}),A.travSeat);let H=new gn;H.absellipse(0,0,24,13,0,Math.PI*2,!1,0);let c=new bi(H,48);c.rotateX(-Math.PI/2),c.translate(0,.08,0),fe(t,c,A.sand,!1);let h=[];for(let E=0;E<6;E++)h.push(je(-12+E*5,0,E%2?4:-4));In(t,oe(.17,.15,0,1.9,8),A.wood,h)}return{group:t,obstacles:[{type:"box",x:0,z:0,hw:B/2+.8,hd:n/2+.8}]}}function Kf(A,e,t,B,n,o){let a=new Te,s=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(s,r),g=s/i,C=r/i,l=7.2,w=2.6,Q=l+w,m=0;o!=null&&(m=(((o-e[0])/g-w-l/2)%Q+Q)%Q);let u=Math.min(B(e[0],e[1]),B(t[0],t[1]),0)-3,I=[[0,u],[i,u],[i,n],[0,n]],p=[];for(let d=m+w;d+l<i-w;d+=Q){let J=d+l/2,X=e[0]+g*J,D=e[1]+C*J,K=Math.max(B(e[0]+g*d,e[1]+C*d),B(e[0]+g*(d+l),e[1]+C*(d+l)),B(X,D))-.3,W=n-3-l/2;if(W-K<1.5)continue;let M=[[d,K],[d+l,K],[d+l,W]];for(let S=1;S<12;S++){let U=Math.PI*S/12;M.push([J+Math.cos(U)*l/2,W+Math.sin(U)*l/2])}M.push([d,W]),p.push(M)}let G=Hh(I,2.8,p);G.translate(0,0,-1.4);let H=Ct(0,i,n,n+1.8,-1.2,1.2),c=Ct(0,i,n-.4,n,-1.65,1.65,{bottom:!0}),h=te([G,H,c]),E=fe(a,h,A.brick);return E.rotation.y=-Math.atan2(r,s),E.position.set(e[0],0,e[1]),a}function $f(A,e){let t=new Te;fe(t,oe(.12,.1,0,3.1,8),A.wood);let B=new ce(new ii(2.4,.95,.08),[A.wood,A.wood,A.wood,A.wood,new Gi({map:e,roughness:.8}),new Gi({map:e,roughness:.8})]);return B.position.set(.9,2.6,0),B.castShadow=!0,t.add(B),t}var Jn=A=>1-Ai(.55,1,A),T_=cr(17,45);function Ne(A,e){let t=0;return t+=38*Jn(Math.hypot((A+366)/250,(e-266)/240)),t+=30*Jn(Math.hypot((A-427)/300,(e-287)/220)),t+=30*Jn(Math.hypot((A-100)/380,(e+400)/230)),t+=7*Jn(Math.hypot((A+360)/170,(e-30)/120)),t+=28*Jn(Math.hypot((A+700)/220,(e+360)/220)),t+=22*Jn(Math.hypot((A+480)/200,(e-760)/220)),t>.5&&(t+=(T_(A,e)-.5)*4*Math.min(1,t/12)),flachNe(A,e,t)}var Pn=[[-138,-150],[180,-150],[265,-150],[265,60],[200,140],[-55,140],[-62,255],[-48,400],[-48,588],[-416,588],[-416,464],[-76,464],[-76,400],[-92,262],[-102,255],[-122,140],[-150,92],[-158,78],[-340,78],[-340,90],[-552,90],[-552,-60],[-340,-60],[-340,28],[-335,28],[-296,28],[-296,54],[-145,54],[-138,30]],Ro=(A,e)=>Yl(A,e,Pn),ur=[{w:9,pts:[[-360,38],[-305,43],[-290,58],[-250,64],[-180,66],[-140,60],[-117,53]]},{w:10,pts:[[-117,53],[-110,85],[-80,262],[-62,400],[-62,482],[-76,525],[-96,525]]},{w:9,pts:[[92,-62],[250,-197],[430,-350]]},{w:9,pts:[[112,2],[270,8],[520,25]]},{w:8,pts:[[0,-112],[40,-150],[70,-160]]}],Kn={p0:[-250,335],p1:[150,280],top:34,road:-72.3},w_=[{x0:-302,x1:-128,z0:-58,z1:58},{x0:-240,x1:-154,z0:76,z1:180},{x0:140,x1:340,z0:184,z1:400},{x0:-5,x1:145,z0:-320,z1:-150},{x0:80,x1:280,z0:-465,z1:-315},{x0:290,x1:370,z0:-80,z1:0},{x0:270,x1:350,z0:40,z1:110}];function Qf(A,e,t=0){if(Ro(A,e)||gs(A,e,Pn)<4+t||(A/124)**2+(e/108)**2<1||Math.hypot(A+304,e-43)<22)return!0;for(let B of w_)if(A>B.x0-t&&A<B.x1+t&&e>B.z0-t&&e<B.z1+t)return!0;for(let B of ur)if(Eo(A,e,B.pts)<B.w/2+3+t)return!0;return Eo(A,e,[Kn.p0,Kn.p1])<6+t||Math.hypot((A+366)/250,(e-266)/240)<.95}function tp(A){let e=new Ve(1900,1900,148,148);e.rotateX(-Math.PI/2),e.translate(-100,0,60);let t=e.attributes.position,B=e.attributes.uv,n=[],o=cr(5,60),a=cr(8,14);for(let Q=0;Q<t.count;Q++){let m=t.getX(Q),u=t.getZ(Q),I=Ne(m,u);t.setY(Q,I-(Ro(m,u)?.25:0)),B.setXY(Q,m,-u);let p=.82+o(m,u)*.25+(a(m,u)-.5)*.12,G=Ai(2,14,I);n.push(p*(1.05-.12*G),p*(1+.04*G),p*(.92-.05*G))}e.setAttribute("color",new kt(n,3)),e.computeVertexNormals();let s=new ce(e,A.grass);s.receiveShadow=!0;let r=new Te;r.add(s);let i=new Ve(12e3,12e3,120,120);i.rotateX(-Math.PI/2),i.translate(-100,0,60);let g=i.attributes.position,C=i.attributes.uv,l=[],w=(Q,m)=>140*Jn(Math.hypot((Q+2200)/1400,(m+1900)/900))+90*Jn(Math.hypot((Q+1700)/700,(m-300)/1300))+70*Jn(Math.hypot((Q+300)/1600,(m+2300)/700))+260*Jn(Math.hypot((Q-5200)/2600,(m-3800)/2200))+60*Jn(Math.hypot((Q-2600)/1500,(m+1600)/900));for(let Q=0;Q<g.count;Q++){let m=g.getX(Q),u=g.getZ(Q),I=Math.abs(m+100)<930&&Math.abs(u-60)<930;g.setY(Q,I?-8:Ne(m,u)+w(m,u)-1.2),C.setXY(Q,m,-u);let p=.75+o(m*.3,u*.3)*.25;l.push(p*1.02,p,p*.9)}return i.setAttribute("color",new kt(l,3)),i.computeVertexNormals(),r.add(new ce(i,A.grass)),r}function ep(A){let e=(u,I)=>Ro(u,I)||gs(u,I,Pn)<9,t=Math.min(...Pn.map(u=>u[0]))-12,B=Math.max(...Pn.map(u=>u[0]))+12,n=Math.min(...Pn.map(u=>u[1]))-12,o=Math.max(...Pn.map(u=>u[1]))+12,a=Math.round((B-t)/2),s=Math.round((o-n)/2),r=[],i=[],g=[],C=[],l=cr(3,40),w=cr(4,9);for(let u=0;u<=s;u++)for(let I=0;I<=a;I++){let p=t+I*2,G=n+u*2;r.push(p,Ne(p,G)+.02,G),i.push(p,-G);let H=.86+l(p,G)*.2+(w(p,G)-.5)*.1-Math.max(0,1-Math.min(gs(p,G,Pn),30)/30)*(Ro(p,G)?.04:.1);g.push(H,H*.99,H*.96)}for(let u=0;u<s;u++)for(let I=0;I<a;I++){let p=t+(I+.5)*2,G=n+(u+.5)*2;if(!e(p,G)||(p/110.5)**2+(G/94.5)**2<1)continue;let H=u*(a+1)+I,c=H+1,h=H+a+1,E=h+1;C.push(H,h,c,c,h,E)}let Q=new xe;Q.setAttribute("position",new kt(r,3)),Q.setAttribute("uv",new kt(i,2)),Q.setAttribute("color",new kt(g,3)),Q.setIndex(C),Q.computeVertexNormals();let m=new ce(Q,A.slabV);return m.receiveShadow=!0,m}function np(A){let e=new pe,t=new pe;for(let a of ur){let s=[];for(let i=0;i<a.pts.length-1;i++){let[g,C]=a.pts[i],[l,w]=a.pts[i+1],Q=Math.hypot(l-g,w-C),m=Math.max(1,Math.ceil(Q/3));for(let u=0;u<m;u++)s.push([g+(l-g)*u/m,C+(w-C)*u/m])}s.push(a.pts[a.pts.length-1]);let r=0;for(let i=0;i<s.length-1;i++){let[g,C]=s[i],[l,w]=s[i+1],Q=Math.hypot(l-g,w-C),m=(l-g)/Q,u=(w-C)/Q,I=-u,p=m,G=a.w/2,H=Ne(g,C)+.06,c=Ne(l,w)+.06,h=(E,d,J)=>[E,d,J];e.quad(h(g-I*G,H,C-p*G),h(g+I*G,H,C+p*G),h(l+I*G,c,w+p*G),h(l-I*G,c,w-p*G),[0,r,a.w,r,a.w,r+Q,0,r+Q]);for(let E of[1,-1]){let d=G,J=G+.7,X=.2,D=h(g+I*E*d,H+X,C+p*E*d),K=h(g+I*E*J,H+X,C+p*E*J),W=h(l+I*E*J,c+X,w+p*E*J),M=h(l+I*E*d,c+X,w+p*E*d);E>0?t.quad(D,K,W,M,[0,r,.7,r,.7,r+Q,0,r+Q]):t.quad(D,M,W,K,[0,r,0,r+Q,.7,r+Q,.7,r]);let S=h(g+I*E*d,H-.05,C+p*E*d),U=h(l+I*E*d,c-.05,w+p*E*d);E>0?t.quad(S,D,M,U,[r,0,r,.25,r+Q,.25,r+Q,0]):t.quad(S,U,M,D,[r,0,r+Q,0,r+Q,.25,r,.25])}r+=Q}}let B=new Te,n=new ce(e.geometry(!1),A.basalt);n.receiveShadow=!0,B.add(n);let o=new ce(t.geometry(!1),A.curb);return o.receiveShadow=!0,o.castShadow=!0,B.add(o),B}var jf=[[.98,.82,.6],[.95,.86,.7],[.92,.66,.5],[.96,.76,.64],[.9,.85,.75],[.86,.58,.44],[.97,.8,.5]];function ip(A){let e=qe(2024),t=new Map,B=(s,r)=>{let i=Math.floor(s/300)+","+Math.floor(r/300);return t.has(i)||t.set(i,{pl:new pe,br:new pe,rf:new pe,fl:new pe,sh:new pe}),t.get(i)},n={pine:[],cyp:[]},o=(s,r)=>.18*Math.sin(s/210+1.3)+.14*Math.cos(r/170)+(s>120?-.06:0);for(let s=-820;s<=680;s+=23)for(let r=-720;r<=760;r+=23){let i=s+(e()-.5)*9,g=r+(e()-.5)*9,C=Math.hypot(i+60,g);if(C>780)continue;let l=11+e()*9,w=9+e()*8,Q=o(i,g),m=Math.cos(Q),u=Math.sin(Q),I=[[-l/2,-w/2],[l/2,-w/2],[l/2,w/2],[-l/2,w/2]].map(([$,aA])=>[i+$*m+aA*u,g-$*u+aA*m]);if(Qf(i,g)||I.some(([$,aA])=>Qf($,aA)))continue;let p=e();if(p<.07){for(let $=0;$<2;$++){let aA=i+(e()-.5)*l,T=g+(e()-.5)*w;(e()<.6?n.pine:n.cyp).push([aA,Ne(aA,T),T,e()])}continue}if(p<.14)continue;let G=I.map(([$,aA])=>Ne($,aA)),H=Math.min(...G),c=Math.max(...G),h=H>6?1+Math.floor(e()*2):1+Math.floor(e()*3)+(C<330&&e()<.35?1:0),E=H-1.5,d=c+3.6,J=e()<.6,{pl:X,br:D,rf:K,fl:W,sh:M}=B(i,g),S=J?[.9+e()*.15,.85+e()*.15,.82+e()*.12]:jf[Math.floor(e()*jf.length)],U=[.82+e()*.15,.8+e()*.14,.78+e()*.12],x=e()*4;M.box(i,E,g,l,d-E,w,Q,{top:!1,col:[U[0]*.7,U[1]*.68,U[2]*.66],colTop:U,u0:x,v0:-(c-E)}),(J?D:X).box(i,d,g,l,h*3.3,w,Q,{top:!1,col:[S[0]*.92,S[1]*.9,S[2]*.88],colTop:S,u0:x,v0:0});let AA=d+h*3.3,k=1.4+e()*1,v=[.85+e()*.25,.85+e()*.2,.85+e()*.2];e()<.12?W.box(i,AA,g,l,.6,w,Q,{col:[.8,.78,.74]}):l>=w?(K.roof(i,AA,g,l,w,k,Q,.5,v),(J?D:X).gables(i,AA,g,l,w,k,Q,S)):(K.roof(i,AA,g,w,l,k,Q+Math.PI/2,.5,v),(J?D:X).gables(i,AA,g,w,l,k,Q+Math.PI/2,S))}let a=new Te;for(let s of t.values())for(let[r,i]of[[s.pl,A.plasterB],[s.br,A.brickB],[s.rf,A.roofB],[s.fl,A.plasterFlat],[s.sh,A.shopB]]){if(!r.count)continue;let g=new ce(r.geometry(!0),i);g.castShadow=!0,g.receiveShadow=!0,a.add(g)}return{group:a,trees:n}}function sp(A){let e=new Te,t=qe(55),B={pine:[],cyp:[]},n=new pe,o=new pe,a=new pe,s=new pe,r=new pe,i=(G,H,c,h,E,d=0,J=n,X=[1,1,1])=>{let D=[[-c/2,-h/2],[c/2,-h/2],[c/2,h/2],[-c/2,h/2],[0,0]].map(([M,S])=>Ne(G+M,H+S)),K=Math.min(...D)-2,W=Math.max(...D)+E;return J.box(G,K,H,c,W-K,h,d,{top:!0,col:[X[0]*.75,X[1]*.73,X[2]*.7],colTop:X,v0:-(Math.max(...D)-K)}),W},g=[[-291,201,96,72,24],[-276,156,60,34,20],[-341,116,70,40,22],[-208,251,52,50,18],[-376,226,60,60,16],[-246,296,80,40,22]];for(let[G,H,c,h,E]of g){let d=i(G,H,c,h,E);a.hipRoof(G,d,H,c,h,Math.min(c,h)*.16,0,.8,[.95,.92,.9])}let C;{let G=[[-35,-45],[35,-45],[35,45],[-35,45],[0,0]].map(([h,E])=>Ne(-197+h,127+E)),H=Math.min(...G)-2;C=Math.max(...G)+7;let c=Math.max(2,Math.round((C-H)/10));for(let h=0;h<c;h++){let E=70-h*8,d=90-h*8,J=H+(C-H)*h/c,X=H+(C-H)*(h+1)/c;n.box(-197,J,127,E,X-J,d,0,{top:!1,v0:0,col:[1.08,1.04,1]}),r.box(-197,X-.5,127,E+1,.9,d+1,0,{top:!1,bottom:!0,col:[1.5,1.45,1.4]}),s.box(-197,X+.02,127,E-.2,.05,d-.2,0,{top:!0,sides:[0,0,0,0]})}}let l=tc(A,{L:38,Wd:22,nFront:6,nSide:10,colR:.75,colH:13,entH:2.6,rise:5,steps:5});l.position.set(-197,C,127),l.rotation.y=Math.PI/2,e.add(l);for(let G=0;G<10;G++)B.pine.push([-215+G%2*36,C,99+Math.floor(G/2)*14.5,t()]);n.box(238,0,292,180,33,200,0,{top:!1,v0:0}),s.box(238,33,292,180,.05,200,0,{sides:[0,0,0,0]});let w=tc(A,{L:44,Wd:26,nFront:6,nSide:11,colR:.85,colH:14,entH:2.8,rise:5.5,steps:6});w.position.set(238,33,292),e.add(w);for(let G=0;G<30;G++){let H=G/30*Math.PI*2;B.pine.push([238+Math.cos(H)*72,33,292+Math.sin(H)*78,t()])}for(let G=0;G<14;G++)B.cyp.push([156,33,200+G*13,t()]);let Q=24,m=70,u=-265;n.box(m,0,u,130,Q,90,0,{top:!0,v0:0}),n.box(m,Q,u-10,100,20,58,0,{top:!0,v0:0}),n.box(m,Q+20,u-10,44,11,32,0,{top:!0,v0:0});{let G=new si(16,16,46,24,1,!0,0,Math.PI);G.rotateZ(Math.PI/2),G.translate(m,Q+31,u-10);let H=new ce(G,A.leadDS);H.castShadow=H.receiveShadow=!0,e.add(H);for(let c of[-1,1]){let h=m+c*52;n.box(h,Q,u-5,22,18,22,0,{top:!0,v0:0});let E=new Ei(10.5,24,10,0,Math.PI*2,0,Math.PI/2);E.translate(h,Q+18,u-5);let d=new ce(E,A.lead);d.castShadow=d.receiveShadow=!0,e.add(d)}}let I=[];for(let G=0;G<40;G++)I.push(Ct(m-15,m+15,G*.6,(G+1)*.6,u+45,-160-G*1.5));let p=new ce(te(I),A.trav);p.castShadow=p.receiveShadow=!0,e.add(p),i(180,-390,190,140,22);{let G=i(180,-400,80,60,34);a.hipRoof(180,G,-400,80,60,6,0,.8)}for(let G=0;G<30;G++)B.pine.push([95+t()*180,0,-306-t()*8,t()]);for(let G=0;G<170;G++){let H=-466+t()*330,c=56+t()*360;if(Math.hypot((H+366)/250,(c-266)/240)>.98||H>-244&&H<-150&&c>72&&c<184||Ro(H,c)||gs(H,c,Pn)<6||Eo(H,c,ur[0].pts)<9||Eo(H,c,ur[1].pts)<9||Math.hypot(H+304,c-43)<20)continue;let h=!0;for(let[E,d,J,X]of g)Math.abs(H-E)<J/2+3&&Math.abs(c-d)<X/2+3&&(h=!1);h&&(t()<.7?B.pine:B.cyp).push([H,0,c,t()])}for(let G of[...B.pine,...B.cyp])G[1]===0&&(G[1]=Ne(G[0],G[2]));for(let[G,H]of[[n,A.archFacade],[a,A.roofB],[s,A.gardenGrass],[r,A.brickV]]){let c=new ce(G.geometry(!0),H);c.castShadow=H!==A.gardenGrass,c.receiveShadow=!0,e.add(c)}return{group:e,trees:B}}function rp(A,e){let t=new Te,{trunk:B,crown:n}=Vf(),o=Wf(),a=(s,r,i,g)=>{let C=new Map;for(let l of i){let w=Math.floor(l[0]/250)+","+Math.floor(l[2]/250);C.has(w)||C.set(w,[]),C.get(w).push(l)}for(let l of C.values()){let w=new Tn(s,r,l.length),Q=new Oe,m=new Ge,u=new qt;l.forEach(([I,p,G,H],c)=>{let h=g(H);m.set(0,H*6.28,0),Q.setFromEuler(m),w.setMatrixAt(c,new jt().compose(new N(I,p-.3,G),Q,new N(h,h,h))),u.setRGB(.85+H*.25,.9+H*.15,.85+(1-H)*.2),w.setColorAt(c,u)}),w.castShadow=!0,w.receiveShadow=!0,w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),t.add(w)}};return a(B,A.bark,e.pine,s=>.8+s*.45),a(n,A.foliage,e.pine,s=>.8+s*.45),a(o,A.cypress,e.cyp,s=>.85+s*.4),t}var Ii=[{id:"kolosseum",pos:[-104,0],my:3.4,r:12,view:{pos:[-150,70,-150],target:[0,12,10]},title:"Das Kolosseum",latin:"Amphitheatrum Flavium",when:"Er\xF6ffnet 80 n. Chr.",text:["Kaiser Vespasian liess das Kolosseum bauen. Sein Sohn Titus er\xF6ffnete es im Jahr 80 n. Chr. mit Spielen, die 100 Tage dauerten.","Es ist das gr\xF6sste Amphitheater der R\xF6mer: 188 Meter lang, 156 Meter breit und 48 Meter hoch. Bis zu 50 000 Menschen fanden darin Platz. Die Mauern sind aus Travertin, einem hellen Kalkstein. Eisenklammern halten die Steinbl\xF6cke zusammen."],fact:"\xDCber den B\xF6gen im Erdgeschoss stehen Nummern. Auf der Eintrittsmarke stand, durch welchen Eingang man gehen musste \u2013 wie heute im Fussballstadion."},{id:"arena",pos:[-12,0],my:3,r:11,view:{pos:[-40,98,-50],target:[0,2,8]},title:"Die Arena",latin:"harena = Sand",when:"Mitten im Kolosseum",text:["Arena ist das lateinische Wort f\xFCr Sand. Der Boden bestand aus Holzbrettern, auf die Sand gestreut wurde.","Hier k\xE4mpften Gladiatoren gegeneinander. Es gab auch Tierhetzen mit L\xF6wen, B\xE4ren oder Elefanten aus fernen L\xE4ndern. Eintritt kosteten die Spiele keinen: Der Kaiser bezahlte sie, um beim Volk beliebt zu sein."],fact:"Unter dem Boden lag ein Keller mit G\xE4ngen, K\xE4figen und Aufz\xFCgen. Durch Fallt\xFCren konnten Tiere pl\xF6tzlich mitten in der Arena auftauchen."},{id:"raenge",pos:[8,15],my:3,r:10,view:{pos:[24,47,-32],target:[0,12,30]},title:"Wer sass wo?",latin:"cavea = Zuschauerraum",when:"Die R\xE4nge",text:["Im Kolosseum sass man nach seinem Rang. Ganz unten, nah an der Arena, sassen der Kaiser, die Senatoren und die Vestalinnen, die Priesterinnen der G\xF6ttin Vesta. Die Kaiserloge mit dem purpurnen Dach siehst du auf der S\xFCdseite.","Dar\xFCber sassen die Ritter, dann die gew\xF6hnlichen B\xFCrger. Ganz oben auf den Holzb\xE4nken sassen Frauen, Arme und Sklaven. Je h\xF6her dein Platz, desto weniger wichtig warst du."],fact:"Gegen die Sonne spannten Seeleute der r\xF6mischen Flotte ein riesiges Sonnensegel \xFCber die R\xE4nge. Es hiess Velarium."},{id:"meta",pos:[-103,50],my:3,r:10,view:{pos:[-150,30,40],target:[-117,7,55]},title:"Meta Sudans",latin:"der \xABschwitzende\xBB Wendepfosten",when:"Gebaut um 90 n. Chr.",text:["Dieser kegelf\xF6rmige Brunnen ist rund 17 Meter hoch. Er sieht aus wie die Wendepfosten (metae) einer Rennbahn.","Das Wasser rinnt an ihm herunter, als w\xFCrde er schwitzen. Darum heisst er Meta Sudans. Der Brunnen steht an einer wichtigen Kreuzung: Hier stossen mehrere Stadtteile Roms aneinander."],fact:"Die Reste des Brunnens standen fast 1900 Jahre lang. Erst 1936 wurden sie abgerissen, damit eine breite Strasse gebaut werden konnte."},{id:"bogen",pos:[-104,69],my:3,r:11,view:{pos:[-103,22,128],target:[-110,9,85]},title:"Der Konstantinsbogen",latin:"Arcus Constantini",when:"Eingeweiht 315 n. Chr.",text:["Dieser Triumphbogen ist ganz neu. Der Senat liess ihn f\xFCr Kaiser Konstantin bauen. Er erinnert an dessen Sieg \xFCber seinen Gegner Maxentius im Jahr 312 n. Chr.","Der Bogen ist 21 Meter hoch und hat drei Durchg\xE4nge. Viele der Steinbilder (Reliefs) stammen von \xE4lteren Bauwerken. Man hat sie abgenommen und hier wieder eingebaut."],fact:"Oben steht eine Inschrift. Am Ende der zweiten Zeile kannst du S\xB7P\xB7Q\xB7R lesen. Das heisst: Senatus Populusque Romanus \u2013 der Senat und das Volk von Rom."},{id:"koloss",pos:[-105,-25],my:3,r:11,view:{pos:[-131,30,6],target:[-122,21,-38]},title:"Der Koloss",latin:"Colossus Solis",when:"\xDCber 30 Meter hoch",text:["Hier steht eine riesige Statue aus Bronze. Kaiser Nero liess sie einst f\xFCr seinen Palast giessen \u2013 mit seinem eigenen Gesicht.","Nach Neros Tod wurde daraus der Sonnengott Sol mit einem Strahlenkranz. Kaiser Hadrian liess die Statue sp\xE4ter an diesen Platz bringen. Daf\xFCr brauchte man 24 Elefanten.","So zeigt ihn eine alte M\xFCnze: Er st\xFCtzt sich mit einer Hand auf ein Steuerruder, das auf einer Kugel steht, mit der anderen auf einen Pfeiler."],fact:"Wahrscheinlich hat das Kolosseum seinen Namen von diesem Koloss. Die R\xF6mer selbst nannten das Geb\xE4ude Amphitheatrum Flavium."},{id:"tempel",pos:[-128,2],my:3,r:12,view:{pos:[-120,70,80],target:[-220,14,0]},title:"Tempel der Venus und Roma",latin:"Templum Veneris et Romae",when:"Eingeweiht 135 n. Chr.",text:["Das ist der gr\xF6sste Tempel Roms. Kaiser Hadrian hat ihn selbst entworfen. Eigentlich sind es zwei Tempel R\xFCcken an R\xFCcken: Die Seite zum Kolosseum geh\xF6rt Venus, der G\xF6ttin der Liebe. Die andere Seite geh\xF6rt Roma, der G\xF6ttin der Stadt.","Rund um den Tempel standen lange S\xE4ulenhallen mit S\xE4ulen aus grauem Granit aus \xC4gypten. Im Jahr 307 n. Chr. wurde der Tempel durch einen Brand besch\xE4digt. Kaiser Maxentius liess ihn wieder aufbauen."],fact:"Das Dach war mit vergoldeten Bronzeziegeln gedeckt. Im Jahr 625 liess ein Papst sie abnehmen und f\xFCr die Peterskirche verwenden."},{id:"ludus",pos:[155,-72],my:3,r:11,view:{pos:[140,58,-125],target:[205,2,-60]},title:"Die Gladiatorenschule",latin:"Ludus Magnus",when:"Gebaut um 90 n. Chr.",text:["In der gr\xF6ssten Gladiatorenschule Roms wohnten und trainierten die Gladiatoren. Sie schliefen in kleinen Kammern rund um den Hof.","Im Innenhof liegt eine kleine Arena. Dort \xFCbten die Gladiatoren mit Holzschwertern an Holzpf\xE4hlen. Rund 3000 Zuschauer konnten beim Training zusehen."],fact:"Ein unterirdischer Gang f\xFChrte von hier direkt ins Kolosseum. So kamen die Gladiatoren zum Kampf, ohne durch die Menge zu gehen."},{id:"aquaedukt",pos:[-82,238],my:3,r:11,view:{pos:[-35,34,232],target:[-78,22,306]},title:"Die Wasserleitung",latin:"Arcus Neroniani",when:"Wasser f\xFCr den Kaiserpalast",text:["\xDCber diese hohen B\xF6gen fliesst Wasser in einer Rinne bis zum Kaiserpalast auf dem Palatin. Das Wasser kommt von einer Quelle fast 70 Kilometer weit weg.","Pumpen braucht es daf\xFCr keine: Die Rinne hat ein leichtes Gef\xE4lle, und das Wasser fliesst von selbst. Elf solche Wasserleitungen bringen Wasser nach Rom \u2013 f\xFCr Brunnen, B\xE4der und H\xE4user."],fact:"Kaiser Nero liess diese B\xF6gen bauen, um seinen riesigen Palast mit Wasser zu versorgen. Darum heissen sie \xABNeronische B\xF6gen\xBB. Ein sp\xE4terer Kaiser verl\xE4ngerte die Leitung bis auf den Palatin."},{id:"thermen",pos:[45,-138],my:3,r:11,view:{pos:[40,70,-95],target:[60,12,-250]},title:"Die Thermen",latin:"Thermae",when:"Er\xF6ffnet 80 und 109 n. Chr.",text:["Oben an der grossen Treppe liegen die Thermen von Kaiser Titus. Er liess sie zur gleichen Zeit wie das Kolosseum bauen. Dahinter steht ein noch gr\xF6sseres Bad: die Thermen von Kaiser Trajan.","Thermen sind riesige \xF6ffentliche B\xE4der. Der Eintritt kostet fast nichts. Man geht vom kalten Bad (Frigidarium) ins lauwarme (Tepidarium) und dann ins heisse (Caldarium).","Unter dem Boden brennt ein Feuer. Die heisse Luft str\xF6mt durch Hohlr\xE4ume unter dem Boden und in den W\xE4nden. So bleiben Wasser und R\xE4ume warm: eine Fussbodenheizung!"],fact:"In die Thermen ging man nicht nur zum Baden. Man traf Freunde, machte Sport, liess sich massieren und las in der Bibliothek."},{id:"insulae",pos:[28,132],my:3,r:11,view:{pos:[35,42,105],target:[45,8,200]},title:"Die Mietsh\xE4user",latin:"Insulae",when:"\xDCber 40\xA0000 in Rom",text:["Die meisten Menschen in Rom wohnen in Mietsh\xE4usern. Die R\xF6mer nennen sie \xABInsulae\xBB, also Inseln, weil sie wie Inseln zwischen den Strassen stehen.","Im Erdgeschoss sind L\xE4den und Werkst\xE4tten: B\xE4cker, Schuhmacher, Weinh\xE4ndler. Oben wohnen die Mieter. Je h\xF6her, desto kleiner und billiger die Wohnung. Ganz oben gibt es kein Wasser und keine Toilette.","Die H\xE4user sind oft schlecht gebaut. Manchmal st\xFCrzen sie ein, und es brennt h\xE4ufig. Darum hat Rom eine Feuerwehr: die Vigiles."],fact:"Kaiser Augustus erlaubte H\xE4user nur bis etwa 20 Meter H\xF6he. Das sind ungef\xE4hr sechs Stockwerke."},{id:"palatin",pos:[-128,118],my:3,r:11,view:{pos:[-92,48,168],target:[-200,24,118]},title:"Der Palatin",latin:"Mons Palatinus",when:"Wohnort der Kaiser",text:["Hinter diesen hohen B\xF6gen beginnt der Palatin, einer der sieben H\xFCgel Roms. Hier soll Romulus die Stadt gegr\xFCndet haben.","Sp\xE4ter bauten die Kaiser auf dem Palatin ihre Pal\xE4ste. Sie waren so pr\xE4chtig, dass unser Wort \xABPalast\xBB vom Namen Palatin kommt.","Die B\xF6gen vor dir tragen grosse Terrassen. Oben wachsen G\xE4rten mit Pinien. Weiter hinten liegen die Kaiserpal\xE4ste."],fact:"Auf dem Palatin hat man Reste von H\xFCtten gefunden, aus der Zeit, als Rom noch ein Dorf war. Sie sind fast 3000 Jahre alt."},{id:"claudius",pos:[185,128],my:3,r:11,view:{pos:[180,75,165],target:[255,12,300]},title:"Der Tempel des Claudius",latin:"Templum Divi Claudii",when:"Fertig um 75 n. Chr.",text:["Auf dem H\xFCgel dort dr\xFCben steht ein Tempel f\xFCr Kaiser Claudius. Nach seinem Tod im Jahr 54 n. Chr. verehrten ihn die R\xF6mer als Gott.","Seine Frau Agrippina begann mit dem Bau. Kaiser Nero liess den Tempel teilweise abreissen, weil er Platz f\xFCr seinen Palast wollte. Kaiser Vespasian baute ihn dann fertig.","Der Tempel steht auf einer riesigen Terrasse mit B\xF6gen und einem Garten. Bis zu dieser Terrasse f\xFChrt auch die Wasserleitung."],fact:"Die R\xF6mer machten viele verstorbene Kaiser zu G\xF6ttern. Man nannte sie dann \xABDivus\xBB, das heisst \xABder G\xF6ttliche\xBB."},{id:"strasse",pos:[-228,62],my:3,r:11,view:{pos:[-150,56,64],target:[-290,3,52],sw:.12},title:"Die Heilige Strasse",latin:"Via Sacra",when:"\xC4lteste Strasse Roms",text:["Diese Strasse heisst \xABHeilige Strasse\xBB. Sie f\xFChrt vom Kolosseum hinunter zum Forum, dem wichtigsten Platz Roms. Nach einem gewonnenen Krieg zog hier der Heerf\xFChrer mit seinen Soldaten in einem grossen Festumzug durch die Stadt.","R\xF6mische Strassen sind aus grossen, harten Steinplatten gebaut. Darunter liegen mehrere Schichten aus Steinen, Kies und Sand. Die Mitte ist leicht gew\xF6lbt, damit das Regenwasser abfliesst.","Am Tag d\xFCrfen in der Stadt kaum Wagen fahren. Darum rumpeln die Lastkarren vor allem nachts durch Rom. Da ist es ziemlich laut!"],fact:"Die R\xF6mer bauten \xFCber 80\xA0000 Kilometer gepflasterte Strassen. Daher kommt der Spruch \xABAlle Wege f\xFChren nach Rom\xBB."}],A_=()=>Ao([[.001,0],[.05,.03],[.12,.16],[.21,.42],[.22,.56],[.17,.76],[.07,.88],[.055,1],[.08,1.04],[.001,1.05]],10);function op(A,e){let t=new Te,B=qe(808),n=[],o=new pe,a=[],s=[],r=(w,Q,m,u=0,I=1)=>new jt().compose(new N(w,Q,m),new Oe().setFromEuler(new Ge(0,u,0)),new N(I,I,I)),i=(w,Q,m,u)=>{let I=w.clone();return I.applyMatrix4(r(Q,Ne(Q,m),m,u)),I},g=[[-70,-140,0],[-30,-142,.05],[55,-141,-.04],[110,-139,.1],[40,132,Math.PI],[85,131,Math.PI+.06],[-200,74.5,Math.PI],[196,20,-Math.PI/2]];for(let[w,Q,m]of g){let u=[];for(let[c,h]of[[-1.5,-1],[1.5,-1],[-1.5,1],[1.5,1]])u.push(oe(.08,.07,0,h<0?2.7:2.25,6,c,h));u.push(Ct(-1.55,1.55,0,.9,.7,1.15,{bottom:!1}),Ct(-1.7,1.7,.9,.98,.6,1.3)),n.push(i(te(u),w,Q,m));let I=Math.cos(m),p=Math.sin(m),G=Ne(w,Q),H=(c,h,E)=>[w+c*I+E*p,G+h,Q-c*p+E*I];o.quad(H(-1.8,2.72,-1.15),H(1.8,2.72,-1.15),H(1.8,2.15,1.55),H(-1.8,2.15,1.55),[0,0,3,0,3,1,0,1]);for(let c=0;c<5;c++){let h=-1.2+c*.6,E=H(h,.98,.9);s.push(r(E[0],E[1],E[2],B()*6,.45))}for(let c=0;c<4;c++){let h=H(-1.2+B()*2.4,0,-.4+B()*.6);s.push(r(h[0],h[1],h[2],B()*6,.62))}e({type:"box",x:w,z:Q,hw:Math.abs(I)>.5?1.9:1.5,hd:Math.abs(I)>.5?1.5:1.9})}for(let[w,Q,m]of[[130,-22,.4],[-40,122,2.2],[-275,73,.15],[12,-128,-.7]]){let u=[Ct(-1.1,1.1,.75,.85,-.65,.65),Ct(-1.1,1.1,.85,1.35,-.68,-.6),Ct(-1.1,1.1,.85,1.35,.6,.68),Ct(-1.18,-1.1,.85,1.35,-.68,.68),Ct(1.1,1.18,.85,1.35,-.68,.68)];for(let I of[-.78,.78]){let p=oe(.62,.62,-.06,.06,14,0,0,{meters:!1});p.rotateX(Math.PI/2),p.translate(0,.62,I),u.push(p)}u.push(Ct(1.1,3,.72,.8,-.5,-.42),Ct(1.1,3,.72,.8,.42,.5)),n.push(i(te(u),w,Q,m));for(let I=0;I<3;I++){let p=Math.cos(m),G=Math.sin(m),H=-.6+I*.6;s.push(r(w+H*p,Ne(w,Q)+.85,Q-H*G,B()*6,.55))}e({type:"circle",x:w,z:Q,r:1.9})}for(let[w,Q,m]of[[-117,32,0],[-117,75,0],[-98,63,Math.PI/2],[-225,74,0],[-255,73,.1]])a.push(i(te([Ct(-1.3,1.3,.38,.5,-.32,.32),Ct(-1.15,-.85,0,.38,-.25,.25),Ct(.85,1.15,0,.38,-.25,.25)]),w,Q,m)),e({type:"box",x:w,z:Q,hw:Math.abs(Math.cos(m))>.5?1.35:.4,hd:Math.abs(Math.cos(m))>.5?.4:1.35});let C=(w,Q,m=!0)=>{let u=new ce(w,Q);u.castShadow=m,u.receiveShadow=!0,t.add(u)};C(te(n),A.wood),C(te(a),A.trav),C(o.geometry(!1),A.clothDS);let l=new Tn(A_(),A.terracotta,s.length);return s.forEach((w,Q)=>l.setMatrixAt(Q,w)),l.castShadow=l.receiveShadow=!0,l.computeBoundingSphere(),t.add(l),t}var Gt=A=>document.getElementById(A),Uo=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,dr=()=>new Promise(A=>requestAnimationFrame(()=>setTimeout(A,0))),Pi=(A,e)=>{Gt("ldText").textContent=A,e!=null&&(Gt("ldBar").style.width=Math.round(e*100)+"%")},vs=new N(-.79,.51,.31).normalize(),Ue,me,Se,we,Po,dt,Do=4096,Re=(A,e,t=e)=>(A.repeat.set(1/e,1/t),A);function R_(A){bf(Math.min(4,A));let e=E=>new Gi(E),t=Un,B=Zl({W:1024,H:1024,sizeU:4,sizeV:4,courseH:.8,minLen:1,maxLen:2.1,base:[231,211,178],vary:.083,seed:3,joint:.014,jointCol:[166,154,134],pits:220,pitR:1.2,bands:.12,nStr:5,bevel:.035}),n=Zl({W:512,H:512,sizeU:4,sizeV:4,courseH:1,minLen:1.4,maxLen:2.6,base:[238,231,217],vary:.03,seed:5,joint:.008,jointCol:[196,188,172],veins:.018,nStr:3,bevel:.012,grain:.03,macro:.08}),o=Zl({W:1024,H:1024,sizeU:8,sizeV:8,courseH:1.15,minLen:.9,maxLen:2.7,base:[207,187,156],vary:.118,seed:9,joint:.016,jointCol:[168,154,128],pits:260,pitR:1.8,nStr:4,bevel:.03,macro:.34}),a=Tf(),s=Jl({kind:"sand",size:6}),r=Jl({kind:"grass",size:8,seed:12}),i=Jl({W:256,H:256,kind:"grass",size:1,seed:44}),g=wf(),C=Af(),l=If(),w=Rf(),Q=Pf(),m=Lf(),u=Nf();u.repeat.set(24,1);let I=Df();I.repeat.set(3,3);let p=Of();p.repeat.set(6,1);let G=Uf();Re(B.map,4),Re(B.normal,4),Re(n.map,4),Re(n.normal,4),Re(o.map,8),Re(o.normal,8),Re(a.map,4),Re(a.normal,4),Re(s.map,6),Re(s.normal,6),Re(r.map,8),Re(r.normal,8),i.map.repeat.set(3,3),i.normal.repeat.set(3,3),Re(g.map,2),Re(g.normal,2),Re(C.map,2),Re(C.normal,2),Re(l.map,2,2.112),Re(l.normal,2,2.112),Re(w.map,4,3.3),Re(w.normal,4,3.3),Re(Q.map,4,3.3),Re(Q.normal,4,3.3),Re(m.map,8,10),Re(m.normal,8,10);let H=E=>new ht(E,E);dt={},dt.trav=e({map:B.map,normalMap:B.normal,normalScale:H(.9),roughness:.9}),dt.travIn=e({map:B.map,normalMap:B.normal,color:9077108,roughness:.95,envMapIntensity:.4}),dt.travSeat=e({map:B.map,normalMap:B.normal,color:15657439,roughness:.88}),dt.marble=e({map:n.map,normalMap:n.normal,roughness:.48}),dt.marbleArch=dt.marble,dt.marbleV=e({map:n.map,normalMap:n.normal,roughness:.5,vertexColors:!0}),dt.travSeatV=e({map:B.map,normalMap:B.normal,color:15657439,roughness:.88,vertexColors:!0}),dt.marbleDS=e({map:n.map,normalMap:n.normal,roughness:.48,side:t}),dt.porphyryWall=e({map:n.map,normalMap:n.normal,color:15919583,roughness:.5}),dt.giallo=e({color:14069860,roughness:.4,normalMap:u,normalScale:H(.8)}),dt.flutedWhite=e({color:15920612,roughness:.48,normalMap:u,normalScale:H(.9)}),dt.granite=e({color:11183258,roughness:.42}),dt.porphyry=e({color:9059122,roughness:.35}),dt.pavonazzetto=e({color:15129574,roughness:.5}),dt.gold=e({color:13804370,metalness:1,roughness:.32,envMapIntensity:3.2}),dt.goldDS=e({color:13804370,metalness:1,roughness:.36,envMapIntensity:3.2,side:t}),dt.bronze=e({color:10253890,metalness:1,roughness:.42,envMapIntensity:3}),dt.goldRoof=e({normalMap:g.normal,normalScale:H(1.4),color:15121762,metalness:.7,roughness:.4,side:t,envMapIntensity:2.6}),dt.roof=e({map:g.map,normalMap:g.normal,roughness:.85}),dt.roofDS=e({map:g.map,normalMap:g.normal,roughness:.85,side:t}),dt.roofB=e({map:g.map,normalMap:g.normal,roughness:.85,side:t,vertexColors:!0}),dt.wood=e({map:C.map,normalMap:C.normal,roughness:.85}),dt.woodV=e({map:C.map,normalMap:C.normal,roughness:.85,vertexColors:!0}),dt.woodDoor=e({map:C.map,normalMap:C.normal,color:10122838,roughness:.8}),dt.bark=e({color:5915957,roughness:.95}),dt.lead=e({color:9276294,roughness:.55,metalness:.3}),dt.leadDS=e({color:9276294,roughness:.55,metalness:.3,side:t}),dt.foliage=e({color:6455370,map:i.map,normalMap:i.normal,roughness:.95}),dt.cypress=e({color:4218938,map:i.map,normalMap:i.normal,roughness:.95}),dt.dark=new Mi({color:1577743}),dt.vomDark=e({color:1971986,roughness:1,envMapIntensity:0}),dt.door=e({color:5192740,metalness:.6,roughness:.45,envMapIntensity:2}),dt.slab=e({map:o.map,normalMap:o.normal,roughness:.92}),dt.slabV=e({map:o.map,normalMap:o.normal,roughness:.92,vertexColors:!0}),dt.slabRing=e({map:o.map,normalMap:o.normal,roughness:.9,color:16052198,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),dt.basalt=e({map:a.map,normalMap:a.normal,roughness:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),dt.curb=e({map:B.map,normalMap:B.normal,color:15261903,roughness:.9}),dt.sand=e({map:s.map,normalMap:s.normal,roughness:1}),dt.grass=e({map:r.map,normalMap:r.normal,roughness:1,vertexColors:!0}),dt.gardenGrass=e({map:r.map,normalMap:r.normal,color:12570784,roughness:1,vertexColors:!0}),dt.brick=e({map:l.map,normalMap:l.normal,roughness:.9}),dt.brickV=e({map:l.map,normalMap:l.normal,roughness:.9,vertexColors:!0}),dt.brickFacade=e({map:Q.map,normalMap:Q.normal,roughness:.9}),dt.brickB=e({map:Q.map,normalMap:Q.normal,roughness:.9,vertexColors:!0}),dt.plasterB=e({map:w.map,normalMap:w.normal,roughness:.92,vertexColors:!0}),dt.plasterFlat=e({color:14274752,roughness:.95,vertexColors:!0});let c=Cf();Re(c.map,4,3.6),Re(c.normal,4,3.6),dt.shopB=e({map:c.map,normalMap:c.normal,roughness:.92,vertexColors:!0}),dt.plasterPlain=e({color:15261647,roughness:.92}),dt.archFacade=e({map:m.map,normalMap:m.normal,roughness:.9,vertexColors:!0}),dt.relief=e({color:15722973,normalMap:G,normalScale:H(1.3),roughness:.5}),dt.cloth=e({map:Ff(),side:t,roughness:.95}),dt.purple=e({color:7019596,roughness:.8}),dt.clothDS=dt.cloth,dt.terracotta=e({color:12085322,roughness:.75}),dt.red=e({color:10103580,roughness:.8}),dt.rope=new Ks({color:4865326,transparent:!0,opacity:.45}),dt.water=e({color:5210512,roughness:.06,metalness:.15,normalMap:I,normalScale:H(.5),transparent:!0,opacity:.93,envMapIntensity:3}),dt.waterFilm=e({color:15135735,roughness:.05,metalness:.2,transparent:!0,opacity:.55,alphaMap:p,depthWrite:!1,envMapIntensity:3}),dt.inscr=e({map:zh(["IMP \xB7 CAES \xB7 FL \xB7 CONSTANTINO \xB7 MAXIMO","P \xB7 F \xB7 AVGVSTO \xB7 S \xB7 P \xB7 Q \xB7 R","QVOD \xB7 INSTINCTV \xB7 DIVINITATIS \xB7 MENTIS","MAGNITVDINE \xB7 CVM \xB7 EXERCITV \xB7 SVO","TAM \xB7 DE \xB7 TYRANNO \xB7 QVAM \xB7 DE \xB7 OMNI \xB7 EIVS","FACTIONE \xB7 VNO \xB7 TEMPORE \xB7 IVSTIS","REMPVBLICAM \xB7 VLTVS \xB7 EST \xB7 ARMIS","ARCVM \xB7 TRIVMPHIS \xB7 INSIGNEM \xB7 DICAVIT"]),roughness:.55}),dt.inscrT=e({map:zh(["SENATVS","POPVLVSQVE \xB7 ROMANVS","DIVO \xB7 TITO \xB7 DIVI \xB7 VESPASIANI \xB7 F","VESPASIANO \xB7 AVGVSTO"],{W:1024,H:420}),roughness:.55});let h=Bf(76);return dt.numerals=e({map:h.tex,alphaTest:.35,roughness:.9}),dt.markerOpen=kh(!1),dt.markerDone=kh(!0),dt.sign=zf("CIRCUS MAXIMUS","geradeaus"),h}var ic=new Map,pr=16,lp=(A,e)=>A*10007+e;function fr(A){let e=A.type==="circle"?A.r:Math.max(A.hw,A.hd)*1.42;for(let t=Math.floor((A.x-e)/pr);t<=Math.floor((A.x+e)/pr);t++)for(let B=Math.floor((A.z-e)/pr);B<=Math.floor((A.z+e)/pr);B++){let n=lp(t,B);ic.has(n)||ic.set(n,[]),ic.get(n).push(A)}}var ys=.4;function Co(A,e,t,B=0){let n=Math.cos(B),o=Math.sin(B);fr({...A,x:e+A.x*n+A.z*o,z:t-A.x*o+A.z*n,rot:(A.rot||0)+B})}function sc(A,e){if(!Yl(A,e,Pn)||gs(A,e,Pn)<ys||qf(A,e,ys))return!0;let t=ic.get(lp(Math.floor(A/pr),Math.floor(e/pr)));if(t){for(let B of t)if(B.type==="circle"){if(Math.hypot(A-B.x,e-B.z)<B.r+ys)return!0}else if(B.rot){let n=A-B.x,o=e-B.z,a=Math.cos(B.rot),s=Math.sin(B.rot);if(Math.abs(n*a-o*s)<B.hw+ys&&Math.abs(n*s+o*a)<B.hd+ys)return!0}else if(Math.abs(A-B.x)<B.hw+ys&&Math.abs(e-B.z)<B.hd+ys)return!0}return!1}async function C_(A){Pi("Das Kolosseum wird errichtet \u2026",.35),await dr(),(()=>{const amph=Xf(dt,A);amph.userData.romArena=true;me.add(amph)})();for(let[m,u]of Ye.cippi)fr({type:"circle",x:m,z:u,r:.38});Pi("Brunnen, B\xF6gen und Tempel entstehen \u2026",.5),await dr();let e=Yf(dt);e.position.set(-117,0,53),me.add(e),fr({type:"circle",x:-117,z:53,r:8.3});let t=Wh(dt,{W:25.9,Dp:7.4,H:13,ops:[{cx:0,w:6.5,spring:8.2},{cx:-8.03,w:3.36,spring:5.72},{cx:8.03,w:3.36,spring:5.72}],cols:[-11.33,-4.8,4.8,11.33],colR:.45,pedH:3.6,entH:2,atticH:6,insc:dt.inscr,inscW:7.4,inscH:4.5,statues:!0,tondi:[[-9.21,9.7,1.15],[-6.85,9.7,1.15],[6.85,9.7,1.15],[9.21,9.7,1.15]],friezes:[[-8.03,8.02,4.3,.85],[8.03,8.02,4.3,.85]],panels:[[-8.06,18,3.6,3.4],[8.06,18,3.6,3.4]]});t.group.position.set(-110,0,85),t.group.rotation.y=.16,me.add(t.group),t.obstacles.forEach(m=>Co(m,-110,85,.16));let B=Wh(dt,{W:13.5,Dp:4.75,H:10.2,ops:[{cx:0,w:5.36,spring:5.62}],cols:[-5.85,-3.6,3.6,5.85],colR:.38,pedH:2.4,entH:1.6,atticH:3.6,insc:dt.inscrT,inscW:6.6,inscH:2.7,colMat:dt.flutedWhite,friezes:[],tondi:[]});B.group.position.set(-305,Ne(-305,43)-.4,43),B.group.rotation.y=Math.PI/2,me.add(B.group),B.obstacles.forEach(m=>Co(m,-305,43,Math.PI/2));let n=Zf(dt);n.group.position.set(-122,0,-38),me.add(n.group),n.obstacles.forEach(m=>Co(m,-122,-38));let o=Jf(dt);o.group.position.set(-220,0,0),me.add(o.group),o.obstacles.forEach(m=>Co(m,-220,0));let a=Xh(dt);a.group.position.set(205,0,-60),a.group.rotation.y=-.33,me.add(a.group),a.obstacles.forEach(m=>Co(m,205,-60,-.33));for(let[m,u,I,p]of[[330,-40,70,60],[310,75,80,58]]){let G=Xh(dt,{LX:I,LZ:p,arena:!1,gate:!1});G.group.position.set(m,Ne(m,u),u),G.group.rotation.y=-.33,me.add(G.group)}me.add(Kf(dt,Kn.p0,Kn.p1,Ne,Kn.top,Kn.road)),forumBau(dt),circusBau(dt),foAquaeduktPfeiler();let s=$f(dt,dt.sign);s.position.set(-80,0,248),me.add(s),fr({type:"circle",x:-80,z:248,r:.3});let r=[[-165,74,Math.PI],[-240,75,Math.PI],[-107.5,62.5,.8],[-126.5,62.5,-.8],[-107.5,43.5,2.35],[-126.5,43.5,-2.35],[-128,-18,.3],[-116,-18,.3]],i=[],g=[],C=[];r.forEach(([m,u,I],p)=>{let G=new Oe().setFromEuler(new Ge(0,I,0));i.push(new jt().compose(new N(m,0,u),G,new N(1,1,1))),(p%3===1?C:g).push(new jt().compose(new N(m,2.15,u),G,new N(1,1,1))),fr({type:"box",x:m,z:u,hw:.75,hd:.75})});let l=(m,u,I)=>{let p=new Tn(m,u,I.length);I.forEach((G,H)=>p.setMatrixAt(H,G)),p.castShadow=p.receiveShadow=!0,p.computeBoundingSphere(),me.add(p)};l(te([Ct(-.72,.72,0,.28,-.72,.72),Ct(-.6,.6,.28,1.88,-.6,.6),Ct(-.72,.72,1.88,2.15,-.72,.72)]),dt.marble,i),l(Ci(2.7),dt.marble,g),l(Ci(2.7),dt.bronze,C),me.add(op(dt,fr)),Pi("Strassen werden gepflastert \u2026",.62),await dr(),me.add(tp(dt)),me.add(ep(dt)),me.add(np(dt)),Pi("Die Stadt w\xE4chst \u2026",.75),await dr();let w=ip(dt);w.group.userData.romDistrict=true,me.add(w.group),cp.push(...w.group.children);let Q=sp(dt);Q.group.userData.romDistrict=true,me.add(Q.group),Pi("Pinien werden gepflanzt \u2026",.88),await dr(),me.add(rp(dt,{pine:[...w.trees.pine,...Q.trees.pine],cyp:[...w.trees.cyp,...Q.trees.cyp]}))}var Nt={x:-128,z:26,yaw:0,pitch:.06,vx:0,vz:0,bob:0,eye:1.55};Nt.yaw=Math.atan2(-(0-Nt.x),-(8-Nt.z));var hn=new Set,Bn={x:0,y:0,id:null},$n={id:null,x:0,y:0},Qt={mode:"loading",t:0,dur:1,from:null,to:null,after:null,intro:Math.PI+.75,view:null,time:0},ji=new Set;try{JSON.parse(localStorage.getItem("rom320-v2-visited")||"[]").forEach(A=>ji.add(A))}catch{}var ui=null,mr=null,On={t:0,n:0,stage:0},rc=0,qh=!1,cp=[];function hp(){let A=new N(Nt.x,Ne(Nt.x,Nt.z)+Nt.eye,Nt.z),e=new Oe().setFromEuler(new Ge(Nt.pitch,Nt.yaw,0,"YXZ"));return{p:A,q:e}}function I_(A,e){let t=new an;return t.position.copy(A),t.lookAt(e),t.quaternion.clone()}function Kh(A,e,t,B,n=0){Qt.from={p:Se.position.clone(),q:Se.quaternion.clone()},Qt.to={p:A,q:e},Qt.t=0,Qt.dur=t,Qt.after=B,Qt.arc=n,Qt.mode="tween"}var P_=A=>A<.5?4*A*A*A:1-Math.pow(-2*A+2,3)/2;function up(A){let e=0,t=0,B=0;ui||((hn.has("KeyW")||hn.has("ArrowUp"))&&(e+=1),(hn.has("KeyS")||hn.has("ArrowDown"))&&(e-=1),hn.has("KeyA")&&(t-=1),hn.has("KeyD")&&(t+=1),hn.has("ArrowLeft")&&(B+=1),hn.has("ArrowRight")&&(B-=1),e+=-Bn.y,t+=Bn.x),Nt.yaw+=B*1.9*A;let n=Math.hypot(e,t);n>1&&(e/=n,t/=n);let o=hn.has("ShiftLeft")||hn.has("ShiftRight")||Math.hypot(Bn.x,Bn.y)>.9?10:5,a=-Math.sin(Nt.yaw),s=-Math.cos(Nt.yaw),r=Math.cos(Nt.yaw),i=-Math.sin(Nt.yaw),g=(a*e+r*t)*o,C=(s*e+i*t)*o,l=1-Math.exp(-A*9);Nt.vx+=(g-Nt.vx)*l,Nt.vz+=(C-Nt.vz)*l;let w=Nt.vx*A,Q=Nt.vz*A,m=Math.max(1,Math.ceil(Math.hypot(w,Q)/.2));w/=m,Q/=m;let u=0;for(let G=0;G<m;G++)scL(Nt.x+w,Nt.z+Q)?scL(Nt.x+w,Nt.z)?scL(Nt.x,Nt.z+Q)?(Nt.vx*=.3,Nt.vz*=.3):(Nt.z+=Q,u+=Math.abs(Q),Nt.vx*=.5):(Nt.x+=w,u+=Math.abs(w),Nt.vz*=.5):(Nt.x+=w,Nt.z+=Q,u+=Math.hypot(w,Q));Nt.bob+=u*1.7;let I=Math.hypot(Nt.vx,Nt.vz),p=Ne(Nt.x,Nt.z);Se.position.set(Nt.x,p+Nt.eye+Math.sin(Nt.bob)*.035*li(I/5,0,1.5),Nt.z),Se.rotation.set(Nt.pitch,Nt.yaw,Math.sin(Nt.bob*.5)*.002*li(I/5,0,1),"YXZ")}var $h=[],FIG={bodies:RomaKoerper,types:RomaKleidung,frames:{m:[["Walk",10],["Idle",6],["SwordSlash",8]],f:[["Walk",10],["Idle",6]]},lo:[-1.4,-.2,-1.4],size:[2.8,2.6,2.8]},FigCache={},FigMat=null;function figB64(A,e){let t=atob(A),B=new Uint8Array(t.length);for(let n=0;n<t.length;n++)B[n]=t.charCodeAt(n);return e?new e(B.buffer):B}function figLin(A){return A/=255,A<=.04045?A/12.92:Math.pow((A+.055)/1.055,2.4)}function figGeo(A){if(FigCache[A])return FigCache[A];let e=FIG.types[A],t=FIG.bodies[e.body],B=e.acc,n=FIG.lo,o=FIG.size,a=FIG.frames[e.body],s=t.nv,r=B.nv,i=s+r,g=a.reduce((X,D)=>X+D[1],0),C=figB64(t.pos,Uint16Array),l=figB64(B.pos,Uint16Array),w=[];for(let X=0;X<g;X++){let D=new Float32Array(i*3);for(let K=0;K<s*3;K++)D[K]=n[K%3]+C[X*s*3+K]/65535*o[K%3];for(let K=0;K<r*3;K++)D[s*3+K]=n[K%3]+l[X*r*3+K]/65535*o[K%3];w.push(D)}let Q=a[0][1],m=w[Q],u=new Float32Array(i*3),I=figB64(t.mat),p=figB64(B.col),G=e.cols.map(X=>[1,3,5].map(D=>figLin(parseInt(X.substr(D,2),16))));for(let X=0;X<s;X++)u.set(G[I[X]],X*3);for(let X=0;X<r*3;X++)u[s*3+X]=figLin(p[X]);let H=figB64(t.idx,Uint16Array),c=figB64(B.idx,Uint16Array),h=new Uint16Array(H.length+c.length);h.set(H);for(let X=0;X<c.length;X++)h[H.length+X]=c[X]+s;let E=new xe;E.setAttribute("position",new De(m.slice(),3)),E.setAttribute("color",new De(u,3)),E.setIndex(new De(h,1)),E.morphAttributes.position=w.map(X=>{let D=new Float32Array(i*3);for(let K=0;K<D.length;K++)D[K]=X[K]-m[K];return new De(D,3)}),E.morphTargetsRelative=!0,E.computeBoundingSphere(),E.boundingSphere.radius+=1.2;let d={},J=0;for(let[X,D]of a)d[X]=[J,D],J+=D;return FigCache[A]={g:E,start:d,nf:g}}function figMesh(A){FigMat||(FigMat=new Gi({vertexColors:!0,flatShading:!0,roughness:.85,metalness:0}));let e=figGeo(A),t=new ce(e.g,FigMat);return t.castShadow=!0,t.userData.fig=e,t.morphTargetInfluences=new Array(e.nf).fill(0),t}function figPose(A,e,t,B,n){let o=A.userData.fig,a=A.morphTargetInfluences;a.fill(0);let s=(i,g,C)=>{if(C<=.001||!o.start[i])return;let[l,w]=o.start[i],Q=(g%1+1)%1*w,m=Math.floor(Q),u=Q-m;a[l+m]+=C*(1-u),a[l+(m+1)%w]+=C*u},r=n?n[2]:0;s("Walk",t,e*(1-r)),s("Idle",B/4.21,(1-e)*(1-r)),n&&s(n[0],n[1],r)}var LEUTE_INFO={sklave:{title:"Der Sklave",latin:"servus",when:"Stand: Sklaven",dot:"#d8cfb8",text:["Salve! Ich bin ein Sklave. Das heisst: Ich geh\xF6re einem reichen R\xF6mer, so wie ihm sein Haus oder sein Wagen geh\xF6rt.","Ich wurde auf dem Sklavenmarkt verkauft. Jetzt trage ich jeden Tag Wasser vom Brunnen ins Haus meines Herrn, putze, koche und schleppe Lasten. Lohn bekomme ich keinen.","Wenn ich fleissig bin, l\xE4sst mich mein Herr vielleicht einmal frei. Dann bin ich ein Freigelassener und darf eigenes Geld verdienen."],fact:"In Rom lebten sehr viele Sklavinnen und Sklaven. Viele waren Kriegsgefangene aus fernen L\xE4ndern. Auch ihre Kinder waren wieder Sklaven."},plebejer:{title:"Der Plebejer",latin:"plebeius",when:"Stand: Plebejer",dot:"#86684a",text:["Salve! Ich bin ein Plebejer. So wie ich leben die meisten Menschen in Rom: Handwerker, H\xE4ndler, B\xE4cker und Arbeiter, die jeden Tag neu eine Arbeit suchen.","Ich wohne mit meiner Familie in einem kleinen Zimmer im dritten Stock eines Mietshauses. Kochen k\xF6nnen wir dort kaum. Darum kaufen wir warmes Essen an der Strasse.","Der Kaiser schenkt uns Getreide f\xFCr Brot und l\xE4dt uns ins Kolosseum ein. Die Leute sagen dazu: \xABBrot und Spiele\xBB. So bleiben wir zufrieden."],fact:"Plebejer waren freie B\xFCrger Roms. Aber sie hatten viel weniger Geld und Macht als die vornehmen Familien."},ritter:{title:"Der Ritter",latin:"eques",when:"Stand: Ritter",dot:"#71794a",text:["Salve! Ich bin ein Ritter. Fr\xFCher k\xE4mpften die Ritter zu Pferd im Heer. Heute sind wir reiche Kaufleute, Geldverleiher und Beamte.","Wer Ritter sein will, braucht viel Geld: 400\xA0000 Sesterzen. So heissen die r\xF6mischen M\xFCnzen. Davon k\xF6nnte eine Familie aus dem Volk viele Jahre leben.","Du erkennst mich am goldenen Ring an meinem Finger und an den schmalen Purpurstreifen auf meiner Tunika."],fact:"Im Kolosseum sassen die Ritter direkt hinter den Senatoren, also auf sehr guten Pl\xE4tzen."},senator:{title:"Der Senator",latin:"senator",when:"Stand: Senatoren",dot:"#ece5d3",text:["Salve! Ich bin ein Senator. Ich bin gerade auf dem Weg zum Forum. Dort trifft sich der Senat in einem grossen Haus, der Kurie.","Fr\xFCher hat der Senat \xFCber Krieg und Frieden bestimmt. Heute hat der Kaiser das letzte Wort. Aber wir Senatoren sind immer noch sehr vornehm und reich.","Meine Toga ist aus feiner weisser Wolle. Senatoren tragen einen breiten Purpurstreifen und rote Schuhe."],fact:"Auf vielen Bauwerken steht SPQR. Das heisst \xABSenatus Populusque Romanus\xBB: der Senat und das Volk von Rom."},patrizierin:{title:"Die Patrizierin",latin:"patricia",when:"Stand: Patrizier",dot:"#4d6d8c",text:["Salve! Meine Familie geh\xF6rt zu den Patriziern, den \xE4ltesten und vornehmsten Familien Roms. Unsere Vorfahren lebten schon zur Zeit der K\xF6nige.","Fr\xFCher durften nur Patrizier Rom regieren. Die Plebejer haben lange daf\xFCr gek\xE4mpft, dass sie auch mitbestimmen d\xFCrfen.","Ich trage eine lange Stola und dar\xFCber einen Mantel, die Palla. W\xE4hlen oder ein Amt haben durfte ich als Frau aber nicht."],fact:"Reiche R\xF6merinnen liessen ihre Kleider mit teuren Farben f\xE4rben. Arme Leute und Sklaven trugen meist ungef\xE4rbte Wolle."},gladiator:{title:"Der Gladiator",latin:"gladiator",when:"Meist Sklaven",dot:"#a9aaa4",text:["Ave! Ich bin Felix, ein Gladiator. Ich k\xE4mpfe mit grossem Schild, kurzem Schwert und einem Helm mit hohem Kamm.","Die meisten Gladiatoren sind Sklaven, Kriegsgefangene oder Verbrecher. Ich wohne und trainiere in der Gladiatorenschule. Ein Gang unter der Erde f\xFChrt direkt ins Kolosseum.","Wer oft gewinnt, wird ber\xFChmt wie heute ein Fussballstar. Und wer ganz viel Gl\xFCck hat, bekommt ein Holzschwert, die Rudis. Dann ist er frei."],fact:"Kaiser Konstantin mochte die Gladiatorenk\xE4mpfe nicht. Im Jahr 325 n. Chr. wollte er sie verbieten. Ganz aufgeh\xF6rt haben sie aber erst etwa 100 Jahre sp\xE4ter."},soldat:{title:"Der Soldat",latin:"miles",when:"Das Heer",dot:"#a1301f",text:["Salve! Ich bin Soldat im Heer von Kaiser Konstantin. Mit meinen Kameraden marschiere ich durch die Stadt und sorge f\xFCr Ordnung.","Vielleicht kennst du R\xF6mer-Soldaten mit eckigem Schild und einem Panzer aus Metallstreifen. So sahen die Soldaten vor 200 Jahren aus. Heute tragen wir ein Kettenhemd aus Tausenden kleiner Eisenringe, Hosen, einen runden Helm, einen ovalen Schild und einen Speer.","Auf unseren Schilden siehst du ein X und ein P \xFCbereinander. So beginnt das Wort \xABChristus\xBB in griechischer Schrift. Kaiser Konstantin liess das Zeichen vor einer grossen Schlacht auf die Schilde malen. Er glaubte, dass ihm der Gott der Christen hilft. Er gewann die Schlacht."],fact:"Ein Soldat diente mindestens 20 Jahre im Heer. Danach bekam er Geld oder ein St\xFCck Land, um einen Bauernhof zu gr\xFCnden."},kaiser:{title:"Kaiser Konstantin",latin:"Imperator Constantinus",when:"Der Kaiser",dot:"#5e1e52",text:["Ich bin Konstantin, der Kaiser. Ich herrsche \xFCber das ganze R\xF6mische Reich, von Britannien bis nach \xC4gypten.","Den grossen Bogen hier hat mir der Senat geschenkt. Er erinnert an meinen Sieg in einer grossen Schlacht im Jahr 312 n. Chr. Damals k\xE4mpfte ich gegen Maxentius, der auch Kaiser sein wollte.","Nur der Kaiser darf ganz in Purpur gekleidet sein. Auf dem Kopf trage ich einen goldenen Kranz mit Perlen. Im Kolosseum sitze ich in der Kaiserloge."],fact:"Purpur war die teuerste Farbe der Welt. Man gewann sie aus Meeresschnecken. F\xFCr ein einziges Gramm Farbe brauchte man etwa 10\xA0000 Schnecken."}},LEUTE_PLAN=[["sklave",-100,42,14],["sklave",-108,30,12],["sklave",10,-118,22],["sklave",30,112,20],["plebejer",-112,8,16],["plebejer",-20,-112,24],["plebejer",40,-125,20],["plebejer",125,-5,22],["plebejer",0,118,20],["plebejer",140,110,16],["ritter",110,-40,20],["ritter",60,105,20],["senator",-205,64,26],["senator",-250,62,24],["senator",-60,85,16],["patrizierin",-60,-110,20],["patrizierin",90,115,18],["patrizierin",-45,80,14],["gladiator",140,-82,10],["kaiser",-95,97,0,!0,-2.2],["plebejer",0,0,0,!1,0,null,[0,0]],["sklave",0,0,0,!1,0,null,[0,1]],["plebejer",0,0,0,!1,0,null,[0,2]],["patrizierin",0,0,0,!1,0,null,[1,0]],["sklave",0,0,0,!1,0,null,[1,1]],["plebejer",0,0,0,!1,0,null,[2,0]],["plebejer",0,0,0,!1,0,null,[2,1]],["sklave",0,0,0,!1,0,null,[2,2]],["ritter",0,0,0,!1,0,null,[3,0]],["patrizierin",0,0,0,!1,0,null,[3,1]],["sklave",0,0,0,!1,0,null,[3,2]],["plebejer",0,0,0,!1,0,null,[4,0]],["sklave",0,0,0,!1,0,null,[4,1]],["plebejer",0,0,0,!1,0,null,[4,2]],["senator",0,0,0,!1,0,null,[5,0]],["sklave",0,0,0,!1,0,null,[5,1]],["plebejer",0,0,0,!1,0,null,[5,2]],["plebejer",0,0,0,!1,0,null,[6,0]],["patrizierin",0,0,0,!1,0,null,[6,1]],["sklave",0,0,0,!1,0,null,[7,0]],["plebejer",0,0,0,!1,0,null,[7,1]],["plebejer",0,0,0,!1,0,null,[7,2]],["senator",0,0,0,!1,0,null,[8,0]],["sklave",0,0,0,!1,0,null,[8,1]],["plebejer",0,0,0,!1,0,null,[9,0]],["sklave",0,0,0,!1,0,null,[9,1]],["patrizierin",0,0,0,!1,0,null,[10,0]],["sklave",0,0,0,!1,0,null,[10,1]],["ritter",0,0,0,!1,0,null,[10,2]],["plebejer",0,0,0,!1,0,null,[11,0]],["plebejer",0,0,0,!1,0,null,[11,1]],["soldat",0,0,0,!1,0,[0,0]],["soldat",0,0,0,!1,0,[0,1]],["soldat",0,0,0,!1,0,[1,0]],["soldat",0,0,0,!1,0,[1,1]],["soldat",0,0,0,!1,0,[2,0]],["soldat",0,0,0,!1,0,[2,1]],["soldat",0,0,0,!1,0,[3,0]],["soldat",0,0,0,!1,0,[3,1]]],Leute=[],LEUTE_S=.207;function leuteBlase(A){let e=Rn(128,128),t=e.getContext("2d");t.fillStyle="rgba(40,20,10,0.45)",t.beginPath(),t.ellipse(64,60,52,40,0,0,Math.PI*2),t.fill(),t.fillStyle=A?"#f6f0e2":"#ffe7a3",t.strokeStyle="#5a2a12",t.lineWidth=6,t.beginPath(),t.ellipse(64,56,50,38,0,0,Math.PI*2),t.moveTo(44,88),t.lineTo(34,116),t.lineTo(66,92),t.fill(),t.stroke(),t.beginPath(),t.ellipse(64,56,47,35,0,0,Math.PI*2),t.fill(),t.fillStyle="#5a2a12";for(let B=0;B<3;B++)t.beginPath(),t.arc(40+B*24,56,7,0,Math.PI*2),t.fill();return ci(e,!0)}function leuteFrei(A,e,t,B){let n=Math.hypot(t-A,B-e),o=Math.max(1,Math.ceil(n/.6));for(let a=1;a<=o;a++)if(sc(A+(t-A)*a/o,e+(B-e)*a/o))return!1;return!0}function leuteBau(){let t=new Zs({map:leuteBlase(!1),transparent:!0,depthWrite:!1});LEUTE_PLAN.forEach(([B,n,o,a,s,r,i,g],C)=>{let w=new Te,Q=[],m=figMesh(B);w.add(m);let u=new Gr(t);u.scale.set(.62,.62,1),u.position.y=2.2,u.renderOrder=6,w.add(u);let I=n,p=o;for(let H=0;H<40&&!i&&!g&&sc(I,p);H++)I=n+(Math.random()-.5)*(4+H),p=o+(Math.random()-.5)*(4+H);let G=Object.assign({kind:"person",id:"p:"+B,type:B,troop:i,strom:g,g:w,legs:Q,fig:m,bubble:u,x:I,z:p,home:[n,o],R:a,still:!!s,baseHead:r||0,head:r||Math.random()*6.28,wantHead:r||0,tx:null,wait:Math.random()*3,speed:1.05+Math.random()*.35,phase:0,amp:0,seed:C*1.7},LEUTE_INFO[B]);me.add(w),Leute.push(G)}),leuteUpdate(0)}var TRUPP_WEG=[[-296,59],[-150,59],[-136,55],[-134,41],[-130,38],[-106,38],[-102,42],[-102,63],[-107,68],[-150,68],[-296,68],[-303,63.5]],Trupp={S:0,pts:null,len:0};function truppBau(){let A=TRUPP_WEG.map(t=>t.slice());for(let t=0;t<4;t++){let B=[];for(let n=0;n<A.length;n++){let o=A[n],a=A[(n+1)%A.length];B.push([o[0]*.75+a[0]*.25,o[1]*.75+a[1]*.25],[o[0]*.25+a[0]*.75,o[1]*.25+a[1]*.75])}A=B}let e=[0];for(let t=1;t<=A.length;t++)e.push(e[t-1]+Math.hypot(A[t%A.length][0]-A[t-1][0],A[t%A.length][1]-A[t-1][1]));Trupp.pts=A,Trupp.acc=e,Trupp.len=e[A.length]}function truppAt(A){let e=Trupp.pts,t=Trupp.acc,B=Trupp.len;A=(A%B+B)%B;let n=0,o=e.length;for(;o-n>1;){let l=n+o>>1;t[l]<=A?n=l:o=l}let a=e[n],s=e[(n+1)%e.length],r=(A-t[n])/(t[n+1]-t[n]||1),i=s[0]-a[0],g=s[1]-a[1],C=Math.hypot(i,g)||1;return[a[0]+i*r,a[1]+g*r,i/C,g/C]}function truppUpdate(A){Trupp.pts||truppBau();let e=Leute.filter(n=>n.troop);if(!e.length)return;let t=Qt.mode==="walk",B=e.some(n=>ui===n||t&&Math.hypot(Nt.x-n.x,Nt.z-n.z)<4.2);B||(Trupp.S+=1.25*A);for(let n of e){let[o,a,s,r]=truppAt(Trupp.S-n.troop[0]*1.8),i=(n.troop[1]-.5)*1.5;n.x=o-r*i,n.z=a+s*i,n.tWalk=!B,n.tHead=Math.atan2(s,r),n.phase=Trupp.S*2.9}}var STROM_WEGE=[[[-206,64],[-144,56],[-136,50],[-112,0],[-104,0],[-70,0]],[[-78,132],[-100,46],[-114,20],[-114,2],[-112,0],[-104,0],[-70,0]],[[-108,-122],[-112,-14],[-114,-2],[-112,0],[-104,0],[-70,0]],[[224,8],[112,0],[104,0],[70,0]],[[50,-136],[58,-84],[56,-80],[110,-2],[112,0],[104,0],[70,0]],[[120,132],[114,2],[112,0],[104,0],[70,0]]],Strom=[];function stromBau(){Strom=[];for(let A=0;A<12;A++){let e=STROM_WEGE[A%6],t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));let B=t[e.length-1];Strom.push({P:e,acc:t,len:B,S:B*(A<6?.1+Math.random()*.3:.55+Math.random()*.3),wait:0})}}function stromAt(A,e){let t=A.P,B=A.acc,n=0;for(e=Math.max(0,Math.min(A.len-.001,e));n<t.length-2&&B[n+1]<=e;)n++;let o=t[n],a=t[n+1],s=(e-B[n])/(B[n+1]-B[n]||1),r=a[0]-o[0],i=a[1]-o[1],g=Math.hypot(r,i)||1;return[o[0]+r*s,o[1]+i*s,r/g,i/g]}function stromUpdate(A){Strom.length||stromBau();let e=Qt.mode==="walk";Strom.forEach((t,B)=>{let n=Leute.filter(s=>s.strom&&s.strom[0]===B);if(!n.length)return;let o=Math.floor((n.length-1)/2)*1.4;if(t.wait>0){if(t.wait-=A,t.wait<=0){let s=t.P[0];Math.hypot(Nt.x-s[0],Nt.z-s[1])<40?t.wait=2:t.S=0}for(let s of n)s.hidden=!0;return}let a=n.some(s=>ui===s||e&&!s.hidden&&Math.hypot(Nt.x-s.x,Nt.z-s.z)<3.6);if(a||(t.S+=1.2*A),t.S-o>=t.len-.05)return void(t.wait=4+Math.random()*12);for(let s of n){let r=s.strom[1],[i,g,C,l]=stromAt(t,t.S-Math.floor(r/2)*1.4),w=n.length-1===r&&r%2===0?0:(r%2-.5)*1.1;Math.abs(i)<112&&Math.abs(g)<6&&(w*=.5),s.x=i-l*w,s.z=g+C*w,s.tWalk=!a,s.tHead=Math.atan2(C,l),s.phase=t.S*2.9+r,s.hidden=Math.abs(s.x)<80&&Math.abs(s.z)<8}})}function leuteUpdate(A){truppUpdate(A),stromUpdate(A);let e=Qt.mode==="walk",t=Nt.x,B=Nt.z;for(let n of Leute){let o=Math.hypot(t-n.x,B-n.z),a=!1;if(n.troop||n.strom)a=n.tWalk,n.wantHead=e&&o<3.6&&!a||ui===n?Math.atan2(t-n.x,B-n.z):n.tHead;else if(e&&o<4.5||ui===n)n.wantHead=Math.atan2(t-n.x,B-n.z);else if(n.still)n.wantHead=n.baseHead+Math.sin(Qt.time*.25+n.seed)*.5;else if(n.wait>0)n.wait-=A;else if(n.tx){let C=n.tx[0]-n.x,l=n.tx[1]-n.z,w=Math.hypot(C,l);if(w<.25)n.tx=null,n.wait=1.5+Math.random()*5;else{let Q=Math.min(w,n.speed*A),m=n.x+C/w*Q,u=n.z+l/w*Q;e&&Math.hypot(t-m,B-u)<1.3||Leute.some(p=>p!==n&&Math.hypot(p.x-m,p.z-u)<.9&&Math.hypot(p.x-m,p.z-u)<Math.hypot(p.x-n.x,p.z-n.z))?(n.wait=.6+Math.random(),Math.random()<.5&&(n.tx=null)):(n.x=m,n.z=u,n.phase+=Q*2.9,a=!0,n.wantHead=Math.atan2(C,l))}}else{n.wait=.5;for(let C=0;C<8;C++){let l=Math.random()*6.283,w=3+Math.random()*n.R,Q=n.home[0]+Math.cos(l)*w,m=n.home[1]+Math.sin(l)*w;if(leuteFrei(n.x,n.z,Q,m)){n.tx=[Q,m],n.wait=0;break}}}let s=((n.wantHead-n.head)%6.283+9.425)%6.283-3.1416;n.head+=s*Math.min(1,A*5),n.amp+=((a?1:0)-n.amp)*Math.min(1,A*6);let r=Math.sin(n.phase)*.42*n.amp;n.legs.length&&(n.legs[0].rotation.x=r,n.legs[1].rotation.x=-r);let i=n.fig?0:Math.abs(Math.cos(n.phase))*.03*n.amp;n.g.position.set(n.x,Ne(n.x,n.z)+i,n.z),n.g.rotation.y=n.head,n.g.rotation.z=n.legs.length||n.fig?0:Math.sin(n.phase)*.03*n.amp;let g=Math.hypot(Se.position.x-n.x,Se.position.z-n.z);n.fig&&n.g.visible&&g<120&&figPose(n.fig,n.amp,n.phase/4.3,Qt.time+n.seed*3.1),n.g.visible=g<260&&!n.hidden,n.sh!==g<70&&(n.sh=g<70,n.g.traverse(C=>C.isMesh&&(C.castShadow=n.sh))),n.bubble.visible=!ji.has(n.id)&&!n.strom&&(!n.troop||n.troop[0]===0&&n.troop[1]===0),n.bubble.material.opacity=1,n.bubble.position.y=2.2+Math.sin(Qt.time*2.2+n.seed)*.06}}function leuteNah(){let A=null,e=3.6;for(let t of Leute){if(t.hidden)continue;let B=Math.hypot(Nt.x-t.x,Nt.z-t.z);B<e&&(e=B,A=t)}return A}function scL(A,e){if(sc(A,e))return!0;for(let t of Leute){if(t.hidden)continue;let B=Math.hypot(t.x-A,t.z-e);if(B<.6&&B<Math.hypot(t.x-Nt.x,t.z-Nt.z))return!0}return!1}var Beam=null;function beamBau(A){if(!Beam){let a=Rn(4,256),s=a.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"#000"),r.addColorStop(.55,"#444"),r.addColorStop(.9,"#ddd"),r.addColorStop(1,"#fff"),s.fillStyle=r,s.fillRect(0,0,4,256);let i=ci(a,!1);i.wrapS=i.wrapT=1001,Beam={core:new si(.55,.55,80,20,1,!0).translate(0,40,0),glow:new si(1.5,1.5,80,24,1,!0).translate(0,40,0),ring:new io(1.7,2.3,48).rotateX(-Math.PI/2),mat:new Mi({color:16758849,alphaMap:i,transparent:!0,opacity:.6,blending:1,depthWrite:!1,side:2}),rmat:new Mi({color:16762960,transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2})}}let e=Ne(A.pos[0],A.pos[1]),t=new ce(Beam.core,Beam.mat.clone()),B=new ce(Beam.glow,Beam.mat.clone()),n=new ce(Beam.ring,Beam.rmat.clone());for(let a of[t,B])a.position.set(A.pos[0],e,A.pos[1]),a.renderOrder=4,me.add(a);n.position.set(A.pos[0],e+.07,A.pos[1]),n.renderOrder=4,me.add(n);let o=!ji.has(A.id);return t.visible=B.visible=n.visible=o,{core:t,glow:B,ring:n}}function fertigCheck(A){A.kind==="person"?Object.keys(LEUTE_INFO).every(t=>ji.has("p:"+t))&&setTimeout(()=>Qh("Super! Du hast mit allen Menschen gesprochen."),600):Ii.every(e=>ji.has(e.id))&&setTimeout(()=>Qh("Super! Du hast alle Infotafeln gefunden."),600)}var TafelFlug={on:!1,vo:[0,0]};function tafelFlug(A){let e=Gt("panel"),t=innerWidth>600?Math.round((e.offsetWidth+16)/2):0,B=innerWidth>600?0:Math.round(Math.min(e.offsetHeight+8,innerHeight*.7)/2),n=A.view,o=new N(...n.pos),a=new N(...n.target);Qt.view={p:o,tg:a,a0:Math.atan2(o.z-a.z,o.x-a.x),r:Math.hypot(o.x-a.x,o.z-a.z),y:o.y,t:0,sw:n.sw},Gt("hud").classList.add("dim"),Gt("joy").hidden=!0,Gt("prompt").hidden=!0,TafelFlug.on=!0,TafelFlug.vo=[t,B],Qt.voFrom=[0,0],Qt.voTo=[t,B],Kh(o,I_(o,a),2.6,()=>{Qt.mode="orbit"},18)}function tafelZurueck(){TafelFlug.on&&(TafelFlug.on=!1,Qt.voFrom=TafelFlug.vo,Qt.voTo=[0,0],ap())}function viewOffset(A){if(!Qt.voTo)return;let e=Qt.voFrom,t=Qt.voTo,B=e[0]+(t[0]-e[0])*A,n=e[1]+(t[1]-e[1])*A;B||n?Se.setViewOffset(innerWidth,innerHeight,B,n,innerWidth,innerHeight):Se.clearViewOffset(),A>=1&&(Qt.voTo=null)}var FORUM={x:-440,y:7,z:10},CIRCUS={x:-275,z:525,tracks:[]};function flachNe(A,e,t){let B=[[-545,-335,-55,88,7,18],[-415,-88,462,588,0,24]];for(let[n,o,a,s,r,i]of B){let g=Math.max(n-A,0,A-o),C=Math.max(a-e,0,e-s),l=Math.hypot(g,C);if(l>=i)continue;let w=l/i,Q=1-w*w*(3-2*w);t=t+(r-t)*Q}return t}function foBox(A,e,t,B,n,o,a=0){Co({type:"box",x:(A+e)/2,z:(t+B)/2,hw:(e-A)/2,hd:(B-t)/2},n,o,a)}function foRund(A,e,t){fr({type:"circle",x:A,z:e,r:t})}function forumBau(A){let e=new Te,t=FORUM.x,B=FORUM.z;e.position.set(t,FORUM.y,B),fe(e,Ct(-60,70,0,.05,-24,42),A.slab,!1);{let n=[Ct(-40,50,0,15.2,-62.6,-61.4),Ct(-40.6,-39.4,0,15.2,-62,-37),Ct(49.4,50.6,0,15.2,-62,-37)];fe(e,te(n),A.trav),fe(e,Ct(-39.4,49.4,0,.07,-61.4,-37),A.giallo,!1);let o=[],a=[],s=[];for(let l=0;l<16;l++){let w=-38+86*l/15;o.push(je(w,0,-37.6)),a.push(je(w,10.4,-37.6))}for(let l=0;l<13;l++){let w=-34+6.5*l;s.push(je(w,0,-45),je(w,0,-54))}let r=Gh(.62,9.2),i=Gh(.46,5.5);In(e,r.shaft,A.flutedWhite,o),In(e,r.cap,A.marble,o),In(e,i.shaft,A.flutedWhite,a),In(e,i.cap,A.marble,a),In(e,oe(.62,.56,0,15.2,14,0,0,{meters:!1}),A.granite,s),fe(e,te([Ct(-40.6,50.6,9.2,10.4,-38.6,-36.6,{bottom:!0}),Ct(-40.6,50.6,15.2,16.4,-38.6,-36.6,{bottom:!0}),Ct(-40.6,50.6,15.2,16.4,-62.6,-38.6,{bottom:!0})]),A.marble);let g=new pe,C=new pe;g.roof(5,16.4,-49.6,91.2,26,4.6,0,.8),C.gables(5,16.4,-49.6,91.2,26,4.6,0),fe(e,g.geometry(!1),A.roofDS),fe(e,C.geometry(!1),A.marble),fe(e,te([Ct(-39.4,-31,0,1.1,-58,-42)]),A.marble),In(e,Ci(2.3),A.bronze,[je(-36,1.1,-50,Math.PI/2)]),foBox(-40.6,50.6,-63,-61,t,B),foBox(-41.2,-39,-62,-37,t,B),foBox(49,51.2,-62,-37,t,B),foBox(-39.4,-31,-58,-42,t,B);for(let l=0;l<16;l++)foRund(t-38+86*l/15,B-37.6,.95);for(let l=0;l<13;l++)foRund(t-34+6.5*l,B-45,.8),foRund(t-34+6.5*l,B-54,.8)}{let n=new pe;n.box(-69,0,-47,18,20,26,0,{top:!1}),fe(e,n.geometry(!1),A.plasterPlain);let o=new pe,a=new pe;o.roof(-69,20,-47,26,18,4,Math.PI/2,.7),a.gables(-69,20,-47,26,18,4,Math.PI/2),fe(e,o.geometry(!1),A.roofDS),fe(e,a.geometry(!1),A.plasterPlain),fe(e,te([Ct(-77,-61,0,.35,-34,-30.5),Ct(-77,-61,.35,.7,-34,-32)]),A.marble);let s=new Ve(4.2,8.4);s.translate(-69,4.9,-33.94),fe(e,s,A.bronze,!1);let r=[];for(let i of[-74,-69,-64]){let g=new Ve(2.2,4.4);g.translate(i,14,-33.94),r.push(g)}fe(e,te(r),A.dark,!1),fe(e,Ct(-78.4,-59.6,19.2,20,-60.4,-33.6,{bottom:!0}),A.marble),foBox(-79,-59,-61,-30.5,t,B)}{let n=tc(A,{L:30,Wd:17,nFront:6,nSide:9,colR:.75,colH:11,entH:2.4,rise:4.5,steps:8,stepH:.45});n.position.set(-88,0,12),e.add(n),foBox(-107,-69,-1,25,t,B)}{fe(e,te([Ct(-67,-58,0,3.2,-2,26),Ct(-67.3,-57.7,3.2,3.5,-2.3,26.3,{bottom:!0})]),A.marble);let n=[];for(let o=0;o<7;o++){let a=1+o*3.7;n.push(Ct(-58,-56.6,1.1,2.1,a-.45,a+.45),Ct(-56.6,-55.9,1.35,1.85,a-.25,a+.25))}fe(e,te(n),A.bronze),In(e,Ci(2.4),A.bronze,[je(-63,3.5,4,Math.PI/2),je(-63,3.5,12,Math.PI/2),je(-63,3.5,20,Math.PI/2)]),foBox(-67.5,-55.5,-2.5,26.5,t,B)}{let n=70,o=58,a=[];fe(e,te([oe(8.4,8.4,0,2.2,40,n,o),oe(5.6,5.6,2.2,11,40,n,o),oe(7.8,7.8,10.2,11.2,40,n,o)]),A.marble);for(let r=0;r<18;r++){let i=r/18*Math.PI*2;a.push(je(n+Math.cos(i)*7,2.2,o+Math.sin(i)*7))}let s=Gh(.4,8);In(e,s.shaft,A.flutedWhite,a),In(e,s.cap,A.marble,a),fe(e,oe(8.4,.5,11.2,15,40,n,o),A.bronze),foRund(t+n,B+o,8.8)}{let n=[],o=[];for(let a=0;a<6;a++){let s=-42+a*17;n.push(je(s,2,34)),o.push(Ct(s-1.2,s+1.2,0,2,32.8,35.2)),foRund(t+s,B+34,1.6)}fe(e,te(o),A.marble),In(e,oe(.7,.6,0,11,16,0,0,{meters:!1}),A.granite,n),In(e,Ci(2.4),A.gold,n.map(a=>new jt().copy(a).premultiply(new jt().makeTranslation(0,11,0))))}{let n=15,o=18;fe(e,oe(1.9,1.9,0,.12,28,n,o),A.marble,!1),fe(e,oe(1.45,1.45,.02,.13,28,n,o),A.dark,!1);let a=[];for(let s=-2;s<=2;s++)a.push(Ct(n-1.35,n+1.35,.13,.2,o+s*.5-.06,o+s*.5+.06));fe(e,te(a),A.bronze,!1)}{let n=-56,o=-24,a=51,s=75,r=6,i=-44,g=-36,C=59,l=65,w=new pe;w.box((n+o)/2,0,a+.3,o-n,r,.6,0,{top:!0}),w.box((n+o)/2,0,s-.3,o-n,r,.6,0,{top:!0}),w.box(n+.3,0,(a+s)/2,.6,r,s-a-1.2,0,{top:!0}),w.box(o-.3,0,(a+s)/2,.6,r,s-a-1.2,0,{top:!0});for(let D of[a+7,s-6])w.box((n+o)/2,0,D,o-n-1.2,r-.6,.35,0,{top:!0});fe(e,w.geometry(!1),A.plasterPlain),fe(e,Ct(n+.6,o-.6,0,.05,a+.6,s-.6),A.pavonazzetto,!1);let Q=new pe,m=r+.7,u=r-.6,I=.6,p=[n-I,m,a-I],G=[o+I,m,a-I],H=[o+I,m,s+I],c=[n-I,m,s+I],h=[i,u,C],E=[g,u,C],d=[g,u,l],J=[i,u,l];Q.quad(p,G,E,h,[0,0,34,0,24,9,10,9]),Q.quad(G,H,d,E,[0,0,26,0,20,9,6,9]),Q.quad(H,c,J,d,[0,0,34,0,24,9,10,9]),Q.quad(c,p,h,J,[0,0,26,0,20,9,6,9]),fe(e,Q.geometry(!1),A.roofDS),fe(e,te([Ct(i+.5,g-.5,0,.3,C+.5,l-.5)]),A.marble,!1),fe(e,Ct(i+.8,g-.8,.05,.25,C+.8,l-.8),A.water,!1),In(e,oe(.24,.21,0,u,10,0,0,{meters:!1}),A.marble,[je(i,0,C),je(g,0,C),je(g,0,l),je(i,0,l)]);let X=new Ve(2.4,3.8);X.rotateY(Math.PI),X.translate(-40,1.9,a-.04),fe(e,X,A.woodDoor,!1),fe(e,te([Ct(-41.8,-41.2,0,4.4,a-.3,a+.1),Ct(-38.8,-38.2,0,4.4,a-.3,a+.1),Ct(-42,-38,3.8,4.5,a-.35,a+.1)]),A.marble),foBox(n-.4,o+.4,a-.5,s+.4,t,B)}me.add(e)}function foAquaeduktPfeiler(){let A=Kn.p0,e=Kn.p1,t=e[0]-A[0],B=e[1]-A[1],n=Math.hypot(t,B),o=t/n,a=B/n,s=7.2,r=2.6,i=s+r,g=(((Kn.road-A[0])/o-r-s/2)%i+i)%i;for(let C=g+r;C<n;C+=i){let l=C-r/2,w=A[0]+o*l,Q=A[1]+a*l;w>-115&&w<-25&&Co({type:"box",x:0,z:0,hw:r/2,hd:1.5},w,Q,-Math.atan2(B,t))}}function circusBau(A){let e=new Te,t=CIRCUS.x,B=CIRCUS.z,n=34,o=120,a=8,s=2.6;e.position.set(t,0,B);let r=C=>1.9+1.4*C;{let C=new gn;C.moveTo(-120,-n),C.lineTo(o,-n),C.absarc(o,0,n,-Math.PI/2,Math.PI/2,!1),C.lineTo(-120,n),C.lineTo(-120,-n);let l=new bi(C,40);l.rotateX(Math.PI/2),l.translate(0,.08,0);let w=l.attributes.uv;for(let m=0;m<w.count;m++)w.setXY(m,w.getX(m)*.5,w.getY(m)*.5);let Q=fe(e,l,A.sand,!1);Q.material=A.sand.clone(),Q.material.side=2}{fe(e,Ct(-88,88,0,1.4,-3,3),A.marble),fe(e,te([Ct(-80,-8,1.4,1.5,-1.8,1.8),Ct(8,80,1.4,1.5,-1.8,1.8)]),A.water,!1),fe(e,Ct(-2.2,2.2,1.4,4.4,-2.2,2.2),A.marble);let C=oe(1.35,.85,4.4,27,4,0,0,{meters:!1});C.rotateY(Math.PI/4),fe(e,C,A.granite);let l=oe(.85,.02,27,28.6,4);l.rotateY(Math.PI/4),fe(e,l,A.gold);for(let w of[-1,1]){let Q=w*92;fe(e,oe(2.8,2.8,0,1.6,24,Q,0),A.marble),fe(e,te([oe(.75,.06,1.6,7.2,12,Q,-1.3),oe(.75,.06,1.6,7.2,12,Q,0),oe(.75,.06,1.6,7.2,12,Q,1.3)]),A.gold)}In(e,Ci(2.4),A.gold,[je(-60,1.4,0,Math.PI/2),je(-36,1.4,0,-Math.PI/2),je(36,1.4,0,Math.PI/2),je(60,1.4,0,-Math.PI/2)]),foBox(-92,92,-3.3,3.3,t,B),foRund(t-92,B,3.1),foRund(t+92,B,3.1)}{let C=[],l=[],w=new pe;for(let m of[-1,1]){for(let I=0;I<a;I++){let p=n+s*I,G=p+s;C.push(m>0?Ct(-126,o,0,r(I),p,G):Ct(-126,o,0,r(I),-G,-p))}l.push(m>0?Ct(-120,o,0,2.3,n-.5,n):Ct(-120,o,0,2.3,-n,-n+.5));let u=m*(n+s*a+.7);w.box((o-126)/2,0,u,o+126,15,1.4,0,{top:!0}),foBox(-126,o,m>0?n-.6:-(n+s*a+1.4),m>0?n+s*a+1.4:-n+.6,t,B)}fe(e,te(C),A.trav),fe(e,te(l),A.marble),fe(e,Ct(-7,7,0,r(3)+.2,-n-9,-n-1),A.marble),In(e,oe(.3,.27,0,4.2,10,0,0,{meters:!1}),A.marble,[je(-6.4,r(3)+.2,-n-1.6),je(6.4,r(3)+.2,-n-1.6),je(-6.4,r(3)+.2,-n-8.4),je(6.4,r(3)+.2,-n-8.4)]);let Q=new pe;Q.roof(0,r(3)+4.4,-n-5,14.6,8.6,1.6,0,.4),fe(e,Q.geometry(!1),A.purple),fe(e,w.geometry(!0),A.archFacade)}{let C=new pe,l=new pe,w=48,Q=.12,m=o;for(let I=0;I<w;I++){let p=-Math.PI/2+Math.PI*I/w,G=p+Math.PI/w,H=(p+G)/2;if(Math.abs(H)<Q)continue;let c=(X,D,K)=>[m+Math.cos(K)*X,D,Math.sin(K)*X];for(let X=0;X<a;X++){let D=n+s*X,K=D+s,W=r(X),M=X?r(X-1):0;C.quad(c(D,W,G),c(D,W,p),c(K,W,p),c(K,W,G),[0,0,3,0,3,2.6,0,2.6]),C.quad(c(D,M,G),c(D,M,p),c(D,W,p),c(D,W,G),[0,0,3,0,3,W-M,0,W-M])}let h=n+s*a,E=h*p,d=h*G;l.quad(c(h,r(a-1),G),c(h,r(a-1),p),c(h,15,p),c(h,15,G),[d,r(a-1),E,r(a-1),E,15,d,15]);let J=h+1.4;l.quad(c(J,0,p),c(J,0,G),c(J,15,G),c(J,15,p),[J*p,0,J*G,0,J*G,15,J*p,15]),l.quad(c(h,15,p),c(h,15,G),c(J,15,G),c(J,15,p),[0,0,1,0,1,1,0,1]);for(let X=n+2;X<h+1.6;X+=3.6)foRund(t+m+Math.cos(H)*X,B+Math.sin(H)*X,2.3)}for(let I of[-1,1]){let p=I*Q,G=(h,E)=>[m+Math.cos(p)*h,E,Math.sin(p)*h],H=n+s*a+1.4,c=[G(n,0),G(H,0),G(H,15),G(n,15)];I>0?C.quad(c[1],c[0],c[3],c[2],[0,0,22,0,22,15,0,15]):C.quad(c[0],c[1],c[2],c[3],[0,0,22,0,22,15,0,15])}let u=fe(e,C.geometry(!1),A.trav);u.material=A.trav.clone(),u.material.side=2,fe(e,l.geometry(!0),A.archFacade)}{fe(e,te([Ct(-127,-120,0,7,-n,n),Ct(-127.4,-119.6,7,7.8,-n,n,{bottom:!0})]),A.trav);let C=[];for(let w=0;w<12;w++){let Q=-n+2.9+w*5.65,m=new Ve(4,5.2);m.rotateY(Math.PI/2),m.translate(-119.95,2.6,Q),C.push(m)}fe(e,te(C),A.woodDoor,!1);let l=new pe;for(let w of[-1,1]){let Q=w*(n+6.5);l.box(-127,0,Q,14,16,13,0,{top:!1}),l.hipRoof(-127,16,Q,14,13,3,0,.6)}fe(e,l.geometry(!1),A.trav),foBox(-134.5,-119.4,-n-13.5,n+13.5,t,B)}me.add(e);let i=Wh(A,{W:13.5,Dp:4.75,H:10.2,ops:[{cx:0,w:5.36,spring:5.62}],cols:[-5.85,-3.6,3.6,5.85],colR:.38,pedH:2.4,entH:1.6,atticH:3.6,insc:A.inscrT,inscW:6.6,inscH:2.7,colMat:A.flutedWhite,friezes:[],tondi:[]}),g=t+o+n+s*a+4;i.group.position.set(g,0,B),i.group.rotation.y=Math.PI/2,me.add(i.group),i.obstacles.forEach(C=>Co(C,g,B,Math.PI/2)),circusWagen(A,e)}function circusWagen(A,e){let t=new Gi({color:7031876,roughness:.75}),B=new Gi({color:13148795,roughness:.7}),n=[12597537,15790320,3832891,2969751],o=te([Ct(-1.05,1.05,1.05,1.75,-.27,.27),Ct(.75,1.35,1.55,2.35,-.17,.17),Ct(1.2,1.85,2.05,2.4,-.14,.14),Ct(-.95,-.75,0,1.15,-.22,-.08),Ct(-.95,-.75,0,1.15,.08,.22),Ct(.75,.95,0,1.15,-.22,-.08),Ct(.75,.95,0,1.15,.08,.22),Ct(-1.35,-1.05,1.2,1.6,-.06,.06)]);for(let a=0;a<4;a++){let s=new Te,r=new Gi({color:n[a],roughness:.6}),i=[];for(let w of[-1.65,-.55,.55,1.65])i.push(je(1.6,0,w*.85));let g=In(s,o,t,i,!0);fe(s,te([Ct(-2.5,-1.4,.45,1.45,-.75,.75),Ct(-1.4,.6,1,1.1,-.05,.05)]),r);let C=oe(.68,.68,-.05,.05,14);C.rotateX(Math.PI/2),fe(s,te([C.clone().translate(0,.68,0).translate(-2.05,0,-.85),C.clone().translate(0,.68,0).translate(-2.05,0,.85)]),A.dark),fe(s,Ct(-2.25,-1.75,1.45,2.45,-.28,.28),r);let l=new Ei(.22,10,8);l.translate(-2,2.68,0),fe(s,l,B),e.add(s),CIRCUS.tracks.push({w:s,hm:g,lane:12+a*3.4,s:a*37,v:15+a*.7,ph:a*1.3})}}function circusPunkt(A,e){let t=184,B=Math.PI*e,n=2*t+2*B;if(A=(A%n+n)%n,A<t)return[92-A,-e,Math.PI];if(A-=t,A<B){let a=-Math.PI/2-A/e;return[-92+Math.cos(a)*e,Math.sin(a)*e,a-Math.PI/2]}if(A-=B,A<t)return[-92+A,e,0];A-=t;let o=Math.PI/2-A/e;return[92+Math.cos(o)*e,Math.sin(o)*e,o-Math.PI/2]}function circusTick(A){if(CIRCUS.tracks.length)for(let e of CIRCUS.tracks){e.ph+=A*1.7,e.s+=A*(e.v+Math.sin(e.ph*.37)*1.6);let[t,B,n]=circusPunkt(e.s,e.lane);e.w.position.set(t,.08+Math.abs(Math.sin(e.ph*4))*.06,B),e.w.rotation.y=-n}}function kartePlus(A,e,t,B,n){let o=FORUM,a=CIRCUS;n(o.x+5,o.z+9,130,66,"#e6dcc4"),n(o.x+5,o.z-49.6,91,26,"#b39c72"),n(o.x-69,o.z-47,18,26,"#b39c72"),n(o.x-88,o.z+12,38,26,"#b39c72"),n(o.x-40,o.z+63,32,24,"#b98d6c"),A.beginPath(),A.arc(e(o.x+70),t(o.z+58),8.5*B,0,Math.PI*2),A.fillStyle="#b39c72",A.fill();let s=56.2,r=(i,g,C,l)=>{A.beginPath(),A.moveTo(e(a.x+i),t(a.z-C)),A.lineTo(e(a.x+g),t(a.z-C)),A.arc(e(a.x+g),t(a.z),C*B,-Math.PI/2,Math.PI/2),A.lineTo(e(a.x+i),t(a.z+C)),A.closePath(),A.fillStyle=l,A.fill()};r(-134,120,s,"#c9b58e"),r(-120,120,34,"#ead7a8"),n(a.x,a.z,184,6,"#b39c72")}(function(){let A=C=>Ii.find(l=>l.id===C);((C,l)=>{let w=A(C);w&&Object.assign(w,l)})("aquaedukt",{title:"Der Aqu\xE4dukt",when:"Eine Wasserleitung",text:["Ein Aqu\xE4dukt ist eine Wasserleitung. \xDCber diese hohen B\xF6gen fliesst Trinkwasser in einer Rinne bis zum Kaiserpalast auf dem Palatin. Das Wasser kommt von einer Quelle fast 70 Kilometer weit weg.","Pumpen braucht es daf\xFCr keine: Die Rinne hat ein leichtes Gef\xE4lle, und das Wasser fliesst von selbst. Elf solche Aqu\xE4dukte bringen Wasser nach Rom, f\xFCr Brunnen, B\xE4der und H\xE4user."]});let t=A("tempel");t&&(t.text=[t.text[0],"Ein Tempel ist ein Heiligtum der G\xF6tter. Hier beten die R\xF6mer und bringen den G\xF6ttern Opfer, zum Beispiel Fr\xFCchte, Wein oder Tiere."],t.fact="Kaiser Hadrian liess auch das Pantheon bauen, einen runden Tempel mit einer riesigen Kuppel. Es steht noch heute in Rom.");let B=A("strasse");B&&(B.text=[B.text[0],"R\xF6mische Strassen sind gepflastert und oft schnurgerade. Sie verbinden das ganze R\xF6mische Reich. Manche werden heute noch benutzt. Unter den Steinplatten liegen Schichten aus Steinen, Kies und Sand.",B.text[2]]);let n=A("insulae");n&&(n.text=[n.text[0],"Im Erdgeschoss sind L\xE4den und Werkst\xE4tten. Oben wohnen die Mieter, oft sehr eng. In den Wohnungen gibt es weder eine K\xFCche noch fliessendes Wasser. Je h\xF6her, desto kleiner und billiger die Wohnung.","Die H\xE4user sind oft schlecht gebaut, und es brennt h\xE4ufig. Darum hat Rom eine Feuerwehr: die Vigiles."]);let o=A("bogen");o&&(o.text=["Ein Triumphbogen ist ein Tor aus Stein, das an einen Sieg erinnert. Diesen Bogen liess der Senat f\xFCr Kaiser Konstantin bauen. Er erinnert an dessen Sieg \xFCber Maxentius im Jahr 312 n. Chr.",o.text[1]]);let a=A("thermen");a&&(a.fact="In die Thermen ging man nicht nur zum Baden. Man traf Freunde, diskutierte \xFCber Politik, machte Sport und las in der Bibliothek.");let s=A("kolosseum");s&&(s.text=[s.text[0],"Es ist das gr\xF6sste Amphitheater der R\xF6mer, eine Arena f\xFCr Tier- und Gladiatorenk\xE4mpfe. Es ist 188 Meter lang und 48 Meter hoch. Rund 50 000 Menschen fanden darin Platz. Die Mauern sind aus Travertin, einem hellen Kalkstein."]);let r=FORUM,i=CIRCUS;Ii.push({id:"forum",pos:[r.x+2,r.z+10],my:3.2,r:11,view:{pos:[-352,58,78],target:[-452,9,0]},title:"Das Forum Romanum",latin:"Forum Romanum",when:"Herz der Stadt",text:["Das Forum ist der wichtigste Platz Roms. Hier ist der Marktplatz und das Zentrum des \xF6ffentlichen Lebens.","Die B\xFCrger treffen sich hier zu Versammlungen, und es finden Gerichtsverhandlungen statt. Von der Rednerb\xFChne im Westen halten Politiker ihre Reden.","Rund um den Platz stehen Tempel, eine grosse Halle f\xFCr das Gericht (die Basilika) und das Haus, in dem sich der Senat trifft: die Kurie."],fact:"Kaiser Augustus sagte, er habe Rom aus einer Stadt aus Ziegeln in eine Stadt aus Marmor verwandelt."},{id:"basilika",pos:[r.x+4,r.z-42],my:3,r:8,view:{pos:[-404,44,38],target:[-436,10,-40]},title:"Die Basilika",latin:"Basilica Aemilia",when:"Gericht und Markthalle",text:["Eine Basilika ist eine grosse Halle mit vielen S\xE4ulen. Hier finden Gerichtssitzungen statt. Der Richter sitzt hinten auf dem erh\xF6hten Platz.","Die Halle dient auch als Markthaus. Bei Regen oder grosser Hitze treffen sich hier H\xE4ndler und Kunden, um Gesch\xE4fte zu machen."],fact:"Sp\xE4ter bauten die Christen ihre grossen Kirchen oft wie eine Basilika. Darum heissen manche Kirchen bis heute so."},{id:"kanalisation",pos:[r.x+19,r.z+21],my:2.6,r:7,view:{pos:[-398,30,52],target:[-425,7,28]},title:"Die Kanalisation",latin:"Cloaca Maxima",when:"Unter deinen F\xFCssen",text:["Unter dem Forum fliesst ein grosser Kanal, die Cloaca Maxima. Durch solche unterirdischen Gr\xE4ben f\xFChren die R\xF6mer das Abwasser aus der Stadt hinaus, bis in den Fluss Tiber.","Fr\xFCher war hier sumpfiger Boden. Erst als der Kanal das Wasser ableitete, konnte man hier einen trockenen Platz bauen."],fact:"Die erste Kanalisation in Rom wurde vor rund 2500 Jahren gebaut. Ein Teil davon funktioniert noch heute!"},{id:"domus",pos:[r.x-40,r.z+46],my:3,r:8,view:{pos:[-462,46,26],target:[-480,8,73]},title:"Das Stadthaus",latin:"domus",when:"Wohnhaus der Reichen",text:["In diesem grossen Stadthaus, der domus, wohnt eine reiche Familie. Von aussen sieht es schlicht aus. Fenster zur Strasse gibt es kaum.","In der Mitte liegt ein Innenhof, das Atrium. Durch die \xD6ffnung im Dach f\xE4llt Licht herein, und Regenwasser sammelt sich im Becken. Die B\xF6den sind mit Mosaiken geschm\xFCckt. Manche H\xE4user haben sogar eine Fussbodenheizung."],fact:"Ganz anders lebten die meisten Menschen: in engen Mietsh\xE4usern ohne K\xFCche und ohne fliessendes Wasser."},{id:"circus",pos:[i.x+150,i.z-22],my:3.2,r:10,view:{pos:[-110,78,640],target:[-262,2,522]},title:"Der Circus Maximus",latin:"Circus Maximus",when:"Die gr\xF6sste Rennbahn",text:["Der Circus Maximus ist eine riesige Rennbahn f\xFCr Wagenrennen. Jeder Wagen wird von vier Pferden gezogen.","Die Wagen fahren sieben Runden um die Mauer in der Mitte. An ihren Enden stehen goldene Wendes\xE4ulen. Dort m\xFCssen die Wagenlenker ganz eng wenden, und oft gibt es Unf\xE4lle.","Jede Mannschaft hat ihre Farbe: Rot, Weiss, Gr\xFCn oder Blau. Die Zuschauer jubeln f\xFCr ihre Farbe wie heute f\xFCr einen Fussballclub."],fact:"In den Circus Maximus passten \xFCber 150 000 Menschen, viel mehr als ins Kolosseum."});let g=LEUTE_INFO;g.sklave.text[2]="Wenn ich Gl\xFCck habe, bekomme ich etwas Lohn. Davon spare ich, bis ich mich bei meinem Herrn freikaufen kann. Dann bin ich frei.",g.sklave.fact="Sklave wurde man, wenn man im Krieg gefangen wurde, wenn schon die Eltern Sklaven waren oder wenn man seine Schulden nicht bezahlen konnte.",g.plebejer.text[0]="Salve! Ich bin ein Plebejer. Wir sind die gr\xF6sste Gruppe in Rom: Handwerker, H\xE4ndler, Ladenbesitzer und Bauern, aber auch \xC4rzte und Architekten.",g.plebejer.text[2]="Der Kaiser verteilt Getreide gratis und veranstaltet grosse Spiele. Man sagt dazu \xABBrot und Spiele\xBB. So bleiben wir zufrieden.",g.plebejer.fact="Die meisten Plebejer waren arm. Aber sie waren stolz darauf, freie r\xF6mische B\xFCrger zu sein.",g.ritter.text=["Salve! Ich bin ein Ritter. Ich geh\xF6re nicht zu den vornehmen Patriziern, aber ich stehe \xFCber den Plebejern.","Fr\xFCher waren die Ritter Soldaten, die genug Geld hatten, um sich ein Pferd und eine Ausr\xFCstung f\xFCr den Krieg zu kaufen. Heute sind viele von uns reiche Kaufleute.","Du erkennst mich am goldenen Ring an meinem Finger."],g.senator.text=["Salve! Ich bin ein Senator. Wir Senatoren sind nach dem Kaiser die m\xE4chtigsten M\xE4nner in Rom. Wir beraten den Kaiser und regieren mit ihm das Land.","Ich komme aus einer reichen, vornehmen Familie. Der Senat trifft sich auf dem Forum in einem hohen Haus, der Kurie.","Meine Toga ist aus feiner weisser Wolle und hat einen roten Streifen. Dazu trage ich rote Schuhe."],g.patrizierin.text=["Salve! Meine Familie geh\xF6rt zu den Patriziern, der feinen r\xF6mischen Gesellschaft. Aus unseren Familien kommen die Senatoren.","Wir sind so reich, dass wir keine Arbeit selbst machen m\xFCssen. Die M\xE4nner erkennt man an roten Schuhen und an der Toga mit dem roten Streifen.","Ich trage eine lange Stola und dar\xFCber einen Mantel, die Palla. W\xE4hlen oder ein Amt haben durfte ich als Frau aber nicht."],g.gladiator.text=["Ave! Ich bin Felix, ein Gladiator. Ich k\xE4mpfe mit Schwert und Schild. Mein Gegner heute k\xE4mpft mit Netz und Dreizack. Manchmal k\xE4mpfen wir auch gegen wilde Tiere.","Die meisten Gladiatoren sind Sklaven, Kriegsgefangene oder Verbrecher. Ausgebildet werden wir in der Gladiatorenschule, dem Ludus Magnus.","Wer oft gewinnt, wird in Rom ber\xFChmt wie heute ein Fussballstar und kann sich sogar freikaufen. Aber viele Gladiatoren sterben in der Arena."],g.soldat.text[0]="Salve! Ich bin ein Legion\xE4r im Heer von Kaiser Konstantin. So heissen die r\xF6mischen Soldaten, weil sie in Legionen eingeteilt sind.",g.soldat.fact="Ein Legion\xE4r dient 25 Jahre lang. Er k\xE4mpft nicht nur: Er baut auch Strassen und Br\xFCcken, h\xE4lt Wache und errichtet Lager.",g.kaiser.text[0]="Ich bin Konstantin, der Kaiser. Ich bin der m\xE4chtigste Mann im R\xF6mischen Reich und habe den Oberbefehl \xFCber die ganze Armee.",g.kaiser.text[1]="Heute schaue ich mir die Wagenrennen im Circus Maximus an. Gleich steige ich in meine Kaiserloge hinauf, die mit dem purpurnen Dach. Meine Soldaten passen auf mich auf.";{let C=LEUTE_PLAN.find(l=>l[0]==="kaiser");C&&(C[1]=CIRCUS.x,C[2]=CIRCUS.z-29.5,C[5]=0),LEUTE_PLAN.push(["soldat",CIRCUS.x-3.2,CIRCUS.z-30.5,0,!0,0],["soldat",CIRCUS.x+3.2,CIRCUS.z-30.5,0,!0,0])}LEUTE_PLAN.push(["senator",-452,-2,22],["senator",-425,-18,14],["plebejer",-470,20,18],["sklave",-432,18,16],["patrizierin",-478,40,9],["plebejer",-78,512,12],["ritter",-70,540,10])})(),function(){let A=(B,n,o)=>{if(!B)return;let a=!1;B.text&&(B.text=B.text.map(s=>s.includes(n)?(a=!0,s.replace(n,o)):s)),B.fact&&B.fact.includes(n)&&(a=!0,B.fact=B.fact.replace(n,o)),a||console.warn("kindgerecht: nicht gefunden:",n)},e=B=>Ii.find(n=>n.id===B),t=LEUTE_INFO;A(e("bogen"),"Er erinnert an dessen Sieg \xFCber Maxentius im Jahr 312 n. Chr.","Er erinnert an einen wichtigen Sieg von Konstantin im Jahr 312 n. Chr. Damals besiegte er einen Gegner, der auch Kaiser werden wollte."),A(e("kolosseum"),"Kaiser Vespasian liess das Kolosseum bauen. Sein Sohn Titus er\xF6ffnete es","Ein Kaiser liess das Kolosseum bauen. Sein Sohn, der n\xE4chste Kaiser, er\xF6ffnete es"),A(e("kolosseum"),"Es ist das gr\xF6sste Amphitheater der R\xF6mer, eine Arena","Es ist das gr\xF6sste Amphitheater der R\xF6mer. So heisst ein rundes Stadion mit Sitzreihen ringsum, eine Arena"),A(e("arena"),"Es gab auch Tierhetzen mit L\xF6wen","Es gab auch K\xE4mpfe mit wilden Tieren wie L\xF6wen"),A(e("meta"),"Er sieht aus wie die Wendepfosten (metae) einer Rennbahn.","Er sieht aus wie die S\xE4ulen, um die bei einem Wagenrennen die Wagen herumfahren."),A(e("meta"),"Darum heisst er Meta Sudans.","Darum heisst er Meta Sudans, \xABschwitzender Pfosten\xBB."),A(e("koloss"),"Kaiser Hadrian liess die Statue sp\xE4ter an diesen Platz bringen.","Ein sp\xE4terer Kaiser liess die Statue an diesen Platz bringen."),A(e("tempel"),"Kaiser Hadrian hat ihn selbst entworfen.","Ein Kaiser hat ihn selbst entworfen."),A(e("tempel"),"Kaiser Hadrian liess auch das Pantheon bauen","Derselbe Kaiser liess auch das Pantheon bauen"),A(e("aquaedukt"),"bis zum Kaiserpalast auf dem Palatin.","bis zum Kaiserpalast auf dem H\xFCgel Palatin."),A(e("aquaedukt"),"Die Rinne hat ein leichtes Gef\xE4lle, und das Wasser fliesst von selbst.","Die Rinne f\xFChrt die ganze Strecke ganz leicht bergab (ein leichtes Gef\xE4lle), und das Wasser fliesst von selbst."),A(e("thermen"),"liegen die Thermen von Kaiser Titus. Er liess sie zur gleichen Zeit wie das Kolosseum bauen. Dahinter steht ein noch gr\xF6sseres Bad: die Thermen von Kaiser Trajan.","liegen Thermen, die ein Kaiser zur gleichen Zeit wie das Kolosseum bauen liess. Dahinter steht ein noch gr\xF6sseres Bad, das ein sp\xE4terer Kaiser bauen liess."),A(e("claudius"),"Seine Frau Agrippina begann mit dem Bau. Kaiser Nero liess den Tempel teilweise abreissen, weil er Platz f\xFCr seinen Palast wollte. Kaiser Vespasian baute ihn dann fertig.","Seine Frau begann mit dem Bau. Der n\xE4chste Kaiser, Nero, liess den Tempel teilweise abreissen, weil er Platz f\xFCr seinen Palast wollte. Ein sp\xE4terer Kaiser baute ihn dann fertig."),A(e("strasse"),"zog hier der Heerf\xFChrer mit seinen Soldaten","zog hier der Anf\xFChrer des Heeres mit seinen Soldaten"),A(e("kanalisation"),"ein grosser Kanal, die Cloaca Maxima.","ein grosser Kanal f\xFCr schmutziges Wasser, die Cloaca Maxima (\xABgr\xF6sster Abwasserkanal\xBB)."),A(e("domus"),"Die B\xF6den sind mit Mosaiken geschm\xFCckt.","Die B\xF6den sind mit Mosaiken geschm\xFCckt, also mit Bildern aus vielen kleinen bunten Steinchen."),A(e("raenge"),"spannten Seeleute der r\xF6mischen Flotte ein riesiges Sonnensegel","spannten Matrosen ein riesiges Sonnentuch"),A(e("raenge"),"Es hiess Velarium.","Es hiess Velarium, das heisst \xABSegel\xBB."),A(t.patrizierin,"Ich trage eine lange Stola und dar\xFCber einen Mantel, die Palla.","Ich trage ein langes Kleid, die Stola, und dar\xFCber einen Mantel, die Palla."),A(t.soldat,"weil sie in Legionen eingeteilt sind.","weil sie in Legionen eingeteilt sind, also in grosse Truppen von etwa 5000 Soldaten.")}();var SCHICHTEN=[{typ:"kaiser",name:"Kaiser",merk:"Ganz in Purpur, goldener Kranz auf dem Kopf"},{typ:"senator",name:"Senator",merk:"Weisse Toga mit rotem Streifen, rote Schuhe"},{typ:"patrizierin",name:"Patrizierin",merk:"Vornehme Frau: farbiges langes Kleid und Mantel"},{typ:"ritter",name:"Ritter",merk:"Tunika mit zwei schmalen Streifen, gr\xFCner Mantel"},{typ:"plebejer",name:"Plebejer",merk:"Einfache braune Tunika, keine Toga"},{typ:"sklave",name:"Sklave",merk:"Helle, ungef\xE4rbte Tunika, barfuss, tr\xE4gt Lasten"}],SCHICHT_FRAGEN=[{q:"Wer hatte den Oberbefehl \xFCber die ganze Armee?",a:["Der Kaiser","Die Senatoren","Die Ritter"]},{q:"Was machten die Senatoren?",a:["Sie berieten den Kaiser und regierten mit ihm","Sie k\xE4mpften in der Arena","Sie verkauften Brot auf dem Markt"]},{q:"Woran erkannte man einen Patrizier?",a:["An roten Schuhen und der Toga mit rotem Streifen","An einem goldenen Kranz","An einer braunen Tunika"]},{q:"Was konnten sich die Ritter fr\xFCher leisten?",a:["Ein Pferd und eine Ausr\xFCstung f\xFCr den Krieg","Einen eigenen Palast","Gar nichts, sie waren arm"]},{q:"Wer geh\xF6rte zu den Plebejern?",a:["Handwerker, H\xE4ndler und Bauern","Nur der Kaiser und seine Familie","Nur Gladiatoren"]},{q:"Wie konnte jemand zum Sklaven werden?",a:["Wenn er im Krieg gefangen wurde","Wenn er eine Toga trug","Wenn er ein Pferd kaufte"]},{q:"Wer stand in der r\xF6mischen Gesellschaft ganz oben?",a:["Der Kaiser","Die Plebejer","Die Sklaven"]}],BAUWERKE=[{id:"kolosseum",name:"Kolosseum",f:[{q:"Wof\xFCr wurde das Kolosseum gebaut?",a:["F\xFCr Tier- und Gladiatorenk\xE4mpfe","F\xFCr Wagenrennen","F\xFCr Gerichtssitzungen"]},{q:"Wie viele Menschen fanden im Kolosseum Platz?",a:["Rund 50 000","Rund 5000","Rund 500 000"]}]},{id:"ludus",name:"Gladiatorenschule",f:[{q:"Was machten die Gladiatoren in dieser Schule?",a:["Sie wohnten und trainierten hier","Sie beteten zu den G\xF6ttern","Sie fuhren Wagenrennen"]}]},{id:"thermen",name:"Thermen",f:[{q:"Was sind Thermen?",a:["Grosse \xF6ffentliche B\xE4der","Hallen f\xFCr Gerichtssitzungen","Wohnh\xE4user der Reichen"]},{q:"Was machte man in den Thermen ausser baden?",a:["Freunde treffen und \xFCber Politik reden","Wagenrennen fahren","Gladiatoren ausbilden"]}]},{id:"tempel",name:"Tempel",f:[{q:"Was machten die R\xF6mer in einem Tempel?",a:["Sie beteten und brachten den G\xF6ttern Opfer","Sie badeten im warmen Wasser","Sie kauften Brot und Wein"]},{q:"Welcher runde Tempel mit Kuppel steht heute noch in Rom?",a:["Das Pantheon","Das Kolosseum","Der Circus Maximus"]}]},{id:"bogen",name:"Triumphbogen",f:[{q:"Woran erinnert ein Triumphbogen?",a:["An einen Sieg","An einen grossen Brand","An eine Hochzeit"]}]},{id:"strasse",name:"R\xF6merstrasse",f:[{q:"Wie waren die r\xF6mischen Strassen gebaut?",a:["Gepflastert und oft schnurgerade","Aus Holzbrettern","Aus Sand und Gras"]},{q:"Was verbanden die r\xF6mischen Strassen?",a:["Das ganze R\xF6mische Reich","Nur die H\xE4user einer Stadt","Nur die Thermen mit dem Kolosseum"]}]},{id:"aquaedukt",name:"Aqu\xE4dukt",f:[{q:"Was ist ein Aqu\xE4dukt?",a:["Eine Wasserleitung","Ein Tempel","Eine Br\xFCcke f\xFCr Pferdewagen"]},{q:"Wie fliesst das Wasser ohne Pumpen bis in die Stadt?",a:["Die Rinne hat ein leichtes Gef\xE4lle","Sklaven tragen es in Eimern","Pferde ziehen es"]}]},{id:"insulae",name:"Mietsh\xE4user (insulae)",f:[{q:"Was gab es in den Wohnungen der Mietsh\xE4user nicht?",a:["K\xFCche und fliessendes Wasser","Fenster und T\xFCren","Treppen"]},{q:"Warum war es in den Mietsh\xE4usern gef\xE4hrlich?",a:["Es brannte h\xE4ufig","Es gab wilde Tiere","Das Wasser stieg oft bis zum Dach"]}]},{id:"circus",name:"Circus Maximus",f:[{q:"Was fand im Circus Maximus statt?",a:["Wagenrennen","Gladiatorenk\xE4mpfe","Gerichtssitzungen"]},{q:"Wie viele Pferde ziehen einen Rennwagen?",a:["Vier","Zwei","Sechs"]}]},{id:"forum",name:"Forum Romanum",f:[{q:"Was ist das Forum Romanum?",a:["Der Marktplatz und das Zentrum der Stadt","Ein grosses Badehaus","Eine Rennbahn"]},{q:"Wozu trafen sich die B\xFCrger auf dem Forum?",a:["Zu Versammlungen und Gerichtsverhandlungen","Zu Wagenrennen","Zum Baden"]}]},{id:"basilika",name:"Basilika",f:[{q:"Wozu diente die Basilika?",a:["F\xFCr Gerichtssitzungen und als Markthalle","Zum Beten und Opfern","Zum Baden"]}]},{id:"kanalisation",name:"Kanalisation",f:[{q:"Was f\xFChrt die Kanalisation aus der Stadt?",a:["Das Abwasser","Das Trinkwasser","Den Wein"]},{q:"Wann wurde die erste Kanalisation in Rom gebaut?",a:["Vor rund 2500 Jahren","Vor rund 250 Jahren","Vor rund 25 Jahren"]}]},{id:"domus",name:"Stadthaus (domus)",f:[{q:"Wer wohnte in einer domus?",a:["Eine reiche Familie","Viele arme Mieter","Die Gladiatoren"]},{q:"Was lag in der Mitte einer domus?",a:["Ein Innenhof","Eine Rennbahn","Ein Laden"]}]}],AUF_ORDNUNG=[[0,1,2],[1,0,2],[2,0,1],[1,2,0],[0,2,1],[2,1,0]],Auf={m:null,found:[],lq:!1,bau:{},ziel:null};try{Object.assign(Auf,JSON.parse(localStorage.getItem("rom320-v2-auf2")||"{}"))}catch{}function aufSpeichern(){try{localStorage.setItem("rom320-v2-auf2",JSON.stringify(Auf))}catch{}}var aufBauFertig=()=>BAUWERKE.filter(A=>Auf.bau[A.id]).length,aufLeuteFertig=()=>SCHICHTEN.filter(A=>Auf.found.includes(A.typ)).length;function aufVersteckt(){return Auf.m==="leute"}function aufAktuell(){return Auf.m==="bau"&&Auf.ziel?{b:Auf.ziel}:null}function aufBauVon(A){return A&&A.kind!=="person"?BAUWERKE.find(e=>e.id===A.id):null}function aufPasst(A){let e=aufBauVon(A);return Auf.m==="bau"&&!!e&&!Auf.bau[e.id]}function aufZiel(){if(Auf.m!=="bau"||!Auf.ziel)return null;let A=Ii.find(e=>e.id===Auf.ziel);return A?{x:A.pos[0],z:A.pos[1]}:null}function aufZeigen(){let A=Gt("quest");if(!A)return;let e=Gt("qNum"),t=Gt("qText"),B=Gt("qDist"),n=Gt("qArrow"),o=Gt("qIcon"),a=!1,s=(r,i,g)=>(e.textContent=r,t.textContent=i,B.textContent=g);if(Auf.m==="leute"){let r=aufLeuteFertig(),i=`Gesellschaftsschichten ${r}/${SCHICHTEN.length}`;Auf.lq?s(i,"Geschafft!","W\xE4hle einen neuen Auftrag."):r>=SCHICHTEN.length?s(i,"Alle gefunden!","Tippe hier f\xFCr die Schlussfragen."):s("Dein Auftrag \xB7 "+i,"Finde alle Schichten","Tippe hier: Wer ist wer?")}else if(Auf.m==="bau"){let r=aufBauFertig(),i=BAUWERKE.find(C=>C.id===Auf.ziel),g=`Bauwerke ${r}/${BAUWERKE.length}`;r>=BAUWERKE.length?s(g,"Alle geschafft!","W\xE4hle einen neuen Auftrag."):i?(s("Dein Ziel \xB7 "+g,i.name,""),a=!0):s(g,"W\xE4hle ein Bauwerk","Tippe hier f\xFCr die Liste.")}else s("Freies Entdecken","Lauf los!","Tippe auf \xABAuftrag w\xE4hlen\xBB.");n.style.display=a?"":"none",o&&(o.style.display=a?"none":""),A.classList.toggle("ziel",a)}var aufT=0;function aufTick(A){if((aufT-=A)>0)return;aufT=.1;let e=aufZiel();if(!e)return;let t=e.x-Nt.x,B=e.z-Nt.z,n=Math.hypot(t,B),o=Math.sin(Nt.yaw),a=Math.cos(Nt.yaw),s=-t*o-B*a,r=t*a-B*o;Gt("qArrow").style.transform=`rotate(${Math.atan2(r,s)}rad)`,Gt("qDist").textContent=n>10?`Noch ${Math.round(n/5)*5} m`:"Du bist da! Lies die Infotafel."}function aufPanel(A){if(Auf.m==="leute"&&A.kind==="person"&&SCHICHTEN.some(t=>t.typ===A.type)&&!Auf.found.includes(A.type)){Auf.found.push(A.type),aufSpeichern();let t=aufLeuteFertig(),B=SCHICHTEN.find(n=>n.typ===A.type);setTimeout(()=>Qh(t>=SCHICHTEN.length?`Gefunden: ${B.name}! Du hast alle ${t} gefunden. Tippe oben f\xFCr die Schlussfragen.`:`Gefunden: ${B.name}! (${t} von ${SCHICHTEN.length})`),400),aufZeigen()}let e=aufPasst(A);return Gt("pQuiz").textContent="Fragen beantworten",Gt("pQuiz").hidden=!e,e}var Frage={liste:[],k:0,fertig:null,titel:""};function frageZeigen(){let A=Frage.liste[Frage.k],e=AUF_ORDNUNG[(Frage.k+Frage.liste.length)%6],t=Gt("qzA");Gt("qzK").textContent=`${Frage.titel} \xB7 Frage ${Frage.k+1} von ${Frage.liste.length}`,Gt("qzQ").textContent=A.q,t.innerHTML="",Gt("qzMsg").textContent="",Gt("qzNext").hidden=!0,Gt("qzBack").hidden=!Frage.zurueck;for(let B of e){let n=document.createElement("button");n.textContent=A.a[B],n.addEventListener("click",()=>{Gt("qzNext").hidden!==!1&&(B===0?(n.classList.add("ok"),Gt("qzMsg").textContent="Richtig!",Gt("qzMsg").className="ok",Gt("qzBack").hidden=!0,Gt("qzNext").hidden=!1,Gt("qzNext").textContent=Frage.k+1<Frage.liste.length?"N\xE4chste Frage":"Fertig!",Gt("qzNext").focus({preventScroll:!0})):(n.classList.add("no"),n.disabled=!0,Gt("qzMsg").textContent=Frage.zurueck?"Nicht ganz. Lies nochmals nach!":"Nicht ganz. Versuch es nochmals!",Gt("qzMsg").className="no"))}),t.appendChild(n)}Gt("quiz").hidden=!1,t.firstChild.focus({preventScroll:!0})}function fragenStart(A,e,t,B){Frage.titel=A,Frage.liste=e,Frage.k=0,Frage.zurueck=t,Frage.fertig=B,frageZeigen()}function frageWeiter(){Frage.k++,Frage.k<Frage.liste.length?frageZeigen():(Gt("quiz").hidden=!0,Frage.fertig&&Frage.fertig())}function aufFrage(){let A=ui,e=aufBauVon(A);!e||Auf.bau[e.id]||fragenStart(e.name,e.f,!0,()=>{Auf.bau[e.id]=1,Auf.ziel===e.id&&(Auf.ziel=null),aufSpeichern(),oc(),aufZeigen();let t=aufBauFertig();t>=BAUWERKE.length?Qh("Super! Du hast alle Bauwerke entdeckt. Bravo!"):(Qh(`Geschafft: ${e.name}! (${t} von ${BAUWERKE.length})`),aufSpaeter(()=>aufBox("bau")))})}function aufSpaeter(A,e=0){setTimeout(()=>Qt.mode==="walk"&&!ui&&Gt("quiz").hidden?Gt("aufBox").hidden&&A():e<50&&aufSpaeter(A,e+1),600)}function schlussFragen(){fragenStart("Schlussfragen",SCHICHT_FRAGEN,!1,()=>{Auf.lq=!0,aufSpeichern(),aufZeigen(),Qh("Auftrag geschafft! Du kennst jetzt alle Gesellschaftsschichten.")})}function aufEl(A,e,t){let B=document.createElement(A);return e&&(B.className=e),t!=null&&(B.textContent=t),B}function aufBox(A){let e=Gt("aufBox"),t=Gt("aufInhalt");t.innerHTML="",e.dataset.was=A;let B=(a,s,r)=>{let i=aufEl("button",s,a);return i.addEventListener("click",r),i},n=aufEl("div","qacts");if(A==="menu"){t.appendChild(aufEl("div","qk","Auftr\xE4ge")),t.appendChild(aufEl("h2","","Was m\xF6chtest du machen?"));let a=(i,g,C,l,w)=>{let Q=B("","aufWahl"+(Auf.m===i?" aktiv":""),w);Q.appendChild(aufEl("b","",g)),Q.appendChild(aufEl("span","",C)),Q.appendChild(aufEl("i","",l)),t.appendChild(Q)},s=aufLeuteFertig(),r=aufBauFertig();a("leute","Gesellschaftsschichten finden","Suche Menschen aus allen Schichten und sprich sie an.",Auf.lq?"Geschafft \u2713":`${s} von ${SCHICHTEN.length} gefunden`,()=>{Auf.m="leute",aufSpeichern(),aufZeigen(),aufBox("leute")}),a("bau","Bauwerke entdecken","Besuche die wichtigen Bauwerke und beantworte Fragen.",r>=BAUWERKE.length?"Geschafft \u2713":`${r} von ${BAUWERKE.length} geschafft`,()=>{Auf.m="bau",aufSpeichern(),aufZeigen(),aufBox("bau")}),n.appendChild(B(Auf.m?"Ohne Auftrag herumlaufen":"Frei herumlaufen","ghost",()=>{Auf.m=null,aufSpeichern(),aufZeigen(),aufZu()}))}else if(A==="leute"){t.appendChild(aufEl("div","qk","Gesellschaftsschichten")),t.appendChild(aufEl("h2","","Wer ist wer?")),t.appendChild(aufEl("p","aufHint","Ganz oben steht der Kaiser, ganz unten die Sklaven. An der Kleidung erkennst du, wer zu welcher Schicht geh\xF6rt. Finde alle und sprich sie an!"));let a=aufEl("div","schichten");for(let r of SCHICHTEN){let i=aufEl("div","schicht"+(Auf.found.includes(r.typ)?" ok":"")),g=aufEl("img");g.src=`rom-bilder/${r.typ}.png`,g.alt="",i.appendChild(g),i.appendChild(aufEl("b","",r.name)),i.appendChild(aufEl("span","",r.merk)),a.appendChild(i)}t.appendChild(a),n.appendChild(B("Andere Auftr\xE4ge","ghost",()=>aufBox("menu")));let s=aufLeuteFertig()>=SCHICHTEN.length;n.appendChild(B(Auf.lq?"Weiterlaufen":s?"Zu den Schlussfragen":aufLeuteFertig()?"Weitersuchen":"Auftrag starten","go small",()=>{aufZu(),s&&!Auf.lq&&schlussFragen()}))}else if(A==="bau"){t.appendChild(aufEl("div","qk",`Bauwerke entdecken \xB7 ${aufBauFertig()} von ${BAUWERKE.length}`)),t.appendChild(aufEl("h2","","Welches Bauwerk suchst du?")),t.appendChild(aufEl("p","aufHint","Tippe auf ein Bauwerk. Der Pfeil oben zeigt dir den Weg. Lies dort die Infotafel und beantworte die Fragen."));let a=aufEl("div","bauListe");for(let s of BAUWERKE){let r=!!Auf.bau[s.id],i=B("","bau"+(r?" ok":"")+(Auf.ziel===s.id?" ziel":""),()=>{Auf.ziel=s.id,aufSpeichern(),aufZeigen(),aufT=0,aufZu()});i.appendChild(aufEl("span","",s.name)),i.appendChild(aufEl("i","",r?"\u2713":"\u203A")),a.appendChild(i)}t.appendChild(a),n.appendChild(B("Andere Auftr\xE4ge","ghost",()=>aufBox("menu"))),n.appendChild(B("Selber suchen","go small",()=>(Auf.ziel=null,aufSpeichern(),aufZeigen(),aufZu())))}t.appendChild(n),e.hidden=!1,Gt("prompt").hidden=!0;let o=t.querySelector(".go, .aufWahl, .bau:not(.ok)");o&&o.focus({preventScroll:!0})}function aufZu(){Gt("aufBox").hidden=!0,Gt("c").focus({preventScroll:!0})}function aufBannerTipp(){ui||Qt.mode!=="walk"||(Auf.m==="leute"&&!Auf.lq&&aufLeuteFertig()>=SCHICHTEN.length?schlussFragen():aufBox(Auf.m==="leute"&&!Auf.lq?"leute":Auf.m==="bau"&&aufBauFertig()<BAUWERKE.length?"bau":"menu"))}function aufStart(){Gt("quest").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.stopPropagation();e.preventDefault();aufBannerTipp()}});Gt("pQuiz").addEventListener("click",aufFrage),Gt("qzBack").addEventListener("click",()=>{Gt("quiz").hidden=!0}),Gt("qzNext").addEventListener("click",frageWeiter),Gt("quest").addEventListener("click",aufBannerTipp),Gt("aufBtn")&&Gt("aufBtn").addEventListener("click",()=>ui||Qt.mode!=="walk"||aufBox("menu")),Gt("aufBox").addEventListener("click",t=>t.target===Gt("aufBox")&&aufZu()),addEventListener("keydown",t=>{let B=!Gt("quiz").hidden,n=!Gt("aufBox").hidden;!B&&!n||(t.code==="Escape"&&(B?Gt("quiz").hidden=!0:aufZu()),t.stopImmediatePropagation())},!0);let A=Gt("resetBtn"),e=!1;A&&A.addEventListener("click",()=>{if(!e)return e=!0,A.textContent="Wirklich? Nochmals tippen";try{localStorage.removeItem("rom320-v2-auf2"),localStorage.removeItem("rom320-v2-auftrag"),localStorage.removeItem("rom320-v2-visited")}catch{}location.reload()}),aufZeigen()}function tafelBild(A){let e=document.querySelector("#panel header"),t=A.kind!=="person";e.classList.toggle("bild",t),e.style.backgroundImage=t?`linear-gradient(to bottom, rgba(40,14,8,0) 50%, rgba(40,14,8,.85) 100%), url("rom-bilder/tafeln/${A.id}.jpg")`:""}var ARENA_LOOP=49.5,ARENA_JUBEL=[3,13.5,24,33.5,44],Arena={ctx:null,gain:null,lp:null,src:null,t0:0,mesh:null,uTime:{value:0},uJubel:{value:0},drin:!1,gesagt:!1};function arenaBild(){let A=Rn(256,128),e=A.getContext("2d"),t=[["#f4efe4","#a3231a"],["#efe9dc",null],["#7b5a3c",null],["#c08a2e",null],["#3f5f8a",null],["#4f7044",null],["#9c3324",null],["#b9ad98",null]],B=["#e2b48c","#c9956b","#a8774f","#e8c09c"],n=["#3a2a1e","#1f1a16","#6b4a2b","#8c8378"];for(let o=0;o<8;o++)for(let a=0;a<2;a++){let s=o*32,r=a?0:64,[i,g]=t[o],C=B[o%4];e.save(),e.translate(s,r),e.lineCap="round",e.strokeStyle=i,e.lineWidth=5,a?(e.beginPath(),e.moveTo(10,24),e.lineTo(5,7),e.moveTo(22,24),e.lineTo(27,7),e.stroke(),e.fillStyle=C,e.beginPath(),e.arc(5,6,2.4,0,7),e.arc(27,6,2.4,0,7),e.fill()):(e.beginPath(),e.moveTo(9,24),e.lineTo(8,40),e.moveTo(23,24),e.lineTo(24,40),e.stroke()),e.fillStyle=i,e.beginPath(),e.moveTo(9,22),e.lineTo(23,22),e.lineTo(25,46),e.lineTo(7,46),e.closePath(),e.fill(),g&&(e.fillStyle=g,e.fillRect(12,22,2.5,24)),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(8,46,16,14),e.fillStyle=i,e.fillRect(9,46,14,10),e.fillStyle=C,e.beginPath(),e.arc(16,14,6,0,7),e.fill(),e.fillStyle=n[(o*3+a)%4],e.beginPath(),e.arc(16,12,6.2,Math.PI*1.05,Math.PI*1.95),e.fill(),e.restore()}return ci(A,!0)}function arenaBau(){let A=[],e=qe(4711),t=[[.045,5,.4,19,30,[0,1,1,0,1]],[.4,21,.72,33.5,28,[1,2,3,4,5,6,2,3,6,4]],[.72,38.5,.93,44.5,12,[2,7,3,7,2,7]]];for(let[i,g,C,l,w,Q]of t)for(let m=1;m<=w;m++){let u=i+(C-i)*m/w,I=g+(l-g)*m/w,p=u-(C-i)/w*.5,G=41.5+52.5*p,H=24+54*p,c=Math.PI*(3*(G+H)-Math.sqrt((3*G+H)*(G+3*H))),h=Math.floor(c/.92);for(let E=0;E<h;E++){let d=E/h*Math.PI*2+(e()-.5)*.004;if(e()<.1||Math.abs(Math.sin(d))<.085||i<.1&&Math.abs(d-Math.PI/2)<.13)continue;let J=G*Math.cos(d),X=H*Math.sin(d),D=-Math.cos(d)/G,K=-Math.sin(d)/H;A.push([J,I-.42,X,Math.atan2(D,K),Q[Math.floor(e()*Q.length)],e()*6.283,e()])}}let B=new Ve(.64,1.28);B.translate(0,.64,0);let n=new Float32Array(A.length),o=new Float32Array(A.length),a=new Float32Array(A.length);A.forEach((i,g)=>(n[g]=i[4],o[g]=i[5],a[g]=i[6])),B.setAttribute("aCell",new Js(n,1)),B.setAttribute("aPh",new Js(o,1)),B.setAttribute("aTh",new Js(a,1));let s=new Mi({map:arenaBild(),alphaTest:.5,side:2,color:13421772});s.onBeforeCompile=i=>{i.uniforms.uTime=Arena.uTime,i.uniforms.uJubel=Arena.uJubel,i.vertexShader=`attribute float aCell;
attribute float aPh;
attribute float aTh;
uniform float uTime;
uniform float uJubel;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  float act = max(step(aTh, uJubel), step(aTh, 0.07));
  float jb = act > 0.5 ? sin(uTime * (5.0 + aTh * 3.0) + aPh) : -1.0;
  vec3 ip = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float ola = fract(atan(ip.z, ip.x) / 6.2832 - uTime * 0.09);
  float wl = smoothstep(0.0, 0.025, ola) * (1.0 - smoothstep(0.025, 0.07, ola)) * (1.0 - uJubel);
  jb = max(jb, wl * 2.0 - 0.2);
  vMapUv = vec2((uv.x + aCell) / 8.0, (uv.y + step(-0.2, jb)) / 2.0);`).replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.y += max(0.0, jb) * 0.16 + wl * 0.35;`)};let r=new Tn(B,s,A.length);A.forEach((i,g)=>r.setMatrixAt(g,je(i[0],i[1],i[2],i[3]))),r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),r.frustumCulled=!1,r.visible=!1,me.add(r),Arena.mesh=r,Arena.n=A.length,arenaKaempfer(),arenaStaub(),["pointerdown","touchend","keydown","click"].forEach(i=>addEventListener(i,arenaTon,{capture:!0,passive:!0}))}function arenaTon(){if(Arena.ctx)return void(Arena.ctx.state==="suspended"&&Arena.ctx.resume());let A=window.AudioContext||window.webkitAudioContext;if(!A)return;let e=Arena.ctx=new A;Arena.gain=e.createGain(),Arena.gain.gain.value=0,Arena.lp=e.createBiquadFilter(),Arena.lp.type="lowpass",Arena.lp.frequency.value=700,Arena.lp.connect(Arena.gain),Arena.gain.connect(e.destination),fetch("audio/rom-arena.mp3").then(t=>t.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(t=>{let B=e.createBufferSource();B.buffer=t,B.loop=!0,B.connect(Arena.lp),B.start(),Arena.src=B,Arena.t0=e.currentTime}).catch(()=>{})}function arenaJubel(A){let e=0;for(let t of ARENA_JUBEL){let B=((A-t)%ARENA_LOOP+ARENA_LOOP)%ARENA_LOOP;B<.5?e=Math.max(e,B/.5):B<3.2?e=1:B<5&&(e=Math.max(e,1-(B-3.2)/1.8))}return e}function arenaTick(A){if(!Arena.mesh)return;let e=Se.position.x,t=Se.position.z,B=(e/94)**2+(t/78)**2,n=(e/41.5)**2+(t/24)**2,o=B<1.02;Arena.mesh.visible=o;let a=Arena.src?Arena.ctx.currentTime-Arena.t0:Qt.time;Arena.uTime.value=Qt.time,Arena.uJubel.value=arenaJubel(a),arenaTick2(A,a);let s=!window.romMusik||window.romMusik.an(),r=0,i=700;if(s&&(n<1?(r=1,i=16e3):B<1?(r=.6,i=4500):(r=.08*Math.max(0,1-(Math.sqrt(B)-1)*1.6),i=650)),Arena.ctx&&Arena.gain){let g=Arena.ctx.currentTime;Arena.gain.gain.setTargetAtTime(r,g,.35),Arena.lp.frequency.setTargetAtTime(i,g,.35)}window.romMusik&&window.romMusik.ducken(n<1?.2:B<1?.5:1),n<1&&Qt.mode==="walk"&&!Arena.gesagt&&(Arena.gesagt=!0,Qh("H\xF6r mal! Im Kolosseum finden gerade Spiele statt."))}var ARENA_KAMPF=[6.5,27.5,38,47.5],ARENA_CHOR=17.6,ARENA_MITTE=[16,-12];function arenaZeit(A,e,t,B){for(let n of e){let o=((A-n)%ARENA_LOOP+ARENA_LOOP)%ARENA_LOOP;if(o<B||o>ARENA_LOOP-t)return o<B?o:o-ARENA_LOOP}return null}function arenaKaempfer(){let A=[];for(let e=0;e<2;e++){let t=new Te,B=figMesh("gladiator");t.add(B),t.scale.setScalar(1.05),me.add(t),A.push({g:t,m:B,ph:e*Math.PI,sl:e*.5})}Arena.kaempfer=A}function arenaStaubBild(){let A=Rn(64,64),e=A.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ci(A,!0)}function arenaStaub(){let A=520,e=qe(99),t=new Ve(1,1),B=[],n=new Float32Array(A),o=new Float32Array(A),a=new Float32Array(A);for(let i=0;i<A;i++){let g=i<140,C=e()*6.283,l=Math.sqrt(e()),w=g?ARENA_MITTE[0]+Math.cos(C)*l*3.2:Math.cos(C)*l*38,Q=g?ARENA_MITTE[1]+Math.sin(C)*l*2.6:Math.sin(C)*l*21;B.push(je(w,.2,Q)),n[i]=e(),o[i]=g?1:0,a[i]=g?.9+e()*1.3:2.5+e()*4}t.setAttribute("aPh",new Js(n,1)),t.setAttribute("aTyp",new Js(o,1)),t.setAttribute("aSz",new Js(a,1));let s=new Mi({map:arenaStaubBild(),color:14204044,transparent:!0,depthWrite:!1,opacity:1});s.onBeforeCompile=i=>{i.uniforms.uTime=Arena.uTime,i.uniforms.uKampf=Arena.uKampf,i.vertexShader=`attribute float aPh;
attribute float aTyp;
attribute float aSz;
uniform float uTime;
uniform float uKampf;
varying float vA;
`+i.vertexShader.replace("#include <project_vertex>",`vec3 c = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float sp = aTyp > 0.5 ? 0.55 : 0.07;
  float life = fract(uTime * sp + aPh * 7.0);
  float hoch = aTyp > 0.5 ? 2.2 : 6.0;
  c.y += life * hoch;
  c.x += sin(uTime * 0.23 + aPh * 40.0) * (aTyp > 0.5 ? 0.8 : 6.0) + life * (aTyp > 0.5 ? 1.6 : 2.5);
  c.z += cos(uTime * 0.19 + aPh * 30.0) * (aTyp > 0.5 ? 0.7 : 4.0);
  vA = sin(3.1416 * life) * (aTyp > 0.5 ? (0.08 + 0.3 * uKampf) * (1.0 - life * 0.5) : 0.09);
  vec4 mvPosition = modelViewMatrix * vec4(c, 1.0);
  mvPosition.xy += position.xy * aSz * (0.5 + 1.3 * life);
  gl_Position = projectionMatrix * mvPosition;`),i.fragmentShader=`varying float vA;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  diffuseColor.a *= vA;`)};let r=new Tn(t,s,A);B.forEach((i,g)=>r.setMatrixAt(g,i)),r.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,r.renderOrder=7,r.visible=!1,me.add(r),Arena.staub=r}Arena.uKampf={value:0};function arenaTick2(A,e){let t=arenaZeit(e,ARENA_KAMPF,.6,4.2),B=t===null?0:Math.min(1,(t+.6)/.6,(4.2-t)/.8);Arena.uKampf.value+=(B-Arena.uKampf.value)*Math.min(1,A*3);let n=arenaZeit(e,[ARENA_CHOR],0,3.4);if(n!==null&&(Arena.uJubel.value=Math.max(Arena.uJubel.value,.5+.5*Math.max(0,Math.sin(n%.78/.78*Math.PI)))),Arena.staub&&(Arena.staub.visible=Arena.mesh.visible),!Arena.kaempfer)return;let o=Qt.time,a=o*.35,s=B>.1?1.7+.6*Math.sin(o*7.5):2.6+.3*Math.sin(o*1.3);Arena.kaempfer.forEach((r,i)=>{let g=a+r.ph,C=ARENA_MITTE[0]+Math.cos(g)*s/2,l=ARENA_MITTE[1]+Math.sin(g)*s/2;r.g.position.set(C,Ne(C,l),l),r.g.rotation.y=Math.atan2(ARENA_MITTE[0]-C,ARENA_MITTE[1]-l);let w=B>.1?Math.min(1,B*1.5):0;r.g.visible&&figPose(r.m,B>.1?.3:.75,o*(B>.1?1.1:.55)+i*.5,o+i,w?["SwordSlash",o*1.15+r.sl,w]:null),r.g.visible=Arena.mesh.visible||Math.hypot(Se.position.x,Se.position.z)<140})}function dp(){Gt("count").textContent=`${Ii.filter(t=>ji.has(t.id)).length} / ${Ii.length}`;let A=Gt("countP"),e=Object.keys(LEUTE_INFO);A&&(A.textContent=`${e.filter(t=>ji.has("p:"+t)).length} / ${e.length}`)}function ac(A){ui=A,Gt("pTitle").textContent=A.title,Gt("pLatin").textContent=A.latin,Gt("pWhen").textContent=A.when,Gt("pText").innerHTML="";for(let e of A.text){let t=document.createElement("p");t.textContent=e,Gt("pText").appendChild(t)}if(RomaLearn.vocabulary(Gt("word"),A),Gt("panel").scrollTop=0,Gt("pFact").textContent=A.fact,Gt("pFly").hidden=!0,aufPanel(A),tafelBild(A),Gt("panel").hidden=!1,Gt("prompt").hidden=!0,requestAnimationFrame(()=>Gt("panel").classList.add("open")),!ji.has(A.id)){ji.add(A.id),dp();try{localStorage.setItem("rom320-v2-visited",JSON.stringify([...ji]))}catch{}let e=$h.find(t=>t.st===A);e&&(e.sprite.material.map=dt.markerDone,e.b&&(e.b.core.visible=e.b.glow.visible=e.b.ring.visible=!1)),fertigCheck(A)}Gt(aufPasst(A)?"pQuiz":"pWalk").focus({preventScroll:!0}),A.kind!=="person"&&Qt.mode==="walk"&&tafelFlug(A)}function oc(){RomaLearn.stop(),tafelZurueck(),ui=null,Gt("panel").classList.remove("open"),setTimeout(()=>{ui||(Gt("panel").hidden=!0)},220)}function Qh(A){let e=Gt("toast");e.textContent=A,e.classList.add("show"),rc=4.5}function fp(A){let e=A.view;oc();let t=new N(...e.pos),B=new N(...e.target);Qt.view={p:t,tg:B,a0:Math.atan2(t.z-B.z,t.x-B.x),r:Math.hypot(t.x-B.x,t.z-B.z),y:t.y,t:0},Gt("hud").classList.add("dim"),Gt("joy").hidden=!0,Kh(t,I_(t,B),3.2,()=>{Qt.mode="orbit",Gt("flybar").hidden=!1,Gt("flyBack").focus({preventScroll:!0})},18)}function ap(){Gt("flybar").hidden=!0;let A=hp();Kh(A.p,A.q,2.6,()=>{Qt.mode="walk",Gt("hud").classList.remove("dim"),Uo&&(Gt("joy").hidden=!1)},14)}var ec={x0:-565,x1:285,z0:-170,z1:610},No=null;function L_(A){let e=Math.min(2,devicePixelRatio||1),t=A.clientWidth,B=A.clientHeight;A.width=t*e,A.height=B*e;let n=document.createElement("canvas"),o=t/620,a=(ec.x1-ec.x0)*o,s=(ec.z1-ec.z0)*o;n.width=Math.ceil(a*e),n.height=Math.ceil(s*e);let r=n.getContext("2d");r.scale(e,e);let i=0,g=m=>(m-ec.x0)*o,C=m=>(m-ec.z0)*o;r.fillStyle="#d9cdb2",r.fillRect(0,0,a,s),r.beginPath(),Pn.forEach(([m,u],I)=>I?r.lineTo(g(m),C(u)):r.moveTo(g(m),C(u))),r.closePath(),r.fillStyle="#f3ebda",r.fill(),r.strokeStyle="#9b8a6c",r.lineCap="round";for(let m of ur)r.lineWidth=m.w*o,r.beginPath(),m.pts.forEach(([u,I],p)=>p?r.lineTo(g(u),C(I)):r.moveTo(g(u),C(I))),r.stroke();r.strokeStyle="#a4563a",r.lineWidth=2.2,r.beginPath(),r.moveTo(g(Kn.p0[0]),C(Kn.p0[1])),r.lineTo(g(Kn.p1[0]),C(Kn.p1[1])),r.stroke();let l=(m,u,I,p)=>{r.beginPath(),r.ellipse(g(0),C(0),m*o,u*o,0,0,Math.PI*2),I&&(r.fillStyle=I,r.fill()),p&&(r.strokeStyle=p,r.lineWidth=1,r.stroke())};l(94,78,"#c9b58e","#6b5638"),l(41.5,24,"#ead7a8","#6b5638");let w=(m,u,I,p,G)=>{r.fillStyle=G,r.fillRect(g(m-I/2),C(u-p/2),I*o,p*o)},Q=(m,u,I,p,G,H)=>{r.save(),r.translate(g(m),C(u)),r.rotate(-G),r.fillStyle=H,r.fillRect(-I/2*o,-p/2*o,I*o,p*o),r.restore()};w(-220,0,145,100,"#c9b58e"),w(-220,0,110,53,"#b39c72"),Q(205,-60,86,68,-.33,"#b98d6c"),Q(-110,85,26,7.4,.16,"#7a6748"),w(-122,-38,16.4,13.7,"#7a6748"),Q(-305,43,13.5,4.75,Math.PI/2,"#7a6748"),r.beginPath(),r.arc(g(-117),C(53),8*o,0,Math.PI*2),r.fillStyle="#7fa6b2",r.fill(),kartePlus(r,g,C,o,w),No={off:n,sc:o,X:g,Z:C,W:t,H:B,dpr:e,FW:a,FH:s}}function D_(){let A=Gt("map"),e=A.getContext("2d");(!No||No.W!==A.clientWidth)&&L_(A);let{off:t,X:B,Z:n,dpr:o}=No,a=Math.max(0,Math.min(No.FW-No.W,B(Se.position.x)-No.W/2)),s=Math.max(0,Math.min(No.FH-No.H,n(Se.position.z)-No.H/2)),r=Q=>B(Q)-a,i=Q=>n(Q)-s;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,A.width,A.height),e.drawImage(t,-a*o,-s*o),e.setTransform(o,0,0,o,0,0);for(let Q of Ii){let m=ji.has(Q.id),u=r(Q.pos[0]),I=i(Q.pos[1]);e.beginPath(),e.arc(u,I,4.2,0,Math.PI*2),e.fillStyle=m?"#f3ebda":"#e0a93a",e.fill(),e.lineWidth=1.6,e.strokeStyle=m?"#2f6b2a":"#5a2a12",e.stroke()}{let Q=aufZiel();Q&&(e.beginPath(),e.arc(r(Q.x),i(Q.z),7+2*Math.sin(Qt.time*5),0,Math.PI*2),e.lineWidth=2.5,e.strokeStyle="#c0281a",e.stroke())}for(let Q of Leute){if(Q.hidden||Q.strom||aufVersteckt())continue;let m=ji.has(Q.id);e.beginPath(),e.arc(r(Q.x),i(Q.z),m?2.2:3,0,Math.PI*2),e.fillStyle=m?"#a59a86":"#2f5f9a",e.fill(),m||(e.lineWidth=1.2,e.strokeStyle="#fff6e6",e.stroke())}let g=r(Se.position.x),C=i(Se.position.z),l=new N;Se.getWorldDirection(l);let w=Math.atan2(l.z,l.x);e.save(),e.translate(g,C),e.rotate(w),e.beginPath(),e.moveTo(8,0),e.lineTo(-5,5),e.lineTo(-2.5,0),e.lineTo(-5,-5),e.closePath(),e.fillStyle="#8c2416",e.fill(),e.lineWidth=1.5,e.strokeStyle="#fff6e6",e.stroke(),e.restore()}function N_(A){addEventListener("keydown",a=>{if(RomaLearn.album)return;if(!Gt("help").hidden){if(a.code==="Escape")Gt("help").hidden=true;return}if(a.target?.tagName==="BUTTON"&&["Space","Enter"].includes(a.code))return;a.target&&(a.target.tagName==="INPUT"||a.target.tagName==="TEXTAREA")||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(a.code)&&a.preventDefault(),hn.add(a.code),a.code==="Escape"&&(ui?oc():Qt.mode==="orbit"?ap():Gt("help").hidden||(Gt("help").hidden=!0)),(a.code==="KeyE"||a.code==="Enter")&&Qt.mode==="walk"&&!ui&&mr&&document.activeElement?.tagName!=="BUTTON"&&ac(mr))}),addEventListener("keyup",a=>hn.delete(a.code)),addEventListener("blur",()=>hn.clear()),A.addEventListener("pointerdown",a=>{$n.id===null&&($n.id=a.pointerId,$n.x=a.clientX,$n.y=a.clientY,A.setPointerCapture(a.pointerId),A.focus({preventScroll:!0}))}),A.addEventListener("pointermove",a=>{if(a.pointerId!==$n.id||Qt.mode!=="walk")return;let s=a.pointerType==="mouse"?.0042:.0065;Nt.yaw-=(a.clientX-$n.x)*s,Nt.pitch=li(Nt.pitch+(a.clientY-$n.y)*s,-1.15,1.15),$n.x=a.clientX,$n.y=a.clientY});let e=a=>{a.pointerId===$n.id&&($n.id=null)};A.addEventListener("pointerup",e),A.addEventListener("pointercancel",e);let t=Gt("joy"),B=Gt("knob"),n=a=>{let s=t.getBoundingClientRect(),r=s.width/2,i=a.clientX-(s.left+r),g=a.clientY-(s.top+r),C=Math.hypot(i,g),l=r*.82;C>l&&(i*=l/C,g*=l/C),Bn.x=i/l,Bn.y=g/l,B.style.transform=`translate(${i}px, ${g}px)`};t.addEventListener("pointerdown",a=>{Bn.id=a.pointerId,t.setPointerCapture(a.pointerId),n(a),a.preventDefault()}),t.addEventListener("pointermove",a=>{a.pointerId===Bn.id&&n(a)});let o=a=>{a.pointerId===Bn.id&&(Bn.id=null,Bn.x=Bn.y=0,B.style.transform="")};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),Gt("prompt").addEventListener("click",()=>{mr&&ac(mr)}),Gt("pClose").addEventListener("click",oc),Gt("pWalk").addEventListener("click",oc),Gt("pFly").addEventListener("click",()=>ui&&fp(ui)),Gt("flyBack").addEventListener("click",ap),Gt("helpBtn").addEventListener("click",()=>{hn.clear(),Gt("help").hidden=!Gt("help").hidden,Gt("help").querySelector(".hcard").scrollTop=0}),Gt("helpClose").addEventListener("click",()=>{Gt("help").hidden=!0}),Gt("go").addEventListener("click",U_)}function U_(){RomaView.reset();Gt("start").classList.add("gone"),setTimeout(()=>{Gt("start").hidden=!0},600);let A=hp();Kh(A.p,A.q,4.2,()=>{Qt.mode="walk",Gt("hud").hidden=!1,Gt("c").focus({preventScroll:true}),Uo&&(Gt("joy").hidden=!1),Qh(Uo?"Links laufen, rechts wischen zum Umschauen.":"Laufen mit W A S D oder den Pfeiltasten, umschauen mit gedr\xFCckter Maustaste.")},30)}var nc=new N,Yh=new N,Zh=new N,F_=new N(0,1,0),Jh=0;function Lo(A,e){if(e!==Jh){let a=we.shadow.camera;a.left=a.bottom=-e,a.right=a.top=e,a.updateProjectionMatrix(),Jh=e}let t=2*e/we.shadow.mapSize.x;nc.crossVectors(vs,F_).normalize(),Yh.crossVectors(nc,vs).normalize();let B=Math.round(A.dot(nc)/t)*t,n=Math.round(A.dot(Yh)/t)*t,o=A.dot(vs);Zh.copy(nc).multiplyScalar(B).addScaledVector(Yh,n).addScaledVector(vs,o),we.target.position.copy(Zh),we.position.copy(Zh).addScaledVector(vs,700),we.target.updateMatrixWorld()}function Io(A){Qt.time+=A,Po.material.uniforms.time.value+=A,dt.water.normalMap.offset.x+=A*.012,dt.water.normalMap.offset.y+=A*.007,dt.waterFilm.alphaMap.offset.y+=A*.35,$h.forEach((t,B)=>{t.sprite.position.y=t.y+Math.sin(Qt.time*2+B)*.18;t.sprite.visible=Qt.mode==="walk";let n=Math.hypot(Se.position.x-t.st.pos[0],Se.position.z-t.st.pos[1]);if(t.sprite.material.opacity=Math.min(1,Math.max(0,(n-5)/8)),t.b&&t.b.core.visible){let o=aufAktuell(),a=!o||o.b===t.st.id?1:.45;t.b.core.scale.set(a>.5&&o?1.7:1,1,a>.5&&o?1.7:1),t.b.glow.scale.set(a>.5&&o?1.7:1,1,a>.5&&o?1.7:1);let s=Math.min(1,Math.max(.12,(n-4)/16)),r=.8+.2*Math.sin(Qt.time*2.4+B);t.b.core.material.opacity=Qt.mode==="walk"?.57*s*r*a:0,t.b.glow.material.opacity=Qt.mode==="walk"?.19*s*r*a:0;let i=1+.22*Math.sin(Qt.time*3+B);t.b.ring.scale.set(i,1,i),t.b.ring.material.opacity=Qt.mode==="walk"?.86-.26*Math.sin(Qt.time*3+B):0}}),leuteUpdate(A),circusTick(A),arenaTick(A);let e=new N;if(Qt.mode==="intro"||Qt.mode==="loading")Qt.intro+=A*.064,Se.position.set(-158+5*Math.sin(Qt.intro),51+5*Math.cos(Qt.intro),85+14*Math.cos(Qt.intro)),Se.lookAt(Se.aspect<1.25?-33:-70,Se.aspect<1.25?8:17,Se.aspect<1.25?12:-11),e.set(0,0,0),Lo(e,330);else if(Qt.mode==="tween"){Qt.t+=A;let t=P_(Math.min(1,Qt.t/Qt.dur));if(Se.position.lerpVectors(Qt.from.p,Qt.to.p,t),Se.position.y+=Math.sin(Math.PI*t)*Qt.arc,Se.quaternion.slerpQuaternions(Qt.from.q,Qt.to.q,t),viewOffset(t),e.set(Se.position.x,0,Se.position.z),Lo(e,300),Qt.t>=Qt.dur){let B=Qt.after;Qt.after=null,Qt.mode="idle",B&&B()}}else if(Qt.mode==="orbit"){let t=Qt.view;t.t+=A;let B=t.a0+Math.sin(t.t*.22)*(t.sw||.28);Se.position.set(t.tg.x+Math.cos(B)*t.r,t.y,t.tg.z+Math.sin(B)*t.r),Se.lookAt(t.tg),Lo(t.tg,300)}else if(Qt.mode==="walk"){up(A),e.set(Nt.x-Math.sin(Nt.yaw)*60,0,Nt.z-Math.cos(Nt.yaw)*60),Lo(e,150);let t=null,B=1e9;for(let o of Ii){let a=Math.hypot(Nt.x-o.pos[0],Nt.z-o.pos[1]);a<o.r&&a<B&&(B=a,t=o)}{let o=leuteNah();o&&(t=o)}t!==mr?(mr=t,t&&!ui?(Gt("prName").textContent=t.title,Gt("prSmall").textContent=t.kind==="person"?"Ansprechen":"Infotafel lesen",Gt("prompt").hidden=!1):Gt("prompt").hidden=!0):t&&!ui&&Gt("prompt").hidden&&(Gt("prompt").hidden=!1),aufTick(A);let n=Math.hypot(Nt.x+80,Nt.z-248);if(n<9&&!qh&&(qh=!0,Qh("Hier geht es zum Circus Maximus. Folge der Strasse nach S\xFCden.")),n>16&&(qh=!1),RomaView.mapDue())D_()}rc>0&&(rc-=A,rc<=0&&Gt("toast").classList.remove("show"))}async function O_(){Pi("Werkzeug wird bereitgelegt \u2026",.05);try{await Promise.race([Promise.all([document.fonts.load("700 40px Cinzel"),document.fonts.load('600 16px "Nunito Sans"')]),new Promise(a=>setTimeout(a,2e3))])}catch{}let A=Gt("c");Ue=new Wl({canvas:A,antialias:!0,powerPreference:"high-performance"});let e=Uo||Math.min(innerWidth,innerHeight)<700;Ue.setPixelRatio(Math.min(devicePixelRatio||1,1,Math.sqrt(1060000/Math.max(innerWidth*innerHeight,1)))),Ue.setSize(innerWidth,innerHeight),Ue.shadowMap.enabled=!0,Ue.shadowMap.type=hs,Ue.toneMapping=uo,Ue.toneMappingExposure=.676,Do=1024,me=new qs,me.fog=new Br(13423832,.00105),Se=new an(68,innerWidth/innerHeight,.15,5e3),Po=new lr,Po.scale.setScalar(3e4);let t=Po.material.uniforms;t.turbidity.value=4.5,t.rayleigh.value=1.64,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.82,t.sunPosition.value.copy(vs),t.cloudCoverage.value=.26,t.cloudDensity.value=.45,t.cloudElevation.value=.55,me.add(Po);{let a=new or(Ue),s=new qs,r=new lr;r.scale.setScalar(500);for(let g of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])r.material.uniforms[g].value=t[g].value;r.material.uniforms.sunPosition.value.copy(vs),r.material.uniforms.cloudCoverage.value=0;let i=new ce(new ki(200,32).rotateX(-Math.PI/2).translate(0,-8,0),new Mi({color:10521708}));s.add(r,i),me.environment=a.fromScene(s,.03,.1,1e3).texture,me.environmentIntensity=.2}we=new ho(0xffdfad,3.98),we.castShadow=!0,we.shadow.mapSize.set(Do,Do),we.shadow.camera.near=50,we.shadow.camera.far=1500,we.shadow.bias=-35e-5,we.shadow.normalBias=.35,me.add(we,we.target),me.add(new ao(0xd6e4fb,0xbe936c,.80)),Pi("Steine werden behauen \u2026",.15),await dr();let B=R_(Ue.capabilities.getMaxAnisotropy());await C_(B);for(let a of Ii){let s=new Gr(new Zs({map:ji.has(a.id)?dt.markerDone:dt.markerOpen,transparent:!0,depthWrite:!1})),r=Ne(a.pos[0],a.pos[1])+a.my+.7;s.position.set(a.pos[0],r,a.pos[1]),s.scale.set(2.8,2.8,1),s.renderOrder=5,me.add(s),$h.push({sprite:s,y:r,st:a,b:beamBau(a)})}RomaView.optimise(),leuteBau(),RomaArt.init(),aufStart(),arenaBau(),dp(),N_(A),addEventListener("resize",()=>{Se.aspect=innerWidth/innerHeight,Se.updateProjectionMatrix(),Ue.setSize(innerWidth,innerHeight),No=null}),RomaView.init(),Pi("Fertig!",1),Qt.mode="intro",Io(0),RomaArt.tick(RomaView.quality),Ue.compile(me,Se),Gt("loading").classList.add("gone"),setTimeout(()=>{Gt("loading").hidden=!0},700),Gt("start").hidden=!1,Uo&&document.body.classList.add("touch");let n=performance.now(),o=a=>{if(RomaLearn.album)return;requestAnimationFrame(o);let s=Math.min(.05,(a-n)/1e3);n=a,!document.hidden&&!RomaLearn.album&&(Io(s),RomaView.update(a),Ue.render(me,Se))};requestAnimationFrame(o),window.__rom={me,cam:Se,leute:Leute,trupp:a=>(Trupp.pts||truppBau(),a===void 0?Trupp.len:truppAt(a)),boards:Ii,view(a,s,r,i,g,C){Qt.mode="test",Se.position.set(a,s,r),Se.lookAt(i,g,C),Lo(new N(i,0,C),200),Ue.render(me,Se)},walk(a,s,r,i=0){Gt("start").hidden=!0,Gt("hud").hidden=!1,Nt.x=a,Nt.z=s,Nt.yaw=r,Nt.pitch=i,Qt.mode="walk",Io(.016),Ue.render(me,Se)},pos:()=>[Nt.x,Nt.z,Qt.mode],sim(a,s,r,i,g){Nt.x=r,Nt.z=i,Nt.yaw=g,Nt.vx=Nt.vz=0,hn.clear(),a.forEach(C=>hn.add(C));for(let C=0;C<s;C++)up(.05);return hn.clear(),[Math.round(Nt.x*10)/10,Math.round(Nt.z*10)/10]},look(a,s,r,i,g){let C=r-a,l=g-s,w=Ne(a,s)+Nt.eye;this.walk(a,s,Math.atan2(-C,-l),Math.atan2(i-w,Math.hypot(C,l)))},open(a){ac(Ii[a])},blocked:sc,ff(a){for(let s=0;s<a;s++)Io(.05);return Ue.render(me,Se),Qt.mode},fly(a){Qt.mode="walk",ac(Ii[a]),fp(Ii[a]);for(let s=0;s<90;s++)Io(.05);Ue.render(me,Se)},info:()=>Ue.info.render,dbg:()=>({map:we.shadow.map&&we.shadow.map.width,ext:Jh,pos:we.position.toArray().map(Math.round),tgt:we.target.position.toArray().map(Math.round),near:we.shadow.camera.near,far:we.shadow.camera.far,l:we.shadow.camera.left,int:we.intensity,cs:we.castShadow,en:Ue.shadowMap.enabled}),set(a,s){a==="env"&&(me.environmentIntensity=s),a==="sun"&&(we.intensity=s),a==="exp"&&(Ue.toneMappingExposure=s)}}}

/* Rom II · Ergänzungen für den bestehenden Three.js-Stadtrundgang.
   Die Geometrie ist Teil der Szene und verwendet dieselben Meterkoordinaten.
   Kleine Objekte teilen sich Material und Geometrie, auch bei vielen Kopien. */
const RomaArt=(()=>{
  const colour=hex=>new qt(hex).toArray(), tau=Math.PI*2, rand=qe(320);
  const transform=(x,y,z,yaw=0,k=1)=>new jt().compose(new N(x,y,z),
    new Oe().setFromEuler(new Ge(0,yaw,0)),new N(k,k,k));
  const level=(x,z)=>Ne(x,z)+(x<-335 && x>-545 && z>-55 && z<88?.057:.028);
  const districts=[],testSpots=[];
  let footprints,haze,plain;
  function instances(parent,geometry,material,matrices,cast=false,receive=true){
    if(!matrices.length)return;
    const mesh=new Tn(geometry,material,matrices.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
    mesh.castShadow=cast; mesh.receiveShadow=receive;mesh.computeBoundingSphere();parent.add(mesh);return mesh
  }
  function contact(parent,list){
    const disk=new Ve(1,1).rotateX(-Math.PI/2);
    return instances(parent,disk,haze,list.map(([x,y,z,w,d,r=0])=>
      transform(x,y+.042,z,r).multiply(new jt().makeScale(w,1,d))),false,false)
  }
  function market(style,detail){
    const p=new pe(), dark=colour(0x67391f), oak=colour(0x92522b), edge=colour(0xc98b4f),
      cream=colour(0xffe5af), canvas=colour([0xb43b24,0x246861,0xd28124][style]);
    const box=(x,y,z,w,h,d,c)=>p.box(x,y,z,w,h,d,0,{bottom:true,col:c});
    const put=(g,c)=>p.add(g,null,c);
    if(!detail){
      for(const x of [-2,2]){
        for(const z of [-1.16,1.16]){
          const height=z>0?2.56:3.09;
          box(x,0,z,.105,height,.105,oak);
          box(x,.05,z,.17,.36,.17,dark);
          put(Cn([x,height-.55,z],[x*.76,height-.11,z],.042,.042,5),oak)
        }
        put(Cn([x,3.01,-1.48],[x,2.4,1.6],.07,.07,6),dark)
      }
      box(0,2.41,1.16,4.36,.12,.12,dark);box(0,2.96,-1.16,4.36,.12,.12,oak);
      box(0,.02,.79,3.77,.87,.94,dark);
      for(let j=0;j<14;j++)box(-1.755+j*.27,.08,1.268,.256,.77,.055,j%3===0?oak:colour(0xa76338));
      box(0,.86,.78,3.97,.1,1.17,edge);box(0,.085,1.31,3.86,.11,.045,oak);
      for(let j=0;j<11;j++){
        const x=-2.31+j*.42,b=x+.42,c=j%2===0?canvas:cream;
        for(let q=0;q<5;q++){
          const a=q/5,d=(q+1)/5,y=t=>3.13-.58*t-.165*Math.sin(t*Math.PI),z=t=>-1.55+t*3.22;
          p.quad([x,y(a),z(a)],[x,y(d),z(d)],[b,y(d),z(d)],[b,y(a),z(a)],[0,0,0,1,1,1,1,0],c)
        }
        p.quad([x,2.36,1.67],[b,2.36,1.67],[b,2.55,1.67],[x,2.55,1.67],[0,0,1,0,1,1,0,1],c);
        p.tri([x,2.36,1.67],[x+.21,2.255,1.695],[b,2.36,1.67],[0,0,.5,1,1,0],c)
      }
      for(const x of [-1.34,-.45,.45,1.34]){
        box(x,.96,.84,.83,.15,.75,oak);box(x,1.09,1.205,.83,.06,.055,edge);
        box(x,1.088,.85,.74,.072,.62,colour([0xbe531c,0x8b9d35,0x7c3957,0xd39936][Math.round((x+1.34)/.89)]))
      }
    }else{
      const palette=[[0xfcac35,0xd86121],[0xa4b740,0x70882e],[0x653555,0x9d4866],[0xe0a045,0xf5cd7d]];
      for(let j=0;j<4;j++){
        const x=[-1.34,-.45,.45,1.34][j],kind=(j+style)%4;
        for(let k=0;k<3;k++)for(let l=0;l<2;l++){
          let px=x-.23+.23*k,pz=.672+l*.315;
          put(wo(.133,px,1.19+rand()*.045,pz,kind===3?.72:.92,kind===3?.62:1,kind===3?1.15:1,6),colour(palette[kind][l^k%2]))
        }
        put(wo(.12,x-.065,1.365,.847,1,.93,1,6),colour(palette[kind][0]))
      }
      for(const [x,z,k] of [[-1.56,-.49,1.13],[1.47,-.43,.85],[.92,-.26,.65]]){
        const m=transform(x,0,z,0,k);
        const pot=(g,c)=>p.add(g,m,colour(c));
        pot(oe(.11,.318,0,.51,10),0xc5693e);pot(oe(.318,.307,.51,.7,10),0xc97645);
        pot(oe(.307,.115,.7,.905,10),0xd38151);pot(oe(.115,.111,.905,1.12,10),0xad522d);
        pot(oe(.15,.15,1.10,1.17,10),0xe7a86b);pot(oe(.1,.1,1.168,1.175,10),0x482714);
        for(const sign of [-1,1]){pot(Cn([.10*sign,1.06,0],[.33*sign,.97,0],.035,.034,5),0xb46239);pot(Cn([.33*sign,.97,0],[.27*sign,.71,0],.035,.041,5),0xb46239)}
      }
    }
    return p.geometry()
  }
  function buildMarkets(){
    const bases=[0,1,2].map(j=>market(j,false)),fruit=[0,1,2].map(j=>market(j,true));
    // Den Durchgang zum Brunnen, die Torachsen und alle Lernstationen freihalten.
    const squares=[
      [[-135,13,1.59],[-135,20,1.49],[-131,31,1.26],[-130,69,2.9],[-137,73,2.75],[-144,76,2.78],[-96,65,-.96],[-89,72,-1.04],[-84,80,-1.14],[-96,102,-1.03]],
      [[-475,-14,0],[-466,-14,.04],[-457,-14,-.04],[-448,-14,0],[-424,-14,0],[-414,-14,0],[-405,-14,-.08],[-470,30,Math.PI],[-461,30,3.12],[-452,30,3.22],[-401,30,3.16]],
      [[95,16,1.26],[119,21,3.12],[127,21,3.12],[136,21,3.12],[142,-24,-.85]],
      [[-180,74,3.14],[-214,74,3.14],[-252,74,3.14],[-263,74,3.14],[-237,57,0]],
      [[-96,121,1.6],[-82,128,3.11],[-72,128,3.1],[19,125,3.2],[10,125,3.07]]
    ];
    squares.forEach((locations,idx)=>{
      const area=new Te(),close=new Te(),sets=[[],[],[]],ao=[];
      area.name='Markt '+idx;area.add(close);me.add(area);
      locations.forEach(([x,z,r],i)=>{
        const c=Math.cos(r),s=Math.sin(r),y=level(x,z);
        for(let a of [-2.35,0,2.35])for(let b of [-1.68,0,1.68]){
          let X=x+a*c+b*s,Z=z-a*s+b*c;
          if(sc(X,Z)||Math.abs(Ne(X,Z)-y)>.45)return
        }
        if(Ii.some(st=>Math.hypot(x-st.pos[0],z-st.pos[1])<5.5))return;
        sets[(i+idx)%3].push(transform(x,y,z,r));ao.push([x,y,z,7.1,5.7,r]);
        fr({type:'box',x,z,rot:r,hw:2.12,hd:1.36});testSpots.push([x,z])
      });
      sets.forEach((list,j)=>{instances(area,bases[j],plain,list,true);instances(close,fruit[j],plain,list,false)});
      contact(area,ao);const center=locations[Math.floor(locations.length/2)];
      districts.push([area,close,center[0],center[1]])
    })
  }
  function standards(){
    // Ein einziges Stoffmuster für alle Standarten. Die Falten sind Teil der Geometrie.
    const panel=Rn(256,512),c=panel.getContext('2d');
    c.fillStyle='#a9221b';c.fillRect(0,0,256,512);
    c.strokeStyle=c.fillStyle='#f4c064';c.lineWidth=5;c.strokeRect(10,8,236,489);c.lineWidth=2;c.strokeRect(19,16,218,473);
    for(let sign of [1,-1]){
      c.save();c.translate(128,179);c.scale(sign,1);
      c.beginPath();c.moveTo(-9,96);c.bezierCurveTo(70,67,85,-18,47,-73);c.stroke();
      for(let j=0;j<11;j++){
        let a=j*.194-.845;let x=62*Math.cos(a),y=-92*Math.sin(a);
        c.beginPath();c.ellipse(x+9,y,6.2,15.2,.6-a*.68,0,tau);c.fill();
        c.beginPath();c.ellipse(x-8,y-3,5.2,13,-.66-a*.82,0,tau);c.fill()
      }c.restore()
    }
    c.font='bold 42px Georgia,serif';c.textAlign='center';c.fillText('SPQR',128,343);
    c.beginPath();for(let j=0;j<16;j++){let a=tau*j/16,r=j%2?13:36;c.lineTo(128+r*Math.cos(a),175+r*Math.sin(a))}c.fill();
    for(let y of [52,426])for(let x=48;x<=208;x+=40){c.save();c.translate(x,y);c.rotate(.785);c.fillRect(-8,-8,16,16);c.restore()}
    let cloth=new pe(), poles=new pe(),list=[];
    const pt=(t,h)=>[(t-.5)*2.15,h*4.44,.14*Math.cos(t*6*Math.PI)+.1*Math.sin(t*3.14)*h];
    for(let i=0;i<12;i++){
      let a=i/12,b=(i+1)/12;
      cloth.quad(pt(a,0),pt(b,0),pt(b,1),pt(a,1),[a,0,b,0,b,1,a,1])
    }
    poles.add(Cn([-1.32,4.5,0],[1.32,4.5,0],.08,.08,7),null,colour(0x9e601e));
    for(const k of [-1,1]){poles.add(wo(.147,k*1.33,4.5,0,1,1,1,8),null,colour(0xf5bd53));poles.add(Cn([k*.8,4.5,0],[k*.8,4.5,-1.1],.08,.08,6),null,colour(0x785027))}
    for(let i=0;i<80;i++)if([0,4,9].includes(Math.abs(i%20-10))||i%20===7||i%20===12){
      const t=Ye.arc.tAt((i+.5)*Ye.bayW);
      list.push(xn(t,yn,vn,1.63,6.75))
    }
    const tex=ci(panel);tex.wrapS=tex.wrapT=1001;
    instances(me,cloth.geometry(false),new Gi({side:2,map:tex,roughness:1}),list,false);
    instances(me,poles.geometry(),plain,list,false)
  }
  function gardens(){
    const trees={pine:[],cyp:[]}, pots=[],ao=[];
    const add=(x,z,pine)=>{
      if(sc(x,z)||Ii.some(b=>Math.hypot(b.pos[0]-x,b.pos[1]-z)<5))return;
      const y=level(x,z);trees[pine?'pine':'cyp'].push([x,y+.65,z,.12+rand()*.26]);
      fr({type:'circle',x,z,r:1.32});pots.push(transform(x,y,z));
      ao.push([x,y,z,5,5])
    };
    for(const [x,z,k] of [[-135,-6],[-134,6],[-134,26,1],[-134,36],[-138,48,1],[-145,65],[-125,75],[-89,57,1],[-81,71],[-76,88,1],[-101,108],[-96,132,1],[-58,133],[2,133,1],[70,125],[125,-17],[137,35,1],[152,23],[-324,65],[-355,64,1],[-390,58],[-502,37,1],[-503,-12],[-367,-13],[-371,8,1],[-383,47],[-269,74],[-195,74],[-165,74]])add(x,z,k);
    const stone=new pe();
    for(const [r1,r2,start,end,tint] of [[1.38,1.34,0,.2,0xcdab85],[1.26,1.29,.2,.78,0xb45d36],[1.39,1.38,.78,.94,0xeec899],[1.17,1.17,.94,.96,0x65422a]])stone.add(oe(r1,r2,start,end,12),null,colour(tint));
    instances(me,stone.geometry(),plain,pots);contact(me,ao);
    me.add(rp(dt,trees))
  }
  function hills(){
    const p=new pe();
    for(const [radius,h,phase,top,bottom] of [[930,70,3,0xa99b8c,0xdfbb93],[1180,108,2,0x918e9b,0xe3baa4],[1480,170,7,0x8098b6,0xddc5b1]]){
      const ridge=i=>{const t=i/160*tau, y=h*(1+.32*Math.cos(6*t+phase)+.18*Math.sin(t*11)+.06*Math.sin(t*32+phase)+.045*Math.cos(t*68));return [-70+radius*Math.cos(t),y,60+radius*Math.sin(t)]};
      for(let i=0;i<160;i++){
        const a=ridge(i),b=ridge(i+1);
        p.quad([a[0],-100,a[2]],[b[0],-100,b[2]],b,a,[0,0,1,0,1,1,0,1],colour(bottom),colour(top))
      }
    }
    fe(me,p.geometry(),new Mi({side:2,vertexColors:true}),false,false)
  }
  function init(){
    plain=new Gi({vertexColors:true,roughness:.89,side:2});
    const plane=Rn(128,128),ctx=plane.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'rgba(255,255,255,.78)');g.addColorStop(.47,'rgba(255,255,255,.53)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
    haze=new Mi({map:ci(plane),color:0x381c12,transparent:true,opacity:.54,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
    buildMarkets();gardens();standards();hills();
    contact(me,[[-117,.028,53,26,26],[-110,.028,85,38,13,.16],[-122,.028,-38,18,18]]);
    dt.water.color.setHex(0x369d9b);dt.water.normalScale.set(.64,.64);
    dt.waterFilm.opacity=.43;dt.slabV.color.setHex(0xffefdb);
    dt.trav.normalScale.set(.74,.74);dt.trav.color.setHex(0xfff5e9);
    dt.grass.color.setHex(0xe6ead0);dt.roof.color.setHex(0xeab898);
    me.fog.color.setHex(0xf6dfc5);me.fog.density=.00098;
    // Bodenschatten verankern die Figuren auch im Sparmodus auf der Strasse.
    footprints=new Tn(new Ve(1.17,1.04).rotateX(-Math.PI/2),haze,Leute.length);
    footprints.frustumCulled=false;me.add(footprints)
  }
  const mat=new jt();
  function tick(quality){
    const {x,z}=Se.position;
    for(const [area,close,mx,mz] of districts){
      const d=(mx-x)**2+(mz-z)**2;
      area.visible=d<(quality===0?230:410)**2;
      close.visible=d<(quality===0?75:136)**2
    }
    let count=0;
    for(const person of Leute)if(!person.hidden&&person.g.visible&&(x-person.x)**2+(z-person.z)**2<115**2){
      footprints.setMatrixAt(count++,mat.makeTranslation(person.x,person.g.position.y+.085,person.z))
    }
    footprints.count=count;footprints.instanceMatrix.needsUpdate=true
  }
  return {init,tick,testSpots}
})();

/* Darstellung für Schulgeräte. Die Bildzeit wird vor der Begrenzung
   des Simulationsschritts erfasst. Erholung langsamer als Absenkung. */
const RomaView=(()=>{
  const modes=['Sparsam','Reduziert','Standard','Detailreich'], settings=[
    [780000,.90,0],[1060000,1.05,1024],[1560000,1.35,1536],[2940000,1.75,2048]
  ];
  const intervals=[0,115,66,0],name='rom-v2-grafik',rings=[],inside=[],outdoors=[];
  let quality=1,choice='auto',lastShadow=-1e4,lastMode='',stable=0,low=0,started=false,settle=0;
  let ms=0,frames=0,gaps=0,prev=0,measured=0,seq=0;
  try{const saved=localStorage.getItem(name);if(['eco','auto','fine'].includes(saved))choice=saved}catch{}
  function readout(){
    const state=Gt('renderState');
    state.textContent=(choice==='auto'?'Automatisch · ':'')+modes[quality]+(measured?' · '+measured+' FPS':'');
    document.querySelectorAll('[data-quality]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quality===choice)))
  }
  function reset(){frames=gaps=ms=prev=low=stable=0;settle=performance.now()+1000}
  function setQuality(next){
    quality=next;const [pixels,cap,size]=settings[quality];
    const ratio=Math.min(devicePixelRatio||1,cap,Math.sqrt(pixels/Math.max(1,innerWidth*innerHeight)));
    Ue.setPixelRatio(ratio);
    if(we.shadow.mapSize.x!==size && size){
      we.shadow.map?.dispose();we.shadow.map=null;we.shadow.mapSize.set(size,size)
    }
    we.castShadow=!!size;Ue.shadowMap.enabled=!!size;Ue.shadowMap.autoUpdate=false;Ue.shadowMap.needsUpdate=!!size;
    lastShadow=-1e4;measured=0;reset();readout()
  }
  function init(){
    started=true;
    setQuality(choice==='auto'?1:choice==='fine'?3:0);
    document.querySelectorAll('[data-quality]').forEach(button=>button.addEventListener('click',()=>{
      choice=button.dataset.quality;try{localStorage.setItem(name,choice)}catch{}
      setQuality(choice==='eco'?0:choice==='fine'?3:1)
    }));
    addEventListener('resize',()=>{if(started)setQuality(quality)});
    document.addEventListener('visibilitychange',reset)
  }
  function observe(now){
    const dt=now-prev;prev=now;
    if(document.hidden||now<settle||dt<=0||dt>1500){frames=gaps=ms=0;return}
    ms+=dt;frames++;if(dt>55)gaps++;
    if(ms<2600)return;
    const fps=frames*1000/ms,poor=fps<27||gaps>frames*.12;
    stable=(fps>47&&gaps<2)?stable+1:0;low=poor?low+1:0;
    measured=Math.round(fps);readout();ms=frames=gaps=0;
    if(choice!=='auto')return;
    if((fps<21||low>=2)&&quality>0)setQuality(quality-1);
    else if(stable>=4&&quality<2)setQuality(quality+1)
  }
  function optimise(){
    const col=me.children.find(o=>o.userData.romArena);
    if(!col)return;
    // Acht getrennte Segmente erlauben das Ausblenden verdeckter Bögen.
    for(const mesh of [...col.children]){
      if([dt.travSeatV,dt.marbleV,dt.woodV,dt.vomDark].includes(mesh.material))inside.push(mesh);
      if(!mesh.isInstancedMesh||mesh.count!==80||!['trav','marble','travIn'].some(t=>dt[t]===mesh.material))continue;
      const g=mesh.geometry;
      if((g.index?.count||g.attributes.position.count)<800)continue;
      for(let j=0;j<8;j++){
        const sector=new Tn(g,mesh.material,10),mat=new jt(),rgb=new qt();
        for(let a=0;a<10;a++){
          mesh.getMatrixAt(j*10+a,mat);sector.setMatrixAt(a,mat);
          if(mesh.instanceColor){mesh.getColorAt(j*10+a,rgb);sector.setColorAt(a,rgb)}
        }
        sector.castShadow=mesh.castShadow;sector.receiveShadow=mesh.receiveShadow;
        sector.computeBoundingSphere();col.add(sector);
        const m=sector.boundingSphere.center;
        rings.push([sector,m.x/94,m.z/78])
      }
      col.remove(mesh);mesh.dispose()
    }
    for(const o of me.children)if(o.userData.romDistrict)outdoors.push(o)
  }
  function update(now){
    observe(now);
    const p=Se.position,r=Math.hypot(p.x/94,p.z/78),ground=p.y<41;
    const outside=ground&&r>1.06&&Math.abs(p.z)>8;
    for(const object of inside)object.visible=!outside;
    for(const [block,x,z] of rings)block.visible=!outside||quality===3||(x*p.x/94+z*p.z/78)>-.48*r;
    for(const o of outdoors)o.visible=!(p.y<12&&r<.64&&Math.abs(p.z)>6);
    RomaArt.tick(quality);
    if(quality && (now-lastShadow>=intervals[quality]||lastMode!==Qt.mode)){
      Ue.shadowMap.needsUpdate=true;lastShadow=now;lastMode=Qt.mode
    }
  }
  function mapDue(){return ++seq%(quality<=1?3:2)===0||!No}
  return {init,optimise,update,mapDue,reset,get quality(){return quality},get choice(){return choice}}
})();

/* Wortschatz und Bildansicht. Der Bildmodus benötigt keinen WebGL-Kontext. */
const RomaLearn=(()=>{
  const words={
    kolosseum:['das Amphitheater','Die Zuschauer sitzen rund um die Arena.'],
    arena:['die Arena','In der Mitte liegt ein Platz mit Sand.'],
    raenge:['der Rang','Ein Rang ist ein Bereich mit mehreren Sitzreihen.'],
    meta:['der Brunnen','Das Wasser rinnt am Stein hinunter.'],
    bogen:['der Triumphbogen','Ein grosser Torbogen erinnert an einen Sieg.'],
    koloss:['die Statue','Eine Figur aus Stein oder Metall steht auf einem Sockel.'],
    tempel:['der Tempel','Hier verehren die Menschen ihre Götter.'],
    ludus:['der Gladiator','Ein Gladiator trainiert für den Kampf in der Arena.'],
    aquaedukt:['der Aquädukt','Das Wasser fliesst in einer Rinne über die Bögen.'],
    thermen:['die Thermen','In diesen Bädern treffen sich die Menschen zum Baden.'],
    insulae:['das Mietshaus','Mehrere Familien mieten hier Wohnungen.'],
    palatin:['der Palast','Der Kaiser wohnt in einem prächtigen Gebäude.'],
    claudius:['die Säule','Eine Säule trägt einen Teil des Dachs.'],
    strasse:['das Pflaster','Viele einzelne Steine bilden die Strasse.'],
    forum:['das Forum','Auf diesem Platz treffen sich die Menschen.'],
    basilika:['die Basilika','In der grossen Halle finden Gerichtsverhandlungen statt.'],
    kanalisation:['der Abwasserkanal','Er leitet schmutziges Wasser aus der Stadt.'],
    domus:['der Innenhof','Dieser offene Platz liegt mitten im Haus.'],
    circus:['das Wagenrennen','Pferde ziehen die Wagen um die Wette.']
  };
  function stop(){try{window.speechSynthesis?.cancel()}catch{}}
  function vocabulary(host,board){
    host.replaceChildren();const entry=words[board.id];host.hidden=!entry;
    if(!entry)return;
    const text=document.createElement('div'),term=document.createElement('b'),example=document.createElement('span');
    term.textContent=entry[0];example.textContent=entry[1];text.append(term,example);host.append(text);
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    const play=document.createElement('button');play.type='button';play.title='Wort und Satz anhören';
    play.setAttribute('aria-label','Vorlesen · '+entry[0]);
    play.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke-linejoin="round"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/></svg>';
    play.onclick=()=>{
      stop();
      try{
        const utter=new SpeechSynthesisUtterance(entry.join('. '));utter.lang='de-CH';utter.rate=.88;
        const voices=speechSynthesis.getVoices(),voice=voices.find(v=>v.lang==='de-CH')||voices.find(v=>v.lang.startsWith('de'));
        if(voice){utter.voice=voice;utter.lang=voice.lang}
        utter.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))play.hidden=true};
        speechSynthesis.speak(utter)
      }catch{play.hidden=true}
    };
    host.append(play)
  }
  let album=false;
  function pictures(){
    if(album)return;
    album=true;stop();
    for(const name of ['loading','start','c','hud','prompt','joy','panel','help','aufBox','quiz','flybar','toast'])Gt(name).hidden=true;
    const root=Gt('album'),selector=Gt('albumSelect');root.hidden=false;
    Ii.forEach((board,i)=>selector.add(new Option((i+1)+' · '+board.title,i)));
    const draw=i=>{
      stop();i=(i+Ii.length)%Ii.length;
      const b=Ii[i];selector.value=String(i);Gt('albumTitle').textContent=b.title;
      const pic=Gt('albumPhoto');pic.src='rom-bilder/tafeln/'+b.id+'.jpg';pic.alt=b.title+' · 3D-Rekonstruktion';
      Gt('albumWhen').textContent=b.when;Gt('albumFact').textContent=b.fact;
      Gt('albumText').replaceChildren(...b.text.map(s=>{const p=document.createElement('p');p.textContent=s;return p}));
      vocabulary(Gt('albumWord'),b);
      Gt('albumIndex').textContent=(i+1)+' / '+Ii.length;
      const area=Gt('albumQuestions');area.replaceChildren();
      const tasks=BAUWERKE.find(q=>q.id===b.id)?.f||[];
      for(const task of tasks){
        const box=document.createElement('fieldset'),label=document.createElement('legend'),feedback=document.createElement('div');
        label.textContent=task.q;box.append(label);feedback.setAttribute('role','status');
        const answers=task.a.map((a,j)=>({a,j}));
        for(let k=answers.length-1;k>0;k--){const n=Math.floor(Math.random()*(k+1));[answers[n],answers[k]]=[answers[k],answers[n]]}
        for(const {a,j} of answers){
          const btn=document.createElement('button');btn.textContent=a;btn.onclick=()=>{
            btn.disabled=true;btn.className=j===0?'yes':'no';
            if(j===0){box.disabled=true;feedback.textContent='Richtig!'}else feedback.textContent='Lies nochmals nach und versuche es erneut.'
          };box.append(btn)
        }
        box.append(feedback);area.append(box)
      }
      root.scrollTop=0;Gt('albumRead').scrollTop=0
    };
    selector.onchange=()=>draw(+selector.value);
    Gt('prevPic').onclick=()=>draw(+selector.value-1);Gt('nextPic').onclick=()=>draw(+selector.value+1);
    Gt('retry').onclick=()=>location.reload();draw(0)
  }
  return {vocabulary,stop,pictures,get album(){return album}}
})();

Gt('c').addEventListener('webglcontextlost',ev=>{ev.preventDefault();RomaLearn.pictures()});
O_().catch(error=>{console.error(error);RomaLearn.pictures()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
