/*! Includes Three.js, MIT. Generated with npm run build. */
var PaintStudio=(()=>{var al=Object.defineProperty;var zm=Object.getOwnPropertyDescriptor;var Vm=Object.getOwnPropertyNames;var Gm=Object.prototype.hasOwnProperty;var Hm=(s,t)=>{for(var e in t)al(s,e,{get:t[e],enumerable:!0})},Wm=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Vm(t))!Gm.call(s,i)&&i!==e&&al(s,i,{get:()=>t[i],enumerable:!(n=zm(t,i))||n.enumerable});return s};var Xm=s=>Wm(al({},"__esModule",{value:!0}),s);var K1={};Hm(K1,{loadBody:()=>q1,start:()=>j1});var bf=0,Ul=1,Sf=2;var ns=1,wf=2,Vs=3,Fi=0,sn=1,be=2,is=0,Gs=1,Ol=2,Bl=3,kl=4,Af=5;var ss=100,Tf=101,Ef=102,Rf=103,Cf=104,If=200,Pf=201,Lf=202,Nf=203,zl=204,Vl=205,Df=206,Ff=207,Uf=208,Of=209,Bf=210,kf=211,zf=212,Vf=213,Gf=214,ko=0,zo=1,Vo=2,Rs=3,Go=4,Ho=5,Wo=6,Xo=7,Gl=0,Hf=1,Wf=2,Jn=0,Hl=1,Wl=2,Xl=3,ql=4,$l=5,Yl=6,Jl=7;var Zl=300,rs=301,Hs=302,ua=303,fa=304,Cs=1e3,An=1001,Is=1002,Te=1003,da=1004;var os=1005;var Ve=1006,Ws=1007;var Fn=1008;var on=1009,jl=1010,Kl=1011,Xs=1012,pa=1013,Un=1014,On=1015,Bn=1016,ma=1017,ga=1018,as=1020,Ql=35902,th=35899,eh=1021,nh=1022,yn=1023,hi=1026,mi=1027,ih=1028,xa=1029,Ui=1030,ya=1031;var _a=1033,qr=33776,$r=33777,Yr=33778,Jr=33779,va=35840,Ma=35841,ba=35842,Sa=35843,wa=36196,Aa=37492,Ta=37496,Ea=37488,Ra=37489,Zr=37490,Ca=37491,Ia=37808,Pa=37809,La=37810,Na=37811,Da=37812,Fa=37813,Ua=37814,Oa=37815,Ba=37816,ka=37817,za=37818,Va=37819,Ga=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,$a=36283,Ya=36284,jr=36285,Ja=36286;var Qi=2300,Ps=2301,Oo=2302,Rl=2303,Cl=2400,Il=2401,Pl=2402;var Xf=3200;var Kr=0,qf=1,kn="",Qe="srgb",Pr="srgb-linear",Lr="linear",ae="srgb";var Bo=7680;var $f=519,Yf=512,Jf=513,Zf=514,sh=515,jf=516,Kf=517,rh=518,oh=519,Qf=35044,qs=35048;var ah="300 es",Tn=2e3,Ls=2001;function qm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $m(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function td(){let s=Nr("canvas");return s.style.display="block",s}var Ju={},Ns=null;function ch(...s){let t="THREE."+s.shift();Ns?Ns("log",t,...s):console.log(t,...s)}function ed(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=ed(s);let t="THREE."+s.shift();if(Ns)Ns("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=ed(s);let t="THREE."+s.shift();if(Ns)Ns("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rr(...s){let t=s.join(" ");t in Ju||(Ju[t]=!0,Ft(...s))}function nd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id={[ko]:ko,[Vo]:Wo,[Go]:Go,[Rs]:Ho,[zo]:zo,[Wo]:Vo,[Xo]:Xo,[Ho]:Rs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Cr=Math.PI/180,Ds=180/Math.PI;function $s(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function lh(s,t){return(s%t+t)%t}function Ym(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Jm(s,t,e){return s!==t?(e-s)/(t-s):0}function Ir(s,t,e){return(1-e)*s+e*t}function Zm(s,t,e,n){return Ir(s,t,1-Math.exp(-e*n))}function jm(s,t=1){return t-Math.abs(lh(s,t*2)-t)}function Km(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function tg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function eg(s,t){return s+Math.random()*(t-s)}function ng(s){return s*(.5-Math.random())}function ig(s){s!==void 0&&(Zu=s);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sg(s){return s*Cr}function rg(s){return s*Ds}function og(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ag(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cg(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(s,t){if(t.constructor===Float32Array)return s;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function rd(s,t){if(t.constructor===Float32Array)return s;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Qr={DEG2RAD:Cr,RAD2DEG:Ds,generateUUID:$s,clamp:te,euclideanModulo:lh,mapLinear:Ym,inverseLerp:Jm,lerp:Ir,damp:Zm,pingpong:jm,smoothstep:Km,smootherstep:Qm,randInt:tg,randFloat:eg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:og,ceilPowerOfTwo:ag,floorPowerOfTwo:hh,setQuaternionFromProperEuler:cg,normalize:rd,denormalize:sd},Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*g;m<0&&(u=-u,f=-f,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);x=Math.sin(x*y)/M,a=Math.sin(a*y)/M,l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+g*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new P,ju=new Ht,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],y=i[1],M=i[4],v=i[7],b=i[2],w=i[5],_=i[8];return r[0]=o*g+a*y+l*b,r[3]=o*m+a*M+l*w,r[6]=o*x+a*v+l*_,r[1]=c*g+h*y+d*b,r[4]=c*m+h*M+d*w,r[7]=c*x+h*v+d*_,r[2]=u*g+f*y+p*b,r[5]=u*m+f*M+p*w,r[8]=u*x+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(t,e)),this}rotate(t){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new Lt,Ku=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let s={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pr]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),s}var Qt=lg();function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,Fs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=Nr("canvas")),ps.width=t.width,ps.height=t.height;let i=ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hg=0,ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hl(i[o].image)):r.push(hl(i[o]))}else r=hl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fs.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var ug=0,ul=new P,en=class s extends qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=An,i=An,r=Ve,o=Fn,a=yn,l=on,c=s.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=$s(),this.name="",this.source=new ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Is:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Is:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Zl;en.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,b=(x+1)/2,w=(h+u)/4,_=(d+g)/4,S=(p+m)/4;return M>v&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=_/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=S/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=_/r,i=S/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ui(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,g,m)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-g*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,dg)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(n,fn),Si.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(n,fn)),Si.normalize(),xo.crossVectors(fn,Si),i[0]=Si.x,i[4]=xo.x,i[8]=fn.x,i[1]=Si.y,i[5]=xo.y,i[9]=fn.y,i[2]=Si.z,i[6]=xo.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],y=n[3],M=n[7],v=n[11],b=n[15],w=i[0],_=i[4],S=i[8],E=i[12],R=i[1],I=i[5],D=i[9],N=i[13],C=i[2],O=i[6],z=i[10],F=i[14],H=i[3],B=i[7],V=i[11],$=i[15];return r[0]=o*w+a*R+l*C+c*H,r[4]=o*_+a*I+l*O+c*B,r[8]=o*S+a*D+l*z+c*V,r[12]=o*E+a*N+l*F+c*$,r[1]=h*w+d*R+u*C+f*H,r[5]=h*_+d*I+u*O+f*B,r[9]=h*S+d*D+u*z+f*V,r[13]=h*E+d*N+u*F+f*$,r[2]=p*w+g*R+m*C+x*H,r[6]=p*_+g*I+m*O+x*B,r[10]=p*S+g*D+m*z+x*V,r[14]=p*E+g*N+m*F+x*$,r[3]=y*w+M*R+v*C+b*H,r[7]=y*_+M*I+v*O+b*B,r[11]=y*S+M*D+v*z+b*V,r[15]=y*E+M*N+v*F+b*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],g=t[7],m=t[11],x=t[15],y=l*f-c*u,M=a*f-c*d,v=a*u-l*d,b=o*f-c*h,w=o*u-l*h,_=o*d-a*h;return e*(g*y-m*M+x*v)-n*(p*y-m*b+x*w)+i*(p*M-g*b+x*_)-r*(p*v-g*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],g=t[13],m=t[14],x=t[15],y=e*a-n*o,M=e*l-i*o,v=e*c-r*o,b=n*l-i*a,w=n*c-r*a,_=i*c-r*l,S=h*g-d*p,E=h*m-u*p,R=h*x-f*p,I=d*m-u*g,D=d*x-f*g,N=u*x-f*m,C=y*N-M*D+v*I+b*R-w*E+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*N-l*D+c*I)*O,t[1]=(i*D-n*N-r*I)*O,t[2]=(g*_-m*w+x*b)*O,t[3]=(u*w-d*_-f*b)*O,t[4]=(l*R-o*N-c*E)*O,t[5]=(e*N-i*R+r*E)*O,t[6]=(m*v-p*_-x*M)*O,t[7]=(h*_-u*v+f*M)*O,t[8]=(o*D-a*R+c*S)*O,t[9]=(n*R-e*D-r*S)*O,t[10]=(p*w-g*v+x*y)*O,t[11]=(d*v-h*w-f*y)*O,t[12]=(a*E-o*I-l*S)*O,t[13]=(e*I-n*E+i*S)*O,t[14]=(g*M-p*b-m*y)*O,t[15]=(h*b-d*M+u*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,g=o*h,m=o*d,x=a*d,y=l*c,M=l*h,v=l*d,b=n.x,w=n.y,_=n.z;return i[0]=(1-(g+x))*b,i[1]=(f+v)*b,i[2]=(p-M)*b,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(u+x))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(p+M)*_,i[9]=(m-y)*_,i[10]=(1-(u+g))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ms.set(i[0],i[1],i[2]).length(),a=ms.set(i[4],i[5],i[6]).length(),l=ms.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Pn.copy(this);let c=1/o,h=1/a,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Tn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Tn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Tn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ls)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new P,Pn=new ee,fg=new P(0,0,0),dg=new P(1,1,1),Si=new P,xo=new P,fn=new P,tf=new ee,ef=new Ht,mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,nf=new P,gs=new Ht,ii=new ee,yo=new P,wr=new P,mg=new P,gg=new Ht,sf=new P(1,0,0),rf=new P(0,1,0),of=new P(0,0,1),af={type:"added"},xg={type:"removed"},xs={type:"childadded",child:null},fl={type:"childremoved",child:null},Ye=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new mn,n=new Ht,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Lt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(wr,yo,this.up):ii.lookAt(yo,wr,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(ii),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),xs.child=t,this.dispatchEvent(xs),xs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xg),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new P(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function dl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=lh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dl(o,r,t+1/3),this.g=dl(o,r,t),this.b=dl(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Qt.workingToColorSpace($e.copy(this),t),Math.round(te($e.r*255,0,255))*65536+Math.round(te($e.g*255,0,255))*256+Math.round(te($e.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Qe){Qt.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(_o);let n=Ir(wi.h,_o.h,e),i=Ir(wi.s,_o.s,e),r=Ir(wi.l,_o.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Ut;Ut.NAMES=od;var fi=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new P,si=new P,pl=new P,ri=new P,ys=new P,_s=new P,cf=new P,ml=new P,gl=new P,xl=new P,yl=new ye,_l=new ye,vl=new ye,wn=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ln.subVectors(t,e),i.cross(Ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ln.subVectors(i,e),si.subVectors(n,e),pl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(si),l=Ln.dot(pl),c=si.dot(si),h=si.dot(pl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return yl.setScalar(0),_l.setScalar(0),vl.setScalar(0),yl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(t,e,n,i){return Ln.subVectors(n,e),si.subVectors(t,e),Ln.cross(si).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ys.subVectors(i,n),_s.subVectors(r,n),ml.subVectors(t,n);let l=ys.dot(ml),c=_s.dot(ml);if(l<=0&&c<=0)return e.copy(n);gl.subVectors(t,i);let h=ys.dot(gl),d=_s.dot(gl);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ys,o);xl.subVectors(t,r);let f=ys.dot(xl),p=_s.dot(xl);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(_s,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return cf.subVectors(r,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(cf,a);let x=1/(m+g+u);return o=g*x,a=u*x,e.copy(n).addScaledVector(ys,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),Mo.subVectors(this.max,Ar),vs.subVectors(t.a,Ar),Ms.subVectors(t.b,Ar),bs.subVectors(t.c,Ar),Ai.subVectors(Ms,vs),Ti.subVectors(bs,Ms),Ji.subVectors(vs,bs);let e=[0,-Ai.z,Ai.y,0,-Ti.z,Ti.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ti.z,0,-Ti.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ti.y,Ti.x,0,-Ji.y,Ji.x,0];return!Ml(e,vs,Ms,bs,Mo)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,vs,Ms,bs,Mo))?!1:(bo.crossVectors(Ai,Ti),e=[bo.x,bo.y,bo.z],Ml(e,vs,Ms,bs,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,vo=new rn,vs=new P,Ms=new P,bs=new P,Ai=new P,Ti=new P,Ji=new P,Ar=new P,Mo=new P,bo=new P,Zi=new P;function Ml(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zi.fromArray(s,r);let a=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ae=new P,So=new Xt,_g=0,ue=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rd(t,this.array)}};var Fr=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var En=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},vg=new rn,Tr=new P,bl=new P,Ri=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(bl)),this.expandByPoint(Tr.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mg=0,Sn=new ee,Sl=new Ye,Ss=new P,dn=new rn,Er=new rn,Fe=new P,Rn=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qm(t)?Ur:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new En(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(dn.min,Er.min),dn.expandByPoint(Fe),Fe.addVectors(dn.max,Er.max),dn.expandByPoint(Fe)):(dn.expandByPoint(Er.min),dn.expandByPoint(Er.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(t,c),Fe.add(Ss)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new P,l[E]=new P;let h=new P,d=new P,u=new P,f=new Xt,p=new Xt,g=new Xt,m=new P,x=new P;function y(E,R,I){c[E]=c[R]=c[I]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(D),a[E].add(m),a[R].add(m),a[I].add(m),l[E].add(x),l[R].add(x),l[I].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,R=M.length;E<R;++E){let I=M[E],D=I.start,N=I.count;for(let C=D,O=D+N;C<O;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new P,b=new P,w=new P,_=new P;function S(E){w.fromBufferAttribute(i,E),_.copy(w);let R=a[E];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(_,R);let D=b.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,D)}for(let E=0,R=n.count;E<R;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new ue(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new P,bg=new P,Sg=new Lt,pn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sg.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,$n=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Gs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new P,Al=new P,wo=new P,Ao=new P,ts=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Al.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Ao.dot(this.direction),l=-Ao.dot(wo),c=Ao.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let g=1/h;d*=g,u*=g,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Al).addScaledVector(wo,u),f}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,g=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(h),_,S,E,R,I,D,N,C,O,z,F,H;if(v>=b&&v>=w?(E=l,D=d,O=p,H=x,l>=0?(_=c,S=h,R=u,I=f,N=g,C=m,z=y,F=M):(_=h,S=c,R=f,I=u,N=m,C=g,z=M,F=y)):b>=w?(E=c,D=u,O=g,H=y,c>=0?(_=h,S=l,R=f,I=d,N=m,C=p,z=M,F=x):(_=l,S=h,R=d,I=f,N=p,C=m,z=x,F=M)):(E=h,D=f,O=m,H=M,h>=0?(_=l,S=c,R=d,I=u,N=p,C=g,z=x,F=y):(_=c,S=l,R=u,I=d,N=g,C=p,z=y,F=x)),E===0)return null;let B=_/E,V=S/E,$=1/E,et=R-B*D,mt=I-V*D,Y=N-B*O,it=C-V*O,ot=z-B*H,Mt=F-V*H,gt=ot*it-Mt*Y,Nt=et*Mt-mt*ot,pe=Y*mt-it*et;if(i){if(gt<0||Nt<0||pe<0)return null}else if((gt<0||Nt<0||pe<0)&&(gt>0||Nt>0||pe>0))return null;let vt=gt+Nt+pe;if(vt===0)return null;let ne=$*(gt*D+Nt*O+pe*H);return(vt>0?ne<0:ne>0)?null:this.at(ne/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lf=new ee,ji=new ts,To=new Ri,hf=new P,Eo=new P,Ro=new P,Co=new P,Tl=new P,Io=new P,uf=new P,Po=new P,Ce=class extends Ye{constructor(t=new Rn,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Tl.fromBufferAttribute(d,t),o?Io.addScaledVector(Tl,h):Io.addScaledVector(Tl.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(To.containsPoint(ji.origin)===!1&&(ji.intersectSphere(To,hf)===null||ji.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),ji.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let w=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);i=Lo(this,x,t,n,c,h,d,w,_,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=Lo(this,o,t,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let w=v,_=v+1,S=v+2;i=Lo(this,x,t,n,c,h,d,w,_,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=m,M=m+1,v=m+2;i=Lo(this,o,t,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ag(s,t,e,n,i,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Fi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:s}}function Lo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Eo),s.getVertexPosition(l,Ro),s.getVertexPosition(c,Co);let h=Ag(s,t,e,n,Eo,Ro,Co,uf);if(h){let d=new P;wn.getBarycoord(uf,Eo,Ro,Co,d),i&&(h.uv=wn.getInterpolatedAttribute(i,a,l,c,d,new Xt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,a,l,c,d,new Xt)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};wn.getNormal(Eo,Ro,Co,u.normal),h.face=u,h.barycoord=d}return h}var Yo=class extends en{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Te,h=Te,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Ri,Tg=new Xt(.5,.5),No=new P,Ci=class{constructor(t=new pn,e=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],g=r[9],m=r[10],x=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(i[0].setComponents(c-o,f-h,x-p,b-y).normalize(),i[1].setComponents(c+o,f+h,x+p,b+y).normalize(),i[2].setComponents(c+a,f+d,x+g,b+M).normalize(),i[3].setComponents(c-a,f-d,x-g,b-M).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,f-u,x-m,b-v).normalize();else if(i[4].setComponents(c-l,f-u,x-m,b-v).normalize(),e===Tn)i[5].setComponents(c+l,f+u,x+m,b+v).normalize();else if(e===Ls)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Tg.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(No.x=i.normal.x>0?t.max.x:t.min.x,No.y=i.normal.y>0?t.max.y:t.min.y,No.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ff=new ee,Jo=class s{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ci),n[i].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ci),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ii=class extends en{constructor(t=[],e,n,i,r,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var Or=class extends en{constructor(t=[],e=rs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Dn=class extends en{constructor(t,e,n=Un,i,r,o,a=Te,l=Te,c,h=hi,d=1){if(h!==hi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Dn{constructor(t,e=Un,n=rs,i,r,o=Te,a=Te,l,c=hi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class s extends Rn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(d,2));function p(g,m,x,y,M,v,b,w,_,S,E){let R=v/_,I=b/S,D=v/2,N=b/2,C=w/2,O=_+1,z=S+1,F=0,H=0,B=new P;for(let V=0;V<z;V++){let $=V*I-N;for(let et=0;et<O;et++){let mt=et*R-D;B[g]=mt*y,B[m]=$*M,B[x]=C,c.push(B.x,B.y,B.z),B[g]=0,B[m]=0,B[x]=w>0?1:-1,h.push(B.x,B.y,B.z),d.push(et/_),d.push(1-V/S),F+=1}}for(let V=0;V<S;V++)for(let $=0;$<_;$++){let et=u+$+O*V,mt=u+$+O*(V+1),Y=u+($+1)+O*(V+1),it=u+($+1)+O*V;l.push(et,mt,it),l.push(mt,Y,it),H+=6}a.addGroup(f,H,E),f+=H,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class s extends Rn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let y=x*u-o;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),g.push(0,0,1),m.push(M/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let M=y+c*x,v=y+c*(x+1),b=y+1+c*(x+1),w=y+1+c*x;f.push(M,v,w),f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new En(p,3)),this.setAttribute("normal",new En(g,3)),this.setAttribute("uv",new En(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var zr=class extends $n{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(df(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(df(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=cs(s[e]);for(let i in n)t[i]=n[i]}return t}function df(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Eg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var ad={clone:cs,merge:Je},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yn=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var es=class extends $n{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var jo=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Do(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Il:r=t,a=2*e-n;break;case Pl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Il:o=t,l=2*n-e;break;case Pl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,x=-u*m+2*u*g-u*p,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*g+.5*p,v=f*m-f*g;for(let b=0;b!==a;++b)r[b]=x*o[h+b]+y*o[c+b]+M*o[l+b]+v*o[d+b];return r}},ta=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ea=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},na=class extends Li{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=f*u+p*2,y=d[x],M=d[x+1],v=t*u+p*2,b=h[v],w=h[v+1],_=Pg(n,e,y,b,i);r[p]=cd(_,g,M,w,m)}return r}};function cd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Ig(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Pg(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=cd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Ig(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Do(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qi:e=this.InterpolantFactoryMethodDiscrete;break;case Ps:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Do(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Do(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&$m(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[u+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Do(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function mf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ps;var Ni=class extends xn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Qi;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};ia.prototype.ValueTypeName="color";var sa=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};sa.prototype.ValueTypeName="number";var ra=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vr=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends xn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Qi;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};oa.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new aa,ca=class{constructor(t){this.manager=t!==void 0?t:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},El=new ee,gf=new P,xf=new P,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(El,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new P,Uo=new Ht,Xn=new P,Wr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Uo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fo,Uo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new P,yf=new Xt,_f=new Xt,tn=class extends Wr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,yf,_f),e.subVectors(_f,yf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pi=class extends Wr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends la{constructor(){super(new pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,Ts=1,zs=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(As,Ts,t,e);i.layers=this.layers,this.add(i);let r=new tn(As,Ts,t,e);r.layers=this.layers,this.add(r);let o=new tn(As,Ts,t,e);o.layers=this.layers,this.add(o);let a=new tn(As,Ts,t,e);a.layers=this.layers,this.add(a);let l=new tn(As,Ts,t,e);l.layers=this.layers,this.add(l);let c=new tn(As,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ha=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",Lg=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Ng="[^"+dh.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",ph),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Bg=new RegExp("^"+Dg+Fg+Ug+Og+"$"),kg=["material","materials","bones","map"],Nl=class{constructor(t,e,n){let i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Nl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);var vf=new ee,Xr=class{constructor(t,e,n=0,i=1/0){this.ray=new ts(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(t,e=!0,n=[]){return Dl(t,this,n,e),n.sort(Mf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Dl(t[i],this,n,e);return n.sort(Mf),n}};function Mf(s,t){return s.distance-t.distance}function Dl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],t,e,!0)}}var Fl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function mh(s,t,e,n){let i=zg(n);switch(e){case eh:return s*t;case ih:return s*t/i.components*i.byteLength;case xa:return s*t/i.components*i.byteLength;case Ui:return s*t*2/i.components*i.byteLength;case ya:return s*t*2/i.components*i.byteLength;case nh:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case _a:return s*t*4/i.components*i.byteLength;case qr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ma:case Sa:return Math.max(s,16)*Math.max(t,8)/4;case va:case ba:return Math.max(s,8)*Math.max(t,8)/2;case wa:case Aa:case Ea:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Zr:case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $a:case Ya:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jr:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(s){switch(s){case on:case jl:return{byteLength:1,components:1};case Xs:case Kl:case Bn:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case Un:case pa:case On:return{byteLength:4,components:1};case Ql:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vg(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,d[u]=g)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,N0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,k0=`uniform sampler2D dfgLUT;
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
}`,z0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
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
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,oy=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,cy=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,hy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,dy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,vy=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Gg,alphahash_pars_fragment:Hg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:$g,aomap_fragment:Yg,aomap_pars_fragment:Jg,batching_pars_vertex:Zg,batching_vertex:jg,begin_vertex:Kg,beginnormal_vertex:Qg,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:h0,common:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:y0,envmap_fragment:_0,envmap_common_pars_fragment:v0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:N0,envmap_vertex:S0,fog_vertex:w0,fog_pars_vertex:A0,fog_fragment:T0,fog_pars_fragment:E0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:F0,lights_phong_fragment:U0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:k0,lights_fragment_begin:z0,lights_fragment_maps:V0,lights_fragment_end:G0,lightprobes_pars_fragment:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:$0,map_fragment:Y0,map_pars_fragment:J0,map_particle_fragment:Z0,map_particle_pars_fragment:j0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:cx,normal_vertex:lx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:yx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Ax,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Ix,specularmap_fragment:Px,specularmap_pars_fragment:Lx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Dx,transmission_fragment:Fx,transmission_pars_fragment:Ux,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:zx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Hx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:$x,depth_frag:Yx,distance_vert:Jx,distance_frag:Zx,equirect_vert:jx,equirect_frag:Kx,linedashed_vert:Qx,linedashed_frag:ty,meshbasic_vert:ey,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:oy,meshnormal_vert:ay,meshnormal_frag:cy,meshphong_vert:ly,meshphong_frag:hy,meshphysical_vert:uy,meshphysical_frag:fy,meshtoon_vert:dy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:xy,shadow_frag:yy,sprite_vert:_y,sprite_frag:vy},yt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},jn={basic:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Je([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Je([yt.lights,yt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};jn.physical={uniforms:Je([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Za={r:0,b:0,g:0},My=new ee,Ld=new Lt;Ld.set(-1,0,0,0,1,0,0,0,1);function by(s,t,e,n,i,r){let o=new Ut(0),a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(y){let M=!1,v=f(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ce(new Bs(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:cs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(My.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ae,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ce(new Pi(2,2),new gn({name:"BackgroundMaterial",uniforms:cs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Za,fh(s)),e.buffers.color.setClear(Za.r,Za.g,Za.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:g,dispose:x}}function Sy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(I,D,N,C,O){let z=!1,F=d(I,C,N,D);r!==F&&(r=F,c(r.object)),z=f(I,C,N,O),z&&p(I,C,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(I,D,N,C),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,D,N,C){let O=C.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let F=I.isInstancedMesh===!0?I.id:0,H=z[F];H===void 0&&(H={},z[F]=H);let B=H[N.id];B===void 0&&(B={},H[N.id]=B);let V=B[O];return V===void 0&&(V=u(l()),B[O]=V),V}function u(I){let D=[],N=[],C=[];for(let O=0;O<e;O++)D[O]=0,N[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,D,N,C){let O=r.attributes,z=D.attributes,F=0,H=N.getAttributes();for(let B in H)if(H[B].location>=0){let $=O[B],et=z[B];if(et===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function p(I,D,N,C){let O={},z=D.attributes,F=0,H=N.getAttributes();for(let B in H)if(H[B].location>=0){let $=z[B];$===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),O[B]=et,F++}r.attributes=O,r.attributesNum=F,r.index=C}function g(){let I=r.newAttributes;for(let D=0,N=I.length;D<N;D++)I[D]=0}function m(I){x(I,0)}function x(I,D){let N=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;N[I]=1,C[I]===0&&(s.enableVertexAttribArray(I),C[I]=1),O[I]!==D&&(s.vertexAttribDivisor(I,D),O[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let N=0,C=D.length;N<C;N++)D[N]!==I[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function M(I,D,N,C,O,z,F){F===!0?s.vertexAttribIPointer(I,D,N,O,z):s.vertexAttribPointer(I,D,N,C,O,z)}function v(I,D,N,C){g();let O=C.attributes,z=N.getAttributes(),F=D.defaultAttributeValues;for(let H in z){let B=z[H];if(B.location>=0){let V=O[H];if(V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let $=V.normalized,et=V.itemSize,mt=t.get(V);if(mt===void 0)continue;let Y=mt.buffer,it=mt.type,ot=mt.bytesPerElement,Mt=it===s.INT||it===s.UNSIGNED_INT||V.gpuType===pa;if(V.isInterleavedBufferAttribute){let gt=V.data,Nt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,pe=V.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let vt=0;vt<B.locationSize;vt++)x(B.location+vt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let vt=0;vt<B.locationSize;vt++)m(B.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let vt=0;vt<B.locationSize;vt++)M(B.location+vt,et/B.locationSize,it,$,Nt*ot,(pe+et/B.locationSize*vt)*ot,Mt)}else{if(V.isInstancedBufferAttribute){for(let gt=0;gt<B.locationSize;gt++)x(B.location+gt,V.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let gt=0;gt<B.locationSize;gt++)m(B.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let gt=0;gt<B.locationSize;gt++)M(B.location+gt,et/B.locationSize,it,$,et*ot,et/B.locationSize*gt*ot,Mt)}}else if(F!==void 0){let $=F[H];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(B.location,$);break;case 3:s.vertexAttrib3fv(B.location,$);break;case 4:s.vertexAttrib4fv(B.location,$);break;default:s.vertexAttrib1fv(B.location,$)}}}}y()}function b(){E();for(let I in n){let D=n[I];for(let N in D){let C=D[N];for(let O in C){let z=C[O];for(let F in z)h(z[F].object),delete z[F];delete C[O]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let N in D){let C=D[N];for(let O in C){let z=C[O];for(let F in z)h(z[F].object),delete z[F];delete C[O]}}delete n[I.id]}function _(I){for(let D in n){let N=n[D];for(let C in N){let O=N[C];if(O[I.id]===void 0)continue;let z=O[I.id];for(let F in z)h(z[F].object),delete z[F];delete O[I.id]}}}function S(I){for(let D in n){let N=n[D],C=I.isInstancedMesh===!0?I.id:0,O=N[C];if(O!==void 0){for(let z in O){let F=O[z];for(let H in F)h(F[H].object),delete F[H];delete O[z]}delete N[C],Object.keys(N).length===0&&delete n[D]}}}function E(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function wy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ay(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==yn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==on&&_!==On&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function Ty(s){let t=this,e=null,n=0,i=!1,r=!1,o=new pn,a=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=x.clippingState||null;l.value=v,v=h(p,u,M,f);for(let b=0;b!==M;++b)v[b]=e[b];x.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let M=0,v=f;M!==g;++M,v+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var no=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Or(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bs(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:is});r.uniforms.tEquirect.value=e;let o=new Ce(i,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ve),new zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},hd=256,Ey=3,Ry=20,Nd=256,Dd=16,Cy=3,Iy=new P,Py=new Ut,Ka=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Ce(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Iy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Py));let m=new zs(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hd,hh(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Hs?this._setSize(t.image.length===0?hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ud(t,!1,!1),n=Math.log2(t)-Ey;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ud(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Ny());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Cy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Nd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function ud(s,t,e){return new no(s,{minFilter:Fn,generateMipmaps:t,type:Bn,colorSpace:Pr,depthBuffer:e})}function io(s,t,e){return new gn({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:sn,blending:is,depthTest:!1,depthWrite:!1})}function Ly(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nd}u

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
	`)}function Ny(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function Dy(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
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
	`)}function fd(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dd(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ua||f===fa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new no(p.height);return g.fromEquirectangularTexture(s,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===ua||f===fa,g=f===rs||f===Hs;if(p||g){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ka(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Ka(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===ua?u.mapping=rs:f===fa&&(u.mapping=Hs),u}function l(u){let f=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Uy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Rr("WebGLRenderer: "+n+" extension not supported."),i}}}function Oy(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,M=m.count>=65535?Ur:Fr,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(g!==null){let _=g.array;x=g.version;for(let S=0,E=0;S<y;S+=3){let R=_[S+0],I=_[S+1],D=_[S+2];b[E++]=R,b[E++]=I,b[E++]=I,b[E++]=D,b[E++]=D,b[E++]=R}}else{x=m.version;for(let _=0,S=0;_<y;_+=3){let E=_+0,R=_+1,I=_+2;b[S++]=E,b[S++]=R,b[S++]=R,b[S++]=I,b[S++]=I,b[S++]=E}}v.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function By(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ky(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zy(s,t,e){let n=new WeakMap,i=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*d),_=new Dr(w,v,b,d);_.type=On,_.needsUpdate=!0;let S=M*4;for(let R=0;R<d;R++){let I=m[R],D=x[R],N=y[R],C=v*b*4*R;for(let O=0;O<I.count;O++){let z=O*S;f===!0&&(i.fromBufferAttribute(I,O),w[C+z+0]=i.x,w[C+z+1]=i.y,w[C+z+2]=i.z,w[C+z+3]=0),p===!0&&(i.fromBufferAttribute(D,O),w[C+z+4]=i.x,w[C+z+5]=i.y,w[C+z+6]=i.z,w[C+z+7]=0),g===!0&&(i.fromBufferAttribute(N,O),w[C+z+8]=i.x,w[C+z+9]=i.y,w[C+z+10]=i.z,w[C+z+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new Xt(v,b)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Vy(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Gy={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function Hy(s,t,e,n,i,r){let o=new nn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rn;h.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new En([0,2,0,0,2,0],2));let d=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(h,d),f=new pi(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,M=[],v=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let w=o.width,_=o.height;M.length>0&&a===null&&(a=new nn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(w,_,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&M.some(E=>E.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Dn(w,_),r===!0&&(c.format=mi,c.type=as)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Jn&&M.length===0)return!1;if(y=w,w!==null){let _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return v===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Jn,!0},this.hasRenderPass=function(){return v},this.end=function(b,w){b.toneMapping=x,m=!0;let _=o,S=a;for(let E=0;E<M.length;E++){let R=M[E];R.enabled!==!1&&(R.render(b,S,_,w),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,d.defines={},Qt.getTransfer(p)===ae&&(d.defines.SRGB_TRANSFER="");let E=Gy[g];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Fd=new en,Ud=new Dn(1,1),Od=new Br(1),Bd=new Dr,kd=new $o,zd=new Or,pd=[],md=[],gd=new Float32Array(16),xd=new Float32Array(9),yd=new Float32Array(4);function Js(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pd[i];if(r===void 0&&(r=new Float32Array(i),pd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function tc(s,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function $y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Yy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;yd.set(n),s.uniformMatrix2fv(this.addr,!1,yd),Pe(e,n)}}function Jy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;xd.set(n),s.uniformMatrix3fv(this.addr,!1,xd),Pe(e,n)}}function Zy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;gd.set(n),s.uniformMatrix4fv(this.addr,!1,gd),Pe(e,n)}}function jy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ky(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function t_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function e_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function ec(s){return s.version===0&&(s.compareFunction=oh,s.needsUpdate=!0),s}function r_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ec(Ud):r=Fd,e.setTexture2D(t||r,i)}function o_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||kd,i)}function a_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ec(Od):r=zd,e.setTextureCube(t||r,i)}function c_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bd,i)}function l_(s){switch(s){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return $y;case 35674:return Yy;case 35675:return Jy;case 35676:return Zy;case 5124:case 35670:return jy;case 35667:case 35671:return Ky;case 35668:case 35672:return Qy;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(s,t){s.uniform1fv(this.addr,t)}function u_(s,t){let e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function f_(s,t){let e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function d_(s,t){let e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function p_(s,t){let e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function m_(s,t){let e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function g_(s,t){let e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function x_(s,t){s.uniform1iv(this.addr,t)}function y_(s,t){s.uniform2iv(this.addr,t)}function __(s,t){s.uniform3iv(this.addr,t)}function v_(s,t){s.uniform4iv(this.addr,t)}function M_(s,t){s.uniform1uiv(this.addr,t)}function b_(s,t){s.uniform2uiv(this.addr,t)}function S_(s,t){s.uniform3uiv(this.addr,t)}function w_(s,t){s.uniform4uiv(this.addr,t)}function A_(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ec(Ud):o=Fd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function T_(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||kd,r[o])}function E_(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ec(Od):o=zd;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function R_(s,t,e){let n=this.cache,i=t.length,r=tc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bd,r[o])}function C_(s){switch(s){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return R_}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l_(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function _d(s,t){s.seq.push(t),s.map[t.id]=t}function I_(s,t,e){let n=s.name,i=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_d(e,c===void 0?new yh(a,s,t):new _h(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new vh(a),_d(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);I_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var P_=37297,L_=0;function N_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Md=new Lt;function D_(s){Qt._getMatrix(Md,Qt.workingColorSpace,s);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N_(s.getShaderSource(t),a)}else return r}function F_(s,t){let e=D_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U_={[Hl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[ql]:"ACESFilmic",[Yl]:"AgX",[Jl]:"Neutral",[$l]:"Custom"};function O_(s,t){let e=U_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new P;function B_(){Qt.getLuminanceCoefficients(ja);let s=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function z_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function eo(s){return s!==""}function Sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(s){return s.replace(G_,H_)}function H_(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(s){return s.replace(W_,X_)}function X_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var q_={[ns]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function $_(s){return q_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y_={[Hs]:"ENVMAP_MODE_REFRACTION"};function J_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function j_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Z_[s.combine]||"ENVMAP_BLENDING_NONE"}function K_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(e),d=j_(e),u=k_(e),f=z_(r),p=i.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),m.length>0&&(m+=`
`)):(g=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),m=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?O_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=Mh(o),o=Sd(o,e),o=wd(o,e),a=Mh(a),a=Sd(a,e),a=wd(a,e),o=Ad(o),a=Ad(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,M=x+m+a,v=vd(i,i.VERTEX_SHADER,y),b=vd(i,i.FRAGMENT_SHADER,M);i.attachShader(p,v),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(v)||"",N=i.getShaderInfoLog(b)||"",C=I.trim(),O=D.trim(),z=N.trim(),F=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,b);else{let B=bd(i,v,"vertex"),V=bd(i,b,"fragment");Ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+B+`
`+V)}else C!==""?Ft("WebGLProgram: Program Info Log:",C):(O===""||z==="")&&(H=!1);H&&(R.diagnostics={runnable:F,programLog:C,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(v),i.deleteShader(b),_=new Ys(i,p),S=V_(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,P_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var Q_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function tv(s){return s===Ui||s===Zr||s===jr}function ev(s,t,e,n,i,r){let o=new Us,a=new bh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,E,R,I,D){let N=R.fog,C=I.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||O,z),H=u[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let V=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=V!==void 0?V.length:0,et=0;C.morphAttributes.position!==void 0&&(et=1),C.morphAttributes.normal!==void 0&&(et=2),C.morphAttributes.color!==void 0&&(et=3);let mt,Y,it,ot;if(H){let xt=jn[H];mt=xt.vertexShader,Y=xt.fragmentShader}else{mt=_.vertexShader,Y=_.fragmentShader;let xt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,xt,he),it=xt.id,ot=he.id}let Mt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,pe=I.isBatchedMesh===!0,vt=!!_.map,ne=!!_.matcap,It=!!F,bt=It&&F.isPMREMTexture===!0,le=!!_.aoMap,ge=!!_.lightMap,$t=!!_.bumpMap&&_.wireframe===!1,Vt=!!_.normalMap,Bt=!!_.displacementMap,Me=!!_.emissiveMap,je=!!_.metalnessMap,He=!!_.roughnessMap,Be=_.anisotropy>0,G=_.clearcoat>0,ke=_.diffuseRoughness>0,Gt=_.dispersion>0,fe=_.retroreflectivity>0,ft=_.iridescence>0,Re=_.sheen>0,Dt=_.transmission>0,kt=Be&&!!_.anisotropyMap,L=G&&!!_.clearcoatMap,A=G&&!!_.clearcoatNormalMap,X=G&&!!_.clearcoatRoughnessMap,nt=ke&&!!_.diffuseRoughnessMap,tt=ft&&!!_.iridescenceMap,at=ft&&!!_.iridescenceThicknessMap,dt=Re&&!!_.sheenColorMap,j=Re&&!!_.sheenRoughnessMap,K=!!_.specularMap,lt=!!_.specularColorMap,U=!!_.specularIntensityMap,Q=Dt&&!!_.transmissionMap,Z=Dt&&!!_.thicknessMap,ht=!!_.gradientMap,rt=!!_.alphaMap,ct=_.alphaTest>0,Rt=!!_.alphaHash,Yt=!!_.extensions,st=Jn;_.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(st=s.toneMapping);let Pt=bt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Wt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:mt,fragmentShader:Y,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:pe,batchingColor:pe&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:vt,matcap:ne,envMap:It,envMapMode:It&&F.mapping,envMapPMREM:bt,envMapMaxLod:bt?Pt.length-1:null,envMapSize:bt?Pt[0].width:null,aoMap:le,lightMap:ge,bumpMap:$t,normalMap:Vt,displacementMap:Bt,emissiveMap:Me,normalMapObjectSpace:Vt&&_.normalMapType===qf,normalMapTangentSpace:Vt&&_.normalMapType===Kr,packedNormalMap:Vt&&_.normalMapType===Kr&&tv(_.normalMap.format),metalnessMap:je,roughnessMap:He,anisotropy:Be,anisotropyMap:kt,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:ke,diffuseRoughnessMap:nt,dispersion:Gt,retroreflection:fe,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:at,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:K,specularColorMap:lt,specularIntensityMap:U,transmission:Dt,transmissionMap:Q,thicknessMap:Z,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Gs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ct,alphaHash:Rt,combine:_.combine,mapUv:vt&&f(_.map.channel),aoMapUv:le&&f(_.aoMap.channel),lightMapUv:ge&&f(_.lightMap.channel),bumpMapUv:$t&&f(_.bumpMap.channel),normalMapUv:Vt&&f(_.normalMap.channel),displacementMapUv:Bt&&f(_.displacementMap.channel),emissiveMapUv:Me&&f(_.emissiveMap.channel),metalnessMapUv:je&&f(_.metalnessMap.channel),roughnessMapUv:He&&f(_.roughnessMap.channel),anisotropyMapUv:kt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:lt&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:rt&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Vt||Be),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(vt||rt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:et,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:vt&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===be,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(S,_),x(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=u[_.type],E;if(S){let R=jn[S];E=ad.clone(R.uniforms)}else E=_.uniforms;return E}function M(_,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new K_(s,S,_,i),c.push(E),h.set(S,E)),E}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function nv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ed(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,g,m,x){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=x),t++,y}function l(u,f,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let M=a(u,f,p,g,m,x);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,f,p,g,m,x){let y=a(u,f,p,g,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||iv),n.length>1&&n.sort(f||Ed),i.length>1&&i.sort(f||Ed)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function sv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Rd,s.set(n,[o])):i>=r.length?(o=new Rd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function ov(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var av=0;function cv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lv(s){let t=new rv,e=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new ee,o=new ee;function a(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,g=0,m=0,x=0,y=0,M=0,v=0,b=0,w=0,_=0,S=0,E=0,R=0;c.sort(cv);for(let D=0,N=c.length;D<N;D++){let C=c[D],O=C.color,z=C.intensity,F=C.distance,H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ui?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],z);R++}else if(C.isSunLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,$=e.get(C);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=H;let et=V.getViewportCount();for(let mt=0;mt<et;mt++)n.sunShadowMatrix[g+mt]=V.getMatrix(mt),n.sunShadowCascade[g+mt]=V._cascadeData[mt];g+=et,p++}n.sun[f]=B,f++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,$=e.get(C);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(O).multiplyScalar(z),B.distance=F,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[y]=B;let V=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,V.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[y]=V.matrix,C.castShadow){let $=e.get(C);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=H,_++}y++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(O).multiplyScalar(z),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=B,M++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let V=C.shadow,$=e.get(C);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=B,x++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(z),B.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[v]=B,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==y||I.rectAreaLength!==M||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=x,I.spotLength=y,I.rectAreaLength=M,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=R,n.version=av++)}function l(c,h){let d=0,u=0,f=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(x),u++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Cd(s){let t=new lv(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Cd(s),t.set(i,[a])):r>=o.length?(a=new Cd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,dv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],pv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Id=new ee,to=new P,xh=new P;function mv(s,t,e){let n=new Ci,i=new Xt,r=new Xt,o=new ye,a=new jo,l=new Ko,c={},h=e.maxTextureSize,d={[Fi]:sn,[sn]:Fi,[be]:be},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rn;p.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ce(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let x=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===wf&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let E=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(is),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==this.type;N&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=w.length;C<O;C++){let z=w[C],F=z.shadow;if(F===void 0){Ft("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let H=F.getFrameExtents();i.multiply(H),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,F.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=B,F.map===null||N===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vs){if(z.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new nn(i.x,i.y,{format:Ui,type:Bn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Dn(i.x,i.y,On),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=hi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te}else z.isPointLight?(F.map=new no(i.x),F.map.depthTexture=new Br(i.x,Un)):(F.map=new nn(i.x,i.y),F.map.depthTexture=new Dn(i.x,i.y,Un)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=hi,this.type===ns?(F.map.depthTexture.compareFunction=B?rh:sh,F.map.depthTexture.minFilter=Ve,F.map.depthTexture.magFilter=Ve):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,S);let $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let et=0;et<V;et++){let mt=F.getCamera(et);if(z.isPointLight){let Y=F.camera,it=F.matrix,ot=z.distance||Y.far;ot!==Y.far&&(Y.far=ot,Y.updateProjectionMatrix()),to.setFromMatrixPosition(z.matrixWorld),Y.position.copy(to),xh.copy(Y.position),xh.add(dv[et]),Y.up.copy(pv[et]),Y.lookAt(xh),Y.updateMatrixWorld(),it.makeTranslation(-to.x,-to.y,-to.z),Id.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Id,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,et),s.clear();else{et===0&&(s.setRenderTarget(F.map),s.clear());let Y=F.getViewport(et);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}n=F.getFrustum(et),v(_,S,mt,z,$,this.type)}F.isPointLightShadow!==!0&&this.type===Vs&&y(F,S),F.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(E,R,I)};function y(w,_){let S=t.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new nn(i.x,i.y,{format:Ui,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,S,f,g,null)}function M(w,_,S,E){let R=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,N=_.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let O=C[N];O===void 0&&(O=R.clone(),C[N]=O,_.addEventListener("dispose",b)),R=O}if(R.visible=_.visible,R.wireframe=_.wireframe,E===Vs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=S}return R}function v(w,_,S,E,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Vs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),O=w.material;if(Array.isArray(O)){let z=C.groups;for(let F=0,H=z.length;F<H;F++){let B=z[F],V=O[B.materialIndex];if(V&&V.visible){let $=M(w,V,E,I);w.onBeforeShadow(s,w,_,S,C,$,B),s.renderBufferDirect(S,null,C,$,w,B),w.onAfterShadow(s,w,_,S,C,$,B)}}}else if(O.visible){let z=M(w,O,E,I);w.onBeforeShadow(s,w,_,S,C,z,null),s.renderBufferDirect(S,null,C,z,w,null),w.onAfterShadow(s,w,_,S,C,z,null)}}let N=w.children;for(let C=0,O=N.length;C<O;C++)v(N[C],_,S,E,R,I)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let E=c[S],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function gv(s,t){function e(){let U=!1,Q=new ye,Z=null,ht=new ye(0,0,0,0);return{setMask:function(rt){Z!==rt&&!U&&(s.colorMask(rt,rt,rt,rt),Z=rt)},setLocked:function(rt){U=rt},setClear:function(rt,ct,Rt,Yt,st){st===!0&&(rt*=Yt,ct*=Yt,Rt*=Yt),Q.set(rt,ct,Rt,Yt),ht.equals(Q)===!1&&(s.clearColor(rt,ct,Rt,Yt),ht.copy(Q))},reset:function(){U=!1,Z=null,ht.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,Z=null,ht=null,rt=null;return{setReversed:function(ct){if(Q!==ct){let Rt=t.get("EXT_clip_control");ct?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),Q=ct;let Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return Q},setTest:function(ct){ct?gt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ct){Z!==ct&&!U&&(s.depthMask(ct),Z=ct)},setFunc:function(ct){if(Q&&(ct=id[ct]),ht!==ct){switch(ct){case ko:s.depthFunc(s.NEVER);break;case zo:s.depthFunc(s.ALWAYS);break;case Vo:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Go:s.depthFunc(s.EQUAL);break;case Ho:s.depthFunc(s.GEQUAL);break;case Wo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=ct}},setLocked:function(ct){U=ct},setClear:function(ct){rt!==ct&&(rt=ct,Q&&(ct=1-ct),s.clearDepth(ct))},reset:function(){U=!1,Z=null,ht=null,rt=null,Q=!1}}}function i(){let U=!1,Q=null,Z=null,ht=null,rt=null,ct=null,Rt=null,Yt=null,st=null;return{setTest:function(Pt){U||(Pt?gt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Pt){Q!==Pt&&!U&&(s.stencilMask(Pt),Q=Pt)},setFunc:function(Pt,Wt,xt){(Z!==Pt||ht!==Wt||rt!==xt)&&(s.stencilFunc(Pt,Wt,xt),Z=Pt,ht=Wt,rt=xt)},setOp:function(Pt,Wt,xt){(ct!==Pt||Rt!==Wt||Yt!==xt)&&(s.stencilOp(Pt,Wt,xt),ct=Pt,Rt=Wt,Yt=xt)},setLocked:function(Pt){U=Pt},setClear:function(Pt){st!==Pt&&(s.clearStencil(Pt),st=Pt)},reset:function(){U=!1,Q=null,Z=null,ht=null,rt=null,ct=null,Rt=null,Yt=null,st=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,M=null,v=null,b=null,w=null,_=null,S=new Ut(0,0,0),E=0,R=!1,I=null,D=null,N=null,C=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=H>=2);let V=null,$={},et=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),Y=new ye().fromArray(et),it=new ye().fromArray(mt);function ot(U,Q,Z,ht){let rt=new Uint8Array(4),ct=s.createTexture();s.bindTexture(U,ct),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<Z;Rt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(Q+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ct}let Mt={};Mt[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(s.DEPTH_TEST),o.setFunc(Rs),$t(!1),Vt(Ul),gt(s.CULL_FACE),le(is);function gt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Nt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function pe(U,Q){return u[U]!==Q?(s.bindFramebuffer(U,Q),u[U]=Q,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Q),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function vt(U,Q){let Z=p,ht=!1;if(U){Z=f.get(Q),Z===void 0&&(Z=[],f.set(Q,Z));let rt=U.textures;if(Z.length!==rt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Rt=rt.length;ct<Rt;ct++)Z[ct]=s.COLOR_ATTACHMENT0+ct;Z.length=rt.length,ht=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,ht=!0);ht&&s.drawBuffers(Z)}function ne(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let It={[ss]:s.FUNC_ADD,[Tf]:s.FUNC_SUBTRACT,[Ef]:s.FUNC_REVERSE_SUBTRACT};It[Rf]=s.MIN,It[Cf]=s.MAX;let bt={[If]:s.ZERO,[Pf]:s.ONE,[Lf]:s.SRC_COLOR,[zl]:s.SRC_ALPHA,[Bf]:s.SRC_ALPHA_SATURATE,[Uf]:s.DST_COLOR,[Df]:s.DST_ALPHA,[Nf]:s.ONE_MINUS_SRC_COLOR,[Vl]:s.ONE_MINUS_SRC_ALPHA,[Of]:s.ONE_MINUS_DST_COLOR,[Ff]:s.ONE_MINUS_DST_ALPHA,[kf]:s.CONSTANT_COLOR,[zf]:s.ONE_MINUS_CONSTANT_COLOR,[Vf]:s.CONSTANT_ALPHA,[Gf]:s.ONE_MINUS_CONSTANT_ALPHA};function le(U,Q,Z,ht,rt,ct,Rt,Yt,st,Pt){if(U===is){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(gt(s.BLEND),m=!0),U!==Af){if(U!==x||Pt!==R){if((y!==ss||b!==ss)&&(s.blendEquation(s.FUNC_ADD),y=ss,b=ss),Pt)switch(U){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ol:s.blendFunc(s.ONE,s.ONE);break;case Bl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ol:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bl:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",U);break}M=null,v=null,w=null,_=null,S.set(0,0,0),E=0,x=U,R=Pt}return}rt=rt||Q,ct=ct||Z,Rt=Rt||ht,(Q!==y||rt!==b)&&(s.blendEquationSeparate(It[Q],It[rt]),y=Q,b=rt),(Z!==M||ht!==v||ct!==w||Rt!==_)&&(s.blendFuncSeparate(bt[Z],bt[ht],bt[ct],bt[Rt]),M=Z,v=ht,w=ct,_=Rt),(Yt.equals(S)===!1||st!==E)&&(s.blendColor(Yt.r,Yt.g,Yt.b,st),S.copy(Yt),E=st),x=U,R=!1}function ge(U,Q){U.side===be?Nt(s.CULL_FACE):gt(s.CULL_FACE);let Z=U.side===sn;Q&&(Z=!Z),$t(Z),U.blending===Gs&&U.transparent===!1?le(is):le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ht=U.stencilWrite;a.setTest(ht),ht&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Vt(U){U!==bf?(gt(s.CULL_FACE),U!==D&&(U===Ul?s.cullFace(s.BACK):U===Sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),D=U}function Bt(U){U!==N&&(F&&s.lineWidth(U),N=U)}function Me(U,Q,Z){U?(gt(s.POLYGON_OFFSET_FILL),(C!==Q||O!==Z)&&(C=Q,O=Z,o.getReversed()&&(Q=-Q,Z=-Z),s.polygonOffset(Q,Z))):Nt(s.POLYGON_OFFSET_FILL)}function je(U){U?gt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function He(U){U===void 0&&(U=s.TEXTURE0+z-1),V!==U&&(s.activeTexture(U),V=U)}function Be(U,Q,Z){Z===void 0&&(V===null?Z=s.TEXTURE0+z-1:Z=V);let ht=$[Z];ht===void 0&&(ht={type:void 0,texture:void 0},$[Z]=ht),(ht.type!==U||ht.texture!==Q)&&(V!==Z&&(s.activeTexture(Z),V=Z),s.bindTexture(U,Q||Mt[U]),ht.type=U,ht.texture=Q)}function G(){let U=$[V];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ke(){try{s.compressedTexImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function Gt(){try{s.compressedTexImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function fe(){try{s.texSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function ft(){try{s.texSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function kt(){try{s.texStorage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function L(){try{s.texStorage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function A(){try{s.texImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function X(){try{s.texImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function nt(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function tt(U,Q){d[U]!==Q&&(s.pixelStorei(U,Q),d[U]=Q)}function at(U){Y.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function dt(U){it.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function j(U,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let ht=Z.get(U);ht===void 0&&(ht=s.getUniformBlockIndex(Q,U.name),s.uniformBlockBinding(Q,ht,ht),Z.set(U,ht))}function K(U,Q,Z){let rt=c.get(Q).get(U);l[rt]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,Z),l[rt]=Z)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,$={},u={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,M=null,v=null,b=null,w=null,_=null,S=new Ut(0,0,0),E=0,R=!1,I=null,D=null,N=null,C=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Nt,bindFramebuffer:pe,drawBuffers:vt,useProgram:ne,setBlending:le,setMaterial:ge,setFlipSided:$t,setCullFace:Vt,setLineWidth:Bt,setPolygonOffset:Me,setScissorTest:je,activeTexture:He,bindTexture:Be,unbindTexture:G,compressedTexImage2D:ke,compressedTexImage3D:Gt,texImage2D:A,texImage3D:X,pixelStorei:tt,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:kt,texStorage3D:L,texSubImage2D:fe,texSubImage3D:ft,compressedTexSubImage2D:Re,compressedTexSubImage3D:Dt,scissor:at,viewport:dt,reset:lt}}function xv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,g=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):Nr("canvas")}function y(L,A,X){let nt=1,tt=kt(L);if((tt.width>X||tt.height>X)&&(nt=X/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(nt*tt.width),dt=Math.floor(nt*tt.height);u===void 0&&(u=x(at,dt));let j=A?x(at,dt):u;return j.width=at,j.height=dt,j.getContext("2d").drawImage(L,0,0,at,dt),Ft("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+at+"x"+dt+")."),j}else return"data"in L&&Ft("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function M(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,A,X,nt,tt,at=!1){if(L!==null){if(s[L]!==void 0)return s[L];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===s.RED&&(X===s.FLOAT&&(j=s.R32F),X===s.HALF_FLOAT&&(j=s.R16F),X===s.UNSIGNED_BYTE&&(j=s.R8),X===s.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),X===s.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.R8UI),X===s.UNSIGNED_SHORT&&(j=s.R16UI),X===s.UNSIGNED_INT&&(j=s.R32UI),X===s.BYTE&&(j=s.R8I),X===s.SHORT&&(j=s.R16I),X===s.INT&&(j=s.R32I)),A===s.RG&&(X===s.FLOAT&&(j=s.RG32F),X===s.HALF_FLOAT&&(j=s.RG16F),X===s.UNSIGNED_BYTE&&(j=s.RG8),X===s.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),X===s.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RG8UI),X===s.UNSIGNED_SHORT&&(j=s.RG16UI),X===s.UNSIGNED_INT&&(j=s.RG32UI),X===s.BYTE&&(j=s.RG8I),X===s.SHORT&&(j=s.RG16I),X===s.INT&&(j=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGB8UI),X===s.UNSIGNED_SHORT&&(j=s.RGB16UI),X===s.UNSIGNED_INT&&(j=s.RGB32UI),X===s.BYTE&&(j=s.RGB8I),X===s.SHORT&&(j=s.RGB16I),X===s.INT&&(j=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),X===s.UNSIGNED_INT&&(j=s.RGBA32UI),X===s.BYTE&&(j=s.RGBA8I),X===s.SHORT&&(j=s.RGBA16I),X===s.INT&&(j=s.RGBA32I)),A===s.RGB&&(X===s.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),X===s.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),A===s.RGBA){let K=at?Lr:Qt.getTransfer(tt);X===s.FLOAT&&(j=s.RGBA32F),X===s.HALF_FLOAT&&(j=s.RGBA16F),X===s.UNSIGNED_BYTE&&(j=K===ae?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),X===s.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(L,A){let X;return L?A===null||A===Un||A===as?X=s.DEPTH24_STENCIL8:A===On?X=s.DEPTH32F_STENCIL8:A===Xs&&(X=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Un||A===as?X=s.DEPTH_COMPONENT24:A===On?X=s.DEPTH_COMPONENT32F:A===Xs&&(X=s.DEPTH_COMPONENT16),X}function S(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Te&&L.minFilter!==Ve?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function E(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),g.register(L,A,A)}function R(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function I(L){N(L.target)}function D(L){C(L.target)}function N(L){L.removeEventListener("dispose",I),R(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function C(L){L.removeEventListener("dispose",D),R(L),H(L)}function O(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?C(A):N(A))}p.clear(),d.clear()}function z(L){let A=n.get(L);if(A.__webglInit===void 0)return;let X=L.source,nt=f.get(X);if(nt){let tt=nt[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(L),Object.keys(nt).length===0&&f.delete(X)}n.remove(L)}function F(L){let A=n.get(L);s.deleteTexture(A.__webglTexture);let X=L.source,nt=f.get(X);delete nt[A.__cacheKey],o.memory.textures--}function H(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&N(X),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let at=0;at<A.__webglFramebuffer[tt].length;at++)s.deleteFramebuffer(A.__webglFramebuffer[tt][at]);else s.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)s.deleteFramebuffer(A.__webglFramebuffer[tt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let nt=L.textures;for(let tt=0,at=nt.length;tt<at;tt++){let dt=n.get(nt[tt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(L)}let B=0;function V(){B=0}function $(){return B}function et(L){B=L}function mt(){let L=B;return L>=i.maxTextures&&Ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,L}function Y(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function it(L,A){let X=n.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let nt=L.image;if(nt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(X,L,A);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function ot(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ge(X,L,A);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function Mt(L,A){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){ge(X,L,A);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function gt(L,A){let X=n.get(L);if(L.version>0&&X.__version!==L.version){$t(X,L,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}let Nt={[Cs]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[Is]:s.MIRRORED_REPEAT},pe={[Te]:s.NEAREST,[da]:s.NEAREST_MIPMAP_NEAREST,[os]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[Ws]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},vt={[Yf]:s.NEVER,[oh]:s.ALWAYS,[Jf]:s.LESS,[sh]:s.LEQUAL,[Zf]:s.EQUAL,[rh]:s.GEQUAL,[jf]:s.GREATER,[Kf]:s.NOTEQUAL};function ne(L,A){if(A.type===On&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ve||A.magFilter===Ws||A.magFilter===os||A.magFilter===Fn||A.minFilter===Ve||A.minFilter===Ws||A.minFilter===os||A.minFilter===Fn)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Nt[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Nt[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Nt[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,pe[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,pe[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Te||A.minFilter!==os&&A.minFilter!==Fn||A.type===On&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function It(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I),E(A));let nt=A.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let at=Y(A);if(at!==L.__cacheKey){tt[at]===void 0&&(tt[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),tt[at].usedTimes++;let dt=tt[L.__cacheKey];dt!==void 0&&(tt[L.__cacheKey].usedTimes--,dt.usedTimes===0&&F(A)),L.__cacheKey=at,L.__webglTexture=tt[at].texture}return X}function bt(L,A,X){return Math.floor(Math.floor(L/X)/A)}function le(L,A,X,nt){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,X,nt,A.data);else{at.sort((U,Q)=>U.start-Q.start);let dt=0;for(let U=1;U<at.length;U++){let Q=at[dt],Z=at[U],ht=Q.start+Q.count,rt=bt(Z.start,A.width,4),ct=bt(Q.start,A.width,4);Z.start<=ht+1&&rt===ct&&bt(Z.start+Z.count-1,A.width,4)===rt?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++dt,at[dt]=Z)}at.length=dt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let U=0,Q=at.length;U<Q;U++){let Z=at[U],ht=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),ct=ht%A.width,Rt=Math.floor(ht/A.width),Yt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(s.TEXTURE_2D,0,ct,Rt,Yt,st,X,nt,A.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function ge(L,A,X){let nt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=s.TEXTURE_3D);let tt=It(L,A),at=A.source;e.bindTexture(nt,L.__webglTexture,s.TEXTURE0+X);let dt=n.get(at);if(at.version!==dt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let st=Qt.getPrimaries(Qt.workingColorSpace),Pt=A.colorSpace===kn?null:Qt.getPrimaries(A.colorSpace),Wt=A.colorSpace===kn||st===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let K=y(A.image,!1,i.maxTextureSize);K=Dt(A,K);let lt=r.convert(A.format,A.colorSpace),U=r.convert(A.type),Q=w(A.internalFormat,lt,U,A.normalized,A.colorSpace,A.isVideoTexture);ne(nt,A);let Z,ht=A.mipmaps,rt=A.isVideoTexture!==!0,ct=dt.__version===void 0||tt===!0,Rt=at.dataReady,Yt=S(A,K);if(A.isDepthTexture)Q=_(A.format===mi,A.type),ct&&(rt?e.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,lt,U,null));else if(A.isDataTexture)if(ht.length>0){rt&&ct&&e.texStorage2D(s.TEXTURE_2D,Yt,Q,ht[0].width,ht[0].height);for(let st=0,Pt=ht.length;st<Pt;st++)Z=ht[st],rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,lt,U,Z.data):e.texImage2D(s.TEXTURE_2D,st,Q,Z.width,Z.height,0,lt,U,Z.data);A.generateMipmaps=!1}else rt?(ct&&e.texStorage2D(s.TEXTURE_2D,Yt,Q,K.width,K.height),Rt&&le(A,K,lt,U)):e.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,lt,U,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){rt&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Q,ht[0].width,ht[0].height,K.depth);for(let st=0,Pt=ht.length;st<Pt;st++)if(Z=ht[st],A.format!==yn)if(lt!==null)if(rt){if(Rt)if(A.layerUpdates.size>0){let Wt=mh(Z.width,Z.height,A.format,A.type);for(let xt of A.layerUpdates){let he=Z.data.subarray(xt*Wt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Wt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,xt,Z.width,Z.height,1,lt,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,lt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Q,Z.width,Z.height,K.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,lt,U,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Q,Z.width,Z.height,K.depth,0,lt,U,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{rt&&ct&&e.texStorage2D(s.TEXTURE_2D,Yt,Q,ht[0].width,ht[0].height);for(let st=0,Pt=ht.length;st<Pt;st++)Z=ht[st],A.format!==yn?lt!==null?rt?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Q,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Z.width,Z.height,lt,U,Z.data):e.texImage2D(s.TEXTURE_2D,st,Q,Z.width,Z.height,0,lt,U,Z.data)}else if(A.isDataArrayTexture)if(rt){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Q,K.width,K.height,K.depth),Rt)if(A.layerUpdates.size>0){let st=mh(K.width,K.height,A.format,A.type);for(let Pt of A.layerUpdates){let Wt=K.data.subarray(Pt*st/K.data.BYTES_PER_ELEMENT,(Pt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,K.width,K.height,1,lt,U,Wt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,U,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,lt,U,K.data);else if(A.isData3DTexture)rt?(ct&&e.texStorage3D(s.TEXTURE_3D,Yt,Q,K.width,K.height,K.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,U,K.data)):e.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,lt,U,K.data);else if(A.isFramebufferTexture){if(ct)if(rt)e.texStorage2D(s.TEXTURE_2D,Yt,Q,K.width,K.height);else{let st=K.width,Pt=K.height;for(let Wt=0;Wt<Yt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,Q,st,Pt,0,lt,U,null),st>>=1,Pt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),d.add(A),st.onpaint=Pt=>{let Wt=Pt.changedElements;for(let xt of d)Wt.includes(xt.image)&&(xt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let Wt=s.RGBA,xt=s.RGBA,he=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Wt,xt,he,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&ct){let st=kt(ht[0]);e.texStorage2D(s.TEXTURE_2D,Yt,Q,st.width,st.height)}for(let st=0,Pt=ht.length;st<Pt;st++)Z=ht[st],rt?Rt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,U,Z):e.texImage2D(s.TEXTURE_2D,st,Q,lt,U,Z);A.generateMipmaps=!1}else if(rt){if(ct){let st=kt(K);e.texStorage2D(s.TEXTURE_2D,Yt,Q,st.width,st.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,U,K)}else e.texImage2D(s.TEXTURE_2D,0,Q,lt,U,K);M(A)&&A.mipmapsAutoUpdate===!0&&v(nt),dt.__version=at.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $t(L,A,X){if(A.image.length!==6)return;let nt=It(L,A),tt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+X);let at=n.get(tt);if(tt.version!==at.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);let dt=Qt.getPrimaries(Qt.workingColorSpace),j=A.colorSpace===kn?null:Qt.getPrimaries(A.colorSpace),K=A.colorSpace===kn||dt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,Q=[];for(let xt=0;xt<6;xt++)!lt&&!U?Q[xt]=y(A.image[xt],!0,i.maxCubemapSize):Q[xt]=U?A.image[xt].image:A.image[xt],Q[xt]=Dt(A,Q[xt]);let Z=Q[0],ht=r.convert(A.format,A.colorSpace),rt=r.convert(A.type),ct=w(A.internalFormat,ht,rt,A.normalized,A.colorSpace),Rt=A.isVideoTexture!==!0,Yt=at.__version===void 0||nt===!0,st=tt.dataReady,Pt=S(A,Z);ne(s.TEXTURE_CUBE_MAP,A);let Wt;if(A.isDepthTexture){if(ct=_(A.format===mi,A.type),Yt)if(Rt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Z.width,Z.height,0,ht,rt,null)}else if(lt){Rt&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,Z.width,Z.height);for(let xt=0;xt<6;xt++){Wt=Q[xt].mipmaps;for(let he=0;he<Wt.length;he++){let Ne=Wt[he];A.format!==yn?ht!==null?Rt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,Ne.width,Ne.height,ht,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,ct,Ne.width,Ne.height,0,Ne.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,0,0,Ne.width,Ne.height,ht,rt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he,ct,Ne.width,Ne.height,0,ht,rt,Ne.data)}}}else{if(Wt=A.mipmaps,Rt&&Yt){Wt.length>0&&Pt++;let xt=kt(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(U){Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Q[xt].width,Q[xt].height,ht,rt,Q[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Q[xt].width,Q[xt].height,0,ht,rt,Q[xt].data);for(let he=0;he<Wt.length;he++){let Mi=Wt[he].image[xt].image;Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,Mi.width,Mi.height,ht,rt,Mi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,ct,Mi.width,Mi.height,0,ht,rt,Mi.data)}}else{Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ht,rt,Q[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,ht,rt,Q[xt]);for(let he=0;he<Wt.length;he++){let Ne=Wt[he];Rt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,0,0,ht,rt,Ne.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,he+1,ct,ht,rt,Ne.image[xt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),at.__version=tt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Vt(L,A,X,nt,tt,at){let dt=r.convert(X.format,X.colorSpace),j=r.convert(X.type),K=w(X.internalFormat,dt,j,X.normalized,X.colorSpace),lt=n.get(A),U=n.get(X);if(U.__renderTarget=A,!lt.__hasExternalTextures){let Q=Math.max(1,A.width>>at),Z=Math.max(1,A.height>>at);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,at,K,Q,Z,A.depth,0,dt,j,null):e.texImage2D(tt,at,K,Q,Z,0,dt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),ft(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,tt,U.__webglTexture,0,fe(A)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,tt,U.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(L,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){let nt=A.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,at=_(A.stencilBuffer,tt),dt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(A),at,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(A),at,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,at,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,L)}else{let nt=A.textures;for(let tt=0;tt<nt.length;tt++){let at=nt[tt],dt=r.convert(at.format,at.colorSpace),j=r.convert(at.type),K=w(at.internalFormat,dt,j,at.normalized,at.colorSpace);ft(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(A),K,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(A),K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(L,A,X){let nt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(A.depthTexture);tt.__renderTarget=A;let at=nt?A.depthTexture.image[0]:A.depthTexture.image;(!tt.__webglTexture||at.width!==A.width||at.height!==A.height)&&(at.width=A.width,at.height=A.height,A.depthTexture.needsUpdate=!0),nt?gt(A.depthTexture,0):it(A.depthTexture,0);let dt=tt.__webglTexture,j=fe(A),K=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,lt=A.depthTexture.format===mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===hi)ft(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,dt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,dt,0);else if(A.depthTexture.format===mi)ft(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,dt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(L){let A=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=nt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let nt=0;nt<6;nt++)Me(A.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Me(A.__webglFramebuffer[0],L,0):Me(A.__webglFramebuffer,L,0);else if(X){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=s.createRenderbuffer(),Bt(A.__webglDepthbuffer[nt],L,!1);else{let tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,at)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Bt(A.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function He(L,A,X){let nt=n.get(L);A!==void 0&&Vt(nt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&je(L)}function Be(L){let A=L.texture,X=n.get(L),nt=n.get(A);L.addEventListener("dispose",D),E(L);let tt=L.textures,at=L.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=A.version,o.memory.textures++),at){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let K=0;K<A.mipmaps.length;K++)X.__webglFramebuffer[j][K]=s.createFramebuffer()}else X.__webglFramebuffer[j]=s.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)X.__webglFramebuffer[j]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(dt)for(let j=0,K=tt.length;j<K;j++){let lt=n.get(tt[j]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&ft(L)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let K=tt[j];X.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let lt=r.convert(K.format,K.colorSpace),U=r.convert(K.type),Q=w(K.internalFormat,lt,U,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),Z=fe(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Q,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,X.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Bt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(s.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Vt(X.__webglFramebuffer[j][K],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Vt(X.__webglFramebuffer[j],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(A)?v(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,K=tt.length;j<K;j++){let lt=tt[j],U=n.get(lt),Q=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,U.__webglTexture),ne(Q,lt),Vt(X.__webglFramebuffer,L,lt,s.COLOR_ATTACHMENT0+j,Q,0),M(lt)&&v(Q)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),ne(j,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Vt(X.__webglFramebuffer[K],L,A,s.COLOR_ATTACHMENT0,j,K);else Vt(X.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,j,0);M(A)?v(j):A.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&je(L)}function G(L){let A=L.textures;for(let X=0,nt=A.length;X<nt;X++){let tt=A[X];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let at=b(L),dt=n.get(tt).__webglTexture;e.bindTexture(at,dt),v(at),e.unbindTexture()}}}let ke=[];function Gt(L){if(L.samples>0){if(ft(L)===!1){let A=L.textures,X=L.width,nt=L.height,tt=s.COLOR_BUFFER_BIT,at=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(L),j=A.length>1;if(j)for(let lt=0;lt<A.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let lt=0;lt<A.length;lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);let U=n.get(A[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,X,nt,0,0,X,nt,tt,s.NEAREST),l===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ke.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let lt=0;lt<A.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,dt.__webglColorRenderbuffer[lt]);let U=n.get(A[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function fe(L){return Math.min(i.maxSamples,L.samples)}function ft(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Re(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Dt(L,A){let X=L.colorSpace,nt=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Pr&&X!==kn&&(Qt.getTransfer(X)===ae?(nt!==yn||tt!==on)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",X)),A}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=et,this.setTexture2D=it,this.setTexture2DArray=ot,this.setTexture3D=Mt,this.setTextureCube=gt,this.rebindTextures=He,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=ft,this.dispose=O}function yv(s,t){function e(n,i=kn){let r,o=Qt.getTransfer(i);if(n===on)return s.UNSIGNED_BYTE;if(n===ma)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return s.BYTE;if(n===Kl)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===pa)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===On)return s.FLOAT;if(n===Bn)return s.HALF_FLOAT;if(n===eh)return s.ALPHA;if(n===nh)return s.RGB;if(n===yn)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===mi)return s.DEPTH_STENCIL;if(n===ih)return s.RED;if(n===xa)return s.RED_INTEGER;if(n===Ui)return s.RG;if(n===ya)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===qr||n===$r||n===Yr||n===Jr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===Ma||n===ba||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Aa||n===Ta||n===Ea||n===Ra||n===Zr||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Aa)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Pa||n===La||n===Na||n===Da||n===Fa||n===Ua||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ga||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ya||n===jr||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:_v,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends qn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new wh,x={},y=e.getContextAttributes(),M=null,v=null,b=[],w=[],_=new Xt,S=null,E=null,R=new tn;R.viewport=new ye;let I=new tn;I.viewport=new ye;let D=[R,I],N=new ha,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=b[Y];return it===void 0&&(it=new Os,b[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=b[Y];return it===void 0&&(it=new Os,b[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=b[Y];return it===void 0&&(it=new Os,b[Y]=it),it.getHandSpace()};function z(Y){let it=w.indexOf(Y.inputSource);if(it===-1)return;let ot=b[it];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,c||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<b.length;Y++){let it=w[Y];it!==null&&(w[Y]=null,b[Y].disconnect(it))}C=null,O=null,m.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(M),f=null,u=null,d=null,i=null,v=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Mt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?mi:hi,Mt=y.stencil?as:Un);let Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new nn(u.textureWidth,u.textureHeight,{format:yn,type:on,depthTexture:new Dn(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new nn(f.framebufferWidth,f.framebufferHeight,{format:yn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let it=0;it<Y.removed.length;it++){let ot=Y.removed[it],Mt=w.indexOf(ot);Mt>=0&&(w[Mt]=null,b[Mt].disconnect(ot))}for(let it=0;it<Y.added.length;it++){let ot=Y.added[it],Mt=w.indexOf(ot);if(Mt===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=w.length){w.push(ot),Mt=Nt;break}else if(w[Nt]===null){w[Nt]=ot,Mt=Nt;break}if(Mt===-1)break}let gt=b[Mt];gt&&gt.connect(ot)}}function B(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let it=Y.near,ot=Y.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),N.near=I.near=R.near=it,N.far=I.far=R.far=ot,(C!==N.near||O!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,O=N.far),N.layers.mask=Y.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Mt=Y.parent,gt=N.cameras;B(N,Mt);for(let Nt=0;Nt<gt.length;Nt++)B(gt[Nt],Mt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,N,Mt)};function V(Y,it,ot){ot===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return x[Y]};let $=null;function et(Y,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Mt=!1;ot.length!==N.cameras.length&&(N.cameras.length=0,Mt=!0);for(let vt=0;vt<ot.length;vt++){let ne=ot[vt],It=null;if(f!==null)It=f.getViewport(ne);else{let le=d.getViewSubImage(u,ne);It=le.viewport,vt===0&&(t.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(v))}let bt=D[vt];bt===void 0&&(bt=new tn,bt.layers.enable(vt),bt.viewport=new ye,D[vt]=bt),bt.matrix.fromArray(ne.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(ne.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(It.x,It.y,It.width,It.height),vt===0&&(N.matrix.copy(bt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Mt===!0&&N.cameras.push(bt)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let vt=d.getDepthInformation(ot[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,i.renderState)}if(gt&&gt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let vt=0;vt<ot.length;vt++){let ne=ot[vt].camera;if(ne){let It=x[ne];It||(It=new kr,x[ne]=It);let bt=d.getCameraImage(ne);It.sourceTexture=bt}}}}for(let ot=0;ot<b.length;ot++){let Mt=w[ot],gt=b[ot];Mt!==null&&gt!==void 0&&gt.update(Mt,it,c||o)}$&&$(Y,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let mt=new Pd;mt.setAnimationLoop(et),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},Mv=new ee,Vd=new Lt;Vd.set(-1,0,0,0,1,0,0,0,1);function bv(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,fh(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,M,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,M):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,M){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=M*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sv(s,t,e,n){let i={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,M){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let E=0,R=S.length;E<R;E++)h(S[E],w,E,b);else h(S,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,v,b){if(u(y,M,v,b)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let E=0;E<_.length;E++){let R=_[E],I=g(R,!0);d(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function u(y,M,v,b){let w=y.value,_=M+"_"+v;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let S=b[_],E=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(E=!0);return E}return f(w,b,_)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,b=16;for(let _=0,S=M.length;_<S;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=E.length;R<I;R++){let D=E[R],N=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(M[_])||Array.isArray(D.value),O=v;for(let F=0,H=N.length;F<H;F++){let B=N[F],V=g(B,C),$=v%b,et=$%V.boundary,mt=$+et;v+=et,mt!==0&&b-mt<V.storage&&(v+=b-mt),F===0&&(O=v),v+=V.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((v-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function g(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:x}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function Av(){return Zn===null&&(Zn=new Yo(wv,16,16,Ui,Bn),Zn.name="DFG_LUT",Zn.minFilter=Ve,Zn.magFilter=Ve,Zn.wrapS=An,Zn.wrapT=An,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Qa=class{constructor(t={}){let{canvas:e=td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=on}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([_a,ya,xa]),x=new Set([on,Un,Xs,as,ma,ga]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,w=null,_=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,N=null,C=null,O=null;this._outputColorSpace=Qe;let z=0,F=0,H=null,B=-1,V=null,$=new ye,et=new ye,mt=null,Y=new Ut(0),it=0,ot=e.width,Mt=e.height,gt=1,Nt=null,pe=null,vt=new ye(0,0,ot,Mt),ne=new ye(0,0,ot,Mt),It=!1,bt=new Ci,le=new Jo,ge=!1,$t=!1,Vt=new ee,Bt=new P,Me=new ye,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Be(){return H===null?gt:1}let G=n;function ke(T,k){return e.getContext(T,k)}let Gt,fe,ft,Re,Dt,kt,L,A,X,nt,tt,at,dt,j,K,lt,U,Q,Z,ht,rt,ct,Rt;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let k="webgl2";if(G=ke(k,T),G===null)throw ke(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+T.message),T}function Yt(){Gt=new Uy(G),Gt.init(),rt=new yv(G,Gt),fe=new Ay(G,Gt,t,rt),ft=new gv(G,Gt),fe.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),N=G.createFramebuffer(),C=G.createFramebuffer(),O=G.createFramebuffer(),Re=new ky(G),Dt=new nv,kt=new xv(G,Gt,ft,Dt,fe,rt,Re),L=new Fy(R),A=new Vg(G),ct=new Sy(G,A),X=new Oy(G,A,Re,ct),nt=new Vy(G,X,A,ct,Re),Q=new zy(G,fe,kt),K=new Ty(Dt),tt=new ev(R,L,Gt,fe,ct,K),at=new bv(R,Dt),dt=new sv,j=new hv(Gt),U=new by(R,L,ft,nt,p,l),lt=new mv(R,nt,fe),Rt=new Sv(G,Re,fe,ft),Z=new wy(G,Gt,Re),ht=new By(G,Gt,Re),Re.programs=tt.programs,R.capabilities=fe,R.extensions=Gt,R.properties=Dt,R.renderLists=dt,R.shadowMap=lt,R.state=ft,R.info=Re}g!==on&&(E=new Hy(g,e.width,e.height,a,i,r));let st=new Ah(R,G);this.xr=st,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(ot,Mt,!1))},this.getSize=function(T){return T.set(ot,Mt)},this.setSize=function(T,k,J=!0){if(st.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,Mt=k,e.width=Math.floor(T*gt),e.height=Math.floor(k*gt),J===!0&&(e.style.width=T+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ot*gt,Mt*gt).floor()},this.setDrawingBufferSize=function(T,k,J){ot=T,Mt=k,gt=J,e.width=Math.floor(T*J),e.height=Math.floor(k*J),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(g===on){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,k,J,W){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,k,J,W),ft.viewport($.copy(vt).multiplyScalar(Be()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,k,J,W){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,k,J,W),ft.scissor(et.copy(ne).multiplyScalar(Be()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){ft.setScissorTest(It=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,J=!0){let W=0;if(T){let q=!1;if(H!==null){let pt=H.texture.format;q=m.has(pt)}if(q){let pt=H.texture.type,St=x.has(pt),ut=U.getClearColor(),_t=U.getClearAlpha(),Et=ut.r,zt=ut.g,jt=ut.b;St?(y[0]=Et,y[1]=zt,y[2]=jt,y[3]=_t,G.clearBufferuiv(G.COLOR,0,y)):(M[0]=Et,M[1]=zt,M[2]=jt,M[3]=_t,G.clearBufferiv(G.COLOR,0,M))}else W|=G.COLOR_BUFFER_BIT}k&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),U.dispose(),dt.dispose(),j.dispose(),kt.dispose(),Dt.dispose(),L.dispose(),nt.dispose(),X.dispose(),ct.dispose(),Rt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",ku),st.removeEventListener("sessionend",zu),qi.stop()};function Pt(T){T.preventDefault(),ch("WebGLRenderer: Context Lost."),I=!0}function Wt(){ch("WebGLRenderer: Context Restored."),I=!1;let T=Re.autoReset,k=lt.enabled,J=lt.autoUpdate,W=lt.needsUpdate,q=lt.type;Yt(),Re.autoReset=T,lt.enabled=k,lt.autoUpdate=J,lt.needsUpdate=W,lt.type=q}function xt(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let k=T.target;k.removeEventListener("dispose",he),Ne(k)}function Ne(T){Mi(T),Dt.remove(T)}function Mi(T){let k=Dt.get(T).programs;k!==void 0&&(k.forEach(function(J){tt.releaseProgram(J)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,J,W,q,pt){k===null&&(k=je);let St=q.isMesh&&q.matrixWorld.determinantAffine()<0,ut=Om(T,k,J,W,q);ft.setMaterial(W,St);let _t=J.index,Et=1;if(W.wireframe===!0){if(_t=X.getWireframeAttribute(J),_t===void 0)return;Et=2}let zt=J.drawRange,jt=J.attributes.position,wt=zt.start*Et,Kt=(zt.start+zt.count)*Et;pt!==null&&(wt=Math.max(wt,pt.start*Et),Kt=Math.min(Kt,(pt.start+pt.count)*Et)),_t!==null?(wt=Math.max(wt,0),Kt=Math.min(Kt,_t.count)):jt!=null&&(wt=Math.max(wt,0),Kt=Math.min(Kt,jt.count));let we=Kt-wt;if(we<0||we===1/0)return;ct.setup(q,W,ut,J,_t);let me,de=Z;if(_t!==null&&(me=A.get(_t),de=ht,de.setIndex(me)),q.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*Be()),de.setMode(G.LINES)):de.setMode(G.TRIANGLES);else if(q.isLine){let We=W.linewidth;We===void 0&&(We=1),ft.setLineWidth(We*Be()),q.isLineSegments?de.setMode(G.LINES):q.isLineLoop?de.setMode(G.LINE_LOOP):de.setMode(G.LINE_STRIP)}else q.isPoints?de.setMode(G.POINTS):q.isSprite&&de.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let We=q._multiDrawStarts,At=q._multiDrawCounts,Ke=q._multiDrawCount,re=_t?A.get(_t).bytesPerElement:1,$i=Dt.get(W).currentProgram.getUniforms();for(let Xe=0;Xe<Ke;Xe++)$i.setValue(G,"_gl_DrawID",Xe),de.render(We[Xe]/re,At[Xe])}else if(q.isInstancedMesh)de.renderInstances(wt,we,q.count);else if(J.isInstancedBufferGeometry){let We=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,At=Math.min(J.instanceCount,We);de.renderInstances(wt,we,At)}else de.render(wt,we)};function Bu(T,k,J,W){D!==null&&T.isNodeMaterial&&D.setObject(W,T),ge===!0&&K.setState(T,J,!1),T.transparent===!0&&T.side===be&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Sr(T,k,W),T.side=Fi,T.needsUpdate=!0,Sr(T,k,W),T.side=be):Sr(T,k,W)}this.compile=function(T,k,J=null){J===null&&(J=T),D!==null&&D.renderStart(T,k,J),w=j.get(J),w.init(k),S.push(w),J.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==J&&T.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),$t=this.localClippingEnabled,ge=K.init(this.clippingPlanes,$t),ge===!0&&K.setGlobalState(this.clippingPlanes,k),D!==null&&lt.render(w.state.shadowsArray,J,k);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pt=q.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let ut=pt[St];Bu(ut,J,k,q),W.add(ut)}else Bu(pt,J,k,q),W.add(pt)}),w=S.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(T,k,J=null){let W=this.compile(T,k,J);return new Promise(q=>{function pt(){if(W.forEach(function(St){let _t=Dt.get(St).currentProgram;(_t===void 0||_t.isReady())&&W.delete(St)}),W.size===0){q(T);return}setTimeout(pt,10)}Gt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let rl=null;function Fm(T){rl&&rl(T)}function ku(){qi.stop()}function zu(){qi.start()}let qi=new Pd;qi.setAnimationLoop(Fm),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){rl=T,st.setAnimationLoop(T),T===null?qi.stop():qi.start()},st.addEventListener("sessionstart",ku),st.addEventListener("sessionend",zu),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,k);let J=st.enabled===!0&&st.isPresenting===!0,W=E!==null&&(H===null||J)&&E.begin(R,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,k,H),w=j.get(T,S.length),w.init(k),w.state.textureUnits=kt.getTextureUnits(),S.push(w),Vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?le.setFromArrayCamera(k):bt.setFromProjectionMatrix(Vt,Tn,k.reversedDepth),$t=this.localClippingEnabled,ge=K.init(this.clippingPlanes,$t),b=dt.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&ol(St,k,-1/0,R.sortObjects)}ol(T,k,0,R.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(Nt,pe),He=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,He&&U.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ge===!0&&K.beginShadows();let q=w.state.shadowsArray;if(lt.render(q,T,k),ge===!0&&K.endShadows(),(W&&E.hasRenderPass())===!1){let St=b.opaque,ut=b.transmissive;if(w.setupLights(),k.isArrayCamera){let _t=k.cameras;if(ut.length>0)for(let Et=0,zt=_t.length;Et<zt;Et++){let jt=_t[Et];Gu(St,ut,T,jt)}He&&U.render(T);for(let Et=0,zt=_t.length;Et<zt;Et++){let jt=_t[Et];Vu(b,T,jt,jt.viewport)}}else ut.length>0&&Gu(St,ut,T,k),He&&U.render(T),Vu(b,T,k)}H!==null&&F===0&&(kt.updateMultisampleRenderTarget(H),kt.updateRenderTargetMipmap(H)),W&&E.end(R),T.isScene===!0&&T.onAfterRender(R,T,k),ct.resetDefaultState(),B=-1,V=null,S.pop(),S.length>0?(w=S[S.length-1],kt.setTextureUnits(w.state.textureUnits),ge===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function ol(T,k,J,W){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let St=k.isArrayCamera?le:bt;if(!T.frustumCulled||T.intersectsFrustum(St)){W&&Me.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Vt);let ut=nt.update(T),_t=T.material;_t.visible&&b.push(T,ut,_t,J,Me.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let St=k.isArrayCamera?le:bt;if(!T.frustumCulled||T.intersectsFrustum(St)){let ut=nt.update(T),_t=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Me.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Me.copy(ut.boundingSphere.center)),Me.applyMatrix4(T.matrixWorld).applyMatrix4(Vt)),Array.isArray(_t)){let Et=ut.groups;for(let zt=0,jt=Et.length;zt<jt;zt++){let wt=Et[zt],Kt=_t[wt.materialIndex];Kt&&Kt.visible&&b.push(T,ut,Kt,J,Me.z,wt,k)}}else _t.visible&&b.push(T,ut,_t,J,Me.z,null,k)}}}let pt=T.children;for(let St=0,ut=pt.length;St<ut;St++)ol(pt[St],k,J,W)}function Vu(T,k,J,W){let{opaque:q,transmissive:pt,transparent:St}=T;w.setupLightsView(J),ge===!0&&K.setGlobalState(R.clippingPlanes,J),W&&ft.viewport($.copy(W)),q.length>0&&mo(q,k,J),pt.length>0&&mo(pt,k,J),St.length>0&&mo(St,k,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Gu(T,k,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let wt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:wt?Bn:on,minFilter:Fn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let pt=w.state.transmissionRenderTarget[W.id],St=W.viewport||$;pt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),_t=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(Y),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),He&&U.render(J);let zt=R.toneMapping;R.toneMapping=Jn;let jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ge===!0&&K.setGlobalState(R.clippingPlanes,W),mo(T,J,W),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Kt=0,we=k.length;Kt<we;Kt++){let me=k[Kt],{object:de,geometry:We,material:At,group:Ke}=me;if(At.side===be&&de.layers.test(W.layers)){let re=At.side;At.side=sn,At.needsUpdate=!0,Hu(de,J,W,We,At,Ke),At.side=re,At.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}R.setRenderTarget(ut,_t,Et),R.setClearColor(Y,it),jt!==void 0&&(W.viewport=jt),R.toneMapping=zt}function mo(T,k,J){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,pt=T.length;q<pt;q++){let St=T[q],{object:ut,geometry:_t,group:Et}=St,zt=St.material;zt.allowOverride===!0&&W!==null&&(zt=W),ut.layers.test(J.layers)&&Hu(ut,k,J,_t,zt,Et)}}function Hu(T,k,J,W,q,pt){D!==null&&q.isNodeMaterial&&D.setObject(T,q),T.onBeforeRender(R,k,J,W,q,pt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(R,k,J,W,T,pt),q.transparent===!0&&q.side===be&&q.forceSinglePass===!1?(q.side=sn,q.needsUpdate=!0,R.renderBufferDirect(J,k,W,q,T,pt),q.side=Fi,q.needsUpdate=!0,R.renderBufferDirect(J,k,W,q,T,pt),q.side=be):R.renderBufferDirect(J,k,W,q,T,pt),T.onAfterRender(R,k,J,W,q,pt)}function Wu(T){let k=0;for(let J of T)J.texture!==null&&k++;return k}function Sr(T,k,J){k.isScene!==!0&&(k=je);let W=Dt.get(T),q=w.state.lights,pt=w.state.shadowsArray,St=q.state.version,ut=tt.getParameters(T,q.state,pt,k,J,w.state.lightProbeGridArray),_t=tt.getProgramCacheKey(ut),Et=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=L.get(T.envMap||W.environment,zt),W.envMapRotation=W.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Et===void 0&&(T.addEventListener("dispose",he),Et=new Map,W.programs=Et,W.programVariants=new Map);let jt=Et.get(_t);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===St)return qu(T,ut),jt}else ut.uniforms=tt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,J,ut),T.onBeforeCompile(ut,R),jt=tt.acquireProgram(ut,_t),Et.set(_t,jt),W.uniforms=ut.uniforms;let wt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=K.uniform),qu(T,ut),W.needsLights=km(T),W.lightsStateVersion=St,W.needsLights&&(wt.ambientLightColor.value=q.state.ambient,wt.lightProbe.value=q.state.probe,wt.sunLights.value=q.state.sun,wt.sunLightShadows.value=q.state.sunShadow,wt.directionalLights.value=q.state.directional,wt.directionalLightShadows.value=q.state.directionalShadow,wt.spotLights.value=q.state.spot,wt.spotLightShadows.value=q.state.spotShadow,wt.rectAreaLights.value=q.state.rectArea,wt.ltc_1.value=q.state.rectAreaLTC1,wt.ltc_2.value=q.state.rectAreaLTC2,wt.pointLights.value=q.state.point,wt.pointLightShadows.value=q.state.pointShadow,wt.hemisphereLights.value=q.state.hemi,wt.sunShadowMatrix.value=q.state.sunShadowMatrix,wt.sunShadowCascade.value=q.state.sunShadowCascade,wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,wt.spotLightMatrix.value=q.state.spotLightMatrix,wt.spotLightMap.value=q.state.spotLightMap,wt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Wu(w.state.lightProbeGridArray),W.currentProgram=jt,W.uniformsList=null,jt}function Um(T,k,J,W,q){let pt=Dt.get(T),St=pt.currentProgram.id+","+W+","+q,ut=pt.programVariants.get(St);return ut===void 0?(ut=Sr(T,k,J),pt.programVariants.set(St,ut)):(pt.currentProgram=ut,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=q),ut}function Xu(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function qu(T,k){let J=Dt.get(T);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Om(T,k,J,W,q){k.isScene!==!0&&(k=je),kt.resetTextureUnits();let pt=k.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,ut=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Qt.workingColorSpace,_t=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Et=L.get(W.envMap||St,_t),zt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!J.morphAttributes.position,Kt=!!J.morphAttributes.normal,we=!!J.morphAttributes.color,me=Jn;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(me=R.toneMapping);let de=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,We=de!==void 0?de.length:0,At=Dt.get(W),Ke=w.state.lights;if(ge===!0&&($t===!0||T!==V)){let ve=T===V&&W.id===B;K.setState(W,T,ve)}let re=!1,$i=!1;W.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ke.state.version||q.isBatchedMesh&&At.batching===!1||!q.isBatchedMesh&&At.batching===!0||q.isBatchedMesh&&At.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&At.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&At.instancing===!1||!q.isInstancedMesh&&At.instancing===!0||q.isSkinnedMesh&&At.skinning===!1||!q.isSkinnedMesh&&At.skinning===!0||q.isInstancedMesh&&At.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&At.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&At.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&At.instancingMorph===!1&&q.morphTexture!==null||At.envMap!==Et||W.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==zt||At.vertexTangents!==jt||At.morphTargets!==wt||At.morphNormals!==Kt||At.morphColors!==we||At.morphTargetsCount!==We||At.numLightProbeGrids!==Wu(w.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==ut||At.toneMapping!==me)&&($i=!0):(re=!0,At.__version=W.version);let Xe=At.currentProgram;(re===!0||$i===!0)&&(Xe=$i===!0?Um(W,k,q,ut,me):Sr(W,k,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Xe,At));let go=!1,bi=!1,Yi=!1,ie=Xe.getUniforms(),ze=At.uniforms;if(ft.useProgram(Xe.program)&&(go=!0,bi=!0,Yi=!0),W.id!==B&&(B=W.id,bi=!0),go||V!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ie.setValue(G,"projectionMatrix",T.projectionMatrix),ie.setValue(G,"viewMatrix",T.matrixWorldInverse);let De=ie.map.cameraPosition;De!==void 0&&De.setValue(G,Bt.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&ie.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ie.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,bi=!0,Yi=!0)}if(At.needsLights&&(Ke.state.sunShadowMap.length>0&&ie.setValue(G,"sunShadowMap",Ke.state.sunShadowMap,kt),Ke.state.directionalShadowMap.length>0&&ie.setValue(G,"directionalShadowMap",Ke.state.directionalShadowMap,kt),Ke.state.spotShadowMap.length>0&&ie.setValue(G,"spotShadowMap",Ke.state.spotShadowMap,kt),Ke.state.pointShadowMap.length>0&&ie.setValue(G,"pointShadowMap",Ke.state.pointShadowMap,kt)),q.isSkinnedMesh){ie.setOptional(G,q,"bindMatrix"),ie.setOptional(G,q,"bindMatrixInverse");let ve=q.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ie.setValue(G,"boneTexture",ve.boneTexture,kt))}q.isBatchedMesh&&(ie.setOptional(G,q,"batchingTexture"),ie.setValue(G,"batchingTexture",q._matricesTexture,kt),ie.setOptional(G,q,"batchingIdTexture"),ie.setValue(G,"batchingIdTexture",q._indirectTexture,kt),ie.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&ie.setValue(G,"batchingColorTexture",q._colorsTexture,kt));let In=J.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Q.update(q,J,Xe),(bi||At.receiveShadow!==q.receiveShadow)&&(At.receiveShadow=q.receiveShadow,ie.setValue(G,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(ze.envMapIntensity.value=k.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Av()),bi){if(ie.setValue(G,"toneMappingExposure",R.toneMappingExposure),At.needsLights&&Bm(ze,Yi),pt&&W.fog===!0&&at.refreshFogUniforms(ze,pt),at.refreshMaterialUniforms(ze,W,gt,Mt,w.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let ve=v,De=0;for(let ni of w.state.lightProbeGridArray)ni.texture!==null&&(ve.textures[De]=ni.texture,ve.min[De]=ni.boundingBox.min,ve.max[De]=ni.boundingBox.max,ve.resolution[De]=ni.resolution,De++);for(let ni in ve)ve[ni].length=De;ze.probesSH.value=ve.textures,ze.probesMin.value=ve.min,ze.probesMax.value=ve.max,ze.probesResolution.value=ve.resolution}Ys.upload(G,Xu(At),ze,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ys.upload(G,Xu(At),ze,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ie.setValue(G,"center",q.center),ie.setValue(G,"modelViewMatrix",q.modelViewMatrix),ie.setValue(G,"normalMatrix",q.normalMatrix),ie.setValue(G,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ve=W.uniformsGroups;for(let De=0,ni=ve.length;De<ni;De++){let Yu=ve[De];Rt.update(Yu,Xe),Rt.bind(Yu,Xe)}}return Xe}function Bm(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function km(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,k,J){let W=Dt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=k,Dt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let J=Dt.get(T);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,J=0){H=T,z=k,F=J;let W=null,q=!1,pt=!1;if(T){let ut=Dt.get(T);if(ut.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(G.FRAMEBUFFER,ut.__webglFramebuffer),$.copy(T.viewport),et.copy(T.scissor),mt=T.scissorTest,ft.viewport($),ft.scissor(et),ft.setScissorTest(mt),B=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ut.__hasExternalTextures)kt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let zt=T.depthTexture;if(ut.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let Et=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Et[k])?W=Et[k][J]:W=Et[k],q=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?W=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Et)?W=Et[J]:W=Et,$.copy(T.viewport),et.copy(T.scissor),mt=T.scissorTest}else $.copy(vt).multiplyScalar(gt).floor(),et.copy(ne).multiplyScalar(gt).floor(),mt=It;if(J!==0&&(W=N),ft.bindFramebuffer(G.FRAMEBUFFER,W)&&ft.drawBuffers(T,W),ft.viewport($),ft.scissor(et),ft.setScissorTest(mt),q){let ut=Dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut.__webglTexture,J)}else if(pt){let ut=k;for(let _t=0;_t<T.textures.length;_t++){let Et=Dt.get(T.textures[_t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+_t,Et.__webglTexture,J,ut)}}else if(T!==null&&J!==0){let ut=Dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ut.__webglTexture,J)}B=-1};function $u(T){let k=Dt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=fe.textureFormatReadable(T.format),k.__typeReadable=fe.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,J,W,q,pt,St,ut=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t){ft.bindFramebuffer(G.FRAMEBUFFER,_t);try{let Et=T.textures[ut],zt=Et.format,jt=Et.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ut);let wt=$u(Et);if(wt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-W&&J>=0&&J<=T.height-q&&G.readPixels(k,J,W,q,rt.convert(zt),rt.convert(jt),pt)}finally{let Et=H!==null?Dt.get(H).__webglFramebuffer:null;ft.bindFramebuffer(G.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,k,J,W,q,pt,St,ut=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t)if(k>=0&&k<=T.width-W&&J>=0&&J<=T.height-q){ft.bindFramebuffer(G.FRAMEBUFFER,_t);let Et=T.textures[ut],zt=Et.format,jt=Et.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ut);let wt=$u(Et);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Kt),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(k,J,W,q,rt.convert(zt),rt.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let we=H!==null?Dt.get(H).__webglFramebuffer:null;ft.bindFramebuffer(G.FRAMEBUFFER,we);let me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await nd(G,me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Kt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Kt),G.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,J=0){let W=Math.pow(2,-J),q=Math.floor(T.image.width*W),pt=Math.floor(T.image.height*W),St=k!==null?k.x:0,ut=k!==null?k.y:0;kt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,St,ut,q,pt),ft.unbindTexture()},this.copyTextureToTexture=function(T,k,J=null,W=null,q=0,pt=0){let St,ut,_t,Et,zt,jt,wt,Kt,we,me=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(J!==null)St=J.max.x-J.min.x,ut=J.max.y-J.min.y,_t=J.isBox3?J.max.z-J.min.z:1,Et=J.min.x,zt=J.min.y,jt=J.isBox3?J.min.z:0;else{let ie=Math.pow(2,-q);St=Math.floor(me.width*ie),ut=Math.floor(me.height*ie),T.isDataArrayTexture?_t=me.depth:T.isData3DTexture?_t=Math.floor(me.depth*ie):_t=1,Et=0,zt=0,jt=0}W!==null?(wt=W.x,Kt=W.y,we=W.z):(wt=0,Kt=0,we=0);let de=rt.convert(k.format),We=rt.convert(k.type),At;k.isData3DTexture?(kt.setTexture3D(k,0),At=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(kt.setTexture2DArray(k,0),At=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(k,0),At=G.TEXTURE_2D),ft.activeTexture(G.TEXTURE0),ft.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),ft.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ft.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Ke=ft.getParameter(G.UNPACK_ROW_LENGTH),re=ft.getParameter(G.UNPACK_IMAGE_HEIGHT),$i=ft.getParameter(G.UNPACK_SKIP_PIXELS),Xe=ft.getParameter(G.UNPACK_SKIP_ROWS),go=ft.getParameter(G.UNPACK_SKIP_IMAGES);ft.pixelStorei(G.UNPACK_ROW_LENGTH,me.width),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,me.height),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,Et),ft.pixelStorei(G.UNPACK_SKIP_ROWS,zt),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);let bi=T.isDataArrayTexture||T.isData3DTexture,Yi=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ie=Dt.get(T),ze=Dt.get(k),In=Dt.get(ie.__renderTarget),ve=Dt.get(ze.__renderTarget);ft.bindFramebuffer(G.READ_FRAMEBUFFER,In.__webglFramebuffer),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let De=0;De<_t;De++)bi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,q,jt+De),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.get(k).__webglTexture,pt,we+De)),G.blitFramebuffer(Et,zt,Et+St,zt+ut,wt,Kt,wt+St,Kt+ut,G.DEPTH_BUFFER_BIT,G.NEAREST);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Dt.has(T)){let ie=Dt.get(T),ze=Dt.get(k);ft.bindFramebuffer(G.READ_FRAMEBUFFER,C),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let In=0;In<_t;In++)bi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.__webglTexture,q,jt+In):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ie.__webglTexture,q),Yi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.__webglTexture,pt,we+In):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,pt),q!==0?G.blitFramebuffer(Et,zt,Et+St,zt+ut,wt,Kt,wt+St,Kt+ut,G.COLOR_BUFFER_BIT,G.NEAREST):Yi?G.copyTexSubImage3D(At,pt,wt,Kt,we+In,Et,zt,St,ut):G.copyTexSubImage2D(At,pt,wt,Kt,Et,zt,St,ut);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Yi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(At,pt,wt,Kt,we,St,ut,_t,de,We,me.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(At,pt,wt,Kt,we,St,ut,_t,de,me.data):G.texSubImage3D(At,pt,wt,Kt,we,St,ut,_t,de,We,me):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,wt,Kt,St,ut,de,We,me.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,wt,Kt,me.width,me.height,de,me.data):G.texSubImage2D(G.TEXTURE_2D,pt,wt,Kt,St,ut,de,We,me);ft.pixelStorei(G.UNPACK_ROW_LENGTH,Ke),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,re),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,$i),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,go),pt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(At),ft.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){z=0,F=0,H=null,ft.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ge=["l","r"],nc=["thumb","index","middle","ring","pinky"],an=s=>s.endsWith("_l")?"l":s.endsWith("_r")?"r":"",Oi=s=>an(s)==="r"?-1:1,gi=s=>s.replace(/_[lr]$/,an(s)==="l"?"_r":"_l"),Tt=(s,t,e)=>Math.max(t,Math.min(e,s)),se={},Kn=s=>s.startsWith("hand_")||!!se[s].digit,xe=(s,t,e,n,i=1)=>({label:s,from:t,to:e,component:n,sign:i});function Zs(s,t,e,n,i){se[s]={title:t,region:"躯干与头颈",order:"YXZ",axes:[xe("前后倾",...e,"x"),xe("左右转",-n,n,"y"),xe("侧倾",-i,i,"z",-1)]}}Zs("pelvis","骨盆",[-180,180],180,180);Zs("spine_01","腰椎下段",[-24,36],23,23);Zs("spine_02","腰椎上段",[-20,28],20,20);Zs("spine_03","胸椎",[-32,38],36,30);Zs("neck_01","颈部",[-42,44],52,34);Zs("head","头部",[-48,48],52,35);var Ee={};for(let s of Ge){let n=function(i,r,o,a,...l){se[i+"_"+s]={title:t+r,region:t+o,order:a,axes:l}},t=s==="l"?"左":"右",e=s==="l"?1:-1;n("clavicle","锁骨","上肢","YXZ",xe("耸肩",-16,32,"z",e),xe("前伸",-22,33,"y",-e)),n("upperarm","肩关节","上肢","XZY",xe("前举",-72,180,"x",-1),xe("外展",-42,180,"z",e),xe("外旋",-115,125,"y",e)),n("lowerarm","肘关节","上肢","XZY",xe("屈肘",0,149,"x",-1),xe("旋前 − / 旋后 +",-110,110,"y",e)),n("hand","腕关节","上肢","YXZ",xe("掌屈",-74,82,"z",-e),xe("桡偏",-42,32,"x",-1)),n("thigh","髋关节","下肢","XZY",xe("前屈",-42,145,"x",-1),xe("外展",-36,95,"z",e),xe("外旋",-58,82,"y",e)),n("calf","膝关节","下肢","XZY",xe("屈膝",0,152,"x"),xe("小腿外旋",-24,28,"y",e)),n("foot","踝关节","下肢","YXZ",xe("绷脚",-42,67,"x"),xe("内翻 − / 外翻 +",-25,38,"z",e),xe("脚尖外转",-35,42,"y",e)),n("ball","脚趾","下肢","XYZ",xe("趾屈",-68,38,"x"));for(let[i,r]of nc.entries()){let o=["拇指","食指","中指","无名指","小指"][i],a=r==="thumb",l=(h,d,u)=>a?xe(h,d,u,"x"):xe(h,d,u,"z",-e),c=a?xe("侧摆",-30,30,"z",e):xe("侧摆",-30,30,"x",-1);n(r+"_01",o+(a?" · 腕掌":" · 根"),"手指","XYZ",l(a?"对掌":"弯曲",-26,a?68:92),c),n(r+"_02",o+(a?" · 掌指":" · 中"),"手指","XYZ",l("弯曲",-12,a?65:108)),n(r+"_03",o+(a?" · 指间":" · 末"),"手指","XYZ",l("弯曲",-16,a?78:82));for(let h=1;h<=3;h++)se[r+"_0"+h+"_"+s].digit=i+1}for(let i of[!0,!1]){let[r,o,a]=(i?["upperarm","lowerarm","hand"]:["thigh","calf","foot"]).map(l=>l+"_"+s);Ee[a]={top:r,mid:o,end:a,arm:i,sign:e}}}function _n(s,t,e){let{from:n,to:i}=se[s].axes[t];return e?[n,i]:[-180,180]}function xi(){let s={};for(let[t,e]of Object.entries(se))s[t]=e.axes.map(()=>0);return{angles:s,root:[0,.92,0],pins:{}}}function Eh(s){for(let[t,e]of Object.entries(s.angles))for(let n=0;n<e.length;n++)e[n]=Tt(e[n],..._n(t,n,!0))}function Gd(s){let t=xi();t.root=[-s.root[0],s.root[1],s.root[2]];for(let[e,n]of Object.entries(s.angles))an(e)?t.angles[gi(e)]=[...n]:t.angles[e]=[n[0],-n[1],-n[2]];for(let[e,{point:n,frame:i}]of Object.entries(s.pins))t.pins[gi(e)]={point:[-n[0],n[1],n[2]],frame:[i[0],-i[1],-i[2],i[3]]};return t}var Rh={放松:[[1,10,3,10],[14,16,9,2],[18,21,11,0],[21,26,14,-3],[25,30,16,-7]],张开:[[-18,4,0,18],[0,0,0,14],[0,0,0,2],[0,0,0,-7],[-2,0,0,-19]],握拳:[[9,23,36,-8],[62,81,59,-3],[67,72,63,0],[66,78,63,1],[66,78,58,4]],指向:[[12,25,33,-8],[0,0,0,3],[64,72,62,0],[64,78,60,1],[66,75,55,4]],捏合:[[5,14,35,-4],[43,53,36,1],[27,48,24,-2],[32,59,22,-6],[35,62,25,-10]]};function ic(s,t,e){for(let[n,[i,r,o,a]]of Rh[e].entries()){let l=nc[n];s.angles[l+"_01_"+t]=[i,a],s.angles[l+"_02_"+t]=[r],s.angles[l+"_03_"+t]=[o]}}var js="Shoulder motion fitted from K. Aliaj, H. B. Henninger, H. Sulkar & C. Kolz, University of Utah (2021). Biplane fluoroscopy derived humerus and scapula kinematics during arm elevation and rotation. https://doi.org/10.5281/zenodo.7542486 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",Hd=[[-23.66737,11.24157,39.10331,-7.73015,49.13373,-14.2086],[-6.76263,-5.77669,6.23515,.10529,53.64756,-15.03866],[.25152,3.91151,-5.11848,-10.02418,-41.04539,2.48618],[-4.39532,-3.96111,-1.07414,-6.72652,5.90303,-3.97146],[-6.79865,4.05653,-6.18832,19.54779,2.79338,2.9658]];var Ch=Math.PI/180,sc=class{constructor(t,e){this.sign=Oi(t.name);let n=this.head=t.tail;this.width=Math.abs(n.x);let i=this.width/.179;this.sc=new P(n.x*.097,n.y-.001*i,n.z+.055*i),this.ac=new P(n.x*.873,n.y+.027*i,n.z-.01*i),this.shaft=this.ac.clone().sub(this.sc),this.length=this.shaft.length(),this.axis=this.shaft.clone().normalize(),this.socket=n.clone().sub(this.ac),this.rest=n.clone().sub(t.head).normalize(),this.displacement=new P,this.tip=new P;let r=()=>{let o={index:e.length,name:t.name,q:new Ht,shift:new P};return e.push(o),o};this.collar=r(),this.blade=r(),this.spin=new Ht,this.axisOfRotation=new P,this.pivot=new P,this.raised=new P,this.controlAxis=new P,this.fit=new Float64Array(6)}predict(t){let{sign:e,fit:n}=this,i=Math.acos(Tt(-t.y,-1,1))/Ch,r=Math.max(0,i-10)/140,o=e*t.x,a=t.z,l=o<0&&a<0?Math.atan2(-o,-a):Tt(Math.atan2(a,o),0,Math.PI/2),c=Math.cos(2*l)*Math.sin(r*Math.PI*140/170),h=1-Math.max(0,-t.z)**2,[d,u,f,p,g]=Hd;for(let y=0;y<6;y++)n[y]=h*(r*(d[y]+r*(u[y]+r*f[y]))+c*(p[y]+(r-.5)*g[y]));let m=this.axisOfRotation.set(-n[2],-e*n[1],-e*n[0]),x=m.length();return this.blade.q.setFromAxisAngle(m.normalize(),x*Ch),this.displacement.set(e*n[5],n[4],n[3]).multiplyScalar(this.width/170),-e*31*Ch*h*Tt((i-10)/110,0,1)}pose(t,e,n){let{blade:i,collar:r,head:o,sc:a,tip:l,axis:c}=this;t.shoulderBase.copy(t.frame);let h=t.shoulderBase;this.displacement.set(0,0,0),i.q.identity();let d=n?this.predict(n):0,u=this.raised.copy(this.socket).applyQuaternion(i.q),f=this.pivot.copy(o).add(this.displacement).sub(u).sub(a).normalize();r.q.setFromUnitVectors(c,f).multiply(this.spin.setFromAxisAngle(c,d)),l.copy(f).multiplyScalar(this.length).add(u).add(a);let p=this.controlAxis.copy(l).sub(t.head).normalize();t.frame.setFromUnitVectors(this.rest,p).premultiply(h);let g=this.pivot.copy(a).applyQuaternion(e.q).add(e.shift);l.sub(a).applyQuaternion(h).add(g),t.pos.copy(p).applyQuaternion(h).multiplyScalar(-t.length).add(l),r.q.premultiply(h),r.shift.copy(a).applyQuaternion(r.q).negate().add(g),i.q.premultiply(h),i.shift.copy(o).applyQuaternion(i.q).negate().add(l)}bind(t,e){this.trunk=e;let n=this.width/.179,i=new P,r=new P,o=new P;this.support=[];for(let a=0;a<t.length;a+=3){i.fromArray(t,a);let l=(i.x-this.sc.x)/this.shaft.x;if(l<0||l>.94)continue;r.copy(this.sc).addScaledVector(this.shaft,l),r.z+=n*.018*Math.sin(2*Math.PI*l),o.copy(i).sub(r);let c=o.length();if(c<.002||c>.075*n||(o.divideScalar(c),o.y<-.45||o.z<-.3))continue;let h=Tt((.082*n-c)/(.044*n),0,1)*Tt(l/.18,0,1)*Tt((.94-l)/.34,0,1);this.support.push({i:a,axis:r.clone(),normal:o.clone(),gap:Math.min(c*.94,.018*n),weight:h})}}contact(t){let{collar:e,pivot:n,controlAxis:i,raised:r}=this;for(let{i:o,axis:a,normal:l,gap:c,weight:h}of this.support){let d=n.copy(a).applyQuaternion(e.q).add(e.shift),u=i.copy(l).applyQuaternion(this.trunk.q),f=r.fromArray(t,o).sub(d).dot(u);f>=c||r.fromArray(t,o).addScaledVector(u,.34*h*(c-f)).toArray(t,o)}}};var Tv=new P(1,0,0),Ev=Math.PI/180,so=[[0,8.1,4.3],[30,21.7,2.8],[90,66.1,5],[135,94.8,4.2]];function Rv(s){let t=Tt(s,0,150),e=1;for(;e<so.length-1&&t>so[e][0];)e++;let n=so[e-1],i=so[e],r=(t-n[0])/(i[0]-n[0]),o=a=>n[a]+(i[a]-n[a])*r-so[0][a];return{pitch:o(1),sideways:o(2)}}var rc=class{constructor(t,e){this.index=e.length,this.name=t.name,this.q=new Ht,this.shift=new P,this.normal=new P,this.frame=new Ht,this.scale=t.length/.426,this.sign=Oi(t.name),e.push(this)}pose(t,e,n){let{pitch:i,sideways:r}=Rv(n),o=i*Ev;this.frame.setFromAxisAngle(Tv,o).premultiply(t.frame),this.normal.set(0,0,1).applyQuaternion(this.frame),this.q.copy(this.frame).multiply(t.inverse);let a=Tt((n-15)/80,0,1);this.shift.set(this.sign*r,0,1.8-8*a*a*(3-2*a)-11*(1-Math.cos(o))).multiplyScalar(.001*this.scale).applyQuaternion(this.frame).add(e.pos).sub(new P().copy(e.head).applyQuaternion(this.q))}bind(t,e){let n=[],i=new P,r=0;for(let o=0;o<e.length;o+=3)i.fromArray(e,o).sub(t.head).applyQuaternion(t.inverse),!(i.z<=0||i.lengthSq()>(.124*this.scale)**2)&&(n.push(o),Math.abs(i.y)<.028*this.scale&&Math.abs(i.x)<.024*this.scale&&(r=Math.max(r,i.z)));this.radius=Tt(.85*r,.048*this.scale,.057*this.scale),this.front=n,this.center=t.pos}contact(t){let{normal:e,center:n,radius:i}=this,r=new P;for(let o of this.front){r.fromArray(t,o).sub(n);let a=r.length();if(a>=i||a<1e-7)continue;let l=Tt((r.dot(e)/a-.08)/.54,0,1);r.multiplyScalar(1+l*l*(3-2*l)*(i/a-1)).add(n).toArray(t,o)}}};var Qn=Math.PI/180,Cv=new P(0,-1,0),Xd=new P(0,0,1),cn=(s,t)=>new P().subVectors(t,s);function Ih(s,t,e=new Ht,n){let{axes:i,order:r}=se[s],o=new mn(0,0,0,r);for(let a=0;a<i.length;a++){let{component:l,sign:c}=i[a];o[l]=c*t[a]*Qn}if(e.setFromEuler(o),n){let a=i[0].component;if(n.set(0,0,0),n[a]=1,r[0]!==a.toUpperCase()){for(let l of r.slice(r.indexOf(a.toUpperCase())))o[l.toLowerCase()]=0;n.applyEuler(o)}}return e}function ls(s,t,e=new mn){let{axes:n,order:i}=se[s];return e.setFromQuaternion(t,i),n.map(({component:r,sign:o})=>o*e[r])}function Bi(s,t,e){if(t==="blade"||t==="collar")return s.byName["clavicle_"+e].shoulder[t];if(t==="patella")return s.byName["calf_"+e].knee;if(t==="ulna"||t==="radius")return s.byName["lowerarm_"+e][t];let n=s.byName[t+"_"+e]??s.byName[t];if(!n)throw Error("Missing anatomical frame "+t+" "+e);return n}function Ks(s,t){let e=s.clone().normalize().negate(),n=new P().crossVectors(e,t).normalize(),i=new P().crossVectors(n,e);return new Ht().setFromRotationMatrix(new ee().makeBasis(n,e,i))}function Lh(s,t,e,n,i){let r=808-n;return s.set(-t*(i-114-.21*r)*.78,-r,(t*e-253-.11*r)*.83).divideScalar(91)}function Ph(s,t){let e=n=>s[t+"-"+n];return Ks(cn(e("hand"),e("finger-3-1")),cn(e("finger-5-1"),e("finger-2-1")))}function qd({quads:s,bones:t,indices:e},n,i){let r=new ts,o=new P,a=l=>new P().fromArray(n,3*l);for(let l of Ge){let f=function(m,x){r.set(m,x);let y=1/0;for(let[M,v,b,w]of u)(r.intersectTriangle(M,v,b,!1,o)||r.intersectTriangle(M,b,w,!1,o))&&(y=Math.min(y,m.distanceTo(o)));return y},c=l==="l"?1:-1,h=Ph(i,l),d=i[l+"-hand"],u=[];for(let m=0;m<s.length;m+=4){let x=t[e[4*s[m]]][0];an(x)!==l||!Kn(x)||u.push([a(s[m]),a(s[m+1]),a(s[m+2]),a(s[m+3])])}let p={};for(let m=1;m<=5;m++){let x=l+"-finger-"+m+"-",y=new P(...m===1?[0,0,-1]:[-c,0,0]).applyQuaternion(h);for(let M=m===1?2:1;M<=3;M++){let v=i[x+M],b=cn(i[x+Math.max(1,M-1)],i[x+(M+1)]).normalize(),w=y.clone().projectOnPlane(b).normalize(),_=f(v,w),S=f(v,w.clone().negate());Number.isFinite(_+S)&&(p[x+M]=v.clone().addScaledVector(w,(_-S)/2))}}Object.assign(i,p);let g=d.distanceTo(i[l+"-finger-3-1"]);i[l+"-finger-1-1"]=Lh(new P,c,c*278.08,793.58,126.24).multiplyScalar(g).applyQuaternion(Ph(i,l)).add(d)}}function Iv(s,t,e,n){let i=an(s),r=cn(t,e);if(!i)return new Ht;let o=a=>n[i+"-"+a];return s.startsWith("upperarm")?Ks(r,cn(e,o("hand"))):s.startsWith("lowerarm")?Ks(r,cn(t,o("shoulder"))):/^(thigh|calf)_/.test(s)?Ks(r,Xd):s.startsWith("hand_")?Ph(n,i):se[s].digit?Ks(r,cn(o("finger-5-1"),o("finger-2-1"))):new Ht}var ro=s=>(s+540)%360-180,Wd=(s,t)=>ro(s-t)**2;function Pv(s,t,e,n){let{top:i}=t,r=ls(i,s).map(c=>c/Qn),o=[r,[ro(r[0]+180),ro(180-r[1]),ro(r[2]+180)]],a,l=1/0;for(let c of o){let h=c.map((u,f)=>Tt(u,..._n(i,f,n))),d=h.reduce((u,f,p)=>u+Wd(f,e[p])+40*Wd(f,c[p]),0);d<l&&(a=h,l=d)}return a}var Nh=1.47,oc=class{constructor(t,e,n){this.name=t.name,this.index=e.length,e.push(this);let i=Oi(t.name),r=(c,h,d)=>new P(i*c,h,d).multiplyScalar(t.length),o=n?r(.0545,-.044,-.0057):r(-.0125,-.0067,-.0303),a=n?r(.0261,-.98,.0045):r(-.0482,-.9726,.005);o.applyQuaternion(t.bind),a.applyQuaternion(t.bind),this.axis=cn(o,a).normalize(),this.from=o.add(t.head);let l=t.bind.clone().multiply(new Ht().setFromAxisAngle(new P(0,1,0),-i*Nh)).multiply(t.inverse);this.wrist=a.applyQuaternion(l).add(t.head),this.turn=n?l:null,this.q=new Ht,this.shift=new P}pose({swing:t,q:e,shift:n}){let i=this.shift.copy(this.from).applyQuaternion(t.q).add(t.shift),r=this.wrist.clone().applyQuaternion(e).add(n).sub(i).normalize();this.turn?this.q.copy(e).multiply(this.turn):this.q.copy(t.q);let o=this.axis.clone().applyQuaternion(this.q);this.q.premultiply(new Ht().setFromUnitVectors(o,r)),i.sub(this.from.clone().applyQuaternion(this.q))}},oo=class{constructor(t,e){this.anchors=e,this.byName={},this.bones=t.bones.map(([i,r,o,a],l)=>{let c=e[t.joints[o]],h=e[t.joints[a]],d=Iv(i,c,h,e),u={index:l,name:i,parent:r,head:c,tail:h,bind:d,inverse:d.clone().invert(),length:c.distanceTo(h),pos:new P,tip:new P,frame:new Ht,q:new Ht,shift:new P};return/^(lowerarm|calf|foot)_/.test(i)&&(u.flexionAxis=new P),this.byName[i]=u,u});for(let i of this.bones)se[i.name].digit===1&&(i.neutral=this.byName[i.parent].inverse.clone().multiply(i.bind));this.order=[];let n=i=>{for(let r of this.bones)r.parent===i&&(this.order.push(r),n(r.name))};if(n(null),this.order.length!==this.bones.length)throw Error("骨架层级不完整");this.skinBones=[...this.bones];for(let i of this.bones.filter(r=>/^(upper|lower)arm_/.test(r.name)))i.swing={index:this.skinBones.length,q:new Ht,shift:new P},this.skinBones.push(i.swing),i.name.startsWith("lowerarm_")&&(i.radius=new oc(i,this.skinBones,!0),i.ulna=new oc(i,this.skinBones,!1));for(let i of this.bones.filter(r=>r.name.startsWith("clavicle")))i.shoulderBase=new Ht,i.shoulder=new sc(i,this.skinBones);this.knees=this.bones.filter(i=>i.name.startsWith("calf")).map(i=>(i.knee=new rc(i,this.skinBones),i))}forward(t,e,n=this.order){let{angles:i,root:r}=t;for(let o of n){let a=this.byName[o.parent],l=o.name;if(a?o.pos.copy(o.head).applyQuaternion(a.q).add(a.shift):o.pos.fromArray(r),Ih(l,i[l],o.frame,o.flexionAxis),o.neutral&&o.frame.premultiply(o.neutral),o.flexionAxis&&o.flexionAxis.applyQuaternion(a.frame),a&&o.frame.premultiply(a.shoulderBase??a.frame),o.shoulder){let c="upperarm_"+an(l);o.shoulder.pose(o,a,e?Cv.clone().applyQuaternion(Ih(c,i[c])):null)}if(o.q.copy(o.frame).multiply(o.inverse),o.shift.copy(o.head).applyQuaternion(o.q).negate().add(o.pos),o.tip.copy(o.tail).applyQuaternion(o.q).add(o.shift),o.knee&&n===this.order&&o.knee.pose(a,o,i[l][0]),o.swing&&n===this.order){let{q:c,shift:h}=o.swing;if(l.startsWith("lowerarm"))c.copy(a.frame).multiply(Ih(l,[i[l][0],0])).multiply(o.inverse);else{let d=cn(o.head,o.tail).normalize().applyQuaternion(a.q),u=cn(o.pos,o.tip).normalize(),f=Tt((1+d.dot(u))/.02,0,1);o.swing.fade=1-f*f*(3-2*f),c.setFromUnitVectors(d,u).multiply(a.q)}h.copy(o.head).applyQuaternion(c).negate().add(o.pos),o.radius&&(o.radius.pose(o),o.ulna.pose(o))}}}translate(t){for(let e of this.bones)e.pos.add(t),e.tip.add(t),e.shoulder&&e.shoulder.tip.add(t);for(let e of this.skinBones)e.shift.add(t)}pin(t){let e=this.byName[t];return{point:e.pos.toArray(),frame:e.frame.toArray()}}orientEnd(t,e,n,i){let{mid:r,arm:o,sign:a}=Ee[e],l=this.byName[r].frame.clone().invert().multiply(n),c=new mn,h=ls(e,l,c);o&&(t.angles[r][1]=Tt(ro(t.angles[r][1]+a*c.y/Qn),..._n(r,1,i))),t.angles[e]=h.map((d,u)=>Tt(d/Qn,..._n(e,u,i)))}reach(t,e,n,i,r=0){let o=Ee[e],{top:a,mid:l,arm:c,sign:h}=o,d=this.byName[a],u=this.byName[l],f=this.byName[e],p=f.pos.distanceTo(n);if(!r&&p<5e-5)return p;let g=this.byName[d.parent],m=d.length,x=u.length,y=t.angles[a],M=t.angles[l][0],v=cn(d.pos,f.pos).normalize(),b=Xd.clone().applyQuaternion(d.frame).multiplyScalar(c?-1:1).projectOnPlane(v).normalize(),[w,_]=_n(l,0,i.limits),S=c&&i.shoulders?4:1,E=c?[g,d,u,f]:[d,u,f];for(let R=0;R<S;R++){let I=cn(d.pos,n),D=I.length();D<1e-7?I.copy(v):I.divideScalar(D);let N=Tt(Math.acos(Tt((D*D-m*m-x*x)/(2*m*x),-1,1))/Qn,Math.max(0,w),Math.min(175,_)),C=Math.atan2(x*Math.sin(N*Qn),m+x*Math.cos(N*Qn)),O=b.clone().applyQuaternion(new Ht().setFromUnitVectors(v,I)).applyAxisAngle(I,r*Qn*h),z=I.clone().multiplyScalar(Math.cos(C)).addScaledVector(O,Math.sin(C)),F=O.multiplyScalar(c?-1:1),H=Ks(z,F).premultiply((g.shoulderBase??g.frame).clone().invert());t.angles[a]=Pv(H,o,y,i.limits),t.angles[l][0]=N,this.forward(t,i.shoulders,E)}return f.pos.distanceTo(n)>25e-5&&(this.refine(t,o,n,E,i),f.pos.distanceTo(n)>p+5e-4&&!r&&(t.angles[a]=y,t.angles[l][0]=M,this.refine(t,o,n,E,i))),this.forward(t,i.shoulders),f.pos.distanceTo(n)}refine(t,{top:e,mid:n,end:i},r,o,a){let l=()=>this.forward(t,a.shoulders,o),c=[[e,0],[e,1],[e,2],[n,0]].map(([d,u])=>({values:t.angles[d],i:u,bounds:_n(d,u,a.limits)})),h=this.byName[i].pos;l();for(let d=0;d<12;d++){let u=h.clone(),f=cn(u,r);if(f.lengthSq()<1e-8)break;let p=c.map(({values:b,i:w})=>{let _=b[w];return b[w]+=.1,l(),b[w]=_,cn(u,h).multiplyScalar(10/Qn)}),g=new Lt().multiplyScalar(4e-4),m=g.elements;for(let b of p){let w=b.toArray();for(let _=0;_<9;_++)m[_]+=w[_%3]*w[Math.floor(_/3)]}let x=f.clone().applyMatrix3(g.invert()),y=p.map(b=>Tt(b.dot(x)/Qn,-14,14)),M=c.map(({values:b,i:w})=>b[w]),v=!1;for(let b of[1,.35,.1,0])if(c.forEach(({values:w,i:_,bounds:S},E)=>w[_]=Tt(M[E]+b*y[E],...S)),l(),h.distanceToSquared(r)+1e-10<f.lengthSq()){v=!0;break}if(!v)break}}solve(t,e){this.forward(t,e.shoulders);let n=0;for(let[i,r]of Object.entries(t.pins)){let o=this.reach(t,i,new P().fromArray(r.point),e);n=Math.max(n,o),this.orientEnd(t,i,new Ht().fromArray(r.frame),e.limits)}return Object.keys(t.pins).length&&this.forward(t,e.shoulders),n}};var Dh=[["骨架比例",[["head","头部大小"],["shoulders","肩宽",1.12],["chestWidth","胸廓宽",.65],["chestDepth","胸廓厚",.82],["torso","躯干长度",.88],["neckLength","颈长",.8],["neckWidth","颈围"],["pelvis","骨盆宽",.8],["pelvisDepth","骨盆厚",.76],["upperArm","上臂长度",.73],["forearm","前臂长度",.7],["hand","手掌大小",.85,"pair"],["fingerLength","手指长度",.85,"pair"],["thigh","大腿长度",.75],["shin","小腿长度",.8],["foot","脚掌大小",.8,"pair"],["kneeAngle","膝内外翻",.65,"pair"]]],["局部肌肉",[["deltoid","三角肌",1,"side"],["biceps","上臂整体",1,"side"],["elbowFlexor","肱二头肌区",1,"belly"],["triceps","肱三头肌",1,"belly"],["forearmMuscle","前臂",1,"side"],["pecs","胸肌",.84],["back","背阔肌"],["abs","腹部线条"],["glutes","臀部提拉"],["quadriceps","大腿整体",.96,"side"],["kneeExtensor","股四头肌",1,"belly"],["hamstrings","大腿后群",1,"belly"],["calves","小腿整体",1,"side"],["gastrocnemius","腓肠肌",1,"belly"]]],["脂肪与围度",[["faceFat","面颊"],["chestFat","胸围",.7],["chestShape","胸部体积",.74],["armFat","上臂脂肪",.96,"side"],["forearmFat","前臂脂肪",.95,"side"],["waist","腰腹围度",1.15],["seat","臀部体积"],["waistBreadth","腰宽",1,"section"],["waistForm","腰侧饱满度",1,"section"],["hipForm","臀侧饱满度",1,"section"],["thighFat","大腿脂肪",.86,"side"],["calfFat","小腿脂肪",1,"side"]]],["面部结构",[["headWidth","头宽",.8],["headHeight","脸长",.62],["jaw","下颌宽"],["chin","下巴前突"],["cheek","颧骨",1,"pair"],["eyeSize","眼睛大小",1,"pair"],["noseWidth","鼻宽"],["noseLength","鼻部深度"],["mouth","嘴宽"],["lips","唇厚"]]]],$d=Dh.flatMap(([,s])=>s),ao=s=>s==="side"||s==="belly",hs={height:[140,215],sex:[0,100],maturity:[0,100],muscle:[0,100],fat:[0,100],african:[0,100],asian:[0,100],european:[0,100]};for(let[s,,,t]of $d)for(let e of ao(t)?["l","r"]:[""])hs[s+e]=[-100,100];var Fh={均衡:{sex:54,height:174,muscle:63,fat:39},修长:{sex:15,height:178,muscle:39,fat:40,thigh:35,shin:42,shoulders:-12,head:-14},健美:{sex:94,height:182,muscle:97,fat:25,shoulders:32,pecs:46,back:37,bicepsl:40,bicepsr:40,deltoidl:37,deltoidr:37,abs:66,quadricepsl:24,quadricepsr:24},丰润:{sex:18,height:162,muscle:37,fat:80,pelvis:20,waist:29,seat:20},精瘦:{sex:76,height:171,muscle:56,fat:13,torso:12,neckWidth:-24,abs:32},壮实:{sex:79,height:185,muscle:78,fat:77,chestDepth:30,waist:40,neckWidth:55}},Uh={女组参照:{height:162.4,sex:0,muscle:50,fat:78.2,shoulders:23.4,hand:33.8,forearm:33.8,upperArm:33.8,chestWidth:30.9,chestDepth:16.1,chestFat:28.9,waist:30,pelvis:-18.6,pelvisDepth:23.1,seat:-.8,torso:2.4,glutes:-11.6,waistBreadth:22.5,waistForm:73,hipForm:94.9,calvesr:24.9,calvesl:24.9,foot:54.5},男组参照:{height:174.9,sex:100,muscle:50,fat:94.4,shoulders:15.6,hand:1.8,forearm:1.8,upperArm:1.8,chestWidth:34.2,chestDepth:26.4,chestFat:53,waist:11.3,pelvis:-6.9,pelvisDepth:48.3,seat:4.1,torso:21,glutes:-55.2,waistBreadth:55.2,waistForm:43.7,hipForm:48,calvesr:25.3,calvesl:25.3,foot:25.5}};function us(s="均衡"){let t=Object.fromEntries(Object.keys(hs).map(e=>[e,0]));return Object.assign(t,{african:33,asian:34,european:33},Fh[s]??Uh[s])}function Oh(s){let t=[s.african,s.asian,s.european],e=t.reduce((n,i)=>n+i);return e?t.map(n=>n/e):[1/3,1/3,1/3]}function Bh(s){return(s[3*4120+1]+s[3*4121+1])*.5}function ac(s,t,e){let n=0,i=0;for(let[r,o]of s){let a=Math.max(0,1-Math.abs(o-t)/(.003*e))**2;n+=a*r,i+=a}return n/i}function Lv(s,t,e,n){let i=Bh(t),r=e["r-upper-leg"].y,o=n.height/174,a=1/0,l=[],c=[];for(let f=0;f<s.count;f++){let p=f*3,g=t[p+1];g<r-.26*o||g>i+.15*o||/^(pelvis|spine|thigh)/.test(s.bones[s.indices[4*f]][0])&&(l.push(p),t[p]<0&&Math.abs(g-r)<.09*o&&(c.push([g,t[p+2]]),a=Math.min(a,t[p+2])))}let h=ac(c,a,n.height/100),d=i-h;function u(f,p,g,m,x=0){if(!m&&!x)return;let y=0,M=1/0,v=-1/0;for(let _ of l){let S=(t[_+1]-f)**2/(.06*o);y=Math.max(y,Math.abs(t[_])-S),M=Math.min(M,t[_+2]+S),v=Math.max(v,t[_+2]-S)}let b=(M+v)/2,w=(v-M)/2;for(let _ of l){let S=t[_+1]-f,E=Math.abs(S)/(S>0?p:g);if(E>=1)continue;let R=1-E*E*(3-2*E),I=.0022*m*R,D=t[_],N=t[_+2]-b;t[_]+=D*(I*Math.max(-.25,1-(D/y)**2)+.001*x*R),t[_+2]+=I*N*Math.max(-.25,1-(N/w)**2)}}u(i,.14*o,d,n.waistForm,n.waistBreadth),u(h,d,.17*o,n.hipForm)}function Yd(s,t){let e=Float32Array.from(s.base);function n(M,v){if(v===0)return;let b=s[M];for(let w=0;w<e.length;w++)e[w]+=b[w]*v}let i=Oh(t),r=t.sex/100,o=t.maturity/100,a=M=>[Math.max(0,1-M/50),1-Math.abs(M/50-1),Math.max(0,M/50-1)],l=a(t.muscle),c=a(t.fat);for(let M=0;M<2;M++){let v=M?r:1-r;for(let b=0;b<3;b++)n("form"+M+b+0,v*i[b]*(1-o)),n("form"+M+b+1,v*i[b]*o);for(let b=0;b<3;b++)for(let w=0;w<3;w++)(b!==1||w!==1)&&n("mass"+M+b+w,v*l[b]*c[w])}for(let[M,,v=1,b]of $d)if(!(M==="head"||b==="section"))for(let w of b?["l","r"]:[""]){let _=t[M+(ao(b)?w:"")];if(b==="belly"){n("relief-"+M+w,_*(_>0?.01:.006)*(1-.003*t.fat));continue}let S=M==="chestShape"?1-.88*r:1;n(M+w+(_>0?"+":"-"),Math.abs(_)*.01*v*S)}let h=(1-.009*t.fat)*(1-.2*o),d=(M,v=1)=>h*Math.max(0,(t.muscle-24)/76+t[M]*.005)*v;n("relief-ridge",(.92+.004*t.muscle)*h),n("relief-breastplate",d("pecs")*(.12+.88*r)),n("relief-rectus",d("abs",1.18)),n("relief-dorsal",d("back"));for(let M of["l","r"])n("relief-cap"+M,d("deltoid"+M)),n("relief-upper"+M,d("biceps"+M)),n("relief-lower"+M,d("forearmMuscle"+M)),n("relief-quad"+M,d("quadriceps"+M)),n("relief-shin"+M,d("calves"+M));function u(M){return new P().fromArray(e,(s.count+s.joints.indexOf(M))*3)}if(t.head){let M=u("head"),v=u("neck");for(let b=0;b<e.length;b+=3){if(e[b+1]<=v.y)continue;let w=Math.min(1,(e[b+1]-v.y)/(M.y-v.y)),_=.002*t.head*w*w*(3-2*w);e[b]+=(e[b]-M.x)*_,e[b+1]+=(e[b+1]-v.y)*_,e[b+2]+=(e[b+2]-M.z)*_}}let f=1/0,p=-1/0;for(let M=1;M<s.count*3;M+=3)f=Math.min(f,e[M]),p=Math.max(p,e[M]);let g=t.height/(100*(p-f)),m=u("pelvis");for(let M=0;M<e.length;M+=3)e[M]=(e[M]-m.x)*g,e[M+1]=(e[M+1]-f)*g,e[M+2]=(e[M+2]-m.z)*g;let x=Object.fromEntries(s.joints.map(M=>[M,u(M)]));(t.waistForm||t.hipForm||t.waistBreadth)&&Lv(s,e,x,t);let y=.94-.1*r;for(let M of["l","r"])x[M+"-upper-leg"].x*=y;return{positions:e.subarray(0,s.count*3),anchors:x}}var cc=[[{height:153,thorax:25.936,trunk:43.552,indices:[20.033,25.2925,31.6329],controls:[{fat:25.5,shoulders:15.2,hand:36.2,forearm:36.2,upperArm:36.2,chestWidth:22.8,chestDepth:6.9,chestFat:22.1,waist:13.6,pelvis:5.9,pelvisDepth:7.2,seat:-.7,torso:19,glutes:-29.7,waistBreadth:20.3,waistForm:63.5,hipForm:90.5,calvesr:26.9,calvesl:26.9,foot:53},{fat:80.7,shoulders:35.4,hand:29,forearm:29,upperArm:29,chestWidth:45.1,chestDepth:26.2,chestFat:40.7,waist:37.9,pelvis:-9.9,pelvisDepth:31.9,seat:-.5,torso:6.8,glutes:-30.2,waistBreadth:21.6,waistForm:75.4,hipForm:91,calvesr:34.6,calvesl:34.6,foot:56.2},{fat:100,shoulders:66.5,hand:15.2,forearm:15.2,upperArm:15.2,chestWidth:83.2,chestDepth:53.8,chestFat:75,waist:65.8,pelvis:29.9,pelvisDepth:87.1,seat:-.6,torso:-37,glutes:-43.4,waistBreadth:39.7,waistForm:79,hipForm:68.6,calvesr:68.3,calvesl:68.3,foot:58.2}]},{height:163,thorax:27.357,trunk:46.106,indices:[20.2699,25.5294,31.8698],controls:[{fat:17.4,shoulders:4.1,hand:37.8,forearm:37.8,upperArm:37.8,chestWidth:11.6,chestDepth:-4.8,chestFat:15.4,waist:13.4,pelvis:6.4,pelvisDepth:4.4,seat:-1,torso:7.1,glutes:-20.4,waistBreadth:24.3,waistForm:55.4,hipForm:82.1,calvesr:23.8,calvesl:23.8,foot:49.1},{fat:76.4,shoulders:21.9,hand:33.5,forearm:33.5,upperArm:33.5,chestWidth:31.4,chestDepth:19.1,chestFat:32.4,waist:33.4,pelvis:-16.1,pelvisDepth:27,seat:-.6,torso:2.4,glutes:-11,waistBreadth:24.9,waistForm:71.3,hipForm:90.7,calvesr:25.3,calvesl:25.3,foot:53.6},{fat:100,shoulders:52.8,hand:21.8,forearm:21.8,upperArm:21.8,chestWidth:66.9,chestDepth:44,chestFat:63.6,waist:58.2,pelvis:17,pelvisDepth:78.8,seat:-.8,torso:-32.3,glutes:-16.9,waistBreadth:39.5,waistForm:75.9,hipForm:68.6,calvesr:57.2,calvesl:57.2,foot:56.7}]},{height:173,thorax:28.777,trunk:48.333,indices:[20.5068,25.7663,32.1067],controls:[{fat:12.700000000000003,shoulders:-8.7,hand:39.9,forearm:39.9,upperArm:39.9,chestWidth:0,chestDepth:-11.2,chestFat:7.1,waist:12.3,pelvis:3.9,pelvisDepth:1.2,seat:-1,torso:-2.5,glutes:-9.7,waistBreadth:27.8,waistForm:49.8,hipForm:78.6,calvesr:19.7,calvesl:19.7,foot:46.2},{fat:73.3,shoulders:9.2,hand:36.3,forearm:36.3,upperArm:36.3,chestWidth:17.6,chestDepth:12.7,chestFat:23,waist:32.4,pelvis:-24.5,pelvisDepth:16.6,seat:-1.5,torso:-14.5,glutes:-2.5,waistBreadth:26.3,waistForm:67.6,hipForm:95.2,calvesr:16,calvesl:16,foot:50.3},{fat:97.5,shoulders:39.1,hand:26.1,forearm:26.1,upperArm:26.1,chestWidth:51.4,chestDepth:35.8,chestFat:52.6,waist:54.2,pelvis:6.3,pelvisDepth:66.8,seat:-1.4,torso:-42.8,glutes:-3.8,waistBreadth:39.1,waistForm:72.5,hipForm:70.5,calvesr:46.3,calvesl:46.3,foot:54}]}],[{height:165,thorax:30.117,trunk:45.958,indices:[21.32,27.6477,34.8859],controls:[{fat:58.1,shoulders:7.5,hand:10,forearm:10,upperArm:10,chestWidth:12.9,chestDepth:11.6,chestFat:19.4,waist:6,pelvis:-1.6,pelvisDepth:-2.2,seat:-1.1,torso:47.4,glutes:-40.4,waistBreadth:16.6,waistForm:41.6,hipForm:55.9,calvesr:1.3,calvesl:1.3,foot:27.5},{fat:98.9,shoulders:32,hand:-1.3,forearm:-1.3,upperArm:-1.3,chestWidth:52.4,chestDepth:36.6,chestFat:67,waist:18.3,pelvis:4.8,pelvisDepth:58.8,seat:1.6,torso:33,glutes:-66.7,waistBreadth:48.4,waistForm:33.6,hipForm:48.5,calvesr:39.1,calvesl:39.1,foot:30.7},{fat:100,shoulders:53.4,hand:-40.1,forearm:-40.1,upperArm:-40.1,chestWidth:100,chestDepth:100,chestFat:100,waist:57.9,pelvis:31.6,pelvisDepth:100,seat:68,torso:-70.2,glutes:-100,waistBreadth:100,waistForm:58.2,hipForm:33.3,calvesr:71.4,calvesl:71.4,foot:22.7}]},{height:175.5,thorax:31.759,trunk:48.458,indices:[21.3745,27.7022,34.9404],controls:[{fat:50,shoulders:-11.3,hand:10.5,forearm:10.5,upperArm:10.5,chestWidth:-.8,chestDepth:7,chestFat:11.1,waist:10,pelvis:-3.5,pelvisDepth:-10,seat:-1.9,torso:37.3,glutes:-31.8,waistBreadth:23.8,waistForm:43.1,hipForm:54.6,calvesr:-23.3,calvesl:-23.3,foot:21.8},{fat:88.5,shoulders:17.9,hand:.7,forearm:.7,upperArm:.7,chestWidth:37.6,chestDepth:30.2,chestFat:55.9,waist:21.3,pelvis:3.3,pelvisDepth:49.9,seat:-.1,torso:26.5,glutes:-49.9,waistBreadth:53.2,waistForm:35.8,hipForm:47.7,calvesr:25.4,calvesl:25.4,foot:25.4},{fat:100,shoulders:42.3,hand:-18.2,forearm:-18.2,upperArm:-18.2,chestWidth:100,chestDepth:95.6,chestFat:100,waist:57.6,pelvis:33.6,pelvisDepth:100,seat:68,torso:14.3,glutes:-59.7,waistBreadth:100,waistForm:47.8,hipForm:29.2,calvesr:66.9,calvesl:66.9,foot:29.5}]},{height:186,thorax:33.401,trunk:51.239,indices:[21.4289,27.7566,34.9948],controls:[{fat:48.7,shoulders:-32.4,hand:14.4,forearm:14.4,upperArm:14.4,chestWidth:-10.2,chestDepth:3,chestFat:5.4,waist:15.7,pelvis:-6.4,pelvisDepth:-22,seat:-2.1,torso:41,glutes:-10.2,waistBreadth:29.4,waistForm:41.6,hipForm:64.1,calvesr:-41.6,calvesl:-41.6,foot:19.7},{fat:79.7,shoulders:6.5,hand:3.2,forearm:3.2,upperArm:3.2,chestWidth:25.3,chestDepth:25.8,chestFat:46.5,waist:26.1,pelvis:2.4,pelvisDepth:39.4,seat:-.4,torso:24.8,glutes:-29.1,waistBreadth:55.6,waistForm:38.2,hipForm:52.1,calvesr:14.3,calvesl:14.3,foot:21.8},{fat:100,shoulders:30.3,hand:-13.3,forearm:-13.3,upperArm:-13.3,chestWidth:75.3,chestDepth:56,chestFat:99.9,waist:49.8,pelvis:25.1,pelvisDepth:100,seat:26.4,torso:10.2,glutes:-53.5,waistBreadth:100,waistForm:39.2,hipForm:36.7,calvesr:52.6,calvesl:52.6,foot:24.9}]}]];var lc=cc.map(s=>[s[0].height,s.at(-1).height]),Qs=(s,t,e)=>s+(t-s)*e;function kh(s,t){let[e,n,i]=cc[s],[r,o]=t<n.height?[e,n]:[n,i];return[r,o,Tt((t-r.height)/(o.height-r.height),0,1)]}function zh(s,t){let[e,n]=lc[s];if(!(t>=e&&t<=n))return null;let[i,r,o]=kh(s,t);return i.indices.map((a,l)=>Qs(a,r.indices[l],o)*(t/100)**2)}function Vh(s,t,e=null){let n=zh(s,t);if(!n)return null;let[i,r,o]=n,a=e??r;if(!(a>=i&&a<=o))return null;let[l,c,h]=kh(s,t),d=a<r?0:1,u=(a-n[d])/(n[d+1]-n[d]),f={...us(),height:t,sex:s*100,muscle:50};for(let p in l.controls[0]){let g=m=>Qs(l.controls[m][p],c.controls[m][p],h);f[p]=Qs(g(d),g(d+1),u)}return f}function hc(s,t){let e=t["l-shoulder"].y,n=e-t["l-upper-leg"].y,i=cc.map((o,a)=>{let[l,c,h]=kh(a,s.height);return Qs(l.thorax,c.thorax,h)/Qs(l.trunk,c.trunk,h)});return e+.027*(s.height/174)*(6.285/29.5)-n*Qs(i[0],i[1],s.sex/100)}var qt=(s,t,e)=>{let n=Tt((s-t)/(e-t),0,1);return n*n*(3-2*n)},zn=(s,t,e)=>s+(t-s)*e,Jd=new P(0,1,0);function Nv(s,t){let e=s.clone().sub(t).normalize(),n=new P(e.y,-e.x,0).normalize(),i=new P().crossVectors(n,e);return new Ht().setFromRotationMatrix(new ee().makeBasis(n,e,i)).invert()}var ki={arm:[[163,1316,76],[214,1037,73]],fore:[[214,1037,73],[253,808,114]],thigh:[[87,812,79],[74,389,70]],shin:[[74,389,70],[72,-6,73]]},Hh=[142.3,1345.5,64.6],Dv={arm:"upperarm",fore:"lowerarm",thigh:"thigh",shin:"calf"};function Fv(s){if(s.material?.field)return s.material.field.size+s.side;if(s.space==="forearm")return"forearmMuscle"+s.side;if(s.space==="pec")return"pecs";if(s.space==="lat")return"back";if(s.space==="wall")return"abs";if(s.label.startsWith("臀"))return"glutes"}function Uv(s,t){let{label:e,space:n,side:i}=s,r=s.material?.unit;if(r){let{joint:o}=r.parameters;return se[o]?o:o+"_"+i}return n==="subclavian"?"clavicle_"+i:n==="hip"?"thigh_"+i:n==="neck"||["颈椎","颈后肌群","舌骨"].includes(e)?"neck_01":n==="wall"||e==="腰方肌"?"spine_02":t}function Gh(s,t,e,n,i=1){let r=Math.abs(e.x),o=e.y,a=Math.sign(e.x),l=i*t.height/174,c=l*t[s]*13e-5,h=l*(t.muscle-55)*107e-6,d=c+h;if(s==="pecs")n.z+=d*qt(r,5,50)*(1-qt(r,110,167))*qt(o,1135,1208)*(1-qt(o,1280,1340));else if(s==="back")n.z-=d*qt(o,885,1050)*(1-qt(o,1160,1260))*qt(r,8,82);else if(s==="abs")n.z+=d*.58*(1-qt(r,48,95))*qt(e.z,120,162);else if(s==="glutes"){n.y+=c*(1-qt(e.z,-15,46));let u=h*qt(o,617,730)*(1-qt(o,818,945));n.z-=u*(1-qt(e.z,-15,46)),n.x+=a*u*qt(r,77,144)}}function Zd(s,t,e,n){let i=e==="r"?-1:1,r={},{shoulder:o}=s.byName["clavicle_"+e],a=new P(15.2*i,1314.7,136.5),l=new P(...Hh);l.x*=i;let c=new P(163*i,1316,76),h=l.clone().sub(a),d=o.length/h.length(),u=new Ht().setFromUnitVectors(h.normalize(),o.axis),f=o.socket.clone().divide(c.clone().sub(l));r.collar=(_,S)=>(S.copy(_).sub(a).multiplyScalar(d).applyQuaternion(u).add(o.sc),o.collar.index),r.scapula=(_,S)=>(S.copy(_).sub(c).multiply(f).add(o.head),o.blade.index);for(let[_,[S,E]]of Object.entries(ki)){let R=V=>new P(i*V[0],V[1],V[2]),I=R(S),D=R(E),N=s.byName[Dv[_]+"_"+e],C=Nv(I,D),O=I.distanceTo(D),z=t[{arm:"biceps",fore:"forearmMuscle",thigh:"quadriceps",shin:"calves"}[_]+e],F=.93*t.height/174e3,H=n?(.94+.0028*(t.muscle-55)+.0017*z)*t.height/174e3:F,B=new Ht;r[_]=(V,$,et=0)=>{$.copy(V).sub(I).applyQuaternion(C);let mt=-$.y/O;_==="fore"&&n&&$.applyQuaternion(B.setFromAxisAngle(Jd,-Nh*i*qt(mt,.05,1)));let Y=zn(H,F,et);return $.x*=Y,$.z*=Y,$.y=-mt*N.length,$.applyQuaternion(N.bind).add(N.head),N.index}}let p=s.byName["foot_"+e],g=s.byName["ball_"+e],m=new Ht().setFromAxisAngle(Jd,-i*.48),x=g.head.z-p.head.z,y=p.head.y-g.head.y,M=p.length/.138,v=(_,S)=>{S.set(_.x-72*i,_.y+6,_.z-73).applyQuaternion(m);let E=i*S.x,R=qt(S.z,20,115),I=.005*i*M;S.x=S.x*zn(79e-5,94e-5,R)*M+zn(I,g.head.x-p.head.x,R),S.y*=y/67;let D=S.z+R*(.32*Math.max(0,E-6)+.1*Math.max(0,-E-18));return S.z=D<0?D*x/134:D<118?D*x/118:x+(D-118)*(g.tail.z-g.head.z)/63,S.add(p.head),p.index};r.forefoot=_=>qt((_.z-p.head.z)/x,.84,1.2),r.foot=v,r.toe=(_,S)=>(v(_,S),g.index);let b=s.byName["hand_"+e],w=s.byName["middle_01_"+e].head.distanceTo(b.head);return r.hand=(_,S)=>(Lh(S,i,_.x,_.y,_.z).multiplyScalar(w).applyQuaternion(b.bind).add(b.head),b.index),r}function Ov(s,t,e,n){let{rig:i,base:r}=s,o=i.anchors,a=t.height/174,l=o["l-upper-leg"],c=o["l-shoulder"],h=(l.x-o["r-upper-leg"].x)/(2*ki.thigh[0][0])*1e3,d=(c.x-o["r-shoulder"].x)/(2*ki.arm[0][0])*1e3,f=(N=>zn(l.y,c.y,(N-ki.thigh[0][1])/(ki.arm[0][1]-ki.thigh[0][1])))(930),p=f+.145*a,g=1022.6,m=ki.arm[0][1],x=ki.thigh[0][1],y=hc(t,o),M=(o["head-2"].y-o.head.y)/.156,v=o["l-eye"],b=o["r-eye"],w=(v.x-b.x)/(.002*n[0]),_=(v.y+b.y)*.5,S=(v.z+b.z)*.5-(n[2]-77)*96e-5*M,E=1/0;for(let N=0;N<r.length;N+=3)Math.abs(r[N])<.025*a&&r[N+1]>o.neck.y+.015*a&&r[N+2]>o.head.z+.055*a&&(E=Math.min(E,r[N+1]));let R=Tt(E+.009*a,o.head.y-.073*a,o.head.y-.046*a),I=a*(1+t.chestDepth*.0016),D=[[670,81,l.y-.142*a,l.z,a,a],[812,80,l.y,l.z,h,a],[930,97,f,o["spine-4"].z+.049*a,a,a],[990,105,zn(f,p,60/145),o["spine-3"].z+.049*a,(a+d)/2,I],[1075,110,p,o["spine-2"].z+.047*a,d,I],[1220,102,zn(p,c.y,145/241),o["spine-1"].z+.044*a,(a+d)/2,I],[1316,76,c.y,c.z,d,.91*I],[Hh[1],76,c.y+.027*a,c.z,d,.91*I],[1380,80,o.neck.y-.016*a,o.neck.z+.007*a,.99*a,.85*a],[1422,78,R,o.head.z-.01*a,.94*w,.92*M],[n[1],77,_,S,w,.96*M],[1660,77,o.head.y+.168*M,o.head.z,.95*w,.95*M]];for(let N of D){let[C,O,z,F,,H]=N;if(N[6]=H,C<812||C>1380)continue;let[,B,V]=e[Math.round((C-e[0][0])/10)],$=1/0,et=-1/0,mt=C>=1380,Y=mt?.044*a:.62*c.x,it=mt?.011*a:.02*a;for(let Mt=0;Mt<r.length;Mt+=3)Math.abs(r[Mt+1]-z)>it||Math.abs(r[Mt])>Y||($=Math.min($,r[Mt+2]),et=Math.max(et,r[Mt+2]));if(!Number.isFinite($))continue;let ot=(mt?.004:.006+t.fat*8e-5)*a;if(C>812&&C<1316){let Mt=Math.min(H*.001,(et-$-2*ot)/(V-B));N[3]=Tt(F,$+ot+(O-B)*Mt,et-ot-(V-O)*Mt)}N[5]=Tt(1e3*(N[3]-$-ot)/(O-B),.56*a,H),N[6]=Tt(1e3*(et-N[3]-ot)/(V-O),.56*a,H)}return(N,C)=>{let O=1;for(;O<D.length-1&&N.y>D[O][0];)O++;let z=D[O-1],F=D[O],H=(N.y-z[0])/(F[0]-z[0]),B=et=>zn(z[et],F[et],H),V=N.z-B(1),$=B(2);if(N.y>x&&N.y<m){let et=N.y<g?zn(l.y,y,(N.y-x)/(g-x)):zn(y,c.y,(N.y-g)/(m-g)),mt=Math.abs(N.x),Y=qt(mt,40,113)*qt(N.z,62,112),it=qt(N.y,g,1164)*qt(N.z,112,206),ot=zn(Y,1,it)*(1-qt(mt,113,Hh[0]));$=zn($,et,ot)}C.set(N.x*B(4)*.001,$,B(3)+V*B(V>0?6:5)*.001)}}function Bv(s,t,e,n){let i=e==="r"?-1:1,r=t.byName["hand_"+e],o=r.head.distanceTo(t.byName["middle_01_"+e].head),a=[],l={},c=new P;for(let[d,u]of s.entries()){let f=u.map(([g,m,x])=>new P(g*i,m,x)),p;for(let g=1;g<f.length;g++){let m=g-1+(d===0?1:0),x=f[g-1],y=f[g].clone().sub(x),M=y.length();y.normalize();let v=t.byName[nc[d]+"_0"+(m||1)+"_"+e],b=v.head.clone(),w=v.tail.clone();m||(n(x,b),w.copy(v.head));let _=w.clone().sub(b),S=new P,E=new P;n(x,S),n(f[g],E);let R=new Ht().setFromUnitVectors(E.sub(S).normalize(),_.clone().normalize()),D=(m?v:r).index,N=o/109,C={a:x,axis:y,length:M,id:D,previous:p};C.map=(O,z,F=!1)=>{c.copy(O).sub(x);let H=c.dot(y)/M;c.addScaledVector(y,-H*M),z.set(-i*c.z,c.y,i*c.x).applyQuaternion(r.bind).applyQuaternion(R);let B=m===3?.81:1;return z.multiplyScalar((F?.85:.77)*N).add(b).addScaledVector(_,B*H),D},p&&(p.next=C),p=l["digit"+d+m]=C,a.push(C)}}return{byId:l,nearest:(d,u,f)=>{let p,g,m=1/0;for(let M of a){let v=Tt(c.copy(d).sub(M.a).dot(M.axis),0,M.length),b=c.addScaledVector(M.axis,-v).lengthSq();b<m&&(p=M,g=v/M.length,m=b)}p.map(d,u,!0);let x=g<.5?p.previous:p.next,y=.5*(1-qt(Math.min(g,1-g)*p.length,0,9));if(x&&y>0)return x.map(d,f,!0),[p.id,x.id,y];if(!p.previous&&g<.55){let M=qt(g,0,.55);return f.copy(u),n(d,u),[r.index,p.id,M]}return[p.id,p.id,0]}}}function kv(s,t,e){let{indices:n,weights:i}=s,{start:r,count:o,space:a,side:l}=t;if(a==="fore"){let h=e.byName["lowerarm_"+l],d=t.label==="桡骨"?h.radius:h.ulna;for(let u=r;u<r+o;u++)n[2*u]=d.index,i[2*u]=1,i[2*u+1]=0;return}if(t.label==="椎间盘"||t.label==="肋软骨")return;let c=new Map;for(let h=r*2;h<(r+o)*2;h++)i[h]&&c.set(n[h],(c.get(n[h])||0)+i[h]);if(c.size>1){let[h,d]=[...c].sort((f,p)=>p[1]-f[1]),u=h[1]/(h[1]+d[1]);for(let f=r;f<r+o;f++)n[2*f]=h[0],n[2*f+1]=d[0],i[2*f]=u,i[2*f+1]=1-u}}var Wh=11;function uc(s,t,e){let n=new P,i=new P,r=new P,o=new P,a=new P,{links:l}=s;for(let c=0;c<l.length;c+=Wh){let h=l[c],d=l[c+1],u=t.skinBones[l[c+2]];n.fromArray(e,h),i.fromArray(l,c+3).applyQuaternion(u.q).add(u.shift);let f=l[c+6];if(f){let p=t.skinBones[l[c+7]];a.fromArray(l,c+8),o.copy(a).applyQuaternion(p.q).add(p.shift),f>0?i.lerp(o,f):n.lerp(o,-f)}n.lerp(i,d).toArray(e,h)}for(let{profile:c,side:h,sign:d,weights:u}of s.folds){let f=t.byName[c.frame],p=t.byName[c.shaft+"_"+h],g=n.set(0,1,0).applyQuaternion(f.q),m=i.copy(p.pos).sub(p.tip).dot(g)/p.length,x=p.length*qt(m,...c.range);if(!x)continue;let[y,M,v]=c.direction;r.set(y*d,M,v).applyQuaternion(f.q).multiplyScalar(x);for(let b=0;b<u.length;b+=2){let w=u[b],_=u[b+1];e[w]+=r.x*_,e[w+1]+=r.y*_,e[w+2]+=r.z*_}}}function zv(s,t,e){let n=new P,i=new P,r=0;for(let o=0;o<t.count;o++)t.attachment[o]===255&&(n.add(i.fromArray(s,3*(t.start+o))),r++);return e(n.divideScalar(r),i,1),i}function jd(s,t,e,n){let{rig:i}=t,{points:r,base:o,weights:a,indices:l,parts:c,soft:h}=s,d=Ov(t,e,s.profile,s.eye),u={l:Zd(i,e,"l",h),r:Zd(i,e,"r",h)};for(let E of["l","r"]){let R=u[E];R.paths=Bv(s.digits,i,E,R.hand)}let f=E=>i.byName[E].index,p=new P,g=new P,m=new P,x=new P,y=new P,M=new P,v=["pelvis","spine_01","spine_02","spine_03","neck_01","head"].map(f),b=[[876,954],[951,1024],[1010,1110],[1348,1408],[1439,1484]];function w(E,R,I){R===v[5]?n.skull.fit(E,.003,qt(I,1400,1450)*(1-qt(I,1590,1640))):v.includes(R)?n.torso.fit(E,.003,1-qt(I,1260,1320)):n.limbs[R]?.fit(E,h?.002:.003)}let _=[],S=[];for(let E of c){let{start:R,count:I,side:D}=E,N=E.space==="wall"?"trunk":E.space,C=E.material?.unit?.parameters.path,O=C?.[0].frame,z=C?.at(-1).frame,F=E.space==="hip"&&(C?O.startsWith("spine_"):E.origin.some(vt=>vt.target.space==="trunk")),H=C?z==="patella":E.insertion.some(vt=>vt.target.space==="patella"),B=u[D||"l"],V=B.paths.byId[N],$=E.material?.field;E.size=Fv(E);let et=C?O==="collar":E.origin.some(vt=>vt.target.space==="collar"),mt=C?z==="collar":et||E.label==="颈阔肌",{fan:Y,fold:it}=E.material??{},ot=[];it&&S.push({profile:it,side:D,sign:D==="l"?1:-1,weights:ot});let Mt=$&&i.byName[$.part+"_"+D],gt=Y&&zv(r,E,B.arm),Nt=new Map;for(let vt=R;vt<R+I;vt++){p.fromArray(r,3*vt);let ne=Math.abs(p.x),It=p.y,bt=F&&It>=b[0][0]?"trunk":N,le=E.attachment[vt-R]/255,ge=E.baseWeight[vt-R]/255;if(it){let Gt=it.taper?4*le*qt(ne,...it.taper):1-ge;Gt>0&&le<1&&ot.push(3*vt,Gt*(1-le))}let $t,Vt,Bt=0,Me,je=0,He=0,Be=0,G=le>0;if(V)$t=V.map(p,g);else if(h&&(bt==="foot"||bt==="lowerLeg"&&It<0&&p.z>121))$t=B.foot(p,g),Vt=f("ball_"+D),Bt=B.forefoot(g),m.copy(g);else if(h&&(bt==="hand"||bt==="forearm")&&It<780)[$t,Vt,Bt]=B.paths.nearest(p,g,m);else if(B[bt])$t=B[bt](p,g);else if(bt==="patella")B.thigh(p,g),$t=i.byName["calf_"+D].knee.index;else if(bt==="upperArm"||bt==="forearm")It<864?($t=B.fore(p,g),Vt=B.hand(p,m),Bt=1-qt(It,780,864)):It>=1095?$t=B.arm(p,g):($t=B.fore(p,g),Vt=B.arm(p,m),Bt=qt(It,988,1095));else if(bt==="lowerLeg"||bt==="thighMuscle"||bt==="hip")It>665?($t=B.thigh(p,g),d(p,m),Vt=v[0],Bt=bt==="hip"?qt(It,674,825):qt(It,708,845),G=Bt>0&&Bt<1):It<66?($t=B.shin(p,g),Vt=B.foot(p,m),Bt=1-qt(It,-30,63)):H&&It>315&&It<465?($t=It<368?B.shin(p,g):B.thigh(p,g),B.thigh(p,m),Vt=i.byName["calf_"+D].knee.index,Bt=qt(It,315,368)*(1-qt(It,398,465)),Bt*=1-qt(Math.abs(Math.abs(p.x)-81),18,48),G=!0):($t=B.shin(p,g),Vt=B.thigh(p,m),Bt=qt(It,327,439));else if(d(p,g),bt==="skull")$t=v[5];else if(bt==="pelvis")$t=v[0];else if(bt==="chest")$t=v[3];else if(bt==="pecMinor"||bt==="serratus"||bt==="subclavian")$t=v[3],Vt=(bt==="subclavian"?B.collar:B.scapula)(p,m),Bt=le;else if(bt==="trunk"||bt==="neck"||bt==="trap"||bt==="lat"){let Gt=0;for(;Gt<b.length&&It>b[Gt][1];)Gt++;$t=v[Gt],Gt<b.length&&(Bt=qt(It,...b[Gt]),Vt=v[Gt+1],m.copy(g)),le&&(Me=Vt,je=Bt,Vt=((C?z==="upperarm":bt==="lat")?B.arm:mt?B.collar:B.scapula)(p,m,le),Be=E.collar[vt-R]/255,Be&&(He=B.collar(p,x)),Bt=le)}else{if(bt==="deltoid"&&et)$t=B.collar(p,g);else if(bt==="pec")$t=v[3],et&&ge&&(He=B.collar(p,x),Be=-ge),G=!0;else if(bt==="deltoid"||bt==="cuff")$t=B.scapula(p,g);else throw Error("未定义解剖绑定 "+bt);Vt=B.arm(p,m,le),Bt=le}if($){y.copy(g),Bt&&y.lerp(m,Bt),y.sub(Mt.head).applyQuaternion(Mt.inverse);let Gt=-y.y/Mt.length,fe=Tt(1-((Gt-$.center)/$.width)**2,0,1);y.y=0,y.multiplyScalar(fe*(1-qt(le,.45,1))).applyQuaternion(Mt.bind);let ft=.002*e[E.size];g.addScaledVector(y,ft),Bt&&m.addScaledVector(y,ft)}if(G){let Gt=E.size;Gt&&!$&&Gh(Gt,e,p,g,1-ge),Y&&m.lerp(gt,1-Bt*Bt),bt==="hip"&&Gt&&Gh(Gt,e,p,m),w(g,$t,It),w(m,Vt,It),Y&&Bt>0&&Bt<1&&(y.copy(g).lerp(m,Bt),w(M.copy(y),$t,It),M.sub(y).multiplyScalar(4*Bt*(1-Bt)),g.add(M),m.add(M)),H&&n.limbs[f("thigh_"+D)].fit(m,.002),_.push(3*vt,Bt,Vt,m.x,m.y,m.z,Be,He,x.x,x.y,x.z),Vt=Me,Bt=je}else Bt>0&&g.lerp(m,Bt);let ke=Bt>.5?Vt:$t;Nt.set(ke,(Nt.get(ke)||0)+1),l[vt*2]=ke,l[vt*2+1]=Bt>.5?$t:Vt??$t,a[vt*2]=Math.max(Bt,1-Bt),a[vt*2+1]=Math.min(Bt,1-Bt),E.size&&!G&&!$&&bt!=="forearm"&&Gh(E.size,e,p,g,1-ge),V||bt==="hand"?It>758&&n.palms[D].fit(g,h?.001:.002,qt(It,758,784)):G||w(g,ke,It),g.toArray(o,3*vt)}let pe=Array.from(Nt).sort((vt,ne)=>ne[1]-vt[1])[0][0];E.joint=Uv(E,i.skinBones[pe].name),h||kv(s,E,i)}s.links=Float32Array.from(_),h&&(s.folds=S)}function Kd(s,t){let[e,n,i,r]=t.basis.map(o=>new P().fromArray(s,3*(t.start+o)));return n.sub(e),i.sub(e),r.sub(e),new Lt().set(n.x,i.x,r.x,n.y,i.y,r.y,n.z,i.z,r.z)}function Qd(s,t,e){let n=new P,i=new P,r=new Float32Array(3*s.muscleVertex.length),o=e.parts.filter(a=>a.field).map(a=>{let l=a.anchors.map(({bone:c,start:h,count:d})=>{let u=Kd(t.points,c).invert(),f=new Float32Array(3*d);for(let p=h;p<h+d;p++){let g=3*(a.start+s.muscleVertex[p]),m=3*(c.start+s.boneVertex[p]);n.fromArray(e.points,g).sub(i.fromArray(t.points,m)).applyMatrix3(u).toArray(f,3*(p-h))}return{bone:c,start:h,count:d,offsets:f}});return{part:a,anchors:l}});return(a,l=t.mesh.geometry.attributes.position.array)=>{for(let{part:c,anchors:h}of o){for(let{bone:f,start:p,count:g,offsets:m}of h){let x=Kd(l,f);for(let y=p;y<p+g;y++){let M=3*(c.start+s.muscleVertex[y]),v=3*(f.start+s.boneVertex[y]);n.fromArray(m,3*(y-p)).applyMatrix3(x).add(i.fromArray(l,v)).sub(i.fromArray(a,M)).toArray(r,3*y)}}let{start:d,count:u}=c.field;for(let f=d;f<d+u;f++){let p=3*(c.start+s.sample[f]),g=3*s.handle[f],m=s.influence[f]/255;a[p]+=m*r[g],a[p+1]+=m*r[g+1],a[p+2]+=m*r[g+2]}}}}function tp(s){let t=[],e=new Map;for(let n of s)for(let i of n.paired?["l","r"]:[""]){let r={l:"左",r:"右"}[i]??"",o={...n,side:i,title:r+n.label};e.set(o.id+i,o),t.push(o)}for(let n of t){let i=o=>{let a=e.get(o.target+n.side)??e.get(o.target);if(!a)throw Error("图谱关联缺失 "+n.id);return{...o,target:a}};n.origin=n.origin.map(i),n.insertion=n.insertion.map(i);let r=[...n.origin,...n.insertion];n.anchors=(n.anchors??[]).map(({id:o,start:a,count:l})=>{let c=r.find(h=>h.target.id===o)?.target;if(!c?.basis)throw Error("无效骨面绑定 "+o);return{bone:c,start:a,count:l}})}return t}var er={above:{anterior:["腹外斜肌","腹内斜肌"],posterior:["腹内斜肌","腹横肌"]},below:{anterior:["腹外斜肌","腹内斜肌","腹横肌"],posterior:[]},contains:"腹直肌",midline:"腹白线"},{above:fc,below:Vv,contains:Xh,midline:Gv}=er,cA=new Set([Xh,Gv,...fc.anterior,...fc.posterior,...Vv.anterior]),tr=(s,t)=>({name:"显露"+s,target:s,hide:t}),ln={all:{name:"全部层次",hide:[]},minor:tr("胸小肌",["胸大肌"]),rectus:tr(Xh,fc.anterior),internal:tr("腹内斜肌",["腹外斜肌"]),transverse:tr("腹横肌",[...fc.anterior,Xh]),neck:tr("胸锁乳突肌",["颈阔肌"]),dorsal:tr("菱形肌",["斜方肌","背阔肌"])};var dc={biceps:{joint:"lowerarm",drive:{elbowCurl:.76,armLoad:.42},slack:1.1,shorten:.46,field:{part:"upperarm",size:"elbowFlexor",center:.56,width:.32,facing:1}},triceps:{joint:"lowerarm",drive:{bias:.25,elbowCurl:-.24,armLoad:-.61},slack:1,shorten:.22,field:{part:"upperarm",size:"triceps",center:.48,width:.34,facing:-1}},deltoid:{joint:"upperarm",drive:{armLever:.78,armLift:.54},slack:.5,shorten:.21,field:{part:"upperarm",size:"deltoid",center:.15,width:.23,facing:0}},quadriceps:{joint:"calf",drive:{bias:.13,kneeBend:.42,legLoad:.26,stance:.16,kneeSupport:1.75},slack:1.4,shorten:.19,field:{part:"thigh",size:"kneeExtensor",center:.57,width:.4,facing:1}},hamstrings:{joint:"calf",drive:{kneeCurl:.76,legLoad:-.27,kneeOpposite:.65},slack:1.5,shorten:.2,field:{part:"thigh",size:"hamstrings",center:.5,width:.34,facing:-1}},calves:{joint:"foot",drive:{bias:.13,plantar:.8,kneeCurl:-.24,stance:.12,ankleSupport:1.35},slack:2.3,shorten:.26,field:{part:"calf",size:"gastrocnemius",center:.32,width:.28,facing:-1}},pectoral:{joint:"upperarm",drive:{swing:.56,adduction:.32,inward:.2},slack:.65,shorten:.14},latissimus:{joint:"upperarm",drive:{swing:-.54,adduction:.4,inward:.2},slack:.72,shorten:.13},scapularLift:{joint:"clavicle",drive:{shrug:.7,armLift:.34},slack:.5,shorten:.11},retraction:{joint:"clavicle",drive:{protract:-.6},slack:.44,shorten:.12},protraction:{joint:"clavicle",drive:{protract:.65,armLift:.46},slack:.55,shorten:.1},outwardCuff:{joint:"upperarm",drive:{inward:-.66,armLever:.12},slack:.7,shorten:.13},inwardCuff:{joint:"upperarm",drive:{inward:.68,armLever:.1},slack:.6,shorten:.12},abduction:{joint:"upperarm",drive:{armLever:.62},slack:.85,shorten:.12},abdominals:{joint:"spine_02",drive:{bend:.85},slack:.72,shorten:.15},oblique:{joint:"spine_02",drive:{bend:.34,twist:-.52,lean:.48},slack:.64,shorten:.12},gluteal:{joint:"thigh",drive:{hip:-.68},slack:.94,shorten:.19},hipAbduct:{joint:"thigh",drive:{hipSide:.8,stance:.23},slack:.86,shorten:.14},hipFlex:{joint:"thigh",drive:{hip:.5},slack:1.2,shorten:.16},hipAdduct:{joint:"thigh",drive:{hipSide:-.86},slack:.8,shorten:.12},dorsiflex:{joint:"foot",drive:{ankle:-1},slack:1.5,shorten:.14},plantarFlex:{joint:"foot",drive:{plantar:.73,stance:.12,ankleSupport:1.3},slack:2,shorten:.16},pronate:{joint:"lowerarm",drive:{pronation:.48},slack:.8,shorten:.13},supinate:{joint:"lowerarm",drive:{pronation:-.48},slack:.8,shorten:.13},neckFlex:{joint:"neck_01",drive:{neck:.54,neckTurn:.38},slack:.6,shorten:.09}},hn=(s,t=s)=>(e,n,i)=>({frame:s,anchor:t,x:e,y:n,z:i}),Le=hn("upperarm"),fs=hn("radius","lowerarm"),nr=hn("ulna","lowerarm"),Ue=hn("blade","upperarm"),mc=hn("collar","upperarm"),ti=hn("spine_03"),qh=hn("spine_02"),np=hn("neck_01"),ip=hn("head"),vn=hn("pelvis","thigh"),Ze=hn("thigh"),zi=hn("calf"),$h=hn("patella","calf"),sp=hn("foot"),Mn=(s,t=.5)=>({frame:s,depthShare:t}),Se=(s=0,t=.5)=>({arc:s,depthShare:t}),pc=new Map;function Ct(s,t,e,n,i){if(!Object.hasOwn(dc,t))throw Error("Unknown motor "+t);let r={...dc[t],...i,path:n},o=e.frame?e:{...e,fixed:n[0].frame,frame:n.at(-1).frame},a=r.field?.part===o.frame?r.field:void 0,l=typeof s=="number"?"FJ"+s+"M":s;if(pc.has(l))throw Error("Duplicate muscle assignment "+l);pc.set(l,{id:l,motor:t,route:o,parameters:r,field:a})}var gc=Mn("upperarm"),ir=Mn("lowerarm"),Vn=Mn("thigh"),xc=Mn("calf"),rp=fs(.02,-.11,.045),Yh=nr(0,0,-.085),op=Mn("upperarm",.9);Ct(1478,"biceps",op,[Ue(-.055,.05,.06),Le(0,-.5,.11),rp]);Ct(1512,"biceps",op,[Ue(-.105,.045,.09),Le(-.025,-.5,.11),rp]);Ct(1486,"biceps",gc,[Le(0,-.46,.05),nr(0,-.08,.04)],{slack:.6});Ct(1487,"biceps",ir,[Le(.07,-.77,.04),Le(.09,-.94,.03),fs(.065,-.89,.05)],{slack:1.2});Ct(1477,"triceps",gc,[Le(.045,-.34,-.055),Yh]);Ct(1480,"triceps",gc,[Le(.01,-.54,-.05),Yh]);Ct(1479,"triceps",gc,[Ue(-.1,-.04,-.09),Le(0,-.5,-.105),Yh]);Ct(1485,"triceps",ir,[Le(.08,-.97,-.04),nr(.025,-.16,-.06)]);var Jh=Le(.085,-.52,0);Ct(1467,"deltoid",{...Se(.18,.9),depthFit:.61},[Ue(.09,.105,0),Jh],{gain:{forward2:-.4}});Ct(1468,"deltoid",Se(.18),[mc(-.105,.095,.115),Jh]);Ct(1513,"deltoid",Se(.18),[Ue(-.18,.075,-.135),Jh],{gain:{forward2:-.55}});var ap=$h(0,.02,.115);Ct(1441,"quadriceps",Vn,[Ze(.04,-.29,.05),ap]);Ct(1442,"quadriceps",Vn,[Ze(.08,-.23,.02),$h(.05,.02,.11)]);Ct(1443,"quadriceps",Vn,[Ze(-.035,-.37,.05),$h(-.03,.02,.11)]);Ct(1433,"quadriceps",Vn,[vn(0,.1,.08),Ze(0,-.48,.12),ap]);var Zh=[vn(-.055,-.055,-.105),Ze(0,-.48,-.12)];Ct(1395,"hamstrings",Vn,[...Zh,zi(.09,-.11,-.024)]);Ct(1435,"hamstrings",Vn,[...Zh,zi(-.058,-.113,.036)]);Ct(1436,"hamstrings",Vn,[...Zh,Ze(-.085,-.86,-.065),zi(-.029,-.21,.037)]);Ct(1444,"hamstrings",Vn,[Ze(.02,-.42,-.055),zi(.055,-.07,-.055)],{slack:1});var jh=sp(0,-.3,-.33);Ct(1394,"calves",xc,[Ze(.05,-.936,-.07),zi(.035,-.42,-.105),jh]);Ct(1397,"calves",xc,[Ze(-.05,-.936,-.07),zi(-.035,-.42,-.105),jh]);Ct(1437,"plantarFlex",xc,[zi(0,-.14,-.045),jh]);Ct(1439,"dorsiflex",xc,[zi(.04,-.16,.065),sp(0,-.12,.48)]);Ct(1418,"gluteal",Mn("pelvis",.66),[vn(-.08,.14,-.17),Ze(.08,-.23,-.07)]);Ct(1419,"hipAbduct",Mn("pelvis"),[vn(.04,.26,-.03),Ze(.12,-.04,-.04)]);Ct(1420,"hipAbduct",Mn("pelvis"),[vn(.015,.21,.01),Ze(.11,-.025,-.025)]);var cp=[vn(-.07,.065,.055),Ze(0,-.15,-.025)];Ct(1422,"hipFlex",Mn("pelvis"),[vn(.04,.26,.06),...cp]);Ct(1431,"hipFlex",Mn("pelvis"),[qh(.35,.38,.52),...cp]);Ct(1401,"hipAdduct",Vn,[vn(-.16,-.05,.1),Ze(-.035,-.42,.03)]);Ct(1402,"hipAdduct",Vn,[vn(-.17,-.04,.13),Ze(-.025,-.54,.05)]);Ct(1403,"hipAdduct",Vn,[vn(-.16,-.11,.01),Ze(-.055,-.86,.025)]);var lp=fs(.052,-.45,.045);Ct(1474,"pronate",ir,[Le(-.07,-.96,.01),lp]);Ct(1516,"pronate",ir,[nr(-.035,-.1,-.012),lp]);Ct(1503,"pronate",ir,[nr(-.02,-.805,-.025),fs(.025,-.85,.02),fs(-.015,-.88,.038)]);Ct(1505,"supinate",ir,[Le(.055,-.99,-.05),nr(0,-.06,-.02),fs(.06,-.14,-.04),fs(.055,-.165,.015)]);var Kh=Le(.025,-.18,.065);Ct(1447,"pectoral",Se(.055,.74),[mc(-.42,.085,.17),Kh]);Ct(1446,"pectoral",Se(.045,.74),[ti(.42,.42,.82),Kh]);Ct(1464,"pectoral",Se(.045,.74),[ti(.22,.96,.82),Kh]);Ct("FMA13359","latissimus",Se(.03,.7),[qh(.52,.31,-.67),Le(-.03,-.16,-.05)]);Ct(1500,"outwardCuff",Se(.085),[Ue(-.41,-.06,-.2),Le(.09,-.055,-.075)]);Ct(1508,"outwardCuff",Se(.085),[Ue(-.27,-.2,-.18),Le(.085,-.09,-.065)]);Ct(1504,"inwardCuff",Se(.085),[Ue(-.36,-.18,-.12),Le(-.015,-.08,.085)]);Ct(1507,"inwardCuff",Se(.085),[Ue(-.29,-.41,-.245),Ue(-.11,-.19,-.125),Le(-.02,-.16,0)]);Ct(1506,"abduction",Se(.085),[Ue(-.34,.06,-.14),Le(.102,-.015,0)]);Ct(1456,"protraction",Se(0,.72),[ti(.61,.96,.62),Ue(-.15,0,.05)]);Ct(1459,"protraction",Se(0,.72),[ti(.84,.6,.38),Ue(-.34,-.22,-.2)]);Ct(1520,"scapularLift",Se(),[ti(.06,.78,-.19),Ue(-.2,.03,-.2)]);Ct(1554,"scapularLift",Se(),[ti(.04,1.8,-.2),Ue(-.09,.1,-.1)]);Ct(1532,"scapularLift",Se(),[np(.28,.36,.13),Ue(-.42,.04,-.18)]);Ct(1521,"scapularLift",Se(),[ip(.08,-.28,-.32),mc(-.24,.11,0)]);Ct(1536,"retraction",Se(),[ti(.04,1.65,-.18),Ue(-.43,-.25,-.24)]);Ct(1537,"retraction",Se(),[np(.04,.02,-.18),Ue(-.43,-.12,-.21)]);Ct("FMA13378","abdominals",Mn("spine_02",.68),[vn(-.14,-.03,.2),qh(.49,.47,1.58),ti(.25,.92,.88)]);Ct(1452,"oblique",Mn("spine_02",.68),[vn(-.1,.06,.2),ti(.86,.71,.39)]);Ct("FMA13893","oblique",Mn("spine_02",.68),[vn(.055,.08,.04),ti(.4,.66,.72)],{drive:{bend:.34,twist:.52,lean:.48}});Ct("FJ1573","neckFlex",Se(),[ip(.31,.02,-.06),mc(-.54,.11,.22)]);var sr=[...pc.values()],co=s=>({peers:s,steps:8,strainPasses:4}),hp={steps:9,reach:2},Hv={hip:{...co("pelvic"),bones:["髋骨","股骨","骶骨"]},thighMuscle:{...co("pelvic"),bones:["股骨","髌骨"]},lowerLeg:{...co("crural"),bones:["胫骨","腓骨"]},upperArm:{...co("arm"),bones:["肱骨"]},forearm:{...co("arm"),bones:["尺骨","桡骨"]},deltoid:{...hp,peers:"cap",against:["upperArm","cuff","pec"],bones:["肱骨","肩胛骨","锁骨"],clearance:65e-5,rolling:"cap",footprint:{radius:2.5,fringe:.1}},pec:{reach:2,peers:"pectoral",against:["pecMinor"],bones:["肱骨"],rolling:"pectoral"},cuff:{peers:"cuff",bones:["肱骨"]},trap:{bones:["肩胛骨"]},wall:{peers:"abdomen",sharedSheath:er.contains}},up=[{cover:"deltoid",deep:"cuff",frame:"blade"},{cover:"deltoid",deep:"upperArm",frame:"upperarm"},{cover:"pec",deep:"pecMinor",frame:"spine_03"},{cover:"trap",deep:"cuff",frame:"blade"},{cover:"lat",deep:"serratus",frame:"spine_03"},{cover:"臀大肌",deep:"臀中肌",frame:"pelvis"},{cover:"股直肌",deep:"股中间肌",frame:"thigh"},{cover:"腓肠肌",deep:"比目鱼肌",frame:"calf"},{cover:"deltoid",deep:"pec",slack:.009},{cover:"deltoid",deep:"deltoid",slack:.005},{cover:"pec",deep:"pec",slack:.005},{cover:"肱二头肌",deep:"肱二头肌",slack:.004},{cover:"腓肠肌",deep:"腓肠肌",slack:.005}],fp=[{frame:"spine_03",cover:["斜方肌"],deep:["菱形肌","颈后肌群","竖脊肌群"]}],Wv={臀中肌:{ratio:[194.5/154.18,289.16/158.49]},臀小肌:{ratio:[49.32/84.55,75.83/93.32]},髂腰肌:{ratio:[1,366.67/288.18]},臀大肌:{section:{bone:"thigh",delta:[31.47-21.6,44.03-19.41],width:.06,gain:.6,limit:.28}}},ep={frame:"spine_03",shaft:"upperarm",direction:[-.048,.06,.01],range:[-.1,.62]},Xv={FJ1488M:{support:.35},FJ1573:hp,FMA13359:{fan:!0,fold:{...ep,taper:[95,138]}},FJ1507M:{fold:ep},FJ1446M:{fan:!0},FJ1447M:{fan:!0},FJ1464M:{fan:!0}};function dp(s){let t=pc.get(s.id),e=Hv[s.space],n=s.attachment.includes(255)&&s.attachment.some(i=>i<255);return{steps:5,reach:1,clearance:35e-5,elasticity:t?1:.3,...e,...Xv[s.id],unit:t,span:n,field:t?.field,reference:Wv[s.label],damping:t?.route.arc?.78:.025}}function pp(s,t,e,n){let{start:i,count:r}=s,o=i+r,a=new Float32Array(r).fill(1/0),l=[];for(let h=i;h<o;h++)n[h]||(a[h-i]=0,l.push(h));let c=.009;for(let h=0;h<l.length;h++){let d=l[h],u=d*3;for(let f=e.start[d];f<e.start[d+1];f++){let p=e.adjacent[f],g=p*3,m=a[d-i]+Math.hypot(t[u]-t[g],t[u+1]-t[g+1],t[u+2]-t[g+2]);m>=c||Math.fround(m)>=a[p-i]||(a[p-i]=m,l.push(p))}}for(let h=i;h<o;h++){let d=a[h-i]/c;d<1&&n[h]&&(n[h]=Math.min(n[h],.16+.84*d*(2-d)))}}function mp(s,t,e,n){let[i,r]=s.ends;if(i.length&&r.length)return;let o=c=>t[3*c]*e.x+t[3*c+1]*e.y+t[3*c+2]*e.z,a=1/0,l=-1/0;for(let c=s.start;c<s.start+s.count;c++){let h=o(c);a=Math.min(a,h),l=Math.max(l,h)}for(let c=s.start;c<s.start+s.count;c++){let h=(o(c)-a)/(l-a),d=Math.min(i.length?1:h,r.length?1:1-h);n[c]*=Math.min(1,Math.max(.005,(d-.14)/.14))}}var yc=class{constructor(t,{start:e,adjacent:n}){let i=this.restBend=new Float32Array(e.length-1),r=this.lengths=new Float32Array(n.length);for(let o=0;o+1<e.length;o++){let a=o*3,l=0,c=0,h=0;for(let d=e[o];d<e[o+1];d++){let u=n[d]*3;l+=t[u]-t[a],c+=t[u+1]-t[a+1],h+=t[u+2]-t[a+2],r[d]=Math.sqrt((t[a]-t[u])**2+(t[a+1]-t[u+1])**2+(t[a+2]-t[u+2])**2)}i[o]=Math.sqrt(l*l+c*c+h*h)}}project(t,e,{free:n,delta:i,start:r,adjacent:o},a){for(let l of t){let c=a*l.material.elasticity,h=l.start+l.count;for(let d=l.start;d<h;d++){let u=d*3,f=n[d];if(!f)continue;let p=0,g=0,m=0,x=0,y=0,M=0,v=0;for(let R=r[d];R<r[d+1];R++){let I=o[R],D=3*I,N=e[D]-e[u],C=e[D+1]-e[u+1],O=e[D+2]-e[u+2];y+=N,M+=C,v+=O;let z=N*N+C*C+O*O,F=this.lengths[R],H=F*F;if(z<1e-14||z>=.65**2*H&&z<=1.35**2*H)continue;let B=1-(z>H?1.35:.65)*F/Math.sqrt(z),V=2*f/(f+n[I]);p+=V*B*N,g+=V*B*C,m+=V*B*O,x+=Math.min(1,Math.abs(B)*5)}let b=c*f/(.55*(r[d+1]-r[d])+.45*x||1),w=r[d+1]-r[d],_=Math.sqrt(y*y+M*M+v*v),S=this.restBend[d]*1.1+1e-4*w,E=_>S?.48*c*f*(1-S/_)/w:0;i[u]=p*b+y*E,i[u+1]=g*b+M*E,i[u+2]=m*b+v*E}for(let d=l.start;d<h;d++)if(n[d]){let u=d*3;e[u]+=i[u],e[u+1]+=i[u+1],e[u+2]+=i[u+2]}}}};function qv(s,t,e,n){let i=[];for(let r of s)for(let o=r.start;o<r.start+r.count;o++){let a=16,l=-1,c=o*3;for(let h of t)if(!(r===h||n&&h.start<r.start))for(let d=h.start;d<h.start+h.count;d++){let u=3*d,f=(e[c]-e[u])**2+(e[c+1]-e[u+1])**2+(e[c+2]-e[u+2])**2;f<a&&(a=f,l=d)}l>=0&&i.push(o,l)}return Uint32Array.from(i)}var _c=class{constructor(t,e){this.groups=[],this.sum=new Float32Array(e.length),this.weights=new Float32Array(e.length/3);let n=new Set;for(let i of["l","r"])for(let r of up){let o=h=>t.filter(d=>d.side===i&&(d.space===h||d.label===h)),a=o(r.cover),l=o(r.deep);if(!a.length||!l.length)throw Error("Unknown interface "+r.cover+" / "+r.deep);let c=qv(a,l,e,r.cover===r.deep);if(c.length){for(let h of c)n.add(h);this.groups.push({rule:r,side:i,pairs:c})}}this.vertices=Uint32Array.from(n)}bind(t,e){let n=new P,i=new P;for(let r of this.groups){let{pairs:o,side:a,rule:l}=r;l.frame&&(r.inverse=Bi(e,l.frame,a).q.clone().invert()),r.ref=new Float32Array(o.length*2);for(let c=0;c<o.length;c+=2){n.fromArray(t,o[c]*3).sub(i.fromArray(t,o[c+1]*3));let h=n.length();l.frame&&n.normalize().applyQuaternion(r.inverse).toArray(r.ref,2*c),r.ref[2*c+3]=h}}}project(t,e,n){let{weights:i,sum:r,vertices:o}=this,a=new P,l=new P,c=new P;for(let h of o)i[h]=0,r[3*h]=r[3*h+1]=r[3*h+2]=0;for(let{pairs:h,rule:d,ref:u,side:f}of this.groups){let p=d.frame&&Bi(n,d.frame,f);for(let g=0;g<h.length;g+=2){let m=h[g],x=h[g+1],y=3*m,M=3*x,v=p?0:e[x],b=e[m]+v,w=u[2*g+3];if(!b||w<1e-4)continue;i[m]++,v&&i[x]++,a.fromArray(t,y).sub(l.fromArray(t,M));let _;if(p){c.fromArray(u,2*g).applyQuaternion(p.q);let S=a.dot(c),E=Math.sqrt(Math.max(0,a.lengthSq()-S*S));if(_=Math.min(.002,Math.min(.001,w*.25)-S)*Math.min(1,Math.max(0,(.028-E)/.014)),_<=0)continue}else{let S=a.length();if(S<=w+d.slack)continue;c.copy(a).multiplyScalar(-1/S),_=Math.min(.002,S-w-d.slack)}c.multiplyScalar(.65*_/b),r[y]+=e[m]*c.x,r[y+1]+=e[m]*c.y,r[y+2]+=e[m]*c.z,r[M]-=v*c.x,r[M+1]-=v*c.y,r[M+2]-=v*c.z}}for(let h of o)if(i[h]){let d=3*h;t[d]+=r[d]/i[h],t[d+1]+=r[d+1]/i[h],t[d+2]+=r[d+2]/i[h]}}};function Mc(s,t){let e=0,n=0,i=0,r=0;function o(a,l,c){let h=s[a]*(s[l+1]*s[c+2]-s[l+2]*s[c+1])+s[a+1]*(s[l+2]*s[c]-s[l]*s[c+2])+s[a+2]*(s[l]*s[c+1]-s[l+1]*s[c]);n+=h*(s[a]+s[l]+s[c]),i+=h*(s[a+1]+s[l+1]+s[c+1]),r+=h*(s[a+2]+s[l+2]+s[c+2]),e+=h}for(let a=0;a<t.length;a+=4){let l=3*t[a],c=3*t[a+1],h=3*t[a+2],d=3*t[a+3];o(l,c,h),o(l,h,d)}return new P(n,i,r).multiplyScalar(.25/e)}var rr=(s,t,e)=>(t.x-s.x)*(e.z-s.z)-(e.x-s.x)*(t.z-s.z);function bc(s){if(s.length<3)return s;s.sort((e,n)=>e.x-n.x||e.z-n.z);let t=e=>{let n=[];for(let i of e){for(;n.length>=2&&rr(n.at(-2),n.at(-1),i)<=0;)n.pop();n.push(i)}return n.pop(),n};return[...t(s),...t(s.reverse())]}function $v(s){let t=bc(s),e=new P,n=0;for(let i=1;i<t.length-1;i++){let r=t[0],o=t[i],a=t[i+1],l=rr(r,o,a);e.addScaledVector(r,l).addScaledVector(o,l).addScaledVector(a,l),n+=l}return n>1e-5?e.divideScalar(n*3):null}function Yv(s,t,e,n){let{foot_l:i,foot_r:r}=s,o=t.clone().setY(0);if(!i&&!r)return null;if(!i||!r)return{[i?"l":"r"]:{point:o,share:1}};let a=i.clone().sub(r),l=a.lengthSq(),c=l>1e-10?Tt(o.clone().sub(r).dot(a)/l,0,1):.5,h=r.clone().lerp(i,c);for(let d=0;d<e.length;d++){let y=function(M,v,b){if(b<=0)return;let w=x[M]??={share:0,point:new P};w.point.addScaledVector(v,b),w.share+=b},u=e[d],f=e[(d+1)%e.length],p=rr(h,u,f);if(p<1e-12)continue;let g=rr(h,o,f)/p,m=rr(h,u,o)/p;if(Math.min(g,m,1-g-m)<-1e-8)continue;let x={};y("l",i,c*(1-g-m)),y("r",r,(1-c)*(1-g-m)),y(n.l.includes(u)?"l":"r",u,g),y(n.l.includes(f)?"l":"r",f,m);for(let M of Object.values(x))M.point.divideScalar(M.share);return x}return null}function Sc(s,t,e,n=!1){let i=[],r={l:[],r:[]},o=1/0;for(let f=1;f<s.length;f+=3)o=Math.min(o,s[f]);let a=n?o:0,l=0;for(let f=0;f<s.length;f+=3){if(Math.abs(s[f+1]-a)>.012)continue;let p=new P(s[f],0,s[f+2]);i.push(p);let g=e.bones[e.indices[4*f/3]][0];/^(foot|ball)_/.test(g)?r[g.at(-1)].push(p):l++}let c=bc(i),h=c.length>=3&&c.every((f,p)=>rr(f,c[(p+1)%c.length],t)>=0),d={};if(!l)for(let f of Ge){let p=$v(r[f]);p&&(d["foot_"+f]=p)}let u=h&&!l&&o>=a-.009&&Ge.every(f=>!r[f].length||d["foot_"+f]);return{polygon:c,inside:h,center:t,feet:d,reactions:u?Yv(d,t,c,r):null}}function gp(s,t,e=.5){let{feet:n}=s.balance,i=Object.keys(n);if(!i.length||s.pinError>.008||s.geometry.boundingBox.min.y<-.01)return"请先让脚底贴地，并检查手脚固定点。";if(i.length<2&&e!==.5)return"双脚触地后可以调节左右承重。";let r=i.length===2?n.foot_r.clone().lerp(n.foot_l,e):n[i[0]],{rig:o}=s,a=t.pose.pins,l={...t,pose:structuredClone(t.pose)};for(let f of i)l.pose.pins[f]??=o.pin(f);let c=()=>r.clone().sub(s.balance.center).setY(0),d=c().length(),u;for(let f=0;f<8&&d>.002;f++){let p=c().multiplyScalar(1.18).clampLength(0,.09),{root:g,pins:m}=l.pose;g[0]=Tt(g[0]+p.x,-30,30),g[2]=Tt(g[2]+p.z,-30,30);for(let y of i){let M=y.at(-1),v=o.byName["thigh_"+M],b=o.byName["calf_"+M],[w,_,S]=m[y].point,E=v.pos.x+p.x-w,R=v.pos.z+p.z-S,I=v.pos.y-_-Math.sqrt(Math.max(0,(v.length+b.length)**2-E*E-R*R));g[1]=Math.min(g[1],o.byName.pelvis.pos.y-I)}s.update(l);let x=c().length();if(s.pinError>.006||s.geometry.boundingBox.min.y<-.008||x>=d)break;d=x,u=structuredClone(l.pose)}return u&&(t.pose={...u,pins:a}),s.update(t),d<.003?u?"重心投影已移至支撑位置。":"已在支撑位置附近。":u?"已靠近支撑位置，进一步移动会超出关节范围。":"当前约束下无法继续移动。"}function vc({pos:s,length:t,flexionAxis:e},n,i){return((s.z-n.z)*e.x+(n.x-s.x)*e.z)*i/t}function yi(s,t){return s.clone().invert().multiply(t)}function xp(s,t=null){let e={},{pelvis:n,spine_03:i,neck_01:r}=s.byName,[o,a]=ls(r.name,yi(i.frame,r.frame)),l=yi(n.frame,i.frame),c=Math.hypot(l.x,l.y,l.z),h=c?2*Math.atan2(c,Math.abs(l.w))*Math.sign(l.w)/c:0;for(let d of Ge){let u=d==="l"?1:-1,f=V=>s.byName[V+"_"+d],p=f("upperarm"),g=f("lowerarm"),m=f("thigh"),x=f("calf"),y=f("foot"),{blade:M,collar:v}=f("clavicle").shoulder,b=new P(u,0,0).applyQuaternion(yi(i.frame,v.q)),w=yi(M.q,p.frame),_=new P(0,-1,0).applyQuaternion(w),S=Math.max(0,new P(0,-1,0).applyQuaternion(yi(i.frame,p.frame)).z),E=new P(0,-1,0).applyQuaternion(yi(n.frame,m.frame)),R=Math.hypot(E.x,E.z),I=R<.05&&E.y<0?1:Math.atan2(R,-E.y)/Math.max(R,.05),[D,N]=ls(g.name,yi(p.frame,g.frame)),[C]=ls(x.name,yi(m.frame,x.frame)),[O]=ls(y.name,yi(x.frame,y.frame)),z=(p.tip.y-p.pos.y)/p.length,F=t?.[d],H=F?vc(x,F.point,F.share):0,B=F?vc(y,F.point,F.share):0;e[d]={bias:1,stance:F?.share??0,elbowCurl:Math.sin(.5*D),pronation:-N,armLoad:vc(g,g.tip,-1),kneeCurl:Math.sin(.5*C),kneeBend:Math.sin(C),legLoad:vc(x,x.tip,-1),hip:E.z*I,hipSide:u*E.x*I,ankle:O,plantar:Math.sin(O),kneeSupport:Math.max(0,H),kneeOpposite:Math.max(0,-H),ankleSupport:Math.max(0,-B),armLever:Math.hypot(p.tip.x-p.pos.x,p.tip.z-p.pos.z)/p.length,armLift:(z+1)/2,swing:_.z,adduction:Math.max(0,-u*_.x),forward2:S*S,inward:-u*2*w.w*w.y,shrug:b.y,protract:b.z,bend:h*l.x,twist:u*h*l.y,lean:-u*h*l.z,neck:o,neckTurn:-u*a}}return e}var Jv=Object.entries(dc).filter(([,s])=>s.field).map(([s,t])=>{let e=sr.filter(n=>n.motor===s&&n.field).map(n=>n.id);if(!e.length)throw Error("Empty muscle field "+s);return{muscle:s,drivers:e,...t.field}});function yp(s,t,e,n){let i=[];for(let r of Ge)for(let{muscle:o,drivers:a,part:l,center:c,width:h,facing:d}of Jv){let u=s.byName[l+"_"+r],f=[],p=new P;for(let x=0;x<t.count;x++){let y=0;for(let S=4*x;S<4*x+4;S++)t.indices[S]===u.index&&(y+=t.weights[S]/255);if(y<.02)continue;p.fromArray(e,x*3).sub(u.head).applyQuaternion(u.inverse);let M=-p.y/u.length,v=Tt(1-((M-c)/h)**2,0,1)**2;if(!v)continue;p.y=0;let b=p.length(),w=d?p.z*d:p.x*(r==="l"?1:-1),_=y*v*Tt(.28+.9*w/Math.max(.001,b),0,1);p.applyQuaternion(u.bind).multiplyScalar(_),f.push(x*3,p.x,p.y,p.z)}let g=(.55+.007*n.muscle)*(1-.005*n.fat),m=(d?new P(0,0,d):new P(r==="l"?1:-1,0,0)).applyQuaternion(u.bind);i.push({delta:Float32Array.from(f),side:r,muscle:o,drivers:a,normal:m,strength:g})}return i}function _p(s,t,e,n){t.set(s);for(let{delta:i,side:r,drivers:o,normal:a,strength:l}of e){let c=0,h=0;for(let d of o){let{width:u,depth:f}=n[r][d].stretch;c+=u-1,h+=f-u}if(!(!c&&!h)){c*=l/o.length,h*=l/o.length;for(let d=0;d<i.length;d+=4){let u=i[d];if(t[u]+=c*i[d+1],t[u+1]+=c*i[d+2],t[u+2]+=c*i[d+3],h){let f=h*(a.x*i[d+1]+a.y*i[d+2]+a.z*i[d+3]);t[u]+=f*a.x,t[u+1]+=f*a.y,t[u+2]+=f*a.z}}}}}var Qh=class{constructor(t,e,n){this.bone=t,this.axis=new P;let i=new P,r=[];for(let o=0;o<e.count;o++){if(e.indices[4*o]!==t.index)continue;i.fromArray(n,3*o).sub(t.head).applyQuaternion(t.inverse);let a=-i.y/t.length,l=Tt((e.weights[4*o]-120)/120,0,1)*Tt((a-.08)/.18,0,1)*Tt((.91-a)/.14,0,1);l>0&&r.push(3*o,Math.hypot(i.x,i.z)*.94,.56*l)}this.samples=Float32Array.from(r)}contact(t){let{bone:e,samples:n,axis:i}=this,{x:r,y:o,z:a}=i.copy(e.tip).sub(e.pos).normalize();for(let l=0;l<n.length;l+=3){let c=n[l],h=n[l+1],d=t[c]-e.pos.x,u=t[c+1]-e.pos.y,f=t[c+2]-e.pos.z,p=r*d+o*u+a*f,g=d-p*r,m=u-p*o,x=f-p*a,y=g*g+m*m+x*x;if(y>=h*h||y<1e-12)continue;let M=(h/Math.sqrt(y)-1)*n[l+2];t[c]+=M*g,t[c+1]+=M*m,t[c+2]+=M*x}}},or=class{constructor(t,e,n,i){let r=[],o=new Uint8Array(t.count);for(let c=0;c<t.count;c++){let h=t.bones[t.indices[4*c]][0];o[c]=/^(upperarm|lowerarm|thigh|calf|clavicle|spine|pelvis|foot|ball)/.test(h)}function a(c,h){if(!o[c]||!o[h])return;let d=c*3,u=h*3,f=Math.hypot(n[d]-n[u],n[d+1]-n[u+1],n[d+2]-n[u+2]);r.push(d,u,f*1.24+6e-4)}for(let c=0;c<e.length;c+=4)a(e[c],e[c+1]);let l=t.quads;for(let c=0;c<l.length;c+=4)a(l[c],l[c+2]),a(l[c+1],l[c+3]);this.links=Float32Array.from(r),this.contacts=i.bones.filter(c=>/^(upperarm|lowerarm|thigh|calf)_/.test(c.name)).map(c=>new Qh(c,t,n));for(let c of Ge){let{shoulder:h}=i.byName["clavicle_"+c];h.bind(n,i.byName.spine_03),this.contacts.push(h)}for(let c of i.knees)c.knee.bind(c,n),this.contacts.push(c.knee)}project(t){let e=this.links;for(let n=0;n<8;n++){let i=n%2?-3:3;for(let r=n%2?e.length-3:0;r>=0&&r<e.length;r+=i){let o=e[r],a=e[r+1],l=e[r+2],c=t[a]-t[o],h=t[a+1]-t[o+1],d=t[a+2]-t[o+2],u=c*c+h*h+d*d;if(u<=l*l)continue;let f=.42*(1-l/Math.sqrt(u));t[o]+=f*c,t[o+1]+=f*h,t[o+2]+=f*d,t[a]-=f*c,t[a+1]-=f*h,t[a+2]-=f*d}for(let r of this.contacts)r.contact(t)}}};function Mp(s,t,e,{indices:n,weights:i,stride:r}){let o=hc(t,s.anchors),{spine_01:a,spine_02:l,spine_03:c}=s.byName,h=t.height/174,d=f=>Math.min(1,Math.max(0,f)),u=f=>f*f*(3-2*f);for(let f=0,p=0;f<e.length;f+=3,p+=r){let g=d(((e[f+1]-o)/h+.1)/.14),m=d(Math.abs(e[f])/(.115*h)),x=d(.5+(e[f+2]-s.anchors["spine-2"].z)/(.07*h)),y=u(g)*u(m)*x;if(!y)continue;let M=p,v=0;for(let b=p;b<p+r&&i[b];b++){let w=n[b],_=i[b];(w===a.index||w===l.index)&&(v+=_*y,_*=1-y),_&&(n[M]=w,i[M++]=_)}if(v){if(M===p+r)throw Error("胸廓蒙皮权重超出容量");n[M]=c.index,i[M++]=v,M<p+r&&(i[M]=0)}}}function wc(s,t,e,n,i){let r=new Uint8Array(t.length/3*(i+2)),o=new Float32Array(r.length),a=new P;for(let l=0;l<e.length;l+=i){let c=l+2*l/i;for(let h=l;h<l+i&&n[h];h++){let d=s.skinBones[e[h]],u=n[h];if(!d.swing){r[c]=d.index,o[c++]=u;continue}a.fromArray(t,3*l/i).sub(d.head).applyQuaternion(d.inverse);let f=-a.y/d.length,p=Math.max(0,Math.min(1,d.name.startsWith("upper")?(f-.04)/.62:(f-.06)/.87)),g=p*p*(3-2*p);r[c]=g>.5?d.index:d.swing.index,o[c++]=u*Math.max(g,1-g),g>0&&g<1&&(r[c]=g>.5?d.swing.index:d.index,o[c++]=u*Math.min(g,1-g))}}return{indices:r,weights:o,stride:i+2}}function cr(s,t={data:new Float32Array(s.length*8)}){let e=t.data;for(let r of s){let{x:o,y:a,z:l,w:c}=r.q,{x:h,y:d,z:u}=r.shift,f=r.index*8;e[f]=o,e[f+1]=a,e[f+2]=l,e[f+3]=c,e[f+4]=.5*(h*c+d*l-u*a),e[f+5]=.5*(d*c+u*o-h*l),e[f+6]=.5*(u*c+h*a-d*o),e[f+7]=-.5*(h*o+d*a+u*l)}let n=s.filter(r=>r.swing?.fade);function i(r,o){if(o===n.length)return{data:r};let a=n[o],{index:l,fade:c}=a.swing,h=r.slice();return h.copyWithin(l*8,a.index*8,a.index*8+8),{index:l,fade:c,base:i(r,o+1),full:i(h,o+1)}}return t.variants=n.length?i(e,0):null,t}function vp(s,t,e,n,i,r,o,a){let l=n[a]*8,c=s[o],h=s[o+1],d=s[o+2],u=0,f=0,p=0,g=0,m=0,x=0,y=0,M=0,v=0,b=0,w=0,_=0,S=0;for(let C=a;C<a+r;C++){let O=i[C];if(O===0)break;v+=O;let z=n[C]*8;if(C!==a){let F=e[z],H=e[z+1],B=e[z+2],V=e[z+3],$=F*e[l]+H*e[l+1]+B*e[l+2]+V*e[l+3],et=Math.abs($)/.18;if(et<1){let mt=O*(1-et*et*(3-2*et)),Y=e[z+4],it=e[z+5],ot=e[z+6],Mt=e[z+7],gt=H*d-B*h,Nt=B*c-F*d,pe=F*h-H*c;w+=mt*(V*gt+H*pe-B*Nt+V*Y-Mt*F+H*ot-B*it),_+=mt*(V*Nt+B*gt-F*pe+V*it-Mt*H+B*Y-F*ot),S+=mt*(V*pe+F*Nt-H*gt+V*ot-Mt*B+F*it-H*Y),b+=mt,O-=mt}$<0&&(O=-O)}u+=e[z]*O,f+=e[z+1]*O,p+=e[z+2]*O,g+=e[z+3]*O,m+=e[z+4]*O,x+=e[z+5]*O,y+=e[z+6]*O,M+=e[z+7]*O}let E=b?2/v:0,R=(2-E*b)/(u*u+f*f+p*p+g*g),I=f*d-p*h,D=p*c-u*d,N=u*h-f*c;t[o]=c+R*(g*I+f*N-p*D+g*m-M*u+f*y-p*x)+E*w,t[o+1]=h+R*(g*D+p*I-u*N+g*x-M*f+p*m-u*y)+E*_,t[o+2]=d+R*(g*N+u*D-f*I+g*y-M*p+u*x-f*m)+E*S}function ds(s,t,{data:e,variants:n},i,r,o=4){function a(l,c,h){if(l.data)return vp(s,t,l.data,i,r,o,c,h);a(l.base,c,h);for(let d=h;d<h+o&&r[d];d++){if(i[d]!==l.index)continue;let u=t[c],f=t[c+1],p=t[c+2];a(l.full,c,h),t[c]=u+l.fade*(t[c]-u),t[c+1]=f+l.fade*(t[c+1]-f),t[c+2]=p+l.fade*(t[c+2]-p);break}}for(let l=0,c=0;l<s.length;l+=3,c+=o)n?a(n,l,c):vp(s,t,e,i,r,o,l,c)}function tu(s,t){let e=new Rn;return e.setIndex(new ue(t,1)),e.setAttribute("position",new ue(s,3).setUsage(qs)),e.setAttribute("normal",new ue(new Float32Array(s.length),3).setUsage(qs)),e.boundingBox=new rn,e.boundingSphere=new Ri,e}function eu(s,t=s.index.array){let{position:e,normal:n}=s.attributes,i=e.array,r=n.array,o=t;r.fill(0);for(let f=0;f<o.length;f+=3){let p=o[f]*3,g=o[f+1]*3,m=o[f+2]*3,x=i[g]-i[p],y=i[g+1]-i[p+1],M=i[g+2]-i[p+2],v=i[m]-i[p],b=i[m+1]-i[p+1],w=i[m+2]-i[p+2],_=y*w-M*b,S=M*v-x*w,E=x*b-y*v;r[p]+=_,r[p+1]+=S,r[p+2]+=E,r[g]+=_,r[g+1]+=S,r[g+2]+=E,r[m]+=_,r[m+1]+=S,r[m+2]+=E}let a=1/0,l=1/0,c=1/0,h=-1/0,d=-1/0,u=-1/0;for(let f=0;f<i.length;f+=3){let p=r[f],g=r[f+1],m=r[f+2],x=1/(Math.sqrt(p*p+g*g+m*m)||1);r[f]=p*x,r[f+1]=g*x,r[f+2]=m*x,a=Math.min(a,i[f]),l=Math.min(l,i[f+1]),c=Math.min(c,i[f+2]),h=Math.max(h,i[f]),d=Math.max(d,i[f+1]),u=Math.max(u,i[f+2])}s.boundingBox.min.set(a,l,c),s.boundingBox.max.set(h,d,u),s.boundingBox.getBoundingSphere(s.boundingSphere),e.needsUpdate=n.needsUpdate=!0}var ar=class{constructor(t,e){this.count=t,this.quads=e;let n=this.valence=new Uint8Array(t),i=new Uint32Array(e.length),r=new Map,o=[],a=this.faceCount=e.length/4;for(let c=0;c<e.length;c++){let h=e[c],d=e[(c&-4)+(c+1&3)],u=h<d?h*t+d:d*t+h;if(n[h]++,r.has(u)){let f=r.get(u);o[4*f+3]=t+(c>>2),i[c]=t+a+f}else{let f=o.length/4;r.set(u,f),o.push(h,d,t+(c>>2),0),i[c]=t+a+f}}if(o.length!==e.length*2||o.some((c,h)=>h%4===3&&!c))throw Error("表面必须由封闭的四边形组成");this.edges=Uint32Array.from(o);let l=new Uint32Array(e.length*6);for(let c=0;c<e.length;c++){let h=t+(c>>2);l.set([e[c],i[c],h,e[c],h,i[(c&-4)+(c+3&3)]],6*c)}this.output=new Float32Array(3*(t+a+r.size)),this.geom=tu(this.output,l)}interpolate(t,e){let{count:n,faceCount:i,quads:r,edges:o,valence:a}=this;e.fill(0,0,3*n);for(let l=0,c=n*3;l<r.length;l+=4,c+=3){let h=r[l]*3,d=r[l+1]*3,u=r[l+2]*3,f=r[l+3]*3;for(let p=0;p<3;p++){let g=.25*(t[h+p]+t[d+p]+t[u+p]+t[f+p]);e[c+p]=g,e[h+p]+=g+t[d+p],e[d+p]+=g+t[u+p],e[u+p]+=g+t[f+p],e[f+p]+=g+t[h+p]}}for(let l=0;l<n;l++){let c=a[l],h=1/(c*c),d=1-2/c;for(let u=l*3;u<l*3+3;u++)e[u]=h*e[u]+d*t[u]}for(let l=0,c=(n+i)*3;l<o.length;l+=4,c+=3){let h=o[l]*3,d=o[l+1]*3,u=o[l+2]*3,f=o[l+3]*3;for(let p=0;p<3;p++)e[c+p]=.25*(t[h+p]+t[d+p]+e[u+p]+e[f+p])}}update(t){this.interpolate(t,this.output),eu(this.geom)}};function Zv(s){let t=an(s);if(!t)return{head:1,neck_01:2,spine_03:4,spine_02:8,spine_01:8,pelvis:16}[s];let e=se[s].digit,n=s.slice(0,-2),i=e?6+e:{clavicle:0,upperarm:1,lowerarm:2,hand:3,thigh:4,calf:5,foot:6,ball:6}[n];if(i===void 0)throw Error("Missing tissue region "+s);return 1<<(t==="l"?5:17)+i}function bp(s,t){let{count:e,quads:n,edges:i,output:r}=s.surface,{indices:o,weights:a,bones:l}=s.data,c=s.rig.skinBones.map(M=>M.name&&Zv(M.name));for(let M of s.rig.bones)M.swing&&(c[M.swing.index]=c[M.index]);let h=new Uint32Array(r.length/3),d=new Uint32Array(e);for(let M=0;M<e;M++){let v=4*M;for(let w=v;w<v+4&&a[w];w++)(w===v||a[w]>=.1)&&(h[M]|=c[o[w]]);let b=l[o[v]][0];!Kn(b)&&!/^(foot|ball)_/.test(b)&&(d[M]=h[M])}let u=e;for(let M=0;M<n.length;M+=4)h[u++]=h[n[M]]|h[n[M+1]]|h[n[M+2]]|h[n[M+3]];for(let M=0;M<i.length;M+=4)h[u++]=h[i[M]]|h[i[M+1]];let f=new Uint32Array(t.base.length/3),{links:p,binding:g}=t,m=g.stride+2,x=new Uint8Array(f.length*m),y=new Float32Array(x.length);for(let M=0,v=0;M<f.length;M++){let b=p[v]===3*M,w=b?p[v+1]:0,_=b?p[v+6]:0,S=(R,I,D)=>{I<=0||(x[D]=R,y[D]=I,I>=.1&&(f[M]|=c[R]))},E=m*M;for(let R=0;R<g.stride;R++){let I=g.stride*M+R,D=g.weights[I];if(!D)break;S(g.indices[I],D*(1-w)*(1+Math.min(0,_)),E+R)}b&&(S(p[v+2],w*(1-Math.max(0,_)),E+g.stride),S(p[v+7],_>0?w*_:-(1-w)*_,E+g.stride+1),v+=Wh)}return{skin:h,drive:d,muscle:f,frames:x,shares:y,stride:m}}var Ac=class{constructor(t,e,n,i){this.regions=e,this.offset=i.map((r,o)=>r-n[o]),this.inverse=t.skinBones.map(r=>r.q.clone().invert())}apply(t,e){let{frames:n,shares:i,stride:r}=this.regions,o=new ee,a=new Lt,l=new P,c=t.skinBones.map((h,d)=>(o.makeRotationFromQuaternion(h.q.clone().multiply(this.inverse[d])),a.setFromMatrix4(o).elements.slice()));for(let h of t.bones)if(h.swing?.fade){let{fade:d,index:u}=h.swing,f=c[u],p=c[h.index];for(let g=0;g<9;g++)f[g]+=d*(p[g]-f[g])}for(let h=0,d=0;h<e.length;h+=3,d+=r){let u=this.offset[h],f=this.offset[h+1],p=this.offset[h+2];if(u||f||p){l.set(0,0,0);for(let g=d;g<d+r;g++){let m=i[g];if(!m)continue;let x=c[n[g]];l.x+=m*(x[0]*u+x[3]*f+x[6]*p),l.y+=m*(x[1]*u+x[4]*f+x[7]*p),l.z+=m*(x[2]*u+x[5]*f+x[8]*p)}e[h]+=l.x,e[h+1]+=l.y,e[h+2]+=l.z}}}};var Sp=(s,t,e)=>(s*73856093^t*19349663^e*83492791)&65535,lr=s=>Math.floor(s/.02),wp=s=>36e-6+.2*Math.max(0,s-225e-6),Tc=class{constructor(t){this.head=new Int32Array(65536),this.plane=new Float32Array(t/3*4)}reference(t,e,n,i,r){this.free=r,this.regions=i,this.skin=t,this.muscle=e,this.patch=(.16*n/174)**2}bind(t,e,n){let{head:i}=this,r=n.attributes.position.array,o=this.next??=new Int32Array(r.length/3);i.fill(-1);for(let a=0;a<r.length;a+=3){let l=Sp(lr(r[a]),lr(r[a+1]),lr(r[a+2]));o[a/3]=i[l],i[l]=a}this.sample(t,e,n)}sample(t,e,n){let{head:i,next:r,plane:o,skin:a,muscle:l,patch:c,regions:h}=this,d=n.attributes.position.array,u=n.attributes.normal.array,f=[];for(let p of t)for(let g=p.start;g<p.start+p.count;g++){if(!this.free[g])continue;let m=e[3*g],x=e[3*g+1],y=e[3*g+2],M=lr(m),v=lr(x),b=lr(y),w=p.material.reach;f.length=0;let _=(w*.02)**2,S=_,E=_;for(let F=M-w;F<=M+w;F++)for(let H=v-w;H<=v+w;H++)for(let B=b-w;B<=b+w;B++)for(let V=i[Sp(F,H,B)];V!==-1;V=r[V/3]){let $=m-d[V],et=x-d[V+1],mt=y-d[V+2],Y=$*$+et*et+mt*mt;if(Y>=E||!(h.muscle[g]&h.skin[V/3]))continue;let it=(l[3*g]-a[V])**2+(l[3*g+1]-a[V+1])**2+(l[3*g+2]-a[V+2])**2,ot=Y+.1*Math.max(0,it-c);ot<E&&(f.push(V,ot),ot<S&&(S=ot,E=Math.min(_,S+wp(S))))}let R=4*g;if(o[R+3]=1/0,S>=_)continue;let I=wp(S),D=0,N=0,C=0,O=0,z=0;for(let F=0;F<f.length;F+=2){let H=f[F],B=f[F+1]-S;if(B>=I)continue;let V=(1-B/I)**2;D+=u[H]*V,N+=u[H+1]*V,C+=u[H+2]*V,O+=V*((m-d[H])*u[H]+(x-d[H+1])*u[H+1]+(y-d[H+2])*u[H+2]),z+=V}O/=z,!(S>.015**2&&O<0)&&(D/=z,N/=z,C/=z,o[R]=D,o[R+1]=N,o[R+2]=C,o[R+3]=m*D+x*N+y*C-Math.min(w>1?.018:.003,O+.0015))}}project(t,e,n){let i=this.plane;for(let r of t)for(let o=r.start;o<r.start+r.count;o++){let a=o*3,l=o*4,c=e[a]*i[l]+e[a+1]*i[l+1]+e[a+2]*i[l+2]-i[l+3];if(c<=0||!n[o])continue;let h=c*n[o];e[a]-=h*i[l],e[a+1]-=h*i[l+1],e[a+2]-=h*i[l+2]}}};function hr(s,t,e,n,i,r){let o=s[i]-s[n],a=s[i+1]-s[n+1],l=s[i+2]-s[n+2],c=s[r]-s[n],h=s[r+1]-s[n+1],d=s[r+2]-s[n+2],u=a*d-l*h,f=l*c-o*d,p=o*h-a*c,g=s[t]-s[n],m=s[t+1]-s[n+1],x=s[t+2]-s[n+2],y=s[e]-s[t],M=s[e+1]-s[t+1],v=s[e+2]-s[t+2],b=g*u+m*f+x*p,w=-(y*u+M*f+v*p);if(b*(w-b)<=0)return 0;let _=m*v-x*M,S=x*y-g*v,E=g*M-m*y,R=(_*c+S*h+E*d)/w;if(R<0||R>1)return 0;let I=-(_*o+S*a+E*l)/w;return I<0||R+I>1?0:Math.min(Math.abs(b),Math.abs(w-b))/Math.sqrt(u*u+f*f+p*p)}var Ec=class{constructor(t,e){this.faces=e;let n=Math.max(...t.map(i=>i.faceEnd-i.faceStart));this.order=new Uint32Array(n),this.bounds=new Float32Array(n*6)}mark(t,e,n){let{faces:i,bounds:r}=this,o=t.faceStart*3,a=t.faceEnd-t.faceStart,l=this.order.subarray(0,a);for(let h=0;h<a;h++){let d=o+3*h,u=3*i[d],f=3*i[d+1],p=3*i[d+2];l[h]=6*h;for(let g=0;g<3;g++)r[6*h+g]=Math.min(e[u+g],e[f+g],e[p+g]),r[6*h+g+3]=Math.max(e[u+g],e[f+g],e[p+g])}l.sort((h,d)=>r[h+1]-r[d+1]);let c=0;for(let h=0;h<a;h++){let d=l[h],u=o+d/2,f=i[u],p=i[u+1],g=i[u+2];for(let m=h+1;m<a;m++){let x=l[m];if(r[x+1]>r[d+4])break;if(r[x]>r[d+3]||r[d]>r[x+3]||r[x+2]>r[d+5]||r[d+2]>r[x+5])continue;let y=o+x/2,M=i[y],v=i[y+1],b=i[y+2];if(f===M||f===v||f===b||p===M||p===v||p===b||g===M||g===v||g===b)continue;let w=Math.max(hr(e,3*f,3*p,3*M,3*v,3*b),hr(e,3*p,3*g,3*M,3*v,3*b),hr(e,3*g,3*f,3*M,3*v,3*b),hr(e,3*M,3*v,3*f,3*p,3*g),hr(e,3*v,3*b,3*f,3*p,3*g),hr(e,3*b,3*M,3*f,3*p,3*g));if(!w)continue;c++;let _=Math.min(1,w/6e-4);for(let S of[f,p,g,M,v,b])n[S]=Math.max(n[S],_)}}return c}};var Rc=class{constructor(t,e,n){this.faces=e;let i=this.order=Uint32Array.from({length:t.faceEnd-t.faceStart},(a,l)=>3*(l+t.faceStart)),r=this.nodes=[];function o(a,l){let c=r.length,h={begin:a,end:l,left:0,right:0,x0:0,x1:0,y0:0,y1:0,z0:0,z1:0};if(r.push(h),l-a>8){let d=(g,m)=>n[3*e[g]+m]+n[3*e[g+1]+m]+n[3*e[g+2]+m],u=0,f=-1;for(let g=0;g<3;g++){let m=1/0,x=-1/0;for(let y=a;y<l;y++){let M=d(i[y],g);m=Math.min(m,M),x=Math.max(x,M)}x-m>f&&(u=g,f=x-m)}i.subarray(a,l).sort((g,m)=>d(g,u)-d(m,u));let p=a+l>>1;h.left=o(a,p),h.right=o(p,l)}return c}o(0,i.length),this.query=new P,this.triangle=new wn,this.point=new P,this.offset=new P,this.stack=new Int32Array(64),this.candidates=new Float64Array(4*i.length)}refit(t){this.v=t;let{nodes:e,faces:n,order:i}=this;for(let r=e.length-1;r>=0;r--){let o=e[r];if(o.left){let a=e[o.left],l=e[o.right];o.x0=Math.min(a.x0,l.x0),o.x1=Math.max(a.x1,l.x1),o.y0=Math.min(a.y0,l.y0),o.y1=Math.max(a.y1,l.y1),o.z0=Math.min(a.z0,l.z0),o.z1=Math.max(a.z1,l.z1)}else{let a=1/0,l=1/0,c=1/0,h=-1/0,d=-1/0,u=-1/0;for(let f=o.begin;f<o.end;f++)for(let p=i[f];p<i[f]+3;p++){let g=n[p]*3,m=t[g],x=t[g+1],y=t[g+2];a=Math.min(a,m),h=Math.max(h,m),l=Math.min(l,x),d=Math.max(d,x),c=Math.min(c,y),u=Math.max(u,y)}o.x0=a,o.x1=h,o.y0=l,o.y1=d,o.z0=c,o.z1=u}}}faceAt(t){let{faces:e,triangle:n,v:i}=this;return n.a.fromArray(i,3*e[t]),n.b.fromArray(i,3*e[t+1]),n.c.fromArray(i,3*e[t+2]),n}nearest(t,e,n,i){let{stack:r,nodes:o,order:a,query:l,point:c}=this;l.set(t,e,n);let h=-1,d=0,u=1,f=1/0,p=1/0;for(r[0]=0;u;){let g=o[r[--u]];if(!(nu(g,t,e,n)>p)){if(g.left){let m=nu(o[g.left],t,e,n),x=nu(o[g.right],t,e,n);r[u++]=m<x?g.right:g.left,r[u++]=m<x?g.left:g.right;continue}for(let m=g.begin;m<g.end;m++){let x=a[m];this.faceAt(x).closestPointToPoint(l,c).sub(l);let y=c.lengthSq();y<p&&(y<f&&(f=y,h=x,p=i?(1.64*Math.sqrt(y)+55e-5)**2:y),i&&(i[d++]=y,i[d++]=c.x,i[d++]=c.y,i[d++]=c.z))}}}return{face:h,best:f,limit:p,count:d}}anchor(t,e,n,i){let{face:r}=this.nearest(t,e,n),o=this.faceAt(r);if(o.closestPointToPoint(this.query,this.point),!o.getBarycoord(this.point,i))throw Error("Degenerate attachment triangle");return r}exit(t,e,n,i){let{candidates:r,offset:o}=this,{count:a,best:l,limit:c}=this.nearest(t,e,n,r);if(o.set(0,0,0),!a||!l)return o;let h=0;for(let f=0;f<a;f+=4){if(r[f]>=c)continue;let p=((c-r[f])/(c-l))**2;h+=p,o.x+=p*r[f+1],o.y+=p*r[f+2],o.z+=p*r[f+3]}let d=Math.sqrt(l),u=Math.min(.004,d+i*d/(d+7e-5));return o.multiplyScalar(u/(h*Math.max(d,o.length()/h)))}};function nu(s,t,e,n){let i=Math.max(s.x0-t,0,t-s.x1),r=Math.max(s.y0-e,0,e-s.y1),o=Math.max(s.z0-n,0,n-s.z1);return i*i+r*r+o*o}var ei=.004,jv=.001;function Kv(s,t){if(s===t)return-1;if(!s.soft)return+t.supports.has(s);if(s.side!==t.side)return 0;let e=t.material;return e.peers&&e.peers===s.material.peers||e.against?.includes(s.space)?1:s.material.against?.includes(t.space)?-1:0}function iu(s,t){let e=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=s.start*3;l<(s.start+s.count)*3;l+=3)e=Math.min(e,t[l]),r=Math.max(r,t[l]),n=Math.min(n,t[l+1]),o=Math.max(o,t[l+1]),i=Math.min(i,t[l+2]),a=Math.max(a,t[l+2]);return{x0:e,y0:n,z0:i,x1:r,y1:o,z1:a}}var Cc=class{constructor(t,e,n,i){this.faces=e,this.boneFaces=n.mesh.geometry.index.array,this.coefficients=new Float64Array(10*Math.max(...[...n.parts,...i.parts].map(r=>r.faceEnd-r.faceStart))),this.head=new Int32Array(2048),this.next=new Int32Array(16384),this.face=new Int32Array(16384),this.sheets=[],this.local=new Float32Array(i.base.length);for(let r of t){let o=r.material,a=r.supports=new Set(r.anchors.map(l=>l.bone));for(let{target:l}of[...r.origin,...r.insertion])l.soft||a.add(l);if(o.bones)for(let l of n.parts)(!l.side||l.side===r.side)&&o.bones.includes(l.label)&&a.add(l)}this.moving=t,this.obstacles=[...t,...n.parts].map(r=>({part:r,priority:Int8Array.from(t,o=>Kv(r,o)),surface:new Rc(r,r.soft?e:this.boneFaces,r.soft?i.points:n.points)})),this.weights=new Float32Array(i.base.length/3);for(let r of["l","r"])for(let o of fp){let a=l=>t.filter(c=>c.side===r&&l.includes(c.label));this.sheets.push({frame:o.frame,cover:a(o.cover),deep:a(o.deep)})}}bindSheaths(t,e){let n=new Map,i=new P;for(let r of t){let o=r.material.sharedSheath;if(!o||o===r.label)continue;let a=t.find(h=>h.label===o&&h.side===r.side);if(!a)throw Error("Missing sheath support "+r.title);let{surface:l}=this.obstacles.find(h=>h.part===a);l.v!==e&&l.refit(e);let c=[];for(let h=0;h<r.count;h++){let d=r.sheath[h]/255*(1-r.baseWeight[h]/255);if(!d)continue;let u=3*(r.start+h),f=l.anchor(e[u],e[u+1],e[u+2],i);for(let p=0;p<3;p++){let g=d*i.getComponent(p);g>0&&c.push(u,3*(this.faces[f+p]-a.start),g)}}c.length&&(n.has(a)||n.set(a,{driver:a,base:new Float32Array(3*a.count),layers:[]}),n.get(a).layers.push({part:r,links:Float32Array.from(c)}))}return[...n.values()]}index(t,e,n,i=this.faces){let{x0:r,y0:o,x1:a,y1:l}=n,c=this.coefficients,h=this.width=1+Math.floor((a-r)/ei),d=h*(1+Math.floor((l-o)/ei));d>this.head.length&&(this.head=new Int32Array(d)),this.head.fill(-1,0,d);let u=0;for(let f=t.faceStart*3;f<t.faceEnd*3;f+=3){let p=i[f]*3,g=i[f+1]*3,m=i[f+2]*3,x=e[g]-e[p],y=e[g+1]-e[p+1],M=e[m]-e[p],v=e[m+1]-e[p+1],b=x*v-y*M;if(Math.abs(b)<1e-14)continue;let w=e[g+2]-e[p+2],_=e[m+2]-e[p+2],S=10*(f/3-t.faceStart);c[S]=e[p],c[S+1]=e[p+1],c[S+2]=e[p+2],c[S+3]=v/b,c[S+4]=-M/b,c[S+5]=-y/b,c[S+6]=x/b,c[S+7]=w,c[S+8]=_,c[S+9]=Math.sign(b);let E=Math.floor((Math.min(e[p],e[g],e[m])-r)/ei),R=Math.floor((Math.max(e[p],e[g],e[m])-r)/ei),I=Math.floor((Math.min(e[p+1],e[g+1],e[m+1])-o)/ei),D=Math.floor((Math.max(e[p+1],e[g+1],e[m+1])-o)/ei);for(let N=I;N<=D;N++)for(let C=E;C<=R;C++){if(u===this.next.length){let z=new Int32Array(2*u),F=new Int32Array(2*u);z.set(this.next),F.set(this.face),this.next=z,this.face=F}let O=N*h+C;this.next[u]=this.head[O],this.face[u]=S,this.head[O]=u++}}}push(t,e,n,i,r,o,a,l,c){let{head:h,next:d,face:u,width:f,coefficients:p}=this,g=c?jv:0,m=n.x0+g,x=n.y0+g,y=n.z0+g,M=n.x1-g,v=n.y1-g,b=n.z1-g;for(let w=t.start;w<t.start+t.count;w++){let _=w*3,S=e[_],E=e[_+1],R=e[_+2];if(!i[w]||S<m||S>M||E<x||E>v||R<y||R>b)continue;let I=Math.floor((S-n.x0)/ei)+f*Math.floor((E-n.y0)/ei),D=0;for(let z=h[I];z!==-1;z=d[z]){let F=u[z],H=S-p[F]+1e-10,B=E-p[F+1]+2e-10,V=H*p[F+3]+B*p[F+4];if(V<0||V>1)continue;let $=H*p[F+5]+B*p[F+6];if($<0||V+$>1)continue;let et=p[F+2]+V*p[F+7]+$*p[F+8]-R;if(c&&Math.abs(et)<=g){D=0;break}et>0&&(D+=p[F+9])}if(!D)continue;o.v||o.refit(a);let N=o.exit(S,E,R,l);if(c){let z=N.length();if(z<=g)continue;N.multiplyScalar(Math.min(1,(z-g)/g))}let C=N.lengthSq();if(!C)continue;let O=C/(this.weights[w]+C);this.weights[w]+=C,r[_]+=O*(N.x-r[_]),r[_+1]+=O*(N.y-r[_+1]),r[_+2]+=O*(N.z-r[_+2])}}orderSheets(t,e,n,i){let r=this.local,o=new P;for(let{frame:a,cover:l,deep:c}of this.sheets){let h=t.byName[a].q,d=h.clone().invert();for(let u of[...l,...c])for(let f=3*u.start;f<3*(u.start+u.count);f+=3)o.fromArray(e,f).applyQuaternion(d).toArray(r,f);for(let u of c)n.fill(1/0,u.start,u.start+u.count);for(let u of l){let f=iu(u,r);this.index(u,r,f);let{head:p,next:g,face:m,width:x,coefficients:y}=this;for(let M of c)for(let v=M.start;v<M.start+M.count;v++){let b=r[v*3],w=r[v*3+1];if(b<f.x0||b>f.x1||w<f.y0||w>f.y1)continue;let _=Math.floor((b-f.x0)/ei)+x*Math.floor((w-f.y0)/ei);for(let S=p[_];S!==-1;S=g[S]){let E=m[S],R=b-y[E],I=w-y[E+1],D=R*y[E+3]+I*y[E+4],N=R*y[E+5]+I*y[E+6];D<0||N<0||D+N>1||(n[v]=Math.min(n[v],y[E+2]+D*y[E+7]+N*y[E+8]))}}}o.set(0,0,1).applyQuaternion(h);for(let u of c)for(let f=u.start;f<u.start+u.count;f++){if(!i[f]||!Number.isFinite(n[f]))continue;let p=u.material.span?u.attachment[f-u.start]/255:.5,g=n[f]-r[f*3+2];if(g>.014)continue;let m=Math.min(.009,g+.003)*Math.min(1,12*p,12*(1-p));m<=0||(e[3*f]+=m*o.x,e[3*f+1]+=m*o.y,e[3*f+2]+=m*o.z)}}}project(t,e,n,i,r,o){this.weights.fill(0);let a=[];for(let l of r)a[l.slot]=iu(l,t);for(let{part:l,surface:c,priority:h}of this.obstacles){let d=l.soft?t:i,u=a[l.slot]??iu(l,d),f=!1;c.v=null;for(let p of r){let g=h[p.slot];if(g<0||!g&&!o)continue;let m=a[p.slot];if(u.x1<m.x0||u.x0>m.x1||u.y1<m.y0||u.y0>m.y1||u.z1<m.z0||u.z0>m.z1)continue;let x=p.material,y=x.sharedSheath&&x.sharedSheath===l.material?.sharedSheath;f||this.index(l,d,u,l.soft?this.faces:this.boneFaces),f=!0,this.push(p,t,u,e,n,c,d,g&&!y?x.clearance:0,!g)}}}};var Qv=Math.expm1(4),Ep=s=>Math.exp(-(((s-1)/.5)**2)),Rp=s=>Math.expm1(4*Math.max(0,s-1)/.6)/Qv;function Ap(s,t,e){let n=0,i=s;if(!t&&s<=1)return s;for(let r=0;r<42&&i>n;r++){let o=(n+i)/2,a=t*Ep(o)+Rp(o);o+.05*e*Math.sqrt(a)>s?i=o:n=o}return(n+i)/2}function t1(s,t,e=1){if(!(s>=-.5&&s<=.5&&t>=0&&t<=1&&e>=.2&&e<=3))throw RangeError("Musculotendon input outside model range");let n=1+s,i=Ap(n,t,e),r=t*Ep(i),o=Rp(i),a=n-i,l=t?Ap(n,0,e):i,c=Tt((l-i)/(.05*e),0,1);return{activation:t,excursion:s,fibre:i,slack:e,extension:a,active:r,passive:o,tension:r+o,response:c}}function su(s,t=.5){if(!(s>=0&&s<1&&t>=0&&t<=1))throw new RangeError("Invalid muscle shortening or transverse strain share");let e=1-s;if(t===.5){let i=1/Math.sqrt(e);return{length:e,width:i,depth:i}}let n=e**-t;return{length:e,width:1/(e*n),depth:n}}function Tp(s,t){let e=0;for(let n in s)e+=s[n]*t[n];return e}function Cp(s,t,e=!1){let n=[],i=e&&[],r=0,o,a;for(let{index:c,local:h}of s){let{q:d,shift:u}=t.skinBones[c],f=h.clone().applyQuaternion(d).add(u);if(a){let p=f.clone().sub(a),g=p.length();e&&i.push(r+g*.5),r+=g,n.push(p.divideScalar(g||1))}else o=f;a=f}let l={length:r,segments:n};return e&&(l.axis=a.sub(o).normalize(),l.knots=i.map(c=>c/r)),l}function Ip(s){let t=[];for(let e of Ge)for(let{id:n,parameters:i,route:r}of sr){let o=i.path.map(({frame:l,anchor:c,x:h,y:d,z:u})=>{let f=Bi(s,c,e),{index:p,q:g,shift:m}=Bi(s,l,e),x=new P(e==="l"?h:-h,d,u).multiplyScalar(f.length).add(f.pos).sub(m).applyQuaternion(g.clone().invert());return{index:p,local:x}}),a=Cp(o,s,!0);if(!a.axis.lengthSq()||a.segments.some(l=>!l.lengthSq()))throw Error("Degenerate muscle path "+n);t.push({id:n,side:e,parameters:i,points:o,reference:a,depthShare:r.depthShare})}return t}function Pp(s,t,e,n){let i={l:{},r:{}};for(let{id:r,side:o,parameters:a,points:l,reference:c,depthShare:h}of s){let{drive:d,gain:u,slack:f,shorten:p}=a,g=0;if(n){let b=e[o];g=Tt(Tp(d,b),0,1)*n*(u?1+Tp(u,b):1)}let m=Cp(l,t),x=m.length/c.length,y=Math.abs(x-1)<1e-12?1:x,M=Tt((y-1)*(1+f),-.5,.5),v=t1(M,g<1e-12?0:Math.min(g,1),f);v.path=m,v.pathRatio=y,v.stretch=su(p*v.response,h),i[o][r]=v}return i}function Vi(s,t){return s[t.side][t.id]}var ur=s=>Math.floor(s/.028),Lp=(s,t,e)=>(s*1024+t)*1024+e;function Ic(s,t,e,n,i){let r=-1/0;for(let o of s){let a=i[o]-t[n],l=i[o+1]-t[n+1],c=i[o+2]-t[n+2],h=a*e[n]+l*e[n+1]+c*e[n+2],d=Math.max(0,a*a+l*l+c*c-h*h);r=Math.max(r,h-d/.04)}return r}var Pc=class{constructor(t,e,n,i,r,o){this.drive=o.drive;let{count:a}=t.data,l=e.output,c=e.geom.attributes.normal.array,h=new Map;this.anchors=[];for(let p of n)for(let g=3*p.start;g<3*(p.start+p.count);g+=3){let m=Lp(ur(i[g]),ur(i[g+1]),ur(i[g+2]));h.has(m)||h.set(m,[]),h.get(m).push(g)}let d=[],u=this.patches=new Map,f=n.filter(p=>p.material.rolling);for(let p=0;p<a;p++){let g=o.drive[p];if(!g)continue;let m=3*p,x=ur(l[m]),y=ur(l[m+1]),M=ur(l[m+2]),v=[],b=.028*.028,w=-1,_=0;for(let E=x-1;E<=x+1;E++)for(let R=y-1;R<=y+1;R++)for(let I=M-1;I<=M+1;I++){let D=h.get(Lp(E,R,I));if(D)for(let N of D){if(!(g&o.muscle[N/3]))continue;let C=i[N]-l[m],O=i[N+1]-l[m+1],z=i[N+2]-l[m+2],F=C*C+O*O+z*z;if(r[N/3]&&F<.028*.028&&v.push(N),F>=b)continue;let H=C*c[m]+O*c[m+1]+z*c[m+2];H>.003||H*H<.25*F||(b=F,w=N,_=H)}}if(v.length&&this.anchors.push({k:p,patch:Uint32Array.from(v),rest:Ic(v,l,c,m,i)}),w<0)continue;let S=f.find(E=>w>=E.start*3&&w<(E.start+E.count)*3);if(S){let E=[];for(let R of f)if(R.side===S.side&&R.material.rolling===S.material.rolling)for(let I=3*R.start;I<3*(R.start+R.count);I+=3){if(!(g&o.muscle[I/3]))continue;let D=i[w]-i[I],N=i[w+1]-i[I+1],C=i[w+2]-i[I+2];D*D+N*N+C*C<.04**2&&E.push(I)}u.set(p,Uint32Array.from(E)),_=Ic(E,l,c,m,i)}d.push(p,w,_,1-b/(.028*.028))}this.links=Float32Array.from(d),this.offset=new Float32Array(a),this.buffer=new Float32Array(a)}apply(t,e,n){let{edges:i,valence:r,output:o}=t.surface,a=t.geometry.attributes.normal.array,{links:l,offset:c,buffer:h}=this;c.fill(0);for(let d=0;d<l.length;d+=4){let u=l[d],f=3*u,p=l[d+1],g=e[p]-o[f],m=e[p+1]-o[f+1],x=e[p+2]-o[f+2],y=this.patches.get(u),M=y?Ic(y,o,a,f,e):g*a[f]+m*a[f+1]+x*a[f+2],v=y?0:Math.max(0,g*g+m*m+x*x-M*M),b=l[d+3]*Math.max(0,1-v/.0016);c[u]=Math.max(-.002,Math.min(.005,.7*(M-l[d+2])))*b*n}for(let{k:d,patch:u,rest:f}of this.anchors){let p=Ic(u,o,a,3*d,e),g=p-Math.max(0,f);c[d]<0&&(c[d]*=Math.min(1,Math.max(0,-p/.006))),g>0&&(c[d]=Math.max(c[d],Math.min(.005,g)*n))}for(let d=0;d<3;d++){h.fill(0);for(let u=0;u<i.length;u+=4){let f=i[u],p=i[u+1];h[f]+=c[p],h[p]+=c[f]}for(let u=0;u<c.length;u++)this.drive[u]&&(c[u]=.55*c[u]+.45*h[u]/r[u])}for(let d=0;d<c.length;d++)t.posed[3*d]+=a[3*d]*c[d],t.posed[3*d+1]+=a[3*d+1]*c[d],t.posed[3*d+2]+=a[3*d+2]*c[d]}};var lo=s=>Math.max(0,Math.min(1,s)),e1=s=>lo(s)**2*(3-2*lo(s)),n1={stretch:su(0),response:0},ru=class{constructor(t,e,n,i,r){let o=new P,a=new P,l=i.axis,c=1/0,h=-1/0;for(let E=0;E<t.count;E++){if(o.fromArray(n,3*(t.start+E)),a.add(o),!r[t.start+E])continue;let R=o.dot(l);c=Math.min(c,R),h=Math.max(h,R)}a.divideScalar(t.count);let d=12,u=(h-c)/(2*d);c-=u,h+=u;let[f,p]=t.ends,g=E=>E.reduce((R,I)=>R+o.fromArray(n,3*I).dot(l),0)/E.length;f.length&&(c=Math.min(c,g(f))),p.length&&(h=Math.max(h,g(p)));let m=e.tip.clone().sub(e.pos).normalize(),x=a.clone().sub(e.pos);x.addScaledVector(m,-x.dot(m));let y=l.clone().multiplyScalar(c),M=this.length=h-c;if(!(M>1e-6))throw Error("Degenerate fibre field "+t.id);this.center=t.material.sharedSheath?lo((a.dot(l)-c)/M):.43,l.clone().cross(x).lengthSq()<1e-14&&(x.set(0,0,1).applyQuaternion(e.q),Math.abs(l.dot(x))>.95&&x.set(1,0,0).applyQuaternion(e.q));let v=this.width=l.clone().cross(x).normalize(),b=this.depth=v.clone().cross(l),w=Array.from({length:d+1},()=>new P),_=new Float64Array(d+1),S=this.coords=new Float32Array(t.count*3);for(let E=0;E<t.count;E++){o.fromArray(n,3*(t.start+E)).sub(y);let R=lo(o.dot(l)/M);S[3*E]=R;for(let I=0;I<=d;I++){let D=Math.exp(-.5*(I-d*R)**2);w[I].addScaledVector(o,D),_[I]+=D}}w.forEach((E,R)=>E.divideScalar(_[R]));for(let E=0;E<t.count;E++){let R=E*3,I=S[R]*d,D=Math.min(d-1,Math.floor(I));a.copy(w[D]).lerp(w[D+1],I-D),o.fromArray(n,3*(t.start+E)).sub(y).sub(a),S[R+1]=o.dot(v),S[R+2]=o.dot(b)}}frame(t,e){let n=this.width.clone().applyQuaternion(e).projectOnPlane(t),i=this.depth.clone().applyQuaternion(e);return n.sub(i.cross(t)),n.divideScalar(Math.max(.1,n.length())),{axis:t,width:n,depth:i.crossVectors(n,t)}}offset(t,e,n,i,r,o,a,l){let c=3*t,h=this.coords[c],d=(4*h*(1-h))**2,u=(e.length-1)*this.length*(h-this.center),f=(e.width/n-1)*this.coords[c+1],p=(e.depth*n-1)*this.coords[c+2];return a.copy(i.axis).multiplyScalar(u).addScaledVector(i.width,f).addScaledVector(i.depth,p),i!==r&&(l.copy(r.axis).multiplyScalar(u).addScaledVector(r.width,f).addScaledVector(r.depth,p),a.lerp(l,o)),a.multiplyScalar(d)}},ou=class{constructor(t,e,n,i,r){this.part=t,this.reference=e.reference;let o=this.profile=t.material.unit.route;this.origin=e.points[0].index,this.mobile=e.points.at(-1).index;let a=Bi(n,o.frame,t.side),l=a.pos?a:n.skinBones[this.origin];if(!l.pos||o.fixed&&!t.material.span)throw Error("Unbound path "+t.id);if(this.carrier=a.index,this.from=n.skinBones[o.fixed?this.origin:this.carrier].q.clone().invert(),o.fixed&&(this.to=n.skinBones[this.mobile].q.clone().invert()),this.field=new ru(t,l,i,e.reference,r),o.arc){this.offset=new Float32Array(3*t.count);let c=new P;for(let h=0;h<t.count;h++)c.fromArray(i,3*(t.start+h)).sub(l.pos).toArray(this.offset,h*3)}}apply(t,e,n,i){let{field:r,profile:o,part:a}=this,{stretch:l,response:c,path:h=this.reference}=i===null?n1:i;if(!c&&!this.offset&&!o.depthFit)return;let d=t.skinBones[o.fixed?this.origin:this.carrier].q.clone().multiply(this.from),u=o.fixed?t.skinBones[this.mobile].q.clone().multiply(this.to):d,f=this.offset&&e1(Math.abs(d.dot(u))/.09),p=c||o.depthFit;if(!p&&!f)return;let g=p&&h.segments.map((_,S)=>r.frame(_,S>0&&S===h.segments.length-1?u:d));p&&o.fixed&&g.length===1&&g.push(r.frame(h.segments[0],u));let m=f&&o.arc*r.length,x=f&&new Ht,y=f&&new P,M=new P,v=new P,b=o.depthFit??1,w=b+(1-b)*.42*c;for(let _=0;_<a.count;_++){if(!n[a.start+_])continue;let S=o.fixed?a.attachment[_]/255:r.coords[3*_];if(p){let R=this.reference.knots,I=0,D=S;if(R.length>1){for(;I+2<R.length&&S>R[I+1];)I++;D=lo((S-R[I])/(R[I+1]-R[I]))}r.offset(_,l,w,g[I],g[I+1]??g[I],D,M,v)}else M.set(0,0,0);f&&(x.slerpQuaternions(d,u,S),v.fromArray(this.offset,3*_),y.copy(v).applyQuaternion(d).lerp(v.applyQuaternion(u),S),v.fromArray(this.offset,3*_).applyQuaternion(x).sub(y),M.addScaledVector(v,f/Math.sqrt(1+v.lengthSq()/(m*m)))),M.multiplyScalar(n[a.start+_]);let E=3*(a.start+_);e[E]+=M.x,e[E+1]+=M.y,e[E+2]+=M.z}}};function Np(s,t,e,n){return s.map(({part:i,line:r})=>new ou(i,r,t,e,n))}var i1=[{name:"大腿",rows:[[[1403],567,454.72],[[1402],159,130.94],[[1401],93,45.8],[[1421],91,95.37],[[1435],244,289.53],[[1436],186,113.08],[[1395],194,418.85],[[1444],92,61.27],[[1434],143,55.49],[[1433],249,300.84],[[1442],606,352.68],[[1443],415,250.94],[[1441],521,228]]},{name:"小腿",rows:[[[1430],15,26.08],[[1439],129,82.65],[[1406],76,38.63],[[1408],21,7.2],[[1397],230,249.9],[[1394],128,215.03],[[1437],461,300.44]]},{name:"肩和上臂",rows:[[[1467,1468,1513],380.5,249.87],[[1478,1512],143.7,138.94],[[1477,1479,1480],372.1,218.31],[[1486],143.7,61.09],[[1488],25.2,17.66]]},{name:"前臂",rows:[[[1487],65.1,44.76],[[1485],10.8,3.93],[[1505],19.7,5.12],[[1474,1516],38.4,14.91],[[1503],11.2,5.24]]}];function Dp(s,t){for(let e of["l","r"]){let n=new Map;s.forEach((i,r)=>{i.side===e&&n.set(i.id,r)});for(let{rows:i}of i1){let r=[],o=0,a=0,l=0,c=0;for(let[d,u,f]of i){o+=f,a+=u;let p=(u/f)**.86;for(let g of d){let m=n.get("FJ"+g+"M");if(m===void 0)throw Error("Missing calibrated muscle "+g);r.push(m),l+=Math.abs(t[m]),t[m]*=p,c+=Math.abs(t[m])}}let h=Math.max(.9,Math.min(1.1,(a/o)**.3));for(let d of r)t[d]*=h*l/c}}}var s1={shear:1,fibre:5,bending:.008,support:5},Gi=24,Lc=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function r1(s,t,e,n){for(let i=0;i<s.length;i++){if(i>=2){let r=e[i]/s[i-2];s[i]-=r*e[i],t[i]-=r*t[i-1],n[i]-=r*n[i-2]}if(i){let r=t[i]/s[i-1];s[i]-=r*t[i],n[i]-=r*n[i-1]}}for(let i=s.length-1;i>=0;i--)i+2<s.length&&(n[i]-=e[i+2]*n[i+2]),i+1<s.length&&(n[i]-=t[i+1]*n[i+1]),n[i]/=s[i]}function o1(s,t,e){let{shear:n,fibre:i,bending:r,support:o}=s1,a=Gi,l=1/a,c=s.slice(),h=new Float64Array(a-1),d=h.slice(),u=h.slice(),f=h.slice(),p=r/l**4;for(let g=0;g<5;g++){h.fill(o),d.fill(0),u.fill(0);for(let y=1;y<a;y++){let M=y-1;f[M]=o*(s[y]-c[y])}for(let y=0;y<a;y++){let M=c[y+1]-c[y],v=Math.hypot(1,t*M/l),b=(n+e+i*(1-1/v))*M/(l*l),w=(n+e+i*(1-1/v**3))/(l*l);y>0&&(f[y-1]+=b,h[y-1]+=w),y<a-1&&(f[y]-=b,h[y]+=w),y>0&&y<a-1&&(d[y]-=w)}for(let y=0;y<a-1;y++){let M=p*(c[y]-2*c[y+1]+c[y+2]);h[y]+=4*p,f[y]+=2*M,y>0&&(h[y-1]+=p,f[y-1]-=M,d[y]-=2*p),y<a-2&&(h[y+1]+=p,f[y+1]-=M,d[y+1]-=2*p),y>0&&y<a-2&&(u[y+1]+=p)}let m=2*p;h[0]+=m,h[a-2]+=m,f[0]+=m*(c[0]-c[1]),f[a-2]+=m*(c[a]-c[a-1]),r1(h,d,u,f);let x=0;for(let y=0;y<f.length;y++)c[y+1]+=f[y],x=Math.max(x,Math.abs(f[y]));if(x<1e-7)break}return c}var Nc=class{constructor(t,e,n){let{base:i,points:r,binding:o}=t,a=t.parts.filter(b=>b.space==="wall"),l=a.find(b=>b.label===er.midline);this.rectus=a.filter(b=>b.label===er.contains);let{pelvis:c,spine_01:h,spine_02:d,spine_03:u}=e.byName;this.chain=[c,h,d,u].map(b=>b.index);let f=-1/0,p=1/0;for(let b of this.rectus)for(let w=b.start;w<b.start+b.count;w++)!n[w]||Math.abs(r[w*3])>25||(i[3*w+1]<d.head.y?f=Math.max(f,r[3*w+1]):p=Math.min(p,r[3*w+1]));if(!Number.isFinite(p-f)||p<=f)throw Error("Missing rectus footprints");let g=b=>(r[3*b+1]-f)*Gi/(p-f),m=d.head.z,x=this.rings=[];for(let b=0;b<=Gi;b++){let w=new Float64Array(4),_=0,S=0,E=0;for(let R=l.start;R<l.start+l.count;R++){let I=Math.exp(-((g(R)-b)**2));_+=I,S+=I*i[3*R+1],E+=I*(i[3*R+2]-m);let D=R*o.stride;for(let N=D;N<D+2;N++)o.weights[N]&&(w[this.chain.indexOf(o.indices[N])]+=I*o.weights[N])}x.push({row:w.map(R=>R/_),height:S/_,radius:E/_})}this.aspect=x[Gi/2].radius/(x.at(-1).height-x[0].height);let y=30,M=new Map;for(let b of a)for(let w=b.start;w<b.start+b.count;w++)if(n[w]){let _=Math.floor(r[3*w+1]/y);for(let S=_-1;S<=_+1;S++)M.has(S)||M.set(S,[]),M.get(S).push(3*w)}let v=[];for(let b of a)for(let w=b.start;w<b.start+b.count;w++){let _=g(w),S=3*w;if(_<=0||_>=Gi||n[w])continue;let E=r[S],R=r[S+1],I=r[S+2],D=Lc((135-Math.abs(E))/85)*Lc((I-95)/65);if(!D)continue;let N=y**2;for(let B of M.get(Math.floor(R/y))??[]){let V=R-r[B+1];V*V<N&&(N=Math.min(N,V*V+(E-r[B])**2+(I-r[B+2])**2))}let C=w*o.stride,O=o.weights[C+1],z=this.chain.indexOf(o.indices[C]),F=O?this.chain.indexOf(o.indices[C+1]):z,H=D*Lc(Math.sqrt(N)/y)*Math.min(1,6*_/Gi);v.push(S,_,H,z,F,O,i[S],i[S+2]-m)}this.entries=Float32Array.from(v)}apply(t,e,n){let i=this.chain.map(f=>t.skinBones[f].q),r=[0],o=new Ht,a=1;for(let f=1;f<i.length;f++)o.copy(i[f-1]).invert().multiply(i[f]),a*=Lc(Math.abs(o.w)/.2),r.push(r[f-1]+2*Math.atan2(o.y*Math.sign(o.w),Math.abs(o.w)));if(!a||r.every(f=>Math.abs(f)<1e-9))return;let l=this.rings.map(({row:f})=>f.reduce((p,g,m)=>p+g*r[m],0));l[0]=0,l[Gi]=r.at(-1);let c=n?this.rectus.reduce((f,p)=>f+Vi(n,p).tension,0)/this.rectus.length:0,h=o1(l,this.aspect,c),d=new P,u=this.entries;for(let f=0;f<u.length;f+=8){let p=u[f],g=u[f+1],m=Math.min(Gi-1,Math.floor(g)),x=u[f+3],y=u[f+4],M=u[f+5],v=r[x]+M*(r[y]-r[x]),b=a*u[f+2]*(h[m]+(g-m)*(h[m+1]-h[m])-v),w=Math.sin(b),_=Math.cos(b)-1,S=u[f+6],E=u[f+7];o.slerpQuaternions(i[x],i[y],M),d.set(_*S+w*E,0,_*E-w*S).applyQuaternion(o),e[p]+=d.x,e[p+1]+=d.y,e[p+2]+=d.z}}};var Hi={along:1.8,across:.75,bend:.38,support:.085},fr={along:1.25,across:.85,bend:.26,support:.12},ho={along:1.25,across:1,bend:.32,support:.24},a1={along:3.6,across:1,bend:.18,support:.13},c1={upperArm:Hi,forearm:Hi,hip:Hi,thighMuscle:Hi,lowerLeg:Hi,deltoid:Hi,cuff:Hi,neck:Hi,trunk:fr,pec:fr,pecMinor:fr,lat:fr,trap:fr,serratus:fr,subclavian:ho,skull:ho,chest:ho,hand:ho,foot:ho};function l1(s,t,e){let n=[],i=new Map,r=(o,a)=>{(!e[o]||!e[a])&&n.push(o,a)};for(let o=3*s.faceStart;o<3*s.faceEnd;o+=3)for(let a=0;a<3;a++){let l=t[o+a],c=t[o+(a+1)%3],h=t[o+(a+2)%3],d=(Math.min(l,c)-s.start)*s.count+Math.max(l,c)-s.start,u=i.get(d);u===void 0?(i.set(d,h),r(l,c)):(!e[u]||!e[h])&&n.push(~u,h)}return Int32Array.from(n)}function h1({start:s,count:t},e){let n=new P;function i(o){let a=-1,l;for(let c=s;c<s+t;c++){let h=n.fromArray(e,3*c).distanceToSquared(o);h>a&&(a=h,l=c)}return new P().fromArray(e,3*l)}let r=i(new P().fromArray(e,3*s));return i(r).sub(r).normalize()}function u1(s,t,e,n){let i=s.tissue==="muscle"?n?.reference.axis:h1(s,e),r=n?.field.coords,o=t.length/2,a=new Float32Array(o),l=new Float32Array(o),c=n&&new Float32Array(o);for(let h=0;h<o;h++){let d=t[2*h],u=t[2*h+1],f=d<0?~d:d,p=3*f,g=3*u,m=e[p]-e[g],x=e[p+1]-e[g+1],y=e[p+2]-e[g+2],M=m*m+x*x+y*y;if(a[h]=Math.sqrt(M),i&&M>1e-14&&(l[h]=(m*i.x+x*i.y+y*i.z)**2/M),n){let v=.5*(r[3*(f-s.start)]+r[3*(u-s.start)]);c[h]=(4*v*(1-v))**2}}return{rest:a,longitudinal:l,bellyWeight:c}}var Dc=class{constructor(t,e,n){this.networks=t.parts.filter(o=>o.space!=="wall").map(o=>{let a=o.tissue==="muscle"?c1[o.space]:a1;if(!a)throw Error("Missing tissue material "+o.title);return{part:o,material:a,pairs:l1(o,e,n)}});let i=Math.max(...this.networks.map(o=>o.part.count));this.pose=new Float32Array(3*i),this.force=new Float32Array(3*i),this.inverse=new Float32Array(i);let r=Math.max(...this.networks.map(o=>o.pairs.length/2));this.length=new Float32Array(r),this.weight=new Float32Array(r)}bind(t,e){let n=new Map(e.map(i=>[i.part,i]));for(let i of this.networks)Object.assign(i,u1(i.part,i.pairs,t,n.get(i.part)))}solve(t,e,n,i){for(let r of this.networks){let o=n&&r.bellyWeight?Vi(n,r.part):null;this.balance(r,t,e,o,i?2:7)}}balance(t,e,n,i,r){let{part:o,pairs:a,rest:l,longitudinal:c,bellyWeight:h,material:d}=t,{along:u,across:f,bend:p}=d,g=o.material?.support??d.support,{start:m,count:x}=o,y=3*m,{pose:M,force:v,inverse:b,length:w,weight:_}=this,S=i?.tension??0,E=i?.stretch,R=E?E.length**2-1:0,I=E?E.width*E.depth-1:0;b.fill(0,0,x);let D=0;for(let N=0;N<l.length;N++){let C=a[2*N],O=C<0,z=O?~C:C,F=a[2*N+1],H=3*z,B=3*F,V=e[H]-e[B],$=e[H+1]-e[B+1],et=e[H+2]-e[B+2],mt=c[N],Y=E?Math.sqrt(1+h[N]*(I+(R-I)*mt)):1,it=w[N]=l[N]*Y,ot=_[N]=O?p:f+(u*(1+S)-f)*mt;b[z-m]+=ot,b[F-m]+=ot,D=Math.max(D,Math.abs(Math.sqrt(V*V+$*$+et*et)-it))}if(!(D<1e-6)){M.set(e.subarray(y,y+3*x));for(let N=0;N<x;N++){let C=n[m+N];b[N]=C&&b[N]?.92*C/(b[N]*(C+g)):0}for(let N=0;N<r;N++){v.fill(0,0,3*x);for(let C=0;C<l.length;C++){let O=a[2*C],z=3*(O<0?~O:O),F=3*a[2*C+1],H=e[F]-e[z],B=e[F+1]-e[z+1],V=e[F+2]-e[z+2],$=Math.sqrt(H*H+B*B+V*V);if($<1e-9)continue;let et=_[C]*(1-w[C]/$),mt=z-y,Y=F-y;v[mt]+=et*H,v[mt+1]+=et*B,v[mt+2]+=et*V,v[Y]-=et*H,v[Y+1]-=et*B,v[Y+2]-=et*V}for(let C=0;C<x;C++){let O=b[C];if(!O)continue;let z=.92*g/(n[m+C]+g);for(let F=3*C;F<3*C+3;F++)e[y+F]+=O*v[F]+z*(M[F]-e[y+F])}}}}};function au(s,t){let{indices:e,weights:n,stride:i}=s.binding,r=new Float32Array(s.base.length);return ds(s.base,r,t,e,n,i),r}function f1(s,t,e){let n=s.restRig,i=cr(n.skinBones),r=au(t,i),o=au(e,i);return uc(e,n,o),e.attach(o,r),{muscle:o,rig:n,matrices:i,skeleton:r}}function Fp(s,t,e,n){let i=3*s.start;n&&n.fill(0,i,i+3*s.count);let r=0;for(let o=3*s.faceStart;o<3*s.faceEnd;o+=3){let a=e[o]*3,l=e[o+1]*3,c=e[o+2]*3,h=t[l]-t[a],d=t[l+1]-t[a+1],u=t[l+2]-t[a+2],f=t[c]-t[a],p=t[c+1]-t[a+1],g=t[c+2]-t[a+2],m=d*g-u*p,x=u*f-h*g,y=h*p-d*f;r+=(t[a]-t[i])*m+(t[a+1]-t[i+1])*x+(t[a+2]-t[i+2])*y,n&&(n[a]+=m,n[a+1]+=x,n[a+2]+=y,n[l]+=m,n[l+1]+=x,n[l+2]+=y,n[c]+=m,n[c+1]+=x,n[c+2]+=y)}return r}function d1(s,t,e,n,i,r){let o=[[],[]],a=(l,c)=>{t[l]=0,o[c].push(l)};if(s.material.span){let l=Math.min(...s.attachment),{footprint:c}=s.material,h=c&&s.origin.filter(d=>!d.target.soft).map(({target:d})=>{let{surface:u}=n.obstacles.find(f=>f.part===d);return u.refit(r.points),u});for(let d=0;d<s.count;d++){let u=s.attachment[d],f=s.start+d;if(u===255)a(f,1);else if(s.baseWeight[d]===255||c&&u<=l+2)a(f,0);else if(c&&u-l<=c.fringe*(255-l)){let p=3*f;h.some(g=>g.nearest(i[p],i[p+1],i[p+2]).best<c.radius**2)&&(t[f]=.16)}}}for(let{bone:l,start:c,count:h}of s.anchors){let d=s.origin.some(u=>u.target===l)?0:1;for(let u=c;u<c+h;u++)a(s.start+e.muscleVertex[u],d)}s.material.unit&&(s.ends=o)}var Fc=class{constructor(t,e,n){this.bones=e,this.parts=n.parts.filter(u=>u.tissue==="muscle");for(let[u,f]of this.parts.entries())f.material=dp(f),f.slot=u;let i=new Set(this.parts.map(u=>u.id+u.side));for(let{id:u}of sr)for(let f of["l","r"])if(!i.has(u+f))throw Error("Missing atlas muscle "+u+" "+f);this.relaxed=this.parts.filter(u=>u.material.unit||!u.anchors.length);let r=Math.max(...this.parts.map(u=>u.material.steps));this.passes=Array.from({length:r},(u,f)=>{let p=this.parts.filter(y=>y.material.steps>f),g=p.filter(y=>f<(y.material.strainPasses??y.material.steps-2)),m=p.filter(y=>f+1<y.material.steps),x=p.filter(y=>f+2===y.material.steps);return{parts:p,elastic:g,moving:m,unfold:x,resample:p.filter(y=>y.material.reach>1)}});let o=this.faces=n.faces,a=n.base.length;this.delta=new Float32Array(a),this.contact=new Cc(this.parts,o,e,n),this.self=new Ec(this.parts,o),this.fold=new Float32Array(a/3),this.pressure=new Float32Array(a),this.grad=new Float32Array(a),this.profile=new Float32Array(a/3);let l=this.free=new Float32Array(a/3),c=[];for(let u of this.parts){for(let f=u.start;f<u.start+u.count;f++)c[f]=[];for(let f=u.faceStart*3;f<u.faceEnd*3;f+=3)c[o[f]].push(o[f+1]),c[o[f+1]].push(o[f+2]),c[o[f+2]].push(o[f]);if(l.fill(1,u.start,u.start+u.count),d1(u,l,t,this.contact,n.points,e),u.material.sharedSheath)for(let f=0;f<u.count;f++)l[u.start+f]*=Math.max(0,1-u.sheath[f]/128)*(1-u.baseWeight[f]/255)}this.start=new Uint32Array(a/3+1);let h=[];for(let u=0;u<a/3;u++)c[u]&&h.push(...c[u]),this.start[u+1]=h.length;this.adjacent=Uint32Array.from(h),this.sheaths=this.contact.bindSheaths(this.parts,n.points);let d=this.fixed=new Uint8Array(l.length);for(let u of this.parts)for(let f=u.start;f<u.start+u.count;f++)d[f]=l[f]===0;for(let{layers:u}of this.sheaths)for(let{links:f}of u)for(let p=0;p<f.length;p+=3)d[f[p]/3]=0;for(let u of n.parts)if(u.tissue!=="muscle"&&u.space!=="wall"){l.fill(1,u.start,u.start+u.count);for(let{start:f,count:p}of u.anchors)for(let g=f;g<f+p;g++){let m=u.start+t.muscleVertex[g];l[m]=0,d[m]=1}}this.mobility=l.slice(),this.elasticity=new Dc(n,o,d),this.links=new _c(this.parts,n.points),this.skin=new Tc(a)}bind(t,e,n){this.regions=bp(t,n),this.rest=f1(t,this.bones,n);let{muscle:i,rig:r}=this.rest;this.rig=t.rig;let o=new Map(this.parts.map(u=>[u.side+u.id,u])),a=t.muscleLines.map(u=>({part:o.get(u.side+u.id),line:u}));this.free.set(this.mobility);for(let u of this.parts)pp(u,i,this,this.free);for(let{part:u,line:f}of a)u.material.span||mp(u,i,f.reference.axis,this.free);this.surface=null;let l=e.sex*.01;this.targets=this.parts.map(u=>{let f=Fp(u,i,this.faces),{ratio:p,section:g}=u.material.reference??{};if(p)return f*(.25+.75*((1-l)*p[0]+l*p[1]));if(!g)return f;let m=r.byName[g.bone+"_"+u.side].pos.y,x=e.height/((1-l)*162.4+l*174.9);for(let M=u.start;M<u.start+u.count;M++){let v=(i[3*M+1]-m)/(.034*x);this.profile[M]=Math.exp(-v*v)}let y=(g.delta[0]*(1-l)+g.delta[1]*l)*1e-4;return f+Math.sign(f)*Math.min(Math.abs(f)*g.limit,6*y*g.width*g.gain*x**3)}),Dp(this.parts,this.targets);let c=i.slice();for(let u=0;u<5;u++){this.relax(this.parts,c,.44);for(let f of this.parts)this.volume(f,c,this.targets[f.slot],u===0&&f.material.reference?.section)}this.unfold(this.parts,c);for(let u of this.parts)this.volume(u,c,this.targets[u.slot]);this.fit=new Ac(r,this.regions,i,c),this.wall=new Nc(n,r,this.fixed),this.paths=Np(a,r,c,this.free),this.elasticity.bind(c,this.paths),this.strain=new yc(c,this),this.links.bind(c,r);let h=this.restSurface??=new ar(t.data.count,t.data.quads),d=au(t,this.rest.matrices);new or(t.data,h.edges,t.base,r).project(d),h.update(d),this.skin.reference(h.output,c,e.height,this.regions,this.free)}unfold(t,e){for(let n of t)if(this.fold.fill(0,n.start,n.start+n.count),!!this.self.mark(n,e,this.fold))for(let i=0;i<3;i++)this.relax([n],e,.65,this.fold)}relax(t,e,n,i){let{adjacent:r,start:o,free:a,delta:l}=this;for(let c of t){let h=c.start+c.count;for(let d=c.start;d<h;d++){if(!a[d]||i&&!i[d])continue;let u=3*d,f=0,p=0,g=0;for(let x=o[d];x<o[d+1];x++){let y=3*r[x];f+=e[y]-e[u],p+=e[y+1]-e[u+1],g+=e[y+2]-e[u+2]}let m=n/(o[d+1]-o[d]||1);i&&(m=i[d]*Math.min(m,45e-5/(Math.sqrt(f*f+p*p+g*g)||1))),m*=a[d],l[u]=m*f,l[u+1]=m*p,l[u+2]=m*g}for(let d=c.start;d<h;d++)if(a[d]&&(!i||i[d])){let u=3*d;e[u]+=l[u],e[u+1]+=l[u+1],e[u+2]+=l[u+2]}}}volume(t,e,n,i,r,o){let{faces:a,grad:l,delta:c,free:h,adjacent:d,start:u,profile:f}=this,p=n-Fp(t,e,a,l);if(Math.abs(p)<Math.abs(n)*1e-7)return;let g=0;for(let x=t.start;x<t.start+t.count;x++){if(!h[x])continue;let y=x*3,M=0,v=0,b=0;for(let R=u[x];R<u[x+1];R++){let I=d[R]*3;M+=l[I],v+=l[I+1],b+=l[I+2]}let w=1/(u[x+1]-u[x]||1);M=l[y]+w*M,v=l[y+1]+w*v,b=l[y+2]+w*b;let _=Math.sqrt(M*M+v*v+b*b+35e-6**2),S=h[x]*(i?.08+.92*f[x]:1)/_;if(o){let R=-Math.sign(p)*(M*o[y]+v*o[y+1]+b*o[y+2]);R>0&&(S*=1-.94*Math.min(1,R/(_*15e-5)))}let E=4*x;if(r){let R=Math.sign(p)*(M*r[E]+v*r[E+1]+b*r[E+2]);if(R>0){let I=r[E+3]-e[y]*r[E]-e[y+1]*r[E+1]-e[y+2]*r[E+2];S*=1-Math.min(1,R/(.2*_))*Math.min(1,Math.max(0,1-I/.006))}}c[y]=S*M,c[y+1]=S*v,c[y+2]=S*b,g+=l[y]*c[y]+l[y+1]*c[y+1]+l[y+2]*c[y+2]}if(g<1e-10)return;let m=Math.max(-.004,Math.min(.004,p/g));for(let x=t.start;x<t.start+t.count;x++){if(!h[x])continue;let y=3*x;e[y]+=c[y]*m,e[y+1]+=c[y+1]*m,e[y+2]+=c[y+2]*m}}separate(t,e,n){let{pressure:i,free:r,start:o,adjacent:a}=this,l=this.passes[n].moving;for(let h of l)i.fill(0,3*h.start,3*(h.start+h.count));this.contact.project(t,r,i,e,l,n===1);let c=this.delta;for(let h of l){let d=n+2===h.material.steps,u=h.material.damping*(d&&h.material.rolling!=="cap"?.5:1);for(let f=h.start;f<h.start+h.count;f++){let p=f*3,g=Math.sqrt(i[p]**2+i[p+1]**2+i[p+2]**2);if(!g){c[f]=0;continue}let m=0,x=0,y=0;for(let b=o[f];b<o[f+1];b++){let w=3*a[b];m+=i[w],x+=i[w+1],y+=i[w+2]}let M=1/(o[f+1]-o[f]||1),v=Math.sqrt((m*M-i[p])**2+(x*M-i[p+1])**2+(y*M-i[p+2])**2);c[f]=1-u*Math.min(1,v/.0023)*Math.min(1,g/.0023)}for(let f=h.start;f<h.start+h.count;f++){let p=f*3;i[p]*=c[f],i[p+1]*=c[f],i[p+2]*=c[f]}}for(let h of l)for(let d=h.start;d<h.start+h.count;d++){if(!r[d])continue;let u=3*d,f=0,p=0,g=0;for(let v=o[d];v<o[d+1];v++){let b=3*a[v];f+=i[b],p+=i[b+1],g+=i[b+2]}let m=n+3>=h.material.steps,x=(m?.13:.45)/(o[d+1]-o[d]||1),y=m?1.06:.68,M=Math.sqrt(r[d]);t[u]+=M*(y*i[u]+x*f),t[u+1]+=M*(y*i[u+1]+x*p),t[u+2]+=M*(y*i[u+2]+x*g)}}couple(t,e,n){if(!this.surface){let{muscle:i}=this.rest,r=this.restSurface;this.solve(i,r.geom,null,!1,this.rest),this.surface=new Pc(t,r,this.parts,i,this.fixed,this.regions),this.rest=null}t.applyTissue(this.surface,e,n)}solve(t,e,n,i=!1,r=null){let o=r?.rig??this.rig,a=r?.skeleton??this.bones.mesh.geometry.attributes.position.array;this.fit.apply(o,t),this.wall.apply(o,t,n);for(let{driver:c,base:h}of this.sheaths)h.set(t.subarray(c.start*3,(c.start+c.count)*3));for(let c of this.paths)c.apply(o,t,this.free,n?Vi(n,c.part):null);i||this.skin.bind(this.parts,t,e),this.elasticity.solve(t,this.free,n,i);let l=i?Math.min(5,this.passes.length):this.passes.length;for(let c=0;c<l;c++){let{parts:h,elastic:d,unfold:u,resample:f}=this.passes[c];!i&&c>0&&c%3===0&&this.skin.sample(f,t,e),!i&&c<3&&this.links.project(t,this.free,o),!i&&d.length&&this.strain.project(d,t,this,c<4?.74:.48),!i&&c<4&&this.relax(this.relaxed,t,.44),!i&&c===3&&this.contact.orderSheets(o,t,this.delta,this.free),!i&&u.length&&this.unfold(u,t);for(let p of h)this.volume(p,t,this.targets[p.slot],!1,i?null:this.skin.plane,c&&!i?this.pressure:null);c+1<l&&!i&&this.separate(t,a,c),i||this.skin.project(h,t,this.free)}for(let{driver:c,base:h,layers:d}of this.sheaths)for(let{part:u,links:f}of d){for(let p=0;p<f.length;p+=3){let g=f[p],m=f[p+1],x=f[p+2],y=c.start*3+m;t[g]+=x*(t[y]-h[m]),t[g+1]+=x*(t[y+1]-h[m+1]),t[g+2]+=x*(t[y+2]-h[m+2])}for(let p=0;p<3;p++)this.volume(u,t,this.targets[u.slot],!1,i?null:this.skin.plane,null)}}};var Gn=32,cu=2*Math.PI/Gn,Up=Float64Array.from({length:Gn},(s,t)=>Math.cos(t*cu)),Op=Float64Array.from({length:Gn},(s,t)=>Math.sin(t*cu)),dr=(s,t,e)=>s+e*(t-s);function p1(s,t,e,n,i,r){let o=n-t,a=i-e,l=t*a-e*o;for(let c=0;c<Gn;c++){let h=Up[c]*a-Op[c]*o;if(Math.abs(h)<1e-10)continue;let d=(Op[c]*t-Up[c]*e)/h;if(d<0||d>1)continue;let u=l/h;u>.009&&(r?u>s[c]:u<s[c])&&(s[c]=u)}}var pr=class{constructor(t,e,n,i,r,o=!1){let{base:a,data:{quads:l}}=t;this.axis=e,this.low=n,this.step=r/(i-n);let c=new Float32Array(a.length),h=new P;for(let u=0;u<a.length;u+=3)h.fromArray(a,u).sub(e.head).applyQuaternion(e.inverse),h.y=(h.y-n)*this.step,h.toArray(c,u);let d=Array.from({length:r+1},()=>new Float32Array(Gn).fill(o?0:1/0));for(let u=0;u<l.length;u+=4){let f=c[3*l[u]+1],p=c[3*l[u+1]+1],g=c[3*l[u+2]+1],m=c[3*l[u+3]+1],x=Math.max(0,Math.ceil(Math.min(f,p,g,m))),y=Math.min(r,Math.ceil(Math.max(f,p,g,m))-1);for(let M=x;M<=y;M++){let v=!1,b,w;for(let _=0;_<4;_++){let S=3*l[u+_],E=3*l[u+(_+1)%4],R=c[S+1],I=c[E+1];if(R>M==I>M)continue;let D=(M-R)/(I-R),N=dr(c[S],c[E],D),C=dr(c[S+2],c[E+2],D);v?p1(d[M],b,w,N,C,o):(b=N,w=C),v=!v}}}this.rings=d.map((u,f)=>u.map((p,g)=>{let m=[u[(g+Gn-1)%Gn],u[(g+1)%Gn],d[Math.max(f-1,0)][g],d[Math.min(f+1,r)][g]];return!Number.isFinite(p)||!p?1:.6*p+.1*m.reduce((x,y)=>x+(Math.abs(y-p)<.035?y:p),0)})),this.tmp=new P}fit(t,e,n=1){let{head:i,bind:r,inverse:o}=this.axis,a=this.tmp.copy(t).sub(i).applyQuaternion(o),l=Tt((a.y-this.low)*this.step,0,this.rings.length-1),c=Math.min(Math.floor(l),this.rings.length-2),h=Math.atan2(a.z,a.x)/cu+Gn,d=Math.floor(h),u=d%Gn,f=(d+1)%Gn,p=this.rings[c],g=this.rings[c+1],m=dr(dr(p[u],p[f],h-d),dr(g[u],g[f],h-d),l-c)-e,x=Math.sqrt(a.x*a.x+a.z*a.z),y=m*.21;if(x<=m-y)return;let M=m-y*Math.exp((m-y-x)/y),v=dr(1,M/x,n);a.x*=v,a.z*=v,t.copy(a).applyQuaternion(r).add(i)}};function Bp(s){let{byName:t}=s.rig,e={};for(let c of["upperarm","lowerarm","thigh","calf"])for(let h of["l","r"]){let d=t[c+"_"+h];e[d.index]=new pr(s,d,-d.length,0,16)}let n={};for(let c of["l","r"]){let h=t["hand_"+c],d=h.head.distanceTo(t["middle_01_"+c].head);n[c]=new pr(s,h,-.55*d,.12*d,10)}let{pelvis:i,head:r}=t,o=r.head.y-i.head.y,a=new pr(s,i,-.08*o,.77*o,32),l=new pr(s,r,-.2*o,.23*o,22,!0);return{limbs:e,palms:n,torso:a,skull:l}}var kp="varying vec2 st; void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }";var m1=Array.from({length:25},(s,t)=>{let e=(t+.5)/25,n=t*2.39996323,i=(Math.sqrt(e)*Math.cos(n)).toFixed(6),r=(Math.sqrt(e)*Math.sin(n)).toFixed(6);return`visibility+=texture(map,vec3(p.xy+radius*vec2(${i},${r}),p.z+bias))*${((1.5-e)/25).toFixed(6)};`}),g1=`
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
float studioShadow(sampler2DShadow map, vec2 size, float strength,
                   float bias, float softness, vec4 coord) {
  vec3 p=coord.xyz/coord.w;
  if(any(lessThan(p,vec3(0.))) || any(greaterThan(p,vec3(1.)))) return 1.;
  vec2 radius=softness/size;
  float visibility=0.;
  ${m1.join(`
`)}
  return mix(1.,visibility,strength);
}
#define getShadow studioShadow
#endif
`;function uo(s){return s.onBeforeCompile=t=>{let e="#include <shadowmap_pars_fragment>";t.fragmentShader=t.fragmentShader.replace(e,e+`
`+g1)},s}var zp=`
varying vec2 st;
uniform sampler2D picture, distances;
uniform vec2 pixel;
uniform mat4 unproject;
uniform float ao, ink, lineScale;
uniform bool transparentOutput;
uniform vec3 backdrop;
uniform int mode;

vec3 at(vec2 xy) {
  vec4 v = unproject * vec4(xy*2.-1.,texture2D(distances,xy).r*2.-1.,1.);
  return v.xyz/v.w;
}
vec3 tangent(vec3 a, vec3 b) {
  return abs(a.z)<abs(b.z) ? a : b;
}
float shade(vec3 p, float scale) {
  vec2 dx=vec2(pixel.x,0.), dy=vec2(0.,pixel.y);
  vec3 x=tangent(at(st+dx)-p,p-at(st-dx));
  vec3 y=tangent(at(st+dy)-p,p-at(st-dy));
  vec3 n=normalize(cross(x,y));
  float sum=0.;
  vec2 d = vec2(1.,0.);
  float radius = clamp(.052/scale,3.,80.);
  for(int i=0; i<16; ++i) {
    float u=(float(i)+.7)/16.;
    vec3 delta = at(st+d*pixel*(1.5+u*u*radius))-p;
    float r = max(.00001,length(delta));
    sum += max(dot(n,delta)/r-.10,0.) * (1.-smoothstep(.015,.09,r));
    d=mat2(-.73737,.67549,-.67549,-.73737)*d;
  }
  return 1. - min(.80,ao*sum*.19);
}
float edge(vec3 p, float scale) {
  vec2 dx=pixel*lineScale;
  float dz=0.;
  for(int i=0; i<4; i++) {
    vec2 d=dx*vec2(cos(float(i)*.785398),sin(float(i)*.785398));
    float a=at(st+d).z-p.z;
    float b=at(st-d).z-p.z;
    dz=max(dz,abs(a+b)/(scale*.7+.2*abs(a-b)));
  }
  return smoothstep(.36,1.8,dz);
}
void main(){
  vec4 c=texture2D(picture,st);
  bool subject = texture2D(distances,st).r < .999999;
  if(subject && c.a>.01) {
    vec3 p=at(st);
    float scale=max(.000001,abs(unproject[1][1])*2.*pixel.y*(unproject[2][3]==0. ? 1. : -p.z));
    if(ao>0.) c.rgb*=shade(p,scale);
    if(mode==1) {
      float light=dot(c.rgb,vec3(.2126,.7152,.0722));
      float bands=.15+.26*smoothstep(.18,.195,light)+.32*smoothstep(.48,.50,light)+.22*smoothstep(.79,.81,light);
      c.rgb=c.rgb*bands/max(.08,light);
    }
    if(ink>0. || mode==2) {
      float stroke=edge(p,scale);
      if(mode==2) {
        c.a*=stroke;
        c.rgb=vec3(.021,.027,.029)*c.a;
      } else c.rgb=mix(c.rgb,vec3(.018),ink*stroke);
    }
  }
  if(!transparentOutput) {
    float grad = .95 + .08*st.y - .16*dot(st-.5,st-.5);
    vec3 bg=mode==2 ? vec3(1.) : backdrop*grad;
    c=vec4(c.rgb+bg*(1.-c.a),1.);
  } else if(c.a>.001) {
    c.rgb/=c.a;
  }
  gl_FragColor=c;
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
}
`,Vp=`
varying vec3 location;
void main(){
  vec4 coord=modelMatrix*vec4(position,1.);
  location=coord.xyz;
  gl_Position=projectionMatrix*viewMatrix*coord;
}
`,Gp=`
varying vec3 location;
uniform vec3 tint;
uniform float opacity;
float grid(vec2 uv) {
  vec2 width=fwidth(uv);
  vec2 d=abs(fract(uv-.5)-.5)/width;
  return (1.-min(1.,min(d.x,d.y)))*(1.-smoothstep(.36,1.,max(width.x,width.y)));
}
void main() {
  vec2 pos=location.xz;
  float lines=max(.53*grid(pos*10.),grid(pos*2.));
  float fade=1.-smoothstep(.35,2.3,length(pos));
  gl_FragColor=vec4(tint,lines*fade*opacity);
}
`;var Hp=["#bd5545","#ad4036","#c66953","#a74940","#ce745c","#c15441"],lu=new Ut("#ead7b8"),x1=new Ut("#ffb03c"),Wp=({settings:s},t=!1)=>!t&&s.coupling&&s.flex>0,_i=(s,t=!1)=>s.look.layer!=="body"||Wp(s,t),fo=s=>s.layer==="body"?1:s.layer==="overlay"&&!s.solo?s.shell/100:0;function y1(s,t,e){let n=new Map,i=0,r=0;for(let c of t){if(c.soft!==e)continue;let{title:h,from:d,count:u}=c;n.has(h)||n.set(h,[]);for(let f of["attachment","baseWeight","collar","sheath"])c[f]=s[f].subarray(d,d+u);n.get(h).push(c)}let o=Array.from(n.values()).flat();for(let c of o)c.start=i,c.faceStart=r/3,i+=c.count,r+=c.n,c.faceEnd=r/3;let a=new Float32Array(3*i),l=new Uint32Array(r);for(let{side:c,start:h,count:d,from:u,faceStart:f,index:p,n:g}of o){let m=c==="r";for(let x=0;x<d*3;x++)a[h*3+x]=s.points[u*3+x]*(m&&x%3===0?-1:1);for(let x=0;x<g;x+=3)l[f*3+x]=h+s.faces[p+x],l[f*3+x+1]=h+s.faces[p+x+(m?2:1)],l[f*3+x+2]=h+s.faces[p+x+(m?1:2)]}return{groups:n,parts:o,points:a,faces:l,vertices:i}}var Uc=class{constructor(t,e,n){let{groups:i,parts:r,points:o,faces:a,vertices:l}=y1(t,e,n);this.groups=i,this.soft=n,this.parts=r,this.points=o,this.digits=t.digits,this.profile=t.profile,this.eye=t.eye,this.base=new Float32Array(o.length),this.indices=new Uint8Array(2*l),this.weights=new Float32Array(2*l),this.faces=a;let c=tu(new Float32Array(o.length),n?a.slice():a);c.setAttribute("color",new ue(new Float32Array(o.length),3).setUsage(qs)),this.clay=uo(new Yn({vertexColors:!0,side:be,roughness:.76})),this.flat=new di({color:2107952,side:be}),this.normal=new es({side:be}),this.mesh=new Ce(c,this.clay),this.mesh.receiveShadow=this.mesh.castShadow=!0,this.mesh.renderOrder=n?3:0,this.mesh.userData.layer=this}update(t,e,n,i=!1){this.rig!==t.rig&&(jd(this,t,e.shape,n),this.rig=t.rig,this.binding=this.soft?wc(this.rig,this.base,this.indices,this.weights,2):{indices:this.indices,weights:this.weights,stride:2},this.soft&&this.tissue.bind(t,e.shape,this));let r=this.mesh.geometry,{indices:o,weights:a,stride:l}=this.binding,c=r.attributes.position.array;ds(this.base,c,t.matrices,o,a,l),this.soft&&(uc(this,this.rig,c),this.attach(c),this.tissue.raw?.set(c),this.tissue.solve(c,t.geometry,t.units,i)),eu(r,this.faces)}get colors(){if(this.baseColors)return this.baseColors;let t=this.baseColors=new Float32Array(this.points.length),e=new Ut;for(let n of this.parts){let i=["cartilage","disc"].includes(n.tissue)?"#a9c3bd":"#f8e5c0",r=Hp[n.label.codePointAt(0)%Hp.length],o=new Ut(this.soft?r:i);(n.tissue==="tendon"||n.tissue==="fascia")&&o.copy(lu);let a=1/0,l=-1/0;for(let c=n.start;c<n.start+n.count;c++){let h=this.points[c*3+1];a=Math.min(a,h),l=Math.max(l,h)}for(let c=n.start;c<n.start+n.count;c++){if(e.copy(o),n.material?.field&&!n.material.span){let h=(this.points[c*3+1]-a)/(l-a);e.lerp(lu,Math.pow(Math.abs(h*2-1),5)*.88)}n.sheath[c-n.start]&&e.lerp(lu,.88*n.sheath[c-n.start]/255),e.toArray(t,3*c)}}return t}material(t,e){let n=this.mesh.material=t==="flat"||t==="ink"?this.flat:t==="normal"?this.normal:this.clay;if(this.groups.has(e)||(e=""),n!==this.clay||e===this.tinted)return;let i=this.mesh.geometry.attributes.color;this.tinted===void 0&&i.array.set(this.colors);for(let o of this.groups.get(this.tinted)??[]){let a=3*o.start;i.array.set(this.colors.subarray(a,a+3*o.count),a)}let r=new Ut;for(let o of this.groups.get(e)??[])for(let a=o.start;a<o.start+o.count;a++)r.fromArray(this.colors,3*a).lerp(x1,.84).toArray(i.array,3*a);this.tinted=e,i.needsUpdate=!0}pick(t){return this.parts.find(e=>t>=e.faceStart&&t<e.faceEnd)}section(t="all"){if((this.visibleSection??"all")===t)return;this.visibleSection=t;let e=this.mesh.geometry.index;e.array.set(this.faces);for(let n of this.parts)this.hidden(n)&&e.array.fill(n.start,3*n.faceStart,3*n.faceEnd);e.needsUpdate=!0}hidden(t){return this.soft&&ln[this.visibleSection??"all"].hide.includes(t.label)}restrict(t){let e=this.groups.get(t),n=e?.[0].faceStart??0,i=e?.at(-1).faceEnd??1/0;this.mesh.geometry.setDrawRange(3*n,3*(i-n)),this.mesh.visible=!t||!!e}dispose(){this.tissue?.restSurface?.geom.dispose(),this.mesh.geometry.dispose();for(let t of[this.clay,this.flat,this.normal])t.dispose()}},Oc=class{root=new ci;constructor(t,{captureRaw:e=!1}={}){let n=tp(t.parts);this.bones=new Uc(t,n,!1),this.muscles=new Uc(t,n,!0),this.muscles.attach=Qd(t,this.bones,this.muscles),this.muscles.tissue=new Fc(t,this.bones,this.muscles),e&&(this.muscles.tissue.raw=new Float32Array(this.muscles.base.length)),this.depth=new Ce(this.muscles.mesh.geometry,new di({colorWrite:!1,side:be})),this.depth.renderOrder=2,this.root.add(this.bones.mesh,this.muscles.mesh,this.depth),this.credit=t.credit+`
`+js}update(t,e,n=!1){let i=Wp(e,n);if(t.coupled&&!i&&t.applyTissue(null),!!_i(e,n)){if((this.units!==t.units||this.draft!==n)&&(this.bones.rig!==t.rig&&(this.envelope=Bp(t)),this.bones.update(t,e,this.envelope),this.units=t.units,this.draft=n,this.pending={model:t,state:e,draft:n}),e.look.solo){let r=this.find(e.look.solo);!r||r.soft&&e.look.layer==="bone"?e.look.solo="":this.selection=r}(this.musclesVisible(e.look)||i)&&this.ensureMuscles(),i&&!t.coupled&&this.muscles.tissue.couple(t,this.muscles.mesh.geometry.attributes.position.array,e.settings.flex/100)}}musclesVisible({layer:t,solo:e,muscleOpacity:n}){return e?this.muscles.groups.has(e):t==="muscle"||t==="overlay"&&n>0}ensureMuscles(){if(!this.pending)return;let{model:t,state:e,draft:n}=this.pending;this.muscles.update(t,e,this.envelope,n),this.pending=null}find(t){return(this.muscles.groups.get(t)||this.bones.groups.get(t))?.[0]}activeParts(t){return t.soft?this.muscles.groups.get(t.title).filter(e=>e.material?.unit):[]}positions(t){let e=this.muscles.groups.has(t)?this.muscles:this.bones,n=e.groups.get(t);if(!n)return;e.soft&&this.ensureMuscles();let i=n.at(-1);return e.mesh.geometry.attributes.position.array.subarray(n[0].start*3,(i.start+i.count)*3)}show({look:t}){if(this.root.visible=t.layer!=="body",!this.root.visible)return;let e=t.layer==="overlay"&&!t.solo,n=this.muscles.mesh;this.muscles.section(t.solo?"all":t.section),this.bones.restrict(t.solo),this.muscles.restrict(t.solo),n.visible=this.musclesVisible(t),n.visible&&this.ensureMuscles(),n.castShadow=!e;let i=!t.solo&&t.highlight&&this.selection?.title||"";this.bones.material(t.finish,i),n.visible&&this.muscles.material(t.finish,i);let r=n.material;r.opacity=e?t.muscleOpacity/100:1,r.transparent=r.opacity<1,r.depthWrite=!r.transparent,this.depth.visible=n.visible&&r.transparent,r.forceSinglePass=!0}*visibleMeshes(t){this.show(t);for(let e of[this.bones,this.muscles]){if(!e.mesh.visible)continue;let{geometry:n,material:i}=e.mesh;for(let[r,o]of e.groups){let a=o[0],l=o.at(-1);if(e.hidden(a)||t.look.solo&&t.look.solo!==r)continue;let c=d=>d.subarray(a.start*3,(l.start+l.count)*3),h=e.faces.subarray(a.faceStart*3,l.faceEnd*3);yield{name:r,opacity:i.opacity,colors:c(e.colors),positions:c(n.attributes.position.array),normals:c(n.attributes.normal.array),indices:h.map(d=>d-a.start)}}}}pick(t){let{bones:e,muscles:n}=this,i=[e.mesh,n.mesh].filter(o=>o.visible),[r]=t.intersectObjects(i,!1);return r?.object.userData.layer.pick(r.faceIndex)}dispose(){this.depth.material.dispose(),this.bones.dispose(),this.muscles.dispose()}};var _1={跟腱:"跟腱随小腿和足部运动。模型沿腱的长轴提供较强的抗拉阻力，跟腱本身不主动收缩。",髂胫束:"大腿外侧的带状筋膜。模型按当前体型估计长轴，沿长轴的抗拉阻力高于横向。髂胫束本身不主动收缩。",胸大肌:"图谱分锁骨部、胸肋部和腹部。抬臂时，靠近肱骨的一端随上臂走，胸骨侧随胸廓走。中间的牵拉由程序估算。",胸小肌:"在胸大肌深面，连接肋骨和肩胛骨喙突。试试耸肩，观察肌肉靠近肩胛骨的一端。",肱二头肌:"长头和短头都起自肩胛骨，远端通过肌腱连至桡骨。图谱中短头的网格在肘上方结束，未单独延伸到桡骨。",肋弓软骨:"3.0 图谱将这部分合为一个原件。按位置配到下部肋骨的前端，随胸廓移动，未模拟呼吸。",前锯肌:"从胸廓外侧延伸到肩胛骨内侧缘。肩胛骨会随抬臂转动。肋面上的滑动和肌肉厚度是近似的。",颈阔肌:"从胸肩浅筋膜向上延伸到下颌和面部。锁骨附近用骨面运动近似这层薄肌的牵拉，未模拟表情。",胸锁乳突肌:"胸骨端与锁骨端分别跟随胸廓和锁骨。两个头之间的过渡按距离推算。",腹直肌:"腹白线两侧各一条。下端有腱膜遮挡，点眼睛可看整条肌肉。体表分块由造型参数控制，腱划的数量与位置因人而异。",腹白线:"位于左右腹直肌之间。转身时与腹直肌、周围腱膜一起分担扭转。模型估算腹壁的拉伸和剪切，未分开模拟腹直肌鞘的每一层。",腹外斜肌:"腹侧壁的浅层。浅色示意腹直肌附近的腱膜，边界按距离估算。可分层查看深面的肌肉。",腹内斜肌:"在腹外斜肌和腹横肌之间。浅色示意腱膜，边界按距离估算。脐上的一段分为前后两层包绕腹直肌。",腹横肌:"腹侧壁深层。浅色示意腱膜，边界按距离估算。未模拟呼吸和腹内压。",背阔肌:"从腰背广泛汇聚到肱骨。抬臂时靠近肱骨的一端随臂移动，腋后襞附近的弯曲由程序估算。",斜方肌:"图谱包含上、中、下部。肌肉随颈背、肩胛骨和锁骨运动。三部分之间的牵拉经过近似处理。",肩胛骨:"联动时，朝向变化取自抬臂实测数据的拟合。静止位置、左右对称和向后伸臂的运动仍是估计。",锁骨:"胸锁和肩锁两处支点随体型配准。锁骨长度保持不变，轴向旋转按文献趋势估算。",髌骨:"屈膝时的转角和外侧位移参考负重弓步研究。前后滑动按几何估算，超过 135° 的部分为外推。",桡骨:"旋转前臂时，桡骨绕尺骨一侧转动。肘腕支点和转轴按模型估算。",膈肌:"保留图谱形状并跟随躯干，未模拟呼吸周期。"};function Xp(s,t){let n=(t.soft?s.muscles:s.bones).groups.get(t.title),i=s.activeParts(t),r=!t.id.startsWith("FJ"),o=r?"3.0":"4.0",a=r?"https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/":"https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html",l=t.side==="r"?"由左侧镜像":t.side==="l"?"左侧来源":"未镜像",c=_1[t.label]||(t.space==="skull"?"头面部按外形缩放。眼眶、口腔和牙齿的对应关系较粗，未绑定表情。":i.length?"随动作变化的响应值表示造型强度。肌腹隆起经过估算，无法由此读出肌力。":t.soft?"模型根据附着点和周围组织的牵拉估算被动变形。这部分未单独设置主动收缩。":"形体取自图谱，关节中心与运动轴由模型近似。");return{version:o,url:a,side:l,note:c,group:n,active:i}}var Bc=Math.PI/180,hu=[18,180],[qp,kc]=hu;function $p(s){return s.ortho?0:Math.round(1+99*(kc/s.focal-1)/(kc/qp-1))}function Yp(s,t){s.ortho=t===0,s.ortho||(s.focal=kc/(1+(t-1)/99*(kc/qp-1)))}function Vc(s,t){let e=s*Bc,n=t*Bc;return new P(Math.sin(e)*Math.cos(n),Math.sin(n),Math.cos(e)*Math.cos(n))}function Gc(){return{target:[0,.87,0],azimuth:24,elevation:5,roll:0,span:2.1,focal:62,ortho:!1}}var zc=class{perspective=new tn;orthographic=new pi;aspect=1;sync(t){let{target:e,azimuth:n,elevation:i,span:r,roll:o,focal:a,ortho:l}=t,c=this.current=l?this.orthographic:this.perspective,h=l?6:r*a/24,d=new P().fromArray(e);return c.position.copy(Vc(n,i)).multiplyScalar(h).add(d),c.lookAt(d),c.rotateZ(o*Bc),c.near=Math.max(.006,h-4),c.far=h+8,l?(c.top=r/2,c.bottom=-c.top,c.right=c.top*this.aspect,c.left=-c.right):(c.fov=Math.atan(12/a)*2/Bc,c.aspect=this.aspect),c.updateProjectionMatrix(),c.updateMatrixWorld(),c}fit(t,e,n=1.18){let i=this.sync(t),r=i.quaternion.clone().invert(),o=new P,a=1/0,l=1/0,c=-1/0,h=-1/0,d=-1/0,u=1/0;for(let g=0;g<e.length;g+=3)o.fromArray(e,g).applyQuaternion(r),a=Math.min(a,o.x),c=Math.max(c,o.x),l=Math.min(l,o.y),h=Math.max(h,o.y),d=Math.max(d,o.z),u=Math.min(u,o.z);let f=new P((a+c)/2,(h+l)/2,(d+u)/2),p=.1;for(let g=0;g<e.length;g+=3){o.fromArray(e,g).applyQuaternion(r).sub(f);let m=t.ortho?0:o.z*24/t.focal;p=Math.max(p,2*n*Math.max(Math.abs(o.y),Math.abs(o.x)/this.aspect)+m)}t.target=f.applyQuaternion(i.quaternion).toArray(),t.span=Tt(p,.06,35),this.sync(t)}pan(t,e,n,i){let r=new P(-e,n,0).multiplyScalar(t.span/i).applyQuaternion(this.current.quaternion);t.target=r.add(new P().fromArray(t.target)).toArray()}zoom(t,e,n,i,r){let o=t.span;t.span=Tt(o*e,.06,35),this.pan(t,n*(1-o/t.span),i*(1-o/t.span),r)}};var Hc=class{constructor(t){this.samples={l:[],r:[]},this.faces=[];let e=t.indices.filter((r,o)=>o%4===0),n=new Uint8Array(t.count);for(let[r,o]of e.entries()){let a=t.bones[o][0];Kn(a)?this.samples[a.at(-1)].push(r):/arm_|^clavicle_/.test(a)||(n[r]=1)}let i=t.quads;for(let r=0;r<i.length;r+=4){let o=i[r],a=i[r+1],l=i[r+2],c=i[r+3];n[o]&&n[a]&&n[l]&&n[c]&&this.faces.push(o,a,l,o,l,c)}}measure(t,e){let n=new rn,i=[],r=new P,o=this.samples[e];for(let f=0;f<o.length;f+=5){let p=new P().fromArray(t,3*o[f]);n.expandByPoint(p),i.push(p)}let a=new P,l=0;n.min.y<-.001&&(l=-n.min.y,a.y=l);let c=[],h=this.faces;n.expandByScalar(.125);for(let f=0;f<h.length;f+=3){if(!n.containsPoint(r.fromArray(t,3*h[f])))continue;let p=new wn(r.clone(),new P().fromArray(t,3*h[f+1]),new P().fromArray(t,3*h[f+2]));c.push({tri:p,normal:p.getNormal(new P)})}let d=new P,u=0;for(let f of i){let p=.0121,g,m=0;for(let{tri:x,normal:y}of c){x.closestPointToPoint(f,r);let M=r.distanceToSquared(f);M<p&&(p=M,m=r.sub(f).dot(y),g=y)}m<.001||m*m<.4*p||(l=Math.max(l,m),u+=m,d.addScaledVector(g,m))}return u&&a.addScaledVector(d,l/u),{depth:l,correction:a}}resolve(t,e){let n={...e,pose:structuredClone(e.pose)},i=!1,r=0;for(let o of Ge){let a="hand_"+o,l=this.measure(t.posed,o);if(!e.pose.pins[a])for(let c=0;c<6&&l.depth>.0015;c++){let h=t.rig,d=h.byName[a],u=l.correction.clone().multiplyScalar(1.15).clampLength(0,.06),f=d.pos.clone().add(u),p=d.frame.clone();h.reach(n.pose,a,f,n.settings),h.orientEnd(n.pose,a,p,n.settings.limits),t.update(n);let g=this.measure(t.posed,o);if(g.depth>=l.depth-1e-4||t.pinError>.008){n.pose=structuredClone(e.pose),t.update(e);break}l=g,e.pose=structuredClone(n.pose),i=!0}r=Math.max(r,l.depth)}return{moved:i,remaining:r}}};var Jp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Wi=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Ru(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,n,i){let r=new pu,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,e,i).catch(n)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,i,r,e)})}},Zt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},uu="KHR_mesh_quantization",bn={};bn[Te]=Zt.NEAREST;bn[da]=Zt.NEAREST_MIPMAP_NEAREST;bn[os]=Zt.NEAREST_MIPMAP_LINEAR;bn[Ve]=Zt.LINEAR;bn[Ws]=Zt.LINEAR_MIPMAP_NEAREST;bn[Fn]=Zt.LINEAR_MIPMAP_LINEAR;bn[An]=Zt.CLAMP_TO_EDGE;bn[Cs]=Zt.REPEAT;bn[Is]=Zt.MIRRORED_REPEAT;var Zp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},v1=new Ut,jp=12,M1=1179937895,b1=2,Kp=8,S1=1313821514,w1=5130562;function vi(s,t){return s.length===t.length&&s.every(function(e,n){return e===t[n]})}function A1(s){return new TextEncoder().encode(s).buffer}function T1(s){return vi(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function E1(s,t,e){let n={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=t;i<t+e;i++)for(let r=0;r<s.itemSize;r++){let o;s.itemSize>4?o=s.array[i*s.itemSize+r]:(r===0?o=s.getX(i):r===1?o=s.getY(i):r===2?o=s.getZ(i):r===3&&(o=s.getW(i)),s.normalized===!0&&(o=Qr.normalize(o,s.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function Qp(s){return Math.ceil(s/4)*4}function fu(s,t=0){let e=Qp(s.byteLength);if(e!==s.byteLength){let n=new Uint8Array(e);if(n.set(new Uint8Array(s)),t!==0)for(let i=s.byteLength;i<e;i++)n[i]=t;return n.buffer}return s}function du(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function R1(s,t){if(typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas){let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),s.convertToBlob({type:t,quality:e})}else return new Promise(e=>s.toBlob(e,t))}var pu=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let i=this,r=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),d=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),d.length>0&&(o.extensionsRequired=d),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let u=new FileReader;u.readAsArrayBuffer(c),u.onloadend=function(){let f=fu(u.result),p=new DataView(new ArrayBuffer(Kp));p.setUint32(0,f.byteLength,!0),p.setUint32(4,w1,!0);let g=fu(A1(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(Kp));m.setUint32(0,g.byteLength,!0),m.setUint32(4,S1,!0);let x=new ArrayBuffer(jp),y=new DataView(x);y.setUint32(0,M1,!0),y.setUint32(4,b1,!0);let M=jp+m.byteLength+g.byteLength+p.byteLength+f.byteLength;y.setUint32(8,M,!0);let v=new Blob([x,m,g,p,f],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(v),b.onloadend=function(){e(b.result)}}}else if(o.buffers&&o.buffers.length>0){let u=new FileReader;u.readAsDataURL(c),u.onloadend=function(){let f=u.result;o.buffers[0].uri=f,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in r.gltfExtensions)e.extensions[o]=r.gltfExtensions[o],i[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(t,i)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let n=new P;for(let i=0,r=t.count;i<r;i++)if(Math.abs(n.fromBufferAttribute(t,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let n=t.clone(),i=new P;for(let r=0,o=n.count;r<o;r++)i.fromBufferAttribute(n,r),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(r,i.x,i.y,i.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1,i={};(e.offset.x!==0||e.offset.y!==0)&&(i.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(i.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(i.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function n(f){return f.colorSpace===Qe?function(g){return g<.04045?g*.0773993808:Math.pow(g*.9478672986+.0521327014,2.4)}:function(g){return g}}t instanceof Ii&&(t=await this.decompressTextureAsync(t)),e instanceof Ii&&(e=await this.decompressTextureAsync(e));let i=t?t.image:null,r=e?e.image:null,o=Math.max(i?i.width:0,r?r.width:0),a=Math.max(i?i.height:0,r?r.height:0),l=du();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let f=n(t),p=c.getImageData(0,0,o,a).data;for(let g=2;g<p.length;g+=4)h.data[g]=f(p[g]/256)*256}if(r){c.drawImage(r,0,0,o,a);let f=n(e),p=c.getImageData(0,0,o,a).data;for(let g=1;g<p.length;g+=4)h.data[g]=f(p[g]/256)*256}c.putImageData(h,0,0);let u=(t||e).clone();return u.source=new ui(l),u.colorSpace=kn,u.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),u}async buildNormalMapTextureAsync(t,e,n){t instanceof Ii&&(t=await this.decompressTextureAsync(t));let i=t.image,r=du();r.width=i.width,r.height=i.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),l=a.data;for(let h=0;h<l.length;h+=4)e&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);o.putImageData(a,0,0);let c=t.clone();return c.source=new ui(r),c}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,i,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case Zt.BYTE:case Zt.UNSIGNED_BYTE:a=1;break;case Zt.SHORT:case Zt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=t.itemSize*a;r===Zt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Qp(i*l),h=new DataView(new ArrayBuffer(c)),d=0;for(let p=n;p<n+i;p++){for(let g=0;g<t.itemSize;g++){let m;t.itemSize>4?m=t.array[p*t.itemSize+g]:(g===0?m=t.getX(p):g===1?m=t.getY(p):g===2?m=t.getZ(p):g===3&&(m=t.getW(p)),t.normalized===!0&&(m=Qr.normalize(m,t.array))),e===Zt.FLOAT?h.setFloat32(d,m,!0):e===Zt.INT?h.setInt32(d,m,!0):e===Zt.UNSIGNED_INT?h.setUint32(d,m,!0):e===Zt.SHORT?h.setInt16(d,m,!0):e===Zt.UNSIGNED_SHORT?h.setUint16(d,m,!0):e===Zt.BYTE?h.setInt8(d,m):e===Zt.UNSIGNED_BYTE&&h.setUint8(d,m),d+=a}d%l!==0&&(d+=l-d%l)}let u={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(u.target=r),r===Zt.ARRAY_BUFFER&&(u.byteStride=l),this.byteOffset+=c,o.bufferViews.push(u),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){let o=fu(r.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(t,e,n,i){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=Zt.FLOAT;else if(t.array.constructor===Int32Array)a=Zt.INT;else if(t.array.constructor===Uint32Array)a=Zt.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=Zt.SHORT;else if(t.array.constructor===Uint16Array)a=Zt.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=Zt.BYTE;else if(t.array.constructor===Uint8Array)a=Zt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=t.count),i===0)return null;let l=E1(t,n,i),c;e!==void 0&&(c=t===e.index?Zt.ELEMENT_ARRAY_BUFFER:Zt.ARRAY_BUFFER);let h=this.processBufferView(t,a,n,i,c),d={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[t.itemSize]};return t.normalized===!0&&(d.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(d)-1}processImage(t,e,n,i="image/png"){if(t!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(t)||o.images.set(t,{});let h=o.images.get(t),d=i+":flipY/"+n.toString();if(h[d]!==void 0)return h[d];a.images||(a.images=[]);let u={mimeType:i},f=du();f.width=Math.min(t.width,l.maxTextureSize),f.height=Math.min(t.height,l.maxTextureSize);let p=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(p.translate(0,f.height),p.scale(1,-1)),t.data!==void 0){e!==yn&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>l.maxTextureSize||t.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let m=new Uint8ClampedArray(t.height*t.width*4);for(let x=0;x<m.length;x+=4)m[x+0]=t.data[x+0],m[x+1]=t.data[x+1],m[x+2]=t.data[x+2],m[x+3]=t.data[x+3];p.putImageData(new ImageData(m,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)p.drawImage(t,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(R1(f,i).then(m=>r.processBufferViewImage(m)).then(m=>{u.bufferView=m})):u.uri=Fs.getDataURL(f,i);let g=a.images.push(u)-1;return h[d]=g,g}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let n={magFilter:bn[t.magFilter],minFilter:bn[t.minFilter],wrapS:bn[t.wrapS],wrapT:bn[t.wrapT]};return e.samplers.push(n)-1}async processTextureAsync(t){let n=this.options,i=this.cache,r=this.json;if(i.textures.has(t))return i.textures.get(t);r.textures||(r.textures=[]),t instanceof Ii&&(t=await this.decompressTextureAsync(t,n.maxTextureSize));let o=t.userData.mimeType,a=this.processImage(t.image,t.format,t.flipY,o),l={sampler:this.processSampler(t)};o==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=a,t.name&&(l.name=t.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(t,l)});let c=r.textures.push(l)-1;return i.textures.set(t,c),c}async processMaterialAsync(t,e){let n=this.cache,i=this.json,r=e!==void 0&&e.hasAttribute("tangent"),o=t.normalMap?t.uuid+":"+r:t.uuid;if(n.materials.has(o))return n.materials.get(o);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let a={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=t.color.toArray().concat([t.opacity]);if(vi(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),t.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=t.metalness,a.pbrMetallicRoughness.roughnessFactor=t.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let h=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),d={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(d,h),a.pbrMetallicRoughness.metallicRoughnessTexture=d}if(t.map){let h={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(h,t.map),a.pbrMetallicRoughness.baseColorTexture=h}if(t.emissive){let h=t.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let u={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(u,t.emissiveMap),a.emissiveTexture=u}}if(t.normalMap){let h=t.normalScale,d=h.x<0,u=r?h.y<0:h.y>0,f=t.normalMap;if(d||u){n.normalMaps.has(t.normalMap)===!1&&n.normalMaps.set(t.normalMap,{});let g=n.normalMaps.get(t.normalMap),m=`${d}:${u}`;g[m]===void 0&&(g[m]=await this.buildNormalMapTextureAsync(t.normalMap,d,u)),f=g[m]}let p={index:await this.processTextureAsync(f),texCoord:t.normalMap.channel};Math.abs(h.x)!==1&&(p.scale=Math.abs(h.x)),this.applyTextureTransform(p,t.normalMap),a.normalTexture=p}if(t.aoMap){let h={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(h.strength=t.aoMapIntensity),this.applyTextureTransform(h,t.aoMap),a.occlusionTexture=h}t.transparent?a.alphaMode="BLEND":t.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=t.alphaTest),t.side===be&&(a.doubleSided=!0),t.name!==""&&(a.name=t.name),this.serializeUserData(t,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(t,a)});let c=i.materials.push(a)-1;return n.materials.set(o,c),c}async processMeshAsync(t){let e=this.cache,n=this.json,i=[t.geometry.uuid];if(Array.isArray(t.material))for(let v=0,b=t.material.length;v<b;v++)i.push(t.material[v].uuid);else i.push(t.material.uuid);let r=i.join(":");if(e.meshes.has(r))return e.meshes.get(r);let o=t.geometry,a;t.isLineSegments?a=Zt.LINES:t.isLineLoop?a=Zt.LINE_LOOP:t.isLine?a=Zt.LINE_STRIP:t.isPoints?a=Zt.POINTS:a=t.material.wireframe?Zt.LINES:Zt.TRIANGLES;let l={},c={},h=[],d=[],u={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let p=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let b=o.attributes[v];if(v=u[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),e.attributes.has(this.getUID(b))){c[v]=e.attributes.get(this.getUID(b));continue}p=null;let _=b.array;v==="JOINTS_0"&&!(_ instanceof Uint16Array)&&!(_ instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),p=Wi.Utils.toTypedBufferAttribute(b,Uint16Array)):(_ instanceof Uint32Array||_ instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),p=Wi.Utils.toTypedBufferAttribute(b,Float32Array));let S=this.processAccessor(p||b,o);S!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,b),c[v]=S,e.attributes.set(this.getUID(b),S))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(c).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let v=[],b=[],w={};if(t.morphTargetDictionary!==void 0)for(let _ in t.morphTargetDictionary)w[t.morphTargetDictionary[_]]=_;for(let _=0;_<t.morphTargetInfluences.length;++_){let S={},E=!1;for(let R in o.morphAttributes){if(R!=="position"&&R!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}let I=o.morphAttributes[R][_],D=R.toUpperCase(),N=o.attributes[R];if(e.attributes.has(this.getUID(I,!0))){S[D]=e.attributes.get(this.getUID(I,!0));continue}let C=I.clone();if(!o.morphTargetsRelative)for(let O=0,z=I.count;O<z;O++)for(let F=0;F<I.itemSize;F++)F===0&&C.setX(O,I.getX(O)-N.getX(O)),F===1&&C.setY(O,I.getY(O)-N.getY(O)),F===2&&C.setZ(O,I.getZ(O)-N.getZ(O)),F===3&&C.setW(O,I.getW(O)-N.getW(O));S[D]=this.processAccessor(C,o),e.attributes.set(this.getUID(N,!0),S[D])}d.push(S),v.push(t.morphTargetInfluences[_]),t.morphTargetDictionary!==void 0&&b.push(w[_])}l.weights=v,b.length>0&&(l.extras={},l.extras.targetNames=b)}let g=Array.isArray(t.material);if(g&&o.groups.length===0)return null;let m=!1;if(g&&o.index===null){let v=[];for(let b=0,w=o.attributes.position.count;b<w;b++)v[b]=b;o.setIndex(v),m=!0}let x=g?t.material:[t.material],y=g?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,b=y.length;v<b;v++){let w={mode:a,attributes:c};if(this.serializeUserData(o,w),d.length>0&&(w.targets=d),o.index!==null){let S=this.getUID(o.index);(y[v].start!==void 0||y[v].count!==void 0)&&(S+=":"+y[v].start+":"+y[v].count),e.attributes.has(S)?w.indices=e.attributes.get(S):(w.indices=this.processAccessor(o.index,o,y[v].start,y[v].count),e.attributes.set(S,w.indices)),w.indices===null&&delete w.indices}let _=await this.processMaterialAsync(x[y[v].materialIndex],o);_!==null&&(w.material=_),h.push(w)}m===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(t,l)});let M=n.meshes.push(l)-1;return e.meshes.set(r,M),M}detectMeshQuantization(t,e){if(this.extensionsUsed[uu])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");let i=t.split("_",1)[0];Jp[i]&&Jp[i].includes(n)&&(this.extensionsUsed[uu]=!0,this.extensionsRequired[uu]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let n=t.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:t.right,ymag:t.top,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:i.perspective={aspectRatio:t.aspect,yfov:Qr.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(i.name=t.type),e.cameras.push(i)-1}processAnimation(t,e){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),t=Wi.Utils.mergeMorphTargetTracks(t.clone(),e);let r=t.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let h=r[c],d=oe.parseTrackName(h.name),u=oe.findNode(e,d.nodeName),f=Zp[d.propertyName];if(d.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(d.objectIndex):u=void 0),!u||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let p=1,g=h.values.length/h.times.length;f===Zp.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",g/=3):h.getInterpolation()===Qi?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new ue(h.times,p)),output:this.processAccessor(new ue(h.values,g)),interpolation:m}),o.push({sampler:a.length-1,target:{node:i.get(u),path:f}})}let l={name:t.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(t,l),n.animations.push(l),n.animations.length-1}processSkin(t){let e=this.json,n=this.nodeMap,i=e.nodes[n.get(t)],r=t.skeleton;if(r===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new ee;for(let d=0;d<r.bones.length;++d)a.push(n.get(r.bones[d])),c.copy(r.boneInverses[d]),c.multiply(t.bindMatrix).toArray(l,d*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new ue(l,16)),joints:a,skeleton:n.get(o)}),i.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,n=this.options,i=this.nodeMap;if(e.nodes||(e.nodes=[]),t.pivot!==null)return await this._processNodeWithPivotAsync(t);let r={};if(n.trs){let a=t.quaternion.toArray(),l=t.position.toArray(),c=t.scale.toArray();vi(a,[0,0,0,1])||(r.rotation=a),vi(l,[0,0,0])||(r.translation=l),vi(c,[1,1,1])||(r.scale=c)}else t.matrixAutoUpdate&&t.updateMatrix(),T1(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(r.mesh=a)}else t.isCamera&&(r.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let o=e.nodes.push(r)-1;if(i.set(t,o),t.children.length>0){let a=[];for(let l=0,c=t.children.length;l<c;l++){let h=t.children[l];if(h.visible||n.onlyVisible===!1){let d=await this.processNodeAsync(h);d!==null&&a.push(d)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,r)}),o}async _processNodeWithPivotAsync(t){let e=this.json,n=this.options,i=this.nodeMap,r=t.pivot,o={},a=t.quaternion.toArray(),l=[t.position.x+r.x,t.position.y+r.y,t.position.z+r.z],c=t.scale.toArray();vi(a,[0,0,0,1])||(o.rotation=a),vi(l,[0,0,0])||(o.translation=l),vi(c,[1,1,1])||(o.scale=c),o.extras={pivot:r.toArray()},t.name!==""&&(o.name=String(t.name)),this.serializeUserData(t,o);let h=e.nodes.push(o)-1;i.set(t,h);let d={},u=[-r.x,-r.y,-r.z];if(vi(u,[0,0,0])||(d.translation=u),t.isMesh||t.isLine||t.isPoints){let g=await this.processMeshAsync(t);g!==null&&(d.mesh=g)}else t.isCamera&&(d.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let p=[e.nodes.push(d)-1];if(t.children.length>0){let g=[];for(let m=0,x=t.children.length;m<x;m++){let y=t.children[m];if(y.visible||n.onlyVisible===!1){let M=await this.processNodeAsync(y);M!==null&&g.push(M)}}g.length>0&&(d.children=g)}return o.children=p,await this._invokeAllAsync(function(g){g.writeNode&&g.writeNode(t,o)}),h}async processSceneAsync(t){let e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);let i={};t.name!==""&&(i.name=t.name),e.scenes.push(i);let r=[];for(let o=0,a=t.children.length;o<a;o++){let l=t.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(i.nodes=r),this.serializeUserData(t,i)}async processObjectsAsync(t){let e=new fi;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(t)});let n=[];for(let i=0;i<t.length;i++)t[i]instanceof fi?await this.processSceneAsync(t[i]):n.push(t[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);if(t.length===1)for(let i=0;i<e.animations.length;++i)this.processAnimation(e.animations[i],t[0]);else for(let i=0;i<t.length;i++){let r=e.animations[i]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],t[i])}await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,n=this.plugins.length;e<n;e++)await t(this.plugins[e])}},mu=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let n=this.writer,i=n.json,r=n.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},r[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},gu=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},i[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},xu=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await n.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await n.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),n.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},yu=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let i=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},_u=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await n.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,t.iridescenceThicknessMap){let o={index:await n.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},vu=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await n.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Mu=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await n.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},bu=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let i=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Su=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(v1)&&!t.specularIntensityMap&&!t.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(t.specularIntensityMap){let o={index:await n.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){let o={index:await n.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},wu=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(t.sheenRoughnessMap){let o={index:await n.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await n.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Au=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(t.anisotropyMap){let o={index:await n.processTextureAsync(t.anisotropyMap)};n.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Tu=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Eu=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(t.bumpMap){let o={index:await n.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,i[this.name]=!0}},Ru=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let n=this.writer,i=t,r=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new ee,c=new P,h=new Ht,d=new P;for(let f=0;f<i.count;f++)i.getMatrixAt(f,l),l.decompose(c,h,d),c.toArray(r,f*3),h.toArray(o,f*4),d.toArray(a,f*3);let u={TRANSLATION:n.processAccessor(new ue(r,3)),ROTATION:n.processAccessor(new ue(o,4)),SCALE:n.processAccessor(new ue(a,3))};i.instanceColor&&(u._COLOR_0=n.processAccessor(i.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:u},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Wi.Utils={insertKeyframe:function(s,t){let n=s.getValueSize(),i=new s.TimeBufferType(s.times.length+1),r=new s.ValueBufferType(s.values.length+n),o=s.createInterpolant(new s.ValueBufferType(n)),a;if(s.times.length===0){i[0]=t;for(let l=0;l<n;l++)r[l]=0;a=0}else if(t<s.times[0]){if(Math.abs(s.times[0]-t)<.001)return 0;i[0]=t,i.set(s.times,1),r.set(o.evaluate(t),0),r.set(s.values,n),a=0}else if(t>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-t)<.001)return s.times.length-1;i[i.length-1]=t,i.set(s.times,0),r.set(s.values,0),r.set(o.evaluate(t),s.values.length),a=i.length-1}else for(let l=0;l<s.times.length;l++){if(Math.abs(s.times[l]-t)<.001)return l;if(s.times[l]<t&&s.times[l+1]>t){i.set(s.times.slice(0,l+1),0),i[l+1]=t,i.set(s.times.slice(l+1),l+2),r.set(s.values.slice(0,(l+1)*n),0),r.set(o.evaluate(t),(l+1)*n),r.set(s.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return s.times=i,s.values=r,a},mergeMorphTargetTracks:function(s,t){let e=[],n={},i=s.tracks;for(let r=0;r<i.length;++r){let o=i[r],a=oe.parseTrackName(o.name),l=oe.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Ps)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let d;if(n[l.uuid]===void 0){d=o.clone();let f=new d.ValueBufferType(c*d.times.length);for(let p=0;p<d.times.length;p++)f[p*c+h]=d.values[p];d.name=(a.nodeName||"")+".morphTargetInfluences",d.values=f,n[l.uuid]=d,e.push(d);continue}let u=o.createInterpolant(new o.ValueBufferType(1));d=n[l.uuid];for(let f=0;f<d.times.length;f++)d.values[f*c+h]=u.evaluate(d.times[f]);for(let f=0;f<o.times.length;f++){let p=this.insertKeyframe(d,o.times[f]);d.values[p*c+h]=o.values[f]}}return s.tracks=e,s},toTypedBufferAttribute:function(s,t){let e=new ue(new t(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let n=0,i=s.count;n<i;n++)for(let r=0;r<s.itemSize;r++)e.setComponent(n,r,s.getComponent(n,r));return e}};function Wc(s,t){let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download=t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}function tm(s){return new Blob([JSON.stringify(s,null,2)],{type:"application/json"})}function*C1({model:s,atlas:t},e){let{look:n}=e,i=fo(n);if(i){let{attributes:r,index:o}=s.geometry;yield{name:"Figure",opacity:i,color:n.layer==="body"?n.color:"#fff2df",positions:r.position.array,normals:r.normal.array,indices:o.array}}n.layer!=="body"&&(yield*t.visibleMeshes(e))}function I1(s,t){let e=[],n=[],i=1;function r(){e.push(n.join(`
`)+`
`),n=[]}n.push("# Paint Toolbox / meters / Y up");for(let{name:o,positions:a,normals:l,indices:c}of s){n.push("o "+o),i===1&&n.push(...t.split(/\r?\n/).map(h=>"# "+h));for(let[h,d]of[["v",a],["vn",l]])for(let u=0;u<d.length;u+=3)n.push(`${h} ${d[u].toFixed(6)} ${d[u+1].toFixed(6)} ${d[u+2].toFixed(6)}`),n.length>=8192&&r();for(let h=0;h<c.length;h+=3){let d=c[h]+i,u=c[h+1]+i,f=c[h+2]+i;n.push(`f ${d}//${d} ${u}//${u} ${f}//${f}`),n.length>=8192&&r()}i+=a.length/3}return n.length&&r(),new Blob(e,{type:"model/obj"})}async function P1(s,t){let e=new Map,n=[];for(let{name:r,positions:o,normals:a,indices:l,colors:c,color:h,opacity:d}of s){let u=new Rn;u.setAttribute("position",new ue(o,3)),u.setAttribute("normal",new ue(a,3)),c&&u.setAttribute("color",new ue(c,3)),u.setIndex(new ue(l,1));let f=(h??"atlas")+d;e.has(f)||e.set(f,new Yn({color:h??16777215,vertexColors:!!c,opacity:d,transparent:d<1,side:be}));let p=new Ce(u,e.get(f));p.name=r,n.push(p)}let i=await new Wi().parseAsync(n,{binary:!0,copyright:t});return new Blob([i],{type:"model/gltf-binary"})}function em(s,t,e){let n=_i(t)?s.atlas.credit:js,i=C1(s,t);return e==="glb"?P1(i,n):I1(i,n)}function L1(s,t){let e=new TextEncoder().encode("iTXtCopyright\0\0\0\0\0"+t),n=4294967295;for(let o of e){n^=o;for(let a=0;a<8;a++)n=n>>>1^(n&1?3988292384:0)}let i=new Uint8Array(e.length+8),r=new DataView(i.buffer);return r.setUint32(0,e.length-4),i.set(e,4),r.setUint32(e.length+4,n^4294967295),new Blob([s.slice(0,-12),i,s.slice(-12)],{type:"image/png"})}function N1(s){return new Promise((t,e)=>s.toBlob(n=>n?t(n):e(Error("导出失败，请减小尺寸。")),"image/png"))}function D1(s,t,e,n){let i=document.createElement("canvas"),r=t.camera,o=s.subject(t),{max:a,min:l}=new rn().setFromArray(o),c=Math.max(a.x-l.x,a.z-l.z)>(a.y-l.y)*.78,h=c?2:4,d=Math.floor(e/h),u=Math.round(c?d*.8:d*1.9);i.width=d*h,i.height=u*(4/h);let f=i.getContext("2d");s.resize(d,u),Object.assign(r,{ortho:!0,elevation:0,roll:0});let p=[0,90,180,-90].map(m=>{let x={...r,azimuth:m};return s.cameras.fit(x,o,1.1),x}),g=Math.max(...p.map(m=>m.span));for(let[m,x]of p.entries())t.camera={...x,span:g},s.draw(t,{transparent:n,clean:!0}),f.drawImage(s.renderer.domElement,m%h*d,Math.floor(m/h)*u);return i}async function nm(s,t,{size:e,transparent:n,sheet:i}){let r=s.renderer.domElement,o=r.width,a=r.height,l=structuredClone(t);l.look.highlight=!1;let c=s.renderer.capabilities.maxTextureSize;if(e>c)throw Error("当前设备不支持此分辨率，请减小尺寸。");let h;try{if(i)h=D1(s,l,e,n);else{let u=e/Math.max(o,a);s.resize(o*u,a*u),s.draw(l,{transparent:n}),h=r}let d=await N1(h);if(s.renderer.getContext().isContextLost())throw Error("图形设备内存不足，请减小尺寸。");return _i(l)?L1(d,s.atlas.credit):d}finally{s.resize(o,a),s.draw(t)}}var F1={undo:"M9 5 3 11l6 6M4 11h10q7 0 7 8",redo:"M15 5l6 6-6 6M20 11H10q-7 0-7 8",open:"M3 18V5q0-1 1-1h5l3 3h7q1 0 1 1v2M3 19h16l3-9H6z",save:"M4 3h13l4 4v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4q0-1 1-1zM7 3v6h9V3M7 21v-8h10v8",download:"M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.3 9a2.7 2.7 0 1 1 4 2.3c-1.2.7-1.3 1.3-1.3 2.2M12 17h.01",add:"M12 5v14M5 12h14",star:"m12 3 2.8 5.8 6.5.9-4.7 4.5 1.2 6.4L12 17.5l-5.8 3.1 1.2-6.4-4.7-4.5 6.5-.9z",bookmark:"M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z",mirror:"M12 2v3m0 4v6m0 4v3M8 6 2 18h6zM16 6l6 12h-6z",pin:"M8 4h8M9 4v6l-4 5h14l-4-5V4m-3 11v6",swap:"M4 8h16l-4-4M20 16H4l4 4",pose:"M13 4a1.7 1.7 0 1 1-3.4 0A1.7 1.7 0 1 1 13 4M4 8l8 1 8-4m-8 4-2 6 6 1 2 5M10 15l-5 6",body:"M14.2 4a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0M3 8.5h18M8 9l1.5 5-1 7.5M16 9l-1.5 5 1 7.5M12 15v6.5",light:"M12 3v2m0 14v2M3 12h2m14 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",reset:"M4 11a8 8 0 1 1 1 6M4 5v6h6",check:"m5 12 4 4 10-10",chevron:"m6 9 6 6 6-6",left:"m14 6-6 6 6 6",right:"m10 6 6 6-6 6",focus:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",frame:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M9 9h6v6H9z",expand:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",reduce:"M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4",grid:"M4 4h16v16H4zM9.3 4v16m5.4 0V4M4 9.3h16m0 5.4H4",points:"M9 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M19 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8.7 6.4l6.6 4.4m-.1 2.6-7.4 4.4",camera:"M8 7l2-3h4l2 3h4q1 0 1 1v11q0 1-1 1H4q-1 0-1-1V8q0-1 1-1zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",trash:"M4 6h16M6 6l1 14h10l1-14M9 6V3h6v3m-5 4v6m4-6v6",close:"M5 5l14 14M19 5 5 19",stack:"m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",library:"M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",link:"M9 15l6-6m-5-2 2-2a5 5 0 1 1 7 7l-2 2m-3 3-2 2a5 5 0 1 1-7-7l2-2",eye:"M2 12q10-15 20 0-10 15-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",ruler:"M4 4h16v16H4zM4 9h5M4 12h3M4 15h5",plus:"M12 5v14M5 12h14",minus:"M5 12h14",drag:"M12 3v18M3 12h18m-3-3 3 3-3 3M6 9l-3 3 3 3m3 3 3 3 3-3M9 6l3-3 3 3"};function Hn(s,t=17){return'<svg class="fig-icon" aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+F1[s]+'"/></svg>'}var Iu=s=>((s+180)%360+360)%360-180,U1=["pelvis","spine_01","spine_03","neck_01","head","upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r","thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r"],Cu={calf_l:"foot_l",calf_r:"foot_r",lowerarm_l:"hand_l",lowerarm_r:"hand_r"};function $c(s,t,e,n){let{pose:i,settings:r}=s,o=Tt(n,..._n(t,e,r.limits));i.angles[t][e]=o,r.mirror&&an(t)&&(i.angles[gi(t)][e]=o)}function im(s,t){if(s.settings.mirror)for(let e of[Ee[t].mid,Ee[t].top])s.pose.angles[gi(e)]=[...s.pose.angles[e]]}function O1(s,t,e,n){let i=s.clone().project(t);return{x:(1+i.x)*e/2,y:(1-i.y)*n/2,visible:Math.abs(i.z)<1}}var Xc=s=>s.x.toFixed(1)+","+s.y.toFixed(1),mr=(s,t)=>'<path d="M'+Xc(s)+" L"+Xc(t)+'"/>',rm=s=>"translate("+Xc(s)+")",sm=(s,t,e="")=>'<circle class="'+e+'" cx="'+s.x+'" cy="'+s.y+'" r="'+t+'"/>';function B1(s,{point:t,share:e}){let n=s(t),i=s(t.clone().setY(.28*e)),r=i.x-n.x,o=i.y-n.y,a=Math.hypot(r,o);if(!n.visible||!i.visible||a<6)return"";let l=Math.atan2(o,r)*180/Math.PI,c=Math.min(6,a*.32);return`<g class="fig-load" transform="${rm(n)} rotate(${l})">
    <path d="M0 0H${a}m-${c} -${c}l${c} ${c} -${c} ${c}"/>
    <circle r="3.5"/></g>`}var qc=class{ray=new Xr;touches=new Map;marks=[];constructor(t,e,n){this.editor=t,this.canvas=e,this.svg=n;let i={signal:t.aborter.signal};e.addEventListener("contextmenu",r=>r.preventDefault(),i);for(let[r,o]of Object.entries({pointerdown:"down",pointermove:"move",pointerup:"end",pointercancel:"cancel",lostpointercapture:"cancel",dblclick:"focus",wheel:"wheel"}))e.addEventListener(r,this[o].bind(this),{...i,passive:!1});e.addEventListener("pointerleave",()=>{this.drag||this.hover(null)},i)}get camera(){return this.editor.stage.cameras.current}get height(){return this.canvas.clientHeight}get width(){return this.canvas.clientWidth}draw(){let{editor:t,camera:e,width:n,height:i}=this,{pose:r,settings:o,look:a}=t.state,l=x=>O1(x,e,n,i),c=t.model.rig.byName,h=x=>l(c[x].pos),d=t.selected,{center:u,polygon:f,inside:p,reactions:g}=t.model.balance,m="";if(o.ruler){let{min:x,max:y}=t.model.geometry.boundingBox,M=l(new P(u.x,x.y,u.z)),v=l(new P(u.x,y.y,u.z));m+='<g class="fig-ruler">';for(let b=0;b<=8;b++){let w=v.y+(M.y-v.y)*b/8;m+=mr({x:24,y:w},{x:n-12,y:w})+'<text x="10" y="'+(w+4)+'">'+b+"</text>"}m+="</g>"}if(o.balance){let x=l(u),y=l(u.clone().setY(0));if(m+='<g class="fig-balance '+(p?"stable":"off")+'">',f.length>2&&(m+='<polygon points="'+f.map(M=>Xc(l(M))).join(" ")+'"/>'),m+=mr(x,y)+sm(x,5)+sm(y,4)+"</g>",g)for(let M of Object.values(g))m+=B1(l,M)}if(this.marks=[],o.bones){m+='<g class="fig-structure">';for(let x of Object.values(c)){let y=l(x.pos),M=l(x.tip);y.visible&&M.visible&&(m+=mr(y,M)),x.parent&&y.visible&&(m+=mr(y,l(c[x.parent].tip)))}m+="</g>"}if(o.handles&&!a.solo){let x=t.state.camera.span<.58,y=new Set([...U1,d]);if(x)for(let v of Object.keys(se))(se[v].digit||v.startsWith("ball_"))&&y.add(v);let M=c[d];m+='<g class="fig-link">'+mr(h(d),l(M.tip))+"</g>";for(let v of y){let b=h(v);if(!b.visible||b.x<-10||b.x>n+10||b.y<-10||b.y>i+10)continue;let w=!!Ee[v],_=r.pins[v],S=d===v,E=!!se[v].digit,R=S?6:w?5.4:E?2.6:3.5;this.marks.push({...b,id:v,r:R});let I=S?"chosen":w?"ik":"fk";if(m+='<g data-joint="'+v+'" class="fig-marker '+I+'" transform="'+rm(b)+'">',_){let D=l(new P().fromArray(_.point));m+='<path class="fig-pin" d="M-7 -7H7V7H-7Z"/>',Math.hypot(D.x-b.x,D.y-b.y)>3&&(m+=mr({x:0,y:0},{x:D.x-b.x,y:D.y-b.y}))}else S&&(m+='<circle class="fig-halo" r="11"/>');m+='<circle r="'+R+'"/></g>'}}this.svg.innerHTML=m,this.hover(this.highlight&&this.marks.find(x=>x.id===this.highlight.id))}hover(t){this.highlight=t;let e=this.editor.root.querySelector(".fig-float-label");if(e.hidden=!t,t){let{id:n,x:i,y:r}=t,o=Ee[n]?"拖动定位":n==="pelvis"?"拖动平移":"拖动旋转";e.textContent=se[n].title+" · "+o,e.style.left=Tt(i,74,this.width-74)+"px",e.style.top=Math.max(32,r-16)+"px"}this.canvas.style.cursor=this.drag?"grabbing":t?"move":"grab"}point(t){let e=this.canvas.getBoundingClientRect();return new Xt(t.clientX-e.left,t.clientY-e.top)}closest(t,e=!1){let n,i=e?21:11;for(let r of this.marks){let o=Math.hypot(t.x-r.x,t.y-r.y)-.5*r.r;o<i&&(i=o,n=r)}return n}cast(t){return this.ray.setFromCamera(new Xt(t.x/this.width*2-1,1-t.y/this.height*2),this.camera),this.ray.ray}pick(t){this.cast(t);let{stage:e,model:n,state:i}=this.editor;if(i.look.layer!=="body"&&e.atlas){let o=e.atlas.pick(this.ray);return o&&{id:o.joint,part:o}}let[r]=this.ray.intersectObject(e.body,!1);if(r)return{id:n.pick(r.faceIndex)}}down(t){if(t.button>2)return;let e=this.point(t);this.canvas.setPointerCapture(t.pointerId),this.touches.set(t.pointerId,e);let n=this.editor;if(n.flush(),this.touches.size===2){let[h,d]=this.touches.values();this.drag={type:"pinch",distance:h.distanceTo(d),last:h.clone().lerp(d,.5)};return}if(this.touches.size>2)return;let i=t.button===0&&!t.altKey&&!n.space&&this.closest(e,t.pointerType==="touch"),r=i?.id;r&&n.select(r);let o=n.model.rig.byName[r],a=this.camera.getWorldDirection(new P),l=o&&new pn().setFromNormalAndCoplanarPoint(a,o.pos),c=t.button!==0||n.space?"pan":r?"joint":"orbit";n.begin(),this.drag={type:c,id:r,start:e,last:e,moved:!1,angles:r&&[...n.state.pose.angles[r]],base:o?.pos.clone(),plane:l,normal:a,startAt:o&&this.cast(e).intersectPlane(l,new P),depth:t.shiftKey,usePick:t.button===0&&!t.altKey&&!n.space},this.hover(i)}move(t){let e=this.point(t),n=this.drag;if(!n){this.hover(this.closest(e));return}if(!this.touches.has(t.pointerId))return;this.touches.set(t.pointerId,e);let i=this.editor,r=i.state.camera;if(n.type==="pinch"){if(this.touches.size<2)return;i.fitted=!1;let[o,a]=this.touches.values(),l=o.clone().lerp(a,.5),c=Math.max(1,o.distanceTo(a));i.stage.cameras.pan(r,l.x-n.last.x,l.y-n.last.y,this.height),i.stage.cameras.zoom(r,n.distance/c,l.x-this.width/2,l.y-this.height/2,this.height),n.distance=c,n.last=l}else{if(!n.moved&&e.distanceTo(n.start)<3)return;n.moved=!0;let o=e.x-n.last.x,a=e.y-n.last.y;n.type==="pan"&&(i.fitted=!1,i.stage.cameras.pan(r,o,a,this.height)),n.type==="orbit"&&(r.azimuth=Iu(r.azimuth-o*.4),r.elevation=Tt(r.elevation+a*.38,-89.9,89.9)),n.type==="joint"&&this.dragJoint(e,t.shiftKey),n.last=e}i.request(n.type==="joint",!0)}dragJoint(t,e){let n=this.editor,{id:i,start:r,angles:o}=this.drag,a=n.model.rig,{pose:l,settings:c,camera:h}=n.state,d=t.x-r.x,u=t.y-r.y,f=a.byName[i];if(Ee[i]||i==="pelvis"){let p=this.drag;if(p.depth!==e){p.depth=e,p.start=t,p.base=f.pos.clone(),p.startAt=this.cast(t).intersectPlane(p.plane,new P);return}let g;if(e)g=p.base.clone().addScaledVector(p.normal,-u*h.span/this.height);else{let m=this.cast(t).intersectPlane(p.plane,new P);if(!m||!p.startAt)return;g=m.sub(p.startAt).add(p.base)}g.clampScalar(-30,30),i==="pelvis"?(c.ground&&!Object.keys(l.pins).length&&Math.abs(g.y-p.base.y)>.001&&(c.ground=!1),l.root=g.toArray()):(l.pins[i]&&(l.pins[i].point=g.toArray()),a.reach(l,i,g,c),im(n.state,i))}else if(Cu[i]&&(l.pins[Cu[i]]||e)){let p=Cu[i];a.reach(l,p,a.byName[p].pos.clone(),c,(t.x-this.drag.last.x)*.85),im(n.state,p)}else{n.releaseChain(i);let p=(m,x)=>$c(n.state,i,m,o[m]+x),g=Oi(i);e&&o.length>2?p(2,d*.64):an(i)?(p(0,-u*.62),o.length>1&&p(1,g*d*.54)):(p(0,u*.45),p(1,d*.55))}}end(t){let e=this.drag;if(this.touches.delete(t.pointerId),!e||e.type==="pinch"&&this.touches.size)return;this.drag=null;let n=this.editor;if(!e.moved&&e.usePick&&!e.id){let i=this.pick(this.point(t));i&&n.select(i.id,i.part)}this.hover(null),n.commit()}cancel(t){this.touches.has(t.pointerId)&&(this.touches.delete(t.pointerId),this.drag&&(this.drag=null,this.hover(null),this.editor.commit()))}wheel(t){if(t.preventDefault(),this.drag)return;let e=this.editor,n=this.point(t),i=t.deltaY*(t.deltaMode?16:1),r=Math.exp(Tt(i*.0011,-.5,.5));e.begin(),e.fitted=!1,e.stage.cameras.zoom(e.state.camera,r,n.x-this.width/2,n.y-this.height/2,this.height),e.request(!1,!0),clearTimeout(this.wheelEnd),this.wheelEnd=setTimeout(()=>e.commit(),180)}focus(t){let e=this.point(t),n=this.closest(e)||this.pick(e);n&&this.editor.select(n.id,n.part),this.editor.action(n?.part?"focusPart":n?"focus":"fit")}dispose(){clearTimeout(this.wheelEnd)}};var gr={柔光:{azimuth:-40,elevation:42,key:255,fill:110,rim:120,softness:5,warmth:14,ao:70},侧光:{azimuth:79,elevation:28,key:335,fill:51,rim:71,softness:2,warmth:4,ao:65},顶光:{azimuth:-15,elevation:78,key:345,fill:72,rim:84,softness:3,warmth:18,ao:65},逆光:{azimuth:-135,elevation:34,key:420,fill:40,rim:145,softness:5,warmth:42,ao:40},底光:{azimuth:30,elevation:-30,key:220,fill:38,rim:57,softness:4,warmth:-24,ao:55}},Jc={clay:"塑像",toon:"分级明暗",ink:"线稿",flat:"剪影",normal:"法线"},xr={body:"体表",muscle:"肌肉",bone:"骨骼",overlay:"叠透"};function Zc(){return{...gr.柔光,follow:!0,shadow:!0,grid:!0,color:"#e5d3ba",background:"#c4cecf",finish:"clay",layer:"body",section:"all",outline:0,shell:22,muscleOpacity:65,highlight:!0,solo:""}}function om(s){let t=new Ce(new Pi(20,20),s);return t.rotation.x=-Math.PI/2,t}var Yc=class{cameras=new zc;scene=new fi;stage=new fi;screen=new pi(-1,1,1,-1,0,1);key=new ks;rim=new ks;sky=new Hr(16317695,12894657);clay=uo(new Yn({roughness:.75}));normal=new es;flat=new di({color:2107952});shell=new Yn({roughness:.72,transparent:!0,depthWrite:!1,color:16773855});constructor(t,e){let n=this.renderer=new Qa({canvas:t,alpha:!0,antialias:!1});n.setClearColor(0,0),n.shadowMap.enabled=!0,n.shadowMap.type=ns,this.target=new nn(1,1,{samples:Math.min(4,n.capabilities.maxSamples),depthTexture:new Dn(1,1)});let i=this.key;i.castShadow=!0,i.shadow.mapSize.set(1536,1536),i.shadow.normalBias=.002,i.shadow.bias=-14e-5,Object.assign(i.shadow.camera,{near:.5,far:10,left:-1.3,right:1.3,top:1.3,bottom:-1.3}),i.shadow.camera.updateProjectionMatrix();let r=this.body=new Ce(e.geometry,this.clay);r.receiveShadow=r.castShadow=!0;let o=this.shadow=om(uo(new zr({color:1582902,opacity:.27,depthWrite:!1})));o.receiveShadow=!0,this.grid=om(new gn({uniforms:{tint:{value:new Ut(5729905)},opacity:{value:.22}},vertexShader:Vp,fragmentShader:Gp,transparent:!0,depthWrite:!1,side:be})),this.grid.renderOrder=1,this.scene.add(r,i,i.target,this.rim,this.rim.target,this.sky,o,this.grid),this.uniforms={picture:{value:this.target.texture},distances:{value:this.target.depthTexture},pixel:{value:new Xt},unproject:{value:new ee},ao:{value:0},ink:{value:0},mode:{value:0},transparentOutput:{value:!1},lineScale:{value:1},backdrop:{value:new Ut}},this.quad=new Ce(new Pi(2,2),new gn({uniforms:this.uniforms,vertexShader:kp,fragmentShader:zp,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.stage.add(this.quad),this.model=e}resize(t,e){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),this.cameras.aspect=t/e,this.renderer.setSize(t,e,!1),this.target.setSize(t,e),this.uniforms.pixel.value.set(1/t,1/e),this.uniforms.lineScale.value=Math.max(1.05,e/680)}addAtlas(t){this.atlas=t,this.scene.add(t.root)}subject({look:t}){return t.solo&&this.atlas?.positions(t.solo)||this.model.posed}draw(t,{transparent:e=!1,clean:n=!1,draft:i=!1}={}){let{look:r,camera:o}=t,{renderer:a,body:l,uniforms:c,clay:h,shadow:d,grid:u,key:f,sky:p,rim:g}=this,m=this.cameras.sync(o),x=l.geometry.boundingBox.getCenter(new P),y=r.azimuth+(r.follow?o.azimuth:0);f.position.copy(Vc(y,r.elevation)).multiplyScalar(4.5).add(x),f.target.position.copy(x),f.color.set(16777215).lerp(new Ut(r.warmth>0?16760706:10075391),Math.abs(r.warmth)/100),f.intensity=r.key/100,f.shadow.radius=r.softness,p.intensity=r.fill/100,g.color.set(13494015),g.position.copy(Vc(y+158,30)).multiplyScalar(4).add(x),g.target.position.copy(x),g.intensity=r.rim/100;let v=(this.atlas?r.layer:"body")==="body",b=r.finish==="ink",w=r.finish==="flat",_=r.finish==="normal";h.color.set(r.color),l.visible=v||fo(r)>0,l.material=v?w||b?this.flat:_?this.normal:h:this.shell,l.renderOrder=v?0:4,l.castShadow=v,this.shell.opacity=fo(r),this.atlas?.show(t),f.castShadow=!w&&!_&&!b&&r.key>0,d.visible=!e&&!n&&r.shadow&&!b&&!w&&!_&&r.elevation>0,u.visible=!e&&!n&&r.grid&&!b,u.material.uniforms.tint.value.set(r.background).multiplyScalar(.35),u.material.uniforms.opacity.value=.23,c.ao.value=_||b||w||i?0:r.ao/100,c.mode.value=b?2:r.finish==="toon"?1:0,c.ink.value=r.outline/100,c.transparentOutput.value=e,c.backdrop.value.set(r.background),c.unproject.value.copy(m.projectionMatrixInverse),a.setRenderTarget(this.target),a.render(this.scene,m),a.setRenderTarget(null),a.render(this.stage,this.screen)}dispose(){this.atlas?.dispose();for(let t of[this.shadow,this.grid,this.quad])t.geometry.dispose(),t.material.dispose();for(let t of[this.clay,this.flat,this.normal,this.shell])t.dispose();this.key.shadow.dispose(),this.target.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};function Oe(s,t,e,{trunk:n=[],left:i=[],right:r=[],legL:o=[],legR:a=[],hands:l=["放松","放松"],plant:c=!1}){return{title:s,group:t,view:e,make:()=>{let d=xi(),u=(f,p)=>p.forEach((g,m)=>{if(g)for(let[x,y]of g.entries())d.angles[f[m]][x]=y});u(["pelvis","spine_01","spine_02","spine_03","neck_01","head"],n);for(let[f,p,g,m]of[["l",i,o,l[0]],["r",r,a,l[1]]])u(["upperarm","lowerarm","hand","clavicle"].map(x=>x+"_"+f),p),u(["thigh","calf","foot","ball"].map(x=>x+"_"+f),g),ic(d,f,m);return d},plant:c}}var k1=[[-5,14,-12],[13,5],[1,0]],am=[[0,7],[4]],cm=[[0,90],[0,-75]],z1=[[154,19,14],[14,-4],[0,12]],V1=[[4,5,6],[9],[-5]],lm=[[88,9,5],[90],[-2]],hm=[[110,18,8],[133],[-29]],um=["握拳","握拳"],jc=["张开","张开"],yr=[Oe("自然站立","站立",[24,5],{trunk:[[1,-7,4],[-3,1,-3],[0,3,-2],[1,10,-5],[-2,-7,1],[4,-13,1]],left:[[-9,16,-22],[22,3],[5,-4]],right:k1,legL:[[12,7,11],[21],[-9]],legR:[[-3,-1,3],[2],[-5]],plant:!0}),Oe("标准站姿","站立",[0,1],{left:am,right:am,legL:[[0,0,5]],legR:[[0,0,5]],plant:!0}),Oe("平举双臂","站立",[0,0],{left:cm,right:cm,hands:jc}),Oe("回眸","站立",[-138,8],{trunk:[[3,8,4],[-6,4,0],[-3,8,-3],[6,22,1],[7,27,-3],[1,36,-9]],left:[[-13,18,-29],[28,-18],[10]],right:[[8,18,-6],[28,-13]],legL:[[-3,4,12],[3],[-5]],legR:[[17,-1,15],[33],[5],[-12]]}),Oe("舒展","站立",[-18,7],{trunk:[[-4,5,8],[0,3,-7],[0,2,-9],[-7,12,-10],[-6,1,0],[-9,-24,3]],left:z1,right:[[120,65,-20],[50,-20],[-18]],hands:jc,legL:V1,legR:[[5,16,19],[3],[6]],plant:!0}),Oe("侧平衡","站立",[46,8],{trunk:[[9,0,-9],[5,0,6],[5,0,7],[6,0,3],[-10,8],[-12,15]],left:[[3,91],[7,-91]],right:[[-5,82],[8,-72]],hands:jc,legL:[[-35,46,34],[57],[44]],legR:[[12,-2,2],[5],[-4,12]]}),Oe("向前走","动态",[-45,6],{trunk:[[3,9,2],[0,-6,-2],[0,-6],[2,-9,3],[-3,5],[0,8]],left:[[-26,10,-9],[16]],right:[[15,10,-16],[23]],legL:[[27,2,6],[8],[-16]],legR:[[-18,6,4],[16],[7],[-45]]}),Oe("疾跑","动态",[-55,6],{trunk:[[15,9,2],[4,-6],[4,-7,4],[3,-15,0],[-12,5],[-10,12]],left:[[-44,18,16],[97,-5]],right:[[67,16,-19],[95,-7]],hands:um,legL:[[77,-1,7],[71],[-5]],legR:[[-26,7,1],[61],[30]]}),Oe("拳击","动态",[20,4],{trunk:[[7,-14,4],[6,13,-5],[4,15],[7,13],[4,-3],[-13,-6]],left:[[58,15,-26],[116,5],[2]],right:[[107,6,-2],[15,-78]],hands:um,legL:[[9,25,18],[36],[3]],legR:[[42,9,-8],[39],[-10]],plant:!0}),Oe("起跳","动态",[38,-12],{trunk:[[-10,-14,6],[-5,7,-4],[0,8,0],[-5,12,-4],[-11,10],[-15,-8]],left:[[136,19,20],[14,-7],[-6]],right:[[-39,61,6],[24,-44],[4]],hands:jc,legL:[[-17,13,6],[87],[47]],legR:[[55,12,9],[100],[46]]}),Oe("深蹲","动态",[31,9],{trunk:[[23,0,0],[7],[4],[1],[-15],[-12]],left:[[114,9,-8],[13,-48]],right:[[114,9,-8],[13,-48]],legL:hm,legR:hm,plant:!0}),Oe("弓步","动态",[-48,7],{trunk:[[3,10],[5,-5],[1,-4],[5,-12],[-8,5],[-5,9]],left:[[73,13,-15],[20,8]],right:[[-30,62,12],[28,-43]],legL:[[83,10,1],[85],[-2]],legR:[[-40,11,18],[33],[11],[-53]]}),Oe("端坐","坐卧",[26,11],{trunk:[[2],[-5],[0],[7],[-4],[5]],left:[[8,12,-18],[84,-58],[8]],right:[[8,12,-18],[84,-58],[8]],legL:lm,legR:lm,plant:!0}),Oe("席地而坐","坐卧",[-23,12],{trunk:[[-20,9],[6,-4],[3],[5,0,-2],[11,-17],[15,-15]],left:[[-37,14,-16],[14,-42],[-69,4]],right:[[-42,23,-16],[14,-38],[-69,4]],legL:[[117,12,18],[103],[9]],legR:[[77,17,32],[22],[13]]}),Oe("单膝跪地","坐卧",[34,12],{trunk:[[7,1,0],[4,8,4],[1,3],[4,15],[-6,-7],[1,-14]],left:[[14,17,-22],[61,-55],[8]],right:[[-19,14],[20,-6]],legL:[[100.5,17,8],[76],[3.5]],legR:[[.5,10,5],[88],[48]]}),Oe("跪坐","坐卧",[28,12],{trunk:[[-4],[-4],[5],[5],[2],[9]],left:[[6,14,-14],[42,-52],[-10]],right:[[6,14,-14],[42,-52],[-10]],legL:[[54,8,8],[149],[54]],legR:[[54,8,8],[149],[54]]}),Oe("仰卧","坐卧",[58,30],{trunk:[[-90],[0],[-1],[1],[1,4],[-2,24]],left:[[-13,35,10],[14,54]],right:[[-16,21,15],[21,55]],legL:[[2,7,13],[8.5],[13]],legR:[[3,9,18],[10],[21]]}),Oe("侧卧","坐卧",[14,25],{trunk:[[-2,0,-90],[1,3],[3],[5,9,3],[8,9,5],[3,-9,4]],left:[[15,12,-8],[59,-46],[12]],right:[[162,8,0],[43,7],[2]],legL:[[56,-10,1],[83],[17]],legR:[[16,3,6.5],[38],[25]]})];function fm(s,t){let{rig:e}=s,{pose:n,settings:i}=t,r=["foot_l","foot_r"].map(a=>e.byName[a]),o=Math.max(...r.map(a=>a.pos.y));for(let a of r){let l=a.pos.clone().setY(o);e.reach(n,a.name,l,i);let c=Math.atan2(a.tip.x-a.pos.x,a.tip.z-a.pos.z),h=a.frame.clone().set(0,Math.sin(c/2),0,Math.cos(c/2));e.orientEnd(n,a.name,h,i.limits)}s.update(t)}var _r=class{constructor(t){this.data=t,this.surface=new ar(t.count,t.quads),this.geometry=this.surface.geom,this.flexed=new Float32Array(t.count*3),this.posed=new Float32Array(this.flexed.length)}reshape(t){let{positions:e,anchors:n}=Yd(this.data,t);qd(this.data,e,n),this.base=e,this.rig=new oo(this.data,n),this.restRig=new oo(this.data,n),this.restRig.solve(xi(),{shoulders:!0}),this.muscleLines=Ip(this.restRig),this.matrices=cr(this.rig.skinBones),this.binding=wc(this.rig,e,this.data.indices,this.data.weights,4),Mp(this.rig,t,e,this.binding),this.fields=yp(this.rig,this.data,e,t),this.tension=new or(this.data,this.surface.edges,this.base,this.rig),this.shapeKey=JSON.stringify(t)}update({shape:t,pose:e,settings:n}){this.coupled=!1,JSON.stringify(t)!==this.shapeKey&&this.reshape(t);let{rig:i,data:r,posed:o,geometry:a}=this;this.pinError=i.solve(e,n);let l=n.ground&&!Object.keys(e.pins).length;cr(i.skinBones,this.matrices);let{indices:c,weights:h,stride:d}=this.binding;ds(this.base,o,this.matrices,c,h,d);let u=n.flex/100,f=u&&xp(i,Sc(o,Mc(o,r.quads),r,l).reactions);if(this.units=Pp(this.muscleLines,i,f,u),u?(_p(this.base,this.flexed,this.fields,this.units),ds(this.flexed,o,this.matrices,c,h,d)):this.flexed.set(this.base),this.tension.project(o),this.surface.update(o),l){let p=-a.boundingBox.min.y,g=new P(0,p,0);e.root[1]+=p,i.translate(g),cr(i.skinBones,this.matrices),a.boundingBox.translate(g),a.boundingSphere.translate(g);for(let m of[o,this.surface.output])for(let x=1;x<m.length;x+=3)m[x]+=p}this.balance=Sc(o,Mc(o,r.quads),r)}applyTissue(t,e,n){if(t)this.uncoupled??=new Float32Array(this.posed.length),this.uncoupled.set(this.posed),t.apply(this,e,n);else{if(!this.coupled)return;this.posed.set(this.uncoupled)}this.coupled=!!t,this.surface.update(this.posed),this.balance=Sc(this.posed,Mc(this.posed,this.data.quads),this.data)}pick(t){let{indices:e,quads:n}=this.data,i=n[t>>1];return this.rig.bones[e[i*4]].name}dispose(){this.geometry.dispose()}};var dm={stature:[75,"站高",162.6,175.5],span:[74,"指距",165.7,181.2],breadth:[11,"肩部外宽",45,50.9],chest:[24,"胸围",94,105.6],waist:[87,"脐位腰围",85.2,93.7],hips:[16,"臀围",101.8,101.7],hipWidth:[50,"臀宽",35.3,34.4],calf:[21,"右小腿围",37.2,39.2],foot:[36,"右足长",24.6,27.1]},Qc="https://tools.openlab.psu.edu/publicData/ANSURII-TR15-007.pdf",pm={waistWidth:[86,"脐位腰宽",29.8,32.5],waistDepth:[88,"脐位腰厚",20.9,23.4],hipDepth:[17,"臀厚",23.1,24.6],hipHeight:[18,"臀点高",83.1,88.5]},mm={chestDepth:[25,"胸厚",24.5,25.3],chestHeight:[26,"胸点高",116.9,128.9],waistHeight:[90,"脐高",97.7,105.5],ankle:[4,"右踝围",21.5,22.8]};function po(s,t,e){let n=s.index.array,i=s.attributes.position.array,r=[];for(let h=0;h<n.length;h+=3)if(!(e&&!e[n[h]]))for(let d=0;d<3;d++){let u=n[h+d]*3,f=n[h+(d+1)%3]*3;if(i[u+1]>t||i[f+1]<=t)continue;let p=(t-i[u+1])/(i[f+1]-i[u+1]);r.push({x:i[u]+p*(i[f]-i[u]),z:i[u+2]+p*(i[f+2]-i[u+2])});break}if(r.length<3)throw Error("测量平面未截到体表");let o=bc(r),a=0,l=o.at(-1);for(let h of o)a+=Math.hypot(h.x-l.x,h.z-l.z),l=h;let c=h=>Math.max(...o.map(d=>d[h]))-Math.min(...o.map(d=>d[h]));return{width:c("x"),depth:c("z"),length:a}}var Kc=class{constructor(t){this.model=new _r(t);let e=n=>Uint8Array.from({length:t.count},(i,r)=>n.test(t.bones[t.indices[r*4]][0]));this.trunk=e(/^(pelvis|spine|thigh|clavicle)/),this.leg=e(/^(thigh|calf|foot)_r/)}measure(t,e){let{model:n,trunk:i,leg:r}=this,{geometry:o}=n,a=xi(),l={shape:t,pose:a,settings:{shoulders:!0,limits:!0,ground:!1,flex:0}};n.reshape(t);let c=n.rig.byName,{upperarm_r:h,thigh_r:d,calf_r:u}=c,f=(V,$)=>{for(let et of Ge){let mt=V*.5+.033*t.height/174-Math.abs(c["thigh_"+et].head.x),Y=Math.asin(mt/(d.length+u.length))*180/Math.PI;a.angles["thigh_"+et]=[0,Y,0],a.angles["foot_"+et]=[0,-Y,0],a.angles["upperarm_"+et]=[0,$?90:0,0],a.angles["lowerarm_"+et]=$?[0,-90]:[90,0]}n.update(l)};f(0,!1);let p=o.boundingBox.max.y-o.boundingBox.min.y,g=o.attributes.position.array,m=h.pos.y-.42*h.length,x=h.pos.y+.2*h.length,y=-1/0,M=1/0,v=c.spine_03.pos.y,b=h.pos.y-v,w=[],_=[],S=-1/0,E=1/0;for(let V=0;V<g.length;V+=3){let $=g[V],et=g[V+1],mt=g[V+2];et>=m&&et<=x&&(y=Math.max(y,$),M=Math.min(M,$)),!(V>=3*i.length||!i[V/3])&&($<-.1*b&&et>v+.28*b&&et<v+.68*b&&(S=Math.max(S,mt),w.push([et,mt])),$<0&&et>d.pos.y-.27*d.length&&et<d.pos.y+.15*d.length&&(E=Math.min(E,mt),_.push([et,mt])))}let R=ac(w,S,p),I=ac(_,E,p),D=Bh(g),N=po(o,I,i),C=po(o,R,i),O=po(o,D,i),z=o.boundingBox.min.y;e?.({mesh:o,trunk:i,navel:D,seat:I,floor:z,pose:a});let F={stature:p,breadth:y-M,chest:C.length,waist:O.length,hips:N.length,hipWidth:N.width,chestDepth:C.depth,chestHeight:R-z,waistWidth:O.width,waistDepth:O.depth,waistHeight:D-z,hipDepth:N.depth,hipHeight:I-z};f(.1,!0),F.span=o.boundingBox.max.x-o.boundingBox.min.x,F.calf=0;for(let V=2;V<=11;V++){let $=u.pos.y-V*.05*u.length;F.calf=Math.max(F.calf,po(o,$,r).length)}F.ankle=1/0;for(let V=0;V<=10;V++){let $=u.tip.y+V*.022*u.length;F.ankle=Math.min(F.ankle,po(o,$,r).length)}let H=1/0,B=-1/0;for(let V=0;V<g.length;V+=3)g[V]>=0||g[V+1]>u.tip.y+.01||(H=Math.min(H,g[V+2]),B=Math.max(B,g[V+2]));F.foot=B-H;for(let V in F)F[V]*=100;return F}dispose(){this.model.dispose()}};var gm="此项目的肌肉模拟由于缺乏数据，极为困难，基本失败。请不要将此模型作为可信的参考，特别是当你需要真实解剖的时候。或许你可以在网上搜索一些更好的白模软件。不过如果你想要尝试的话，这个对于人体诸多维度的控制还是比较自由的。";function _e(s,t,e="",n="",i="",r=""){return`<button type="button" data-do="${s}" data-arg="${i}" title="${t}" aria-label="${t}" class="${r}${n?"":" fig-icon-only"}">${e?Hn(e):""}${n}</button>`}var ce=_e;function vr(s,t){return Object.entries(t).map(([e,n])=>ce(s,n,"",n,e)).join("")}function tl(s){return Object.entries(s).map(([t,e])=>`<option value="${t}">${e}</option>`).join("")}function xm(){return`<div class="fig-actions">
    <div class="fig-left-actions">
      ${ce("library","展开或收起姿势库","library","<span>姿势库</span>")}
      <i></i>${ce("undo","撤销 (Ctrl+Z)","undo")}${ce("redo","重做 (Ctrl+Shift+Z)","redo")}
      <i></i>${ce("flip","镜像整个姿势 (M)","mirror","<span>镜像</span>")}
      ${ce("resetPose","恢复自然站姿","reset","<span>还原姿势</span>")}
    </div>
    <div class="fig-files">
      ${ce("help","使用说明与素材许可 (?)","help")}
      ${ce("open","打开场景文件","open","<span>打开</span>")}
      <input type="file" accept=".json,application/json" hidden data-file>
      ${ce("save","保存场景文件 (Ctrl+S)","save","<span>保存</span>")}
      ${ce("export","导出图片","camera","<span>导出图片</span>")}
      ${ce("model","下载模型","download","下载模型","","fig-primary")}
    </div>
  </div>
  <div role="note" class="fig-warning" aria-label="肌肉模拟说明">
    <div>${gm}</div>${ce("dismissNotice","收起说明，可在使用说明中再查看","close")}
  </div>
  <div class="fig-work">
    <div class="fig-library fig-dock">
      <div class="fig-title-bar">
        <h2>姿势库</h2>
        <div>${ce("favorite","我的姿势","bookmark")}${ce("storePose","收藏当前姿势","add")}</div>
      </div>
      <div class="fig-filters">${vr("filter",{all:"全部",站立:"站立",动态:"动态",坐卧:"坐卧"})}</div>
      <div class="fig-poses fig-scroll">
        ${yr.map(({title:s,group:t},e)=>`<button class="fig-study" data-do="study" data-arg="${e}" data-group="${t}" aria-label="${s}">
          <span class="fig-preview" style="background-position:${e%6*20}% ${Math.floor(e/6)*50}%"></span>
          <span>${s}</span>${Hn("check",12)}</button>`).join("")}
      </div>
      <div class="fig-saved fig-scroll" hidden></div>
      <div class="fig-lib-foot"><label><input type="checkbox" data-hold> 切换姿势时保留视角</label></div>
    </div>
    <div class="fig-viewport" aria-label="三维画室">
      <div class="fig-frame">
      <canvas class="fig-canvas" aria-label="三维人体。拖动关节点摆姿势，拖动背景旋转，滚轮缩放，右键平移。" tabindex="0"></canvas>
      <svg class="fig-guides" aria-hidden="true"></svg>
      <div class="fig-float-label" hidden></div>
      ${`<div class="fig-modes fig-glass">${vr("layer",xr)}</div>`}
      <div class="fig-camera fig-glass">
        ${ce("projection","切换正交 / 透视投影","camera","<span></span>")}
        <input type="range" data-key="perspective" aria-label="透视强度" min="0" max="100" title="向右增强透视，最左为正交。双击恢复默认透视。">
        <output class="fig-lens"></output>
        ${ce("views","标准视角","chevron")}
      </div>
      <div class="fig-views fig-glass" hidden>${vr("view",{front:"正面",back:"背面",left:"左侧",right:"右侧",top:"俯视",bottom:"仰视"})}</div>
      <div class="fig-quick fig-glass">
        ${ce("toggle","关节控制点 (H)","points","","settings.handles")}
        ${ce("toggle","骨架连线 (X)","pose","","settings.bones")}
        ${ce("toggle","八等分辅助线","ruler","","settings.ruler")}
        ${ce("toggle","地面网格 (G)","grid","","look.grid")}
        <i></i>
        ${ce("fit","全身入画 (F)","frame")}
        ${ce("focus","聚焦所选关节 (.)","focus")}
        ${ce("expand","专注画面 (Tab)","expand")}
      </div>
      <div class="fig-toast" role="status" aria-live="polite" hidden></div>
      <div class="fig-attribution" hidden>解剖图层 · BodyParts3D · CC BY 4.0</div>
      </div>
      ${`<div class="fig-anatomy fig-glass" hidden>
        <div class="fig-part-actions">
          <select aria-label="选择解剖部位" data-part></select>
          ${ce("focusPart","聚焦选中部位","focus")}
          ${ce("isolate","单独显示选中部位","eye")}
        </div>
        <select data-section aria-label="解剖层次" title="移开遮挡的肌肉，保留周围结构" hidden>
          ${tl(Object.fromEntries(Object.entries(ln).map(([s,t])=>[s,t.name])))}
        </select>
        <div class="fig-part"></div>
        <div class="fig-opacity" hidden>
          <label>体表<input type="range" min="0" max="85" data-key="look.shell" aria-label="体表不透明度"></label>
          <label>肌肉<input type="range" min="0" max="100" data-key="look.muscleOpacity" aria-label="肌肉不透明度"></label>
        </div>
      </div>`}
    </div>
    <div class="fig-inspector fig-dock">
      <div class="fig-tabs">
        ${ce("tab","姿势","pose","姿势","pose")}
        ${ce("tab","体型","body","体型","shape")}
        ${ce("tab","画面与灯光","light","画面","look")}
      </div>
      <div class="fig-controls fig-scroll"></div>
    </div>
  </div>
  <div class="fig-status">
    <span class="fig-hint"></span>
    <span class="fig-note" hidden></span>
    <span class="fig-metrics"></span>
  </div><dialog class="fig-dialog"></dialog>`}function ym(s,t,e=""){return`<form>
    <div class="fig-title-bar"><h2>${s}</h2>${ce("close","关闭","close")}</div>
    <div class="fig-dialog-inner">${t}</div>
    ${e?`<div class="fig-dialog-foot">${ce("close","取消","","取消")}<button class="fig-primary" type="submit">${e}</button></div>`:""}
    <div class="fig-error" role="alert"></div>
  </form>`}var _m=`
  <label>导出内容<select name="format">
    <option value="png">当前画面 · PNG</option>
    <option value="sheet">正侧背四视图 · PNG</option>
    <option value="glb">当前模型 · GLB（带颜色）</option>
    <option value="obj">当前模型 · OBJ（网格与法线）</option>
  </select></label>
  <div class="fig-png-options">
    <label>长边尺寸<select name="size">
      <option value="1280">1280 px</option><option value="2048" selected>2048 px</option>
      <option value="3072">3072 px</option><option value="4096">4096 px</option>
    </select></label>
    <label class="fig-export-check"><input type="checkbox" name="transparent" checked> 透明背景，隐藏地面和投影</label>
    <p>自动隐藏关节点、辅助线和选择高亮。四视图使用统一比例的正交相机。</p>
  </div>
  <div class="fig-model-options" hidden>
    <b data-model-scope></b>
    <p>保留当前姿势和体型，单位为米，Y 轴向上。GLB 保留基础颜色与透明度，OBJ 只含网格与法线。</p>
    <p>下载的是静态模型，不含关节绑定、灯光或辅助线。要在画室继续编辑，请用「保存」下载场景 JSON。</p>
  </div>
  <div class="fig-credit-note" hidden>
      <p>文件中会写入 BodyParts3D 来源和许可信息。发布平台可能移除这些信息，分享时请一并附上署名。</p>
      <button type="button" data-credit>复制署名与许可</button>
      <textarea hidden rows="6" aria-label="解剖图层署名与许可" readonly></textarea>
    </div>`,vm=`
  <h3>肌肉模拟说明</h3>
  <p>${gm}</p>
  <h3>从一个姿势开始</h3>
  <p>左侧选择动作，点人体或关节点选中部位。青色手腕和脚踝可直接拖动，肘和膝会跟随弯曲。按住 Shift 拖动手脚可改变远近。拖骨盆移动全身，先固定双脚可练习下蹲。固定的手脚会尽量保持在目标位置。</p>
  <p>关节滑杆能微调角度。双击滑杆恢复默认值，点数字可直接输入。左右按模特自身区分。体型页能单独修改两侧肌肉和脂肪。</p>
  <p>按住 Shift 横拖肘膝，改变弯曲方向。选中已固定的手脚可直接输入目标坐标，改动相应关节角度会解除固定。站立时用「平衡站姿」移动骨盆，让重心投影靠近脚掌中心。「重心与支撑区」里的向上箭头表示脚底支撑力的相对大小。跑跳、坐卧等动作可保留原来的重心。</p>
  <h3>看清轮廓</h3>
  <p>切换到肌肉、骨骼或叠透，点选组织，或在列表中按名称选择。姿势页会显示图谱版本、文件编号与推算范围。点聚焦图标放大，点眼睛单独显示和导出选中的结构。再点眼睛或按 Esc 回到全身。</p><p>肌肉和叠透模式可从「全部层次」切换到「显露腹直肌」等视图。它会移开遮挡的整组肌肉，保留周围结构。图层设置会随场景保存。</p>
  <p>拖背景环绕，滚轮缩放，右键或空格拖动平移。双击部位放大，双击背景让全身入画。触屏支持双指平移和缩放。</p>
  <p>画布右上角的滑杆向右增强透视，最左为正交。双击滑杆恢复默认透视，点相机图标可切换正交与上次的透视。也可在「画面 → 相机与构图」输入焦距。</p>
  <p><kbd>F</kbd> 全身入画　<kbd>H</kbd> 控制点　<kbd>X</kbd> 骨架线　<kbd>M</kbd> 镜像　<kbd>G</kbd> 网格　<kbd>Tab</kbd> 画布内切换专注画面　<kbd>Ctrl Z</kbd> 撤销　<kbd>Ctrl S</kbd> 保存</p>
  <h3>保存与精度</h3>
  <p>「下载模型」保存当前可见图层的静态网格。选择 GLB 可保留颜色，选择 OBJ 可获取纯网格和法线。想只下载一处肌肉或骨骼，先点眼睛单独显示。</p>
  <p>场景 JSON 包含体型、姿势、约束、相机和灯光。个人姿势与自动恢复依赖当前浏览器的本地存储，重要场景请保存文件。图片、场景和操作不会上传。</p>
  <h3>哪些有实测依据</h3>
  <p>「体型 → 实测尺寸参照」中，两组成人预设分别拟合了 <a href="${Qc}" target="_blank" rel="noopener">ANSUR II</a> 的 13 项尺寸中位数。展开可对照另外 4 项。样本来自美国陆军，无法代表所有人。</p>
  <p>肌骨形状取自解剖图谱。点选部位，展开「图谱依据」下的编号，可查原件与部分起止关系。髋关节间距参考了 <a href="https://zenodo.org/records/22688904" target="_blank" rel="noopener">TotalSegmentator 的公开 CT 分割</a>。肌腹厚度、附着范围和变形仍是估计。</p>
  <p>人体为无性器官的成人塑像。肌肉变化、关节范围和均匀密度重心均为绘画近似。极端动作可能穿插，动态姿势的重心可以落在支撑区外。解剖层未覆盖全部组织。本工具不能用于医学判断。</p>
  <p>肩带联动参考了<a href="https://doi.org/10.5281/zenodo.7542486" target="_blank" rel="noopener">犹他大学抬臂实测数据</a>。只检验过上举时肩胛骨相对转动和肱骨头相对移动。后伸、左右对称与不同体型的配合仍需估算。髌骨运动参考<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3740383/" target="_blank" rel="noopener">负重弓步研究</a>。肌肉响应百分比表示造型强度。</p>
  <h3>素材和署名</h3>
  <p>体表、形变与绑定源自 <a target="_blank" rel="noopener" href="https://static.makehumancommunity.org/about/license.html">MakeHuman / MPFB</a> 核心素材，CC0 1.0。渲染采用 Three.js。</p>
  <details><summary>Three.js · MIT 许可全文</summary><pre>The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
</pre></details>
  <details><summary>肩部运动数据 · CC BY 4.0</summary><p>${js}</p></details>
  <p>在「姿势 → 动作辅助」开启「肌肉驱动体表」，比较髋部和四肢受力时的轮廓。拖动时快速预览，松手后计算肌肉接触和体表变化。局部仍可能穿插。</p>
  <p>解剖层来自 BodyParts3D <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" target="_blank" rel="noopener">4.0</a> 与 <a href="https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/" target="_blank" rel="noopener">3.0</a>。模型经筛选、配准、简化、镜像和重新绑定。分享解剖图或肌肉驱动的体表时，请保留来源、许可与修改说明。导出窗口可复制署名。</p>
  <p>BodyParts3D, © The Database Center for Life Science licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC Attribution 4.0 International</a>.<br>BodyParts3D, Copyright© The Database Center for Life Science, licensed under CC BY 4.0.</p>`;var Mm="paint-toolbox.figure.v1",bm="paint-toolbox.poses.v1",Sm=128*1024,Pu={azimuth:[-180,180],elevation:[-89.9,89.9],roll:[-180,180],focal:hu,span:[.06,35]},Lu={azimuth:[-180,180],elevation:[-85,90],key:[0,550],fill:[0,300],rim:[0,400],softness:[1,12],warmth:[-100,100],ao:[0,100],outline:[0,100],shell:[0,85],muscleOpacity:[0,100]};function sl(){return{version:1,shape:us(),pose:yr[0].make(),camera:Gc(),look:Zc(),settings:{limits:!0,shoulders:!0,flex:85,ground:!0,mirror:!1,balance:!1,handles:!0,bones:!1,ruler:!1,coupling:!1}}}function un(s,t){if(!s)throw Error("无效的人体参考文件，检查「"+t+"」。")}function Nu(s,t,e,n){return un(Number.isFinite(s)&&s>=t&&s<=e,n),s}function nl(s,t,e,n,i){return un(Array.isArray(s)&&s.length===t,i),s.map(r=>Nu(r,e,n,i))}function el(s,t,e){let n={};for(let[i,r]of Object.entries(t)){let o=s?.[i];typeof r=="boolean"?(un(typeof o=="boolean",i),n[i]=o):typeof r=="number"&&(n[i]=Nu(o,...e[i],i))}return n}function wm(s,t){let e=xi();e.root=nl(s?.root,3,-30,30,"骨盆位置");for(let[n,{axes:i,title:r}]of Object.entries(se)){let o=s?.angles?.[n];un(Array.isArray(o)&&o.length===i.length,r),e.angles[n]=o.map((a,l)=>Nu(a,..._n(n,l,t),r))}un(s.pins&&typeof s.pins=="object"&&!Array.isArray(s.pins),"固定点");for(let[n,i]of Object.entries(s.pins)){un(Object.hasOwn(Ee,n),"固定点");let r=nl(i?.point,3,-35,35,"目标点"),o=nl(i?.frame,4,-1.001,1.001,"锁定方向");un(Math.abs(1-Math.hypot(...o))<.001,"锁定方向"),e.pins[n]={point:r,frame:o}}return e}function Du(s){un(s?.version===1,"文件版本");let t=sl();t.settings=el({coupling:!1,...s.settings},t.settings,{flex:[0,100]}),t.shape=el({waistForm:0,hipForm:0,waistBreadth:0,...s.shape},t.shape,hs),t.pose=wm(s.pose,t.settings.limits),t.camera=el(s.camera,t.camera,Pu),t.camera.target=nl(s.camera.target,3,-100,100,"相机位置"),t.look=el(s.look,t.look,Lu);for(let i of["color","background"]){let r=s.look[i];un(typeof r=="string"&&/^#[\da-f]{6}$/i.test(r),i),t.look[i]=r}for(let[i,r]of[["layer",xr],["finish",Jc]]){let o=s.look[i];un(typeof o=="string"&&Object.hasOwn(r,o),i),t.look[i]=o}let e=s.look.solo??"";un(typeof e=="string"&&/^[\u4e00-\u9fff]{0,24}$/.test(e),"单独显示"),t.look.solo=t.look.layer==="body"?"":e;let n=s.look.section??"all";return un(typeof n=="string"&&Object.hasOwn(ln,n),"解剖层次"),t.look.section=n,t}function Am(){let s=localStorage.getItem(Mm);return s?Du(JSON.parse(s)):null}function Tm(s){localStorage.setItem(Mm,JSON.stringify(s))}function Em(){let s=JSON.parse(localStorage.getItem(bm)||"[]");return un(Array.isArray(s)&&s.length<=40,"个人姿势"),s.map(({name:t,pose:e})=>(un(typeof t=="string"&&t.length<=24,"姿势名称"),{name:t,pose:wm(e,!1)}))}function Fu(s){if(s.length>40)throw Error("个人姿势已满 40 个，请先导出场景，或移除不用的姿势。");localStorage.setItem(bm,JSON.stringify(s))}var il=class{past=[];future=[];begin(t){this.before??=JSON.stringify(t)}commit(t){if(!this.before)return!1;let e=this.before;return this.before=null,e===JSON.stringify(t)?!1:(this.past.push(e),this.past.length>80&&this.past.shift(),this.future.length=0,!0)}undo(t,e=!1){this.commit(t);let[n,i]=e?[this.future,this.past]:[this.past,this.future];return n.length?(i.push(JSON.stringify(t)),JSON.parse(n.pop())):t}};function Wn(s,t,e,n=!1){return`<details data-fold="${t}" ${n?"open":""}><summary>${s}${Hn("chevron",14)}</summary>
    <div class="fig-fold">${e}</div></details>`}function Xi(s,t,e,n="",i=1){let[r,o]=e,a=`min="${r}" max="${o}" step="${i}" data-key="${t}"`;return`<div class="fig-slider">
    <div><label for="f-${t}">${s}</label>
      <label class="fig-number"><input type="number" aria-label="${s}数值" ${a}>${n}</label>
    </div><input id="f-${t}" type="range" aria-label="${s}" ${a} title="双击还原"></div>`}function Cn(s,t){return`<label class="fig-setting">${s}<input type="checkbox" role="switch" data-key="${t}" aria-label="${s}"></label>`}function Rm(s,t,e){return`<div class="fig-swatches"><span>${s}</span>${e.map(n=>`<button class="fig-swatch" style="--swatch:${n}" title="${s} ${n}" aria-label="${s} ${n}" data-do="${t}" data-arg="${n}"></button>`).join("")}<input type="color" data-key="look.${t}" aria-label="自定义${s}"></div>`}function G1(s,t){let{version:e,url:n,side:i,note:r,group:o,active:a}=Xp(s.stage.atlas,t),{layer:l,section:c,solo:h}=s.state.look,d=l==="bone"||h?[]:ln[c].hide,u=o.length<=3?o.map(x=>x.id).join(" · "):o.length+" 个原件";function f({target:x,landmark:y}){let{title:M,level:v,label:b}=x;return v?M.slice(0,-b.length)+"第"+v+b:y?M+"（"+y+"）":M}let p=(x,y)=>y.length?`<div>${x}　${y.map(f).join("、")}</div>`:"",g=o.map(x=>`<div><code>${x.id}${x.id===x.concept?"":" · "+x.concept}</code>
    <br><span lang="en">${x.name}</span>
    ${p("起点",x.origin)}${p("止点",x.insertion)}</div>`).join(""),m=o.some(x=>x.origin.length||x.insertion.length);return Wn(t.title+" · 图谱依据","source",`<div class="fig-source">
    <div><a href="${n}" target="_blank" rel="noopener">BodyParts3D ${e}</a>　${i}</div>
    <details data-fold="originals"><summary title="展开查看图谱原件与已记录的起止关系"><code>${u}</code>${Hn("chevron",12)}</summary>
      <div class="fig-source-list">${g}</div>
      ${m?"<p>起止关系由本项目另行标注，仅列部分关联结构，可能经过肌腱。具体附着范围按几何估算。</p>":""}</details>
    <p>${r}</p>
    ${a.length?`<details data-fold="mechanics"><summary>肌肉力学估算${Hn("chevron",12)}</summary>
      ${a.length<o.length?`<p>共 ${o.length} 个分件，以下 ${a.length} 个参与主动收缩。</p>`:""}
      <div class="fig-source-list" data-units></div>
      <p>路径长比以当前体型的中性位为 1，纤维长比以模型设定的最适长度为 1。响应表示同一姿势下发力带来的额外缩短程度。张力以各束最大等长主动力为 1，无法换算成个人肌力。</p>
    </details>`:""}
    ${d.length?"暂时隐藏双侧"+d.join("、")+"。":""}
  </div>`,!0)}function Cm(s){let t=s.selected,{pose:e,settings:n}=s.state,{axes:i}=se[t],r=s.stage.atlas?.selection,o={pecs:"胸大肌",abs:"腹壁",back:"背阔肌",glutes:"臀部提拉"}[r?.size],a=r?.size?Xi(o?o+" · 双侧造型":r.title+" · 体积","shape."+r.size,hs[r.size]):"",l={};for(let[m,{title:x,region:y}]of Object.entries(se))(l[y]??={})[m]=x;let c=Object.entries(l).map(([m,x])=>`<optgroup label="${m}">${tl(x)}</optgroup>`).join(""),h=Object.keys(e.pins),d=Object.keys(Ee).find(m=>[m,Ee[m].mid,Ee[m].top].includes(t)),u=d&&e.pins[d],f=i.map(({label:m},x)=>Xi(m,"pose.angles."+t+"."+x,_n(t,x,n.limits),"°")).join(""),p=t==="pelvis"?`<div class="fig-spacer"></div>${["水平位置","离地高度","前后位置"].map((m,x)=>Xi(m,"root."+x,[-300,300],"cm",.5)).join("")}`:"",g=u?Wn(se[d].title+"固定点","target",["水平位置","离地高度","前后位置"].map((m,x)=>Xi(m,"pin."+d+"."+x,[-350,350],"cm",.1)).join("")+"<p>以地面中心为原点。移动固定点时保持末端朝向，受关节限位约束。</p>"):"";return`${r?G1(s,r):""}<div class="fig-block">
    <div class="fig-group-label">当前关节
      <div>${d?_e("pin","固定或解锁"+se[d].title,"pin","",d):""}${_e("focus","聚焦当前关节","focus")}${_e("resetJoint","关节归零","reset")}</div>
    </div>
    <select aria-label="当前关节" data-joints>${c}</select>
    ${u?`<button data-do="pin" data-arg="${d}" class="fig-release">${Hn("pin",14)}已固定${se[d].title} · 点击解锁</button>`:""}
    ${f}${p}${a}
    ${Cn("左右联动","settings.mirror")}
  </div>
  ${g}
  ${Wn("固定手脚","pins",`
    <div class="fig-pin-list">${Object.keys(Ee).sort().map(m=>_e("pin",se[m].title,"pin",se[m].title,m)).join("")}</div>
    <div class="fig-inline-actions">
      ${_e("feet","固定双脚","","固定双脚")}
      ${_e("unlock","解除所有固定","","全部解除")}
    </div>
    <p>固定后拖骨盆，肘膝会自动弯曲。按住 Shift 拖手脚可调远近，横拖肘膝可调弯曲方向。选中相应关节可输入固定点坐标。</p>`,h.length>0)}
  ${Wn("手势","hands",`
    <div class="fig-segments">${vr("handSide",{l:"左手",r:"右手",both:"双手"})}</div>
    <div class="fig-hand-options">${Object.keys(Rh).map(m=>_e("hand",m,"",m,m)).join("")}</div>
    <p>从关节列表选择每节手指，或聚焦手腕后直接拖动指节。</p>
    <div class="fig-inline-actions">${_e("contacts","检查手部穿插并向外移动未固定的手腕","","检查并推开穿插的手")}</div>
    <p>检查双手与头、躯干、下肢和地面的重叠。保持已固定的手腕。</p>`,Kn(t))}
  ${Wn("动作辅助","physics",`
    ${Cn("关节限位","settings.limits")}
    ${Cn("肩带联动","settings.shoulders")}
    ${Cn("自动贴地","settings.ground")}
    ${Cn("重心与支撑区","settings.balance")}
    <div class="fig-inline-actions">
      ${_e("balance","重心移向模特左脚","","偏左脚",.85)}
      ${_e("balance","重心移到支撑区域中心","","平衡站姿",.5)}
      ${_e("balance","重心移向模特右脚","","偏右脚",.15)}
    </div>
    <p>调整骨盆使重心落在支撑区上方。站稳时，箭头越长表示该脚承重越多。单脚着地可选「平衡站姿」。</p>
    ${Xi("肌肉响应","settings.flex",[0,100],"%")}
    ${Cn("肌肉驱动体表","settings.coupling")+"<p>载入本地解剖图层。肩部、髋部和四肢的肌腹会随动作推移体表，松手后更新。响应调到 0 可查看原始体表。</p>"}
    <p>肩带联动按抬臂实测趋势带动肩胛骨和锁骨。肌腹随屈伸、重力力矩和脚底承重变化。固定的手脚优先接近目标点。</p>`,!0)}`}function H1(){let s=(t,e)=>`<table class="fig-survey" aria-label="${e}，模型估测值与样本各项中位数，单位厘米">
    <thead><tr><th>厘米</th><th>当前</th><th>女组</th><th>男组</th></tr></thead>
    <tbody>${Object.entries(t).map(([n,[i,r,o,a]])=>`<tr><th scope="row" title="ANSUR II · 第 ${i} 项">${r}</th><td data-measure="${n}">…</td><td>${o.toFixed(1)}</td><td>${a.toFixed(1)}</td></tr>`).join("")}</tbody>
  </table>`;return Wn("实测尺寸参照","survey",`
    ${s(dm,"拟合尺寸")}
    <p>当前列按标准姿势估测，围度用截面近似。<a href="${Qc}" target="_blank" rel="noopener noreferrer">ANSUR II</a> 美国陆军样本（含国民警卫队和预备役），女组 1,986 人，男组 4,082 人。</p>
    <p>参照体型按上面九项及下方四项腰臀尺寸拟合。套用将替换体型，可撤销。</p>
    <div class="fig-inline-actions">${Object.keys(Uh).map(t=>_e("body","套用"+t,"","套用"+t,t)).join("")}</div>
    <details data-fold="checkDims"><summary>腰臀截面和其他尺寸${Hn("chevron",14)}</summary>
      ${s(pm,"腰臀拟合尺寸")}
      <p>腰厚、臀厚按水平截面最大前后径估计。臀围和臀厚取右臀最突处附近。与真人测径器读数会有差异。</p>
      <p>下列四项仅供对照，未参与拟合。</p>
      ${s(mm,"未参与拟合的尺寸")}
      <p>胸厚按胸点高度的最大前后径估计。</p>
    </details>`)}function Im(s){let t=(n,i,r="")=>Xi(n,"shape."+i,hs[i],r,i==="height"?.1:1),e=Dh.map(([n,i],r)=>{let a=i.some(([,,,c])=>ao(c))?`<div class="fig-segments">${vr("side",{both:"双侧",l:"左侧",r:"右侧"})}</div>`:"",l=i.map(([c,h,,d])=>{let u=ao(d)?s.sculptSide==="r"?"r":"l":"";return t(h,c+u)}).join("");return Wn(n,"sculpt"+r,a+l)}).join("");return`<div class="fig-block">
    <div class="fig-group-label">体型预设${_e("resetShape","恢复默认体型","reset")}</div>
    <div class="fig-body-presets">${Object.keys(Fh).map(n=>_e("body",n,"",n,n)).join("")}</div>
    ${t("身高","height","cm")}
    <div class="fig-slider"><div>
      <label for="f-kg">体重（选填）</label>
      <label class="fig-number"><input id="f-kg" data-mass type="number" step="0.1" min="0" placeholder="—" value="${s.estimateKg??""}">kg</label>
    </div></div>
    <div class="fig-inline-actions">${lc.map(([n,i],r)=>{let o=r?"男组":"女组";return _e("stature",o+"估算体型（"+n+"–"+i+" cm）","",o+"估算体型",r)}).join("")}</div>
    <p data-mass-range></p>
    <p>按 ANSUR II 样本估算，替换体型并保留姿势，可撤销。体重留空时只看身高。</p>
    ${t("体型倾向","sex")}
    <div class="fig-poles"><span>女性</span><span>男性</span></div>
    ${t("成熟度","maturity")}
    <div class="fig-poles"><span>青年</span><span>老年</span></div>
    ${t("总体肌肉","muscle")}
    ${t("总体脂肪","fat")}
    <p>肌肉和脂肪控制造型强度，数值不代表体脂率或肌肉比例。身高按展开的基础模型计算。</p>
  </div>
  ${H1()}
  ${Wn("外形参考混合","ancestry",`
    <div class="fig-mix"></div>
    ${t("非洲参考","african")}${t("东亚参考","asian")}${t("欧洲参考","european")}
    <p>三组 MakeHuman 雕刻形态按相对权重混合。仅用于造型，不代表真实人群的分类或比例。颜色在画面页独立调整。</p>`)}
  ${e}`}function Pm(){let s=(e,n,i="")=>Xi(e,"look."+n,Lu[n],i),t=(e,n,i="°")=>Xi(e,"camera."+n,Pu[n],i);return`<div class="fig-block">
    <div class="fig-group-label">材质与背景${_e("resetLook","还原画面设置","reset")}</div>
    <select data-key="look.finish" aria-label="表现方式">${tl(Jc)}</select>
    ${Rm("塑像","color",["#ecebe5","#e5d3ba","#c29c77","#855741","#513830","#778b91"])}
    ${Rm("背景","background",["#ffffff","#ebe7dc","#c4cecf","#979ea9","#555e63","#272e33"])}
    ${s("轮廓线","outline","%")}
  </div>
  ${Wn("光源","lights",`
    <div class="fig-light-options">${Object.keys(gr).map(e=>_e("light",e,"",e,e)).join("")}</div>
    <div class="fig-light-vector">
      <canvas aria-label="拖动改变光源方向" class="fig-sphere" width="176" height="176" title="拖动球体改变主光方向"></canvas>
      <div>${s("方位","azimuth","°")}${s("仰角","elevation","°")}</div>
    </div>
    ${s("主光","key","%")}${s("环境补光","fill","%")}${s("轮廓光","rim","%")}
    ${s("冷暖","warmth")}${s("阴影柔度","softness")}${s("环境遮蔽","ao","%")}
    ${Cn("灯光跟随视角","look.follow")}${Cn("地面投影","look.shadow")}`,!0)}
  ${Wn("相机与构图","camera",`
    ${Cn("正交投影","camera.ortho")}
    ${t("等效焦距","focal","mm")}${t("环绕","azimuth")}${t("俯仰","elevation")}${t("画面旋转","roll")}
    ${Cn("地面网格","look.grid")}${Cn("八等分辅助线","settings.ruler")}
    <div class="fig-inline-actions">${_e("fit","全身入画","frame","全身入画")}${_e("resetCamera","重置镜头","reset","重置镜头")}</div>`)}
  ${Wn("解剖图层","layers",`
    ${Cn("高亮选中部位","look.highlight")}
    ${s("叠透 · 体表","shell","%")}${s("叠透 · 肌肉","muscleOpacity","%")}
    <p>选择肌肉或骨骼图层，点击组织查看名称。叠透可比较关节和体表的位置。</p>`)}`}function Mr(s,t){if(t==="perspective")return $p(s.camera);let e=t.split(".");return e[0]==="root"?s.pose.root[e[1]]*100:e[0]==="pin"?s.pose.pins[e[1]].point[e[2]]*100:e.reduce((n,i)=>n[i],s)}function Lm(s,t){let e=s.querySelector("[data-mass-range]");e&&(e.textContent=lc.map((r,o)=>{let a=zh(o,t.shape.height);return(o?"男组":"女组")+(a?" "+Math.ceil(10*a[0])/10+"–"+Math.floor(10*a[2])/10+" kg":"需身高 "+r.join("–")+" cm")}).join("，"));for(let r of s.querySelectorAll("[data-key]")){let o=r.dataset.key,a=Mr(t,o);if(r.type==="checkbox")r.checked=a;else if(r.type==="range"){let l=Tt((a-r.min)/(r.max-r.min),0,1);r.style.setProperty("--fill",l*100+"%"),r.value=a}else r.type==="number"?r!==document.activeElement&&(r.value=Number(a.toFixed(1))):r.value=a;o==="camera.focal"&&(r.disabled=t.camera.ortho),o==="settings.ground"&&(r.disabled=!!Object.keys(t.pose.pins).length)}let n=s.querySelector(".fig-mix");if(n){let[r,o]=Oh(t.shape).map(a=>a*100);n.style.background=`linear-gradient(to right,#077666 ${r}%,#64b6a1 ${r}% ${r+o}%,#b8ddd1 ${r+o}%)`}let i=s.querySelector(".fig-sphere");i&&W1(i,t.look)}function W1(s,t){let e=[t.azimuth,t.elevation,t.key,t.fill].join();if(s.dataset.value===e)return;s.dataset.value=e;let n=s.getContext("2d"),i=s.width,r=s.height,o=n.createImageData(i,r),a=t.azimuth*Math.PI/180,l=t.elevation*Math.PI/180,c=Math.sin(a)*Math.cos(l),h=Math.sin(l),d=Math.cos(a)*Math.cos(l);for(let u=0,f=0;u<r;u++)for(let p=0;p<i;p++,f+=4){let g=(2*p+1)/i-1,m=1-(2*u+1)/r,x=g*g+m*m;if(x>1)continue;let y=Math.sqrt(1-x),M=Math.max(0,g*c+m*h+y*d),v=Math.sqrt(t.key/370*M+t.fill/550*(.8+m*.2));o.data.set([v*250,v*243,v*230,255],f)}n.putImageData(o,0,0)}var X1={u1:Uint8Array,u2:Uint16Array,u4:Uint32Array,i2:Int16Array,f4:Float32Array};async function Nm(s){let t=Uint8Array.from(atob(s),a=>a.charCodeAt(0)),e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")),n=await new Response(e).arrayBuffer(),i=new DataView(n).getUint32(0,!0),{arrays:r,...o}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i)));for(let[a,[l,c,h]]of Object.entries(r))o[a]=new X1[l](n,4+i+c,h);return o}var br=new Map;function Uu(s){let t="paintFigure_"+s;if(!br.has(s)&&globalThis[t]&&br.set(s,Nm(globalThis[t])),!br.has(s)){let e=document.createElement("script");e.src="assets/figure/"+s+".js";let n=new Promise((i,r)=>{e.onload=()=>i(Nm(globalThis[t])),e.onerror=()=>r(Error("无法读取 "+e.src)),document.head.append(e)}).catch(i=>{throw br.delete(s),i}).finally(()=>{e.remove(),delete globalThis[t]});br.set(s,n)}return br.get(s)}var q1=()=>Uu("body"),$1={pose:Cm,shape:Im,look:Pm},Y1={front:[0,0],back:[180,0],left:[90,0],right:[-90,0],top:[0,89.9],bottom:[0,-89.9]},J1=["foot_l","foot_r"],Dm=["ground","limits","shoulders","flex"];function Z1(s,t){return Dm.every(e=>s.settings[e]===t.settings[e])&&JSON.stringify(s.shape)===JSON.stringify(t.shape)&&JSON.stringify(s.pose)===JSON.stringify(t.pose)}function j1(s,t){if(!window.WebGL2RenderingContext)throw Error("需要支持 WebGL 2 的浏览器，请开启硬件加速。");s.innerHTML=xm();let e=s.querySelector(".fig-canvas");if(!e.getContext("webgl2",{alpha:!0,antialias:!1}))throw Error("浏览器未能创建 WebGL 2 画布。请启用硬件加速后重新打开。");return new Ou(s,t,e)}var Ou=class{aborter=new AbortController;history=new il;selected="upperarm_l";handSide="both";sculptSide="both";tab="pose";filter="all";folds={};scroll={};state=sl();defaults=sl();favorites=[];saved=!0;ready=!1;constructor(t,e,n){this.root=t,this.$=r=>t.querySelector(r),this.dialog=this.$("dialog"),this.controls=this.$(".fig-controls"),this.model=new _r(e),this.stage=new Yc(n,this.model),this.interaction=new qc(this,n,this.$(".fig-guides")),this.resize();let i;try{i=Am()}catch{this.toast("本地场景不可用，已载入初始姿势。")}try{this.favorites=Em()}catch{this.saved=!1}i?(this.state=i,this.updateModel()):this.applyStudy(0),this.ready=!0,this.connect(),this.panel(),this.draw(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(this.$(".fig-frame"))}resize(){let t=this.$(".fig-frame"),e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;let i=Math.min(window.devicePixelRatio||1,2,2200/Math.max(e,n));this.stage.resize(e*i,n*i),this.ready&&(this.fitted&&this.fit(),this.request())}fit(){let t=this.interaction.height,e=this.interaction.width<610?57:this.state.look.solo?100:72,n=Math.max(1.2,t/Math.max(t*.57,t-2*e));this.stage.cameras.fit(this.state.camera,this.stage.subject(this.state),n),this.fitted=!0}applyStudy(t){let e=yr[t];if(this.state.pose=e.make(),this.state.settings.ground=!0,this.updateModel(!1,e.plant),!this.$("[data-hold]").checked){let[n,i]=e.view;Object.assign(this.state.camera,{azimuth:n,elevation:i,roll:0}),this.fit()}this.preset={index:t,angles:JSON.stringify(this.state.pose.angles)},this.root.classList.remove("library-open")}updateModel(t=!1,e=!1){let n=this.fitted&&this.model.shapeKey!==JSON.stringify(this.state.shape);this.model.update(this.state),e&&fm(this.model,this.state),this.updateAtlas(t),(n||this.state.look.solo&&this.fitted)&&this.fit(),this.deform=!1}updateAtlas(t=!1){if(this.preview=t&&_i(this.state),this.stage.atlas)return this.stage.atlas.update(this.model,this.state,t);_i(this.state,t)&&(this.loading||(this.toast("正在载入本地解剖图层…"),this.loading=Uu("anatomy").then(e=>{if(this.aborter.signal.aborted)return;this.stage.addAtlas(new Oc(e)),this.updateAtlas(this.preview);let n=this.restorePart();n&&this.select(n.joint,n),this.toast(""),this.request()}).catch(e=>{this.aborter.signal.aborted||(this.state.look.layer="body",this.state.settings.coupling=!1,this.state.look.solo="",this.toast("解剖图层读取失败，已保留体表。请检查 anatomy.js。"),console.error(e),this.request())}).finally(()=>{this.loading=null})))}begin(){this.history.begin(this.state)}request(t=!1,e=!1){this.deform||=t,this.draft=e,this.frame??=requestAnimationFrame(()=>this.draw())}flush(){this.frame!=null&&(cancelAnimationFrame(this.frame),this.draw())}draw(){this.frame=null,this.deform&&this.updateModel(this.draft);let{camera:t}=this.state;t.target=t.target.map(e=>Tt(e,-100,100)),this.stage.draw(this.state,{draft:this.draft}),this.interaction.draw(),this.sync()}persist(){try{Tm(this.state)}catch{this.saved&&this.toast("浏览器无法自动保存，请使用「保存」保留场景。"),this.saved=!1}}commit(){this.deform?this.updateModel():this.preview&&this.updateAtlas(),this.preview=!1,this.history.commit(this.state)&&this.persist(),this.released&&(this.released=!1,this.panel()),this.request()}change(t,e=!1){this.begin(),t(),e&&this.panel(),this.commit()}restore(t){let e=!this.deform&&Z1(this.state,t);this.state=t,this.fitted=!1,this.clearPart(),e?this.updateAtlas():this.updateModel();let n=this.restorePart();n&&(this.selected=n.joint),this.panel(),this.persist(),this.request()}toast(t){let e=this.$(".fig-toast");clearTimeout(this.toastTimer),e.textContent=t,e.hidden=!t,t&&(this.toastTimer=setTimeout(()=>e.hidden=!0,3300))}panel(t=this.tab){this.scroll[this.tab]=this.controls.scrollTop;for(let n of this.controls.querySelectorAll("details"))this.folds[n.dataset.fold]=n.open;this.tab=t,this.controls.innerHTML=$1[t](this);for(let n of this.controls.querySelectorAll("details"))n.dataset.fold in this.folds&&(n.open=this.folds[n.dataset.fold]);let e=this.$("[data-joints]");e&&(e.value=this.selected),this.controls.scrollTop=this.scroll[t]||0,this.sync()}measureShape(){let t=this.controls.querySelector('[data-fold="survey"][open]');if(!t)return;let e=JSON.stringify(this.state.shape);if(t.dataset.shape!==e){if(this.measured?.key!==e){this.tape??=new Kc(this.model.data);let n=this.tape.measure(this.state.shape);this.measured={key:e,value:n}}for(let n of t.querySelectorAll("[data-measure]")){let i=this.measured.value[n.dataset.measure];n.textContent=Number.isFinite(i)?i.toFixed(1):"—"}t.dataset.shape=e}}sync(){let{settings:t,look:e,camera:n,pose:i}=this.state,r=e.layer!=="body",o=this.$;this.$('[data-do="undo"]').disabled=!this.history.past.length,this.$('[data-do="redo"]').disabled=!this.history.future.length,o('[data-do="projection"] span').textContent=n.ortho?"正交":"透视",o(".fig-lens").textContent=n.ortho?"无透视":Math.round(n.focal)+" mm";let a=this.preset?.angles===JSON.stringify(i.angles)?this.preset.index:-1,l={tab:this.tab,layer:e.layer,side:this.sculptSide,handSide:this.handSide,filter:this.filter,study:String(a),color:e.color,background:e.background};for(let x of this.root.querySelectorAll("button[data-do]")){let{do:y,arg:M}=x.dataset,v;if(Object.hasOwn(l,y))v=M===l[y];else if(y==="toggle")x.disabled=M==="settings.handles"&&!!e.solo,v=!x.disabled&&Mr(this.state,M);else if(y==="pin")v=!!i.pins[M];else if(y==="isolate")v=!!e.solo;else if(y==="favorite")v=this.filter==="saved";else if(y==="body")v=JSON.stringify(us(M))===JSON.stringify(this.state.shape);else if(y==="stature"){let b=Vh(+M,this.state.shape.height,this.estimateKg);x.disabled=!b,v=!!b&&JSON.stringify(b)===JSON.stringify(this.state.shape)}else y==="light"&&(v=Object.entries(gr[M]).every(([b,w])=>e[b]===w));v!==void 0&&x.getAttribute("aria-pressed")!==String(v)&&x.setAttribute("aria-pressed",String(v))}Lm(this.root,this.state),this.tab==="shape"&&!this.draft&&this.measureShape();let c=o(".fig-note"),h=Object.keys(i.pins).length,{balance:d,pinError:u,geometry:f}=this.model,p=[];if(h&&p.push("已固定 "+h+" 处"),u>.008&&p.push("目标超出可达范围 "+Math.round(u*100)+" cm"),f.boundingBox.min.y<-.009&&p.push("部分体表低于地面"),t.balance&&(p.push(d.polygon.length<3?"未形成支撑区":d.inside?"重心在支撑区内":"重心在支撑区外"),d.reactions)){let x=Math.round(100*(d.reactions.l?.share??0));p.push(`估算承重　左脚 ${x}%　右脚 ${100-x}%`)}c.textContent=p.join(" · "),c.hidden=!p.length,o(".fig-anatomy").hidden=!r,o(".fig-attribution").hidden=!_i(this.state),r&&this.syncAnatomy();let g=this.interaction.drag?.id;o(".fig-hint").textContent=g?se[g].title+(Ee[g]?" · 拖动定位，按 Shift 调整远近":" · 拖动调整，右侧可精调角度"):"拖动背景旋转　·　右键平移　·　滚轮缩放　·　双击聚焦",o(".fig-metrics").textContent=this.state.shape.height+" cm　·　"+(this.saved?"本机处理":"请保存文件");let m=o('[data-do="unlock"]');m&&(m.disabled=!h)}syncAnatomy(){let{atlas:t}=this.stage,{look:e}=this.state,n=this.$("[data-part]"),i=t?.selection;if(t&&n.dataset.layer!==e.layer){n.dataset.layer=e.layer,n.replaceChildren(new Option("点选或查找部位",""));for(let l of[t.muscles,t.bones]){if(l.soft&&e.layer==="bone")continue;let c=document.createElement("optgroup");c.label=l.soft?"肌肉与肌腱":"骨骼与软骨";for(let h of l.groups.keys())c.append(new Option(h,h));n.append(c)}}n.value=i?.title??"";let r=this.$("[data-section]");r.value=e.section,r.hidden=e.layer==="bone"||!!e.solo,r.disabled=!t,this.$('[data-do="focusPart"]').disabled=!i;let o=this.$('[data-do="isolate"]');o.disabled=!i,o.title=e.solo?"退出单独显示 (Esc)":"单独显示选中部位",o.setAttribute("aria-label",o.title),this.$(".fig-opacity").hidden=e.layer!=="overlay"||!!e.solo;let a=[];if(i){e.solo&&a.push("单独显示");let l=t.activeParts(i);if(l.length){let c=l.map(p=>Vi(this.model.units,p)),h=c.map(p=>Math.round(100*p.response)),d=Math.min(...h),u=Math.max(...h);a.push("响应 "+(d===u?d:d+"–"+u)+"%");let f=this.$("[data-units]");f&&(f.innerHTML=c.map((p,g)=>`<div><code>${l[g].id}</code>　路径长比 ${p.pathRatio.toFixed(2)}
          <br>纤维长比 ${p.fibre.toFixed(2)}
          <br>主动张力 ${p.active.toFixed(2)}　被动张力 ${p.passive.toFixed(2)}</div>`).join(""))}}this.$(".fig-part").textContent=a.join(" · ")}select(t,e){this.selected=t;let{atlas:n}=this.stage,{look:i}=this.state;n&&(n.selection=e||n.find(i.solo));let r=Kn(t);r&&(this.handSide=an(t)),this.panel("pose"),r&&(this.$('[data-fold="hands"]').open=!0),this.controls.scrollTop=0,this.request()}clearPart(){this.stage.atlas&&(this.stage.atlas.selection=null)}restorePart(){let{look:t}=this.state,{atlas:e}=this.stage;if(!e||t.layer==="body")return;let{target:n}=ln[t.section];return!t.solo&&n&&t.layer!=="bone"&&(e.selection=e.find("左"+n)),e.selection?.soft&&!e.selection.joint&&e.ensureMuscles(),e.selection}choosePart(t){let{atlas:e}=this.stage,{look:n}=this.state,i=e.find(t);i?.soft&&!i.joint&&e.ensureMuscles();let r=i&&ln[n.section].hide.includes(i.label);(n.solo||r)&&this.change(()=>{r&&(n.section="all"),n.solo&&(n.solo=t,this.fit())}),i?this.select(i.joint,i):(this.clearPart(),this.panel(),this.request())}chooseSection(t){let{atlas:e}=this.stage,{target:n}=ln[t];this.change(()=>{this.state.look.section=t});let i=e.selection?.side==="r"?"右":"左";n?this.choosePart(i+n):this.choosePart("")}edit(t,e){let n=t.dataset.key,i=n.split("."),[r,o,a,l]=i,c=["number","range"].includes(t.type);if(c&&(!t.value||!Number.isFinite(t.valueAsNumber))){e&&(t.value=Mr(this.state,n),this.commit());return}let h=c?Tt(t.valueAsNumber,+t.min,+t.max):t.type==="checkbox"?t.checked:t.value;if(e&&c&&(t.value=h),e&&c&&Mr(this.state,n)===h)return this.commit();this.begin();let{pose:d,settings:u,shape:f}=this.state;if(n==="perspective")Yp(this.state.camera,h);else if(r==="pose")this.releaseChain(a),$c(this.state,a,+l,h);else if(r==="pin")d.pins[o].point[a]=h/100;else if(r==="root")o==="1"&&(u.ground=!1),d.root[o]=h/100;else if(this.state[r][o]=h,n==="settings.limits"&&h&&Eh(d),r==="shape"&&this.tab==="shape"&&this.sculptSide==="both"&&o.endsWith("l")){let g=o.slice(0,-1)+"r";Object.hasOwn(f,g)&&(f[g]=h)}this.fitted&&["perspective","camera.ortho","camera.focal"].includes(n)&&this.fit();let p=["pose","shape","root","pin"].includes(r)||r==="settings"&&Dm.includes(o);e?(n==="settings.coupling"&&this.updateAtlas(),this.deform||=p,this.commit(),n==="settings.limits"&&this.panel()):this.request(p,!0)}releaseChain(t){let{settings:e,pose:n}=this.state;for(let[i,{top:r,mid:o}]of Object.entries(Ee))[i,r,o].includes(t)&&(n.pins[i]||e.mirror&&n.pins[gi(i)])&&(delete n.pins[i],e.mirror&&delete n.pins[gi(i)],this.$('[data-fold="target"]')?.remove(),this.released=!0,this.toast("已解除对应手脚的固定。"))}focus(){let{camera:t}=this.state,e=this.model.rig.byName[this.selected],n=this.selected;t.target=e.pos.clone().lerp(e.tip,.35).toArray(),t.span=n==="head"?.44:n.startsWith("hand")?.46:se[n].digit?.21:Math.max(.45,e.length*2.3),this.fitted=!1}action(t,e){let{pose:n,settings:i,look:r,camera:o}=this.state,a=this.selected,l=this.stage.atlas;switch(t){case"undo":case"redo":return this.restore(this.history.undo(this.state,t==="redo"));case"tab":return this.panel(e);case"side":return this.sculptSide=e,this.panel();case"handSide":return this.handSide=e,this.sync();case"library":this.root.classList.toggle(matchMedia("(max-width:1050px)").matches?"library-open":"library-closed");return;case"expand":{let c=this.root.classList.toggle("fig-full");this.$('[data-do="expand"]').innerHTML=Hn(c?"reduce":"expand");return}case"views":this.$(".fig-views").hidden=!this.$(".fig-views").hidden;return;case"help":return this.modal("使用说明",vm);case"dismissNotice":this.$(".fig-warning").hidden=!0;return;case"open":return this.$("[data-file]").click();case"save":return this.flush(),Wc(tm(this.state),"人体参考.json");case"export":case"model":return this.exportDialog(t==="model"?"glb":"png");case"close":return this.dialog.close();case"filter":return this.filterLibrary(e);case"favorite":return this.filterLibrary(this.filter==="saved"?"all":"saved");case"storePose":return this.favoriteDialog();case"remove":return this.removeFavorite(+e)}this.change(()=>{switch(t){case"resetPose":this.applyStudy(0);break;case"study":this.applyStudy(+e);break;case"recall":this.state.pose=structuredClone(this.favorites[+e].pose),i.limits&&Eh(this.state.pose),this.updateModel(),this.$("[data-hold]").checked||this.fit(),this.root.classList.remove("library-open");break;case"flip":this.state.pose=Gd(n),this.selected=gi(a),r.solo||this.clearPart(),this.deform=!0;break;case"resetJoint":this.releaseChain(a);for(let c=0;c<n.angles[a].length;c++)$c(this.state,a,c,0);this.deform=!0;break;case"hand":for(let c of Ge)(i.mirror||this.handSide==="both"||this.handSide===c)&&ic(n,c,e);this.deform=!0;break;case"pin":n.pins[e]?delete n.pins[e]:n.pins[e]=this.model.rig.pin(e),this.deform=!0;break;case"feet":for(let c of J1)n.pins[c]=this.model.rig.pin(c);this.deform=!0;break;case"balance":i.balance=!0,this.toast(gp(this.model,this.state,+e)),this.updateAtlas();break;case"contacts":{this.contacts??=new Hc(this.model.data);let{moved:c,remaining:h}=this.contacts.resolve(this.model,this.state);this.toast(h>.002?"仍有重叠，建议检查腕部固定点并微调肘部。":c?"手已移至体表附近。":"未检测到明显的手部穿插。"),this.updateAtlas();break}case"unlock":n.pins={},this.deform=!0;break;case"stature":this.state.shape=Vh(+e,this.state.shape.height,this.estimateKg),this.updateModel();break;case"body":case"resetShape":this.state.shape=us(t==="body"?e:"均衡"),this.updateModel();break;case"light":Object.assign(r,gr[e]);break;case"color":case"background":r[t]=e;break;case"resetLook":this.state.look=Zc(),this.clearPart(),r.solo&&this.fit();break;case"toggle":{let[c,h]=e.split(".");this.state[c][h]=!this.state[c][h];break}case"layer":r.solo&&(r.solo="",this.fit()),r.layer=e,this.clearPart(),this.updateAtlas(),this.restorePart()&&(this.selected=l.selection.joint);break;case"isolate":r.solo=r.solo?"":l.selection.title,this.fit();break;case"focusPart":this.stage.cameras.fit(o,l.positions(l.selection.title),1.53),this.fitted=!1;break;case"fit":this.fit();break;case"focus":this.focus();break;case"projection":o.ortho=!o.ortho,this.fitted&&this.fit();break;case"resetCamera":this.state.camera=Gc(),this.fit();break;case"view":{let[c,h]=Y1[e];Object.assign(o,{azimuth:c,elevation:h,roll:0}),this.fit(),this.$(".fig-views").hidden=!0;break}}},["resetPose","study","recall","flip","pin","feet","unlock","resetJoint","layer","isolate","resetLook"].includes(t))}filterLibrary(t){this.filter=t;let e=t==="saved",n=this.$(".fig-saved");n.hidden=!e,this.$(".fig-poses").hidden=e,this.$(".fig-filters").hidden=e;for(let i of this.root.querySelectorAll("[data-group]"))i.hidden=t!=="all"&&i.dataset.group!==t;n.replaceChildren(),e&&(this.favorites.length||(n.innerHTML="<p>还没有个人姿势。点右上角的加号，保存当前姿势。</p>"),this.favorites.forEach(({name:i},r)=>{let o=document.createElement("div");o.innerHTML=_e("recall","应用姿势",""," ",r)+_e("remove","移除姿势","trash","",r),o.firstElementChild.textContent=i,o.firstElementChild.title=i,o.firstElementChild.setAttribute("aria-label",i),n.append(o)})),this.sync()}favoriteDialog(){this.modal("收藏当前姿势",`<label>姿势名称<input name="name" type="text" maxlength="24" placeholder="我的姿势" required autofocus></label>
      <p>保留关节角度和固定点。套用时保留当前体型与灯光。个人姿势只保存在当前浏览器。</p>`,"收藏",t=>{let e=t.get("name").trim();if(!e)throw Error("请填写姿势名称。");let n=[{name:e,pose:structuredClone(this.state.pose)},...this.favorites];Fu(n),this.favorites=n,this.filterLibrary("saved")})}removeFavorite(t){this.modal("移除个人姿势","<p>当前画面不受影响。移除后无法撤销。</p>","移除",()=>{let e=this.favorites.filter((n,i)=>i!==t);Fu(e),this.favorites=e,this.filterLibrary("saved")})}modal(t,e,n,i){let r=this.dialog;r.innerHTML=ym(t,e,n);let o=r.querySelector("form"),a=o.querySelectorAll("button"),l=!1;r.oncancel=c=>{l&&c.preventDefault()},o.onsubmit=async c=>{if(c.preventDefault(),!(!i||l)){l=!0;for(let h of a)h.disabled=!0;try{await i(new FormData(o)),r.close()}catch(h){o.querySelector(".fig-error").textContent=h.message}finally{for(let h of a)h.disabled=!1;l=!1}}},r.showModal()}exportDialog(t){this.flush(),this.preview&&this.updateAtlas();let e=_i(this.state),{look:n}=this.state,i=n.solo||xr[n.layer];if(this.modal("导出参考",_m,"下载",async a=>{let l=a.get("format");if(this.loading&&await this.loading,this.aborter.signal.aborted)return;if(e&&!this.stage.atlas)throw Error("解剖图层尚未载入。请关闭窗口并重新选择图层。");if(l==="obj"||l==="glb"){let h=await em(this.stage,this.state,l);this.aborter.signal.aborted||Wc(h,"人体参考-"+i+"."+l);return}let c=await nm(this.stage,this.state,{size:Number(a.get("size")),sheet:l==="sheet",transparent:a.has("transparent")});this.aborter.signal.aborted||Wc(c,l==="sheet"?"人体四视图.png":"人体参考.png")}),e){let a=this.$(".fig-credit-note"),l=a.querySelector("button"),c=a.querySelector("textarea");a.hidden=!1,l.onclick=async()=>{if(this.loading&&await this.loading,!(!this.stage.atlas||!a.isConnected)){c.value=this.stage.atlas.credit;try{await navigator.clipboard.writeText(c.value),l.textContent="已复制署名与许可"}catch{c.hidden=!1,c.select(),l.textContent="已选中，请手动复制"}}}}let r=this.$("[name=format]"),o=n.section!=="all"&&!n.solo&&["muscle","overlay"].includes(n.layer);this.$("[data-model-scope]").textContent="下载范围 · "+i+(o?" · "+ln[n.section].name:""),r.value=t,r.onchange=()=>{let a=["glb","obj"].includes(r.value);this.$(".fig-png-options").hidden=a,this.$(".fig-model-options").hidden=!a,this.$("dialog h2").textContent=a?"下载模型":"导出图片"},r.onchange()}async open(t){if(t)try{if(t.size>Sm)throw Error("场景文件不能超过 128 KB。");let e=Du(JSON.parse(await t.text()));if(this.aborter.signal.aborted)return;this.begin(),this.restore(e),this.commit(),this.toast("已打开场景。")}catch(e){this.toast(e instanceof SyntaxError?"请选择人体参考导出的场景 JSON。":e.message)}}connect(){let{root:t,aborter:e}=this,n=(i,r,o)=>i.addEventListener(r,o,{signal:e.signal});this.controls.addEventListener("toggle",({target:i})=>{i.dataset.fold==="survey"&&i.open&&this.measureShape()},{capture:!0,signal:e.signal}),n(t,"click",i=>{let r=i.target.closest("[data-do]");i.target.closest(".fig-camera,.fig-views")||(this.$(".fig-views").hidden=!0),r&&this.action(r.dataset.do,r.dataset.arg)}),n(t,"input",({target:i})=>{if(i.hasAttribute("data-mass")){this.estimateKg=i.value||i.validity.badInput?i.valueAsNumber:null,this.sync();return}i.dataset.key&&i.type!=="checkbox"&&i.tagName!=="SELECT"&&this.edit(i,!1)}),n(t,"change",({target:i})=>{i.dataset.key&&this.edit(i,!0),i.hasAttribute("data-part")&&this.choosePart(i.value),i.hasAttribute("data-section")&&this.chooseSection(i.value),i.hasAttribute("data-joints")&&this.select(i.value),i.hasAttribute("data-file")&&(this.open(i.files[0]),i.value="")}),n(t,"dblclick",({target:i})=>{if(i.type==="range"){if(i.dataset.key==="perspective")return this.change(()=>{let{ortho:r,focal:o}=this.defaults.camera;Object.assign(this.state.camera,{ortho:r,focal:o}),this.fitted&&this.fit()});i.value=Mr(this.defaults,i.dataset.key),this.edit(i,!0)}}),n(t,"pointerdown",i=>{let r=i.target;if(!r.matches(".fig-sphere"))return;r.setPointerCapture(i.pointerId);let{look:o}=this.state,a=o.azimuth,l=o.elevation;this.begin(),r.onpointermove=c=>{o.azimuth=Math.round(Iu(a+(c.clientX-i.clientX)*1.9)),o.elevation=Math.round(Tt(l-(c.clientY-i.clientY)*1.4,-85,90)),this.request(!1,!0)},r.onlostpointercapture=()=>{r.onpointermove=null,this.commit()}}),n(t,"dragover",i=>i.preventDefault()),n(t,"drop",i=>{i.preventDefault(),this.open(i.dataTransfer.files[0])}),n(window,"keydown",i=>{let r=i.ctrlKey||i.metaKey,o=i.key.toLowerCase();if(!r&&o==="h"&&this.state.look.solo||this.dialog.open||i.isComposing||i.target.matches("input,select,textarea,[contenteditable]")&&!(r&&(["s","o"].includes(o)||i.target.type==="range")))return;if(o===" "&&i.target.tagName!=="BUTTON"){i.preventDefault(),this.space=!0;return}let a=r?{s:"save",z:i.shiftKey?"redo":"undo",y:"redo",o:"open"}[o]:{f:"fit",m:"flip",".":"focus","?":"help",tab:"expand",h:"toggle",x:"toggle",g:"toggle"}[o];o==="escape"&&(this.$(".fig-views").hidden?this.root.classList.contains("library-open")?this.root.classList.remove("library-open"):this.root.classList.contains("fig-full")?this.action("expand"):this.state.look.solo&&this.stage.atlas&&this.action("isolate"):this.$(".fig-views").hidden=!0),a&&!i.altKey&&!(o==="tab"&&(i.shiftKey||i.target.tagName!=="CANVAS"))&&(i.preventDefault(),i.repeat||this.action(a,{h:"settings.handles",x:"settings.bones",g:"look.grid"}[o]))}),n(window,"keyup",i=>{i.key===" "&&(this.space=!1)}),n(window,"blur",()=>{this.space=!1}),n(window,"pagehide",()=>this.persist()),n(this.$(".fig-canvas"),"webglcontextlost",()=>this.toast("图形设备连接中断，请保存场景并重新打开。")),n(this.$(".fig-canvas"),"webglcontextrestored",()=>this.request())}dispose(){this.aborter.abort(),this.persist(),this.observer.disconnect(),this.interaction.dispose(),this.tape?.dispose(),this.stage.dispose(),this.model.dispose(),clearTimeout(this.toastTimer),this.frame!=null&&cancelAnimationFrame(this.frame)}};return Xm(K1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
