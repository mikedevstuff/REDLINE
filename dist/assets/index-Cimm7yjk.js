(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ko="188",pu=0,vl=1,mu=2,Ss=1,gu=2,gs=3,Ai=0,Ge=1,cn=2,Ki=0,ys=1,Tr=2,Ml=3,Sl=4,Vc=5,$i=100,xu=101,_u=102,vu=103,Wc=104,Mu=200,Ia=201,Su=202,yu=203,Xc=204,qc=205,bu=206,wu=207,Eu=208,Tu=209,Au=210,Ru=211,Cu=212,Pu=213,Lu=214,Ua=0,Na=1,Fa=2,bs=3,Oa=4,Ba=5,ka=6,za=7,zo=0,Du=1,Iu=2,Fn=0,$c=1,Yc=2,Kc=3,Zc=4,Jc=5,Qc=6,jc=7,th=300,di=301,Ri=302,pr=303,mr=304,Ar=1e3,Yn=1001,Ha=1002,_e=1003,Qr=1004,yl=1005,Ee=1006,Uu=1007,fi=1008,$e=1009,eh=1010,nh=1011,ws=1012,Ho=1013,kn=1014,hn=1015,fn=1016,Go=1017,Vo=1018,Qi=1020,ih=35902,sh=35899,rh=1021,ah=1022,un=1023,Qn=1026,$n=1027,Hr=1028,Wo=1029,jn=1030,Xo=1031,qo=1033,gr=33776,xr=33777,_r=33778,vr=33779,Ga=35840,Va=35841,Wa=35842,Xa=35843,qa=36196,$a=37492,Ya=37496,Ka=37488,Za=37489,Rr=37490,Ja=37491,Qa=37808,ja=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,xo=36284,Cr=36285,_o=36286,Nu=3200,Pr=0,Fu=1,ai="",on="srgb",Es="srgb-linear",Lr="linear",ee="srgb",jr=7680,Ou=519,Bu=512,ku=513,zu=514,oh=515,Hu=516,Gu=517,lh=518,ch=519,Vu=35044,Wu=35048,bl="300 es",wn=2e3,Ts=2001;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){const i=Dr("canvas");return i.style.display="block",i}const wl={};function El(...i){const t="THREE."+i.shift();console.log(t,...i)}function hh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=hh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=hh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){const t=i.join(" ");t in wl||(wl[t]=!0,Nt(...i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Yu={[Ua]:Ua,[Fa]:ka,[Oa]:Oa,[bs]:Ba,[Na]:Na,[ka]:Fa,[za]:za,[Ba]:bs};class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ta=Math.PI/180,vo=180/Math.PI;function Ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Ku(i,t){return(i%t+t)%t}function ea(i,t,e){return(1-e)*i+e*t}function Mo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class At{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],g=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==g||h!==m){let d=l*f+c*g+h*m+u*_;d<0&&(f=-f,g=-g,m=-m,_=-_,d=-d);let p=1-o;if(d<.9995){const v=Math.acos(d),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+f*o,c=c*p+g*o,h=h*p+m*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+g*o,h=h*p+m*o,u=u*p+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*g-c*f,t[e+1]=l*m+h*f+c*u-o*g,t[e+2]=c*m+h*g+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*g*m,this._y=c*g*u-f*h*m,this._z=c*h*m+f*g*u,this._w=c*h*u-f*g*m;break;case"YXZ":this._x=f*h*u+c*g*m,this._y=c*g*u-f*h*m,this._z=c*h*m-f*g*u,this._w=c*h*u+f*g*m;break;case"ZXY":this._x=f*h*u-c*g*m,this._y=c*g*u+f*h*m,this._z=c*h*m+f*g*u,this._w=c*h*u-f*g*m;break;case"ZYX":this._x=f*h*u-c*g*m,this._y=c*g*u+f*h*m,this._z=c*h*m-f*g*u,this._w=c*h*u+f*g*m;break;case"YZX":this._x=f*h*u+c*g*m,this._y=c*g*u+f*h*m,this._z=c*h*m-f*g*u,this._w=c*h*u-f*g*m;break;case"XZY":this._x=f*h*u-c*g*m,this._y=c*g*u-f*h*m,this._z=c*h*m+f*g*u,this._w=c*h*u+f*g*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>u){const g=2*Math.sqrt(1+n-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){const g=2*Math.sqrt(1+o-n-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+u-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new O,Tl=new dn;class Ft{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],g=n[5],m=n[8],_=s[0],d=s[3],p=s[6],v=s[1],T=s[4],w=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*d+o*T+l*b,r[6]=a*p+o*w+l*x,r[1]=c*_+h*v+u*A,r[4]=c*d+h*T+u*b,r[7]=c*p+h*w+u*x,r[2]=f*_+g*v+m*A,r[5]=f*d+g*T+m*b,r[8]=f*p+g*w+m*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,g=c*r-a*l,m=e*u+n*f+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=g*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ia.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ia=new Ft,Al=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){const i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const qt=Qu();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class ju{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ui===void 0&&(Ui=Dr("canvas")),Ui.width=t.width,Ui.height=t.height;const s=Ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Yo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sa(s[a].image)):r.push(sa(s[a]))}else r=sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}let ed=0;const ra=new O;class Ve extends Pi{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Yn,s=Yn,r=Ee,a=fi,o=un,l=$e,c=Ve.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ds(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ra).x}get height(){return this.source.getSize(ra).y}get depth(){return this.source.getSize(ra).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=th;Ve.DEFAULT_ANISOTROPY=1;class pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Vt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],g=l[5],m=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,w=(g+1)/2,A=(p+1)/2,b=(h+f)/4,x=(u+_)/4,S=(m+d)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-m)*(d-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uh extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ht{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,g,m,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,g,m,_,d)}set(t,e,n,s,r,a,o,l,c,h,u,f,g,m,_,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=g,p[7]=m,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,g=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+g*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,g=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-g,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=g*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,g=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,g=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-g,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=g*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,g=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+g,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,g=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=g*u-m,e[2]=m*u-g,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),ei.crossVectors(n,Ze),ei.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),ei.crossVectors(n,Ze)),ei.normalize(),Os.crossVectors(Ze,ei),s[0]=ei.x,s[4]=Os.x,s[8]=Ze.x,s[1]=ei.y,s[5]=Os.y,s[9]=Ze.y,s[2]=ei.z,s[6]=Os.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],g=n[13],m=n[2],_=n[6],d=n[10],p=n[14],v=n[3],T=n[7],w=n[11],A=n[15],b=s[0],x=s[4],S=s[8],I=s[12],P=s[1],N=s[5],L=s[9],D=s[13],R=s[2],E=s[6],V=s[10],k=s[14],H=s[3],G=s[7],Y=s[11],it=s[15];return r[0]=a*b+o*P+l*R+c*H,r[4]=a*x+o*N+l*E+c*G,r[8]=a*S+o*L+l*V+c*Y,r[12]=a*I+o*D+l*k+c*it,r[1]=h*b+u*P+f*R+g*H,r[5]=h*x+u*N+f*E+g*G,r[9]=h*S+u*L+f*V+g*Y,r[13]=h*I+u*D+f*k+g*it,r[2]=m*b+_*P+d*R+p*H,r[6]=m*x+_*N+d*E+p*G,r[10]=m*S+_*L+d*V+p*Y,r[14]=m*I+_*D+d*k+p*it,r[3]=v*b+T*P+w*R+A*H,r[7]=v*x+T*N+w*E+A*G,r[11]=v*S+T*L+w*V+A*Y,r[15]=v*I+T*D+w*k+A*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],g=t[14],m=t[3],_=t[7],d=t[11],p=t[15],v=l*g-c*f,T=o*g-c*u,w=o*f-l*u,A=a*g-c*h,b=a*f-l*h,x=a*u-o*h;return e*(_*v-d*T+p*w)-n*(m*v-d*A+p*b)+s*(m*T-_*A+p*x)-r*(m*w-_*b+d*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],g=t[11],m=t[12],_=t[13],d=t[14],p=t[15],v=e*o-n*a,T=e*l-s*a,w=e*c-r*a,A=n*l-s*o,b=n*c-r*o,x=s*c-r*l,S=h*_-u*m,I=h*d-f*m,P=h*p-g*m,N=u*d-f*_,L=u*p-g*_,D=f*p-g*d,R=v*D-T*L+w*N+A*P-b*I+x*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return t[0]=(o*D-l*L+c*N)*E,t[1]=(s*L-n*D-r*N)*E,t[2]=(_*x-d*b+p*A)*E,t[3]=(f*b-u*x-g*A)*E,t[4]=(l*P-a*D-c*I)*E,t[5]=(e*D-s*P+r*I)*E,t[6]=(d*w-m*x-p*T)*E,t[7]=(h*x-f*w+g*T)*E,t[8]=(a*L-o*P+c*S)*E,t[9]=(n*P-e*L-r*S)*E,t[10]=(m*b-_*w+p*v)*E,t[11]=(u*w-h*b-g*v)*E,t[12]=(o*I-a*N-l*S)*E,t[13]=(e*N-n*I+s*S)*E,t[14]=(_*T-m*A-d*v)*E,t[15]=(h*A-u*T+f*v)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,g=r*h,m=r*u,_=a*h,d=a*u,p=o*u,v=l*c,T=l*h,w=l*u,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+p))*A,s[1]=(g+w)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(g-w)*b,s[5]=(1-(f+p))*b,s[6]=(d+v)*b,s[7]=0,s[8]=(m+T)*x,s[9]=(d-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);const c=1/a,h=1/o,u=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===wn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ts)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===wn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ts)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new O,xn=new Ht,sd=new O(0,0,0),rd=new O(1,1,1),ei=new O,Os=new O,Ze=new O,Cl=new Ht,Pl=new dn;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const Ll=new O,Fi=new dn,Hn=new Ht,Bs=new O,os=new O,od=new O,ld=new dn,Dl=new O(1,0,0),Il=new O(0,1,0),Ul=new O(0,0,1),Nl={type:"added"},cd={type:"removed"},Oi={type:"childadded",child:null},aa={type:"childremoved",child:null};let oa=!0,la=!0;class tn extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new O,e=new En,n=new dn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ft}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=oa,this.matrixWorldAutoUpdate=la,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Dl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Ul,t)}translateOnAxis(t,e){return Ll.copy(t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(os,Bs,this.up):Hn.lookAt(Bs,os,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),la}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),la=t}}tn.DEFAULT_UP=new O(0,1,0);class Zn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hd={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,n),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),g=.02,m=.005;c.inputState.pinching&&f>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},vi={h:0,s:0,l:0};function ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Ku(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ha(a,r,t+1/3),this.g=ha(a,r,t),this.b=ha(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return qt.workingToColorSpace(Fe.copy(this),t),Math.round(Vt(Fe.r*255,0,255))*65536+Math.round(Vt(Fe.g*255,0,255))*256+Math.round(Vt(Fe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=on){qt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(vi),_n.s===0&&(_n.h=vi.h),vi.s===0&&(vi.h=_n.h);const n=ea(_n.h,vi.h,e),s=ea(_n.s,vi.s,e),r=ea(_n.l,vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Dt;Dt.NAMES=dh;class So extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const vn=new O,Gn=new O,ua=new O,Vn=new O,Bi=new O,ki=new O,Fl=new O,da=new O,fa=new O,pa=new O,ma=new pe,ga=new pe,xa=new pe;class oi{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Gn.subVectors(n,e),ua.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Gn),l=vn.dot(ua),c=Gn.dot(Gn),h=Gn.dot(ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,g=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ma.setScalar(0),ga.setScalar(0),xa.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ma,r.x),a.addScaledVector(ga,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),ki.subVectors(r,n),da.subVectors(t,n);const l=Bi.dot(da),c=ki.dot(da);if(l<=0&&c<=0)return e.copy(n);fa.subVectors(t,s);const h=Bi.dot(fa),u=ki.dot(fa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Bi,a);pa.subVectors(t,r);const g=Bi.dot(pa),m=ki.dot(pa);if(m>=0&&g<=m)return e.copy(r);const _=g*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ki,o);const d=h*m-g*u;if(d<=0&&u-h>=0&&g-m>=0)return Fl.subVectors(r,s),o=(u-h)/(u-h+(g-m)),e.copy(s).addScaledVector(Fl,o);const p=1/(d+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Li{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ls),zs.subVectors(this.max,ls),zi.subVectors(t.a,ls),Hi.subVectors(t.b,ls),Gi.subVectors(t.c,ls),!_a(ud,zi,Hi,Gi,zs)))return!1;ni.subVectors(Hi,zi),ii.subVectors(Gi,Hi),Mi.subVectors(zi,Gi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Mi.z,Mi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Mi.z,0,-Mi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Mi.y,Mi.x,0];return _a(e,zi,Hi,Gi,zs)?(Hs.crossVectors(ni,ii),e=[Hs.x,Hs.y,Hs.z],_a(e,zi,Hi,Gi,zs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,ks=new Li,zi=new O,Hi=new O,Gi=new O,ni=new O,ii=new O,Mi=new O,ls=new O,zs=new O,Hs=new O,Si=new O,ud=[1,0,0,0,1,0,0,0,1];function _a(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ye=new O,Gs=new At;let dd=0;class On extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?$o(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ju(t,this.array)}}class fh extends On{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ph extends On{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends On{constructor(t,e,n){super(new Float32Array(t),e,n)}}const fd=new Li,cs=new O,va=new O;class Is{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(va)),this.expandByPoint(cs.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let pd=0;const an=new Ht,Ma=new tn,Vi=new O,Je=new Li,hs=new Li,Rn=new O,Vs=new O,Ws=new O;class Te extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?ph:fh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Vs.addVectors(this.boundingBox.min,Je.min),Ws.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Vs),this.boundingBox.expandByPoint(Ws)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vs.addVectors(Je.min,hs.min),Ws.addVectors(Je.max,hs.max),Je.expandByPoint(Vs),Je.expandByPoint(Ws)):(Je.expandByPoint(hs.min),Je.expandByPoint(hs.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),Rn.add(Vi)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new On(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;const h=new O,u=new O,f=new O,g=new At,m=new At,_=new At,d=new O,p=new O;function v(I,P,N){c[I]=c[P]=c[N]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,N),g.fromBufferAttribute(r,I),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,N),u.sub(h),f.sub(h),m.sub(g),_.sub(g);const L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(L),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),o[I].add(d),o[P].add(d),o[N].add(d),l[I].add(p),l[P].add(p),l[N].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,P=T.length;I<P;++I){const N=T[I],L=N.start,D=N.count;for(let R=L,E=Math.min(t.count,L+D);R<E;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const w=new O,A=new O,b=new O,x=new O;function S(I){b.fromBufferAttribute(s,I),x.copy(b);const P=o[I];w.copy(P),w.sub(b.multiplyScalar(b.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,P);const L=A.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,P=n.count;I<P;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,g=t.count;f<g;f+=3){const m=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let g=0,m=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[g++]}return new On(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],g=t(f,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,g=u.length;f<g;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new O,md=new O,gd=new Ft;class ri{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sa.subVectors(n,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Sa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gd.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let xd=0;class is extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=ys,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Xn=new O,ya=new O,Xs=new O,qs=new O;class mh{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ya.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),l=-qs.dot(Xs),c=qs.lengthSq(),h=Math.abs(1-a*a);let u,f,g,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,g=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ya).addScaledVector(Xs,f),g}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,g=t.z-a.z,m=e.x-a.x,_=e.y-a.y,d=e.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(h);let x,S,I,P,N,L,D,R,E,V,k,H;if(w>=A&&w>=b?(I=l,L=u,E=m,H=p,l>=0?(x=c,S=h,P=f,N=g,D=_,R=d,V=v,k=T):(x=h,S=c,P=g,N=f,D=d,R=_,V=T,k=v)):A>=b?(I=c,L=f,E=_,H=v,c>=0?(x=h,S=l,P=g,N=u,D=d,R=m,V=T,k=p):(x=l,S=h,P=u,N=g,D=m,R=d,V=p,k=T)):(I=h,L=g,E=d,H=T,h>=0?(x=l,S=c,P=u,N=f,D=m,R=_,V=p,k=v):(x=c,S=l,P=f,N=u,D=_,R=m,V=v,k=p)),I===0)return null;const G=x/I,Y=S/I,it=1/I,_t=P-G*L,Ot=N-Y*L,Z=D-G*E,rt=R-Y*E,vt=V-G*H,Et=k-Y*H,ft=vt*rt-Et*Z,It=_t*Et-Ot*vt,fe=Z*Ot-rt*_t;if(s){if(ft<0||It<0||fe<0)return null}else if((ft<0||It<0||fe<0)&&(ft>0||It>0||fe>0))return null;const Rt=ft+It+fe;if(Rt===0)return null;const Kt=it*(ft*L+It*E+fe*H);return(Rt>0?Kt<0:Kt>0)?null:this.at(Kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zo extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ol=new Ht,yi=new mh,$s=new Is,Bl=new O,Ys=new O,Ks=new O,Zs=new O,kl=new O,zl=new O,Hl=new O,Js=new At,Qs=new At,js=new At,ba=new pe,tr=new pe,Gl=new O,er=new O;class Me extends tn{constructor(t=new Te,e=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){tr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(ba.fromBufferAttribute(a[c],e),o?tr.addScaledVector(ba,u):tr.addScaledVector(ba.sub(n),u))}n.add(tr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!($s.containsPoint(yi.origin)===!1&&(yi.intersectSphere($s,Bl)===null||yi.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const d=f[m],p=a[d.materialIndex],v=Math.max(d.start,g.start),T=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let w=v,A=T;w<A;w+=3){const b=o.getX(w),x=o.getX(w+1),S=o.getX(w+2);s=nr(this,p,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let d=m,p=_;d<p;d+=3){const v=o.getX(d),T=o.getX(d+1),w=o.getX(d+2);s=nr(this,a,t,n,c,h,u,v,T,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const d=f[m],p=a[d.materialIndex],v=Math.max(d.start,g.start),T=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let w=v,A=T;w<A;w+=3){const b=w,x=w+1,S=w+2;s=nr(this,p,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let d=m,p=_;d<p;d+=3){const v=d,T=d+1,w=d+2;s=nr(this,a,t,n,c,h,u,v,T,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function _d(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ys),i.getVertexAttribute("position",l,Ks),i.getVertexAttribute("position",c,Zs);const h=_d(i,t,e,n,Ys,Ks,Zs,Gl);if(h){const u=new O;oi.getBarycoord(Gl,Ys,Ks,Zs,u),s&&(i.getVertexAttribute("uv",o,Js),i.getVertexAttribute("uv",l,Qs),i.getVertexAttribute("uv",c,js),h.uv=new At().addScaledVector(Js,u.x).addScaledVector(Qs,u.y).addScaledVector(js,u.z)),r&&(i.getVertexAttribute("uv1",o,Js),i.getVertexAttribute("uv1",l,Qs),i.getVertexAttribute("uv1",c,js),h.uv1=new At().addScaledVector(Js,u.x).addScaledVector(Qs,u.y).addScaledVector(js,u.z)),a&&(i.getVertexAttribute("normal",o,kl),i.getVertexAttribute("normal",l,zl),i.getVertexAttribute("normal",c,Hl),h.normal=new O().addScaledVector(kl,u.x).addScaledVector(zl,u.y).addScaledVector(Hl,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new O,materialIndex:0};oi.getNormal(Ys,Ks,Zs,f.normal),h.face=f,h.barycoord=u}return h}class ji extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yo extends On{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Ht,Vl=new Ht,ir=[],Wl=new Li,vd=new Ht,us=new Me,ds=new Is;class pi extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Wl.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ds.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),Vl.multiplyMatrices(n,Wi),us.matrixWorld=Vl,us.raycast(t,ir);for(let a=0,o=ir.length;a<o;a++){const l=ir[a];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,Hr,hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const bi=new Is,Md=new At(.5,.5),sr=new O;class As{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],g=r[7],m=r[8],_=r[9],d=r[10],p=r[11],v=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,g-h,p-m,A-v).normalize(),s[1].setComponents(c+a,g+h,p+m,A+v).normalize(),s[2].setComponents(c+o,g+u,p+_,A+T).normalize(),s[3].setComponents(c-o,g-u,p-_,A-T).normalize(),n)s[4].setComponents(l,f,d,w).normalize(),s[5].setComponents(c-l,g-f,p-d,A-w).normalize();else if(s[4].setComponents(c-l,g-f,p-d,A-w).normalize(),e===wn)s[5].setComponents(c+l,g+f,p+d,A+w).normalize();else if(e===Ts)s[5].setComponents(l,f,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=Md.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xl=new Ht;class Jo{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Xl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Jo().copy(this)}}class gh extends Ve{constructor(t=[],e=di,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ts extends Ve{constructor(t,e,n=kn,s,r,a,o=_e,l=_e,c,h=Qn,u=1){if(h!==Qn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class xh extends ts{constructor(t,e=kn,n=di,s,r,a=_e,o=_e,l,c=Qn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class _h extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Di extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(_,d,p,v,T,w,A,b,x,S,I){const P=w/x,N=A/S,L=w/2,D=A/2,R=b/2,E=x+1,V=S+1;let k=0,H=0;const G=new O;for(let Y=0;Y<V;Y++){const it=Y*N-D;for(let _t=0;_t<E;_t++){const Ot=_t*P-L;G[_]=Ot*v,G[d]=it*T,G[p]=R,c.push(G.x,G.y,G.z),G[_]=0,G[d]=0,G[p]=b>0?1:-1,h.push(G.x,G.y,G.z),u.push(_t/x),u.push(1-Y/S),k+=1}}for(let Y=0;Y<S;Y++)for(let it=0;it<x;it++){const _t=f+it+E*Y,Ot=f+it+E*(Y+1),Z=f+(it+1)+E*(Y+1),rt=f+(it+1)+E*Y;l.push(_t,Ot,rt),l.push(Ot,Z,rt),H+=6}o.addGroup(g,H,I),g+=H,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qo extends Te{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,g=2*u+f,m=n*2+r,_=s+1,d=new O,p=new O;for(let v=0;v<=m;v++){let T=0,w=0,A=0,b=0;if(v<=n){const I=v/n,P=I*Math.PI/2;w=-h-t*Math.cos(P),A=t*Math.sin(P),b=-t*Math.cos(P),T=I*u}else if(v<=n+r){const I=(v-n)/r;w=-h+I*e,A=t,b=0,T=u+I*f}else{const I=(v-n-r)/n,P=I*Math.PI/2;w=h+t*Math.sin(P),A=t*Math.cos(P),b=t*Math.sin(P),T=u+f+I*u}const x=Math.max(0,Math.min(1,T/g));let S=0;v===0?S=-.5/s:v===m&&(S=.5/s);for(let I=0;I<=s;I++){const P=I/s,N=P*Math.PI*2,L=Math.sin(N),D=Math.cos(N);p.x=-A*D,p.y=w,p.z=A*L,o.push(p.x,p.y,p.z),d.set(-A*D,b,A*L),d.normalize(),l.push(d.x,d.y,d.z),c.push(P+S,x)}if(v>0){const I=(v-1)*_;for(let P=0;P<s;P++){const N=I+P,L=I+P+1,D=v*_+P,R=v*_+P+1;a.push(N,L,D),a.push(L,R,D)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ci extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],g=[];let m=0;const _=[],d=n/2;let p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(g,2));function v(){const w=new O,A=new O;let b=0;const x=(e-t)/n;for(let S=0;S<=r;S++){const I=[],P=S/r,N=P*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,R=D*l+o,E=Math.sin(R),V=Math.cos(R);A.x=N*E,A.y=-P*n+d,A.z=N*V,u.push(A.x,A.y,A.z),w.set(E,x,V).normalize(),f.push(w.x,w.y,w.z),g.push(D,1-P),I.push(m++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){const P=_[I][S],N=_[I+1][S],L=_[I+1][S+1],D=_[I][S+1];(t>0||I!==0)&&(h.push(P,N,D),b+=3),(e>0||I!==r-1)&&(h.push(N,L,D),b+=3)}c.addGroup(p,b,0),p+=b}function T(w){const A=m,b=new At,x=new O;let S=0;const I=w===!0?t:e,P=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,d*P,0),f.push(0,P,0),g.push(.5,.5),m++;const N=m;for(let L=0;L<=s;L++){const R=L/s*l+o,E=Math.cos(R),V=Math.sin(R);x.x=I*V,x.y=d*P,x.z=I*E,u.push(x.x,x.y,x.z),f.push(0,P,0),b.x=E*.5+.5,b.y=V*.5*P+.5,g.push(b.x,b.y),m++}for(let L=0;L<s;L++){const D=A+L,R=N+L;w===!0?h.push(R,R+1,D):h.push(R+1,R,D),S+=3}c.addGroup(p,S,w===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jo extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new jo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new O,w=new O,A=new O;for(let b=0;b<e.length;b+=3)g(e[b+0],T),g(e[b+1],w),g(e[b+2],A),l(T,w,A,v)}function l(v,T,w,A){const b=A+1,x=[];for(let S=0;S<=b;S++){x[S]=[];const I=v.clone().lerp(w,S/b),P=T.clone().lerp(w,S/b),N=b-S;for(let L=0;L<=N;L++)L===0&&S===b?x[S][L]=I:x[S][L]=I.clone().lerp(P,L/N)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){const P=Math.floor(I/2);I%2===0?(f(x[S][P+1]),f(x[S+1][P]),f(x[S][P])):(f(x[S][P+1]),f(x[S+1][P+1]),f(x[S+1][P]))}}function c(v){const T=new O;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(v),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){const v=new O;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];const w=d(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(w,1-A)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const T=a[v+0],w=a[v+2],A=a[v+4],b=Math.max(T,w,A),x=Math.min(T,w,A);b>.9&&x<.1&&(T<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function g(v,T){const w=v*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function m(){const v=new O,T=new O,w=new O,A=new O,b=new At,x=new At,S=new At;for(let I=0,P=0;I<r.length;I+=9,P+=6){v.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),b.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),A.copy(v).add(T).add(w).divideScalar(3);const N=d(A);_(b,P+0,v,N),_(x,P+2,T,N),_(S,P+4,w,N)}}function _(v,T,w,A){A<0&&v.x===1&&(a[T]=v.x-1),w.x===0&&w.z===0&&(a[T]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.detail)}}class el extends tl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class Rs extends Te{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Vt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,f=new At,g=new O,m=new O,_=new O;let d=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,g.x=p*1,g.y=-d,g.z=p*0,_.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,g.x=p*1,g.y=-d,g.z=p*0,m.copy(g),g.x+=_.x,g.y+=_.y,g.z+=_.z,g.normalize(),l.push(g.x,g.y,g.z),_.copy(m)}for(let v=0;v<=e;v++){const T=n+v*h*s,w=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*w,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);const x=l[3*b+0]*w,S=l[3*b+1],I=l[3*b+0]*A;c.push(x,S,I)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){const w=T+v*t.length,A=w,b=w+t.length,x=w+t.length+1,S=w+1;r.push(A,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.points,t.segments,t.phiStart,t.phiLength)}}class zn extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,g=[],m=[],_=[],d=[];for(let p=0;p<h;p++){const v=p*f-a;for(let T=0;T<c;T++){const w=T*u-r;m.push(w,-v,0),_.push(0,0,1),d.push(T/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const T=v+c*p,w=v+c*(p+1),A=v+1+c*(p+1),b=v+1+c*p;g.push(T,w,b),g.push(w,A,b)}this.setIndex(g),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cs extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new O,f=new O,g=[],m=[],_=[],d=[];for(let p=0;p<=n;p++){const v=[],T=p/n,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A);let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const I=S/e,P=s+I*r;u.x=-b*Math.cos(P),u.y=A,u.z=b*Math.sin(P),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),d.push(I+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const T=h[p][v+1],w=h[p][v],A=h[p+1][v],b=h[p+1][v+1];(p!==0||a>0)&&g.push(T,w,b),(p!==n-1||l<Math.PI)&&g.push(w,A,b)}this.setIndex(g),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ql(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ql(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const yd={clone:es,merge:He};var bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ed extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Td extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ir extends is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ad extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rd extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Mh extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Cd extends Mh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const wa=new Ht,$l=new O,Yl=new O;class Pd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=$e,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const rr=new O,ar=new dn,Cn=new O;class Sh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rr,ar,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(rr,ar,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rr,ar,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const si=new O,Kl=new At,Zl=new At;class yn extends Sh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Zl),e.subVectors(Zl,Kl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gr extends Sh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ld extends Pd{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dd extends Mh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Ld}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Id extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Xi=-90,qi=1;class nl extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Xi,qi,t,e);s.layers=this.layers,this.add(s);const r=new yn(Xi,qi,t,e);r.layers=this.layers,this.add(r);const a=new yn(Xi,qi,t,e);a.layers=this.layers,this.add(a);const o=new yn(Xi,qi,t,e);o.layers=this.layers,this.add(o);const l=new yn(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new yn(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ud extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Jl=new Ht;class Nd{constructor(t,e,n=0,s=1/0){this.ray=new mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,n=[]){return bo(t,this,n,e),n.sort(Ql),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bo(t[s],this,n,e);return n.sort(Ql),n}}function Ql(i,t){return i.distance-t.distance}function bo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)bo(r[a],t,e,!0)}}function jl(i,t,e,n){const s=Fd(n);switch(e){case rh:return i*t;case Hr:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case jn:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case $a:case Ka:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Rr:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case go:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case $e:case eh:return{byteLength:1,components:1};case ws:case nh:case fn:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case kn:case Ho:case hn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);function yh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Od(i){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let g=0;for(let m=1;m<f.length;m++){const _=f[g],d=f[m];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++g,f[g]=d)}f.length=g+1;for(let m=0,_=f.length;m<_;m++){const d=f[m];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pf=`#ifdef USE_ANISOTROPY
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Ff=`uniform sampler2D dfgLUT;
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
}`,Of=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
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
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform float backgroundBlurriness;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Bd,alphahash_pars_fragment:kd,alphamap_fragment:zd,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:Vd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:$d,begin_vertex:Yd,beginnormal_vertex:Kd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:ef,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:of,common:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:xf,envmap_pars_fragment:_f,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:yf,fog_fragment:bf,fog_pars_fragment:wf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Rf,lights_pars_begin:Cf,lights_toon_fragment:Lf,lights_toon_pars_fragment:Df,lights_phong_fragment:If,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:kf,lightprobes_pars_fragment:zf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Wf,map_fragment:Xf,map_pars_fragment:qf,map_particle_fragment:$f,map_particle_pars_fragment:Yf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:Jf,morphcolor_vertex:Qf,morphnormal_vertex:jf,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:xp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:yp,shadowmask_pars_fragment:bp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Pp,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Ip,uv_pars_fragment:Up,uv_pars_vertex:Np,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:kp,backgroundCube_vert:zp,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:Vp,depth_vert:Wp,depth_frag:Xp,distance_vert:qp,distance_frag:$p,equirect_vert:Yp,equirect_frag:Kp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:jp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:xm};class il extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Ki});r.uniforms.tEquirect.value=e;const a=new Me(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=Ee),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class bh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new nl(1,10,null),this._boxMesh=new Me(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===di||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ur(i,t,e){return new il(i,{minFilter:fi,generateMipmaps:t,type:fn,colorSpace:Es,depthBuffer:e})}function ss(i,t,e){return new Be({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Ge,blending:Ki,depthTest:!1,depthWrite:!1})}function tc(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ec(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const _m=256,nc=256,vm=512;class Mm{constructor(t){this._cubeMapGenerator=new bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mo(6/r),16),_m),o=Math.min(2*a,nc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ur(a,!1,!1),n.texture.minFilter=Ee);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sm());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===di||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Mo(s),nc),vm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ur(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Sm(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},In={basic:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:He([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:He([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:He([gt.points,gt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:He([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:He([gt.common,gt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:He([gt.sprite,gt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:He([gt.common,gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:He([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};In.physical={uniforms:He([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const or={r:0,b:0,g:0},ym=new Ht,wh=new Ft;wh.set(-1,0,0,0,1,0,0,0,1);function bm(i,t,e,n,s,r){const a=new Dt(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,g=new WeakMap,m=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const x=b.mapping;(x===di||x===Ri||x===pr||x===mr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(A):b=t.get(b)}return b}function d(A){const b=A.background;let x=g.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(A,x));const S=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){const I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Mm(i)),x.renderTarget=m.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function p(A){let b=!1;const x=_(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){const x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Me(new Di(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:es(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wh),c.material.toneMapped=qt.getTransfer(x.colorSpace)!==ee,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new zn(2,2),new Be({name:"BackgroundMaterial",uniforms:es(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(x.colorSpace)!==ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(or,vh(i)),e.buffers.color.setClear(or.r,or.g,or.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:p,addToRenderList:v,dispose:w}}function wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(N,L,D,R,E){let V=!1;const k=u(N,R,D,L);r!==k&&(r=k,c(r.object)),V=g(N,R,D,E),V&&m(N,R,D,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(N,L,D,R),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,L,D,R){const E=R.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const k=N.isInstancedMesh===!0?N.id:0;let H=V[k];H===void 0&&(H={},V[k]=H);let G=H[D.id];G===void 0&&(G={},H[D.id]=G);let Y=G[E];return Y===void 0&&(Y=f(l()),G[E]=Y),Y}function f(N){const L=[],D=[],R=[];for(let E=0;E<e;E++)L[E]=0,D[E]=0,R[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:R,object:N,attributes:{},index:null}}function g(N,L,D,R){const E=r.attributes,V=L.attributes;let k=0;const H=D.getAttributes();for(const G in H)if(H[G].location>=0){const it=E[G];let _t=V[G];if(_t===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),it===void 0||it.attribute!==_t||_t&&it.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function m(N,L,D,R){const E={},V=L.attributes;let k=0;const H=D.getAttributes();for(const G in H)if(H[G].location>=0){let it=V[G];it===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));const _t={};_t.attribute=it,it&&it.data&&(_t.data=it.data),E[G]=_t,k++}r.attributes=E,r.attributesNum=k,r.index=R}function _(){const N=r.newAttributes;for(let L=0,D=N.length;L<D;L++)N[L]=0}function d(N){p(N,0)}function p(N,L){const D=r.newAttributes,R=r.enabledAttributes,E=r.attributeDivisors;D[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),E[N]!==L&&(i.vertexAttribDivisor(N,L),E[N]=L)}function v(){const N=r.newAttributes,L=r.enabledAttributes;for(let D=0,R=L.length;D<R;D++)L[D]!==N[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function T(N,L,D,R,E,V,k){k===!0?i.vertexAttribIPointer(N,L,D,E,V):i.vertexAttribPointer(N,L,D,R,E,V)}function w(N,L,D,R){_();const E=R.attributes,V=D.getAttributes(),k=L.defaultAttributeValues;for(const H in V){const G=V[H];if(G.location>=0){let Y=E[H];if(Y===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){const it=Y.normalized,_t=Y.itemSize,Ot=t.get(Y);if(Ot===void 0)continue;const Z=Ot.buffer,rt=Ot.type,vt=Ot.bytesPerElement,Et=rt===i.INT||rt===i.UNSIGNED_INT||Y.gpuType===Ho;if(Y.isInterleavedBufferAttribute){const ft=Y.data,It=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,fe=Y.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)d(G.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Rt=0;Rt<G.locationSize;Rt++)T(G.location+Rt,_t/G.locationSize,rt,it,It*vt,(fe+_t/G.locationSize*Rt)*vt,Et)}else{if(Y.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)p(G.location+ft,Y.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<G.locationSize;ft++)d(G.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ft=0;ft<G.locationSize;ft++)T(G.location+ft,_t/G.locationSize,rt,it,_t*vt,_t/G.locationSize*ft*vt,Et)}}else if(k!==void 0){const it=k[H];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}v()}function A(){I();for(const N in n){const L=n[N];for(const D in L){const R=L[D];for(const E in R){const V=R[E];for(const k in V)h(V[k].object),delete V[k];delete R[E]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;const L=n[N.id];for(const D in L){const R=L[D];for(const E in R){const V=R[E];for(const k in V)h(V[k].object),delete V[k];delete R[E]}}delete n[N.id]}function x(N){for(const L in n){const D=n[L];for(const R in D){const E=D[R];if(E[N.id]===void 0)continue;const V=E[N.id];for(const k in V)h(V[k].object),delete V[k];delete E[N.id]}}}function S(N){for(const L in n){const D=n[L],R=N.isInstancedMesh===!0?N.id:0,E=D[R];if(E!==void 0){for(const V in E){const k=E[V];for(const H in k)h(k[H].object),delete k[H];delete E[V]}delete D[R],Object.keys(D).length===0&&delete n[L]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function Em(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==$e&&x!==hn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function Am(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ri,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const g=u.length!==0||f||n!==0||s;return s=f,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,g){const m=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{const v=r?0:n,T=v*4;let w=p.clippingState||null;l.value=w,w=h(m,f,T,g);for(let A=0;A!==T;++A)w[A]=e[A];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,g,m){const _=u!==null?u.length:0;let d=null;if(_!==0){if(d=l.value,m!==!0||d===null){const p=g+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,w=g;T!==_;++T,w+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(d,w),d[w+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}const ic=256,Rm=3,Cm=20,Eh=256,Th=16,Pm=3,Lm=new O,Dm=new Dt;class Nr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Lm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Dm));const d=new nl(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ic,Mo(t))}_fromTexture(t,e){t.mapping===di||t.mapping===Ri?this._setSize(t.image.length===0?ic:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ur(t,!1,!1),n=Math.log2(t)-Rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ur(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Im(),this._integrationMaterial=Um());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Th);for(let a=0;a<=n;a++){const o=Nr.lodToRoughness(a,n);if(a>n-Pm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Eh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Im(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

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
	`)}function Um(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Th}},`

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
	`)}function Nm(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Fm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){const g=f.mapping;if(g===pr||g===mr)if(t.has(f)){const m=t.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new il(m.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const g=f.mapping,m=g===pr||g===mr,_=g===di||g===Ri;if(m||_){let d=e.get(f);const p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Nr(i)),d=m?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Nr(i)),d=m?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,g){return g===pr?f.mapping=di:g===mr&&(f.mapping=Ri),f}function l(f){let g=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&g++;return g===m}function c(f){const g=f.target;g.removeEventListener("dispose",c);const m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(f){const g=f.target;g.removeEventListener("dispose",h);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Om(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){const _=m.attributes;for(const d in _)t.update(_[d],i.ARRAY_BUFFER)}function u(m){const _=m.index,d=m.attributes.position;let p=0;if(d===void 0)return;const v=_!==null?_.count:d.count-1,T=d.count>=65535?ph:fh,w=new T(Math.ceil(v/3)*6,1),A=w.array;if(_!==null){const x=_.array;p=_.version;for(let S=0,I=0;S<v;S+=3){const P=x[S+0],N=x[S+1],L=x[S+2];A[I++]=P,A[I++]=N,A[I++]=N,A[I++]=L,A[I++]=L,A[I++]=P}}else{p=d.version;for(let x=0,S=0;x<v;x+=3){const I=x+0,P=x+1,N=x+2;A[S++]=I,A[S++]=P,A[S++]=P,A[S++]=N,A[S++]=N,A[S++]=I}}w.version=p;const b=r.get(m);b&&t.remove(b),r.set(m,w)}function f(m){const _=r.get(m);if(_){const d=m.index;d!==null&&_.version<d.version&&u(m)}else u(m);return r.get(m)}function g(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function km(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let _=0;for(let d=0;d<g;d++)_+=f[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;g===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*A*4*u),x=new uh(b,w,A,u);x.type=hn,x.needsUpdate=!0;const S=T*4;for(let P=0;P<u;P++){const N=d[P],L=p[P],D=v[P],R=w*A*4*P;for(let E=0;E<N.count;E++){const V=E*S;g===!0&&(s.fromBufferAttribute(N,E),b[R+V+0]=s.x,b[R+V+1]=s.y,b[R+V+2]=s.z,b[R+V+3]=0),m===!0&&(s.fromBufferAttribute(L,E),b[R+V+4]=s.x,b[R+V+5]=s.y,b[R+V+6]=s.z,b[R+V+7]=0),_===!0&&(s.fromBufferAttribute(D,E),b[R+V+8]=s.x,b[R+V+9]=s.y,b[R+V+10]=s.z,b[R+V+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new At(w,A)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gm(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Vm={[$c]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[jc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function Wm(i,t,e,n,s,r){const a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Te;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));const u=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,u),g=new Gr(-1,1,1,-1,0,1);let m=null,_=null,d=!1,p,v=null,T=[],w=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<T.length;S++){const I=T[S];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;const x=a.width,S=a.height;T.length>0&&o===null&&(o=new Qe(x,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(x,S,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&T.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ts(x,S),r===!0&&(c.format=$n,c.type=Qi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<T.length;P++){const N=T[P];N.setSize&&N.setSize(x,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,x){if(d||b.toneMapping===Fn&&T.length===0)return!1;if(v=x,x!==null){const S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return w===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=p,d=!0;const x=performance.now(),S=(x-A)/1e3;A=x;let I=a,P=o;for(let N=0;N<T.length;N++){const L=T[N];L.enabled!==!1&&(L.render(b,P,I,S),L.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,u.defines={},qt.getTransfer(m)===ee&&(u.defines.SRGB_TRANSFER="");const N=Vm[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(f,g),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Ah=new Ve,Rh=new ts(1,1),Ch=new xh(1),Ph=new uh,Lh=new id,Dh=new gh,sc=[],rc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sc[s];if(r===void 0&&(r=new Float32Array(s),sc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vr(i,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;lc.set(n),i.uniformMatrix2fv(this.addr,!1,lc),Re(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;oc.set(n),i.uniformMatrix3fv(this.addr,!1,oc),Re(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Re(e,n)}}function Qm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Wr(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function a0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wr(Rh):r=Ah,e.setTexture2D(t||r,s)}function o0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function l0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wr(Ch):r=Dh,e.setTextureCube(t||r,s)}function c0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function h0(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return $m;case 35666:return Ym;case 35674:return Km;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,t){i.uniform1fv(this.addr,t)}function d0(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function p0(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function m0(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g0(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x0(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _0(i,t){i.uniform1iv(this.addr,t)}function v0(i,t){i.uniform2iv(this.addr,t)}function M0(i,t){i.uniform3iv(this.addr,t)}function S0(i,t){i.uniform4iv(this.addr,t)}function y0(i,t){i.uniform1uiv(this.addr,t)}function b0(i,t){i.uniform2uiv(this.addr,t)}function w0(i,t){i.uniform3uiv(this.addr,t)}function E0(i,t){i.uniform4uiv(this.addr,t)}function T0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wr(Rh):a=Ah;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function A0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lh,r[a])}function R0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wr(Ch):a=Dh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function C0(i,t,e){const n=this.cache,s=t.length,r=Vr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ph,r[a])}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return y0;case 36294:return b0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}class L0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class D0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P0(e.type)}}class I0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function cc(i,t){i.seq.push(t),i.map[t.id]=t}function U0(i,t,e){const n=i.name,s=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),a=Ea.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cc(e,c===void 0?new L0(o,i,t):new D0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new I0(o),cc(e,u)),e=u}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);U0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function hc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const N0=37297;let F0=0;function O0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const uc=new Ft;function B0(i){qt._getMatrix(uc,qt.workingColorSpace,i);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O0(i.getShaderSource(t),o)}else return r}function k0(i,t){const e=B0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const z0={[$c]:"Linear",[Yc]:"Reinhard",[Kc]:"Cineon",[Zc]:"ACESFilmic",[Qc]:"AgX",[jc]:"Neutral",[Jc]:"Custom"};function H0(i,t){const e=z0[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lr=new O;function G0(){qt.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),t=lr.y.toFixed(4),e=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function W0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function fc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(q0,$0)}function $0(i,t){const e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wo(e)}const Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(i){return i.replace(Y0,K0)}function K0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Z0={[Ss]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function J0(i){return Z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Q0={[Ri]:"ENVMAP_MODE_REFRACTION"};function j0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tg={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tg[i.combine]||"ENVMAP_BLENDING_NONE"}function ng(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=J0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j0(e),u=eg(e),f=V0(e),g=W0(r),m=s.createProgram();let _,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),d.length>0&&(d+=`
`)):(_=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),d=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?H0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,k0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=wo(a),a=fc(a,e),a=pc(a,e),o=wo(o),o=fc(o,e),o=pc(o,e),a=mc(a),o=mc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=p+_+a,T=p+d+o,w=hc(s,s.VERTEX_SHADER,v),A=hc(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(P){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",R=N.trim(),E=L.trim(),V=D.trim();let k=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,A);else{const G=dc(s,w,"vertex"),Y=dc(s,A,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+G+`
`+Y)}else R!==""?Nt("WebGLProgram: Program Info Log:",R):(E===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:k,programLog:R,vertexShader:{log:E,prefix:_},fragmentShader:{log:V,prefix:d}})}s.deleteShader(w),s.deleteShader(A),x=new Mr(s,m),S=X0(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,N0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}let ig=0;class sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rg(t),e.set(t,n)),n}}class rg{constructor(t){this.id=ig++,this.code=t,this.usedTimes=0}}function ag(i){return i===jn||i===Rr||i===Cr}function og(i,t,e,n,s,r){const a=new Ko,o=new sg,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,P,N,L){const D=P.fog,R=N.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||E,V),H=f[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,it=Y!==void 0?Y.length:0;let _t=0;R.morphAttributes.position!==void 0&&(_t=1),R.morphAttributes.normal!==void 0&&(_t=2),R.morphAttributes.color!==void 0&&(_t=3);let Ot,Z,rt,vt;if(H){const mt=In[H];Ot=mt.vertexShader,Z=mt.fragmentShader}else{Ot=x.vertexShader,Z=x.fragmentShader;const mt=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,mt,zt),rt=mt.id,vt=zt.id}const Et=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,Rt=!!x.map,Kt=!!x.matcap,ae=!!k,Wt=ae&&k.isPMREMTexture===!0,Le=!!x.aoMap,me=!!x.lightMap,en=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,pn=!!x.displacementMap,De=!!x.emissiveMap,Ke=!!x.metalnessMap,nn=!!x.roughnessMap,sn=x.anisotropy>0,B=x.clearcoat>0,rn=x.diffuseRoughness>0,he=x.dispersion>0,ue=x.retroreflectivity>0,lt=x.iridescence>0,be=x.sheen>0,Ct=x.transmission>0,Ut=sn&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,M=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,tt=rn&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,at=lt&&!!x.iridescenceThicknessMap,ct=be&&!!x.sheenColorMap,J=be&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ot=!!x.specularColorMap,Mt=!!x.specularIntensityMap,U=Ct&&!!x.transmissionMap,K=Ct&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,dt=x.alphaTest>0,pt=!!x.alphaHash,Pt=!!x.extensions;let nt=Fn;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(nt=i.toneMapping);const Bt=Wt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,wt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Z,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Kt,envMap:ae,envMapMode:ae&&k.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Bt.length-1:null,envMapSize:Wt?Bt[0].width:null,aoMap:Le,lightMap:me,bumpMap:en,normalMap:ce,displacementMap:pn,emissiveMap:De,normalMapObjectSpace:ce&&x.normalMapType===Fu,normalMapTangentSpace:ce&&x.normalMapType===Pr,packedNormalMap:ce&&x.normalMapType===Pr&&ag(x.normalMap.format),metalnessMap:Ke,roughnessMap:nn,anisotropy:sn,anisotropyMap:Ut,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:rn,diffuseRoughnessMap:tt,dispersion:he,retroreflection:ue,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:be,sheenColorMap:ct,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ot,specularIntensityMap:Mt,transmission:Ct,transmissionMap:U,thicknessMap:K,gradientMap:et,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:pt,combine:x.combine,mapUv:Rt&&g(x.map.channel),aoMapUv:Le&&g(x.aoMap.channel),lightMapUv:me&&g(x.lightMap.channel),bumpMapUv:en&&g(x.bumpMap.channel),normalMapUv:ce&&g(x.normalMap.channel),displacementMapUv:pn&&g(x.displacementMap.channel),emissiveMapUv:De&&g(x.emissiveMap.channel),metalnessMapUv:Ke&&g(x.metalnessMap.channel),roughnessMapUv:nn&&g(x.roughnessMap.channel),anisotropyMapUv:Ut&&g(x.anisotropyMap.channel),clearcoatMapUv:C&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(x.sheenRoughnessMap.channel),specularMapUv:Q&&g(x.specularMap.channel),specularColorMapUv:ot&&g(x.specularColorMap.channel),specularIntensityMapUv:Mt&&g(x.specularIntensityMap.channel),transmissionMapUv:U&&g(x.transmissionMap.channel),thicknessMapUv:K&&g(x.thicknessMap.channel),alphaMapUv:st&&g(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ce||sn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Rt||st),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===ee,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(S,x),p(S,x)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const S=f[x.type];let I;if(S){const P=In[S];I=yd.clone(P.uniforms)}else I=x.uniforms;return I}function T(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new ng(i,S,x,s),c.push(I),h.set(S,I)),I}function w(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function lg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _c(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,m,_,d,p){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:g,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:p},i[t]=v):(v.id=f.id,v.object=f,v.geometry=g,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=d,v.group=p),t++,v}function l(f,g,m,_,d,p,v){v.reversedDepth===!0&&(d=-d);const T=o(f,g,m,_,d,p);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(f,g,m,_,d,p){const v=o(f,g,m,_,d,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,g){e.length>1&&e.sort(f||cg),n.length>1&&n.sort(g||xc),s.length>1&&s.sort(g||xc)}function u(){for(let f=t,g=i.length;f<g;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new _c,i.set(n,[a])):s>=r.length?(a=new _c,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Dt};break;case"SpotLight":e={position:new O,direction:new O,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fg=0;function pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mg(i){const t=new ug,e=dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ht,a=new Ht;function o(c){let h=0,u=0,f=0,g=0,m=0,_=0,d=0,p=0,v=0,T=0,w=0,A=0,b=0,x=0,S=0,I=0;c.sort(pg);for(let N=0,L=c.length;N<L;N++){const D=c[N],R=D.color,E=D.intensity,V=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===jn?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=R.r*E,u+=R.g*E,f+=R.b*E;else if(D.isSunLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=k;const it=G.getViewportCount();for(let _t=0;_t<it;_t++)n.sunShadowMatrix[_+_t]=G.getMatrix(_t),n.sunShadowCascade[_+_t]=G._cascadeData[_t];_+=it,m++}n.sun[g]=H,g++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=D.shadow.matrix,A++}n.directional[d]=H,d++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(R).multiplyScalar(E),H.distance=V,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;const G=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,G.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=G.matrix,D.castShadow){const Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=k,x++}v++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(R).multiplyScalar(E),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=H,T++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=D.shadow.matrix,b++}n.point[p]=H,p++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(E),H.groundColor.copy(D.groundColor).multiplyScalar(E),n.hemi[w]=H,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.sunLength!==g||P.directionalLength!==d||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==T||P.hemiLength!==w||P.numSunShadows!==m||P.numDirectionalShadows!==A||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=d,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,P.sunLength=g,P.directionalLength=d,P.pointLength=p,P.spotLength=v,P.rectAreaLength=T,P.hemiLength=w,P.numSunShadows=m,P.numDirectionalShadows=A,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=S,n.version=fg++)}function l(c,h){let u=0,f=0,g=0,m=0,_=0,d=0;const p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const w=c[v];if(w.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),u++}else if(w.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(w.isSpotLight){const A=n.spot[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(w.isRectAreaLight){const A=n.rectArea[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const A=n.point[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),g++}else if(w.isHemisphereLight){const A=n.hemi[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function vc(i){const t=new mg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new vc(i),t.set(s,[o])):r>=a.length?(o=new vc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`,vg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Mg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Mc=new Ht,fs=new O,Ta=new O;function Sg(i,t,e){let n=new As;const s=new At,r=new At,a=new pe,o=new Ad,l=new Rd,c={},h=e.maxTextureSize,u={[Ai]:Ge,[Ge]:Ai,[cn]:cn},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:xg,fragmentShader:_g}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Me(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let p=this.type;this.render=function(b,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===gu&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);const I=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=p!==this.type;D&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(E=>E.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,E=b.length;R<E;R++){const V=b[R],k=V.shadow;if(k===void 0){Nt("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const H=k.getFrameExtents();s.multiply(H),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,k.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gs){if(V.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qe(s.x,s.y,{format:jn,type:fn,minFilter:Ee,magFilter:Ee,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new ts(s.x,s.y,hn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_e,k.map.depthTexture.magFilter=_e}else V.isPointLight?(k.map=new il(s.x),k.map.depthTexture=new xh(s.x,kn)):(k.map=new Qe(s.x,s.y),k.map.depthTexture=new ts(s.x,s.y,kn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===Ss?(k.map.depthTexture.compareFunction=G?lh:oh,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_e,k.map.depthTexture.magFilter=_e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);const it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let _t=0;_t<Y;_t++){const Ot=k.getCamera(_t);if(V.isPointLight){const Z=k.camera,rt=k.matrix,vt=V.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),fs.setFromMatrixPosition(V.matrixWorld),Z.position.copy(fs),Ta.copy(Z.position),Ta.add(vg[_t]),Z.up.copy(Mg[_t]),Z.lookAt(Ta),Z.updateMatrixWorld(),rt.makeTranslation(-fs.x,-fs.y,-fs.z),Mc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Mc,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());const Z=k.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}n=k.getFrustum(_t),w(x,S,Ot,V,it,this.type)}k.isPointLightShadow!==!0&&this.type===gs&&v(k,S),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(I,P,N)};function v(b,x){const S=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qe(s.x,s.y,{format:jn,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,g,_,null)}function T(b,x,S,I){let P=null;const N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)P=N;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=P.uuid,D=x.uuid;let R=c[L];R===void 0&&(R={},c[L]=R);let E=R[D];E===void 0&&(E=P.clone(),R[D]=E,x.addEventListener("dispose",A)),P=E}if(P.visible=x.visible,P.wireframe=x.wireframe,I===gs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=i.properties.get(P);L.light=S}return P}function w(b,x,S,I,P,N){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===gs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const R=t.update(b),E=b.material;if(Array.isArray(E)){const V=R.groups;for(let k=0,H=V.length;k<H;k++){const G=V[k],Y=E[G.materialIndex];if(Y&&Y.visible){const it=T(b,Y,I,N);b.onBeforeShadow(i,b,x,S,R,it,G),i.renderBufferDirect(S,null,R,it,b,G),b.onAfterShadow(i,b,x,S,R,it,G)}}}else if(E.visible){const V=T(b,E,I,N);b.onBeforeShadow(i,b,x,S,R,V,null),i.renderBufferDirect(S,null,R,V,b,null),b.onAfterShadow(i,b,x,S,R,V,null)}}const D=b.children;for(let R=0,E=D.length;R<E;R++)w(D[R],x,S,I,P,N)}function A(b){b.target.removeEventListener("dispose",A);for(const S in c){const I=c[S],P=b.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function yg(i,t){function e(){let U=!1;const K=new pe;let et=null;const st=new pe(0,0,0,0);return{setMask:function(dt){et!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){U=dt},setClear:function(dt,pt,Pt,nt,Bt){Bt===!0&&(dt*=nt,pt*=nt,Pt*=nt),K.set(dt,pt,Pt,nt),st.equals(K)===!1&&(i.clearColor(dt,pt,Pt,nt),st.copy(K))},reset:function(){U=!1,et=null,st.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,et=null,st=null,dt=null;return{setReversed:function(pt){if(K!==pt){const Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),K=pt;const nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return K},setTest:function(pt){pt?ft(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(pt){et!==pt&&!U&&(i.depthMask(pt),et=pt)},setFunc:function(pt){if(K&&(pt=Yu[pt]),st!==pt){switch(pt){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){U=pt},setClear:function(pt){dt!==pt&&(dt=pt,K&&(pt=1-pt),i.clearDepth(pt))},reset:function(){U=!1,et=null,st=null,dt=null,K=!1}}}function s(){let U=!1,K=null,et=null,st=null,dt=null,pt=null,Pt=null,nt=null,Bt=null;return{setTest:function(wt){U||(wt?ft(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(wt){K!==wt&&!U&&(i.stencilMask(wt),K=wt)},setFunc:function(wt,mt,zt){(et!==wt||st!==mt||dt!==zt)&&(i.stencilFunc(wt,mt,zt),et=wt,st=mt,dt=zt)},setOp:function(wt,mt,zt){(pt!==wt||Pt!==mt||nt!==zt)&&(i.stencilOp(wt,mt,zt),pt=wt,Pt=mt,nt=zt)},setLocked:function(wt){U=wt},setClear:function(wt){Bt!==wt&&(i.clearStencil(wt),Bt=wt)},reset:function(){U=!1,K=null,et=null,st=null,dt=null,pt=null,Pt=null,nt=null,Bt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},g=new WeakMap,m=[],_=null,d=!1,p=null,v=null,T=null,w=null,A=null,b=null,x=null,S=new Dt(0,0,0),I=0,P=!1,N=null,L=null,D=null,R=null,E=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=H>=2);let Y=null,it={};const _t=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Z=new pe().fromArray(_t),rt=new pe().fromArray(Ot);function vt(U,K,et,st){const dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<et;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(K+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}const Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(bs),ce(!1),pn(vl),ft(i.CULL_FACE),me(Ki);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function It(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function fe(U,K){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[U]===K?!1:(i.bindFramebuffer(U,K),f[U]=K,!0)}function Rt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Kt(U,K){let et=m,st=!1;if(U){et=g.get(K),et===void 0&&(et=[],g.set(K,et));const dt=U.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Pt=dt.length;pt<Pt;pt++)et[pt]=i.COLOR_ATTACHMENT0+pt;et.length=dt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function ae(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const Wt={[$i]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};Wt[vu]=i.MIN,Wt[Wc]=i.MAX;const Le={[Mu]:i.ZERO,[Ia]:i.ONE,[Su]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,K,et,st,dt,pt,Pt,nt,Bt,wt){if(U===Ki){d===!0&&(It(i.BLEND),d=!1);return}if(d===!1&&(ft(i.BLEND),d=!0),U!==Vc){if(U!==p||wt!==P){if((v!==$i||A!==$i)&&(i.blendEquation(i.FUNC_ADD),v=$i,A=$i),wt)switch(U){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}T=null,w=null,b=null,x=null,S.set(0,0,0),I=0,p=U,P=wt}return}dt=dt||K,pt=pt||et,Pt=Pt||st,(K!==v||dt!==A)&&(i.blendEquationSeparate(Wt[K],Wt[dt]),v=K,A=dt),(et!==T||st!==w||pt!==b||Pt!==x)&&(i.blendFuncSeparate(Le[et],Le[st],Le[pt],Le[Pt]),T=et,w=st,b=pt,x=Pt),(nt.equals(S)===!1||Bt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,Bt),S.copy(nt),I=Bt),p=U,P=!1}function en(U,K){U.side===cn?It(i.CULL_FACE):ft(i.CULL_FACE);let et=U.side===Ge;K&&(et=!et),ce(et),U.blending===ys&&U.transparent===!1?me(Ki):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function pn(U){U!==pu?(ft(i.CULL_FACE),U!==L&&(U===vl?i.cullFace(i.BACK):U===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),L=U}function De(U){U!==D&&(k&&i.lineWidth(U),D=U)}function Ke(U,K,et){U?(ft(i.POLYGON_OFFSET_FILL),(R!==K||E!==et)&&(R=K,E=et,a.getReversed()&&(K=-K,et=-et),i.polygonOffset(K,et))):It(i.POLYGON_OFFSET_FILL)}function nn(U){U?ft(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function sn(U){U===void 0&&(U=i.TEXTURE0+V-1),Y!==U&&(i.activeTexture(U),Y=U)}function B(U,K,et){et===void 0&&(Y===null?et=i.TEXTURE0+V-1:et=Y);let st=it[et];st===void 0&&(st={type:void 0,texture:void 0},it[et]=st),(st.type!==U||st.texture!==K)&&(Y!==et&&(i.activeTexture(et),Y=et),i.bindTexture(U,K||Et[U]),st.type=U,st.texture=K)}function rn(){const U=it[Y];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function lt(){try{i.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function be(){try{i.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function tt(){try{i.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function j(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function at(U,K){u[U]!==K&&(i.pixelStorei(U,K),u[U]=K)}function ct(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Q(U,K){let et=c.get(K);et===void 0&&(et=new WeakMap,c.set(K,et));let st=et.get(U);st===void 0&&(st=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,st,st),et.set(U,st))}function ot(U,K,et){const dt=c.get(K).get(U);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,it={},f={},l={},g=new WeakMap,m=[],_=null,d=!1,p=null,v=null,T=null,w=null,A=null,b=null,x=null,S=new Dt(0,0,0),I=0,P=!1,N=null,L=null,D=null,R=null,E=null,Z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:It,bindFramebuffer:fe,getBoundFramebuffer:Rt,drawBuffers:Kt,useProgram:ae,setBlending:me,setMaterial:en,setFlipSided:ce,setCullFace:pn,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:nn,activeTexture:sn,bindTexture:B,unbindTexture:rn,compressedTexImage2D:he,compressedTexImage3D:ue,texImage2D:W,texImage3D:tt,pixelStorei:at,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ot,texStorage2D:C,texStorage3D:M,texSubImage2D:lt,texSubImage3D:be,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:ct,viewport:J,reset:Mt}}function bg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set;let f;const g=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return d?new OffscreenCanvas(C,M):Dr("canvas")}function v(C,M,W){let tt=1;const j=Ut(C);if((j.width>W||j.height>W)&&(tt=W/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const at=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);f===void 0&&(f=p(at,ct));const J=M?p(at,ct):f;return J.width=at,J.height=ct,J.getContext("2d").drawImage(C,0,0,at,ct),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),J}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function T(C){return C.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,W,tt,j,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.R16_EXT),W===i.SHORT&&ct&&(J=ct.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),M===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.RG16_EXT),W===i.SHORT&&ct&&(J=ct.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&ct&&(J=ct.RGB16_EXT),W===i.SHORT&&ct&&(J=ct.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){const Q=at?Lr:qt.getTransfer(j);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.RGBA16_EXT),W===i.SHORT&&ct&&(J=ct.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,M){let W;return C?M===null||M===kn||M===Qi?W=i.DEPTH24_STENCIL8:M===hn?W=i.DEPTH32F_STENCIL8:M===ws&&(W=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===kn||M===Qi?W=i.DEPTH_COMPONENT24:M===hn?W=i.DEPTH_COMPONENT32F:M===ws&&(W=i.DEPTH_COMPONENT16),W}function S(C,M){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==_e&&C.minFilter!==Ee?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){const M=new WeakRef(C);n.get(C).__ref=M,m.add(M),_.register(C,M,M)}function P(C){const M=n.get(C).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function N(C){D(C.target)}function L(C){R(C.target)}function D(C){C.removeEventListener("dispose",N),P(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",L),P(C),H(C)}function E(){for(const C of m){const M=C.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):D(M))}m.clear(),u.clear()}function V(C){const M=n.get(C);if(M.__webglInit===void 0)return;const W=C.source,tt=g.get(W);if(tt){const j=tt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(C),Object.keys(tt).length===0&&g.delete(W)}n.remove(C)}function k(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const W=C.source,tt=g.get(W);delete tt[M.__cacheKey],a.memory.textures--}function H(C){const M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();const W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let at=0;at<M.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(M.__webglFramebuffer[j][at]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const tt=C.textures;for(let j=0,at=tt.length;j<at;j++){const ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(C)}let G=0;function Y(){G=0}function it(){return G}function _t(C){G=C}function Ot(){const C=G;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Z(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function rt(C,M){const W=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const tt=C.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(W,C,M);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function vt(C,M){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){me(W,C,M);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Et(C,M){const W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){me(W,C,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function ft(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){en(W,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}const It={[Ar]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},fe={[_e]:i.NEAREST,[Qr]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Ee]:i.LINEAR,[Uu]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Bu]:i.NEVER,[ch]:i.ALWAYS,[ku]:i.LESS,[oh]:i.LEQUAL,[zu]:i.EQUAL,[lh]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function Kt(C,M){let W=M.magFilter,tt=M.minFilter;if(M.type===hn&&M.format!==Qn&&M.format!==$n&&t.has("OES_texture_float_linear")===!1&&((W!==_e||tt!==_e&&tt!==Qr)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=_e,tt=tt!==_e&&tt!==Ee&&M.mipmaps.length>0?Qr:_e),i.texParameteri(C,i.TEXTURE_WRAP_S,It[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,It[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,It[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[tt]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_e||M.minFilter!==yl&&M.minFilter!==fi||M.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ae(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",N),I(M));const tt=M.source;let j=g.get(tt);j===void 0&&(j={},g.set(tt,j));const at=Z(M);if(at!==C.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[at].usedTimes++;const ct=j[C.__cacheKey];ct!==void 0&&(j[C.__cacheKey].usedTimes--,ct.usedTimes===0&&k(M)),C.__cacheKey=at,C.__webglTexture=j[at].texture}return W}function Wt(C,M,W){return Math.floor(Math.floor(C/W)/M)}function Le(C,M,W,tt){const at=C.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,tt,M.data);else{at.sort((Mt,U)=>Mt.start-U.start);let ct=0;for(let Mt=1;Mt<at.length;Mt++){const U=at[ct],K=at[Mt],et=U.start+U.count,st=Wt(K.start,M.width,4),dt=Wt(U.start,M.width,4);K.start<=et+1&&st===dt&&Wt(K.start+K.count-1,M.width,4)===st?U.count=Math.max(U.count,K.start+K.count-U.start):(++ct,at[ct]=K)}at.length=ct+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,U=at.length;Mt<U;Mt++){const K=at[Mt],et=Math.floor(K.start/4),st=Math.ceil(K.count/4),dt=et%M.width,pt=Math.floor(et/M.width),Pt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,dt,pt,Pt,nt,W,tt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function me(C,M,W){let tt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=i.TEXTURE_3D);const j=ae(C,M),at=M.source;e.bindTexture(tt,C.__webglTexture,i.TEXTURE0+W);const ct=n.get(at);if(at.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const nt=qt.getPrimaries(qt.workingColorSpace),Bt=M.colorSpace===ai?null:qt.getPrimaries(M.colorSpace),wt=M.colorSpace===ai||nt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=Ct(M,Q);const ot=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type);let U=b(M.internalFormat,ot,Mt,M.normalized,M.colorSpace,M.isVideoTexture);Kt(tt,M);let K;const et=M.mipmaps,st=M.isVideoTexture!==!0,dt=ct.__version===void 0||j===!0,pt=at.dataReady,Pt=S(M,Q);if(M.isDepthTexture)U=x(M.format===$n,M.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ot,Mt,null));else if(M.isDataTexture)if(et.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,et[0].width,et[0].height);for(let nt=0,Bt=et.length;nt<Bt;nt++)K=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,Mt,K.data):e.texImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,ot,Mt,K.data);M.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height),pt&&Le(M,Q,ot,Mt)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ot,Mt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,et[0].width,et[0].height,Q.depth);for(let nt=0,Bt=et.length;nt<Bt;nt++)if(K=et[nt],M.format!==un)if(ot!==null)if(st){if(pt)if(M.layerUpdates.size>0){const wt=jl(K.width,K.height,M.format,M.type);for(const mt of M.layerUpdates){const zt=K.data.subarray(mt*wt/K.data.BYTES_PER_ELEMENT,(mt+1)*wt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,mt,K.width,K.height,1,ot,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,K.width,K.height,Q.depth,ot,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,U,K.width,K.height,Q.depth,0,K.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,K.width,K.height,Q.depth,ot,Mt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,U,K.width,K.height,Q.depth,0,ot,Mt,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,et[0].width,et[0].height);for(let nt=0,Bt=et.length;nt<Bt;nt++)K=et[nt],M.format!==un?ot!==null?st?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,K.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,Mt,K.data):e.texImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,ot,Mt,K.data)}else if(M.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,Q.width,Q.height,Q.depth),pt)if(M.layerUpdates.size>0){const nt=jl(Q.width,Q.height,M.format,M.type);for(const Bt of M.layerUpdates){const wt=Q.data.subarray(Bt*nt/Q.data.BYTES_PER_ELEMENT,(Bt+1)*nt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,Q.width,Q.height,1,ot,Mt,wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(M.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,Pt,U,Q.width,Q.height,Q.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(M.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height);else{let nt=Q.width,Bt=Q.height;for(let wt=0;wt<Pt;wt++)e.texImage2D(i.TEXTURE_2D,wt,U,nt,Bt,0,ot,Mt,null),nt>>=1,Bt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==nt){nt.appendChild(Q),u.add(M),nt.onpaint=zt=>{const Se=zt.changedElements;for(const mn of u)Se.includes(mn.image)&&(mn.needsUpdate=!0)},nt.requestPaint();return}let Bt;try{Bt=nt.getElementImageDefaultSize(Q)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;nt.requestPaint();return}const wt=Math.ceil(Bt.width),mt=Math.ceil(Bt.height);if(wt===0||mt===0)return;(dt||C.__width!==wt||C.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=wt,C.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:wt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&dt){const nt=Ut(et[0]);e.texStorage2D(i.TEXTURE_2D,Pt,U,nt.width,nt.height)}for(let nt=0,Bt=et.length;nt<Bt;nt++)K=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ot,Mt,K):e.texImage2D(i.TEXTURE_2D,nt,U,ot,Mt,K);M.generateMipmaps=!1}else if(st){if(dt){const nt=Ut(Q);e.texStorage2D(i.TEXTURE_2D,Pt,U,nt.width,nt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,ot,Mt,Q);T(M)&&M.mipmapsAutoUpdate===!0&&w(tt),ct.__version=at.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function en(C,M,W){if(M.image.length!==6)return;const tt=ae(C,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const at=n.get(j);if(j.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);const ct=qt.getPrimaries(qt.workingColorSpace),J=M.colorSpace===ai?null:qt.getPrimaries(M.colorSpace),Q=M.colorSpace===ai||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ot=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,U=[];for(let mt=0;mt<6;mt++)!ot&&!Mt?U[mt]=v(M.image[mt],!0,s.maxCubemapSize):U[mt]=Mt?M.image[mt].image:M.image[mt],U[mt]=Ct(M,U[mt]);const K=U[0],et=r.convert(M.format,M.colorSpace),st=r.convert(M.type);let dt=b(M.internalFormat,et,st,M.normalized,M.colorSpace);const pt=M.isVideoTexture!==!0,Pt=at.__version===void 0||tt===!0,nt=j.dataReady;let Bt=S(M,K);Kt(i.TEXTURE_CUBE_MAP,M);let wt;if(M.isDepthTexture){if(dt=x(M.format===$n,M.type),Pt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,K.width,K.height,0,et,st,null)}else if(ot){pt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,K.width,K.height);for(let mt=0;mt<6;mt++){wt=U[mt].mipmaps;for(let zt=0;zt<wt.length;zt++){const Se=wt[zt];M.format!==un?et!==null?pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Se.width,Se.height,et,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,dt,Se.width,Se.height,0,Se.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Se.width,Se.height,et,st,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,dt,Se.width,Se.height,0,et,st,Se.data)}}}else{if(wt=M.mipmaps,pt&&Pt){wt.length>0&&Bt++;const mt=Ut(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Mt){pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,U[mt].width,U[mt].height,et,st,U[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,U[mt].width,U[mt].height,0,et,st,U[mt].data);for(let zt=0;zt<wt.length;zt++){const mn=wt[zt].image[mt].image;pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,mn.width,mn.height,et,st,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,dt,mn.width,mn.height,0,et,st,mn.data)}}else{pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,st,U[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,et,st,U[mt]);for(let zt=0;zt<wt.length;zt++){const Se=wt[zt];pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,et,st,Se.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,dt,et,st,Se.image[mt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),at.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ce(C,M,W,tt,j,at){const ct=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=b(W.internalFormat,ct,J,W.normalized,W.colorSpace),ot=n.get(M),Mt=n.get(W);if(Mt.__renderTarget=M,!ot.__hasExternalTextures){const U=Math.max(1,M.width>>at),K=Math.max(1,M.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,Q,U,K,M.depth,0,ct,J,null):e.texImage2D(j,at,Q,U,K,0,ct,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,0,ue(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const tt=M.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,at=x(M.stencilBuffer,j),ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(M),at,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(M),at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,C)}else{const tt=M.textures;for(let j=0;j<tt.length;j++){const at=tt[j],ct=r.convert(at.format,at.colorSpace),J=r.convert(at.type),Q=b(at.internalFormat,ct,J,at.normalized,at.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(M),Q,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(C,M,W){const tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);j.__renderTarget=M;const at=tt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),tt?ft(M.depthTexture,0):rt(M.depthTexture,0);const ct=j.__webglTexture,J=ue(M),Q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ot=M.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qn)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else if(M.depthTexture.format===$n)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(C){const M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=tt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let tt=0;tt<6;tt++)De(M.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],C,0):De(M.__webglFramebuffer,C,0);else if(W){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=i.createRenderbuffer(),pn(M.__webglDepthbuffer[tt],C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pn(M.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(C,M,W){const tt=n.get(C);M!==void 0&&ce(tt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ke(C)}function sn(C){const M=C.texture,W=n.get(C),tt=n.get(M);C.addEventListener("dispose",L),I(C);const j=C.textures,at=C.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=M.version,a.memory.textures++),at){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ct)for(let J=0,Q=j.length;J<Q;J++){const ot=n.get(j[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){const Q=j[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const ot=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),U=b(Q.internalFormat,ot,Mt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ce(W.__webglFramebuffer[J][Q],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ce(W.__webglFramebuffer[J],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let J=0,Q=j.length;J<Q;J++){const ot=j[J],Mt=n.get(ot);let U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Mt.__webglTexture),Kt(U,ot),ce(W.__webglFramebuffer,C,ot,i.COLOR_ATTACHMENT0+J,U,0),T(ot)&&w(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),Kt(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ce(W.__webglFramebuffer[Q],C,M,i.COLOR_ATTACHMENT0,J,Q);else ce(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,J,0);T(M)?w(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ke(C)}function B(C){const M=C.textures;for(let W=0,tt=M.length;W<tt;W++){const j=M[W];if(T(j)&&j.mipmapsAutoUpdate===!0){const at=A(C),ct=n.get(j).__webglTexture;e.bindTexture(at,ct),w(at),e.unbindTexture()}}}const rn=[];function he(C){if(C.samples>0){if(lt(C)===!1){const M=C.textures,W=C.width,tt=C.height;let j=i.COLOR_BUFFER_BIT;const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(C),J=M.length>1;if(J)for(let ot=0;ot<M.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<M.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const Mt=n.get(M[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,j,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<M.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const Mt=n.get(M[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ue(C){return Math.min(s.maxSamples,C.samples)}function lt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ct(C,M){const W=C.colorSpace,tt=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Es&&W!==ai&&(qt.getTransfer(W)===ee?(tt!==un||j!==$e)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),M}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=_t,this.setTexture2D=rt,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=ft,this.rebindTextures=nn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=lt,this.dispose=E}function wg(i,t){function e(n,s=ai){let r;const a=qt.getTransfer(s);if(n===$e)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===ah)return i.RGB;if(n===un)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Hr)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===jn)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===gr||n===xr||n===_r||n===vr)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Va||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===$a||n===Ya||n===Ka||n===Za||n===Rr||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===$a)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===xo||n===Cr||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends Pi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,g=null,m=null;const _=typeof XRWebGLBinding<"u",d=new Ag,p={},v=e.getContextAttributes();let T=null,w=null;const A=[],b=[],x=new At;let S=null,I=null;const P=new yn;P.viewport=new pe;const N=new yn;N.viewport=new pe;const L=[P,N],D=new Ud;let R=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=A[Z];return rt===void 0&&(rt=new ca,A[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=A[Z];return rt===void 0&&(rt=new ca,A[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=A[Z];return rt===void 0&&(rt=new ca,A[Z]=rt),rt.getHandSpace()};function V(Z){const rt=b.indexOf(Z.inputSource);if(rt===-1)return;const vt=A[rt];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<A.length;Z++){const rt=b[Z];rt!==null&&(b[Z]=null,A[Z].disconnect(rt))}R=null,E=null,d.reset();for(const Z in p)delete p[Z];if(t.setRenderTarget(T),g=null,f=null,u=null,s=null,w=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){const Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?$n:Qn,Et=v.stencil?Qi:kn);const It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Qe(f.textureWidth,f.textureHeight,{format:un,type:$e,depthTexture:new ts(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Qe(g.framebufferWidth,g.framebufferHeight,{format:un,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H(Z){for(let rt=0;rt<Z.removed.length;rt++){const vt=Z.removed[rt],Et=b.indexOf(vt);Et>=0&&(b[Et]=null,A[Et].disconnect(vt))}for(let rt=0;rt<Z.added.length;rt++){const vt=Z.added[rt];let Et=b.indexOf(vt);if(Et===-1){for(let It=0;It<A.length;It++)if(It>=b.length){b.push(vt),Et=It;break}else if(b[It]===null){b[It]=vt,Et=It;break}if(Et===-1)break}const ft=A[Et];ft&&ft.connect(vt)}}function G(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,vt=Z.far;d.texture!==null&&(d.depthNear>0&&(rt=d.depthNear),d.depthFar>0&&(vt=d.depthFar)),D.near=N.near=P.near=rt,D.far=N.far=P.far=vt,(R!==D.near||E!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,E=D.far),D.layers.mask=Z.layers.mask|6,P.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const Et=Z.parent,ft=D.cameras;G(D,Et);for(let It=0;It<ft.length;It++)G(ft[It],Et);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,D,Et)};function Y(Z,rt,vt){vt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let it=null;function _t(Z,rt){if(h=rt.getViewerPose(c||a),m=rt,h!==null){const vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let Et=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,Et=!0);for(let Rt=0;Rt<vt.length;Rt++){const Kt=vt[Rt];let ae=null;if(g!==null)ae=g.getViewport(Kt);else{const Le=u.getViewSubImage(f,Kt);ae=Le.viewport,Rt===0&&(t.setRenderTargetTextures(w,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(w))}let Wt=L[Rt];Wt===void 0&&(Wt=new yn,Wt.layers.enable(Rt),Wt.viewport=new pe,L[Rt]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Rt===0&&(D.matrix.copy(Wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Et===!0&&D.cameras.push(Wt)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Rt=u.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){const Kt=vt[Rt].camera;if(Kt){let ae=p[Kt];ae||(ae=new _h,p[Kt]=ae);const Wt=u.getCameraImage(Kt);ae.sourceTexture=Wt}}}}for(let vt=0;vt<A.length;vt++){const Et=b[vt],ft=A[vt];Et!==null&&ft!==void 0&&ft.update(Et,rt,c||a)}it&&it(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const Ot=new yh;Ot.setAnimationLoop(_t),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const Cg=new Ht,Ih=new Ft;Ih.set(-1,0,0,0,1,0,0,0,1);function Pg(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,vh(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,v,T,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&g(d,p,w)):p.isMeshMatcapMaterial?(r(d,p),m(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,v,T):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Ge&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Ge&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const v=t.get(p),T=v.envMap,w=v.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ih),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,v,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=T*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,v){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){const v=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,t,e,n){let s={},r={};function a(v,T){const w=T.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,T){let w=s[v.id];w===void 0&&(m(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",d));const A=T.program;n.updateUBOMapping(v,A);const b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){const T=i.createBuffer(),w=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){const T=s[v.id],w=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=w.length;b<x;b++){const S=w[b];if(Array.isArray(S))for(let I=0,P=S.length;I<P;I++)h(S[I],b,I,A);else h(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,w,A){if(f(v,T,w,A)===!0){const b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){const P=x[I],N=_(P,!0);u(P,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function f(v,T,w,A){const b=v.value,x=T+"_"+w;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);const S=A[x];let I=!1;for(let P=0;P<b.length;P++)g(b[P],S,P)===!0&&(I=!0);return I}return g(b,A,x)}function g(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{const A=T[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){const T=v.uniforms;let w=0;const A=16;for(let x=0,S=T.length;x<S;x++){const I=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,N=I.length;P<N;P++){const L=I[P],D=Array.isArray(L.value)?L.value:[L.value],R=Array.isArray(T[x])||Array.isArray(L.value);let E=w;for(let k=0,H=D.length;k<H;k++){const G=D[k],Y=_(G,R),it=w%A,_t=it%Y.boundary,Ot=it+_t;w+=_t,Ot!==0&&A-Ot<Y.storage&&(w+=A-Ot),k===0&&(E=w),w+=Y.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-E)/Float32Array.BYTES_PER_ELEMENT),L.__offset=E}}const b=w%A;return b>0&&(w+=A-b),v.__size=w,v.__cache={},this}function _(v,T){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(v){const T=v.target;T.removeEventListener("dispose",d),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}const Dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function Ig(){return Pn===null&&(Pn=new ji(Dg,16,16,jn,fn),Pn.name="DFG_LUT",Pn.minFilter=Ee,Pn.magFilter=Ee,Pn.wrapS=Yn,Pn.wrapT=Yn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class Ug{constructor(t={}){const{canvas:e=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:g=$e}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=g,d=new Set([qo,Xo,Wo]),p=new Set([$e,kn,ws,Qi,Go,Vo]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const x=[],S=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let N=!1,L=null,D=null,R=null,E=null;this._outputColorSpace=on;let V=0,k=0,H=null,G=-1,Y=null;const it=new pe,_t=new pe;let Ot=null;const Z=new Dt(0);let rt=0,vt=e.width,Et=e.height,ft=1,It=null,fe=null;const Rt=new pe(0,0,vt,Et),Kt=new pe(0,0,vt,Et);let ae=!1;const Wt=new As,Le=new Jo;let me=!1,en=!1;const ce=new Ht,pn=new O,De=new pe,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nn=!1;function sn(){return H===null?ft:1}let B=n;function rn(y,F){return e.getContext(y,F)}let he,ue,lt,be,Ct,Ut,C,M,W,tt,j,at,ct,J,Q,ot,Mt,U,K,et,st,dt,pt;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){const F="webgl2";if(B=rn(F,y),B===null)throw rn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Zt("WebGLRenderer: "+y.message),y}function Pt(){he=new Om(B),he.init(),st=new wg(B,he),ue=new Tm(B,he,t,st),lt=new yg(B,he),ue.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),R=B.createFramebuffer(),E=B.createFramebuffer(),be=new zm(B),Ct=new lg,Ut=new bg(B,he,lt,Ct,ue,st,be),C=new Fm(P),M=new Od(B),dt=new wm(B,M),W=new Bm(B,M,be,dt),tt=new Gm(B,W,M,dt,be),U=new Hm(B,ue,Ut),Q=new Am(Ct),j=new og(P,C,he,ue,dt,Q),at=new Pg(P,Ct),ct=new hg,J=new gg(he),Mt=new bm(P,C,lt,tt,m,l),ot=new Sg(P,tt,ue),pt=new Lg(B,be,ue,lt),K=new Em(B,he,be),et=new km(B,he,be),be.programs=j.programs,P.capabilities=ue,P.extensions=he,P.properties=Ct,P.renderLists=ct,P.shadowMap=ot,P.state=lt,P.info=be}_!==$e&&(I=new Wm(_,e.width,e.height,o,s,r));const nt=new Rg(P,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const y=he.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=he.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(y){y===void 0||y===ft||(ft=y,this.setSize(vt,Et,!1))},this.getSize=function(y){return y.set(vt,Et)},this.setSize=function(y,F,$=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=y,Et=F,e.width=Math.floor(y*ft),e.height=Math.floor(F*ft),$===!0&&(e.style.width=y+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(vt*ft,Et*ft).floor()},this.setDrawingBufferSize=function(y,F,$){vt=y,Et=F,ft=$,e.width=Math.floor(y*$),e.height=Math.floor(F*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===$e){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(it)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,F,$,X){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,F,$,X),lt.viewport(it.copy(Rt).multiplyScalar(sn()).round())},this.getScissor=function(y){return y.copy(Kt)},this.setScissor=function(y,F,$,X){y.isVector4?Kt.set(y.x,y.y,y.z,y.w):Kt.set(y,F,$,X),lt.scissor(_t.copy(Kt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(y){lt.setScissorTest(ae=y)},this.setOpaqueSort=function(y){It=y},this.setTransparentSort=function(y){fe=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,$=!0){let X=0;if(y){let q=!1;if(H!==null){const ht=H.texture.format;q=d.has(ht)}if(q){const ht=H.texture.type,St=p.has(ht),ut=Mt.getClearColor(),xt=Mt.getClearAlpha(),Tt=ut.r,Lt=ut.g,Xt=ut.b;St?(v[0]=Tt,v[1]=Lt,v[2]=Xt,v[3]=xt,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=Tt,T[1]=Lt,T[2]=Xt,T[3]=xt,B.clearBufferiv(B.COLOR,0,T))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),I!==null&&I.dispose(),Mt.dispose(),ct.dispose(),J.dispose(),Ut.dispose(),Ct.dispose(),C.dispose(),tt.dispose(),W.dispose(),dt.dispose(),pt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",cl),nt.removeEventListener("sessionend",hl),gi.stop()};function Bt(y){y.preventDefault(),El("WebGLRenderer: Context Lost."),N=!0}function wt(){El("WebGLRenderer: Context Restored."),N=!1;const y=be.autoReset,F=ot.enabled,$=ot.autoUpdate,X=ot.needsUpdate,q=ot.type;Pt(),be.autoReset=y,ot.enabled=F,ot.autoUpdate=$,ot.needsUpdate=X,ot.type=q}function mt(y){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const F=y.target;F.removeEventListener("dispose",zt),Se(F)}function Se(y){mn(y),Ct.remove(y)}function mn(y){const F=Ct.get(y).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,$,X,q,ht){F===null&&(F=Ke);const St=q.isMesh&&q.matrixWorld.determinantAffine()<0,ut=uu(y,F,$,X,q);lt.setMaterial(X,St);let xt=$.index,Tt=1;if(X.wireframe===!0){if(xt=W.getWireframeAttribute($),xt===void 0)return;Tt=2}const Lt=$.drawRange,Xt=$.attributes.position;let bt=Lt.start*Tt,Gt=(Lt.start+Lt.count)*Tt;ht!==null&&(bt=Math.max(bt,ht.start*Tt),Gt=Math.min(Gt,(ht.start+ht.count)*Tt)),xt!==null?(bt=Math.max(bt,0),Gt=Math.min(Gt,xt.count)):Xt!=null&&(bt=Math.max(bt,0),Gt=Math.min(Gt,Xt.count));const ge=Gt-bt;if(ge<0||ge===1/0)return;dt.setup(q,X,ut,$,xt);let se,ie=K;if(xt!==null&&(se=M.get(xt),ie=et,ie.setIndex(se)),q.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*sn()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if(q.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),lt.setLineWidth(Ie*sn()),q.isLineSegments?ie.setMode(B.LINES):q.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else q.isPoints?ie.setMode(B.POINTS):q.isSprite&&ie.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ie=q._multiDrawStarts,yt=q._multiDrawCounts,ke=q._multiDrawCount,Jt=xt?M.get(xt).bytesPerElement:1,xi=Ct.get(X).currentProgram.getUniforms();for(let Ue=0;Ue<ke;Ue++)xi.setValue(B,"_gl_DrawID",Ue),ie.render(Ie[Ue]/Jt,yt[Ue])}else if(q.isInstancedMesh)ie.renderInstances(bt,ge,q.count);else if($.isInstancedBufferGeometry){const Ie=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yt=Math.min($.instanceCount,Ie);ie.renderInstances(bt,ge,yt)}else ie.render(bt,ge)};function ll(y,F,$,X){L!==null&&y.isNodeMaterial&&L.setObject(X,y),me===!0&&Q.setState(y,$,!1),y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,as(y,F,X),y.side=Ai,y.needsUpdate=!0,as(y,F,X),y.side=cn):as(y,F,X)}this.compile=function(y,F,$=null){$===null&&($=y),L!==null&&L.renderStart(y,F,$),b=J.get($),b.init(F),S.push(b),$.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),y!==$&&y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),en=this.localClippingEnabled,me=Q.init(this.clippingPlanes,en),me===!0&&Q.setGlobalState(this.clippingPlanes,F),L!==null&&ot.render(b.state.shadowsArray,$,F);const X=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ht=q.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const ut=ht[St];ll(ut,$,F,q),X.add(ut)}else ll(ht,$,F,q),X.add(ht)}),b=S.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(y,F,$=null){const X=this.compile(y,F,$);return new Promise(q=>{function ht(){if(X.forEach(function(St){const xt=Ct.get(St).currentProgram;(xt===void 0||xt.isReady())&&X.delete(St)}),X.size===0){q(y);return}setTimeout(ht,10)}he.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Zr=null;function cu(y){Zr&&Zr(y)}function cl(){gi.stop()}function hl(){gi.start()}const gi=new yh;gi.setAnimationLoop(cu),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(y){Zr=y,nt.setAnimationLoop(y),y===null?gi.stop():gi.start()},nt.addEventListener("sessionstart",cl),nt.addEventListener("sessionend",hl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(y,F);const $=nt.enabled===!0&&nt.isPresenting===!0,X=I!==null&&(H===null||$)&&I.begin(P,H);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,F,H),b=J.get(y,S.length),b.init(F),b.state.textureUnits=Ut.getTextureUnits(),S.push(b),ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Le.setFromArrayCamera(F):Wt.setFromProjectionMatrix(ce,wn,F.reversedDepth),en=this.localClippingEnabled,me=Q.init(this.clippingPlanes,en),A=ct.get(y,x.length),A.init(),x.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){const St=P.xr.getDepthSensingMesh();St!==null&&Jr(St,F,-1/0,P.sortObjects)}Jr(y,F,0,P.sortObjects),A.finish(),L!==null&&L.updateLights(b.state.lightsArray),P.sortObjects===!0&&A.sort(It,fe),nn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,nn&&Mt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),me===!0&&Q.beginShadows();const q=b.state.shadowsArray;if(ot.render(q,y,F),me===!0&&Q.endShadows(),(X&&I.hasRenderPass())===!1){const St=A.opaque,ut=A.transmissive;if(b.setupLights(),F.isArrayCamera){const xt=F.cameras;if(ut.length>0)for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){const Xt=xt[Tt];dl(St,ut,y,Xt)}nn&&Mt.render(y);for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){const Xt=xt[Tt];ul(A,y,Xt,Xt.viewport)}}else ut.length>0&&dl(St,ut,y,F),nn&&Mt.render(y),ul(A,y,F)}H!==null&&k===0&&(Ut.updateMultisampleRenderTarget(H),Ut.updateRenderTargetMipmap(H)),X&&I.end(P),y.isScene===!0&&y.onAfterRender(P,y,F),dt.resetDefaultState(),G=-1,Y=null,S.pop(),S.length>0?(b=S[S.length-1],Ut.setTextureUnits(b.state.textureUnits),me===!0&&Q.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function Jr(y,F,$,X){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const St=F.isArrayCamera?Le:Wt;if(!y.frustumCulled||y.intersectsFrustum(St)){X&&De.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);const ut=tt.update(y),xt=y.material;xt.visible&&A.push(y,ut,xt,$,De.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){const St=F.isArrayCamera?Le:Wt;if(!y.frustumCulled||y.intersectsFrustum(St)){const ut=tt.update(y),xt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),De.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),De.copy(ut.boundingSphere.center)),De.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(xt)){const Tt=ut.groups;for(let Lt=0,Xt=Tt.length;Lt<Xt;Lt++){const bt=Tt[Lt],Gt=xt[bt.materialIndex];Gt&&Gt.visible&&A.push(y,ut,Gt,$,De.z,bt,F)}}else xt.visible&&A.push(y,ut,xt,$,De.z,null,F)}}}const ht=y.children;for(let St=0,ut=ht.length;St<ut;St++)Jr(ht[St],F,$,X)}function ul(y,F,$,X){const{opaque:q,transmissive:ht,transparent:St}=y;b.setupLightsView($),me===!0&&Q.setGlobalState(P.clippingPlanes,$),X&&lt.viewport(it.copy(X)),q.length>0&&Ns(q,F,$),ht.length>0&&Ns(ht,F,$),St.length>0&&Ns(St,F,$),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function dl(y,F,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Qe(1,1,{generateMipmaps:!0,type:bt?fn:$e,minFilter:fi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const ht=b.state.transmissionRenderTarget[X.id],St=X.viewport||it;ht.setSize(St.z*P.transmissionResolutionScale,St.w*P.transmissionResolutionScale);const ut=P.getRenderTarget(),xt=P.getActiveCubeFace(),Tt=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(Z),rt=P.getClearAlpha(),rt<1&&P.setClearColor(16777215,.5),P.clear(),nn&&Mt.render($);const Lt=P.toneMapping;P.toneMapping=Fn;const Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),me===!0&&Q.setGlobalState(P.clippingPlanes,X),Ns(y,$,X),Ut.updateMultisampleRenderTarget(ht),Ut.updateRenderTargetMipmap(ht),he.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Gt=0,ge=F.length;Gt<ge;Gt++){const se=F[Gt],{object:ie,geometry:Ie,material:yt,group:ke}=se;if(yt.side===cn&&ie.layers.test(X.layers)){const Jt=yt.side;yt.side=Ge,yt.needsUpdate=!0,fl(ie,$,X,Ie,yt,ke),yt.side=Jt,yt.needsUpdate=!0,bt=!0}}bt===!0&&(Ut.updateMultisampleRenderTarget(ht),Ut.updateRenderTargetMipmap(ht))}P.setRenderTarget(ut,xt,Tt),P.setClearColor(Z,rt),Xt!==void 0&&(X.viewport=Xt),P.toneMapping=Lt}function Ns(y,F,$){const X=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ht=y.length;q<ht;q++){const St=y[q],{object:ut,geometry:xt,group:Tt}=St;let Lt=St.material;Lt.allowOverride===!0&&X!==null&&(Lt=X),ut.layers.test($.layers)&&fl(ut,F,$,xt,Lt,Tt)}}function fl(y,F,$,X,q,ht){L!==null&&q.isNodeMaterial&&L.setObject(y,q),y.onBeforeRender(P,F,$,X,q,ht),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(P,F,$,X,y,ht),q.transparent===!0&&q.side===cn&&q.forceSinglePass===!1?(q.side=Ge,q.needsUpdate=!0,P.renderBufferDirect($,F,X,q,y,ht),q.side=Ai,q.needsUpdate=!0,P.renderBufferDirect($,F,X,q,y,ht),q.side=cn):P.renderBufferDirect($,F,X,q,y,ht),y.onAfterRender(P,F,$,X,q,ht)}function pl(y){let F=0;for(const $ of y)$.texture!==null&&F++;return F}function as(y,F,$){F.isScene!==!0&&(F=Ke);const X=Ct.get(y),q=b.state.lights,ht=b.state.shadowsArray,St=q.state.version,ut=j.getParameters(y,q.state,ht,F,$,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(ut);let Tt=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;const Lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=C.get(y.envMap||X.environment,Lt),X.envMapRotation=X.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",zt),Tt=new Map,X.programs=Tt,X.programVariants=new Map);let Xt=Tt.get(xt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===St)return gl(y,ut),Xt}else ut.uniforms=j.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,$,ut),y.onBeforeCompile(ut,P),Xt=j.acquireProgram(ut,xt),Tt.set(xt,Xt),X.uniforms=ut.uniforms;const bt=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=Q.uniform),gl(y,ut),X.needsLights=fu(y),X.lightsStateVersion=St,X.needsLights&&(bt.ambientLightColor.value=q.state.ambient,bt.sunLights.value=q.state.sun,bt.sunLightShadows.value=q.state.sunShadow,bt.directionalLights.value=q.state.directional,bt.directionalLightShadows.value=q.state.directionalShadow,bt.spotLights.value=q.state.spot,bt.spotLightShadows.value=q.state.spotShadow,bt.rectAreaLights.value=q.state.rectArea,bt.ltc_1.value=q.state.rectAreaLTC1,bt.ltc_2.value=q.state.rectAreaLTC2,bt.pointLights.value=q.state.point,bt.pointLightShadows.value=q.state.pointShadow,bt.hemisphereLights.value=q.state.hemi,bt.sunShadowMatrix.value=q.state.sunShadowMatrix,bt.sunShadowCascade.value=q.state.sunShadowCascade,bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,bt.spotLightMatrix.value=q.state.spotLightMatrix,bt.spotLightMap.value=q.state.spotLightMap,bt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=pl(b.state.lightProbeGridArray),X.currentProgram=Xt,X.uniformsList=null,Xt}function hu(y,F,$,X,q){const ht=Ct.get(y),St=ht.currentProgram.id+","+X+","+q;let ut=ht.programVariants.get(St);return ut===void 0?(ut=as(y,F,$),ht.programVariants.set(St,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=X,ht.toneMapping=q),ut}function ml(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=Mr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function gl(y,F){const $=Ct.get(y);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function uu(y,F,$,X,q){F.isScene!==!0&&(F=Ke),Ut.resetTextureUnits();const ht=F.fog,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,ut=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:qt.workingColorSpace,xt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Tt=C.get(X.envMap||St,xt),Lt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),bt=!!$.morphAttributes.position,Gt=!!$.morphAttributes.normal,ge=!!$.morphAttributes.color;let se=Fn;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(se=P.toneMapping);const ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ie=ie!==void 0?ie.length:0,yt=Ct.get(X),ke=b.state.lights;if(me===!0&&(en===!0||y!==Y)){const oe=y===Y&&X.id===G;Q.setState(X,y,oe)}let Jt=!1,xi=!1;X.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==ke.state.version||q.isBatchedMesh&&yt.batching===!1||!q.isBatchedMesh&&yt.batching===!0||q.isBatchedMesh&&yt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&yt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&yt.instancing===!1||!q.isInstancedMesh&&yt.instancing===!0||q.isSkinnedMesh&&yt.skinning===!1||!q.isSkinnedMesh&&yt.skinning===!0||q.isInstancedMesh&&yt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&yt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&yt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&yt.instancingMorph===!1&&q.morphTexture!==null||yt.envMap!==Tt||X.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==Lt||yt.vertexTangents!==Xt||yt.morphTargets!==bt||yt.morphNormals!==Gt||yt.morphColors!==ge||yt.morphTargetsCount!==Ie||yt.numLightProbeGrids!==pl(b.state.lightProbeGridArray)?Jt=!0:(yt.outputColorSpace!==ut||yt.toneMapping!==se)&&(xi=!0):(Jt=!0,yt.__version=X.version);let Ue=yt.currentProgram;(Jt===!0||xi===!0)&&(Ue=xi===!0?hu(X,F,q,ut,se):as(X,F,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,Ue,yt));let Fs=!1,ti=!1,_i=!1;const Yt=Ue.getUniforms(),Ce=yt.uniforms;if(lt.useProgram(Ue.program)&&(Fs=!0,ti=!0,_i=!0),X.id!==G&&(G=X.id,ti=!0),Fs||Y!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Yt.setValue(B,"projectionMatrix",y.projectionMatrix),Yt.setValue(B,"viewMatrix",y.matrixWorldInverse);const we=Yt.map.cameraPosition;we!==void 0&&we.setValue(B,pn.setFromMatrixPosition(y.matrixWorld)),ue.logarithmicDepthBuffer&&Yt.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Yt.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),Y!==y&&(Y=y,ti=!0,_i=!0)}if(yt.needsLights&&(ke.state.sunShadowMap.length>0&&Yt.setValue(B,"sunShadowMap",ke.state.sunShadowMap,Ut),ke.state.directionalShadowMap.length>0&&Yt.setValue(B,"directionalShadowMap",ke.state.directionalShadowMap,Ut),ke.state.spotShadowMap.length>0&&Yt.setValue(B,"spotShadowMap",ke.state.spotShadowMap,Ut),ke.state.pointShadowMap.length>0&&Yt.setValue(B,"pointShadowMap",ke.state.pointShadowMap,Ut)),q.isSkinnedMesh){Yt.setOptional(B,q,"bindMatrix"),Yt.setOptional(B,q,"bindMatrixInverse");const oe=q.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),Yt.setValue(B,"boneTexture",oe.boneTexture,Ut))}q.isBatchedMesh&&(Yt.setOptional(B,q,"batchingTexture"),Yt.setValue(B,"batchingTexture",q._matricesTexture,Ut),Yt.setOptional(B,q,"batchingIdTexture"),Yt.setValue(B,"batchingIdTexture",q._indirectTexture,Ut),Yt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Yt.setValue(B,"batchingColorTexture",q._colorsTexture,Ut));const gn=$.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&U.update(q,$,Ue),(ti||yt.receiveShadow!==q.receiveShadow)&&(yt.receiveShadow=q.receiveShadow,Yt.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Ce.envMapIntensity.value=F.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=Ig()),ti){if(Yt.setValue(B,"toneMappingExposure",P.toneMappingExposure),yt.needsLights&&du(Ce,_i),ht&&X.fog===!0&&at.refreshFogUniforms(Ce,ht),at.refreshMaterialUniforms(Ce,X,ft,Et,b.state.transmissionRenderTarget[y.id]),yt.needsLights&&yt.numLightProbeGrids>0){const oe=w;let we=0;for(const An of b.state.lightProbeGridArray)An.texture!==null&&(oe.textures[we]=An.texture,oe.min[we]=An.boundingBox.min,oe.max[we]=An.boundingBox.max,oe.resolution[we]=An.resolution,oe.intensity[we]=An.intensity,we++);for(const An in oe)oe[An].length=we;Ce.probesSH.value=oe.textures,Ce.probesMin.value=oe.min,Ce.probesMax.value=oe.max,Ce.probesResolution.value=oe.resolution,Ce.probesIntensity.value=oe.intensity}Mr.upload(B,ml(yt),Ce,Ut)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Mr.upload(B,ml(yt),Ce,Ut),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Yt.setValue(B,"center",q.center),Yt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Yt.setValue(B,"normalMatrix",q.normalMatrix),Yt.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const oe=X.uniformsGroups;for(let we=0,An=oe.length;we<An;we++){const _l=oe[we];pt.update(_l,Ue),pt.bind(_l,Ue)}}return Ue}function du(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function fu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(y,F,$){const X=Ct.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ct.get(y.texture).__webglTexture=F,Ct.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const $=Ct.get(y);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,$=0){H=y,V=F,k=$;let X=null,q=!1,ht=!1;if(y){const ut=Ct.get(y);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),it.copy(y.viewport),_t.copy(y.scissor),Ot=y.scissorTest,lt.viewport(it),lt.scissor(_t),lt.setScissorTest(Ot),G=-1;return}else if(ut.__webglFramebuffer===void 0)Ut.setupRenderTarget(y);else if(ut.__hasExternalTextures)Ut.rebindTextures(y,Ct.get(y.texture).__webglTexture,Ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Lt=y.depthTexture;if(ut.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(y)}}const xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ht=!0);const Tt=Ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[F])?X=Tt[F][$]:X=Tt[F],q=!0):y.samples>0&&Ut.useMultisampledRTT(y)===!1?X=Ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?X=Tt[$]:X=Tt,it.copy(y.viewport),_t.copy(y.scissor),Ot=y.scissorTest}else it.copy(Rt).multiplyScalar(ft).round(),_t.copy(Kt).multiplyScalar(ft).round(),Ot=ae;if($!==0&&(X=D),lt.bindFramebuffer(B.FRAMEBUFFER,X)&&lt.drawBuffers(y,X),lt.viewport(it),lt.scissor(_t),lt.setScissorTest(Ot),q){const ut=Ct.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ut.__webglTexture,$)}else if(ht){const ut=F;for(let xt=0;xt<y.textures.length;xt++){const Tt=Ct.get(y.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,$,ut)}}else if(y!==null&&$!==0){const ut=Ct.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,$)}G=-1};function xl(y){const F=Ct.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=ue.textureFormatReadable(y.format),F.__typeReadable=ue.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,$,X,q,ht,St,ut=0){if(!(y&&y.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){const Tt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);try{const Lt=y.textures[ut],Xt=Lt.format,bt=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);const Gt=xl(Lt);if(Gt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-X&&$>=0&&$<=y.height-q&&B.readPixels(F,$,X,q,st.convert(Xt),st.convert(bt),ht)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,F,$,X,q,ht,St,ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(F>=0&&F<=y.width-X&&$>=0&&$<=y.height-q){const Tt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);const Lt=y.textures[ut],Xt=Lt.format,bt=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);const Gt=xl(Lt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(F,$,X,q,st.convert(Xt),st.convert(bt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);const se=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $u(B,se,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ge),B.deleteSync(se),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,$=0){const X=Math.pow(2,-$),q=Math.floor(y.image.width*X),ht=Math.floor(y.image.height*X),St=F!==null?F.x:0,ut=F!==null?F.y:0;Ut.setTexture2D(y,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,St,ut,q,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,F,$=null,X=null,q=0,ht=0){let St,ut,xt,Tt,Lt,Xt,bt,Gt,ge;const se=y.isCompressedTexture?y.mipmaps[ht]:y.image;if($!==null)St=$.max.x-$.min.x,ut=$.max.y-$.min.y,xt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Lt=$.min.y,Xt=$.isBox3?$.min.z:0;else{const Yt=Math.pow(2,-q);St=Math.floor(y.width*Yt),ut=Math.floor(y.height*Yt),y.isDataArrayTexture?xt=se.depth:y.isData3DTexture?xt=Math.floor(se.depth*Yt):xt=1,Tt=0,Lt=0,Xt=0}X!==null?(bt=X.x,Gt=X.y,ge=X.z):(bt=0,Gt=0,ge=0);const ie=st.convert(F.format),Ie=st.convert(F.type);let yt;F.isData3DTexture?(Ut.setTexture3D(F,0),yt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ut.setTexture2DArray(F,0),yt=B.TEXTURE_2D_ARRAY):(Ut.setTexture2D(F,0),yt=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const ke=lt.getParameter(B.UNPACK_ROW_LENGTH),Jt=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),xi=lt.getParameter(B.UNPACK_SKIP_PIXELS),Ue=lt.getParameter(B.UNPACK_SKIP_ROWS),Fs=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,se.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);const ti=y.isDataArrayTexture||y.isData3DTexture,_i=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Yt=Ct.get(y),Ce=Ct.get(F),gn=Ct.get(Yt.__renderTarget),oe=Ct.get(Ce.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let we=0;we<xt;we++)ti&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(y).__webglTexture,q,Xt+we),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,ht,ge+we)),B.blitFramebuffer(Tt,Lt,Tt+St,Lt+ut,bt,Gt,bt+St,Gt+ut,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Ct.has(y)){const Yt=Ct.get(y),Ce=Ct.get(F);lt.bindFramebuffer(B.READ_FRAMEBUFFER,R),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,E);for(let gn=0;gn<xt;gn++)ti?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.__webglTexture,q,Xt+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Yt.__webglTexture,q),_i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,ht,ge+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,ht),q!==0?B.blitFramebuffer(Tt,Lt,Tt+St,Lt+ut,bt,Gt,bt+St,Gt+ut,B.COLOR_BUFFER_BIT,B.NEAREST):_i?B.copyTexSubImage3D(yt,ht,bt,Gt,ge+gn,Tt,Lt,St,ut):B.copyTexSubImage2D(yt,ht,bt,Gt,Tt,Lt,St,ut);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _i?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(yt,ht,bt,Gt,ge,St,ut,xt,ie,Ie,se.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(yt,ht,bt,Gt,ge,se.width,se.height,xt,ie,se.data):B.texSubImage3D(yt,ht,bt,Gt,ge,St,ut,xt,ie,Ie,se):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,bt,Gt,St,ut,ie,Ie,se.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,bt,Gt,se.width,se.height,ie,se.data):B.texSubImage2D(B.TEXTURE_2D,ht,bt,Gt,St,ut,ie,Ie,se);lt.pixelStorei(B.UNPACK_ROW_LENGTH,ke),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Jt),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,xi),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Fs),ht===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(yt),lt.unbindTexture()},this.initRenderTarget=function(y){Ct.get(y).__webglFramebuffer===void 0&&Ut.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ut.setTextureCube(y,0):y.isData3DTexture?Ut.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ut.setTexture2DArray(y,0):Ut.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){V=0,k=0,H=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const xe={uSunDir:{value:new O(.8,.22,-.55).normalize()},uSunCol:{value:new Dt(3.5,2.55,1.75)},uDust:{value:.1},uTime:{value:0},uShade:{value:null},uHasShade:{value:0},uExposure:{value:1}},Xr=`
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform float uDust;
uniform float uTime;
vec3 skyColor(vec3 d) {
  float up = max(d.y, 0.0);
  vec3 zen = mix(vec3(0.115, 0.072, 0.056), vec3(0.23, 0.125, 0.066), uDust);
  vec3 hor = mix(vec3(0.60, 0.345, 0.205), vec3(0.50, 0.265, 0.13), uDust);
  vec3 c = mix(hor, zen, pow(up, 0.46));
  float mu = max(dot(d, uSunDir), 0.0);
  float around = 0.5 + 0.5 * dot(normalize(d.xz + 1e-4), normalize(uSunDir.xz));
  c *= mix(0.62, 1.12, around);
  float clear = 1.0 - 0.75 * uDust;
  c += vec3(0.10, 0.17, 0.25) * pow(mu, 7.0) * clear;
  c += vec3(0.42, 0.56, 0.72) * pow(mu, 60.0) * 0.9 * clear;
  c += vec3(0.9, 0.8, 0.62) * pow(mu, 12.0) * 0.35 * uDust;
  return c;
}
float airDepth(vec3 from, vec3 to) {
  vec3 v = to - from;
  float len = length(v);
  float fall = 0.0042;
  float dy = v.y * fall;
  float k = abs(dy) < 1e-3 ? 1.0 : (1.0 - exp(-dy)) / dy;
  float base = mix(0.00022, 0.0019, uDust * uDust);
  return base * len * exp(-max(from.y, -40.0) * fall) * k;
}
vec3 throughAir(vec3 c, vec3 from, vec3 to) {
  float t = 1.0 - exp(-airDepth(from, to));
  vec3 d = normalize(to - from);
  d.y = max(d.y, 0.015);
  return mix(c, skyColor(normalize(d)), t);
}
`,Ng=`
uniform sampler2D uShade;
uniform float uHasShade;
vec2 shadeAt(vec3 p) {
  vec2 uv = p.xz / 1600.0 + 0.5;
  if (uHasShade < 0.5 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(1.0);
  return texture2D(uShade, uv).rg;
}
`,Uh=kt.lights_fragment_begin.replace(/getDirectionalLightInfo\(\s*directionalLight,\s*(?:geometryPosition,\s*)?directLight\s*\);/,i=>`${i}
		directLight.color *= bakedSun;`);Uh.includes("bakedSun")||console.warn("Redline: baked shadows could not be attached to the light shader.");function Ps(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,xe,t.uniforms??{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${t.vertexHead??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
        #endif
        vWorld = (modelMatrix * wp0).xyz;
        ${t.vertexBody??""}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${Xr}
${Ng}
${t.head??""}`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 shade = shadeAt(vWorld);
float bakedSun = shade.r;`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.normal??""}`).replace("#include <lights_fragment_begin>",Uh).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= shade.g;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${t.final??""}
gl_FragColor.rgb = throughAir(gl_FragColor.rgb, cameraPosition, vWorld);`)},i.customProgramCacheKey=()=>t.key,i}function Fg(){const i=new Be({side:Ge,depthWrite:!1,uniforms:xe,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`${Xr}
      varying vec3 vDir;
      float h1(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        vec3 c = skyColor(d);
        float mu = dot(d, uSunDir);
        float clear = 1.0 - 0.94 * smoothstep(0.35, 0.9, uDust);
        c += vec3(9.0, 8.6, 8.0) * smoothstep(0.999955, 0.999985, mu) * clear;
        // Thin, high ice cloud streaks.
        vec2 q = d.xz / (d.y + 0.12);
        float s = sin(q.x * 2.3 + sin(q.y * 1.1) * 1.6) * sin(q.y * 3.7 + q.x * 0.9);
        c += vec3(0.07, 0.075, 0.085) * smoothstep(0.25, 1.0, s) * smoothstep(0.05, 0.4, d.y) * (1.0 - uDust) * (0.35 + max(mu, 0.0));
        // The first stars, away from the sun.
        vec3 cell = floor(d * 190.0);
        float star = step(0.9988, h1(cell)) * smoothstep(0.35, 0.9, d.y) * smoothstep(0.55, -0.3, mu);
        c += vec3(0.5, 0.48, 0.45) * star * (1.0 - uDust);
        gl_FragColor = vec4(c, 1.0);
      }`}),t=new Me(new Cs(10,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}const Sc={shared:{name:"Shared GPU",samples:2,maxPixels:1920*1080,shadow:1024,shade:1024,rocks:2600,particles:900,sheets:26,fps:60},high:{name:"High",samples:4,maxPixels:2560*1440,shadow:2048,shade:1536,rocks:6500,particles:2200,sheets:60,fps:120}},Aa="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class Og{renderer;scene=new So;camera=new yn(38,1,2,9e3);sun=new Dd(16777215,1);sky=Fg();fill=new Cd(16777215,16777215,1);main;bloom=[];quad;quadScene=new So;quadCam=new Gr(-1,1,1,-1,0,1);down;up;final;settings;scale=1;slow=0;fast=0;adaptive=!0;fade=0;stats={triangles:0,calls:0,ms:16,fps:0};cssW=1;cssH=1;constructor(t,e){this.settings=Sc[e],this.renderer=new Ug({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ss,this.renderer.toneMapping=Fn,this.renderer.outputColorSpace=Es,this.renderer.info.autoReset=!1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.25,this.scene.add(this.sun,this.sun.target,this.fill,this.sky),this.down=new Be({uniforms:{t:{value:null},px:{value:new At},cut:{value:0}},vertexShader:Aa,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform vec2 px; uniform float cut; varying vec2 vUv;
        vec3 g(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(cut, cut + 0.9, l + (1.0 - step(0.001, cut)) * 10.0); }
        void main(){ gl_FragColor = vec4((g(vec2(-1,-1)) + g(vec2(1,-1)) + g(vec2(-1,1)) + g(vec2(1,1))) * 0.25, 1.0); }`}),this.up=new Be({uniforms:{t:{value:null},px:{value:new At}},vertexShader:Aa,depthTest:!1,depthWrite:!1,transparent:!0,blending:Tr,fragmentShader:`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
        void main(){ vec3 c = texture2D(t, vUv).rgb * 4.0;
          for (int i=0;i<4;i++){ vec2 o = i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1); c += texture2D(t, vUv + o*px*1.5).rgb * 2.0; c += texture2D(t, vUv + (o + o.yx)*px*1.5).rgb; }
          gl_FragColor = vec4(c / 16.0 * 0.72, 1.0); }`}),this.final=new Be({uniforms:{t:{value:null},b:{value:null},res:{value:new At},time:xe.uTime,fade:{value:0},expo:xe.uExposure,bars:{value:0}},vertexShader:Aa,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform sampler2D b; uniform vec2 res; uniform float time; uniform float fade; uniform float expo; uniform float bars; varying vec2 vUv;
        vec3 film(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
        void main(){
          vec3 c = texture2D(t, vUv).rgb + texture2D(b, vUv).rgb * 0.16;
          vec2 q = vUv - 0.5;
          c *= 1.0 - dot(q, q) * 0.62;
          c = film(c * expo);
          // Grade: cool, slightly lifted shadows against warm light.
          float l = dot(c, vec3(0.3, 0.59, 0.11));
          c = mix(c, vec3(l), 0.06);
          c += vec3(-0.008, 0.0, 0.016) * (1.0 - smoothstep(0.0, 0.35, l));
          c = pow(max(c, 0.0), vec3(1.0 / 2.2));
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
          c += (hash(gl_FragCoord.xy) - 0.5) * 0.022;
          float bar = step(bars, vUv.y) * step(vUv.y, 1.0 - bars);
          gl_FragColor = vec4(c * bar * (1.0 - fade), 1.0);
        }`}),this.quad=new Me(new zn(2,2),this.final),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize()}setSun(t,e,n){const s=Math.cos(e);xe.uSunDir.value.set(Math.cos(t)*s,Math.sin(e),Math.sin(t)*s),xe.uDust.value=n,this.applyLight()}applyLight(){const t=xe.uDust.value;xe.uSunCol.value.setRGB(3.6,2.62,1.82).multiplyScalar(1-.82*t*t),this.sun.color.copy(xe.uSunCol.value),this.sun.intensity=2.3,this.fill.color.setRGB(.62+.12*t,.47+.02*t,.46-.1*t),this.fill.groundColor.setRGB(.36,.19,.11),this.fill.intensity=1.05+.9*t,xe.uExposure.value=.98+.35*t}aimShadow(t,e){const n=this.sun.shadow.camera;Math.abs(n.right-e)>1&&(n.left=n.bottom=-e,n.right=n.top=e,n.near=10,n.far=1400,n.updateProjectionMatrix()),this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(xe.uSunDir.value,700),this.sun.target.updateMatrixWorld()}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.cssW=t,this.cssH=e;const n=t*e*Math.min(window.devicePixelRatio||1,2)**2,s=Math.sqrt(Math.min(n,this.settings.maxPixels)/(t*e)),r=Math.round(t*s),a=Math.round(e*s);this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.allocate()}allocate(){const t=this.renderer.getSize(new At).multiplyScalar(this.scale).round();this.main?.dispose(),this.bloom.forEach(s=>s.dispose()),this.main=new Qe(t.x,t.y,{type:fn,samples:this.settings.samples}),this.bloom=[];let e=t.x,n=t.y;for(let s=0;s<5;s++)e=Math.max(2,Math.round(e/2)),n=Math.max(2,Math.round(n/2)),this.bloom.push(new Qe(e,n,{type:fn,depthBuffer:!1}))}setQuality(t){this.settings=Sc[t],this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scale=1,this.resize()}adapt(t){if(this.stats.ms+=(t-this.stats.ms)*.08,!this.adaptive)return;const e=1e3/58;this.stats.ms>e*1.28?this.slow++:this.slow=Math.max(0,this.slow-1),this.stats.ms<e*1.04?this.fast++:this.fast=0;const n=this.scale;this.slow>24?this.scale=Math.max(.5,this.scale-.1):this.fast>420&&(this.scale=Math.min(1,this.scale+.1)),n!==this.scale&&(this.slow=this.fast=0,this.allocate())}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t=0){const e=this.renderer;e.info.reset(),e.setRenderTarget(this.main),e.setClearColor(0,1),e.autoClear=!0,e.render(this.scene,this.camera),this.stats.triangles=e.info.render.triangles,this.stats.calls=e.info.render.calls,e.autoClear=!1;let n=this.main;this.bloom.forEach((s,r)=>{this.down.uniforms.t.value=n.texture,this.down.uniforms.px.value.set(1/n.width,1/n.height),this.down.uniforms.cut.value=r===0?1.1:0,this.pass(this.down,s),n=s});for(let s=this.bloom.length-1;s>0;s--)this.up.uniforms.t.value=this.bloom[s].texture,this.up.uniforms.px.value.set(1/this.bloom[s].width,1/this.bloom[s].height),this.pass(this.up,this.bloom[s-1]);this.final.uniforms.t.value=this.main.texture,this.final.uniforms.b.value=this.bloom[0].texture,this.final.uniforms.fade.value=this.fade,this.final.uniforms.bars.value=t,this.pass(this.final,null),e.autoClear=!0}memory(){const e=this.main.width*this.main.height,n=this.renderer.getSize(new At);let s=e*8+e*this.settings.samples*12+n.x*n.y*4*3;for(const l of this.bloom)s+=l.width*l.height*8;s+=this.settings.shadow**2*4;let r=2048*2048*2+this.settings.shade**2*2+256*256*4*1.33+4096*4*2+16384,a=0;const o=new Set;return this.scene.traverse(l=>{const c=l;if(!(!c.geometry||o.has(c.geometry))){o.add(c.geometry);for(const h of Object.values(c.geometry.attributes))a+=h.array?.byteLength??0;a+=c.geometry.index?.array.byteLength??0,c.isInstancedMesh&&(a+=c.instanceMatrix.array.byteLength+(c.instanceColor?.array.byteLength??0))}}),r+=0,{targets:s/1048576,textures:r/1048576,geometry:a/1048576,total:(s+r+a)/1048576+60}}get aspect(){return this.cssW/this.cssH}}class Ii{s;constructor(t){this.s=typeof t=="string"?Nh(t):t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}pick(t){return t[this.int(t.length)]}chance(t){return this.next()<t}}function Nh(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}const wi=1600,ne=wi/2,Pe=257,ln=wi/(Pe-1),jt=(i,t,e)=>i<t?t:i>e?e:i,je=(i,t,e)=>i+(t-i)*e,qn=(i,t,e)=>{const n=jt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function cr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^e;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Fr(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=cr(n,s,e),h=cr(n+1,s,e),u=cr(n,s+1,e),f=cr(n+1,s+1,e);return je(je(c,h,o),je(u,f,o),l)*2-1}function Eo(i,t,e,n){let s=0,r=.5;for(let a=0;a<n;a++){s+=r*Fr(i,t,e+a*1013);const o=i*1.62+t*1.18;t=t*1.62-i*1.18,i=o,r*=.5}return s}class Bg{constructor(t,e){this.flats=e,this.seed=Nh("terrain:"+t);const n=new Ii(this.seed);for(let s=0;this.craters.length<26&&s<400;s++){const r=16+62*Math.pow(n.next(),2.2),a=n.range(-690,690),o=n.range(-690,690),l=e.every(u=>Math.hypot(u.x-a,u.z-o)>u.r+r*1.25),c=this.craters.every(u=>Math.hypot(u.x-a,u.z-o)>(u.r+r)*1.15);if(!l||!c||Math.hypot(a,o)<r*1.5)continue;const h=r*n.range(.15,.23);this.craters.push({x:a,z:o,r,d:h},{x:-a,z:-o,r,d:h})}this.flatHeights=e.map(s=>this.natural(s.x,s.z)+s.lift);for(let s=0;s<Pe;s++)for(let r=0;r<Pe;r++)this.height[s*Pe+r]=this.raw(r*ln-ne,s*ln-ne);for(let s=0;s<Pe;s++)for(let r=0;r<Pe;r++){const a=r*ln-ne,o=s*ln-ne,l=.5+1.15*this.even(a/210,o/210,77,3),c=qn(.2,.5,this.slopeAt(a,o));this.soft[s*Pe+r]=jt(l,0,1)*(1-c)}}flats;height=new Float32Array(Pe*Pe);soft=new Float32Array(Pe*Pe);craters=[];flatHeights=[];seed;even(t,e,n,s){const r=this.seed+n;return(Eo(t,e,r,s)+Eo(-t,-e,r,s))*.72}natural(t,e){const n=Math.hypot(t,e),s=this.even(t/330,e/330,1,5)*34,r=1-Math.abs(this.even(t/260,e/260,2,4))*2.1,a=Math.max(0,r)**2*26*qn(120,320,n),o=30*Math.exp(-(n*n)/22050),l=Math.atan2(e,t),c=46*Math.sin(l*4+.6)+26*Math.sin(l*10),h=qn(730,1260,n+c),u=1+.38*this.even(t/240,e/240,3,5),f=h*215*u,g=46,m=(Math.floor(f/g)+qn(.35,1,f%g/g))*g;return s+a+o+je(f,m,.62*qn(.02,.2,h))}raw(t,e){let n=this.natural(t,e);for(const s of this.craters){const r=Math.hypot(t-s.x,e-s.z)/s.r;if(r>1.9)continue;const a=r<1?-s.d*(1-r*r):0,o=s.d*.42*Math.exp(-((r-1.04)**2)/.045);n+=a+o}for(let s=0;s<this.flats.length;s++){const r=this.flats[s],a=Math.hypot(t-r.x,e-r.z);a<r.r+r.spread&&(n=je(this.flatHeights[s],n,qn(r.r,r.r+r.spread,a)))}return n}sample(t,e,n){const s=jt((e+ne)/ln,0,Pe-1.001),r=jt((n+ne)/ln,0,Pe-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*Pe+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+Pe]*(1-l)+t[h+Pe+1]*l)*c}at(t,e){return this.sample(this.height,t,e)}softAt(t,e){return this.sample(this.soft,t,e)}slopeAt(t,e){const s=(this.at(t+5,e)-this.at(t-5,e))/10,r=(this.at(t,e+5)-this.at(t,e-5))/10;return Math.hypot(s,r)}gradeAt(t,e,n,s){return(this.at(t+n*4,e+s*4)-this.at(t-n*4,e-s*4))/8}soilAt(t,e){return Fh(this.softAt(t,e))}sees(t,e,n,s,r,a){const o=this.at(t,e)+n,l=this.at(s,r)+a,c=Math.ceil(Math.hypot(s-t,r-e)/10);for(let h=1;h<c;h++){const u=h/c;if(this.at(t+(s-t)*u,e+(r-e)*u)>o+(l-o)*u)return!1}return!0}}function Fh(i){return{tanPhi:je(.78,.52,i),cohesion:je(2200,350,i),kphi:je(26e5,12e4,Math.pow(i,.4))}}const kg={hq:{ice:40,solar:260,claim:0,sight:260},ice:{ice:70,solar:0,claim:1,sight:130},solar:{ice:0,solar:420,claim:1,sight:130},ridge:{ice:0,solar:0,claim:1,sight:400},relay:{ice:0,solar:0,claim:3,sight:220}},yc=[["Halcyon","Obsidian","hq",-580,400],["Coldwell","Frostgate","ice",-600,90],["Causeway","Saltpan","solar",-310,500],["Lookout","Highmark","ridge",-330,200],["Bitterwell","Deepwell","ice",-80,330],["Westflat","Eastflat","solar",-480,-230],["Gantry","Quarry","ice",-205,-95]],zg=[["Halcyon","Coldwell"],["Halcyon","Causeway"],["Halcyon","Lookout"],["Coldwell","Lookout"],["Coldwell","Westflat"],["Causeway","Bitterwell"],["Lookout","Bitterwell"],["Lookout","Gantry"],["Westflat","Gantry"],["Gantry","Relay"],["Bitterwell","Relay"],["Bitterwell","Quarry"]],Ti=["Halcyon","Obsidian"];function Hg(){const i=new Map([["Relay","Relay"]]),t=[],e=(r,a,o,l)=>t.push({id:r,kind:a,x:o,z:l,links:[],...kg[a]});for(const[r,a,o,l,c]of yc)i.set(r,a),i.set(a,r),e(r,o,l,c);e("Relay","relay",0,0);for(const[,r,a,o,l]of[...yc].reverse())e(r,a,-o,-l);const n=new Map(t.map(r=>[r.id,r])),s=(r,a)=>{const o=n.get(r);o.links.includes(a)||o.links.push(a)};for(const[r,a]of zg)for(const[o,l]of[[r,a],[i.get(r),i.get(a)]])s(o,l),s(l,o);return t}const le=Hg(),Oh=new Map(le.map(i=>[i.id,i])),ve=i=>{const t=Oh.get(i);if(!t)throw new Error(`Unknown site ${i}`);return t},Gg=i=>typeof i=="string"&&Oh.has(i);function Vg(){return le.map(i=>({x:i.x,z:i.z,r:i.kind==="hq"?62:i.kind==="ridge"?26:36,lift:i.kind==="ridge"?30:i.kind==="relay"?6:i.kind==="ice"?-5:0,spread:i.kind==="ridge"?105:i.kind==="hq"?80:62}))}const ps=new Map;function Bh(i){let t=ps.get(i);return t||(t=new Bg(i,Vg()),ps.size>6&&ps.delete(ps.keys().next().value),ps.set(i,t)),t}function bc(i,t){let e=le[0],n=1/0;for(const s of le){const r=Math.hypot(s.x-i,s.z-t);r<n&&(n=r,e=s)}return{site:e,dist:n}}const qr=3.71,Wg=567e-10,Sr=6,Xg=5e7,wc=4,Ec=62,qg=1.24,To=1.2,kh=34e5,$g=18,Yg=.085,Kg={methane:500,electric:348},zh=215,mi={cannon:{id:"cannon",name:"30 mm autocannon",damage:8,pen:30,range:330,velocity:900,reload:.7,ammo:70,accuracy:.66,mass:240,cost:18,indirect:!1,splash:0},rail:{id:"rail",name:"Railgun",damage:46,pen:95,range:600,velocity:2600,reload:5.2,ammo:14,accuracy:.74,mass:520,cost:44,indirect:!1,splash:0},missile:{id:"missile",name:"Guided missiles",damage:58,pen:120,range:500,velocity:190,reload:7.5,ammo:6,accuracy:.82,mass:280,cost:34,indirect:!1,splash:0},mortar:{id:"mortar",name:"98 mm mortar",damage:30,pen:22,range:780,velocity:95,reload:5.5,ammo:16,accuracy:.56,mass:330,cost:28,indirect:!0,splash:24}},Hh={mesh:{name:"Woven spring mesh",grip:1,softGrip:1,roll:1,mass:1},cleat:{name:"Cleated band",grip:1.08,softGrip:1.14,roll:1.3,mass:1.25},paddle:{name:"Sand paddles",grip:.92,softGrip:1.34,roll:1.6,mass:1.35}},$r=i=>Math.PI/4*(i.bore/1e3)**2*(i.stroke/1e3)*i.cylinders,Gh=i=>i.drive==="electric"?12e3:Math.min(9e3,$g*60/(2*(i.stroke/1e3))),Zg=i=>1-Math.pow(i,1-qg),Jg=i=>14.4-(i.bore-90)*.055;function Qg(i,t){const e=i.bore/1e3,n=i.stroke/1e3,s=$r(i),r=2*n*t/60,a=Gh(i),o=r/(.3*.35*290),l=Math.exp(-(((t/(a*.62)-1)/.5)**2)),c=.95/(1+(o/.78)**4)*(.84+.16*l),h=jt(.25*Math.pow(.1/e,.35)*Math.pow(3e3/Math.max(600,t),.22),.1,.5),u=Math.max(0,i.compression-Jg(i)),f=1-.075*u,g=Zg(i.compression)*(1-h)*.95*Math.max(.3,f),m=kh*To*c,_=m*g,p=(.4+.005*(To*Math.pow(i.compression,1.3)*2.4)+.09*r+9e-4*r*r)*1e5,v=Math.max(0,_-p),T=v*s/(4*Math.PI);return{rpm:t,torque:T,power:T*t*2*Math.PI/60,ve:c,bmep:v,fmep:p,eff:v/m,coolant:h*.85+p/m+.02*u,pistonSpeed:r}}const Tc=4500,Ao=(i,t=0)=>i.batteryKwh*2.2*(1-.3*t);function jg(i,t,e=0){const n=Math.max(t,1)*2*Math.PI/60,s=Tc*2*Math.PI/60,r=Math.min(i.motorKw,Ao(i,e)),a=Math.min(i.motorKw*1e3/s,r*1e3/n),o=a*n,l=a/(i.motorKw*1e3/s),c=i.motorKw*1e3*(.055*l*l+.022*(t/Tc)+.008),h=o*.05*(o/1e3/Math.max(1,Ao(i,e))),u=o/(o+c+h);return{rpm:t,torque:a,power:o,ve:1,bmep:0,fmep:0,eff:u,coolant:(c+h)/Math.max(1,o+c+h),pistonSpeed:0}}const tx=(i,t,e=0)=>i.drive==="methane"?Qg(i,t):jg(i,t,e);function ex(i){const t=$r(i)*1e3,e=[];i.drive==="methane"?(e.push({part:"Engine",kg:42+58*t*(1+(i.compression-10)*.02)+i.cylinders*6}),e.push({part:"Methane and oxygen",kg:i.fuel*(1+wc)}),e.push({part:"Tanks",kg:i.fuel*(1+wc)*.3+15})):(e.push({part:"Motor and inverter",kg:30+i.motorKw*.95}),e.push({part:"Battery",kg:i.batteryKwh*5.3})),e.push({part:"Gearbox",kg:38+13*i.gears.length}),e.push({part:"Tires",kg:Sr*(14+210*i.tireR*i.tireR*i.tireW*2)*Hh[i.tread].mass}),e.push({part:"Armor",kg:(3.2*i.armorFront+11*i.armorSide)*4.5}),e.push({part:"Radiators",kg:7.5*i.radiator}),e.push({part:"Weapon",kg:mi[i.weapon].mass});const n=e.reduce((s,r)=>s+r.kg,0);return e.push({part:"Chassis",kg:560+.14*n}),e}const nx=i=>ex(i).reduce((t,e)=>t+e.kg,0);function Or(i){const t=$r(i)*1e3,e=i.drive==="methane"?14+t*6+Math.max(0,i.compression-11)*1.6+i.fuel*.12:10+i.motorKw*.12+i.batteryKwh*.34;return Math.round(26+e+i.gears.length*1.5+(3.2*i.armorFront+11*i.armorSide)*.05+i.radiator*1.1+mi[i.weapon].cost+(i.tread==="mesh"?4:i.tread==="cleat"?6:8))}const hr=new Map;function Tn(i){const t=JSON.stringify(i),e=hr.get(t);if(e)return e;const n=Gh(i),s=[];for(let o=0;o<=n+99;o+=100)s.push(tx(i,o));const r=nx(i),a={design:i,mass:r,cost:Or(i),hp:Math.round(88+r*.015),table:s,redline:n,idle:i.drive==="methane"?900:0,peakKw:Math.max(...s.map(o=>o.power))/1e3,peakTorque:Math.max(...s.map(o=>o.torque)),store:i.drive==="methane"?i.fuel:i.batteryKwh,tLimit:Kg[i.drive],heatMass:i.drive==="methane"?9e3+i.radiator*260:5200+i.batteryKwh*45+i.radiator*260};return hr.size>400&&hr.clear(),hr.set(t,a),a}function Vh(i,t,e,n=1){const s=t*qr*n/Sr,r=i.tireR*.72,a=r*i.tireW,o=Math.min(s/a/e.kphi,i.tireR*.6),l=jt((.78-e.tanPhi)/.26,0,1),c=Hh[i.tread],h=(a*e.cohesion+s*e.tanPhi)*je(c.grip,c.softGrip,l),f=(i.tireW*e.kphi*o*o/2+s*Yg)*c.roll;return{max:h*Sr,drag:f*Sr,sink:o,patch:r}}function ix(i,t){const e=jt(Math.abs(i)/t.max,0,.985);return jt(-.018/t.patch*Math.log(1-e)*1.6,0,.95)}function sx(i,t,e,n=0){const s=2*i*(1-.25*n),r=.9+.55*Math.pow(Math.max(0,e),.7);return s*(.9*Wg*(t**4-190**4)+r*(t-zh))}const rx=.93;function yr(i,t,e,n=0){const s=i.design,r=s.gears[t]*s.final;let a=e/s.tireR*r*(60/(2*Math.PI));if(a>i.redline)return{force:0,rpm:a};a=Math.max(a,s.drive==="methane"?1500:60);const o=Math.min(i.table.length-1,a/100),l=i.table[Math.floor(o)],c=i.table[Math.min(i.table.length-1,Math.floor(o)+1)];let h=je(l.torque,c.torque,o%1);return s.drive==="electric"&&n>0&&(h=Math.min(h,Ao(s,n)*1e3/(a*2*Math.PI/60))),{force:h*r*rx/s.tireR,rpm:a}}function ax(i,t,e,n){const s=i.design,r=1/Math.sqrt(1+e.grade*e.grade),a=i.mass*qr*e.grade*r,o=Vh(s,i.mass,e.soil,r),l=t.speed/Math.max(.05,1-t.slip);let c=0,h=-1,u=i.idle;for(let S=0;S<s.gears.length;S++){const I=yr(i,S,l,e.cold),P=I.force*(S===t.gear?1.08:1);P>h&&(h=P,c=S,u=I.rpm)}let f=yr(i,c,l,e.cold).force;t.store<=0&&(f=0),t.hot&&(f*=.38);const g=jt((e.target-t.speed)/1.1,-3.2,2.6)*i.mass+a+o.drag,m=jt(g,0,f),_=Math.min(m,o.max),d=m>o.max?jt((m-o.max)/o.max,0,.6):0;t.slip=jt(je(t.slip,ix(_,o)+d,.45),0,.95);const p=g<0?Math.max(g,-o.max):0;let v=(_+p-a-o.drag)/i.mass;if(t.speed<=.05&&v<0&&(v=0),t.speed=Math.max(0,t.speed+v*n),t.store<=0&&(t.speed=Math.min(t.speed,1.2)),m<f*.6&&g>0)for(let S=s.gears.length-1;S>c;S--){const I=yr(i,S,l,e.cold);if(I.force*.85>m&&I.rpm>i.redline*.25){c=S,u=I.rpm,f=I.force;break}}t.gear=c,t.rpm=je(t.rpm,jt(u,i.idle,i.redline),.5),t.load=f>0?jt(m/f,0,1):0;const T=i.table[Math.min(i.table.length-1,Math.round(t.rpm/100))],w=T.power*t.load;let A,b;if(s.drive==="methane"){const S=kh*To*T.ve,I=$r(s)*t.rpm/120,P=S*I,N=T.bmep>0?(t.load*T.bmep+T.fmep)/(T.bmep+T.fmep):.2;A=P*N,b=A*T.coolant,t.store-=A/Xg*Ec*n}else A=T.power>0?w/Math.max(.3,T.eff)+s.motorKw*8:0,b=Math.max(0,A-w),t.store-=A/36e5*Ec*n;t.store=Math.max(0,t.store);const x=sx(s.radiator*e.radiator,t.tempK,t.speed,e.dust);t.tempK=Math.max(zh+40,t.tempK+(b-x)/i.heatMass*n*1.35),t.tempK>i.tLimit?t.hot=!0:t.tempK<i.tLimit-24&&(t.hot=!1),t.tempK=Math.min(t.tempK,i.tLimit+40)}function ox(i,t){const e=Tn(i);let n=0,s=1.2;for(let r=0;r<18;r++){const a=(n+s)/2,o=1/Math.sqrt(1+a*a),l=Vh(i,e.mass,t,o);let c=0;for(let u=0;u<i.gears.length;u++)c=Math.max(c,yr(e,u,2).force);const h=e.mass*qr*a*o+l.drag;Math.min(c,l.max*.95)>h?n=a:s=a}return n}const br={cylinders:4,bore:96,stroke:92,compression:12,motorKw:90,batteryKwh:60},sl=[{...br,name:"Jackal",drive:"electric",fuel:0,motorKw:82,batteryKwh:55,gears:[2.6,1.2],final:6.2,tireR:.52,tireW:.32,tread:"mesh",armorFront:18,armorSide:8,radiator:3.5,weapon:"missile"},{...br,name:"Drover",drive:"methane",fuel:34,gears:[4.2,2.5,1.6,1.05],final:5.4,tireR:.56,tireW:.36,tread:"cleat",armorFront:34,armorSide:14,radiator:7.5,weapon:"cannon"},{...br,name:"Longshot",drive:"methane",fuel:30,bore:100,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.56,tireW:.4,tread:"cleat",armorFront:24,armorSide:10,radiator:7.5,weapon:"rail"}],lx={...br,name:"Kettle",drive:"methane",fuel:28,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.54,tireW:.36,tread:"mesh",armorFront:16,armorSide:10,radiator:6.5,weapon:"mortar"};sl.push(lx);const rl=i=>({...i,gears:[...i.gears]}),cx=1150,hx=26.1,ux=3.4,Ra=hx+ux,al=2.25,dx=2.87*.7,fx=330,px=210,mx=9,Ye=200,Ro=40,Co=55,Po=190,gx=420,Lo=7,Wh=115;function Us(i,t){const e=new Set,n=[Ti[t]];for(;n.length;){const s=n.pop();e.has(s)||i.sites[s].owner!==t||(e.add(s),n.push(...ve(s).links))}return e}const Xh=i=>1-.86*i,xx=i=>fx+px*i;function qh(i,t,e,n=Us(i,t)){const s=i.sides[t];let r=s.panels,a=0;for(const o of n)i.sites[o].wrecked>0||(r+=ve(o).solar,a+=ve(o).ice);return{gross:(cx+r*Xh(e))*s.handicap,ice:a,heat:xx(e)}}function $h(i,t,e){let n=0,s=0,r=0;const a=i/al;for(let c=0;c<6;c++)r=Math.min(t.heat,n*dx),s=Math.max(0,t.gross-(t.heat-r)),n=Math.min(a,s*e.fuel/100/Ra);const o=s*e.fuel/100,l=e.fuel===0?"none":a<o/Ra-.01?"ice":"power";return{methane:n,spare:s,heatFree:r,limit:l,parts:s*e.build/100/mx,bank:s*e.charge/100+Math.max(0,o-n*Ra)*.6}}function _x(i,t,e){const n=i.sides[t.side],s=Tn(t.design);let r=0,a=0;const o=s.store-t.store;t.design.drive==="methane"?(r=Math.min(o,n.ch4),n.ch4-=r,n.o2=Math.max(0,n.o2-r*4),t.store+=r):(a=Math.min(o/.92,n.bank),n.bank-=a,t.store+=a*.92),t.ammo=mi[t.design.weapon].ammo;const l=t.maxHp-t.hp,c=Math.min(l,e?45:16,n.parts*2.5);c>0&&(t.hp+=c,n.parts-=c/2.5);const h=e?1:.25;return t.radiator=Math.min(1,t.radiator+h),t.mobility=Math.min(1,t.mobility+h),t.gun=Math.min(1,t.gun+h),{ch4:r,kwh:a}}function Yh(i){for(const t of[0,1]){const e=Us(i,t);for(const n of i.units)n.side===t&&(n.supplied=[...e].some(s=>Math.hypot(ve(s).x-n.x,ve(s).z-n.z)<Wh))}}function vx(i,t,e,n,s){const r=i.sides[t],a=qh(i,t,n);r.ice+=a.ice;const o=$h(r.ice,a,e.power);r.ice=Math.max(0,r.ice-o.methane*al),r.ch4+=o.methane,r.o2+=o.methane*4,r.parts+=o.parts,r.bank=Math.min(gx,r.bank+o.bank);const l=Math.min(Ro,r.ch4*e.ascent/100,Ye-r.ascent);r.ch4-=l,r.o2=Math.max(0,r.o2-l*4),r.ascent+=l,Yh(i);let c=0,h=0;const u=ve(Ti[t]),f=i.units.filter(m=>m.side===t&&m.hp>0&&m.supplied);f.sort((m,_)=>m.store/Tn(m.design).store-_.store/Tn(_.design).store);for(const m of f){const _=m.fixed?{ch4:0,kwh:0}:_x(i,m,Math.hypot(u.x-m.x,u.z-m.z)<Wh);m.fixed&&(m.ammo=mi[m.design.weapon].ammo,m.hp=Math.min(m.maxHp,m.hp+30)),c+=_.ch4,h+=_.kwh}let g=null;if(e.build==="solar")r.parts>=Co&&(r.parts-=Co,r.panels+=Po,g="solar");else if(e.build){const m=r.blueprints.find(_=>_.name===e.build);if(m&&r.parts>=Or(m)){const _=s(t,m.name);_&&(r.parts-=Or(m),g=_)}}for(const m of i.units)!m.fixed&&m.hp>0&&m.side===t&&(m.tempK=Math.max(m.design.drive==="methane"?360:288,m.tempK-90));return{gross:a.gross,heatNeed:a.heat,heatFree:o.heatFree,spare:o.spare,iceMined:a.ice,methane:o.methane,oxygen:o.methane*4,water:o.methane*4.5,hydrogen:o.methane*.503,parts:o.parts,banked:o.bank,toAscent:l,built:g,limit:o.limit,refuelled:c,recharged:h}}const Yi=25,Qt=wi/Yi,Mx=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Ac=new WeakMap,Un=i=>(i+.5)*Yi-ne;function Sx(i){let t=Ac.get(i);if(t)return t;const e=new Float32Array(Qt*Qt),n=new Float32Array(Qt*Qt),s=new Float32Array(Qt*Qt);for(let r=0;r<Qt;r++)for(let a=0;a<Qt;a++)e[r*Qt+a]=i.at(Un(a),Un(r)),n[r*Qt+a]=i.softAt(Un(a),Un(r));for(let r=0;r<Qt;r++)for(let a=0;a<Qt;a++){let o=0;const l=Un(a),c=Un(r);for(let h=0;h<12;h++){const u=h%2?170:300,f=jt(l+Math.cos(h*Math.PI/6)*u,-ne,ne),g=jt(c+Math.sin(h*Math.PI/6)*u,-ne,ne);i.sees(f,g,5,l,c,3)&&o++}s[r*Qt+a]=o/12}return t={h:e,soft:n,exposure:s},Ac.set(i,t),t}function wr(i,t,e,n,s,r){const a=Sx(i),o=p=>jt(Math.floor((p+ne)/Yi),0,Qt-1),l=o(e)*Qt+o(t),c=o(s)*Qt+o(n);if(l===c)return[[n,s]];const h=new Float32Array(Qt*Qt).fill(1/0),u=new Int32Array(Qt*Qt).fill(-1),f=new Uint8Array(Qt*Qt),g=new bx,m=c%Qt,_=c/Qt|0;for(h[l]=0,g.push(l,0);g.size;){const p=g.pop();if(p===c)break;if(f[p])continue;f[p]=1;const v=p%Qt,T=p/Qt|0;for(const[w,A]of Mx){const b=v+w,x=T+A;if(b<0||x<0||b>=Qt||x>=Qt)continue;const S=x*Qt+b;if(f[S])continue;const I=w&&A?Yi*1.4142:Yi,P=(a.h[S]-a.h[p])/I,N=Math.abs(P)/r.climb;let L=1+(P>0?3:1)*N*N+a.soft[S]*.9;if(N>.9&&(L+=26*(N-.9)+6),r.hide>0){L+=r.hide*a.exposure[S];for(const R of r.avoid){const E=Math.hypot(Un(b)-R.x,Un(x)-R.z);E<300&&(L+=r.hide*1.6*(1-E/300))}}const D=h[p]+I*L;D<h[S]&&(h[S]=D,u[S]=p,g.push(S,D+Math.hypot(b-m,x-_)*Yi))}}const d=[];for(let p=c;p!==-1&&p!==l;p=u[p])d.push([Un(p%Qt),Un(p/Qt|0)]);d.reverse(),d.length&&(d[d.length-1]=[n,s]);for(let p=0;p<2;p++)for(let v=1;v<d.length-1;v++)d[v]=[(d[v-1][0]+2*d[v][0]+d[v+1][0])/4,(d[v-1][1]+2*d[v][1]+d[v+1][1])/4];return d}function yx(i,t,e,n,s,r){let a=0,o=e,l=n;for(const[c,h]of t){const u=Math.hypot(c-o,h-l);if(u<.01)continue;const f=(i.at(c,h)-i.at(o,l))/Math.max(u,ln),g=1-.6*qn(.15,r,Math.max(0,f))-.25*i.softAt(c,h);a+=u/(s*Math.max(.25,g)),o=c,l=h}return a}class bx{keys=[];pri=[];get size(){return this.keys.length}push(t,e){const{keys:n,pri:s}=this;let r=n.length;for(n.push(t),s.push(e);r>0;){const a=r-1>>1;if(s[a]<=e)break;n[r]=n[a],s[r]=s[a],r=a}n[r]=t,s[r]=e}pop(){const{keys:t,pri:e}=this,n=t[0],s=t.pop(),r=e.pop(),a=t.length;if(a){let o=0;for(;;){let l=2*o+1;if(l>=a||(l+1<a&&e[l+1]<e[l]&&l++,e[l]>=r))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=s,e[o]=r}return n}}const Ji=i=>i===0?1:0,Kh=["move","assault","sneak","raid","hold"],de={x:0,z:1,heading:2,speed:3,rpm:4,load:5,slip:6,temp:7,hp:8,turret:9,gear:10,seen:11,store:12,hot:13},_s=14,Do=.25,Rc=45,We=.1,wx=58,Ex=4,Zh=210,Io={move:14,assault:19,sneak:8.5,raid:15,retreat:16,hold:0},ur=new Map;function Jh(i){let t=ur.get(i);return t===void 0&&(t=jt(ox(i.design,Fh(.4)),.12,.75),ur.size>300&&ur.clear(),ur.set(i,t)),t}const li=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e};function ol(i,t,e){const n=(e===0?2.4:-.74)+t*1.9,s=i.kind==="hq"?46:30;return[i.x+Math.cos(n)*s,i.z+Math.sin(n)*s]}function Tx(i){const t=.42*Math.pow(i.tempK/480,4)*(i.radiatorM2/7.5),e=.4*qn(4,18,i.speed);let n=.62+t+e;return i.order==="sneak"&&(n*=.62),i.still&&(n*=.72),n}const Ax=290,Br=i=>Ax*(1-.62*i),Cc=(i,t)=>je(.1,1,qn(.45,1.35,i/Math.max(1,t)));function Rx(i,t,e=!0){const n=Bh(i.seed),s=new Ii(`${i.seed}:battle:${i.turn}`),r=i.dust[i.turn-1]??0,a=r>.55?1:r*.5,o=i.units.filter(L=>L.hp>0),l=[],c=[],h=e?o.map(L=>({...L})):[],u=new Map,f={};for(const L of le)f[L.id]={side:null,time:0};let g=null;const m=L=>Object.values(i.sides[L].intel).filter(D=>D.turn>=i.turn-1),_=o.map(L=>{const D=Tn(L.design),R=L.fixed?{do:"hold",to:null}:t[L.side].units[L.id]??{do:"hold",to:null},E=Jh(D),V={u:L,spec:D,w:mi[L.design.weapon],order:R,climb:E,drive:{speed:0,rpm:D.idle,gear:0,load:0,slip:0,tempK:L.tempK,store:L.store,hot:!1},path:[],at:0,origin:[L.x,L.z],goal:null,turret:L.heading,cool:s.range(.2,1.4),phase:"stay",work:0,retreating:!1,seen:0,everSeen:!1,target:null,arrived:!1,dugIn:0,bogged:0,underFire:0,driedOut:!1};if(R.do!=="hold"&&R.to){const k=ve(R.to),H=`${L.side}:${k.id}`,G=u.get(H)??0;u.set(H,G+1);const[Y,it]=ol(k,G,L.side);V.goal=k,V.phase="go",V.path=wr(n,L.x,L.z,Y,it,{climb:E,hide:R.do==="sneak"?3:R.do==="raid"?1.2:0,avoid:m(L.side)})}return V}),d=L=>L.u.hp>0,p=[],v=L=>{const D=Br(r);for(const R of _){if(!d(R))continue;R.seen=Math.max(0,R.seen-.5);const E=R.u.fixed?1.3:Tx({speed:R.drive.speed,tempK:R.drive.tempK,radiatorM2:R.u.design.radiator*R.u.radiator,order:R.order.do,still:R.drive.speed<.5}),V=n.at(R.u.x,R.u.z);let k=!1;for(const H of le){if(k||i.sites[H.id].owner!==Ji(R.u.side))continue;const G=H.sight*(1-.62*r)*E;Math.hypot(H.x-R.u.x,H.z-R.u.z)<G&&n.sees(H.x,H.z,16,R.u.x,R.u.z,3)&&(k=!0)}for(const H of _){if(k)break;if(H.u.side===R.u.side||!d(H))continue;const G=Math.hypot(H.u.x-R.u.x,H.u.z-R.u.z),Y=jt((n.at(H.u.x,H.u.z)-V)/90,0,.5);G<D*E*(1+Y)&&(G<40||n.sees(H.u.x,H.u.z,5,R.u.x,R.u.z,3))&&(k=!0)}k&&(R.everSeen||(R.everSeen=!0,l.push({t:L,k:"spotted",side:Ji(R.u.side),unit:R.u.id})),R.seen=2.4)}},T=(L,D,R)=>{const E=Math.abs(li(L.u.heading,Math.atan2(R-L.u.z,D-L.u.x)));return E<.87?"front":E<2.2?"side":"rear"},w=(L,D)=>D==="front"?L.u.design.armorFront:D==="side"?L.u.design.armorSide:L.u.design.armorSide*.75,A=(L,D,R,E,V)=>{const k=Cc(D.w.pen,w(R,V)),H=Math.min(R.u.hp,E*k*s.range(.85,1.15));R.u.hp-=H,R.underFire=4;let G=null;if(k>.45&&!R.u.fixed&&R.u.hp>0){const Y=s.next()*(30/Math.max(12,H));Y<.1?(G="radiator",R.u.radiator=Math.max(.2,R.u.radiator*.55)):Y<.17?(G="wheels",R.u.mobility=Math.max(.35,R.u.mobility*.65)):Y<.23&&(G="gun",R.u.gun=Math.max(.4,R.u.gun*.65))}if(l.push({t:L,k:"hit",from:D.u.id,to:R.u.id,weapon:D.w.id,damage:H,face:V,pierced:k>.45,broke:G,x:R.u.x,z:R.u.z}),R.u.hp<=0)R.u.hp=0,D.u.kills++,l.push({t:L,k:"kill",from:D.u.id,to:R.u.id,x:R.u.x,z:R.u.z});else if(!R.retreating&&!R.u.fixed&&R.order.do!=="assault"&&R.order.do!=="hold"&&R.u.hp<R.u.maxHp*.28){R.retreating=!0,R.phase="home";const Y=le.filter(it=>i.sites[it.id].owner===R.u.side).sort((it,_t)=>Math.hypot(it.x-R.u.x,it.z-R.u.z)-Math.hypot(_t.x-R.u.x,_t.z-R.u.z)).find(it=>Math.hypot(it.x-D.u.x,it.z-D.u.z)>260)??ve(R.u.side===0?"Halcyon":"Obsidian");R.path=wr(n,R.u.x,R.u.z,Y.x,Y.z,{climb:R.climb,hide:1.5,avoid:[D.u]}),R.at=0,l.push({t:L,k:"retreat",unit:R.u.id})}},b=(L,D,R)=>{const E=D.drive.speed*Math.abs(Math.sin(li(D.u.heading,Math.atan2(D.u.z-L.u.z,D.u.x-L.u.x))));let V=L.w.accuracy*(1-.5*(R/L.w.range)**2);V*=1/(1+E/(L.w.id==="mortar"?7:L.w.id==="missile"?60:24)),V*=1/(1+L.drive.speed/(L.w.id==="missile"?40:20)),D.dugIn>3&&(V*=L.w.indirect?.9:.68),L.dugIn>3&&(V*=1.12),L.w.id==="missile"?V*=jt(D.drive.tempK/380,.72,1.15)*(1-.55*r):V*=1-.22*r;const k=n.at(L.u.x,L.u.z)-n.at(D.u.x,D.u.z);V*=1+jt(k/220,-.12,.18);const H=t[L.u.side].read;if(H){const G=ve(H);Math.hypot(G.x-D.u.x,G.z-D.u.z)<Zh&&(V*=1.3)}return jt(V,.04,.95)},x=(L,D)=>n.sees(L.u.x,L.u.z,4.5,D.u.x,D.u.z,3),S=L=>{let D=null,R=0;for(const E of _){if(E.u.side===L.u.side||!d(E)||E.seen<=0)continue;const V=Math.hypot(E.u.x-L.u.x,E.u.z-L.u.z);if(V>L.w.range||L.w.indirect&&V<90||!L.w.indirect&&!x(L,E))continue;const k=L.w.indirect?"side":T(E,L.u.x,L.u.z),H=b(L,E,V)*L.w.damage*Cc(L.w.pen,w(E,k));let G=H*(1+.8*(1-E.u.hp/E.u.maxHp))+(E===L.target?H*.25:0);E.u.fixed&&(G*=.75),E.u.hp<H*1.5&&(G*=1.4),G>R&&(R=G,D=E)}L.target=D},I=Math.round(Rc/We);let P=0;for(let L=0;L<=I;L++){const D=L*We;L%5===0&&v(D);for(let R=0;R<_.length;R++){const E=_[R];if(!d(E))continue;if(E.underFire=Math.max(0,E.underFire-We),(L+R)%3===0&&S(E),!E.u.fixed){let H=0;const G=E.path[E.at];if((E.phase==="go"||E.phase==="home")&&G){const rt=G[0]-E.u.x,vt=G[1]-E.u.z,Et=Math.hypot(rt,vt),ft=E.at===E.path.length-1,It=Math.atan2(vt,rt),fe=li(E.u.heading,It),Rt=E.drive.speed,Kt=Math.min(1.5,.55*qr/Math.max(2.4,Rt));E.u.heading+=jt(fe,-Kt*We,Kt*We),H=(E.retreating?Io.retreat:Io[E.order.do])*Math.max(.16,Math.cos(Math.min(1.45,Math.abs(fe))))*E.u.mobility*Math.sqrt(E.u.design.tireR/.55),E.target&&E.order.do==="move"&&!E.retreating&&(H*=.42),ft&&(H=Math.min(H,Math.max(1.5,Et*.42))),Et<(ft?6:20)&&(ft?E.phase==="go"?(E.phase=E.order.do==="raid"?"work":"stay",!E.arrived&&E.goal&&(E.arrived=!0,l.push({t:D,k:"arrive",unit:E.u.id,site:E.goal.id}))):E.phase="stay":E.at++)}else(E.phase==="go"||E.phase==="home")&&(E.phase="stay");const Y=Math.cos(E.u.heading),it=Math.sin(E.u.heading),_t=n.gradeAt(E.u.x,E.u.z,Y,it),Ot=n.soilAt(E.u.x,E.u.z);ax(E.spec,E.drive,{target:H,grade:_t,soil:Ot,dust:r,cold:a,radiator:E.u.radiator},We);const Z=E.drive.speed*We;if(E.u.x=jt(E.u.x+Y*Z,-ne+12,ne-12),E.u.z=jt(E.u.z+it*Z,-ne+12,ne-12),E.dugIn=E.drive.speed<.3&&E.phase==="stay"?E.dugIn+We*(E.order.do==="hold"?1:.45):0,H>3&&E.drive.slip>.3&&E.drive.speed<4?(E.bogged+=We,E.bogged>2.5&&(l.push({t:D,k:"bogged",unit:E.u.id,slip:E.drive.slip}),E.bogged=-12)):E.bogged>0&&(E.bogged=0),E.drive.hot&&E.spec.tLimit>0&&!E.wasHot&&l.push({t:D,k:"overheat",unit:E.u.id}),E.wasHot=E.drive.hot,E.drive.store<=0&&!E.driedOut&&(E.driedOut=!0,l.push({t:D,k:"dry",unit:E.u.id})),E.phase==="work"&&E.goal&&(E.work+=We,E.work>3)){const rt=i.sites[E.goal.id];rt.owner!==E.u.side&&rt.owner!==null&&E.goal.kind!=="hq"&&(rt.wrecked=2,l.push({t:D,k:"wreck",side:E.u.side,site:E.goal.id,from:E.u.id})),E.phase="home",E.path=wr(n,E.u.x,E.u.z,E.origin[0],E.origin[1],{climb:E.climb,hide:1.2,avoid:[]}),E.at=0}}E.cool-=We*E.u.gun;const V=E.target?Math.atan2(E.target.u.z-E.u.z,E.target.u.x-E.u.x):E.u.heading;E.turret+=jt(li(E.turret,V),-1.9*We,1.9*We);const k=E.order.do==="sneak"&&E.underFire<=0&&E.phase==="go";if(E.target&&d(E.target)&&E.cool<=0&&E.u.ammo>0&&!k&&Math.abs(li(E.turret,V))<.09){const H=E.target,G=Math.hypot(H.u.x-E.u.x,H.u.z-E.u.z);if(G<=E.w.range&&(E.w.indirect||x(E,H))){const Y=s.chance(b(E,H,G)),it=E.w.id==="mortar"?2.6+G/260:G/E.w.velocity,_t=E.w.id==="rail"&&E.u.design.drive==="electric"?.78:1;E.cool=E.w.reload*_t*s.range(.9,1.12),E.u.ammo--,E.seen=2.4,E.drive.tempK+=E.w.id==="cannon"?.7:E.w.id==="rail"?7:1;const Ot=Y?0:s.range(5,13)*(s.chance(.5)?1:-1),Z=V+Math.PI/2,rt=H.drive.speed*it,vt=H.u.x+Math.cos(H.u.heading)*rt+Math.cos(Z)*Ot,Et=H.u.z+Math.sin(H.u.heading)*rt+Math.sin(Z)*Ot;l.push({t:D,k:"fire",from:E.u.id,to:H.u.id,weapon:E.w.id,hit:Y,tof:it,x:E.u.x,z:E.u.z,tx:vt,tz:Et}),p.push({at:D+it,from:E,to:H,hit:Y,x:vt,z:Et})}}}for(let R=p.length-1;R>=0;R--){const E=p[R];if(!(E.at>D)&&(p.splice(R,1),E.hit&&d(E.to)?A(D,E.from,E.to,E.from.w.damage,E.from.w.indirect?"top":T(E.to,E.from.u.x,E.from.u.z)):(l.push({t:D,k:"miss",from:E.from.u.id,to:E.to.u.id,weapon:E.from.w.id,x:E.x,z:E.z}),E.to.underFire=Math.max(E.to.underFire,2)),E.from.w.splash>0))for(const V of _){if(V===E.to||!d(V)||V.u.side===E.from.u.side)continue;const k=Math.hypot(V.u.x-E.x,V.u.z-E.z);k<E.from.w.splash&&A(D,E.from,V,E.from.w.damage*.5*(1-k/E.from.w.splash),"top")}}if(L%2===0)for(let R=0;R<_.length;R++)for(let E=R+1;E<_.length;E++){const V=_[R],k=_[E];if(!d(V)||!d(k))continue;const H=k.u.x-V.u.x,G=k.u.z-V.u.z,Y=Math.hypot(H,G);if(Y>13||Y<.001)continue;const it=(13-Y)*.12;!V.u.fixed&&V.drive.speed>.3&&(V.u.x-=H/Y*it,V.u.z-=G/Y*it),!k.u.fixed&&k.drive.speed>.3&&(k.u.x+=H/Y*it,k.u.z+=G/Y*it)}if(L%5===0)for(const R of le){const E=[0,0];let V=!1;for(const Y of _)d(Y)&&(Math.hypot(Y.u.x-R.x,Y.u.z-R.z)>wx||(Y.u.fixed&&(V=!0),(Y.order.do!=="raid"||Y.u.fixed)&&E[Y.u.side]++));const k=i.sites[R.id],H=f[R.id],G=E[0]&&!E[1]?0:E[1]&&!E[0]?1:null;if(G===null||G===k.owner||R.kind==="hq"&&V){H.side=null,H.time=0;continue}H.side!==G&&(H.side=G,H.time=0),H.time+=We*5,H.time>=(R.kind==="hq"?6:Ex)&&(l.push({t:D,k:"capture",side:G,site:R.id,was:k.owner}),R.kind==="hq"&&(g=k.owner,g!==null&&l.push({t:D,k:"hqfall",side:g})),k.owner=G,H.side=null)}if(e&&D+1e-6>=P){P+=Do;for(const R of _)c.push(R.u.x,R.u.z,R.u.heading,R.drive.speed,R.drive.rpm,R.drive.load,R.drive.slip,R.drive.tempK,R.u.hp,R.turret,R.drive.gear,R.seen>0?1:0,R.drive.store,R.drive.hot?1:0)}}for(const L of _){L.u.store=L.drive.store,L.u.tempK=L.drive.tempK;const D=i.sides[Ji(L.u.side)].intel;d(L)?!L.u.fixed&&L.seen>0&&(D[L.u.id]=Qh(L.u,i.turn)):delete D[L.u.id]}const N=_.length?c.length/(_.length*_s):0;return{fallen:g,battle:{duration:Rc,unitIds:o.map(L=>L.id),units:h,frames:new Float32Array(c),frameCount:N,events:l}}}const Qh=(i,t)=>({id:i.id,name:i.design.name,weapon:i.design.weapon,drive:i.design.drive,x:i.x,z:i.z,health:i.hp/i.maxHp,turn:t});function Cx(i,t,e){const n=new Ii(i+":rocks"),s=[],r=(o,l,c)=>le.every(h=>Math.hypot(h.x-o,h.z-l)>(h.kind==="hq"?92:58)+c);let a=0;for(;s.length<e&&a++<e*8;){const o=n.range(-795,795),l=n.range(-795,795);if(n.next()<t.softAt(o,l)*.9)continue;const c=.9+7.5*Math.pow(n.next(),5.5);if(r(o,l,c)&&(s.push({x:o,z:l,r:c,tall:n.range(.55,1.05),turn:n.range(0,6.28),kind:n.int(3)}),c>4))for(let h=0;h<5&&s.length<e;h++){const u=n.range(0,6.28),f=c*n.range(1.1,3.2);s.push({x:o+Math.cos(u)*f,z:l+Math.sin(u)*f,r:c*n.range(.1,.3),tall:n.range(.6,1),turn:u,kind:n.int(3)})}}return s}function Px(i){const t=new Float32Array(i*i),e=(a,o,l,c)=>{const h=a/i,u=o/i,f=(g,m)=>Eo(g*l,m*l,c,4);return(f(h,u)*(1-h)+f(h-1,u)*h)*(1-u)+(f(h,u-1)*(1-h)+f(h-1,u-1)*h)*u};for(let a=0;a<i;a++)for(let o=0;o<i;o++)t[a*i+o]=e(o,a,16,5)*1.1+Math.max(0,e(o,a,42,9))*.9;const n=new Uint8Array(i*i*4),s=(a,o)=>t[(o+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let o=0;o<i;o++){const l=(a*i+o)*4;n[l]=127.5+Math.max(-1,Math.min(1,(s(o-1,a)-s(o+1,a))*2.6))*127,n[l+1]=127.5+Math.max(-1,Math.min(1,(s(o,a-1)-s(o,a+1))*2.6))*127,n[l+2]=127.5+Math.max(-1,Math.min(1,t[a*i+o]*1.3))*127,n[l+3]=127.5+Math.max(-1,Math.min(1,e(o,a,4,21)*2))*127}const r=new ji(n,i,i,un);return r.wrapS=r.wrapT=Ar,r.magFilter=Ee,r.minFilter=fi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}const Lx=`
uniform sampler2D uDetail;
uniform sampler2D uTracks;
uniform sampler2D uSight;
uniform float uSightOn;
uniform float uTrackTexel;
varying float vSoft;
varying vec3 vUp;
vec4 dA; vec4 dB; float gSteep; float gTrack; vec2 gTrackN; float gFade;
float band(float y, float fine) {
  return sin(y * 0.21) * 0.5 + sin(y * 0.55 + 1.7) * 0.34 + (sin(y * 1.31 + 0.4) * 0.26 + sin(y * 3.1 + 0.4) * 0.16) * fine;
}
`,Dx=`
  float gDist = distance(cameraPosition, vWorld);
  gFade = 1.0 - smoothstep(110.0, 620.0, gDist);
  dA = texture2D(uDetail, vWorld.xz / 19.0);
  dB = texture2D(uDetail, vWorld.zx / 143.0 + 0.37);
  vec4 dC = texture2D(uDetail, vWorld.xz / 900.0);
  vec3 upN = normalize(vUp);
  gSteep = 1.0 - upN.y;
  // On steep faces, lay the texture across the face instead of dropping it from above.
  if (gSteep > 0.05) {
    float wx = smoothstep(0.35, 0.65, abs(upN.x) / (abs(upN.x) + abs(upN.z)));
    vec4 face = mix(texture2D(uDetail, vWorld.xy / 23.0), texture2D(uDetail, vWorld.zy / 23.0), wx);
    dA = mix(dA, face, smoothstep(0.05, 0.16, gSteep));
  }
  float steep = smoothstep(0.045, 0.16, gSteep + (dB.b - 0.5) * 0.05);
  float vary = dC.a * 0.65 + dB.a * 0.35;
  vec3 dustC = mix(vec3(0.43, 0.195, 0.088), vec3(0.56, 0.30, 0.155), smoothstep(0.3, 0.72, vary));
  vec3 darkC = vec3(0.135, 0.078, 0.058);
  float strata = band(vWorld.y + (dB.b - 0.5) * 7.0 + dC.b * 26.0 + dC.a * 14.0, 1.0 - smoothstep(260.0, 1100.0, gDist));
  vec3 rockC = mix(vec3(0.21, 0.098, 0.056), vec3(0.55, 0.335, 0.205), smoothstep(-0.7, 0.8, strata));
  // Dark basalt sand gathers in long tongues between the dunes.
  float basalt = smoothstep(0.56, 0.74, dC.b * 0.6 + dB.a * 0.4 + vSoft * 0.12 - steep * 0.3);
  vec3 c = mix(dustC, darkC, basalt * 0.8);
  c = mix(c, rockC, steep * 0.92);
  c *= 0.74 + 0.52 * dA.b * mix(1.0, 0.8, steep);
  c *= 0.86 + 0.28 * dB.b;
  vec2 tuv = vWorld.xz / 1600.0 + 0.5;
  gTrack = 0.0; gTrackN = vec2(0.0);
  float burn = 0.0;
  if (tuv.x > 0.0 && tuv.y > 0.0 && tuv.x < 1.0 && tuv.y < 1.0) {
    vec4 tr = texture2D(uTracks, tuv);
    gTrack = tr.r; burn = tr.g;
    float tx = texture2D(uTracks, tuv + vec2(uTrackTexel, 0.0)).r;
    float tz = texture2D(uTracks, tuv + vec2(0.0, uTrackTexel)).r;
    gTrackN = vec2(tx - gTrack, tz - gTrack);
  }
  // Tracks are dark because the wheels turn over the bright dust on top, as real rover tracks do.
  c = mix(c, c * vec3(0.42, 0.40, 0.42), gTrack * 0.8);
  c = mix(c, vec3(0.035, 0.028, 0.026), burn * 0.85);
  diffuseColor.rgb = c;
`,Ix=`
  {
    vec3 up = normalize(vUp);
    vec2 tilt = (dA.rg - 0.5) * mix(0.4, 0.85, smoothstep(0.03, 0.15, gSteep)) * mix(0.2, 1.0, gFade);
    tilt += (dB.rg - 0.5) * mix(0.16, 0.42, gFade);
    // Wind ripples on soft ground.
    float along = vWorld.x * 0.82 + vWorld.z * 0.57 + (dB.b - 0.5) * 26.0 + (dA.a - 0.5) * 3.0;
    float w = 6.2831 / 6.4;
    float rip = cos(along * w) * smoothstep(0.35, 0.8, vSoft) * gFade * (1.0 - gTrack);
    tilt += vec2(0.82, 0.57) * rip * 0.34;
    tilt += gTrackN * 1.6;
    vec3 n = normalize(up + vec3(tilt.x, 0.0, tilt.y));
    normal = normalize((viewMatrix * vec4(n, 0.0)).xyz);
  }
`,Ux=`
  // Streamers of dust running low across the ground.
  {
    vec2 flow = vWorld.xz * vec2(0.0062, 0.0062);
    float drift = uTime * mix(0.010, 0.05, uDust);
    vec2 wd = vec2(0.82, 0.57);
    vec2 pr = vec2(dot(flow, wd), dot(flow, vec2(-wd.y, wd.x)) * 3.4);
    float s1 = texture2D(uDetail, pr * 0.55 - vec2(drift, 0.0)).a;
    float s2 = texture2D(uDetail, pr * 1.3 - vec2(drift * 2.2, 0.31)).b;
    float s = smoothstep(0.55, 0.95, s1 * 0.72 + s2 * 0.42);
    float amount = mix(0.10, 0.5, uDust) * s * smoothstep(20.0, 160.0, gDist);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.62, 0.36, 0.2) * (0.35 + 0.75 * shade.r), amount);
  }
  if (uSightOn > 0.001) {
    vec2 suv = vWorld.xz / 1600.0 + 0.5;
    float see = texture2D(uSight, suv).r;
    float edge = smoothstep(0.15, 0.5, see) * (1.0 - smoothstep(0.5, 0.85, see));
    vec3 lit = gl_FragColor.rgb * 1.16 + vec3(0.035, 0.05, 0.058);
    vec3 dim = gl_FragColor.rgb * vec3(0.44, 0.42, 0.45);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(dim, lit, smoothstep(0.25, 0.7, see)) + vec3(0.30, 0.42, 0.48) * edge * 0.35, uSightOn);
  }
`,Ca=2048;class Nx{constructor(t,e){this.shadeSize=t,this.rockCount=e,this.tracks=new Qe(Ca,Ca,{format:jn,type:$e,depthBuffer:!1,minFilter:Ee}),this.sight=new ji(new Uint8Array(16384),128,128,Hr),this.sight.magFilter=this.sight.minFilter=Ee,this.uniforms={uDetail:{value:Px(256)},uTracks:{value:this.tracks.texture},uTrackTexel:{value:1/Ca},uSight:{value:this.sight},uSightOn:{value:0}},this.mat=Ps(new Ir,{key:"ground",uniforms:this.uniforms,vertexHead:"attribute float soft; varying float vSoft; varying vec3 vUp;",vertexBody:"vSoft = soft; vUp = normal;",head:Lx,color:Dx,normal:Ix,final:Ux}),this.rockMat=Ps(new Ir({vertexColors:!0,flatShading:!0}),{key:"rock",uniforms:{uDetail:this.uniforms.uDetail},head:"uniform sampler2D uDetail;",color:`{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * 0.7) / 7.0); diffuseColor.rgb *= 0.6 + 0.8 * g.b;
        float top = smoothstep(0.2, 0.9, normalize(cross(dFdx(vWorld), dFdy(vWorld))).y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.235, 0.115), top * 0.6); }`,normal:"{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * vec2(0.7, -0.6)) / 9.0); vec2 t = (g.rg - 0.5) * 1.1; normal = normalize(normal + (viewMatrix * vec4(t.x, 0.0, t.y, 0.0)).xyz); }"}),this.worker.onmessage=r=>{if(r.data.id!==this.bakeId)return;const{data:a,size:o}=r.data,l=new ji(a,o,o,jn);l.magFilter=l.minFilter=Ee,l.needsUpdate=!0,xe.uShade.value?.dispose(),xe.uShade.value=l,xe.uHasShade.value=1,this.waiting.splice(0).forEach(c=>c(!0))};const n=new zn(1,1).rotateX(-Math.PI/2),s=new Be({side:cn,transparent:!0,depthTest:!1,depthWrite:!1,blending:Vc,blendEquation:Wc,blendSrc:Ia,blendDst:Ia,vertexShader:"varying vec2 vUv; varying vec3 vC; void main(){ vUv = uv; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; varying vec3 vC; void main(){ vec2 p = abs(vUv-0.5)*2.0;
        float sq = smoothstep(1.0,0.7,p.y) * smoothstep(1.0, 0.8, p.x); float ro = smoothstep(1.0,0.15,length(p));
        gl_FragColor = vec4(vC.r*sq, vC.g*ro, 0.0, 1.0); }`});this.stamps=new pi(n,s,512),this.stamps.setColorAt(0,new Dt),this.stamps.frustumCulled=!1,this.stampScene.add(this.stamps),this.stampCam.position.set(0,5,0),this.stampCam.up.set(0,0,1),this.stampCam.lookAt(0,0,0),this.stampCam.left=ne,this.stampCam.right=-ne,this.stampCam.updateProjectionMatrix()}shadeSize;group=new Zn;terrain;seed="";inner;outer;rocks=[];mat;rockMat;worker=new Worker(new URL(""+new URL("bake.worker-C9f4jreA.js",import.meta.url).href,import.meta.url),{type:"module"});bakeId=0;waiting=[];tracks;stampScene=new So;stampCam=new Gr(-ne,ne,ne,-ne,-10,10);stamps;stampCount=0;wiped=!1;sight;uniforms;rockCount;load(t){if(t!==this.seed){this.seed=t,this.terrain=Bh(t),this.wiped=!1;for(const e of[this.inner,this.outer,...this.rocks])e&&(this.group.remove(e),e.geometry.dispose());this.rocks=[],this.buildInner(),this.buildOuter(),this.buildRocks()}}buildInner(){const t=this.terrain,e=new zn(wi,wi,Pe-1,Pe-1).rotateX(-Math.PI/2),n=e.attributes.position,s=e.attributes.normal,r=new Float32Array(n.count),a=new O;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getZ(o);n.setY(o,t.at(l,c)),a.set(t.raw(l-ln,c)-t.raw(l+ln,c),2*ln,t.raw(l,c-ln)-t.raw(l,c+ln)).normalize(),s.setXYZ(o,a.x,a.y,a.z),r[o]=t.softAt(l,c)}e.setAttribute("soft",new On(r,1)),e.deleteAttribute("uv"),e.computeBoundingSphere(),this.inner=new Me(e,this.mat),this.inner.receiveShadow=!0,this.group.add(this.inner)}buildOuter(){const t=this.terrain,e=224,n=22,s=[],r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const u=h/e*Math.PI*2,f=Math.cos(u),g=Math.sin(u),m=(ne-5)/Math.max(Math.abs(f),Math.abs(g)),_=c/n,d=m+(5200-m)*Math.pow(_,2.3),p=f*d,v=g*d,T=14+_*60;s.push(p,t.raw(p,v)-(c===0?1.2:0),v);const w=new O(t.raw(p-T,v)-t.raw(p+T,v),2*T,t.raw(p,v-T)-t.raw(p,v+T)).normalize();if(r.push(w.x,w.y,w.z),a.push(.2),c<n&&h<e){const A=c*(e+1)+h;o.push(A,A+1,A+e+1,A+1,A+e+2,A+e+1)}}const l=new Te;l.setAttribute("position",new $t(s,3)),l.setAttribute("normal",new $t(r,3)),l.setAttribute("soft",new $t(a,1)),l.setIndex(o),this.outer=new Me(l,this.mat),this.outer.frustumCulled=!1,this.group.add(this.outer)}buildRocks(){const t=Cx(this.seed,this.terrain,this.rockCount),e=new Ht,n=new dn,s=new O(0,1,0),r=new Dt;for(let a=0;a<3;a++)for(const o of[!1,!0]){const l=t.filter(u=>u.kind===a&&u.r>4===o);if(!l.length)continue;const c=Fx(a+(o?2:0),o?2:0),h=new pi(c,this.rockMat,l.length);l.forEach((u,f)=>{n.setFromAxisAngle(s,u.turn),e.compose(new O(u.x,this.terrain.at(u.x,u.z)-u.r*.12,u.z),n,new O(u.r,u.r*u.tall,u.r*.86)),h.setMatrixAt(f,e);const g=.75+.5*(Fr(u.x*.4,u.z*.4,3)*.5+.5);h.setColorAt(f,r.setRGB(.3*g,.165*g,.108*g))}),h.receiveShadow=!0,h.computeBoundingSphere(),this.rocks.push(h),this.group.add(h)}}bake(){const t=xe.uSunDir.value,e={id:++this.bakeId,seed:this.seed,sun:[t.x,t.y,t.z],size:this.shadeSize,rocks:this.rockCount};return this.worker.postMessage(e),new Promise(n=>this.waiting.push(n))}stamp(t,e,n,s,r,a,o=0){if(this.stampCount>=512)return;const l=new Ht().makeRotationY(-n);l.scale(new O(s,1,r)),l.setPosition(t,0,e),this.stamps.setMatrixAt(this.stampCount,l),this.stamps.setColorAt(this.stampCount,new Dt(a,o,0)),this.stampCount++}flushStamps(t){if(this.wiped&&!this.stampCount)return;const e=t.getRenderTarget(),n=t.autoClear;t.setRenderTarget(this.tracks),t.autoClear=!1,this.wiped||(t.setClearColor(0,1),t.clear(!0,!1,!1),this.wiped=!0),this.stampCount&&(this.stamps.count=this.stampCount,this.stamps.instanceMatrix.needsUpdate=!0,this.stamps.instanceColor.needsUpdate=!0,t.render(this.stampScene,this.stampCam)),this.stampCount=0,t.setRenderTarget(e),t.autoClear=n}showSight(t){if(!t){this.uniforms.uSightOn.value=0;return}const e=this.sight.image.data,n=128,s=this.terrain;for(let r=0;r<n;r++)for(let a=0;a<n;a++){const o=(a+.5)/n*wi-ne,l=(r+.5)/n*wi-ne,c=Math.hypot(o-t.x,l-t.z);e[r*n+a]=c<t.range&&s.sees(t.x,t.z,t.eye,o,l,3)?255:0}this.sight.needsUpdate=!0,this.uniforms.uSightOn.value=1}dispose(){this.worker.terminate()}}function Fx(i,t){const e=new el(1,t),n=e.attributes.position,s=new O,r=new Ii(`rock${i}`),a=Array.from({length:t?11:4},()=>{const o=r.range(0,6.283),l=r.range(-.35,.95),c=Math.sqrt(1-l*l);return{n:new O(Math.cos(o)*c,l,Math.sin(o)*c),d:r.range(.58,.86)}});for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o),s.multiplyScalar(1+.24*Fr(s.x*1.7+i*9,s.y*1.7+s.z*2.1,40+i));for(const l of a){const c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.93)}t&&s.multiplyScalar(1+.05*Fr(s.x*6+i,s.y*6+s.z*5,70+i)),n.setXYZ(o,s.x,s.y,s.z)}return e.setAttribute("color",new On(new Float32Array(n.count*3).fill(1),3)),e.deleteAttribute("uv"),e.computeVertexNormals(),e}const Ox=`
attribute vec4 aPos;   // xyz, size
attribute vec4 aLook;  // rgb, alpha
attribute vec2 aKind;  // spin, brightness (above 0 shines by itself)
varying vec2 vUv; varying vec4 vLook; varying float vShine; varying vec3 vWorld2; varying vec2 vSunSide;
void main(){
  vUv = uv; vLook = aLook; vShine = aKind.y; vWorld2 = aPos.xyz;
  vec4 mv = viewMatrix * vec4(aPos.xyz, 1.0);
  float c = cos(aKind.x), s = sin(aKind.x);
  vec2 q = mat2(c, s, -s, c) * position.xy * aPos.w;
  vec3 sunView = (viewMatrix * vec4(uSunDir, 0.0)).xyz;
  vSunSide = sunView.xy;
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}`,Bx=`
uniform sampler2D uPuff;
varying vec2 vUv; varying vec4 vLook; varying float vShine; varying vec3 vWorld2; varying vec2 vSunSide;
void main(){
  vec4 p = texture2D(uPuff, vUv);
  float a = p.a * vLook.a;
  if (a < 0.004) discard;
  vec2 d = (vUv - 0.5) * 2.0;
  float side = 0.55 + 0.45 * dot(d, normalize(vSunSide + 1e-4)) + (p.r - 0.5) * 0.9;
  vec3 look = normalize(vWorld2 - cameraPosition);
  float through = pow(max(dot(look, uSunDir), 0.0), 5.0);
  vec3 light = uSunCol * (0.16 + 0.34 * clamp(side, 0.0, 1.2) + 0.7 * through) + skyColor(vec3(0.0, 0.7, 0.7)) * 0.7;
  vec3 c = mix(vLook.rgb * light, vLook.rgb * vShine * (0.6 + p.r), step(0.001, vShine));
  if (vShine < 0.001) c = throughAir(c, cameraPosition, vWorld2);
  gl_FragColor = vec4(c, a);
}`;function jh(){const t=new Uint8Array(16384),e=(s,r)=>{let a=0;for(let o=1;o<=4;o++){const l=2**o*1.4;a+=Math.sin(s*l*3.1+Math.cos(r*l*2.7+o)*1.7)*Math.cos(r*l*2.9+Math.sin(s*l*2.3+o*2)*1.5)/2**(o-1)}return a};for(let s=0;s<64;s++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,o=(s+.5)/64*2-1,l=e(a,o),c=Math.hypot(a,o)+l*.13,h=Math.max(0,Math.min(1,(1-c)*1.5)),u=(s*64+r)*4;t[u]=t[u+1]=t[u+2]=Math.max(0,Math.min(255,128+l*60)),t[u+3]=h*h*(3-2*h)*255}const n=new ji(t,64,64,un);return n.magFilter=Ee,n.minFilter=fi,n.generateMipmaps=!0,n.needsUpdate=!0,n}class kx{constructor(t){this.max=t;const e=new zn(1,1);this.geo=new Id,this.geo.index=e.index,this.geo.setAttribute("position",e.attributes.position),this.geo.setAttribute("uv",e.attributes.uv);const n=r=>{const a=new yo(new Float32Array(t*r),r);return a.setUsage(Wu),a};this.geo.setAttribute("aPos",this.pos=n(4)),this.geo.setAttribute("aLook",this.look=n(4)),this.geo.setAttribute("aKind",this.kind=n(2));const s=new Be({transparent:!0,depthWrite:!1,uniforms:{...xe,uPuff:{value:jh()}},vertexShader:`uniform vec3 uSunDir;
`+Ox,fragmentShader:Xr+Bx});this.mesh=new Me(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.group.add(this.mesh),this.boltMesh=new pi(new Di(1,1,1),new Zo({transparent:!0,blending:Tr,depthWrite:!1}),48),this.boltMesh.setColorAt(0,new Dt),this.boltMesh.frustumCulled=!1,this.boltMesh.renderOrder=6,this.group.add(this.boltMesh)}max;group=new Zn;live=[];mesh;geo;pos;look;kind;order=[];bolts=[];boltMesh;add(t){this.live.length>=this.max&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:1,shine:0,drag:.6,gravity:0,...t,age:0,spin:Math.random()*6.28,turn:(Math.random()-.5)*.5})}bolt(t,e,n,s,r){this.bolts.length>=48&&this.bolts.shift(),this.bolts.push({a:t.clone(),b:e.clone(),w:n,age:0,life:s,col:r})}clear(){this.live.length=0,this.bolts.length=0}get count(){return this.live.length}update(t,e){const n=1.6+7*xe.uDust.value;let s=0;for(const m of this.live){if(m.age+=t,m.age>=m.life)continue;const _=Math.exp(-m.drag*t);m.vx=m.vx*_+n*.82*(1-_),m.vz=m.vz*_+n*.57*(1-_),m.vy=m.vy*_-m.gravity*t,m.x+=m.vx*t,m.y+=m.vy*t,m.z+=m.vz*t,m.size+=m.grow*t,m.spin+=m.turn*t,this.live[s++]=m}this.live.length=s;const r=e.position;this.order.length=0;for(const m of this.live)this.order.push({l:m,d:(m.x-r.x)**2+(m.y-r.y)**2+(m.z-r.z)**2});this.order.sort((m,_)=>_.d-m.d);const a=this.pos.array,o=this.look.array,l=this.kind.array;this.order.forEach(({l:m},_)=>{const d=m.age/m.life,p=Math.min(1,d*9)*(1-d)**1.3;a.set([m.x,m.y,m.z,m.size],_*4),o.set([m.color[0],m.color[1],m.color[2],m.alpha*p],_*4),l.set([m.spin,m.shine*(1-d)],_*2)}),this.geo.instanceCount=this.live.length;for(const m of[this.pos,this.look,this.kind])m.clearUpdateRanges(),m.addUpdateRange(0,this.live.length*m.itemSize),m.needsUpdate=!0;const c=new Ht,h=new dn,u=new O,f=new O(1,0,0),g=new Dt;this.bolts=this.bolts.filter(m=>(m.age+=t)<m.life),this.bolts.forEach((m,_)=>{u.copy(m.b).sub(m.a);const d=u.length();h.setFromUnitVectors(f,u.normalize());const p=1-m.age/m.life;c.compose(m.a.clone().add(m.b).multiplyScalar(.5),h,new O(d,m.w*(.4+p),m.w*(.4+p))),this.boltMesh.setMatrixAt(_,c),this.boltMesh.setColorAt(_,g.copy(m.col).multiplyScalar(p*p))}),this.boltMesh.count=this.bolts.length,this.boltMesh.visible=this.bolts.length>0,this.boltMesh.instanceMatrix.needsUpdate=!0,this.boltMesh.instanceColor&&(this.boltMesh.instanceColor.needsUpdate=!0)}wheelDust(t,e,n,s,r,a,o){const l=2+a*2.6;this.add({x:t+(Math.random()-.5)*3,y:e+.6,z:n+(Math.random()-.5)*3,vx:s*.25+(Math.random()-.5)*2,vy:1.2+Math.random()*2.2*a,vz:r*.25+(Math.random()-.5)*2,size:l,grow:3.4+a*3.4,life:2.6+Math.random()*2.6,color:[.52,.285,.15],alpha:(.12+.24*a)*(.6+.6*o),drag:1,gravity:.12})}flash(t,e,n,s){this.add({x:t.x,y:t.y,z:t.z,vx:e*6,vz:n*6,size:3.2*s,grow:22*s,life:.13,color:[1,.72,.38],alpha:1,shine:14*s,drag:0});for(let r=0;r<3*s;r++)this.add({x:t.x,y:t.y,z:t.z,vx:e*(6+Math.random()*14),vy:Math.random()*2,vz:n*(6+Math.random()*14),size:1.6*s,grow:5,life:1.1+Math.random(),color:[.4,.33,.28],alpha:.3,drag:2})}impact(t,e,n,s,r){if(r){this.add({x:t,y:e+2.5,z:n,size:3*s,grow:16,life:.16,color:[1,.8,.5],alpha:1,shine:12*s,drag:0});for(let a=0;a<7*s;a++)this.add({x:t,y:e+2.5,z:n,vx:(Math.random()-.5)*26,vy:3+Math.random()*14,vz:(Math.random()-.5)*26,size:.55,grow:-.3,life:.6+Math.random()*.7,color:[1,.55,.2],alpha:1,shine:9,drag:.2,gravity:11})}for(let a=0;a<6*s;a++)this.add({x:t+(Math.random()-.5)*2,y:e+.5,z:n+(Math.random()-.5)*2,vx:(Math.random()-.5)*7,vy:4+Math.random()*10*s,vz:(Math.random()-.5)*7,size:2,grow:4.5,life:1.6+Math.random()*1.6,color:[.42,.22,.12],alpha:.42,drag:.8,gravity:3.71})}explosion(t,e,n){this.add({x:t,y:e+3,z:n,size:12,grow:80,life:.22,color:[1,.82,.55],alpha:1,shine:22,drag:0});for(let s=0;s<16;s++){const r=Math.random()*6.28,a=3+Math.random()*11;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:4+Math.random()*11,vz:Math.sin(r)*a,size:4,grow:8,life:.5+Math.random()*.7,color:[1,.42,.12],alpha:.9,shine:7,drag:1.7})}for(let s=0;s<30;s++){const r=Math.random()*6.28,a=8+Math.random()*24;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:8+Math.random()*22,vz:Math.sin(r)*a,size:.7+Math.random(),grow:-.2,life:1.5+Math.random()*1.8,color:[1,.5,.16],alpha:1,shine:7,drag:.1,gravity:9})}for(let s=0;s<26;s++){const r=s/26*6.28;this.add({x:t,y:e+1,z:n,vx:Math.cos(r)*25,vy:1.4,vz:Math.sin(r)*25,size:5,grow:8,life:2.4+Math.random(),color:[.5,.275,.15],alpha:.42,drag:1.5})}for(let s=0;s<14;s++)this.smoke(t,e+2+s*1.4,n,1.5)}smoke(t,e,n,s){this.add({x:t+(Math.random()-.5)*2,y:e,z:n+(Math.random()-.5)*2,vx:.4,vy:4+Math.random()*3*s,vz:.3,size:2.6*s,grow:3.2*s,life:5+Math.random()*4,color:[.055,.047,.044],alpha:.62,drag:.45})}steam(t,e,n,s){this.add({x:t,y:e,z:n,vx:(Math.random()-.5)*3,vy:3+Math.random()*3,vz:(Math.random()-.5)*3,size:1.3*s,grow:4*s,life:1.6+Math.random(),color:[.75,.78,.8],alpha:.32,drag:.7})}}class zx{mesh;seeds=[];mat;constructor(t){this.mat=new Be({transparent:!0,depthWrite:!1,side:cn,uniforms:{...xe,uPuff:{value:jh()},uAmount:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 c = modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
        vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); vec4 mv = viewMatrix * c; mv.xy += position.xy * s; vP = c.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`${Xr} uniform sampler2D uPuff; uniform float uAmount; varying vec2 vUv; varying vec3 vP;
        void main(){ float a = texture2D(uPuff, vUv).a; float near = smoothstep(25.0, 130.0, distance(vP, cameraPosition));
          vec3 l = normalize(vP - cameraPosition); float mu = pow(max(dot(l, uSunDir), 0.0), 4.0);
          vec3 c = vec3(0.50, 0.285, 0.155) * (0.7 + 1.5 * mu);
          gl_FragColor = vec4(throughAir(c, cameraPosition, vP), a * near * uAmount); }`}),this.mesh=new pi(new zn(1,1),this.mat,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4;for(let e=0;e<t;e++)this.seeds.push([Math.random()*1900,Math.random()*1900-950,90+Math.random()*170,Math.random()])}update(t){const e=xe.uDust.value;this.mat.uniforms.uAmount.value=.035+.24*e*e;const n=xe.uTime.value,s=new Ht;this.seeds.forEach(([r,a,o,l],c)=>{const h=(r+n*(5+26*e)*(.7+l*.6))%1900-950,u=h*.82-a*.57,f=h*.57+a*.82;s.makeScale(o*1.7,o*(.28+.4*e),1),s.setPosition(u,t(u,f)+o*.12,f),this.mesh.setMatrixAt(c,s)}),this.mesh.instanceMatrix.needsUpdate=!0}}class ns{pos=[];nor=[];col=[];glow=[];m=new Ht;stack=[];push(t=0,e=0,n=0,s=0,r=0,a=0){return this.stack.push(this.m.clone()),this.m.multiply(new Ht().compose(new O(t,e,n),new dn().setFromEuler(new En(s,r,a)),new O(1,1,1))),this}pop(){return this.m=this.stack.pop(),this}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=0){const h=t.index?t.toNonIndexed():t,u=this.m.clone().multiply(new Ht().compose(new O(n,s,r),new dn().setFromEuler(new En(a,o,l)),new O(1,1,1))),f=new Ft().getNormalMatrix(u),g=h.attributes.position,m=h.attributes.normal,_=new O;for(let d=0;d<g.count;d++)_.fromBufferAttribute(g,d).applyMatrix4(u),this.pos.push(_.x,_.y,_.z),_.fromBufferAttribute(m,d).applyMatrix3(f).normalize(),this.nor.push(_.x,_.y,_.z),this.col.push(...e),this.glow.push(c);return this}box(t,e,n,s,r=0,a=0,o=0,l=0,c=0,h=0,u=0,f){return this.add(f===void 0&&Math.min(t,e,n)<.13?new Di(t,e,n):Hx(t,e,n,f??Math.min(t,e,n)*.14),s,r,a,o,l,c,h,u)}tube(t,e,n,s,r=0,a=0,o=0,l="y",c=14,h=0){const u=new Ci(e,t,n,c,1);return this.add(u,s,r,a,o,l==="z"?Math.PI/2:0,0,l==="x"?-Math.PI/2:0,h)}capsule(t,e,n,s=0,r=0,a=0,o="x",l=14){return this.add(new Qo(t,e,4,l),n,s,r,a,o==="z"?Math.PI/2:0,0,o==="x"?-Math.PI/2:0)}strut(t,e,n,s,r=6){const a=new O(...t),o=new O(...e),l=a.distanceTo(o),c=new Ci(n,n,l,r,1,!0);c.applyQuaternion(new dn().setFromUnitVectors(new O(0,1,0),o.clone().sub(a).normalize()));const h=a.add(o).multiplyScalar(.5);return this.add(c,s,h.x,h.y,h.z)}geometry(){const t=new Te;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("normal",new $t(this.nor,3)),t.setAttribute("color",new $t(this.col,3)),t.setAttribute("glow",new $t(this.glow,1)),t.computeBoundingSphere(),t}}function Hx(i,t,e,n){const s=i/2,r=t/2,a=e/2;n=Math.min(n,s*.98,r*.98,a*.98);const o=[],l=(h,u,f,g)=>{const m=new O().crossVectors(new O(u[0]-h[0],u[1]-h[1],u[2]-h[2]),new O(f[0]-h[0],f[1]-h[1],f[2]-h[2])),_=new O((h[0]+f[0])/2,(h[1]+f[1])/2,(h[2]+f[2])/2);m.dot(_)<0?o.push(...h,...f,...u,...h,...g,...f):o.push(...h,...u,...f,...h,...f,...g)};for(const h of[1,-1]){l([h*s,r-n,a-n],[h*s,-r+n,a-n],[h*s,-r+n,-a+n],[h*s,r-n,-a+n]),l([s-n,h*r,a-n],[-s+n,h*r,a-n],[-s+n,h*r,-a+n],[s-n,h*r,-a+n]),l([s-n,r-n,h*a],[-s+n,r-n,h*a],[-s+n,-r+n,h*a],[s-n,-r+n,h*a]);for(const u of[1,-1]){l([h*s,u*(r-n),a-n],[h*(s-n),u*r,a-n],[h*(s-n),u*r,-a+n],[h*s,u*(r-n),-a+n]),l([h*s,r-n,u*(a-n)],[h*(s-n),r-n,u*a],[h*(s-n),-r+n,u*a],[h*s,-r+n,u*(a-n)]),l([s-n,h*r,u*(a-n)],[s-n,h*(r-n),u*a],[-s+n,h*(r-n),u*a],[-s+n,h*r,u*(a-n)]);for(const f of[1,-1]){const g=[h*s,u*(r-n),f*(a-n)],m=[h*(s-n),u*r,f*(a-n)],_=[h*(s-n),u*(r-n),f*a];l(g,m,_,_)}}}const c=new Te;return c.setAttribute("position",new $t(o,3)),c.computeVertexNormals(),c}const Dn=[.52,.49,.44],ci=[.09,.09,.1],re=[.27,.27,.28],tu=[.028,.04,.085],vs=[.3,.12,.05],hi=[1,.74,.42],Uo=[.62,.68,.72];function Gx(i,t){const e=new ns,n=new Ii("build:"+i.id),s=(a,o)=>t.at(i.x+a,i.z+o),r=(a,o,l=0)=>e.push(i.x+a,s(a,o),i.z+o,0,l,0);if(i.kind==="ice"){r(0,0,n.range(0,6));for(const[a,o]of[[4,4],[-4,4],[4,-4],[-4,-4]])e.strut([a,0,o],[a*.25,19,o*.25],.28,re),e.strut([a,0,o],[-a*.62,7.4,o*.62],.13,re),e.strut([a*.62,7.4,o*.62],[-a*.35,14,o*.35],.12,re);e.box(3,1.4,3,vs,0,19.4,0),e.tube(.35,.35,19,ci,0,9.5,0,"y",10),e.box(6.5,2.6,5,Dn,8.5,1.3,0),e.box(1.8,.9,.1,hi,8.5,1.5,2.52,0,0,0,1),e.pop();for(const a of[0,1,2])r(-13+a*1.2,-9+a*7.2),e.capsule(2.1,5,a===1?Uo:Dn,0,2.4,0,"x",16),e.box(5.4,.6,3,ci,0,.3,0),e.pop();r(9,14),e.add(new jo(6,3.6,11),Uo,0,1.4,0),e.pop()}else if(i.kind==="solar"){for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){if(a===0&&o===0)continue;const l=o*13,c=a*10.5;if(!(Math.hypot(l,c)>33)){r(l,c,.5),e.strut([0,0,0],[0,2.4,0],.2,re),e.box(9.6,.14,5,tu,0,3,0,.42),e.box(9.9,.08,.12,re,0,3.06,0,.42);for(const h of[-1,1])e.box(9.9,.2,.12,[.45,.44,.42],0,3-h*1.02,h*2.28,.42);e.pop()}}r(0,0),e.box(5,3,4,Dn,0,1.5,0),e.box(1.6,.8,.1,hi,0,1.8,2.02,0,0,0,1),e.pop()}else if(i.kind==="ridge"){r(0,0,.7);for(const a of[0,2.09,4.19])e.strut([Math.cos(a)*3.6,0,Math.sin(a)*3.6],[Math.cos(a)*.5,17,Math.sin(a)*.5],.2,re);for(const a of[5,10,14])for(const o of[0,2.09,4.19]){const l=1-a/19.8;e.strut([Math.cos(o)*3.6*l,a,Math.sin(o)*3.6*l],[Math.cos(o+2.09)*3.6*l,a,Math.sin(o+2.09)*3.6*l],.09,re)}e.box(5.6,1.9,.5,Dn,0,18.6,.3);for(let a=-2;a<=2;a++)e.box(.8,1.5,.1,ci,a*1.05,18.6,.6);e.box(4.4,2.3,3.4,Dn,6,1.15,0),e.box(1.4,.7,.1,hi,6,1.4,1.72,0,0,0,1),e.pop()}else if(i.kind==="relay"){r(0,0,.5),e.tube(3.4,2.2,13,Dn,0,6.5,0,"y",18),e.box(6,3,4,re,0,13.6,0),e.push(0,15.5,0,0,0,-.72);const a=[];for(let l=0;l<=9;l++)a.push(new At(.01+l*1.62,(l*1.62)**2*.031));e.add(new Rs(a,40),[.56,.54,.49],0,2,0);const o=a.map(l=>new At(l.x,l.y-.35)).reverse();e.add(new Rs(o,40),[.26,.25,.24],0,2,0);for(let l=0;l<4;l++){const c=l*1.571;e.strut([Math.cos(c)*12,6.6,Math.sin(c)*12],[0,15,0],.16,re)}e.tube(.9,.6,1.8,ci,0,14.6,0,"y",12),e.pop(),e.box(9,3.2,6,Dn,-13,1.6,5),e.box(3,.9,.1,hi,-13,1.9,8.03,0,0,0,1),e.pop();for(const[l,c,h]of[[20,-16,24],[-20,-18,16]]){r(l,c),e.tube(.35,.16,h,re,0,h/2,0,"y",8);for(let u=1;u<4;u++)e.box(3.2-u*.5,.14,.14,re,0,h*(.5+u*.14),0,0,u);e.pop()}}else Vx(e,i,s,r);return e.geometry()}const Er=i=>i.x<0?[-44,30]:[44,-30];function Vx(i,t,e,n){const s=t.x<0?1:-1;for(let o=0;o<3;o++){n(-22*s,(-24+o*15)*s,.12*o),i.capsule(4.6,15,Dn,0,3.1,0,"x",20);for(const l of[-5,0,5])i.tube(4.72,4.72,.5,re,l,3.1,0,"x",20);for(const l of[-7.4,-2.5,2.5,7.4])i.box(1.5,.8,.2,hi,l,4.4,4.44*s,-.3*s,0,0,1);i.pop()}n(-4*s,-30*s),i.add(new Cs(8.5,28,10,0,6.2832,0,1.45),[.44,.42,.39],0,0,0);for(let o=0;o<9;o++){const l=o/9*6.283;i.box(1.6,1,.2,hi,Math.cos(l)*7.9,2.9,Math.sin(l)*7.9,0,Math.PI/2-l,0,1)}i.pop(),n(-54*s,-6*s),i.tube(2.2,1.6,5,re,0,2.5,0,"y",16);for(let o=0;o<10;o++){const l=o/10*Math.PI*2;i.box(6.6,3.6,.14,[.6,.59,.56],Math.cos(l)*5.4,4.2,Math.sin(l)*5.4,0,-l,0)}i.pop(),n(16*s,34*s,.3),i.tube(1.5,1.5,14,Dn,0,7,0,"y",16);for(const o of[3,6,9,12])i.tube(1.75,1.75,.4,re,0,o,0,"y",16);i.tube(1,1,10,[.42,.18,.08],4.2,5,0,"y",14),i.strut([0,13,0],[4.2,10.3,0],.22,re),i.strut([4.2,1,0],[10,2.4,0],.22,re);for(const[o,l,c]of[[11,0,[.62,.62,.6]],[18,1,[.62,.62,.6]],[14,7,Uo]]){i.add(new Cs(3,18,12),c,o,4,l);for(const h of[0,2.1,4.2])i.strut([o+Math.cos(h)*2.4,0,l+Math.sin(h)*2.4],[o+Math.cos(h)*2.2,3.4,l+Math.sin(h)*2.2],.16,re)}i.box(.3,.3,.3,hi,0,14.4,0,0,0,0,1),i.pop(),n(30*s,-22*s,s>0?0:Math.PI),i.box(18,7,14,Dn,0,3.5,0,0,0,0,0,1.2),i.box(.2,4.6,8.4,hi,9.05,2.5,0,0,0,0,.75);for(let o=-3;o<=3;o++)i.box(.3,4.8,.18,ci,9.1,2.5,o*1.3);i.box(15,.5,11,re,0,7.1,0),i.pop();for(let o=0;o<6;o++)n((-8+o*9)*s,54*s,.4),i.strut([0,0,0],[0,2,0],.18,re),i.box(7,.12,4.2,tu,0,2.6,0,.42),i.pop();const[r,a]=Er(t);n(r,a),i.tube(10,9,1,re,0,.3,0,"y",24);for(const[o,l]of[[-6,-2],[-6,2],[-9,-2],[-9,2]])i.strut([o,0,l],[o,24,l],.2,vs);for(let o=3;o<24;o+=3.5)i.strut([-6,o,-2],[-9,o+3.5,2],.09,vs,4),i.strut([-9,o,-2],[-6,o+3.5,2],.09,vs,4);i.box(5,.5,2.4,vs,-4.4,18,0),i.pop()}function Wx(){const i=new ns,t=[.66,.65,.62];i.tube(2,2,15,t,0,9.5,0,"y",24),i.tube(2.03,2.03,1.2,ci,0,9,0,"y",24);const e=Array.from({length:11},(n,s)=>new At(2*Math.sqrt(Math.max(0,1-(s/10)**1.9))+(s===10?.02:0),s/10*6.2));i.add(new Rs(e,24),t,0,17,0),i.tube(2.03,2.03,.18,re,0,17,0,"y",24),i.tube(2.03,2.03,.18,re,0,13.6,0,"y",24),i.tube(2.03,2.03,.18,re,0,5.4,0,"y",24),i.add(new Ci(2.05,2.05,12.4,14,1,!0,.4,Math.PI),[.13,.13,.14],0,11,0),i.box(.5,11,.34,re,-2.05,10.6,.2);for(const n of[1,-1])i.box(1.5,2.6,.22,ci,0,17.6,n*2.15);i.tube(1.2,.7,1.7,ci,0,1.2,0,"y",16);for(let n=0;n<4;n++){const s=n*1.571+.785;i.strut([Math.cos(s)*1.8,4,Math.sin(s)*1.8],[Math.cos(s)*3.8,0,Math.sin(s)*3.8],.22,re)}return i.geometry()}function Xx(){const i=new ns;return i.tube(.3,.16,26,re,0,13,0,"y",7),i.tube(.75,.75,1.8,[1,1,1],0,26.4,0,"y",10,1),i.geometry()}const qx=[{hull:[.6,.575,.52],dark:[.115,.12,.13],stripe:[.1,.27,.4]},{hull:[.085,.088,.095],dark:[.045,.045,.05],stripe:[.62,.115,.035]}],Oe=[.3,.3,.31],ms=[.45,.19,.08],Pc=[.72,.72,.7],$x=[.62,.38,.09],Yx=[.05,.048,.047],Lc=[.03,.06,.08],dr=new Map;function eu(i,t){const e=t+JSON.stringify({...i,name:""}),n=dr.get(e);if(n)return n;const s=qx[t],r=i.tireR,a=i.tireW,o=r+.42,l=1.02+a/2,c=[],h=(d,p,v)=>{const T=new ns;v(T),c.push({name:d,geo:T.geometry(),explode:p})};if(h("chassis",[0,0,0],d=>{d.box(3.5,.24,1.1,s.dark,0,o-.05,0);for(const p of[1,-1]){d.box(3.3,.14,.16,Oe,0,o-.12,p*.56),d.strut([1.42,r,p*(l-a/2-.08)],[.35,o+.02,p*.66],.07,Oe),d.strut([.35,o+.02,p*.66],[-.72,r+.24,p*(l-a/2-.1)],.075,Oe),d.strut([-.72,r+.24,p*(l-a/2-.1)],[0,r,p*(l-a/2-.08)],.06,Oe),d.strut([-.72,r+.24,p*(l-a/2-.1)],[-1.42,r,p*(l-a/2-.08)],.06,Oe),d.tube(.12,.12,.2,s.dark,.35,o+.02,p*.68,"z",10);for(const v of[1.42,0,-1.42])d.tube(.13,.13,.22,s.dark,v,r,p*(l-a/2-.02),"z",10)}d.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,.38,0,0,0,.8),d.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,-.38,0,0,0,.8),d.box(.05,.05,.14,s.stripe,-1.78,o+.02,.4,0,0,0,.7),d.box(.05,.05,.14,s.stripe,-1.78,o+.02,-.4,0,0,0,.7)}),i.drive==="methane"){const d=i.bore/1e3,p=i.stroke/1e3,v=d*1.28,T=v*i.cylinders+.12;h("power",[0,1.15,0],A=>{A.push(-.62,o+.12,0),A.box(T,.2,.34,Oe,0,.1,0),A.box(T*.94,.11+p*1.5,.1+d*1.5,[.24,.235,.23],0,.22+p*.75,0),A.box(T*.92,.1,.12+d*1.5,s.stripe,0,.32+p*1.5,0);for(let b=0;b<i.cylinders;b++){const x=(b-(i.cylinders-1)/2)*v;A.tube(d*.24,d*.24,.12,Pc,x,.4+p*1.5,0,"y",8),A.strut([x,.24+p*1.5,.05+d*.7],[x-.08,.2,.32+d],.026,ms,7)}A.tube(.04,.04,T,ms,-.05,.2,.32+d,"x",9),A.strut([-T/2,.2,.32+d],[-T/2-.42,.44,.3+d],.045,ms,9),A.tube(.17,.17,.07,Oe,T/2+.04,.13,0,"x",18),A.pop()});const w=Math.cbrt(i.fuel/34);h("tanks",[-1.35,.55,0],A=>{for(const b of[1,-1])A.capsule(.19*w,.62*w,Pc,-1.3,o+.34,b*.3,"x",14),A.tube(.2*w,.2*w,.05,s.stripe,-1.16,o+.34,b*.3,"x",14);A.capsule(.15*w,.55*w,$x,-1.3,o+.34+.27*w,0,"x",14)})}else{const d=.12+i.batteryKwh*.0042,p=Math.cbrt(i.motorKw/90);h("power",[0,1.15,0],v=>{v.push(-.55,o+.24,0),v.tube(.2*p,.2*p,.5*p,[.33,.33,.35],0,.06,0,"x",20);for(let T=-3;T<=3;T++)v.tube(.215*p,.215*p,.018,Oe,T*.062*p,.06,0,"x",20);v.box(.34,.15,.4,s.dark,.1,.32*p+.02,0);for(const T of[-.09,0,.09])v.strut([-.08,.3*p,T],[-.55,.12,T],.022,[.75,.28,.03],7);v.pop()}),h("tanks",[-1.35,.55,0],v=>{v.box(1,d,.98,[.16,.165,.17],-1.24,o+.1+d/2,0);const T=Math.max(2,Math.round(i.batteryKwh/14));for(let w=0;w<T;w++)v.box(.9/T*.8,.04,.9,s.stripe,-1.24+(w-(T-1)/2)*(.9/T),o+.12+d,0)})}h("gearbox",[.5,-.75,0],d=>{const p=.22+i.gears.length*.085;d.push(.12,o+.18,0),d.box(p,.27,.34,[.27,.27,.28],p/2-.05,0,0);for(let v=0;v<i.gears.length;v++)d.box(.028,.33,.4,Oe,v*.085+.08,0,0);d.tube(.05,.05,.95,Oe,p+.35,-.07,0,"x",9),d.box(.26,.24,.3+i.final*.012,s.dark,p+.82,-.08,0),d.pop()}),h("armor",[1.05,.95,0],d=>{const p=.05+i.armorFront*.0021,v=.035+i.armorSide*.0024;d.box(1.35,p,1.42,s.hull,1.18,o+.44,0,0,0,-.32),d.box(p,.42,1.42,s.hull,1.84,o+.08,0,0,0,.22),d.box(.5,p*.8,1.38,s.hull,.35,o+.66,0),d.box(.62,.02,.2,s.stripe,1.2,o+.45+p*.55,.42,0,0,-.32);for(const T of[1,-1]){d.box(2.7,.42,v,s.hull,-.1,o+.34,T*.77,T*.16),d.box(1,.09,v*1.15,s.stripe,-.7,o+.43,T*.768,T*.16);for(const w of[1.42,0,-1.42])d.box(r*1.5,.03,a*1.1,s.dark,w,r*2+.09,T*l)}d.box(.09,.12,.8,Lc,.62,o+.72,0,0,0,.35)}),h("radiator",[-.35,0,1.6],d=>{const p=Math.max(.3,i.radiator/2/1.6),v=Math.min(1.85,.75+p*.35),T=p/v;for(const w of[1,-1]){d.push(-.75,o+.78,w*.78,w*.95,0,0),d.box(v,.045,T,s.dark,0,0,w*T/2);const A=Math.max(3,Math.round(v/.16));for(let b=0;b<A;b++)d.box(.035,.03,T*.94,[.42,.42,.42],-v/2+(b+.5)*v/A,.03,w*T/2,0,0,0,2);d.pop(),d.strut([-.75,o+.4,w*.55],[-.75,o+.79,w*.8],.035,ms)}});const u=[.28,o+.72,0];let f=[1.6,.22,0];h("turret",[0,1.9,0],d=>{d.tube(.42,.38,.1,s.dark,0,.03,0,"y",20);const p=.06+i.armorFront*.0016;if(i.weapon==="cannon")d.box(.86,.34,.76,s.hull,0,.26,0,0,0,0,0,.09),d.box(p,.3,.66,s.hull,.45,.26,0,0,0,.2),d.tube(.055,.042,1.35,s.dark,1.08,.27,0,"x",10),d.tube(.07,.07,.17,Oe,1.76,.27,0,"x",10),d.box(.3,.24,.16,s.dark,-.05,.27,.46),f=[1.85,.27,0];else if(i.weapon==="rail"){d.box(1,.32,.7,s.hull,-.1,.25,0,0,0,0,0,.09);for(const v of[1,-1])d.box(2.3,.15,.055,Oe,1.15,.3,v*.075);for(let v=0;v<6;v++)d.box(.07,.24,.25,s.dark,.4+v*.33,.3,0);d.box(.5,.24,.52,ms,-.55,.28,0),f=[2.32,.3,0]}else if(i.weapon==="missile"){d.box(.5,.3,.5,s.hull,0,.24,0);for(const v of[1,-1]){d.push(.05,.42,v*.46,0,0,.16),d.box(.95,.38,.34,s.hull,0,0,0);for(const[T,w]of[[.09,.08],[.09,-.08],[-.09,0]])d.tube(.068,.068,.03,[.02,.02,.02],.48,T,w,"x",10);d.box(.5,.03,.345,s.stripe,-.15,.185,0),d.pop()}f=[.6,.5,0]}else{d.box(.8,.22,.8,s.hull,0,.2,0),d.push(0,.3,0,0,0,.95),d.tube(.14,.125,1.35,s.dark,.6,0,0,"x",14),d.tube(.16,.16,.1,Oe,1.22,0,0,"x",14),d.pop();for(const v of[1,-1])d.strut([-.25,.25,v*.25],[.35,.85,v*.1],.035,Oe);f=[.75,1.35,0]}d.strut([-.3,.3,-.3],[-.3,1,-.3],.03,Oe),d.box(.2,.15,.3,s.hull,-.28,1.05,-.3),d.box(.03,.08,.09,Lc,-.17,1.06,-.23,0,0,0,.12),d.strut([-.4,.35,.3],[-.55,1.35,.36],.012,Oe,4)});const g=new ns;Kx(g,i);const m=[];for(const d of[1,-1])for(const p of[1.42,0,-1.42])m.push([p,r,d*l]);const _={parts:c,wheel:g.geometry(),hubs:m,turretAt:u,muzzle:f};return dr.size>60&&dr.clear(),dr.set(e,_),_}function Kx(i,t){const e=t.tireR,n=t.tireW,s=18;if(t.tread==="mesh"){i.tube(e*.94,e*.94,n*.9,[.33,.32,.31],0,0,0,"z",s);for(let r=0;r<12;r++){const a=r/12*Math.PI*2;i.box(.03,.03,n*1.02,[.5,.49,.47],Math.cos(a)*e*.965,Math.sin(a)*e*.965,0,.35,0,a)}}else{i.tube(e*.92,e*.92,n,Yx,0,0,0,"z",s);const r=t.tread==="cleat"?16:11,a=t.tread==="cleat"?.05:.11;for(let o=0;o<r;o++){const l=o/r*Math.PI*2,c=e-a/2;i.box(a,t.tread==="cleat"?.07:.03,n*1.02,t.tread==="cleat"?[.09,.088,.085]:[.36,.35,.34],Math.cos(l)*c,Math.sin(l)*c,0,0,0,l,0,.008)}}i.tube(e*.55,e*.5,n*1.04,[.2,.2,.205],0,0,0,"z",12);for(let r=0;r<5;r++){const a=r/5*Math.PI*2;i.box(e*.5,.05,n*1.08,[.42,.41,.4],Math.cos(a)*e*.26,Math.sin(a)*e*.26,0,0,0,a)}}const Nn=2.1,Ms=[11128802,15690298],Zx=[new Dt(.9,3.4,6),new Dt(8,1.3,.25),new Dt(.5,.42,.34)],kr={head:"attribute float glow; varying float vGlow;",body:"vGlow = glow;"},Jx=`
  if (vGlow > 1.5) gl_FragColor.rgb += vec3(2.6, 0.32, 0.05) * uHeat * uHeat;
  else gl_FragColor.rgb += diffuseColor.rgb * vGlow * uLamp;
`;function No(i,t={}){return Ps(new Td({vertexColors:!0,roughness:.62,metalness:.25,...t}),{key:"lit",uniforms:i,vertexHead:kr.head,vertexBody:kr.body,head:"varying float vGlow; uniform float uHeat; uniform float uLamp;",final:Jx})}const Dc=new Zo({colorWrite:!1,depthWrite:!1}),Qx=Ps(new Ir({color:3814706}),{key:"plain"}),jx=new zn(5.6,4).rotateX(-Math.PI/2),t_=new Be({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; void main(){ vec2 q = vP * vP; float a = (1.0 - smoothstep(0.25, 1.0, sqrt(q.x * q.x + q.y * q.y))) * 0.72; gl_FragColor = vec4(0.03, 0.014, 0.012, a); }"});class e_{constructor(t,e,n,s){this.id=t,this.side=e,this.design=n,this.fixed=s;const r=eu(n,e);this.model=r;const a=No(this.heat);this.body=new Me(Fo(r,c=>c!=="turret"&&c!=="wheels"),a),this.turret=new Me(Fo(r,c=>c==="turret"),a),this.turret.position.set(...r.turretAt),this.wheels=new pi(r.wheel,a,6);const o=new Ci(n.tireR,n.tireR,n.tireW,12).rotateX(Math.PI/2);this.simple=new pi(o,Dc,6),this.simple.instanceMatrix=this.wheels.instanceMatrix,this.wheels.frustumCulled=this.simple.frustumCulled=!1;for(const c of[this.body,this.turret,this.wheels,this.simple])c.castShadow=c!==this.wheels,c.receiveShadow=!0,this.group.add(c);const l=new Me(jx,t_);l.position.y=.12,l.renderOrder=1,l.visible=!s,this.group.add(l),this.group.scale.setScalar(s?2.8:Nn),s&&(this.wheels.visible=this.simple.visible=!1,this.body.visible=!1)}id;side;design;fixed;group=new Zn;body;turret;wheels;simple;heat={uHeat:{value:0},uLamp:{value:3.2}};model;roll=[0,0,0,0,0,0];bounce=0;travel=0;dustDebt=0;place(t,e,n,s){const r=e.terrain,a=Math.cos(t.heading),o=Math.sin(t.heading),l=3.4,c=2.4,h=r.at(t.x+a*l,t.z+o*l),u=r.at(t.x-a*l,t.z-o*l),f=r.at(t.x-o*c,t.z+a*c),g=r.at(t.x+o*c,t.z-a*c),m=new O(a*2*l,h-u,o*2*l).normalize(),_=new O(-o*2*c,f-g,a*2*c).normalize(),d=new O().crossVectors(_,m).normalize();_.crossVectors(m,d),this.group.quaternion.setFromRotationMatrix(new Ht().makeBasis(m,d,_));const p=Math.min(1,t.speed/14);this.bounce=Math.sin(s*7.3+this.travel*.2)*.06*p,this.group.position.set(t.x,(h+u+f+g)/4+(this.fixed?5:0),t.z),this.body.position.y=this.bounce,this.body.rotation.set(Math.sin(s*5.1)*.012*p,0,Math.sin(s*6.2)*.014*p+t.load*.02*(t.speed>1?1:0)),this.turret.position.y=this.model.turretAt[1]+this.bounce,this.turret.rotation.y=-li(t.heading,t.turret);const v=t.speed/Math.max(.12,1-t.slip)/(t.design.tireR*Nn);this.travel+=t.speed*n;const T=new Ht,w=new dn,A=new O(0,0,1);this.model.hubs.forEach((S,I)=>{this.roll[I]-=v*n,w.setFromAxisAngle(A,this.roll[I]);const P=t.x+(a*S[0]-o*S[2])*Nn,N=t.z+(o*S[0]+a*S[2])*Nn,L=this.group.position.y+(m.y*S[0]+_.y*S[2])*Nn,D=Math.max(-.2,Math.min(.24,(r.at(P,N)-L)/Nn));T.compose(new O(S[0],S[1]+D,S[2]),w,new O(1,1,1)),this.wheels.setMatrixAt(I,T)}),this.wheels.instanceMatrix.needsUpdate=!0;const b=t.design.drive==="methane"?500:348,x=t.design.drive==="methane"?400:305;this.heat.uHeat.value=Math.max(0,Math.min(1.15,(t.tempK-x)/(b-x)))}detail(t){if(this.fixed)return;const e=t.position.distanceTo(this.group.position)>270;this.wheels.visible=!e,this.simple.material=e?Qx:Dc}dispose(){this.simple.geometry.dispose(),this.simple.dispose(),this.body.material.dispose(),this.wheels.dispose()}}const Ic=new WeakMap;function Fo(i,t){const e=t("turret")?"turret":"body";let n=Ic.get(i);n||Ic.set(i,n=new Map);let s=n.get(e);if(s)return s;const r=new ns;for(const a of i.parts){if(!t(a.name))continue;const o=a.geo.attributes;for(const[l,c]of[["position",r.pos],["normal",r.nor],["color",r.col],["glow",r.glow]]){const h=o[l].array;for(let u=0;u<h.length;u++)c.push(h[u])}}return s=r.geometry(),n.set(e,s),s}class n_{constructor(t){this.stage=t;const e=t.settings;this.ground=new Nx(e.shade,e.rocks),this.effects=new kx(e.particles),this.sheets=new zx(e.sheets);const n=No(this.worksMat);this.beacons=new pi(Xx(),Ps(new Ir({vertexColors:!0}),{key:"beacon",vertexHead:kr.head,vertexBody:kr.body,head:"varying float vGlow;",final:"if (vGlow > 0.5) gl_FragColor.rgb = vColor.rgb * (0.75 + 0.25 * sin(uTime * 2.4 + vWorld.x));"}),le.length),this.beacons.frustumCulled=!1,this.rockets=new pi(Wx(),n,2),this.rockets.castShadow=!0,this.rockets.frustumCulled=!1,this.works.userData.mat=n,this.wreckMat=No({uHeat:{value:0},uLamp:{value:0}},{color:1841174,roughness:.95,metalness:0});const s=new Be({transparent:!0,depthWrite:!1,side:cn,uniforms:{uTime:xe.uTime},polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute vec4 rgba; attribute vec3 lane; varying vec4 vC; varying vec3 vL; void main(){ vC = rgba; vL = lane; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec4 vC; varying vec3 vL; void main(){
        float dash = vL.z > 0.0 ? smoothstep(0.0, 0.08, 0.62 - fract((vL.x - uTime * 14.0) / vL.z)) : 1.0;
        float edge = 1.0 - smoothstep(0.55, 1.0, abs(vL.y));
        gl_FragColor = vec4(vC.rgb, vC.a * max(dash, 0.16) * edge); }`});this.ribbons=new Me(new Te,s),this.rings=new Me(new Te,s);for(const r of[this.ribbons,this.rings])r.frustumCulled=!1,r.renderOrder=3;t.scene.add(this.ground.group,this.works,this.beacons,this.rockets,this.wrecks,this.ribbons,this.rings,this.effects.group,this.sheets.mesh)}stage;ground;effects;sheets;works=new Zn;beacons;rockets;launch=null;views=new Map;wrecks=new Zn;wreckMat;ribbons;rings;worksMat={uHeat:{value:0},uLamp:{value:3.4}};units=new Map;owners={};smokes=[];battle=null;time=0;playing=!1;speed=1;cursor=0;flying=[];reveal=!1;onEvent=()=>{};onEnd=()=>{};ended=!1;ownersBefore={};load(t){if(this.ground.seed!==t.seed){this.ground.load(t.seed),this.works.children.forEach(n=>n.geometry.dispose()),this.works.clear();for(const n of le){const s=new Me(Gx(n,this.ground.terrain),this.works.userData.mat);s.castShadow=s.receiveShadow=!0,this.works.add(s)}const e=new Ht;le.forEach((n,s)=>{const[r,a]=i_(n);e.makeTranslation(r,this.ground.terrain.at(r,a),a),this.beacons.setMatrixAt(s,e)}),this.beacons.instanceMatrix.needsUpdate=!0}this.clearWrecks(),this.effects.clear(),this.smokes=[],this.launch=null,this.setRockets(t),this.showState(t,0)}setRockets(t){const e=new Ht;[0,1].forEach(n=>{const s=le[n===0?0:le.length-1],[r,a]=Er(s),o=this.launch?.side===n?1.6*this.launch.t**2:0;e.makeTranslation(s.x+r,this.ground.terrain.at(s.x+r,s.z+a)+.8+o,s.z+a),this.rockets.setMatrixAt(n,e)}),this.rockets.instanceMatrix.needsUpdate=!0,this.rockets.userData.fill=t.sides.map(n=>n.ascent/Ye)}startLaunch(t){this.launch={side:t,t:0}}setOwners(t){this.owners=t,le.forEach((e,n)=>{const s=t[e.id];this.beacons.setColorAt(n,Zx[s??2])}),this.beacons.instanceColor&&(this.beacons.instanceColor.needsUpdate=!0)}view(t){let e=this.views.get(t.id);const n=JSON.stringify(t.design);return e&&JSON.stringify(e.design)!==n&&(this.stage.scene.remove(e.group),e.dispose(),e=void 0),e||(e=new e_(t.id,t.side,t.design,t.fixed),this.views.set(t.id,e),this.stage.scene.add(e.group)),e}showState(t,e){this.battle=null,this.playing=!1,this.flying=[],this.setOwners(Object.fromEntries(Object.entries(t.sites).map(([s,r])=>[s,r.owner]))),this.setRockets(t);const n=t.sides[e].intel;this.units.clear();for(const s of t.units){const r=s.side===e,a=n[s.id];!r&&!s.fixed&&!this.reveal&&(!a||a.turn<t.turn-1)||this.units.set(s.id,Uc(s))}this.syncViews()}syncViews(){for(const[t,e]of this.views)this.units.has(t)||(this.stage.scene.remove(e.group),e.dispose(),this.views.delete(t));for(const t of this.units.values())this.view(t)}startBattle(t,e){this.battle=t.battle,this.ownersBefore={...e},this.tracked=0,this.seek(0),this.playing=!0}seek(t){const e=this.battle;if(!e)return;this.effects.clear(),this.flying=[],this.smokes=[],this.ended=!1,this.time=Math.max(0,Math.min(e.duration,t)),this.cursor=0;const n={...this.ownersBefore};this.clearWrecks(e.units[0]?"battle":void 0),this.units.clear();for(const s of e.units)this.units.set(s.id,Uc(s));for(;this.cursor<e.events.length&&e.events[this.cursor].t<=this.time;){const s=e.events[this.cursor++];if(s.k==="capture"&&(n[s.site]=s.side),s.k==="kill"){const r=this.units.get(s.to);r&&this.addWreck(r,s.x,s.z,!0)}}this.setOwners(n),this.syncViews(),this.trackTo(this.time),this.sample()}trackTo(t){const e=this.battle,n=e.unitIds.length,s=e.frames,r=Math.min(e.frameCount-1,Math.floor(t/Do));let a=0;for(let o=Math.max(1,this.tracked+1);o<=r;o++)e.unitIds.forEach((l,c)=>{const h=(o*n+c)*_s,u=h-n*_s,f=this.units.get(l);if(!f||f.fixed||s[h+de.hp]<=0)return;const g=s[u+de.x],m=s[u+de.z],_=s[h+de.x],d=s[h+de.z],p=Math.hypot(_-g,d-m);if(p<.1)return;const v=Math.atan2(d-m,_-g);this.trackMark((g+_)/2,(m+d)/2,v,p+.8,f,s[h+de.slip]),a+=2}),a>440&&(this.ground.flushStamps(this.stage.renderer),a=0);this.ground.flushStamps(this.stage.renderer),this.tracked=Math.max(this.tracked,r)}tracked=0;trackMark(t,e,n,s,r,a){const o=Math.cos(n),l=Math.sin(n),c=this.views.get(r.id)?.model.hubs[0][2]??1;for(const h of[1,-1]){const u=h*Math.abs(c)*Nn;this.ground.stamp(t-l*u,e+o*u,n,s,Math.max(1.3,r.design.tireW*Nn*1.7),.62+.38*Math.min(1,a*3))}}sample(){const t=this.battle;if(!t)return;const e=t.unitIds.length,n=Math.min(t.frameCount-1,this.time/Do),s=Math.floor(n),r=Math.min(t.frameCount-1,s+1),a=n-s,o=t.frames;t.unitIds.forEach((l,c)=>{const h=this.units.get(l);if(!h)return;const u=(s*e+c)*_s,f=(r*e+c)*_s,g=m=>o[u+m]+(o[f+m]-o[u+m])*a;h.x=g(de.x),h.z=g(de.z),h.heading=o[u+de.heading]+li(o[u+de.heading],o[f+de.heading])*a,h.speed=g(de.speed),h.rpm=g(de.rpm),h.load=g(de.load),h.slip=g(de.slip),h.tempK=g(de.temp),h.hp=o[u+de.hp],h.turret=o[u+de.turret]+li(o[u+de.turret],o[f+de.turret])*a,h.gear=o[u+de.gear],h.seen=o[u+de.seen]>0,h.store=g(de.store),h.hot=o[u+de.hot]>0})}muzzle(t){const e=this.views.get(t),n=this.units.get(t);return!e||!n?new O:(e.group.updateMatrixWorld(),e.turret.localToWorld(new O(...e.model.muzzle)))}isVisible(t){return t.hp>0&&(t.side===0||t.fixed||this.reveal||t.seen)}play(t){const e=this.ground.terrain;if(t.k==="fire"){const n=this.muzzle(t.from),s=this.units.get(t.from),r=Math.cos(s?.turret??0),a=Math.sin(s?.turret??0),o=new O(t.tx,e.at(t.tx,t.tz)+(t.hit?3:.5),t.tz);t.weapon==="cannon"?(this.effects.flash(n,r,a,.9),this.effects.bolt(n,o,.34,.16,new Dt(9,4.4,1.3))):t.weapon==="rail"?(this.effects.flash(n,r,a,1.4),this.effects.bolt(n,o,.62,.5,new Dt(5,8,12))):(this.effects.flash(n,r,a,1.3),this.flying.push({weapon:t.weapon,a:n,to:[t.tx,t.tz],t0:t.t,tof:t.tof,trail:0}))}else if(t.k==="hit")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.7:1.5,!0);else if(t.k==="miss")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.55:1.3,!1),t.weapon!=="cannon"&&this.ground.stamp(t.x,t.z,0,13,13,0,.75);else if(t.k==="kill"){const n=this.units.get(t.to);this.effects.explosion(t.x,e.at(t.x,t.z),t.z),this.ground.stamp(t.x,t.z,0,30,30,0,1),n&&this.addWreck(n,t.x,t.z,!0)}else if(t.k==="capture")this.setOwners({...this.owners,[t.site]:t.side});else if(t.k==="wreck"){const n=ve(t.site);for(let s=0;s<4;s++)this.effects.impact(n.x+(Math.random()-.5)*14,e.at(n.x,n.z)+2,n.z+(Math.random()-.5)*14,1.3,!0);this.smokes.push({x:n.x+3,z:n.z,until:t.t+60,next:0})}this.onEvent(t)}addWreck(t,e,n,s){if(t.fixed)return;const r=eu(t.design,t.side),a=new Me(Fo(r,o=>o!=="turret"&&o!=="wheels"),this.wreckMat);a.position.set(e,this.ground.terrain.at(e,n)-.8,n),a.rotation.set(.12,-t.heading,.16),a.scale.setScalar(Nn),a.userData.id=t.id,a.userData.battle=s,this.wrecks.add(a),this.wrecks.children.length>14&&this.wrecks.remove(this.wrecks.children[0]),s&&this.smokes.push({x:e,z:n,until:this.time+40,next:0})}clearWrecks(t){for(const e of[...this.wrecks.children])(!t||e.userData.battle)&&this.wrecks.remove(e)}keepWrecks(){this.wrecks.children.forEach(t=>t.userData.battle=!1)}update(t){xe.uTime.value+=t;const e=this.playing?t*this.speed:0;if(this.battle&&this.playing){for(this.time=Math.min(this.battle.duration,this.time+e),this.sample();this.cursor<this.battle.events.length&&this.battle.events[this.cursor].t<=this.time;)this.play(this.battle.events[this.cursor++]);this.time>=this.battle.duration&&!this.ended&&(this.ended=!0,this.playing=!1,this.onEnd())}const s=this.battle!==null&&!this.playing&&!this.ended?0:Math.min(.06,this.battle&&this.playing?e:t),r=this.ground.terrain;for(const o of this.units.values()){const l=this.views.get(o.id);if(l){if(l.group.visible=this.isVisible(o),l.place(o,this.ground,e,this.battle?this.time:0),l.detail(this.stage.camera),e>0&&o.speed>.6&&o.hp>0&&!o.fixed){const c=Math.cos(o.heading),h=Math.sin(o.heading);if(this.trackMark(o.x-c*3,o.z-h*3,o.heading,Math.max(1.6,o.speed*e+1.1),o,o.slip),l.group.visible){const u=r.softAt(o.x,o.z);for(l.dustDebt+=e*(o.speed*.42+o.slip*16)*(.5+u)*(this.stage.settings.particles/900);l.dustDebt>1;){l.dustDebt-=1;const f=Math.random()<.5?1:-1,g=f*2.4;this.effects.wheelDust(o.x-c*3.4-h*g,r.at(o.x,o.z),o.z-h*3.4+c*g,-c*o.speed*o.slip*2,-h*o.speed*o.slip*2,Math.min(1,o.speed/16+o.slip),u)}}}o.hot&&l.group.visible&&Math.random()<s*14&&this.effects.steam(o.x,r.at(o.x,o.z)+5,o.z,1)}}for(const o of this.flying){const l=Math.min(1,(this.time-o.t0)/o.tof);if(l>=1)continue;const c=o.a.x+(o.to[0]-o.a.x)*l,h=o.a.z+(o.to[1]-o.a.z)*l,u=r.at(o.to[0],o.to[1])+2,f=o.weapon==="mortar"?(28+40*o.tof)*4*l*(1-l):9*Math.sin(l*Math.PI),g=o.a.y+(u-o.a.y)*l+f;for(this.effects.add({x:c,y:g,z:h,size:o.weapon==="missile"?3:1.8,grow:0,life:.09,color:[1,.7,.36],alpha:1,shine:16,drag:0}),o.trail+=e*(o.weapon==="missile"?42:16);o.trail>1;)o.trail-=1,this.effects.add({x:c,y:g,z:h,size:1.1,grow:1.7,life:1.7,color:[.55,.47,.42],alpha:.34,drag:1})}this.flying=this.flying.filter(o=>this.time-o.t0<o.tof);for(const o of this.smokes)o.next-=s,o.next<=0&&(o.next=.24,this.effects.smoke(o.x,r.at(o.x,o.z)+3,o.z,.8));const a=this.rockets.userData.fill??[0,0];if([0,1].forEach(o=>{if(Math.random()<s*7*a[o]){const l=le[o===0?0:le.length-1],[c,h]=Er(l);this.effects.steam(l.x+c,r.at(l.x+c,l.z+h)+9+Math.random()*7,l.z+h,1.3)}}),this.launch){this.launch.t+=t;const o=le[this.launch.side===0?0:le.length-1],[l,c]=Er(o),h=r.at(o.x+l,o.z+c)+1.6*this.launch.t**2,u=new Ht().makeTranslation(o.x+l,h+.8,o.z+c);this.rockets.setMatrixAt(this.launch.side,u),this.rockets.instanceMatrix.needsUpdate=!0;for(let f=0;f<4;f++)this.effects.add({x:o.x+l,y:h-1,z:o.z+c,vx:(Math.random()-.5)*6,vy:-26,vz:(Math.random()-.5)*6,size:3.4,grow:5,life:.5,color:[.7,.8,1],alpha:1,shine:13,drag:0});if(this.launch.t<7)for(let f=0;f<3;f++){const g=Math.random()*6.28;this.effects.add({x:o.x+l,y:r.at(o.x+l,o.z+c)+2,z:o.z+c,vx:Math.cos(g)*30,vy:3,vz:Math.sin(g)*30,size:7,grow:9,life:4,color:[.55,.32,.18],alpha:.5,drag:1})}}this.effects.update(s,this.stage.camera),this.sheets.update((o,l)=>Math.abs(o)<800&&Math.abs(l)<800?r.at(o,l):0),this.ground.flushStamps(this.stage.renderer)}setRibbons(t){this.ribbons.geometry.dispose(),this.ribbons.geometry=this.ribbonGeometry(t),this.ribbons.visible=t.length>0}setRings(t){this.rings.geometry.dispose(),this.rings.geometry=this.ribbonGeometry(t.map(e=>({points:Array.from({length:49},(n,s)=>[e.x+Math.cos(s/48*6.2832)*e.r,e.z+Math.sin(s/48*6.2832)*e.r]),color:e.color,width:e.width??1.4,dash:e.dash??0,arrow:!1,alpha:e.alpha}))),this.rings.visible=t.length>0}ribbonGeometry(t){const e=[],n=[],s=[],r=[],a=this.ground.terrain,o=new Dt;for(const c of t){const h=[];for(let _=0;_<c.points.length;_++){const[d,p]=c.points[_];if(_){const[v,T]=c.points[_-1],w=Math.ceil(Math.hypot(d-v,p-T)/7);for(let A=1;A<w;A++)h.push([v+(d-v)*A/w,T+(p-T)*A/w])}h.push([d,p])}if(h.length<2)continue;o.set(c.color).multiplyScalar(1.5);let u=0;const f=e.length/3,g=c.arrow?16:0;let m=0;for(let _=1;_<h.length;_++)m+=Math.hypot(h[_][0]-h[_-1][0],h[_][1]-h[_-1][1]);for(let _=0;_<h.length;_++){const[d,p]=h[_],[v,T]=h[Math.max(0,_-1)],[w,A]=h[Math.min(h.length-1,_+1)];_&&(u+=Math.hypot(d-v,p-T));const b=Math.hypot(w-v,A-T)||1,x=-(A-T)/b,S=(w-v)/b,I=m-u,P=c.arrow&&I<g?Math.max(.1,I/g*c.width*3.2):c.width;for(const N of[1,-1]){const L=d+x*P*N,D=p+S*P*N;e.push(L,Math.max(a.at(L,D),a.at(d,p)-.5)+1.3,D),n.push(o.r,o.g,o.b,c.alpha),s.push(u,N,c.arrow&&I<g?0:c.dash)}if(_){const N=f+_*2;r.push(N-2,N-1,N,N-1,N+1,N)}}}const l=new Te;return l.setAttribute("position",new $t(e,3)),l.setAttribute("rgba",new $t(n,4)),l.setAttribute("lane",new $t(s,3)),l.setIndex(r),l}supplyRibbons(t){const e=[];for(const n of[0,1]){const s=Us(t,n);for(const r of s)for(const a of ve(r).links){if(!s.has(a)||a<r)continue;const o=ve(r),l=ve(a);e.push({points:[[o.x,o.z],[l.x,l.z]],color:Ms[n],width:.9,dash:0,arrow:!1,alpha:.34})}}return e}}const i_=i=>i.kind==="hq"?[i.x+(i.x<0?12:-12),i.z+(i.x<0?-4:4)]:[i.x-15,i.z-15];function Uc(i){return{id:i.id,side:i.side,design:i.design,fixed:i.fixed,maxHp:i.maxHp,x:i.x,z:i.z,heading:i.heading,speed:0,rpm:i.design.drive==="methane"?900:0,load:0,slip:0,tempK:i.tempK,hp:i.hp,turret:i.heading,gear:0,seen:!0,store:i.store,hot:!1}}class s_{constructor(t,e,n){this.camera=t,this.el=e,this.ground=n,e.addEventListener("pointerdown",r=>{this.enabled&&(e.setPointerCapture(r.pointerId),this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.pinch=0)}),e.addEventListener("pointermove",r=>{const a=this.pointers.get(r.pointerId);if(!a||!this.enabled)return;const o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,this.moved+=Math.abs(o)+Math.abs(l),this.moved>4&&this.touch(),this.pointers.size===2){const[c,h]=[...this.pointers.values()],u=Math.hypot(c.x-h.x,c.y-h.y);this.pinch&&this.zoom(this.pinch/u),this.pinch=u,this.slide(o*.5,l*.5)}else r.buttons&6||r.shiftKey?this.slide(o,l):(this.want.yaw+=o*.005,this.want.pitch=jt(this.want.pitch+l*.004,.06,1.45))});const s=r=>{this.pointers.delete(r.pointerId),this.pinch=0};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault(),this.enabled&&(this.touch(),this.zoom(Math.exp(jt(r.deltaY,-120,120)*.0016)))},{passive:!1}),window.addEventListener("keydown",r=>{r.target?.closest?.("input,select,textarea")||/^(Arrow|Key[WASDQE]$)/.test(r.code)&&this.keys.add(r.code)}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.keys.clear())}camera;el;ground;target=new O;yaw=0;pitch=.5;dist=400;want={x:0,z:0,yaw:0,pitch:.5,dist:400};now={x:0,z:0,y:0};keys=new Set;pointers=new Map;pinch=0;lastInput=0;moved=0;enabled=!0;ease=9;onUserMove=()=>{};touch(){this.lastInput=performance.now(),this.onUserMove()}zoom(t){this.want.dist=jt(this.want.dist*t,26,1500)}slide(t,e){const n=this.want.dist*.0011,s=Math.cos(this.want.yaw),r=Math.sin(this.want.yaw);this.want.x=jt(this.want.x+(t*r-e*s)*n,-ne,ne),this.want.z=jt(this.want.z+(-t*s-e*r)*n,-ne,ne)}go(t,e=!1){for(Object.assign(this.want,t);this.want.yaw-this.yaw>Math.PI;)this.yaw+=Math.PI*2;for(;this.want.yaw-this.yaw<-Math.PI;)this.yaw-=Math.PI*2;e&&(this.yaw=this.want.yaw,this.pitch=this.want.pitch,this.dist=this.want.dist,this.now.x=this.want.x,this.now.z=this.want.z,this.now.y=this.ground(this.now.x,this.now.z))}get view(){return{...this.want}}update(t){if(this.enabled&&this.keys.size){const a=t*620,o=(...l)=>l.some(c=>this.keys.has(c));o("ArrowUp","KeyW")&&this.slide(0,a),o("ArrowDown","KeyS")&&this.slide(0,-a),o("ArrowLeft","KeyA")&&this.slide(a,0),o("ArrowRight","KeyD")&&this.slide(-a,0),o("KeyQ")&&(this.want.yaw+=t*1.3),o("KeyE")&&(this.want.yaw-=t*1.3),this.touch()}const e=1-Math.exp(-t*this.ease);this.yaw+=(this.want.yaw-this.yaw)*e,this.pitch+=(this.want.pitch-this.pitch)*e,this.dist+=(this.want.dist-this.dist)*e,this.now.x+=(this.want.x-this.now.x)*e,this.now.z+=(this.want.z-this.now.z)*e,this.now.y+=(this.ground(this.now.x,this.now.z)-this.now.y)*Math.min(1,e*.7),this.target.set(this.now.x,this.now.y+4,this.now.z);const n=Math.cos(this.pitch),s=this.camera.position;s.set(this.target.x+Math.cos(this.yaw)*n*this.dist,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+Math.sin(this.yaw)*n*this.dist);const r=this.ground(s.x,s.z)+5;s.y<r&&(s.y=r),this.camera.lookAt(this.target)}}const r_={kill:10,capture:5,wreck:6,hit:3,fire:1.4,retreat:1.5,overheat:2,bogged:2};class a_{constructor(t,e){this.field=t,this.rig=e}field;rig;until=0;focus="";watching=null;reset(){this.until=0,this.focus=""}visible(t){const e=this.field.units.get(t);return e&&(e.side===0||this.field.isVisible(e))?e:null}update(t){if(!this.field.battle)return;const n=this.field.time;(n>=this.until||n<this.until-14)&&this.pick(n);const s=this.focus?this.field.units.get(this.focus):null;s&&this.rig.go({x:s.x+Math.cos(s.heading)*s.speed*1.2,z:s.z+Math.sin(s.heading)*s.speed*1.2,yaw:this.rig.view.yaw+t*.035})}pick(t){const e=this.field.battle;let n=null;for(const c of e.events){if(c.t<t||c.t>t+7)continue;const h=r_[c.k];if(!h)continue;const u="from"in c?["to"in c?c.to:c.from,c.from]:"unit"in c?[c.unit]:[];if(c.k==="capture"||c.k==="wreck"){const _=[...this.field.units.values()].filter(d=>d.side===c.side&&d.hp>0&&this.visible(d.id)).sort((d,p)=>p.speed-d.speed)[0];_&&u.push(_.id)}const f=u.map(_=>this.visible(_)).filter(_=>!!_);if(!f.length)continue;const g=f.find(_=>_.side===0)??f[0],m=h-(c.t-t)*.35+(g.id===this.focus?.8:0);(!n||m>n.score)&&(n={id:g.id,other:u.find(_=>_!==g.id)??null,score:m,t:c.t})}if(!n){const c=[...this.field.units.values()].filter(h=>h.side===0&&!h.fixed&&h.hp>0).sort((h,u)=>u.speed-h.speed)[0];if(!c)return;n={id:c.id,other:null,score:0,t}}const s=this.field.units.get(n.id),r=n.other?this.field.units.get(n.other):null,a=this.focus!==n.id;if(this.focus=this.watching=n.id,this.until=t+(n.score>2?Math.max(4,n.t-t+2.5):4),!a)return;const o=r?Math.atan2(r.z-s.z,r.x-s.x):s.heading,l=Math.hypot(this.rig.view.x-s.x,this.rig.view.z-s.z)>260;this.rig.go({x:s.x,z:s.z,yaw:o+Math.PI+(s.side===0?.55:-.55),pitch:.24,dist:r?84:66},l)}}const o_=12,zr=45,Nc=["Drover","Drover","Jackal","Longshot"],nu=["M","K"],l_={...rl(sl[1]),name:"Base gun",armorFront:40,armorSide:40,radiator:8};function Oo(i,t,e,n){const s=Tn(e),[r,a]=ol(ve(Ti[t]),n,t);return{id:`${nu[t]}${i.sides[t].nextId++}`,side:t,design:rl(e),fixed:!1,hp:s.hp,maxHp:s.hp,x:r,z:a,heading:t===0?-.6:Math.PI-.6,store:s.store,ammo:mi[e.weapon].ammo,tempK:e.drive==="methane"?380:290,radiator:1,mobility:1,gun:1,supplied:!0,kills:0}}function c_(i,t){const e=new Ii(i+":dust"),n=Array.from({length:t+3},()=>e.range(0,.18)),s=e.chance(.55)?2:1;let r=3+e.int(3);for(let a=0;a<s;a++)[.45,e.range(.75,1),e.chance(.5)?.8:.4,.3].forEach((l,c)=>{r-1+c<n.length&&(n[r-1+c]=Math.max(n[r-1+c],l))}),r+=5+e.int(2);return n}function Fc(i){const t=i.maxTurns??o_,e={};for(const r of le)e[r.id]={owner:null,wrecked:0};e.Halcyon.owner=e.Coldwell.owner=0,e.Obsidian.owner=e.Frostgate.owner=1;const n=r=>({ice:120,ch4:70,o2:280,parts:60,bank:160,ascent:0,claim:0,panels:0,blueprints:(i.blueprints?.[r]??sl).map(rl),nextId:1,intel:{},handicap:i.handicap?.[r]??1}),s={seed:i.seed,turn:1,maxTurns:t,sites:e,sides:[n(0),n(1)],units:[],dust:c_(i.seed,t),winner:null,reason:""};for(const r of[0,1]){const a=s.sides[r].blueprints;(i.fleets?.[r]??Nc).forEach((l,c)=>{s.units.push(Oo(s,r,a.find(h=>h.name===l)??a[c%a.length],c))});const o=ve(Ti[r]);s.units.push({...Oo(s,r,l_,0),id:`${nu[r]}-gun`,fixed:!0,hp:240,maxHp:240,x:o.x,z:o.z+(r===0?-20:20)}),s.sides[r].nextId=(i.fleets?.[r]??Nc).length+1}return s}const Xe=(i,t)=>i.units.filter(e=>e.side===t&&!e.fixed&&e.hp>0);function iu(i,t){const e=i.sides[Ji(t)],n=i.turn-1,s=new Ii(`${i.seed}:sky:${i.turn}`).range(-.25,.25);return{seed:i.seed,side:t,turn:i.turn,maxTurns:i.maxTurns,own:i.units.filter(r=>r.side===t&&r.hp>0).map(r=>({...r})),enemies:Object.values(i.sides[t].intel).map(r=>({...r})),sites:Object.fromEntries(Object.entries(i.sites).map(([r,a])=>[r,{...a}])),me:{...i.sides[t]},enemyClaim:e.claim,enemyAscent:e.ascent,dust:[i.dust[n]??0,i.dust[n+1]??0,Math.min(1,Math.max(0,(i.dust[n+2]??0)+s))],chain:[...Us(i,t)]}}const h_={fuel:45,build:40,charge:15},Pa=()=>({units:{},power:{...h_},build:null,ascent:0,read:null});function Oc(i,t){const e=Object.values(t.units).filter(n=>n.do!=="hold"&&n.to).map(n=>n.to);return!i||!e.length?null:e.includes(i)}function u_(i,t,e=!0){const n=i.turn,s=i.dust[n-1]??0,r=new Set(i.units.filter(_=>_.hp>0).map(_=>_.id)),{battle:a,fallen:o}=Rx(i,t,e),l=[[],[]];for(const _ of i.units)_.hp<=0&&r.has(_.id)&&l[_.side].push(_.id);i.units=i.units.filter(_=>_.hp>0);const c=[],h=[];for(const _ of a.events)_.k==="capture"&&c.push({site:_.site,side:_.side,was:_.was}),_.k==="wreck"&&h.push({site:_.site,side:_.side});const u=(_,d)=>{const p=Xe(i,_),v=i.sides[_].blueprints.find(w=>w.name===d);if(!v||p.length>=Lo)return null;const T=Oo(i,_,v,i.sides[_].nextId);return i.units.push(T),T.id},f=[0,1].map(_=>vx(i,_,t[_],s,u)),g=[0,0];for(const _ of le){const d=i.sites[_.id];d.owner!==null&&d.wrecked===0&&(g[d.owner]+=_.claim),d.wrecked>0&&d.wrecked--}i.sides[0].claim+=g[0],i.sides[1].claim+=g[1];for(const _ of[0,1])if(i.sites.Relay.owner===_)for(const d of Xe(i,Ji(_)))i.sides[_].intel[d.id]=Qh(d,n);for(const _ of[0,1])for(const d of Object.values(i.sides[_].intel))d.turn<n-2&&delete i.sides[_].intel[d.id];d_(i,o);const m={turn:n,dust:s,orders:t,battle:a,econ:f,claimGain:g,lost:l,captured:c,wrecked:h,readHit:[Oc(t[0].read,t[1]),Oc(t[1].read,t[0])]};return i.turn++,Yh(i),m}function d_(i,t){const[e,n]=i.sides,s=(l,c)=>{i.winner=l,i.reason=c};if(t!==null)return s(Ji(t),"base");const r=[e.ascent>=Ye-.01,n.ascent>=Ye-.01];if(r[0]!==r[1])return s(r[0]?0:1,"ascent");const a=[Xe(i,0).length,Xe(i,1).length];if(!a[0]!=!a[1])return s(a[0]?0:1,"rout");const o=e.claim-n.claim;if(Math.abs(o)>=zr)return s(o>0?0:1,"claim");if(i.turn>=i.maxTurns||r[0]&&r[1]){if(o!==0)return s(o>0?0:1,"time");const l=Xe(i,0).reduce((c,h)=>c+h.hp,0)-Xe(i,1).reduce((c,h)=>c+h.hp,0);s(Math.abs(l)<1?"draw":l>0?0:1,"tiebreak")}}let fr=null,f_=1;const La=new Map;function p_(i,t){fr||(fr=new Worker(new URL(""+new URL("ai.worker-ozW123q1.js",import.meta.url).href,import.meta.url),{type:"module"}),fr.onmessage=n=>{La.get(n.data.id)?.(n.data.plan),La.delete(n.data.id)});const e=f_++;return new Promise(n=>{La.set(e,n),fr.postMessage({id:e,view:i,level:t})})}const m_={easy:.8,normal:1,hard:1.15},su="redline.settings",Bc={quality:"shared",difficulty:"normal",showStats:!1};function g_(){try{return{...Bc,...JSON.parse(localStorage.getItem(su)??"{}")}}catch{return{...Bc}}}const qe=g_();function Yr(i){Object.assign(qe,i),ru(su,qe)}function ru(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,JSON.stringify(t))}catch{}}function kc(i){try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}}function z(i,t,...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t??{}))r==null||r===!1||(s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="tip"?n.dataset.tip=String(r):s==="value"?n.value=String(r):n.setAttribute(s,r===!0?"":String(r)));return n.append(...e.flat().filter(s=>s!=null&&s!==!1).map(s=>s instanceof Node?s:String(s))),n}const Ls=(i,t="")=>{const e=document.createElement("span");return e.className="ico "+t,e.innerHTML=i,e},bn=(i,...t)=>i.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1).map(e=>e instanceof Node?e:String(e))),te=i=>Math.round(i).toLocaleString("en-US"),Bn=i=>Math.round(i*100)+"%";function x_(){const i=document.getElementById("tip");let t=null;const e=()=>{t=null,i.classList.remove("on")},n=r=>{t=r,i.innerHTML=r.dataset.tip,i.classList.add("on");const a=r.getBoundingClientRect(),o=i.getBoundingClientRect();let l=a.left+a.width/2-o.width/2,c=a.top-o.height-10;c<8&&(c=a.bottom+10),c+o.height>innerHeight-8&&(c=Math.max(8,innerHeight-o.height-8)),l=Math.max(8,Math.min(innerWidth-o.width-8,l)),i.style.transform=`translate(${Math.round(l)}px, ${Math.round(c)}px)`},s=r=>r.target?.closest?.("[data-tip]")??null;document.addEventListener("pointerover",r=>{const a=s(r);a&&a!==t?n(a):a||e()}),document.addEventListener("focusin",r=>{const a=s(r);a&&a.matches(":focus-visible")&&n(a)}),document.addEventListener("focusout",e),document.addEventListener("pointerdown",r=>{r.pointerType!=="touch"&&e()}),setInterval(()=>{t&&!t.isConnected&&e()},300)}const ze=i=>`<svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,Ei={move:ze('<path d="M3 10h13M11 5l5 5-5 5"/>'),assault:ze('<path d="M2 5l5 5-5 5M8 5l5 5-5 5M14 5l4 5-4 5"/>'),sneak:ze('<path d="M2 13c3-6 5 4 8-1s4 3 8-3"/><path d="M2 17h16" stroke-dasharray="1.5 3"/>'),raid:ze('<path d="M11 2 5 11h5l-1 7 6-9h-5z"/>'),hold:ze('<path d="M10 2l7 3v5c0 4-3 6.500-7 8-4-1.500-7-4-7-8V5z"/>'),ice:ze('<path d="M10 2v16M3 6l14 8M17 6 3 14M10 5 8 3.500M10 5l2-1.500"/>'),solar:ze('<path d="M3 5h14l1 9H2zM10 5v9M2.500 9.500h15M10 14v4M7 18h6"/>'),ridge:ze('<path d="M1 16 7 6l3 5 3-4 6 9zM13 3v4"/>'),relay:ze('<path d="M4 4a9 9 0 0 0 12 12M4 4l12 12M10 10l5-5M8 17l-2 2"/>'),hq:ze('<path d="M2 16a8 8 0 0 1 16 0zM10 8V3l4 1.500L10 6"/>'),play:ze('<path d="M6 4l10 6-10 6z" fill="currentColor"/>'),pause:ze('<path d="M7 4v12M13 4v12" stroke-width="2.600"/>'),again:ze('<path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4"/>'),menu:ze('<path d="M3 6h14M3 10h14M3 14h14"/>'),eye:ze('<path d="M1.500 10S4.500 4.500 10 4.500 18.500 10 18.500 10 15.500 15.500 10 15.500 1.500 10 1.500 10z"/><circle cx="10" cy="10" r="2.500"/>')},ui=["Meridian","Karst"],__={hq:"Base",ice:"Ice well",solar:"Solar field",ridge:"Ridge lookout",relay:"Relay mast"},v_={move:"<b>Move</b><p>Drive at a steady pace. Stops to shoot if it meets the enemy, then carries on.</p>",assault:"<b>Assault</b><p>Flat out, guns first. Gets there soonest, but burns fuel, builds heat and throws a dust plume the enemy can see.</p>",sneak:"<b>Sneak</b><p>Slow, using low ground. Spotted from about 40% closer. Holds fire until found or in place.</p>",raid:"<b>Raid</b><p>Dash to an enemy site, wreck its machinery for two sols, then run home. Does not capture it.</p>",hold:"<b>Hold</b><p>Dig in here. Steadier aim, harder to hit, and the engine cools.</p>"},au={move:"Move",assault:"Assault",sneak:"Sneak",raid:"Raid",hold:"Hold"},M_=i=>!i||i.do==="hold"?"Holding":`${au[i.do]} to ${i.to}`,zc=i=>[i.ice?`${i.ice} kg ice`:"",i.solar?`${i.solar} kWh`:"",i.claim?`+${i.claim} claim`:""].filter(Boolean).join(", "),S_={easy:"The enemy plans one move at a time and has 20% less power.",normal:"Equal footing. The enemy compares several plans before it commits.",hard:"The enemy weighs dozens of plans against your likely replies, and has 15% more power."};function y_(i,t){const e=t===0;switch(i){case"base":return e?"Your rovers took Obsidian. Karst has nowhere left to go.":"Karst rovers took Halcyon.";case"ascent":return e?"Your rocket is fuelled and away. The survey data, and the claim, go home with it.":"The Karst rocket launched first. Their claim is filed.";case"rout":return e?"Karst has no rovers left to fight with.":"Your last rover is gone.";case"claim":return e?"Your claim lead is beyond their reach.":"Karst pulled too far ahead on claim.";case"time":return e?"The window closes with your claim ahead.":"The window closes with Karst ahead on claim.";default:return t==="draw"?"Level on claim and level on strength.":e?"Level on claim, but your rovers are in better shape.":"Level on claim, but theirs are in better shape."}}const b_={cannon:"autocannon",rail:"railgun",missile:"missile",mortar:"mortar"};function w_(i,t){const e=n=>n.startsWith("M")?0:1;switch(i.k){case"kill":return{text:`${t(i.to)} destroyed by ${t(i.from)}`,side:e(i.from)};case"hit":return i.broke?{text:`${t(i.to)}: ${i.broke==="gun"?"gun damaged":i.broke==="wheels"?"wheels damaged":"radiator holed"}`,side:e(i.from)}:i.weapon==="rail"||i.weapon==="missile"?{text:`${b_[i.weapon]} hits ${t(i.to)}, ${i.face} armor${i.pierced?"":" holds"}, ${Math.round(i.damage)} damage`,side:e(i.from)}:null;case"capture":return{text:`${i.site} taken by ${ui[i.side]}`,side:i.side};case"wreck":return{text:`${i.site} sabotaged by ${ui[i.side]}`,side:i.side};case"spotted":return i.side===0?{text:`${t(i.unit)} spotted`,side:0}:{text:`${t(i.unit)} has been seen`,side:1};case"overheat":return e(i.unit)===0?{text:`${t(i.unit)} overheating, power cut`,side:1}:null;case"dry":return e(i.unit)===0?{text:`${t(i.unit)} is out of fuel`,side:1}:{text:`${t(i.unit)} is out of fuel`,side:0};case"retreat":return{text:`${t(i.unit)} pulls back`,side:e(i.unit)===0?1:0};case"bogged":return e(i.unit)===0?{text:`${t(i.unit)} bogged, ${Math.round(i.slip*100)}% wheel slip`,side:1}:null;case"hqfall":return{text:`${ui[i.side]} base has fallen`,side:i.side===0?1:0};default:return null}}class Hc{constructor(t){this.host=t}host;top=z("header",{class:"top"});fleet=z("section",{class:"fleet","aria-label":"Your rovers"});strip=z("section",{class:"strip","aria-label":"Orders"});base=z("section",{class:"panel base","aria-label":"Base"});commit=z("section",{class:"commit"});flow=z("div");outs={};sliders={};builds=z("div",{class:"builds"});stock=z("div",{class:"dim num"});rocketOut=z("output");mount(t){this.buildBase(),t.append(this.top,this.fleet,this.base,this.strip,this.commit),this.refresh()}refresh(){Bo(this.top,this.host.match,()=>this.host.menu()),this.renderFleet(),this.renderStrip(),this.refreshBase(),this.renderCommit(),this.refreshTags()}renderFleet(){const{match:t,orders:e,selected:n}=this.host;bn(this.fleet,Xe(t,0).map(s=>{const r=Tn(s.design),a=e.units[s.id],o=this.host.eta(s.id),l=o!==null&&o>43;return z("button",{class:"card","aria-pressed":String(n===s.id),onclick:()=>this.host.select(s.id),ondblclick:()=>this.host.select(s.id,!0),tip:E_(s)},z("div",{class:"row"},z("span",{class:"name"},`${s.id} ${s.design.name}`),s.supplied?null:z("span",{class:"warn cap"},"cut off")),z("div",{class:`order${a&&a.do!=="hold"?"":" none"}`},M_(a),o!==null?z("span",{class:l?"warn":"dim"},l?" (two sols)":` ${Math.round(o)} s`):null),z("div",{class:"bars"},z("div",null,"Hull",Gc(s.hp/s.maxHp)),z("div",null,s.design.drive==="methane"?"Fuel":"Charge",Gc(s.store/r.store))))}))}renderStrip(){const{selected:t,verb:e,readMode:n,match:s}=this.host,r=s.units.find(o=>o.id===t),a=n?"Click the site where you expect Karst to strike.":r?e==="hold"?`${r.id} will dig in where it stands.`:e==="raid"?`Click a Karst site for ${r.id} to sabotage.`:`Click a site to send ${r.id} there.`:"Pick a rover, then click a site.";bn(this.strip,z("div",{class:"hint"},a),r?z("div",{class:"verbs",role:"group","aria-label":"Order type"},Kh.map((o,l)=>z("button",{"aria-pressed":String(!n&&e===o),onclick:()=>this.host.setVerb(o),tip:v_[o]+`<p class="dim">Key ${l+1}</p>`},Ls(Ei[o]),au[o]))):null)}renderCommit(){const{orders:t,readMode:e}=this.host;bn(this.commit,z("button",{class:"panel read","aria-pressed":String(e),onclick:()=>this.host.toggleRead(),tip:"<b>The Read</b><p>Name the site where you expect the enemy to go. If any Karst rover was ordered there, your rovers within 210 m of it shoot 30% more accurately. Karst is making the same guess about you.</p>"},z("span",null,"Expect them at"),z("b",{class:t.read?"them":"dim"},t.read??"choose a site")),z("button",{class:"btn go",onclick:()=>this.host.execute()},`Play sol ${this.host.match.turn}`,z("small",null,this.host.enemyLine())))}refreshCommit(){this.renderCommit()}buildBase(){const t=(n,s,r)=>{const a=z("input",{type:"range",min:0,max:100,step:5,"aria-label":s});return a.addEventListener("input",()=>{this.rebalance(n,+a.value),this.host.changed()}),this.sliders[n]=a,this.outs[n]=z("output"),z("label",{tip:r},s,a,this.outs[n])},e=z("input",{type:"range",min:0,max:100,step:5,"aria-label":"Methane sent to the rocket"});e.addEventListener("input",()=>{this.host.orders.ascent=+e.value,this.host.changed()}),this.sliders.ascent=e,bn(this.base,z("h2",null,"Halcyon Base",this.stock),this.flow,z("div",{class:"split"},t("fuel","Fuel",`<b>Power to fuel</b><p>Runs the electrolysis cell and the ice drills. <code>2 H₂O → 2 H₂ + O₂</code>, then <code>CO₂ + 4 H₂ → CH₄ + 2 H₂O</code>. One kg of methane costs 29.5 kWh and ${al} kg of new ice.</p>`),t("build","Shop","<b>Power to the workshop</b><p>Makes parts for repairs, new rovers and solar panels, at 9 kWh each.</p>"),t("charge","Bank","<b>Power to the battery bank</b><p>Recharges your electric rovers after each battle. Holds 420 kWh. Fuel power that has no ice to work on ends up here too, at a loss.</p>")),z("div",{class:"sect"},z("div",{class:"cap",tip:`<b>Workshop</b><p>One job a sol, paid in parts when the sol ends. A solar array adds ${Po} kWh every clear sol. You can have ${Lo} rovers at most.</p>`},"Build this sol"),this.builds),z("div",{class:"sect split"},z("label",{tip:`<b>Ascent rocket</b><p>Fill it with ${Ye} kg of methane and it launches: you win at once. Its plumbing takes ${Ro} kg a sol at most, and every kilogram is one your rovers cannot burn. Both sides can see both rockets.</p>`},"Rocket",e,this.rocketOut)))}rebalance(t,e){const n=this.host.orders.power,s=["fuel","build","charge"].filter(l=>l!==t),r=100-e,a=n[s[0]]+n[s[1]],o=a>0?Math.round(r*n[s[0]]/a/5)*5:Math.round(r/10)*5;n[t]=e,n[s[0]]=o,n[s[1]]=r-o}refreshBase(){const{match:t,orders:e}=this.host,n=t.sides[0],s=t.dust[t.turn-1]??0,r=qh(t,0,s),a=$h(n.ice+r.ice,r,e.power);this.stock.textContent=`${te(n.parts)} parts`,this.stock.title="";const o=(f,g,m)=>{const _=this.sliders[f];(document.activeElement!==_||+_.value!==g)&&(_.value=String(g)),_.style.setProperty("--p",g+"%"),this.outs[f]&&(this.outs[f].textContent=m)};o("fuel",e.power.fuel,`+${te(a.methane)} kg CH₄`),o("build",e.power.build,`+${te(a.parts)} parts`),o("charge",e.power.charge,`+${te(a.bank)} kWh`),o("ascent",e.ascent,"");const l=Math.min(Ro,(n.ch4+a.methane)*e.ascent/100,Ye-n.ascent);this.rocketOut.textContent=`+${te(l)} kg`,this.flow.innerHTML=A_({power:r.gross,heat:r.heat-a.heatFree,iceIn:r.ice,ice:n.ice,made:a.methane,tank:n.ch4,bank:n.bank,limit:a.limit}),this.flow.dataset.tip=`<b>This sol at Halcyon</b><p>${te(r.gross)} kWh comes in: a 1,150 kWh reactor plus sunlight, at ${Bn(Xh(s))} strength through today's dust.</p><p>Heating the habitat takes ${te(r.heat)} kWh. The Sabatier reaction gives off heat, which covers ${te(a.heatFree)} of it for free.</p><p>${a.limit==="ice"?'<span class="warn">Ice is the bottleneck.</span> Take another ice well, or move power elsewhere.':a.limit==="power"?"Power is the bottleneck, not ice.":"The fuel plant is idle."}</p>`;const c=Xe(t,0).length>=Lo,h=n.parts+a.parts,u=(f,g,m,_)=>{const d=m>h;return z("button",{class:d?"short":"","aria-pressed":String(e.build===f),tip:_,disabled:f!==null&&f!=="solar"&&c,onclick:()=>{e.build=f,this.host.changed()}},g,z("small",null,m?d?`${m}, ${Math.ceil(m-h)} short`:`${m} parts`:"save up"))};bn(this.builds,n.blueprints.map(f=>{const g=Tn(f),m=mi[f.weapon];return u(f.name,f.name,Or(f),`<b>${f.name}</b><p>${f.drive==="methane"?"Methane engine":"Battery-electric"}, ${te(g.peakKw)} kW, ${(g.mass/1e3).toFixed(1)} t. ${m.name}: ${m.damage} damage out to ${m.range} m, beats ${m.pen} mm of armor. Front armor ${f.armorFront} mm.</p>`)}),u("solar","Solar array",Co,`<b>Solar array</b><p>Adds ${Po} kWh to every clear sol. Dust storms cut it like any other panel.</p>`),u(null,"Nothing",0,"<b>Save up</b><p>Keep the parts for repairs or something bigger next sol.</p>"))}refreshTags(){}}const Gc=i=>{const t=z("i");return t.style.width=`${Math.max(0,Math.min(1,i))*100}%`,i<.3&&(t.style.background="var(--them)"),z("div",{class:"bar"},t)};function E_(i){const t=Tn(i.design),e=mi[i.design.weapon],n=[i.radiator<.99?`radiator ${Bn(i.radiator)}`:"",i.mobility<.99?`wheels ${Bn(i.mobility)}`:"",i.gun<.99?`gun ${Bn(i.gun)}`:""].filter(Boolean);return`<b>${i.id} ${i.design.name}</b><p>${e.name}, ${i.ammo} rounds, reaches ${e.range} m and beats ${e.pen} mm of armor.</p><p>${te(t.peakKw)} kW ${i.design.drive==="methane"?"methane engine":"electric"}, ${(t.mass/1e3).toFixed(1)} t. Armor ${i.design.armorFront} mm front, ${i.design.armorSide} mm sides.</p>${n.length?`<p class="warn">Damaged: ${n.join(", ")}. Repairs fastest at base.</p>`:""}${i.supplied?"":'<p class="warn">Not next to a site joined to base, so it gets no fuel, ammo or repairs.</p>'}<p class="dim">Double-click to look closer. Tab picks the next one.</p>`}function T_(i,t){const e=le.find(a=>a.id===t),n=i.sites[t],s=Us(i,0).has(t),r=e.kind==="ridge"?`High ground. Sees ${e.sight} m, and rovers firing from it hit more often.`:e.kind==="relay"?"The most valuable claim, and it overhears where every enemy rover ends its sol.":e.kind==="hq"?"Lose this and lose the match.":"";return`<b>${e.id}</b><p>${__[e.kind]}${zc(e)?`: ${zc(e)} a sol`:""}. ${r}</p><p>${n.owner===null?"Unclaimed.":`Held by <span class="${n.owner===0?"us":"them"}">${ui[n.owner]}</span>.`} ${n.wrecked>0?`<span class="warn">Sabotaged, back in ${n.wrecked} sol${n.wrecked>1?"s":""}.</span>`:""} ${n.owner===0&&!s?'<span class="warn">Cut off from base, so it sends nothing home.</span>':""}</p><p class="dim">Roads to ${e.links.join(", ")}</p>`}function Bo(i,t,e,n=iu(t,0)){const[s,r]=[t.sides[0],t.sides[1]],a=s.claim-r.claim,o=Math.max(-1,Math.min(1,a/zr))*50,l=z("i");l.style.left=`${o<0?50+o:50}%`,l.style.width=`${Math.abs(o)}%`,l.style.background=a>=0?"var(--us)":"var(--them)";const c=Math.min(t.turn,t.maxTurns);bn(i,z("div",{class:"left"},z("span",{class:"sol"},`Sol ${c} `,z("small",null,`of ${t.maxTurns}`)),z("span",{class:"dust",tip:`<b>Dust: today, tomorrow, the day after</b><p>Dust starves solar panels and shortens sight. Rovers can see ${te(Br(n.dust[0]))} m today, against ${te(Br(0))} m in clear air. Tomorrow's forecast is firm. The third is a guess.</p>`},["Now","+1","+2"].map((h,u)=>{const f=z("i");return f.style.height=`${n.dust[u]*100}%`,z("span",null,z("b",null,f),h)}))),z("div",{class:"tally",tip:`<b>Claim</b><p>Every working site you hold earns 1 claim a sol, and the Relay earns 3. Lead by ${zr} and you win at once. Otherwise the higher claim after sol ${t.maxTurns} wins.</p><p>You also win by taking Obsidian, by destroying every rover, or by fuelling your rocket with ${Ye} kg of methane.</p>`},z("span",{class:"v us num"},String(s.claim)),z("div",{class:"rail"},l,z("i",{class:"mid"})),z("span",{class:"v them num"},String(r.claim)),z("div",{class:"rockets"},z("span",null,`Meridian, rocket ${Bn(s.ascent/Ye)}`),z("span",null,"claim"),z("span",null,`Karst, rocket ${Bn(r.ascent/Ye)}`))),z("div",{class:"right"},z("button",{class:"iconbtn","aria-label":"Menu",onclick:e},Ls(Ei.menu))))}function A_(i){const t=i.made*.503,e=i.made*4.5,n=i.made*2.25,s=(o,l,c,h,u=!1)=>`<rect x="${o}" y="${l}" width="${c}" height="30" rx="2" fill="rgba(0,0,0,.3)" stroke="${u?"#eebb5c":"rgba(242,234,223,.35)"}"/><text x="${o+c/2}" y="${l+19}" text-anchor="middle">${h}</text>`,r=(o,l="rgba(242,234,223,.55)")=>`<path d="${o}" fill="none" stroke="${l}" stroke-width="1.4" marker-end="url(#ar)"/>`,a=(o,l,c,h="middle",u="lab")=>`<text x="${o}" y="${l}" text-anchor="${h}" class="${u}">${c}</text>`;return`<svg class="flow" viewBox="0 0 280 150" role="img" aria-label="Ice to methane">
  <defs><marker id="ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 6 3 0 6z" fill="rgba(242,234,223,.7)"/></marker></defs>
  ${a(0,12,"Power","start")}<text x="0" y="28">${te(i.power)} kWh</text>
  ${a(140,12,"Heating")}<text x="140" y="28" text-anchor="middle">−${te(i.heat)}</text>
  ${a(280,12,"Bank","end")}<text x="280" y="28" text-anchor="end">${te(i.bank)} kWh</text>
  ${s(0,58,58,"Ice",i.limit==="ice")}${s(92,58,82,"Electrolysis",i.limit==="power")}${s(208,58,72,"Sabatier")}
  ${r("M58 73H90")}${r("M174 73H206")}
  ${r("M244 88V101H133V90","#a9cfe2")}
  ${r("M222 40V56")}
  ${a(74,67,te(e/2))}${a(190,67,`H₂ ${t.toFixed(0)}`)}
  ${a(218,50,"CO₂","end")}
  ${a(188,113,`water back ${te(n)} kg`)}
  ${a(0,104,`${te(i.ice)} kg, +${te(i.iceIn)}`,"start")}
  <path d="M0 124H280" stroke="rgba(242,234,223,.15)"/>
  ${a(0,143,"Methane tank","start")}<text x="280" y="143" text-anchor="end">${te(i.tank)} kg <tspan fill="#b9cf9a">+${te(i.made)}</tspan></text></svg>`}class R_{constructor(t){this.field=t;for(const e of le){const n=z("small"),s=z("div",{class:"tag site nn",onclick:()=>this.onSite(e.id),onpointerenter:()=>this.onHover(e.id),onpointerleave:()=>this.onHover(null)},z("div",{class:"in"},z("span",{class:"nm"},Ls(Ei[e.kind]),e.id),n));this.root.append(s),this.sites.set(e.id,{el:s,note:n})}}field;root=document.getElementById("tags");sites=new Map;units=new Map;onSite=()=>{};onUnit=()=>{};onHover=()=>{};v=new O;hidden=!1;setNote(t,e){const n=this.sites.get(t).note;n.textContent!==e&&(n.textContent=e)}setTip(t,e){const n=this.sites.get(t).el;n.dataset.tip!==e&&(n.dataset.tip=e)}update(t,e,n,s){if(this.root.style.display=this.hidden?"none":"",this.hidden)return;const r=this.field.ground.terrain,a=innerWidth,o=innerHeight,l=(h,u,f,g,m)=>{this.v.set(u,f,g);const _=t.position.distanceTo(this.v);this.v.project(t);const d=(-this.v.y*.5+.5)*o,p=this.v.z<1&&Math.abs(this.v.x)<1.05&&d>84&&d<o+30&&_<m;h.style.display=p?"":"none",p&&(h.style.transform=`translate(${((this.v.x*.5+.5)*a).toFixed(1)}px, ${((-this.v.y*.5+.5)*o).toFixed(1)}px)`,h.style.zIndex=String(Math.max(1,3e3-Math.round(_))))};for(const h of le){const u=this.sites.get(h.id),f=this.field.owners[h.id],g=`tag site ${f===0?"n0":f===1?"n1":"nn"}${n===h.id?" hover":""}`;u.el.className!==g&&(u.el.className=g),l(u.el,h.x,r.at(h.x,h.z)+(h.kind==="relay"?40:28),h.z,2600)}const c=new Set;for(const h of this.field.units.values()){if(!this.field.isVisible(h))continue;c.add(h.id);let u=this.units.get(h.id);if(!u){const m=z("i"),_=z("span"),d=z("div",{class:"tag unit",onclick:()=>this.onUnit(h.id)},z("div",{class:"in"},_,z("div",{class:"hp"},m)));this.root.append(d),u={el:d,hp:m,name:_},this.units.set(h.id,u)}const f=this.label(h);u.name.textContent!==f&&(u.name.textContent=f),u.hp.style.width=`${Math.round(h.hp/h.maxHp*100)}%`;const g=`tag unit n${h.side}${e===h.id?" sel":""}${s.has(h.id)?" ghost":""}`;u.el.className!==g&&(u.el.className=g),l(u.el,h.x,r.at(h.x,h.z)+3.3*Nn,h.z,1700)}for(const[h,u]of this.units)c.has(h)||(u.el.remove(),this.units.delete(h))}label(t){return t.fixed?"Base gun":`${t.id} ${t.design.name}`}}class C_{constructor(t){this.host=t}host;reel=z("section",{class:"panel reel","aria-label":"Battle playback"});feed=z("div",{class:"feed","aria-live":"polite"});gaugeBox=z("div",{class:"panel gauge"});gauge=z("canvas",{width:416,height:210});playBtn=z("button",{class:"iconbtn","aria-label":"Play or pause"});track=z("div",{class:"track",role:"slider","aria-label":"Battle time",tabindex:0});done=z("div",{class:"done"});head=z("div",{class:"head"});right=z("div",{style:"display:flex;gap:8px;align-items:center"});lines=[];wasPlaying=null;mount(t){const e=this.host.field.battle;this.gaugeBox.append(this.gauge);const n=e.events.filter(r=>r.k==="kill"||r.k==="capture"||r.k==="wreck"||r.k==="hit"&&r.damage>4).map(r=>{const a=r.k==="capture"||r.k==="wreck"?r.side:r.from.startsWith("M")?0:1,o=z("div",{class:`ev s${a}`});return o.style.left=`${r.t/e.duration*100}%`,o.style.height=r.k==="kill"?"13px":r.k==="capture"||r.k==="wreck"?"9px":"4px",o});bn(this.track,n,this.done,this.head);const s=r=>{const a=this.track.getBoundingClientRect();this.clearFeed(),this.host.field.seek(Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*e.duration)};this.track.addEventListener("pointerdown",r=>{this.track.setPointerCapture(r.pointerId);const a=this.host.field.playing;this.host.field.playing=!1,s(r);const o=c=>s(c),l=()=>{this.track.removeEventListener("pointermove",o),this.host.field.playing=a&&this.host.field.time<e.duration};this.track.addEventListener("pointermove",o),this.track.addEventListener("pointerup",l,{once:!0})}),this.track.addEventListener("keydown",r=>{const a=r.key==="ArrowLeft"?-2:r.key==="ArrowRight"?2:0;a&&(r.stopPropagation(),this.clearFeed(),this.host.field.seek(this.host.field.time+a))}),this.playBtn.addEventListener("click",()=>this.toggle()),this.renderRight(),bn(this.reel,this.playBtn,this.track,this.right),t.append(this.feed,this.gaugeBox,this.reel),this.update()}renderRight(){const t=this.host.field;bn(this.right,z("div",{class:"seg",role:"group","aria-label":"Speed"},[.5,1,2].map(e=>z("button",{"aria-pressed":String(t.speed===e),onclick:()=>{t.speed=e,this.renderRight()}},e===.5?"½×":`${e}×`))),z("button",{class:"btn small","aria-pressed":String(this.host.auto),tip:"<b>Camera</b><p>Auto follows the action. Drag the view at any time to take over, and press this to hand it back.</p>",onclick:()=>this.host.setAuto(!this.host.auto)},Ls(Ei.eye),this.host.auto?" Auto":" Free"),z("button",{class:"btn small go",onclick:()=>this.host.finish()},"Report"))}refresh(){this.renderRight()}toggle(){const t=this.host.field;t.battle&&(!t.playing&&t.time>=t.battle.duration-.01&&(this.clearFeed(),t.seek(0)),t.playing=!t.playing)}say(t){const e=w_(t,s=>{const r=this.host.field.units.get(s);return r?r.fixed?"base gun":`${s} ${r.design.name}`:s});if(!e||!this.host.field.reveal&&(t.k==="retreat"||t.k==="dry")&&!this.seen(t.unit))return;const n=z("p",{class:e.side===0?"us":e.side===1?"them":""},e.text);for(this.feed.append(n),this.lines.push({el:n,until:this.host.field.time+9});this.lines.length>6;)this.lines.shift().el.remove()}seen(t){const e=this.host.field.units.get(t);return!!e&&this.host.field.isVisible(e)}clearFeed(){this.lines.forEach(t=>t.el.remove()),this.lines=[]}update(){const t=this.host.field,e=t.battle;if(!e)return;const n=`${t.time/e.duration*100}%`;for(this.done.style.width=n,this.head.style.left=n,this.wasPlaying!==t.playing&&(this.wasPlaying=t.playing,bn(this.playBtn,Ls(t.playing?Ei.pause:t.time>=e.duration-.01?Ei.again:Ei.play)));this.lines.length&&this.lines[0].until<t.time;)this.lines.shift().el.remove();this.drawGauge(this.host.watched())}drawGauge(t){if(this.gaugeBox.style.display=t?"":"none",!t)return;const e=this.gauge.getContext("2d"),n=416;e.clearRect(0,0,n,210);const r=Tn(t.design),a="#f2eadf",o="rgba(242,234,223,.4)",l="#f07c4e",c=(m,_=600)=>`${_} ${m}px Bahnschrift, "DIN Alternate", "Roboto Condensed", "Liberation Sans Narrow", "Arial Narrow", sans-serif`,h=(m,_,d,p,v,T,w)=>{const A=Math.PI*.8,b=Math.PI*2.2,x=I=>A+(b-A)*Math.max(0,Math.min(1.03,I));e.lineWidth=3,e.strokeStyle=o,e.beginPath(),e.arc(m,_,d,A,x(v)),e.stroke(),e.strokeStyle=l,e.lineWidth=6,e.beginPath(),e.arc(m,_,d-1.5,x(v),b),e.stroke(),e.lineWidth=2;for(let I=0;I<=10;I++){const P=x(I/10),N=I%2?6:12;e.strokeStyle=I/10>=v?l:a,e.beginPath(),e.moveTo(m+Math.cos(P)*(d-5),_+Math.sin(P)*(d-5)),e.lineTo(m+Math.cos(P)*(d-5-N),_+Math.sin(P)*(d-5-N)),e.stroke()}const S=x(p);e.strokeStyle=p>=v?l:a,e.lineWidth=4,e.beginPath(),e.moveTo(m-Math.cos(S)*10,_-Math.sin(S)*10),e.lineTo(m+Math.cos(S)*(d-14),_+Math.sin(S)*(d-14)),e.stroke(),e.textAlign="center",e.fillStyle=p>=v?l:a,e.font=c(27),e.fillText(T,m,_+d*.62),e.fillStyle="#b9aa9a",e.font=c(19,500),e.fillText(w,m,_+d*.62+22)};e.textAlign="left",e.fillStyle=t.side===0?"#a9cfe2":l,e.font=c(25),e.fillText(`${t.id} ${t.design.name}`,0,22),e.textAlign="right",e.fillStyle=t.slip>.3?"#eebb5c":"#b9aa9a",e.font=c(21,500),e.fillText(t.slip>.12?`wheel slip ${Math.round(t.slip*100)}%`:`${(t.speed*3.6).toFixed(0)} km/h, gear ${t.gear+1}`,n,22);const u=t.design.drive==="methane"?r.redline*1.12:r.redline*1.05;h(108,128,88,t.rpm/u,r.redline/u,String(Math.round(t.rpm/10)*10),"rpm");const f=215,g=r.tLimit*1.08;h(312,128,74,(t.tempK-f)/(g-f),(r.tLimit-f)/(g-f),`${Math.round(t.tempK-273)} °C`,t.hot?"power cut":"coolant")}}const Ln=(i,t,e="")=>z("div",{class:"kv"},z("span",null,i),z("span",{class:e},t));function ou(i,t,e,n){const s=z("div",{class:"seg",role:"group","aria-label":i}),r=()=>bn(s,t.map(([a,o,l])=>z("button",{"aria-pressed":String(e()===a),tip:l?`<b>${o}</b><p>${l}</p>`:void 0,onclick:()=>{n(a),r()}},o)));return r(),z("div",null,z("div",{class:"cap"},i),s)}const P_=()=>ou("Difficulty",["easy","normal","hard"].map(i=>[i,i[0].toUpperCase()+i.slice(1),S_[i]]),()=>qe.difficulty,i=>Yr({difficulty:i})),lu=i=>ou("Graphics",[["shared","Shared GPU","For a graphics card that is also running a language model. Aims to stay under 500 MB of video memory."],["high","High","Sharper shadows, more rocks and dust. Takes a few hundred megabytes more."]],()=>qe.quality,t=>{Yr({quality:t}),i(t)});function L_(i){return[z("div",{class:"shade"}),z("main",{class:"title"},z("h1",null,"Redline"),z("p",{class:"sub"},"Two expeditions, one crater, twelve sols. You both give orders at the same moment, and then you find out."),z("div",{class:"opts"},P_(),lu(i.quality),i.options),z("div",{class:"acts"},i.canContinue?z("button",{class:"btn go",onclick:i.resume},i.canContinue):null,z("button",{class:`btn${i.canContinue?"":" go"}`,onclick:i.start},"New match"),i.extras,z("button",{class:"btn",onclick:i.help},"How to play")))]}function Kr(...i){return z("div",{class:"veil"},z("div",{class:"sheet",role:"dialog","aria-modal":"true"},i))}function D_(i){return Kr(z("h1",null,"How to play"),z("div",{class:"cols"},z("div",null,z("h2",null,"Each sol"),z("p",null,"Click a rover, choose an order, click a site. Set how the base spends its power. Then press Play. Karst has been planning at the same time, and both sets of orders run together for 45 seconds."),z("p",null,"You cannot steer once it starts. What you can do is guess well.")),z("div",null,z("h2",null,"Four ways to win"),z("ul",null,z("li",null,`Claim: hold sites. Lead by ${zr}, or be ahead when time runs out.`),z("li",null,`Rocket: pump ${Ye} kg of methane into it and launch.`),z("li",null,"Base: take Obsidian, past its gun."),z("li",null,"Rout: destroy every enemy rover."))),z("div",null,z("h2",null,"What decides fights"),z("ul",null,z("li",null,"Armor is thick in front and thin on the sides. Come from two directions."),z("li",null,"Hills hide you. Press V to see what the selected rover can see."),z("li",null,"Fast rovers throw dust, and hot radiators glow. Both give you away."),z("li",null,"Rovers refuel only beside a site joined to your base by sites you hold."),z("li",null,"Storms blind everyone and starve solar panels."))),z("div",null,z("h2",null,"Controls"),z("ul",null,z("li",null,"Drag to orbit, right-drag or arrow keys to slide, wheel to zoom."),z("li",null,"Tab next rover. 1 to 5 choose an order. R names your Read. C sees the whole crater."),z("li",null,"Enter plays the sol. Space pauses a battle."),z("li",null,"Hover over almost anything for what it means.")))),z("div",{class:"foot"},z("button",{class:"btn go",onclick:i},"Got it")))}function I_(i){const t=z("button",{class:"btn small","aria-pressed":String(qe.showStats),onclick:()=>{Yr({showStats:!qe.showStats}),t.textContent=qe.showStats?"Hide graphics load":"Show graphics load"}},qe.showStats?"Hide graphics load":"Show graphics load");return Kr(z("h1",null,"Paused"),z("div",{class:"cols"},lu(i.quality),z("div",null,z("div",{class:"cap"},"Video memory, triangles and frame time"),t)),z("p",{class:"dim"},"The match is saved at the start of every sol, so you can close the page and come back."),z("div",{class:"foot"},z("button",{class:"btn",onclick:i.help},"How to play"),z("button",{class:"btn",onclick:i.quit},"Leave match"),z("button",{class:"btn go",onclick:i.close},"Back to it")))}function U_(i){const t=i.captured.filter(o=>o.side===0).map(o=>o.site),e=i.captured.filter(o=>o.side===1&&o.was===0).map(o=>o.site),n=i.lost[1].length,s=i.lost[0].length,r=[];if(n&&r.push(`${n} Karst rover${n>1?"s":""} destroyed`),s&&r.push(`${s} of yours lost`),t.length&&r.push(`${t.join(" and ")} taken`),e.length&&r.push(`${e.join(" and ")} lost`),!r.length)return i.battle.events.some(o=>o.k==="hit")?"Shots traded, nothing settled":"A quiet sol";const a=r.slice(0,3).join(", ");return a[0].toUpperCase()+a.slice(1)}function N_(i,t,e){const n=t.econ[0],s=t.readHit[0],r=t.readHit[1];return Kr(z("h1",null,U_(t)),z("div",{class:"cols"},z("div",null,z("h2",null,`Claim after sol ${t.turn}`),Ln(ui[0],`${i.sides[0].claim}  (+${t.claimGain[0]})`,"us"),Ln(ui[1],`${i.sides[1].claim}  (+${t.claimGain[1]})`,"them"),Ln("Your rocket",Bn(i.sides[0].ascent/Ye)),Ln("Their rocket",Bn(i.sides[1].ascent/Ye))),z("div",null,z("h2",null,"Base"),Ln("Methane made",`${te(n.methane)} kg`),Ln("Fuelling rovers",`−${te(n.refuelled)} kg`),n.toAscent?Ln("Into the rocket",`−${te(n.toAscent)} kg`):null,Ln("Left in the tank",`${te(i.sides[0].ch4)} kg`),Ln("Parts in store",te(i.sides[0].parts)),Ln("Workshop",n.built==="solar"?"solar array added":n.built?`${n.built} rolled out`:t.orders[0].build?"not enough parts":"nothing ordered",n.built||!t.orders[0].build?"":"warn")),e.mind??z("div",null,z("h2",null,"Who read whom"),z("p",{style:"margin:4px 0 8px"},t.orders[0].read?z("span",null,"You expected them at ",z("b",null,t.orders[0].read),s===null?". They stayed home.":s?". Right, and your aim was sharper there.":". They went elsewhere."):"You named no site this sol, so there was nothing to gain."),z("p",{style:"margin:0"},t.orders[1].read?z("span",null,"They expected you at ",z("b",null,t.orders[1].read),r===null?". You stayed home.":r?z("span",{class:"warn"},". Right, and they shot better for it."):". You were not there."):"They made no guess."))),z("div",{class:"foot"},z("button",{class:"btn",onclick:e.again},"Watch again"),z("button",{class:"btn go",onclick:e.next},i.winner!==null?"See how it ended":`Plan sol ${i.turn}`)))}function F_(i,t,e){const n=i.winner,s=o=>t.reduce((l,c)=>l+c.lost[o===0?1:0].length,0),r=o=>{const l=t.filter(c=>c.readHit[o]!==null);return l.length?`${l.filter(c=>c.readHit[o]).length} of ${l.length}`:"none"},a=(o,l,c)=>z("tr",null,z("td",null,o),z("td",{class:"us num"},l),z("td",{class:"them num"},c));return Kr(z("h1",null,n==="draw"?"A draw":n===0?"You hold the crater":"Karst holds the crater"),z("p",null,y_(i.reason,n)),z("div",{class:"cols"},O_(t),z("table",{style:"border-spacing:0 6px;width:100%"},z("tr",{class:"cap"},z("td"),z("td",null,ui[0]),z("td",null,ui[1])),a("Claim",String(i.sides[0].claim),String(i.sides[1].claim)),a("Rovers destroyed",String(s(0)),String(s(1))),a("Reads that were right",r(0),r(1)),a("Methane made",`${te(t.reduce((o,l)=>o+l.econ[0].methane,0))} kg`,`${te(t.reduce((o,l)=>o+l.econ[1].methane,0))} kg`),a("Rocket",Bn(i.sides[0].ascent/Ye),Bn(i.sides[1].ascent/Ye)))),z("div",{class:"foot"},z("button",{class:"btn",onclick:e.again},"Watch the last battle"),z("button",{class:"btn",onclick:e.title},"Title"),z("button",{class:"btn go",onclick:e.fresh},"New match")))}function O_(i,t){const s=Math.max(1,i.length),r=[[0,0]];for(const m of i)r.push([r[r.length-1][0]+m.claimGain[0],r[r.length-1][1]+m.claimGain[1]]);const a=Math.max(10,...r.flat()),o=m=>30+m/s*350,l=m=>166-m/a*146,c=m=>r.map((_,d)=>`${d?"L":"M"}${o(d).toFixed(1)} ${l(_[m]).toFixed(1)}`).join(""),h=z("figure",{style:"margin:0"}),u=r[r.length-1];let f=l(u[0])+5,g=l(u[1])+5;if(Math.abs(f-g)<17){const m=(f+g)/2,_=u[0]>=u[1]?-8.5:8.5;f=m+_,g=m-_}return h.innerHTML=`<svg viewBox="0 0 420 190" width="100%" role="img" aria-label="Claim by sol">
    <g stroke="rgba(242,234,223,.14)">${[0,.5,1].map(m=>`<path d="M30 ${l(a*m)}H380"/>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="end">${[0,.5,1].map(m=>`<text x="24" y="${l(a*m)+4}">${Math.round(a*m)}</text>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="middle"><text x="${o(s)}" y="185">sol ${s}</text><text x="${o(0)}" y="185">start</text></g>
    <path d="${c(1)}" fill="none" stroke="#f07c4e" stroke-width="2.500"/><path d="${c(0)}" fill="none" stroke="#a9cfe2" stroke-width="2.500"/>
    <g font-size="16" font-weight="600"><text x="${o(s)+7}" y="${f}" fill="#a9cfe2">${u[0]}</text><text x="${o(s)+7}" y="${g}" fill="#f07c4e">${u[1]}</text></g></svg>`,h}const Da="redline.match",B_="opening",Sn=document.getElementById("ui");class k_{stage;field;rig;tags;director;hud;phase="title";match;difficulty=qe.difficulty;orders=Pa();selected=null;verb="move";readMode=!1;auto=!0;hover=null;history=[];report=null;ownersBefore={};battleView=null;enemy=null;enemyReady=!1;overlay=null;paths=new Map;sightOn=!1;statsBox=z("div",{class:"stats"});last=performance.now();lastDraw=0;frames=0;fpsCap=Number(new URLSearchParams(location.search).get("fps"))||0;constructor(){x_();const t=document.getElementById("view");this.stage=new Og(t,qe.quality),this.field=new n_(this.stage),this.rig=new s_(this.stage.camera,t,(e,n)=>this.field.ground.terrain?.at(e,n)??0),this.tags=new R_(this.field),this.director=new a_(this.field,this.rig),this.hud=new Hc(this),this.tags.onSite=e=>this.clickSite(e),this.tags.onUnit=e=>this.clickUnit(e),this.tags.onHover=e=>{this.hover=e,this.phase==="plan"&&this.drawOrders()},this.rig.onUserMove=()=>{this.phase==="battle"&&this.auto&&this.setAuto(!1)},this.field.onEvent=e=>this.battleView?.say(e),this.field.onEnd=()=>{this.phase==="battle"&&setTimeout(()=>this.phase==="battle"&&this.showReport(),900)},t.addEventListener("pointerup",e=>this.clickGround(e)),window.addEventListener("resize",()=>this.stage.resize()),window.addEventListener("keydown",e=>this.key(e)),document.addEventListener("visibilitychange",()=>this.last=performance.now()),this.title(),requestAnimationFrame(e=>this.frame(e))}clearUi(){Sn.replaceChildren(),qe.showStats&&Sn.append(this.statsBox),this.overlay=null,this.battleView=null}sunFor(t,e){this.stage.setSun(-.74+(t-1)*.035,.235-(t-1)*.004,e),this.field.ground.bake()}title(){this.phase="title",this.match=Fc({seed:B_}),this.field.load(this.match),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.sunFor(1,.12),this.tags.hidden=!0;const t=Xe(this.match,0)[0];this.rig.enabled=!1,this.rig.go({x:t.x-8,z:t.z-22,yaw:2.5,pitch:.1,dist:86},!0),this.clearUi();const e=kc(Da);Sn.append(...L_({canContinue:e?.v===1&&e.match.winner===null?`Continue, sol ${e.match.turn}`:null,start:()=>this.newMatch(),resume:()=>this.resume(),help:()=>this.openHelp(),quality:n=>this.setQuality(n),extras:[],options:[]}))}setQuality(t){Yr({quality:t}),this.stage.setQuality(t)}newMatch(t=Math.random().toString(36).slice(2,9)){this.difficulty=qe.difficulty,this.match=Fc({seed:t,handicap:[1,m_[this.difficulty]]}),this.history=[],this.planView=null,this.orders=Pa(),this.field.load(this.match),this.planPhase(!0)}resume(){const t=kc(Da);if(!t)return this.newMatch();this.match=t.match,this.difficulty=t.difficulty,this.orders=t.orders,this.history=t.history,this.field.load(this.match),this.planPhase(!0)}save(){const t=this.history.map(({battle:e,...n})=>n);ru(Da,this.match.winner===null?{v:1,match:this.match,difficulty:this.difficulty,orders:this.orders,history:t}:null)}planPhase(t=!1){this.phase="plan",this.paths.clear(),this.field.showState(this.match,0),this.sunFor(this.match.turn,this.match.dust[this.match.turn-1]??0),this.tags.hidden=!1,this.rig.enabled=!0,this.clearUi(),this.keepSensibleOrders();const e=Xe(this.match,0);e.some(r=>r.id===this.selected)||(this.selected=e[0]?.id??null),this.verb="move",this.readMode=!1,t?this.rig.go(this.overview(),!0):this.rig.go(this.planView??this.overview()),this.save(),this.enemyReady=!1;const n=this.match.turn,s=this.match;this.enemy=this.askEnemy().then(r=>(this.match===s&&s.turn===n&&(this.enemyReady=!0,this.phase==="plan"&&this.hud.refreshCommit()),r)),this.hud=new Hc(this),this.hud.mount(Sn),this.drawOrders()}overview(){return{x:-258,z:216,yaw:2.36,pitch:.86,dist:1330*Math.max(1,1.7/this.stage.aspect)}}planView=null;async askEnemy(){return{orders:(await p_(iu(this.match,1),this.difficulty)).orders}}keepSensibleOrders(){const t=this.orders;this.orders={...Pa(),power:{...t.power},ascent:t.ascent,build:t.build};for(const e of Xe(this.match,0)){const n=t.units[e.id];if(!n||n.do==="hold"||!n.to)continue;const s=ve(n.to);Math.hypot(s.x-e.x,s.z-e.z)<70||n.do==="raid"&&this.match.sites[n.to].owner!==1||(this.orders.units[e.id]={...n})}}route(t){const e=this.orders.units[t],n=this.match.units.find(a=>a.id===t);if(!n||!e||e.do==="hold"||!e.to)return null;const s=`${t}:${e.do}:${e.to}`;let r=this.paths.get(s);if(!r){const a=ve(e.to),o=this.field.ground.terrain,l=Jh(Tn(n.design)),[c,h]=ol(a,0,0),u=Object.values(this.match.sides[0].intel).filter(g=>g.turn>=this.match.turn-1),f=wr(o,n.x,n.z,c,h,{climb:l,hide:e.do==="sneak"?3:e.do==="raid"?1.2:0,avoid:u});r={path:f,time:yx(o,f,n.x,n.z,Io[e.do],l)},this.paths.set(s,r)}return r}eta(t){return this.route(t)?.time??null}select(t,e=!1){this.selected=t,this.readMode=!1;const n=this.match.units.find(r=>r.id===t),s=t?this.orders.units[t]:void 0;this.verb=s?s.do:"move",n&&e&&this.rig.go({x:n.x,z:n.z,dist:Math.min(this.rig.view.dist,420)}),this.changed()}setVerb(t){if(!this.selected)return;this.verb=t,this.readMode=!1;const e=this.orders.units[this.selected];t==="hold"?this.orders.units[this.selected]={do:"hold",to:null}:e?.to&&(t!=="raid"||this.match.sites[e.to].owner===1)&&(this.orders.units[this.selected]={do:t,to:e.to}),this.changed()}toggleRead(){this.readMode=!this.readMode,this.changed()}changed(){this.hud.refresh(),this.drawOrders()}menu(){this.openMenu()}enemyLine(){return this.enemyReady?"Karst has sealed its orders":"Karst is planning"}clickSite(t){if(this.phase!=="plan"||this.overlay)return;if(this.readMode)return this.orders.read=this.orders.read===t?null:t,this.readMode=!1,this.changed();if(!this.selected)return;let e=this.verb==="hold"?"move":this.verb;e==="raid"&&(this.match.sites[t].owner!==1||t===Ti[1])&&(e="move"),this.verb=e,this.orders.units[this.selected]={do:e,to:t},this.changed()}clickUnit(t){if(this.phase==="plan"){const e=this.match.units.find(n=>n.id===t);e&&e.side===0&&!e.fixed?this.select(t):e&&this.clickSite(bc(e.x,e.z).site.id)}else this.phase==="battle"&&(this.setAuto(!1),this.follow=t)}follow=null;ray=new Nd;clickGround(t){if(this.phase!=="plan"||this.rig.moved>6||t.button!==0||this.overlay)return;this.ray.setFromCamera(new At(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight)*2+1),this.stage.camera);const e=this.field.ground.terrain,n=this.ray.ray.origin.clone(),s=this.ray.ray.direction;for(let r=0;r<900;r++)if(n.addScaledVector(s,4),Math.abs(n.x)<800&&Math.abs(n.z)<800&&n.y<e.at(n.x,n.z)){const a=Xe(this.match,0).map(l=>({x:l,d:Math.hypot(l.x-n.x,l.z-n.z)})).sort((l,c)=>l.d-c.d)[0];if(a&&a.d<14)return this.select(a.x.id);const o=bc(n.x,n.z);o.dist<75&&this.clickSite(o.site.id);return}}drawOrders(){if(this.phase!=="plan")return;const t=this.field.supplyRibbons(this.match);for(const s of Xe(this.match,0)){const r=this.route(s.id);if(!r)continue;const a=s.id===this.selected;t.push({points:[[s.x,s.z],...r.path],color:Ms[0],width:a?3:2,dash:this.orders.units[s.id].do==="sneak"?9:22,arrow:!0,alpha:a?.95:.6})}this.field.setRibbons(t);const e=[],n=this.match.units.find(s=>s.id===this.selected);if(n&&e.push({x:n.x,z:n.z,r:13,color:Ms[0],alpha:.95}),this.orders.read){const s=ve(this.orders.read);e.push({x:s.x,z:s.z,r:62,color:Ms[1],alpha:.9,width:2},{x:s.x,z:s.z,r:Zh,color:Ms[1],alpha:.4,dash:20})}if(this.hover&&Gg(this.hover)){const s=ve(this.hover);e.push({x:s.x,z:s.z,r:58,color:15919839,alpha:.7})}this.field.setRings(e);for(const s of le)this.tags.setNote(s.id,this.match.sites[s.id].wrecked>0?"sabotaged":""),this.tags.setTip(s.id,T_(this.match,s.id));this.showSight()}showSight(){const t=this.match.units.find(e=>e.id===this.selected);if(!this.sightOn||!t||this.phase!=="plan")return this.field.ground.showSight(null);this.field.ground.showSight({x:t.x,z:t.z,eye:5,range:Br(this.match.dust[this.match.turn-1]??0)})}busy=!1;async execute(){if(!(this.phase!=="plan"||this.busy||!this.enemy)){this.busy=!0;try{const t=await this.enemy;if(this.phase!=="plan")return;this.ownersBefore=Object.fromEntries(Object.entries(this.match.sites).map(([e,n])=>[e,n.owner])),this.report=u_(this.match,[this.orders,t.orders]),this.planView=this.rig.view,this.history.push(this.report),this.save(),this.startBattle()}finally{this.busy=!1}}}startBattle(){this.phase="battle",this.clearUi(),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.rig.enabled=!0,this.auto=!0,this.follow=null,this.director.reset(),this.field.startBattle(this.report,this.ownersBefore);const t=z("header",{class:"top"});Bo(t,{...this.match,turn:this.report.turn,sides:this.match.sides.map((e,n)=>({...e,claim:e.claim-this.report.claimGain[n]}))},()=>this.openMenu()),Sn.append(t),this.battleView=new C_({field:this.field,auto:!0,setAuto:e=>this.setAuto(e),finish:()=>this.showReport(),watched:()=>this.watched()}),this.battleView.mount(Sn)}watched(){const t=this.auto?this.director.watching:this.follow??this.director.watching,e=t?this.field.units.get(t):null;return e&&e.hp>0&&this.field.isVisible(e)?e:null}setAuto(t){this.auto=t,t&&(this.director.reset(),this.follow=null),this.battleView&&(this.battleView.host.auto=t,this.battleView.refresh())}showReport(){if(this.phase!=="battle")return;this.phase="report",this.field.playing=!1,this.clearUi(),this.field.seek(this.report.battle.duration),this.field.keepWrecks(),this.tags.hidden=!0;const t=z("header",{class:"top"});Bo(t,this.match,()=>this.openMenu()),Sn.append(t,N_(this.match,this.report,{next:()=>this.match.winner!==null?this.showEnd():this.planPhase(),again:()=>this.replay()})),this.focusFirst()}replay(){this.tags.hidden=!1,this.startBattle()}showEnd(){this.phase="end",this.clearUi(),this.tags.hidden=!0;const t=this.match.winner;if(this.match.reason==="ascent"&&t!=="draw"&&t!==null){const e=ve(Ti[t]);this.field.startLaunch(t),this.rig.go({x:e.x,z:e.z,dist:260,pitch:.16,yaw:2.4},!0)}else{const e=ve(Ti[t===1?1:0]);this.rig.go({x:e.x,z:e.z,dist:190,pitch:.2,yaw:2.36+(t===1?.5:0)},!0)}Sn.append(F_(this.match,this.history,{fresh:()=>this.newMatch(),title:()=>this.title(),again:()=>this.replay()})),this.focusFirst()}focusFirst(){Sn.querySelector(".sheet .btn.go")?.focus({preventScroll:!0})}open(t){this.overlay?.remove(),this.overlay=t,Sn.append(t),t.querySelector(".btn.go")?.focus({preventScroll:!0})}close=()=>{this.overlay?.remove(),this.overlay=null,qe.showStats?Sn.append(this.statsBox):this.statsBox.remove()};openHelp(){this.open(D_(this.close))}openMenu(){this.field.playing=!1,this.open(I_({close:this.close,quit:()=>this.title(),help:()=>this.openHelp(),quality:t=>this.setQuality(t)}))}key(t){if(!(t.target?.closest?.("input,select,textarea")&&t.key!=="Escape")){if(t.key==="Escape"){this.overlay?this.close():this.readMode?this.toggleRead():this.phase!=="title"&&this.openMenu();return}if(!(this.overlay||t.ctrlKey||t.metaKey||t.altKey))if(this.phase==="plan"){const e=Xe(this.match,0);if(t.key==="Tab"&&!t.target?.closest?.("button")){const n=e.findIndex(s=>s.id===this.selected);this.select(e[(n+(t.shiftKey?e.length-1:1))%e.length]?.id??null)}else if(/^[1-5]$/.test(t.key))this.setVerb(Kh[+t.key-1]);else if(t.key==="r")this.toggleRead();else if(t.key==="c")this.rig.go(this.overview());else if(t.key==="v")this.sightOn=!this.sightOn,this.showSight();else if(t.key==="Enter"&&!t.target?.closest?.("button"))this.execute();else return;t.preventDefault()}else this.phase==="battle"&&t.key===" "&&(t.preventDefault(),this.battleView?.toggle())}}targetFps(){return document.hidden?1:this.fpsCap?this.fpsCap:this.stage.settings.fps}frame(t){requestAnimationFrame(r=>this.frame(r));const e=this.targetFps();if(t-this.lastDraw<1e3/e-3)return;const n=t-this.last;this.last=this.lastDraw=t;const s=Math.min(.25,Math.max(0,n/1e3));this.step(s),e>=60&&n<400&&this.stage.adapt(n)}step(t){if((this.phase==="title"||this.phase==="end")&&this.rig.go({yaw:this.rig.view.yaw+t*.006}),this.phase==="battle"){if(this.auto)this.director.update(this.field.playing?t*this.field.speed:0);else if(this.follow){const e=this.field.units.get(this.follow);e&&this.rig.go({x:e.x,z:e.z})}}if(this.field.update(t),this.rig.update(t),this.stage.sky.position.copy(this.stage.camera.position),this.stage.aimShadow(this.rig.target,Math.max(60,Math.min(420,this.rig.dist*.75))),this.stage.camera.updateMatrixWorld(),this.tags.update(this.stage.camera,this.phase==="plan"?this.selected:null,this.hover,this.ghosts()),this.battleView?.update(),this.stage.render(),this.frames++,qe.showStats){const e=this.stage.memory(),n=this.stage.stats;this.statsBox.textContent=`video memory  ~${te(e.total)} MB
triangles     ${te(n.triangles)}
draw calls    ${n.calls}
resolution    ${Math.round(this.stage.scale*100)}%
frame         ${n.ms.toFixed(1)} ms`}}none=new Set;ghosts(){if(this.phase!=="plan")return this.none;const t=new Set;for(const e of Object.values(this.match.sides[0].intel))e.turn<this.match.turn-1&&t.add(e.id);return t}}window.redline=new k_;
