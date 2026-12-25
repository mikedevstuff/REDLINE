(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Hl="188",jd=0,Ac=1,tf=2,sr=1,ef=2,tr=3,ni=0,Qe=1,Je=2,Es=0,rr=1,_a=2,Rc=3,Cc=4,gu=5,ys=100,nf=101,sf=102,rf=103,xu=104,af=200,Fo=201,of=202,lf=203,vu=204,_u=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,xf=214,ko=0,Oo=1,Bo=2,ar=3,zo=4,Ho=5,Go=6,Vo=7,Gl=0,vf=1,_f=2,ti=0,Mu=1,yu=2,Su=3,wu=4,bu=5,Eu=6,Tu=7,Au=300,Oi=301,ns=302,aa=303,oa=304,Ma=1e3,pi=1001,Wo=1002,Ee=1003,qa=1004,Lc=1005,Ce=1006,Mf=1007,Bi=1008,rn=1009,Ru=1010,Cu=1011,or=1012,Vl=1013,ii=1014,wn=1015,An=1016,Wl=1017,$l=1018,As=1020,Lu=35902,Pu=35899,Du=1021,Iu=1022,bn=1023,yi=1026,ui=1027,Oa=1028,Xl=1029,ei=1030,ql=1031,Yl=1033,la=33776,ca=33777,ha=33778,ua=33779,$o=35840,Xo=35841,qo=35842,Yo=35843,Ko=36196,Zo=37492,Jo=37496,Qo=37488,jo=37489,ya=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,xl=36495,vl=36283,_l=36284,Sa=36285,Ml=36286,yf=3200,wa=0,Sf=1,Li="",yn="srgb",lr="srgb-linear",ba="linear",se="srgb",Ya=7680,wf=519,bf=512,Ef=513,Tf=514,Nu=515,Af=516,Rf=517,Uu=518,Fu=519,Cf=35044,Lf=35048,Pc="300 es",Fn=2e3,cr=2001;function Pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){const i=Ea("canvas");return i.style.display="block",i}const Dc={};function Ic(...i){const t="THREE."+i.shift();console.log(t,...i)}function ku(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=ku(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){const t=i.join(" ");t in Dc||(Dc[t]=!0,Ut(...i))}function If(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Nf={[ko]:ko,[Bo]:Go,[zo]:zo,[ar]:Ho,[Oo]:Oo,[Go]:Bo,[Vo]:Vo,[Ho]:ar};class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ka=Math.PI/180,yl=180/Math.PI;function Sr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Uf(i,t){return(i%t+t)%t}function Za(i,t,e){return(1-e)*i+e*t}function Sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class Rt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==f){let m=l*u+c*p+h*f+d*x;m<0&&(u=-u,p=-p,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+f*o,d=d*g+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-o*p,t[e+2]=c*f+h*p+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new k,Nc=new En;class Ot{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],v=s[1],y=s[4],M=s[7],R=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*y+l*S,r[6]=a*g+o*M+l*_,r[1]=c*x+h*v+d*R,r[4]=c*m+h*y+d*S,r[7]=c*g+h*M+d*_,r[2]=u*x+p*v+f*R,r[5]=u*m+p*y+f*S,r[8]=u*g+p*M+f*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=e*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/f;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qa=new Ot,Uc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const Kt=Of();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Bf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Ea("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zf=0;class Zl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ja(s[a].image)):r.push(ja(s[a]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let Hf=0;const to=new k;class je extends ss{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=pi,s=pi,r=Ce,a=Bi,o=bn,l=rn,c=je.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Sr(),this.name="",this.source=new Zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Au;je.DEFAULT_ANISOTROPY=1;class _e{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Xt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,R=(g+1)/2,S=(h+u)/4,_=(d+x)/4,w=(f+m)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ou extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vf extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Gt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,x,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,f=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*d,f=o*h,x=o*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=f*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,$f)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),bi.crossVectors(n,cn),bi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),bi.crossVectors(n,cn)),bi.normalize(),Tr.crossVectors(cn,bi),s[0]=bi.x,s[4]=Tr.x,s[8]=cn.x,s[1]=bi.y,s[5]=Tr.y,s[9]=cn.y,s[2]=bi.z,s[6]=Tr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],M=n[11],R=n[15],S=s[0],_=s[4],w=s[8],L=s[12],C=s[1],F=s[5],D=s[9],N=s[13],P=s[2],A=s[6],z=s[10],O=s[14],V=s[3],H=s[7],q=s[11],tt=s[15];return r[0]=a*S+o*C+l*P+c*V,r[4]=a*_+o*F+l*A+c*H,r[8]=a*w+o*D+l*z+c*q,r[12]=a*L+o*N+l*O+c*tt,r[1]=h*S+d*C+u*P+p*V,r[5]=h*_+d*F+u*A+p*H,r[9]=h*w+d*D+u*z+p*q,r[13]=h*L+d*N+u*O+p*tt,r[2]=f*S+x*C+m*P+g*V,r[6]=f*_+x*F+m*A+g*H,r[10]=f*w+x*D+m*z+g*q,r[14]=f*L+x*N+m*O+g*tt,r[3]=v*S+y*C+M*P+R*V,r[7]=v*_+y*F+M*A+R*H,r[11]=v*w+y*D+M*z+R*q,r[15]=v*L+y*N+M*O+R*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*u,y=o*p-c*d,M=o*u-l*d,R=a*p-c*h,S=a*u-l*h,_=a*d-o*h;return e*(x*v-m*y+g*M)-n*(f*v-m*R+g*S)+s*(f*y-x*R+g*_)-r*(f*M-x*S+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*a,y=e*l-s*a,M=e*c-r*a,R=n*l-s*o,S=n*c-r*o,_=s*c-r*l,w=h*x-d*f,L=h*m-u*f,C=h*g-p*f,F=d*m-u*x,D=d*g-p*x,N=u*g-p*m,P=v*N-y*D+M*F+R*C-S*L+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=(o*N-l*D+c*F)*A,t[1]=(s*D-n*N-r*F)*A,t[2]=(x*_-m*S+g*R)*A,t[3]=(u*S-d*_-p*R)*A,t[4]=(l*C-a*N-c*L)*A,t[5]=(e*N-s*C+r*L)*A,t[6]=(m*M-f*_-g*y)*A,t[7]=(h*_-u*M+p*y)*A,t[8]=(a*D-o*C+c*w)*A,t[9]=(n*C-e*D-r*w)*A,t[10]=(f*S-x*M+g*v)*A,t[11]=(d*M-h*S-p*v)*A,t[12]=(o*L-a*F-l*w)*A,t[13]=(e*F-n*L+s*w)*A,t[14]=(x*y-f*R-m*v)*A,t[15]=(h*R-d*y+u*v)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,x=a*h,m=a*d,g=o*d,v=l*c,y=l*h,M=l*d,R=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*R,s[1]=(p+M)*R,s[2]=(f-y)*R,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(f+y)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);const c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Fn)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===cr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s);let f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Fn)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===cr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new k,Pn=new Gt,Wf=new k(0,0,0),$f=new k(1,1,1),bi=new k,Tr=new k,cn=new k,kc=new Gt,Oc=new En;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xf=0;const Bc=new k,hs=new En,ri=new Gt,Ar=new k,Gs=new k,qf=new k,Yf=new En,zc=new k(1,0,0),Hc=new k(0,1,0),Gc=new k(0,0,1),Vc={type:"added"},Kf={type:"removed"},us={type:"childadded",child:null},eo={type:"childremoved",child:null};let no=!0,io=!0;class on extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new k,e=new Hn,n=new En,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ot}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=no,this.matrixWorldAutoUpdate=io,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Gs,Ar,this.up):ri.lookAt(Ar,Gs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ri),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vc),us.child=t,this.dispatchEvent(us),us.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),eo.child=t,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vc),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),no}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),no=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),io}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),io=t}}on.DEFAULT_UP=new k(0,1,0);class an extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zf={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Uf(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ro(a,r,t+1/3),this.g=ro(a,r,t),this.b=ro(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){const n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Kt.workingToColorSpace(Ve.copy(this),t),Math.round(Xt(Ve.r*255,0,255))*65536+Math.round(Xt(Ve.g*255,0,255))*256+Math.round(Xt(Ve.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=yn){Kt.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Xi),Dn.s===0&&(Dn.h=Xi.h),Xi.s===0&&(Xi.h=Dn.h);const n=Za(Dn.h,Xi.h,e),s=Za(Dn.s,Xi.s,e),r=Za(Dn.l,Xi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Dt;Dt.NAMES=Bu;class wl extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new k,ai=new k,ao=new k,oi=new k,ds=new k,fs=new k,Wc=new k,oo=new k,lo=new k,co=new k,ho=new _e,uo=new _e,fo=new _e;class Pi{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ai.subVectors(n,e),ao.subVectors(t,e);const a=In.dot(In),o=In.dot(ai),l=In.dot(ao),c=ai.dot(ai),h=ai.dot(ao),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ai.subVectors(t,e),In.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),In.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ds.subVectors(s,n),fs.subVectors(r,n),oo.subVectors(t,n);const l=ds.dot(oo),c=fs.dot(oo);if(l<=0&&c<=0)return e.copy(n);lo.subVectors(t,s);const h=ds.dot(lo),d=fs.dot(lo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ds,a);co.subVectors(t,r);const p=ds.dot(co),f=fs.dot(co);if(f>=0&&p<=f)return e.copy(r);const x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(fs,o);const m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Wc.subVectors(r,s),o=(d-h)/(d-h+(p-f)),e.copy(s).addScaledVector(Wc,o);const g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class rs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vs),Cr.subVectors(this.max,Vs),ps.subVectors(t.a,Vs),ms.subVectors(t.b,Vs),gs.subVectors(t.c,Vs),!po(Jf,ps,ms,gs,Cr)))return!1;Ei.subVectors(ms,ps),Ti.subVectors(gs,ms),qi.subVectors(ps,gs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return po(e,ps,ms,gs,Cr)?(Lr.crossVectors(Ei,Ti),e=[Lr.x,Lr.y,Lr.z],po(e,ps,ms,gs,Cr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new k,new k,new k,new k,new k,new k,new k,new k],Nn=new k,Rr=new rs,ps=new k,ms=new k,gs=new k,Ei=new k,Ti=new k,qi=new k,Vs=new k,Cr=new k,Lr=new k,Yi=new k,Jf=[1,0,0,0,1,0,0,0,1];function po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);const o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Re=new k,Pr=new Rt;let Qf=0;class Bn extends ss{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ff(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.array)}}class zu extends Bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hu extends Bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Bn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const jf=new rs,Ws=new k,mo=new k;class Fs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(mo)),this.expandByPoint(Ws.copy(t.center).sub(mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let tp=0;const Mn=new Gt,go=new on,xs=new k,hn=new rs,$s=new rs,Vn=new k,Dr=new k,Ir=new k;class Me extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?Hu:zu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,hn.min),Ir.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Dr.addVectors(hn.min,$s.min),Ir.addVectors(hn.max,$s.max),hn.expandByPoint(Dr),hn.expandByPoint(Ir)):(hn.expandByPoint($s.min),hn.expandByPoint($s.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Vn.add(xs)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new k,l[L]=new k;const h=new k,d=new k,u=new k,p=new Rt,f=new Rt,x=new Rt,m=new k,g=new k;function v(L,C,F){c[L]=c[C]=c[F]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,F),d.sub(h),u.sub(h),f.sub(p),x.sub(p);const D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(D),o[L].add(m),o[C].add(m),o[F].add(m),l[L].add(g),l[C].add(g),l[F].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,C=y.length;L<C;++L){const F=y[L],D=F.start,N=F.count;for(let P=D,A=Math.min(t.count,D+N);P<A;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new k,R=new k,S=new k,_=new k;function w(L){S.fromBufferAttribute(s,L),_.copy(S);const C=o[L];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,C);const D=R.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,C=n.count;L<C;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){const f=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Bn(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xo=new k,ep=new k,np=new Ot;class Ri{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xo.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||np.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ip=0;class as extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=rr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=_u,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ci=new k,vo=new k,Nr=new k,Ur=new k;class Ql{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vo.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Ur.copy(this.origin).sub(vo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Nr),o=Ur.dot(this.direction),l=-Ur.dot(Nr),c=Ur.lengthSq(),h=Math.abs(1-a*a);let d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){const x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vo).addScaledVector(Nr,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,M=Math.abs(l),R=Math.abs(c),S=Math.abs(h);let _,w,L,C,F,D,N,P,A,z,O,V;if(M>=R&&M>=S?(L=l,D=d,A=f,V=g,l>=0?(_=c,w=h,C=u,F=p,N=x,P=m,z=v,O=y):(_=h,w=c,C=p,F=u,N=m,P=x,z=y,O=v)):R>=S?(L=c,D=u,A=x,V=v,c>=0?(_=h,w=l,C=p,F=d,N=m,P=f,z=y,O=g):(_=l,w=h,C=d,F=p,N=f,P=m,z=g,O=y)):(L=h,D=p,A=m,V=y,h>=0?(_=l,w=c,C=d,F=u,N=f,P=x,z=g,O=v):(_=c,w=l,C=u,F=d,N=x,P=f,z=v,O=g)),L===0)return null;const H=_/L,q=w/L,tt=1/L,pt=C-H*D,It=F-q*D,K=N-H*A,rt=P-q*A,ot=z-H*V,Tt=O-q*V,gt=ot*rt-Tt*K,Ft=pt*Tt-It*ot,ve=K*It-rt*pt;if(s){if(gt<0||Ft<0||ve<0)return null}else if((gt<0||Ft<0||ve<0)&&(gt>0||Ft>0||ve>0))return null;const Ct=gt+Ft+ve;if(Ct===0)return null;const Qt=tt*(gt*D+Ft*A+ve*V);return(Ct>0?Qt<0:Qt>0)?null:this.at(Qt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ba extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $c=new Gt,Ki=new Ql,Fr=new Fs,Xc=new k,kr=new k,Or=new k,Br=new k,qc=new k,Yc=new k,Kc=new k,zr=new Rt,Hr=new Rt,Gr=new Rt,_o=new _e,Vr=new _e,Zc=new k,Wr=new k;class ie extends on{constructor(t=new Me,e=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){Vr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(_o.fromBufferAttribute(a[c],e),o?Vr.addScaledVector(_o,d):Vr.addScaledVector(_o.sub(n),d))}n.add(Vr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Fr,Xc)===null||Ki.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&($c.copy(r).invert(),Ki.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){const m=u[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=y;M<R;M+=3){const S=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);s=$r(this,g,t,n,c,h,d,S,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){const v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=$r(this,a,t,n,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){const m=u[f],g=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,R=y;M<R;M+=3){const S=M,_=M+1,w=M+2;s=$r(this,g,t,n,c,h,d,S,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){const v=m,y=m+1,M=m+2;s=$r(this,a,t,n,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function sp(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:i}}function $r(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,kr),i.getVertexAttribute("position",l,Or),i.getVertexAttribute("position",c,Br);const h=sp(i,t,e,n,kr,Or,Br,Zc);if(h){const d=new k;Pi.getBarycoord(Zc,kr,Or,Br,d),s&&(i.getVertexAttribute("uv",o,zr),i.getVertexAttribute("uv",l,Hr),i.getVertexAttribute("uv",c,Gr),h.uv=new Rt().addScaledVector(zr,d.x).addScaledVector(Hr,d.y).addScaledVector(Gr,d.z)),r&&(i.getVertexAttribute("uv1",o,zr),i.getVertexAttribute("uv1",l,Hr),i.getVertexAttribute("uv1",c,Gr),h.uv1=new Rt().addScaledVector(zr,d.x).addScaledVector(Hr,d.y).addScaledVector(Gr,d.z)),a&&(i.getVertexAttribute("normal",o,qc),i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",c,Kc),h.normal=new k().addScaledVector(qc,d.x).addScaledVector(Yc,d.y).addScaledVector(Kc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};Pi.getNormal(kr,Or,Br,u.normal),h.face=u,h.barycoord=d}return h}class Qi extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,h=Ee,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new Gt,Jc=new Gt,Xr=[],Qc=new rs,rp=new Gt,Xs=new ie,qs=new Fs;class zi extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Qc.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Qc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),qs.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Jc.multiplyMatrices(n,vs),Xs.matrixWorld=Jc,Xs.raycast(t,Xr);for(let a=0,o=Xr.length;a<o;a++){const l=Xr[a];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Oa,wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Zi=new Fs,ap=new Rt(.5,.5),qr=new k;class hr{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,g-f,R-v).normalize(),s[1].setComponents(c+a,p+h,g+f,R+v).normalize(),s[2].setComponents(c+o,p+d,g+x,R+y).normalize(),s[3].setComponents(c-o,p-d,g-x,R-y).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,g-m,R-M).normalize();else if(s[4].setComponents(c-l,p-u,g-m,R-M).normalize(),e===Fn)s[5].setComponents(c+l,p+u,g+m,R+M).normalize();else if(e===cr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);const e=ap.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jc=new Gt;class jl{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hr),n[s].setFromProjectionMatrix(jc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new jl().copy(this)}}class Gu extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ta=new k,Aa=new k,th=new Gt,Ys=new Ql,Yr=new Fs,Mo=new k,eh=new k;class op extends on{constructor(t=new Me,e=new Gu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Aa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new $t(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;th.copy(s).invert(),Ys.copy(t.ray).applyMatrix4(th);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){const g=h.getX(x),v=h.getX(x+1),y=Kr(this,t,Ys,l,g,v,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(f-1),m=h.getX(p),g=Kr(this,t,Ys,l,x,m,f-1);g&&e.push(g)}}else{const p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){const g=Kr(this,t,Ys,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Kr(this,t,Ys,l,f-1,p,f-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Aa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ta,Aa,Mo,eh)>n)return;Mo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Mo);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const nh=new k,ih=new k;class lp extends op{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new $t(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vu extends je{constructor(t=[],e=Oi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rs extends je{constructor(t,e,n=ii,s,r,a,o=Ee,l=Ee,c,h=yi,d=1){if(h!==yi&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Wu extends Rs{constructor(t,e=ii,n=Oi,s,r,a=Ee,o=Ee,l,c=yi){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class $u extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class os extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function f(x,m,g,v,y,M,R,S,_,w,L){const C=M/_,F=R/w,D=M/2,N=R/2,P=S/2,A=_+1,z=w+1;let O=0,V=0;const H=new k;for(let q=0;q<z;q++){const tt=q*F-N;for(let pt=0;pt<A;pt++){const It=pt*C-D;H[x]=It*v,H[m]=tt*y,H[g]=P,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=S>0?1:-1,h.push(H.x,H.y,H.z),d.push(pt/_),d.push(1-q/w),O+=1}}for(let q=0;q<w;q++)for(let tt=0;tt<_;tt++){const pt=u+tt+A*q,It=u+tt+A*(q+1),K=u+(tt+1)+A*(q+1),rt=u+(tt+1)+A*q;l.push(pt,It,rt),l.push(It,K,rt),V+=6}o.addGroup(p,V,L),p+=V,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class tc extends Me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,p=2*d+u,f=n*2+r,x=s+1,m=new k,g=new k;for(let v=0;v<=f;v++){let y=0,M=0,R=0,S=0;if(v<=n){const L=v/n,C=L*Math.PI/2;M=-h-t*Math.cos(C),R=t*Math.sin(C),S=-t*Math.cos(C),y=L*d}else if(v<=n+r){const L=(v-n)/r;M=-h+L*e,R=t,S=0,y=d+L*u}else{const L=(v-n-r)/n,C=L*Math.PI/2;M=h+t*Math.sin(C),R=t*Math.cos(C),S=t*Math.sin(C),y=d+u+L*d}const _=Math.max(0,Math.min(1,y/p));let w=0;v===0?w=-.5/s:v===f&&(w=.5/s);for(let L=0;L<=s;L++){const C=L/s,F=C*Math.PI*2,D=Math.sin(F),N=Math.cos(F);g.x=-R*N,g.y=M,g.z=R*D,o.push(g.x,g.y,g.z),m.set(-R*N,S,R*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+w,_)}if(v>0){const L=(v-1)*x;for(let C=0;C<s;C++){const F=L+C,D=L+C+1,N=v*x+C,P=v*x+C+1;a.push(F,D,N),a.push(D,P,N)}}}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class zn extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let f=0;const x=[],m=n/2;let g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(p,2));function v(){const M=new k,R=new k;let S=0;const _=(e-t)/n;for(let w=0;w<=r;w++){const L=[],C=w/r,F=C*(e-t)+t;for(let D=0;D<=s;D++){const N=D/s,P=N*l+o,A=Math.sin(P),z=Math.cos(P);R.x=F*A,R.y=-C*n+m,R.z=F*z,d.push(R.x,R.y,R.z),M.set(A,_,z).normalize(),u.push(M.x,M.y,M.z),p.push(N,1-C),L.push(f++)}x.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){const C=x[L][w],F=x[L+1][w],D=x[L+1][w+1],N=x[L][w+1];(t>0||L!==0)&&(h.push(C,F,N),S+=3),(e>0||L!==r-1)&&(h.push(F,D,N),S+=3)}c.addGroup(g,S,0),g+=S}function y(M){const R=f,S=new Rt,_=new k;let w=0;const L=M===!0?t:e,C=M===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),f++;const F=f;for(let D=0;D<=s;D++){const P=D/s*l+o,A=Math.cos(P),z=Math.sin(P);_.x=L*z,_.y=m*C,_.z=L*A,d.push(_.x,_.y,_.z),u.push(0,C,0),S.x=A*.5+.5,S.y=z*.5*C+.5,p.push(S.x,S.y),f++}for(let D=0;D<s;D++){const N=R+D,P=F+D;M===!0?h.push(P,P+1,N):h.push(P+1,P,N),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ec extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ec(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nc extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new k,M=new k,R=new k;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],M),p(e[S+2],R),l(y,M,R,v)}function l(v,y,M,R){const S=R+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const L=v.clone().lerp(M,w/S),C=y.clone().lerp(M,w/S),F=S-w;for(let D=0;D<=F;D++)D===0&&w===S?_[w][D]=L:_[w][D]=L.clone().lerp(C,D/F)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){const C=Math.floor(L/2);L%2===0?(u(_[w][C+1]),u(_[w+1][C]),u(_[w][C])):(u(_[w][C+1]),u(_[w+1][C+1]),u(_[w+1][C]))}}function c(v){const y=new k;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new k;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}f(),d()}function d(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],R=a[v+4],S=Math.max(y,M,R),_=Math.min(y,M,R);S>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function f(){const v=new k,y=new k,M=new k,R=new k,S=new Rt,_=new Rt,w=new Rt;for(let L=0,C=0;L<r.length;L+=9,C+=6){v.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),S.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),R.copy(v).add(y).add(M).divideScalar(3);const F=m(R);x(S,C+0,v,F),x(_,C+2,y,F),x(w,C+4,M,F)}}function x(v,y,M,R){R<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.vertices,t.indices,t.radius,t.detail)}}class ic extends nc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ic(t.radius,t.detail)}}class ur extends Me{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new k,u=new Rt,p=new k,f=new k,x=new k;let m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=e;v++){const y=n+v*h*s,M=Math.sin(y),R=Math.cos(y);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*M,d.y=t[S].y,d.z=t[S].x*R,a.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);const _=l[3*S+0]*M,w=l[3*S+1],L=l[3*S+0]*R;c.push(_,w,L)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const M=y+v*t.length,R=M,S=M+t.length,_=M+t.length+1,w=M+1;r.push(R,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.points,t.segments,t.phiStart,t.phiLength)}}class si extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){const v=g*u-a;for(let y=0;y<c;y++){const M=y*d-r;f.push(M,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const y=v+c*g,M=v+c*(g+1),R=v+1+c*(g+1),S=v+1+c*g;p.push(y,M,S),p.push(M,R,S)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class dr extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new k,u=new k,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],y=g/n,M=a+y*o,R=t*Math.cos(M),S=Math.sqrt(t*t-R*R);let _=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const L=w/e,C=s+L*r;d.x=-S*Math.cos(C),d.y=R,d.z=S*Math.sin(C),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(L+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const y=h[g][v+1],M=h[g][v],R=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&p.push(y,M,S),(g!==n-1||l<Math.PI)&&p.push(M,R,S)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(sh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const hp={clone:Cs,merge:Ze};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fp extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pp extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ra extends as{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mp extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gp extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qu extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class xp extends qu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const yo=new Gt,rh=new k,ah=new k;class vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zr=new k,Jr=new En,Wn=new k;class Yu extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Jr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zr,Jr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ai=new k,oh=new Rt,lh=new Rt;class Un extends Yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,oh,lh),e.subVectors(lh,oh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class za extends Yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _p extends vp{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mp extends qu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new _p}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class yp extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const _s=-90,Ms=1;class sc extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(_s,Ms,t,e);s.layers=this.layers,this.add(s);const r=new Un(_s,Ms,t,e);r.layers=this.layers,this.add(r);const a=new Un(_s,Ms,t,e);a.layers=this.layers,this.add(a);const o=new Un(_s,Ms,t,e);o.layers=this.layers,this.add(o);const l=new Un(_s,Ms,t,e);l.layers=this.layers,this.add(l);const c=new Un(_s,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Sp extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const ch=new Gt;class wp{constructor(t,e,n=0,s=1/0){this.ray=new Ql(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(t,e=!0,n=[]){return El(t,this,n,e),n.sort(hh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)El(t[s],this,n,e);return n.sort(hh),n}}function hh(i,t){return i.distance-t.distance}function El(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)El(r[a],t,e,!0)}}function uh(i,t,e,n){const s=bp(n);switch(e){case Du:return i*t;case Oa:return i*t/s.components*s.byteLength;case Xl:return i*t/s.components*s.byteLength;case ei:return i*t*2/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case Zo:case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case ya:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case rn:case Ru:return{byteLength:1,components:1};case or:case Cu:case An:return{byteLength:2,components:1};case Wl:case $l:return{byteLength:2,components:4};case ii:case Vl:case wn:return{byteLength:4,components:1};case Lu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hl}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hl);function Ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ep(i){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let f=1;f<u.length;f++){const x=u[p],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){const m=u[f];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ANISOTROPY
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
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
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Lp,alphatest_pars_fragment:Pp,aomap_fragment:Dp,aomap_pars_fragment:Ip,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:kp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Wp,color_fragment:$p,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Kp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Qp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:xm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:_m,lights_phong_fragment:Mm,lights_phong_pars_fragment:ym,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:bm,lights_fragment_maps:Em,lights_fragment_end:Tm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Pm,map_fragment:Dm,map_pars_fragment:Im,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:km,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Gm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:$m,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:jm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:v0,transmission_fragment:_0,transmission_pars_fragment:M0,uv_pars_fragment:y0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:b0,background_vert:E0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:L0,depth_vert:P0,depth_frag:D0,distance_vert:I0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:k0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:z0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:$0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:K0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:Q0,points_vert:j0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg};class rc extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Es});r.uniforms.tEquirect.value=e;const a=new ie(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ce),new sc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Zu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sc(1,10,null),this._boxMesh=new ie(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ca(i,t,e){return new rc(i,{minFilter:Bi,generateMipmaps:t,type:An,colorSpace:lr,depthBuffer:e})}function ks(i,t,e){return new qe({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Qe,blending:Es,depthTest:!1,depthWrite:!1})}function dh(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fh(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const rg=256,ph=256,ag=512;class og{constructor(t){this._cubeMapGenerator=new Zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sl(6/r),16),rg),o=Math.min(2*a,ph),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ca(a,!1,!1),n.texture.minFilter=Ce);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lg());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Oi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sl(s),ph),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ca(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function lg(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const _t={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Kn={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Dt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Kn.physical={uniforms:Ze([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Qr={r:0,b:0,g:0},cg=new Gt,Ju=new Ot;Ju.set(-1,0,0,0,1,0,0,0,1);function hg(i,t,e,n,s,r){const a=new Dt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,f=null;function x(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){const _=S.mapping;(_===Oi||_===ns||_===aa||_===oa)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(R):S=t.get(S)}return S}function m(R){const S=R.background;let _=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));const w=R.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){const L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new og(i)),_.renderTarget=f.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(R){let S=!1;const _=x(R);_===null?y(a,o):_&&_.isColor&&(y(_,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,S){const _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new ie(new os(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Cs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ju),c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==se,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new si(2,2),new qe({name:"BackgroundMaterial",uniforms:Cs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,S){R.getRGB(Qr,Xu(i)),e.buffers.color.setClear(Qr.r,Qr.g,Qr.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(a,o)},render:g,addToRenderList:v,dispose:M}}function ug(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(F,D,N,P,A){let z=!1;const O=d(F,P,N,D);r!==O&&(r=O,c(r.object)),z=p(F,P,N,A),z&&f(F,P,N,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(F,D,N,P),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,D,N,P){const A=P.wireframe===!0;let z=n[D.id];z===void 0&&(z={},n[D.id]=z);const O=F.isInstancedMesh===!0?F.id:0;let V=z[O];V===void 0&&(V={},z[O]=V);let H=V[N.id];H===void 0&&(H={},V[N.id]=H);let q=H[A];return q===void 0&&(q=u(l()),H[A]=q),q}function u(F){const D=[],N=[],P=[];for(let A=0;A<e;A++)D[A]=0,N[A]=0,P[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:F,attributes:{},index:null}}function p(F,D,N,P){const A=r.attributes,z=D.attributes;let O=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){const tt=A[H];let pt=z[H];if(pt===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function f(F,D,N,P){const A={},z=D.attributes;let O=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){let tt=z[H];tt===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor));const pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),A[H]=pt,O++}r.attributes=A,r.attributesNum=O,r.index=P}function x(){const F=r.newAttributes;for(let D=0,N=F.length;D<N;D++)F[D]=0}function m(F){g(F,0)}function g(F,D){const N=r.newAttributes,P=r.enabledAttributes,A=r.attributeDivisors;N[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),A[F]!==D&&(i.vertexAttribDivisor(F,D),A[F]=D)}function v(){const F=r.newAttributes,D=r.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==F[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function y(F,D,N,P,A,z,O){O===!0?i.vertexAttribIPointer(F,D,N,A,z):i.vertexAttribPointer(F,D,N,P,A,z)}function M(F,D,N,P){x();const A=P.attributes,z=N.getAttributes(),O=D.defaultAttributeValues;for(const V in z){const H=z[V];if(H.location>=0){let q=A[V];if(q===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){const tt=q.normalized,pt=q.itemSize,It=t.get(q);if(It===void 0)continue;const K=It.buffer,rt=It.type,ot=It.bytesPerElement,Tt=rt===i.INT||rt===i.UNSIGNED_INT||q.gpuType===Vl;if(q.isInterleavedBufferAttribute){const gt=q.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ve=q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ct=0;Ct<H.locationSize;Ct++)g(H.location+Ct,gt.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ct=0;Ct<H.locationSize;Ct++)m(H.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ct=0;Ct<H.locationSize;Ct++)y(H.location+Ct,pt/H.locationSize,rt,tt,Ft*ot,(ve+pt/H.locationSize*Ct)*ot,Tt)}else{if(q.isInstancedBufferAttribute){for(let gt=0;gt<H.locationSize;gt++)g(H.location+gt,q.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<H.locationSize;gt++)m(H.location+gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let gt=0;gt<H.locationSize;gt++)y(H.location+gt,pt/H.locationSize,rt,tt,pt*ot,pt/H.locationSize*gt*ot,Tt)}}else if(O!==void 0){const tt=O[V];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(H.location,tt);break;case 3:i.vertexAttrib3fv(H.location,tt);break;case 4:i.vertexAttrib4fv(H.location,tt);break;default:i.vertexAttrib1fv(H.location,tt)}}}}v()}function R(){L();for(const F in n){const D=n[F];for(const N in D){const P=D[N];for(const A in P){const z=P[A];for(const O in z)h(z[O].object),delete z[O];delete P[A]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;const D=n[F.id];for(const N in D){const P=D[N];for(const A in P){const z=P[A];for(const O in z)h(z[O].object),delete z[O];delete P[A]}}delete n[F.id]}function _(F){for(const D in n){const N=n[D];for(const P in N){const A=N[P];if(A[F.id]===void 0)continue;const z=A[F.id];for(const O in z)h(z[O].object),delete z[O];delete A[F.id]}}}function w(F){for(const D in n){const N=n[D],P=F.isInstancedMesh===!0?F.id:0,A=N[P];if(A!==void 0){for(const z in A){const O=A[z];for(const V in O)h(O[V].object),delete O[V];delete A[z]}delete N[P],Object.keys(N).length===0&&delete n[D]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function dg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==rn&&_!==wn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:R,samples:S}}function pg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ri,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let M=g.clippingState||null;l.value=M,M=h(f,u,y,p);for(let R=0;R!==y;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,f!==!0||m===null){const g=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=p;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const mh=256,mg=3,gg=20,Qu=256,ju=16,xg=3,vg=new k,_g=new Dt;class La{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=vg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_g));const m=new sc(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mh,Sl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ns?this._setSize(t.image.length===0?mh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ca(t,!1,!1),n=Math.log2(t)-mg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ca(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mg(),this._integrationMaterial=yg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ju);for(let a=0;a<=n;a++){const o=La.lodToRoughness(a,n);if(a>n-xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Qu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Mg(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qu}u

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
	`)}function yg(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ju}},`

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
	`)}function Sg(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gg}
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
	`)}function wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){const p=u.mapping;if(p===aa||p===oa)if(t.has(u)){const f=t.get(u).texture;return o(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const x=new rc(f.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,f=p===aa||p===oa,x=p===Oi||p===ns;if(f||x){let m=e.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new La(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new La(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===aa?u.mapping=Oi:p===oa&&(u.mapping=ns),u}function l(u){let p=0;const f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function c(u){const p=u.target;p.removeEventListener("dispose",c);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function bg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);const x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){const x=f.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(f){const x=f.index,m=f.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.count:m.count-1,y=m.count>=65535?Hu:zu,M=new y(Math.ceil(v/3)*6,1),R=M.array;if(x!==null){const _=x.array;g=x.version;for(let w=0,L=0;w<v;w+=3){const C=_[w+0],F=_[w+1],D=_[w+2];R[L++]=C,R[L++]=F,R[L++]=F,R[L++]=D,R[L++]=D,R[L++]=C}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){const L=_+0,C=_+1,F=_+2;R[w++]=L,R[w++]=C,R[w++]=C,R[w++]=F,R[w++]=F,R[w++]=L}}M.version=g;const S=r.get(f);S&&t.remove(S),r.set(f,M)}function u(f){const x=r.get(f);if(x){const m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(const f in s){const x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Tg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ag(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,t,e){const n=new WeakMap,s=new _e;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*R*4*d),_=new Ou(S,M,R,d);_.type=wn,_.needsUpdate=!0;const w=y*4;for(let C=0;C<d;C++){const F=m[C],D=g[C],N=v[C],P=M*R*4*C;for(let A=0;A<F.count;A++){const z=A*w;p===!0&&(s.fromBufferAttribute(F,A),S[P+z+0]=s.x,S[P+z+1]=s.y,S[P+z+2]=s.z,S[P+z+3]=0),f===!0&&(s.fromBufferAttribute(D,A),S[P+z+4]=s.x,S[P+z+5]=s.y,S[P+z+6]=s.z,S[P+z+7]=0),x===!0&&(s.fromBufferAttribute(N,A),S[P+z+8]=s.x,S[P+z+9]=s.y,S[P+z+10]=s.z,S[P+z+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Rt(M,R)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cg(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Lg={[Mu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Pg(i,t,e,n,s,r){const a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Me;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));const d=new fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),p=new za(-1,1,1,-1,0,1);let f=null,x=null,m=!1,g,v=null,y=[],M=!1,R=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<y.length;w++){const L=y[w];L.setSize&&L.setSize(S,_)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const _=a.width,w=a.height;y.length>0&&o===null&&(o=new dn(_,w,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new dn(_,w,{type:An,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&y.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Rs(_,w),r===!0&&(c.format=ui,c.type=As)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<y.length;C++){const F=y[C];F.setSize&&F.setSize(_,w),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===ti&&y.length===0)return!1;if(v=_,_!==null){const w=_.width,L=_.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;const _=performance.now(),w=(_-R)/1e3;R=_;let L=a,C=o;for(let F=0;F<y.length;F++){const D=y[F];D.enabled!==!1&&(D.render(S,C,L,w),D.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,d.defines={},Kt.getTransfer(f)===se&&(d.defines.SRGB_TRANSFER="");const F=Lg[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const td=new je,ed=new Rs(1,1),nd=new Wu(1),id=new Ou,sd=new Vf,rd=new Vu,gh=[],xh=[],vh=new Float32Array(16),_h=new Float32Array(9),Mh=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Ie(e,n)}}function kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),Ie(e,n)}}function Og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Ie(e,n)}}function Bg(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Ga(i){return i.version===0&&(i.compareFunction=Fu,i.needsUpdate=!0),i}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ga(ed):r=td,e.setTexture2D(t||r,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function Kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ga(nd):r=rd,e.setTextureCube(t||r,s)}function Zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function Jg(i){switch(i){case 5126:return Dg;case 35664:return Ig;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return kg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Wg;case 36295:return $g;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function tx(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function ex(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function nx(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ix(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sx(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rx(i,t){i.uniform1iv(this.addr,t)}function ax(i,t){i.uniform2iv(this.addr,t)}function ox(i,t){i.uniform3iv(this.addr,t)}function lx(i,t){i.uniform4iv(this.addr,t)}function cx(i,t){i.uniform1uiv(this.addr,t)}function hx(i,t){i.uniform2uiv(this.addr,t)}function ux(i,t){i.uniform3uiv(this.addr,t)}function dx(i,t){i.uniform4uiv(this.addr,t)}function fx(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ga(ed):a=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function px(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function mx(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ga(nd):a=rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gx(i,t,e){const n=this.cache,s=t.length,r=Ha(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function xx(i){switch(i){case 5126:return Qg;case 35664:return jg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}class vx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}}class _x{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}}class Mx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function yh(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){const n=i.name,s=n.length;for(So.lastIndex=0;;){const r=So.exec(n),a=So.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yh(e,c===void 0?new vx(o,i,t):new _x(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Mx(o),yh(e,d)),e=d}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Sh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Sx=37297;let wx=0;function bx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const wh=new Ot;function Ex(i){Kt._getMatrix(wh,Kt.workingColorSpace,i);const t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(t),o)}else return r}function Tx(i,t){const e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ax={[Mu]:"Linear",[yu]:"Reinhard",[Su]:"Cineon",[wu]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[bu]:"Custom"};function Rx(i,t){const e=Ax[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new k;function Cx(){Kt.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Px(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function Eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(Ix,Nx)}function Nx(i,t){const e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tl(e)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(Ux,Fx)}function Fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const kx={[sr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Ox(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bx={[ns]:"ENVMAP_MODE_REFRACTION"};function zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hx={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function Gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Vx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ox(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zx(e),d=Gx(e),u=Lx(e),p=Px(r),f=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(er).join(`
`),m.length>0&&(m+=`
`)):(x=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),m=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Tx("linearToOutputTexel",e.outputColorSpace),Cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Tl(a),a=Eh(a,e),a=Th(a,e),o=Tl(o),o=Eh(o,e),o=Th(o,e),a=Ah(a),o=Ah(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+a,y=g+m+o,M=Sh(s,s.VERTEX_SHADER,v),R=Sh(s,s.FRAGMENT_SHADER,y);s.attachShader(f,M),s.attachShader(f,R),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(C){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(f)||"",D=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(R)||"",P=F.trim(),A=D.trim(),z=N.trim();let O=!0,V=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,R);else{const H=bh(s,M,"vertex"),q=bh(s,R,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+H+`
`+q)}else P!==""?Ut("WebGLProgram: Program Info Log:",P):(A===""||z==="")&&(V=!1);V&&(C.diagnostics={runnable:O,programLog:P,vertexShader:{log:A,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(M),s.deleteShader(R),_=new da(s,f),w=Dx(s,f)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(f,Sx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=R,this}let Wx=0;class $x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xx(t),e.set(t,n)),n}}class Xx{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}}function qx(i){return i===ei||i===ya||i===Sa}function Yx(i,t,e,n,s,r){const a=new Jl,o=new $x,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,w,L,C,F,D){const N=C.fog,P=F.geometry,A=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||A,z),V=u[_.type];let H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=q!==void 0?q.length:0;let pt=0;P.morphAttributes.position!==void 0&&(pt=1),P.morphAttributes.normal!==void 0&&(pt=2),P.morphAttributes.color!==void 0&&(pt=3);let It,K,rt,ot;if(V){const vt=Kn[V];It=vt.vertexShader,K=vt.fragmentShader}else{It=_.vertexShader,K=_.fragmentShader;const vt=o.getVertexShaderStage(_),Ht=o.getFragmentShaderStage(_);o.update(_,vt,Ht),rt=vt.id,ot=Ht.id}const Tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,Ct=!!_.map,Qt=!!_.matcap,de=!!O,qt=de&&O.isPMREMTexture===!0,ke=!!_.aoMap,Se=!!_.lightMap,gn=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Rn=!!_.displacementMap,Oe=!!_.emissiveMap,ln=!!_.metalnessMap,xn=!!_.roughnessMap,vn=_.anisotropy>0,G=_.clearcoat>0,_n=_.diffuseRoughness>0,ge=_.dispersion>0,xe=_.retroreflectivity>0,ht=_.iridescence>0,Le=_.sheen>0,Lt=_.transmission>0,kt=vn&&!!_.anisotropyMap,I=G&&!!_.clearcoatMap,b=G&&!!_.clearcoatNormalMap,W=G&&!!_.clearcoatRoughnessMap,et=_n&&!!_.diffuseRoughnessMap,j=ht&&!!_.iridescenceMap,at=ht&&!!_.iridescenceThicknessMap,ut=Le&&!!_.sheenColorMap,J=Le&&!!_.sheenRoughnessMap,Q=!!_.specularMap,lt=!!_.specularColorMap,yt=!!_.specularIntensityMap,U=Lt&&!!_.transmissionMap,Z=Lt&&!!_.thicknessMap,nt=!!_.gradientMap,st=!!_.alphaMap,mt=_.alphaTest>0,xt=!!_.alphaHash,Pt=!!_.extensions;let it=ti;_.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(it=i.toneMapping);const Bt=qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Et={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:K,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Qt,envMap:de,envMapMode:de&&O.mapping,envMapPMREM:qt,envMapMaxLod:qt?Bt.length-1:null,envMapSize:qt?Bt[0].width:null,aoMap:ke,lightMap:Se,bumpMap:gn,normalMap:me,displacementMap:Rn,emissiveMap:Oe,normalMapObjectSpace:me&&_.normalMapType===Sf,normalMapTangentSpace:me&&_.normalMapType===wa,packedNormalMap:me&&_.normalMapType===wa&&qx(_.normalMap.format),metalnessMap:ln,roughnessMap:xn,anisotropy:vn,anisotropyMap:kt,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:_n,diffuseRoughnessMap:et,dispersion:ge,retroreflection:xe,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:Q,specularColorMap:lt,specularIntensityMap:yt,transmission:Lt,transmissionMap:U,thicknessMap:Z,gradientMap:nt,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:_.combine,mapUv:Ct&&p(_.map.channel),aoMapUv:ke&&p(_.aoMap.channel),lightMapUv:Se&&p(_.lightMap.channel),bumpMapUv:gn&&p(_.bumpMap.channel),normalMapUv:me&&p(_.normalMap.channel),displacementMapUv:Rn&&p(_.displacementMap.channel),emissiveMapUv:Oe&&p(_.emissiveMap.channel),metalnessMapUv:ln&&p(_.metalnessMap.channel),roughnessMapUv:xn&&p(_.roughnessMap.channel),anisotropyMapUv:kt&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:lt&&p(_.specularColorMap.channel),specularIntensityMapUv:yt&&p(_.specularIntensityMap.channel),transmissionMapUv:U&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:st&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(me||vn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Ct||st),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:pt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===se,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Je,flipSided:_.side===Qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const w=u[_.type];let L;if(w){const C=Kn[w];L=hp.clone(C.uniforms)}else L=_.uniforms;return L}function y(_,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new Vx(i,w,_,s),c.push(L),h.set(w,L)),L}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:S}}function Kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,x,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=f,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,p,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);const y=o(u,p,f,x,m,g);f.transmission>0?n.push(y):f.transparent===!0?s.push(y):e.push(y)}function c(u,p,f,x,m,g){const v=o(u,p,f,x,m,g);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Zx),n.length>1&&n.sort(p||Ch),s.length>1&&s.sort(p||Ch)}function d(){for(let u=t,p=i.length;u<p;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Jx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lh,i.set(n,[a])):s>=r.length?(a=new Lh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Dt};break;case"SpotLight":e={position:new k,direction:new k,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function jx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){const t=new Qx,e=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Gt,a=new Gt;function o(c){let h=0,d=0,u=0,p=0,f=0,x=0,m=0,g=0,v=0,y=0,M=0,R=0,S=0,_=0,w=0,L=0;c.sort(ev);for(let F=0,D=c.length;F<D;F++){const N=c[F],P=N.color,A=N.intensity,z=N.distance;let O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ei?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=P.r*A,d+=P.g*A,u+=P.b*A;else if(N.isSunLight){const V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,q=e.get(N);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=O;const tt=H.getViewportCount();for(let pt=0;pt<tt;pt++)n.sunShadowMatrix[x+pt]=H.getMatrix(pt),n.sunShadowCascade[x+pt]=H._cascadeData[pt];x+=tt,f++}n.sun[p]=V,p++}else if(N.isDirectionalLight){const V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const H=N.shadow,q=e.get(N);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=V,m++}else if(N.isSpotLight){const V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(P).multiplyScalar(A),V.distance=z,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[v]=V;const H=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,H.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[v]=H.matrix,N.castShadow){const q=e.get(N);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=O,_++}v++}else if(N.isRectAreaLight){const V=t.get(N);V.color.copy(P).multiplyScalar(A),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=V,y++}else if(N.isPointLight){const V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){const H=N.shadow,q=e.get(N);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=V,g++}else if(N.isHemisphereLight){const V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(A),V.groundColor.copy(N.groundColor).multiplyScalar(A),n.hemi[M]=V,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==f||C.numDirectionalShadows!==R||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=f,C.numDirectionalShadows=R,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=w,n.version=tv++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=0;const g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(M.isSpotLight){const R=n.spot[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ph(i){const t=new nv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ph(i),t.set(s,[o])):r>=a.length?(o=new Ph(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],ov=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Dh=new Gt,Ks=new k,wo=new k;function lv(i,t,e){let n=new hr;const s=new Rt,r=new Rt,a=new _e,o=new mp,l=new gp,c={},h=e.maxTextureSize,d={[ni]:Qe,[Qe]:ni,[Je]:Je},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const f=new Me;f.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ef&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);const L=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=g!==this.type;N&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(A=>A.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,A=S.length;P<A;P++){const z=S[P],O=z.shadow;if(O===void 0){Ut("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));const H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===tr){if(z.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new dn(s.x,s.y,{format:ei,type:An,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Rs(s.x,s.y,wn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ee,O.map.depthTexture.magFilter=Ee}else z.isPointLight?(O.map=new rc(s.x),O.map.depthTexture=new Wu(s.x,ii)):(O.map=new dn(s.x,s.y),O.map.depthTexture=new Rs(s.x,s.y,ii)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=yi,this.type===sr?(O.map.depthTexture.compareFunction=H?Uu:Nu,O.map.depthTexture.minFilter=Ce,O.map.depthTexture.magFilter=Ce):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ee,O.map.depthTexture.magFilter=Ee);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,w);const tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let pt=0;pt<q;pt++){const It=O.getCamera(pt);if(z.isPointLight){const K=O.camera,rt=O.matrix,ot=z.distance||K.far;ot!==K.far&&(K.far=ot,K.updateProjectionMatrix()),Ks.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ks),wo.copy(K.position),wo.add(av[pt]),K.up.copy(ov[pt]),K.lookAt(wo),K.updateMatrixWorld(),rt.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Dh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dh,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(O.map),i.clear());const K=O.getViewport(pt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=O.getFrustum(pt),M(_,w,It,z,tt,this.type)}O.isPointLightShadow!==!0&&this.type===tr&&v(O,w),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,F)};function v(S,_){const w=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:ei,type:An}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,p,x,null)}function y(S,_,w,L){let C=null;const F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=C.uuid,N=_.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let A=P[N];A===void 0&&(A=C.clone(),P[N]=A,_.addEventListener("dispose",R)),C=A}if(C.visible=_.visible,C.wireframe=_.wireframe,L===tr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=i.properties.get(C);D.light=w}return C}function M(S,_,w,L,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===tr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const P=t.update(S),A=S.material;if(Array.isArray(A)){const z=P.groups;for(let O=0,V=z.length;O<V;O++){const H=z[O],q=A[H.materialIndex];if(q&&q.visible){const tt=y(S,q,L,F);S.onBeforeShadow(i,S,_,w,P,tt,H),i.renderBufferDirect(w,null,P,tt,S,H),S.onAfterShadow(i,S,_,w,P,tt,H)}}}else if(A.visible){const z=y(S,A,L,F);S.onBeforeShadow(i,S,_,w,P,z,null),i.renderBufferDirect(w,null,P,z,S,null),S.onAfterShadow(i,S,_,w,P,z,null)}}const N=S.children;for(let P=0,A=N.length;P<A;P++)M(N[P],_,w,L,C,F)}function R(S){S.target.removeEventListener("dispose",R);for(const w in c){const L=c[w],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function cv(i,t){function e(){let U=!1;const Z=new _e;let nt=null;const st=new _e(0,0,0,0);return{setMask:function(mt){nt!==mt&&!U&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){U=mt},setClear:function(mt,xt,Pt,it,Bt){Bt===!0&&(mt*=it,xt*=it,Pt*=it),Z.set(mt,xt,Pt,it),st.equals(Z)===!1&&(i.clearColor(mt,xt,Pt,it),st.copy(Z))},reset:function(){U=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,nt=null,st=null,mt=null;return{setReversed:function(xt){if(Z!==xt){const Pt=t.get("EXT_clip_control");xt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Z=xt;const it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(xt){xt?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(xt){nt!==xt&&!U&&(i.depthMask(xt),nt=xt)},setFunc:function(xt){if(Z&&(xt=Nf[xt]),st!==xt){switch(xt){case ko:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){U=xt},setClear:function(xt){mt!==xt&&(mt=xt,Z&&(xt=1-xt),i.clearDepth(xt))},reset:function(){U=!1,nt=null,st=null,mt=null,Z=!1}}}function s(){let U=!1,Z=null,nt=null,st=null,mt=null,xt=null,Pt=null,it=null,Bt=null;return{setTest:function(Et){U||(Et?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Et){Z!==Et&&!U&&(i.stencilMask(Et),Z=Et)},setFunc:function(Et,vt,Ht){(nt!==Et||st!==vt||mt!==Ht)&&(i.stencilFunc(Et,vt,Ht),nt=Et,st=vt,mt=Ht)},setOp:function(Et,vt,Ht){(xt!==Et||Pt!==vt||it!==Ht)&&(i.stencilOp(Et,vt,Ht),xt=Et,Pt=vt,it=Ht)},setLocked:function(Et){U=Et},setClear:function(Et){Bt!==Et&&(i.clearStencil(Et),Bt=Et)},reset:function(){U=!1,Z=null,nt=null,st=null,mt=null,xt=null,Pt=null,it=null,Bt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,y=null,M=null,R=null,S=null,_=null,w=new Dt(0,0,0),L=0,C=!1,F=null,D=null,N=null,P=null,A=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=V>=2);let q=null,tt={};const pt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),K=new _e().fromArray(pt),rt=new _e().fromArray(It);function ot(U,Z,nt,st){const mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Z+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}const Tt={};Tt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(ar),me(!1),Rn(Ac),gt(i.CULL_FACE),Se(Es);function gt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ft(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ve(U,Z){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[U]===Z?!1:(i.bindFramebuffer(U,Z),u[U]=Z,!0)}function Ct(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Qt(U,Z){let nt=f,st=!1;if(U){nt=p.get(Z),nt===void 0&&(nt=[],p.set(Z,nt));const mt=U.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Pt=mt.length;xt<Pt;xt++)nt[xt]=i.COLOR_ATTACHMENT0+xt;nt.length=mt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function de(U){return x!==U?(i.useProgram(U),x=U,!0):!1}const qt={[ys]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};qt[rf]=i.MIN,qt[xu]=i.MAX;const ke={[af]:i.ZERO,[Fo]:i.ONE,[of]:i.SRC_COLOR,[vu]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[_u]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(U,Z,nt,st,mt,xt,Pt,it,Bt,Et){if(U===Es){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),U!==gu){if(U!==g||Et!==C){if((v!==ys||R!==ys)&&(i.blendEquation(i.FUNC_ADD),v=ys,R=ys),Et)switch(U){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}y=null,M=null,S=null,_=null,w.set(0,0,0),L=0,g=U,C=Et}return}mt=mt||Z,xt=xt||nt,Pt=Pt||st,(Z!==v||mt!==R)&&(i.blendEquationSeparate(qt[Z],qt[mt]),v=Z,R=mt),(nt!==y||st!==M||xt!==S||Pt!==_)&&(i.blendFuncSeparate(ke[nt],ke[st],ke[xt],ke[Pt]),y=nt,M=st,S=xt,_=Pt),(it.equals(w)===!1||Bt!==L)&&(i.blendColor(it.r,it.g,it.b,Bt),w.copy(it),L=Bt),g=U,C=!1}function gn(U,Z){U.side===Je?Ft(i.CULL_FACE):gt(i.CULL_FACE);let nt=U.side===Qe;Z&&(nt=!nt),me(nt),U.blending===rr&&U.transparent===!1?Se(Es):Se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ln(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function Rn(U){U!==jd?(gt(i.CULL_FACE),U!==D&&(U===Ac?i.cullFace(i.BACK):U===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=U}function Oe(U){U!==N&&(O&&i.lineWidth(U),N=U)}function ln(U,Z,nt){U?(gt(i.POLYGON_OFFSET_FILL),(P!==Z||A!==nt)&&(P=Z,A=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ft(i.POLYGON_OFFSET_FILL)}function xn(U){U?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function vn(U){U===void 0&&(U=i.TEXTURE0+z-1),q!==U&&(i.activeTexture(U),q=U)}function G(U,Z,nt){nt===void 0&&(q===null?nt=i.TEXTURE0+z-1:nt=q);let st=tt[nt];st===void 0&&(st={type:void 0,texture:void 0},tt[nt]=st),(st.type!==U||st.texture!==Z)&&(q!==nt&&(i.activeTexture(nt),q=nt),i.bindTexture(U,Z||Tt[U]),st.type=U,st.texture=Z)}function _n(){const U=tt[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ht(){try{i.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Le(){try{i.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function b(){try{i.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function j(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function at(U,Z){d[U]!==Z&&(i.pixelStorei(U,Z),d[U]=Z)}function ut(U){K.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function J(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Q(U,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let st=nt.get(U);st===void 0&&(st=i.getUniformBlockIndex(Z,U.name),i.uniformBlockBinding(Z,st,st),nt.set(U,st))}function lt(U,Z,nt){const mt=c.get(Z).get(U);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,tt={},u={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,v=null,y=null,M=null,R=null,S=null,_=null,w=new Dt(0,0,0),L=0,C=!1,F=null,D=null,N=null,P=null,A=null,K.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ft,bindFramebuffer:ve,getBoundFramebuffer:Ct,drawBuffers:Qt,useProgram:de,setBlending:Se,setMaterial:gn,setFlipSided:me,setCullFace:Rn,setLineWidth:Oe,setPolygonOffset:ln,setScissorTest:xn,activeTexture:vn,bindTexture:G,unbindTexture:_n,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:W,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:lt,texStorage2D:I,texStorage3D:b,texSubImage2D:ht,texSubImage3D:Le,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ut,viewport:J,reset:yt}}function hv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,d=new Set;let u;const p=new WeakMap,f=new Set,x=new FinalizationRegistry(I=>f.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):Ea("canvas")}function v(I,b,W){let et=1;const j=kt(I);if((j.width>W||j.height>W)&&(et=W/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const at=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=g(at,ut));const J=b?g(at,ut):u;return J.width=at,J.height=ut,J.getContext("2d").drawImage(I,0,0,at,ut),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ut+")."),J}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function y(I){return I.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,W,et,j,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),W===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),b===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),W===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),W===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){const Q=at?ba:Kt.getTransfer(j);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),W===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(I,b){let W;return I?b===null||b===ii||b===As?W=i.DEPTH24_STENCIL8:b===wn?W=i.DEPTH32F_STENCIL8:b===or&&(W=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===As?W=i.DEPTH_COMPONENT24:b===wn?W=i.DEPTH_COMPONENT32F:b===or&&(W=i.DEPTH_COMPONENT16),W}function w(I,b){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ee&&I.minFilter!==Ce?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function L(I){const b=new WeakRef(I);n.get(I).__ref=b,f.add(b),x.register(I,b,b)}function C(I){const b=n.get(I).__ref;b!==void 0&&(f.delete(b),x.unregister(b))}function F(I){N(I.target)}function D(I){P(I.target)}function N(I){I.removeEventListener("dispose",F),C(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function P(I){I.removeEventListener("dispose",D),C(I),V(I)}function A(){for(const I of f){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}f.clear(),d.clear()}function z(I){const b=n.get(I);if(b.__webglInit===void 0)return;const W=I.source,et=p.get(W);if(et){const j=et[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(I),Object.keys(et).length===0&&p.delete(W)}n.remove(I)}function O(I){const b=n.get(I);i.deleteTexture(b.__webglTexture);const W=I.source,et=p.get(W);delete et[b.__cacheKey],a.memory.textures--}function V(I){const b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const W=I.depthTexture;if(W&&W.renderTarget===I&&N(W),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let at=0;at<b.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[j][at]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const et=I.textures;for(let j=0,at=et.length;j<at;j++){const ut=n.get(et[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(I)}let H=0;function q(){H=0}function tt(){return H}function pt(I){H=I}function It(){const I=H;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function K(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function rt(I,b){const W=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){const et=I.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function ot(I,b){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Se(W,I,b);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Tt(I,b){const W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Se(W,I,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function gt(I,b){const W=n.get(I);if(I.version>0&&W.__version!==I.version){gn(W,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const Ft={[Ma]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},ve={[Ee]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Ct={[bf]:i.NEVER,[Fu]:i.ALWAYS,[Ef]:i.LESS,[Nu]:i.LEQUAL,[Tf]:i.EQUAL,[Uu]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function Qt(I,b){let W=b.magFilter,et=b.minFilter;if(b.type===wn&&b.format!==yi&&b.format!==ui&&t.has("OES_texture_float_linear")===!1&&((W!==Ee||et!==Ee&&et!==qa)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ee,et=et!==Ee&&et!==Ce&&b.mipmaps.length>0?qa:Ee),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[et]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ee||b.minFilter!==Lc&&b.minFilter!==Bi||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function de(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",F),L(b));const et=b.source;let j=p.get(et);j===void 0&&(j={},p.set(et,j));const at=K(b);if(at!==I.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[at].usedTimes++;const ut=j[I.__cacheKey];ut!==void 0&&(j[I.__cacheKey].usedTimes--,ut.usedTimes===0&&O(b)),I.__cacheKey=at,I.__webglTexture=j[at].texture}return W}function qt(I,b,W){return Math.floor(Math.floor(I/W)/b)}function ke(I,b,W,et){const at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,et,b.data);else{at.sort((yt,U)=>yt.start-U.start);let ut=0;for(let yt=1;yt<at.length;yt++){const U=at[ut],Z=at[yt],nt=U.start+U.count,st=qt(Z.start,b.width,4),mt=qt(U.start,b.width,4);Z.start<=nt+1&&st===mt&&qt(Z.start+Z.count-1,b.width,4)===st?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++ut,at[ut]=Z)}at.length=ut+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let yt=0,U=at.length;yt<U;yt++){const Z=at[yt],nt=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),mt=nt%b.width,xt=Math.floor(nt/b.width),Pt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Pt,it,W,et,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Se(I,b,W){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);const j=de(I,b),at=b.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+W);const ut=n.get(at);if(at.version!==ut.__version||j===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const it=Kt.getPrimaries(Kt.workingColorSpace),Bt=b.colorSpace===Li?null:Kt.getPrimaries(b.colorSpace),Et=b.colorSpace===Li||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=Lt(b,Q);const lt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type);let U=S(b.internalFormat,lt,yt,b.normalized,b.colorSpace,b.isVideoTexture);Qt(et,b);let Z;const nt=b.mipmaps,st=b.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,xt=at.dataReady,Pt=w(b,Q);if(b.isDepthTexture)U=_(b.format===ui,b.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,lt,yt,null));else if(b.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,yt,Z.data):e.texImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,lt,yt,Z.data);b.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height),xt&&ke(b,Q,lt,yt)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,lt,yt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,nt[0].width,nt[0].height,Q.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if(Z=nt[it],b.format!==bn)if(lt!==null)if(st){if(xt)if(b.layerUpdates.size>0){const Et=uh(Z.width,Z.height,b.format,b.type);for(const vt of b.layerUpdates){const Ht=Z.data.subarray(vt*Et/Z.data.BYTES_PER_ELEMENT,(vt+1)*Et/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,Z.width,Z.height,1,lt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,U,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,lt,yt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,U,Z.width,Z.height,Q.depth,0,lt,yt,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],b.format!==bn?lt!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,Z.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,lt,yt,Z.data):e.texImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,lt,yt,Z.data)}else if(b.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,Q.width,Q.height,Q.depth),xt)if(b.layerUpdates.size>0){const it=uh(Q.width,Q.height,b.format,b.type);for(const Bt of b.layerUpdates){const Et=Q.data.subarray(Bt*it/Q.data.BYTES_PER_ELEMENT,(Bt+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,Q.width,Q.height,1,lt,yt,Et)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,yt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,lt,yt,Q.data);else if(b.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,Pt,U,Q.width,Q.height,Q.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,yt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,lt,yt,Q.data);else if(b.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height);else{let it=Q.width,Bt=Q.height;for(let Et=0;Et<Pt;Et++)e.texImage2D(i.TEXTURE_2D,Et,U,it,Bt,0,lt,yt,null),it>>=1,Bt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==it){it.appendChild(Q),d.add(b),it.onpaint=Ht=>{const Ae=Ht.changedElements;for(const Cn of d)Ae.includes(Cn.image)&&(Cn.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize(Q)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;it.requestPaint();return}const Et=Math.ceil(Bt.width),vt=Math.ceil(Bt.height);if(Et===0||vt===0)return;(mt||I.__width!==Et||I.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Et,I.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Et,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){const it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,U,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,yt,Z):e.texImage2D(i.TEXTURE_2D,it,U,lt,yt,Z);b.generateMipmaps=!1}else if(st){if(mt){const it=kt(Q);e.texStorage2D(i.TEXTURE_2D,Pt,U,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,yt,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,lt,yt,Q);y(b)&&b.mipmapsAutoUpdate===!0&&M(et),ut.__version=at.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function gn(I,b,W){if(b.image.length!==6)return;const et=de(I,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);const at=n.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+W);const ut=Kt.getPrimaries(Kt.workingColorSpace),J=b.colorSpace===Li?null:Kt.getPrimaries(b.colorSpace),Q=b.colorSpace===Li||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const lt=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,U=[];for(let vt=0;vt<6;vt++)!lt&&!yt?U[vt]=v(b.image[vt],!0,s.maxCubemapSize):U[vt]=yt?b.image[vt].image:b.image[vt],U[vt]=Lt(b,U[vt]);const Z=U[0],nt=r.convert(b.format,b.colorSpace),st=r.convert(b.type);let mt=S(b.internalFormat,nt,st,b.normalized,b.colorSpace);const xt=b.isVideoTexture!==!0,Pt=at.__version===void 0||et===!0,it=j.dataReady;let Bt=w(b,Z);Qt(i.TEXTURE_CUBE_MAP,b);let Et;if(b.isDepthTexture){if(mt=_(b.format===ui,b.type),Pt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,Z.width,Z.height,0,nt,st,null)}else if(lt){xt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,Z.width,Z.height);for(let vt=0;vt<6;vt++){Et=U[vt].mipmaps;for(let Ht=0;Ht<Et.length;Ht++){const Ae=Et[Ht];b.format!==bn?nt!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,Ae.width,Ae.height,nt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,mt,Ae.width,Ae.height,0,Ae.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,Ae.width,Ae.height,nt,st,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,mt,Ae.width,Ae.height,0,nt,st,Ae.data)}}}else{if(Et=b.mipmaps,xt&&Pt){Et.length>0&&Bt++;const vt=kt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(yt){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,U[vt].width,U[vt].height,nt,st,U[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,U[vt].width,U[vt].height,0,nt,st,U[vt].data);for(let Ht=0;Ht<Et.length;Ht++){const Cn=Et[Ht].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,Cn.width,Cn.height,nt,st,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,mt,Cn.width,Cn.height,0,nt,st,Cn.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,st,U[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,nt,st,U[vt]);for(let Ht=0;Ht<Et.length;Ht++){const Ae=Et[Ht];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,nt,st,Ae.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,mt,nt,st,Ae.image[vt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function me(I,b,W,et,j,at){const ut=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=S(W.internalFormat,ut,J,W.normalized,W.colorSpace),lt=n.get(b),yt=n.get(W);if(yt.__renderTarget=b,!lt.__hasExternalTextures){const U=Math.max(1,b.width>>at),Z=Math.max(1,b.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,Q,U,Z,b.depth,0,ut,J,null):e.texImage2D(j,at,Q,U,Z,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,yt.__webglTexture,0,xe(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,yt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){const et=b.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=_(b.stencilBuffer,j),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(b),at,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,I)}else{const et=b.textures;for(let j=0;j<et.length;j++){const at=et[j],ut=r.convert(at.format,at.colorSpace),J=r.convert(at.type),Q=S(at.internalFormat,ut,J,at.normalized,at.colorSpace);ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(b),Q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(I,b,W){const et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(b.depthTexture);j.__renderTarget=b;const at=et?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),et?gt(b.depthTexture,0):rt(b.depthTexture,0);const ut=j.__webglTexture,J=xe(b),Q=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,lt=b.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ut,0);else if(b.depthTexture.format===ui)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(I){const b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=et}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let et=0;et<6;et++)Oe(b.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Oe(b.__webglFramebuffer[0],I,0):Oe(b.__webglFramebuffer,I,0);else if(W){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),Rn(b.__webglDepthbuffer[et],I,!1);else{const j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Rn(b.__webglDepthbuffer,I,!1);else{const j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(I,b,W){const et=n.get(I);b!==void 0&&me(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ln(I)}function vn(I){const b=I.texture,W=n.get(I),et=n.get(b);I.addEventListener("dispose",D),L(I);const j=I.textures,at=I.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),at){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,Q=j.length;J<Q;J++){const lt=n.get(j[J]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ht(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){const Q=j[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const lt=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),U=S(Q.internalFormat,lt,yt,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=xe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)me(W.__webglFramebuffer[J][Q],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else me(W.__webglFramebuffer[J],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,Q=j.length;J<Q;J++){const lt=j[J],yt=n.get(lt);let U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,yt.__webglTexture),Qt(U,lt),me(W.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+J,U,0),y(lt)&&M(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Qt(J,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)me(W.__webglFramebuffer[Q],I,b,i.COLOR_ATTACHMENT0,J,Q);else me(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,J,0);y(b)?M(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ln(I)}function G(I){const b=I.textures;for(let W=0,et=b.length;W<et;W++){const j=b[W];if(y(j)&&j.mipmapsAutoUpdate===!0){const at=R(I),ut=n.get(j).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}const _n=[];function ge(I){if(I.samples>0){if(ht(I)===!1){const b=I.textures,W=I.width,et=I.height;let j=i.COLOR_BUFFER_BIT;const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(I),J=b.length>1;if(J)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const yt=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,j,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+lt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const yt=n.get(b[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function ht(I){const b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(I){const b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Lt(I,b){const W=I.colorSpace,et=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==lr&&W!==Li&&(Kt.getTransfer(W)===se?(et!==bn||j!==rn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),b}function kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=pt,this.setTexture2D=rt,this.setTexture2DArray=ot,this.setTexture3D=Tt,this.setTextureCube=gt,this.rebindTextures=xn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ht,this.dispose=A}function uv(i,t){function e(n,s=Li){let r;const a=Kt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Iu)return i.RGB;if(n===bn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Zo||n===Jo||n===Qo||n===jo||n===ya||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===Zo)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===_l||n===Sa||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`;class pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $u(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qe({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mv extends ss{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null;const x=typeof XRWebGLBinding<"u",m=new pv,g={},v=e.getContextAttributes();let y=null,M=null;const R=[],S=[],_=new Rt;let w=null,L=null;const C=new Un;C.viewport=new _e;const F=new Un;F.viewport=new _e;const D=[C,F],N=new Sp;let P=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=R[K];return rt===void 0&&(rt=new so,R[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=R[K];return rt===void 0&&(rt=new so,R[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=R[K];return rt===void 0&&(rt=new so,R[K]=rt),rt.getHandSpace()};function z(K){const rt=S.indexOf(K.inputSource);if(rt===-1)return;const ot=R[rt];ot!==void 0&&(ot.update(K.inputSource,K.frame,c||a),ot.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let K=0;K<R.length;K++){const rt=S[K];rt!==null&&(S[K]=null,R[K].disconnect(rt))}P=null,A=null,m.reset();for(const K in g)delete g[K];if(t.setRenderTarget(y),p=null,u=null,d=null,s=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Tt=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?ui:yi,Tt=v.stencil?As:ii);const Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new dn(u.textureWidth,u.textureHeight,{format:bn,type:rn,depthTexture:new Rs(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new dn(p.framebufferWidth,p.framebufferHeight,{format:bn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let rt=0;rt<K.removed.length;rt++){const ot=K.removed[rt],Tt=S.indexOf(ot);Tt>=0&&(S[Tt]=null,R[Tt].disconnect(ot))}for(let rt=0;rt<K.added.length;rt++){const ot=K.added[rt];let Tt=S.indexOf(ot);if(Tt===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=S.length){S.push(ot),Tt=Ft;break}else if(S[Ft]===null){S[Ft]=ot,Tt=Ft;break}if(Tt===-1)break}const gt=R[Tt];gt&&gt.connect(ot)}}function H(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,ot=K.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),N.near=F.near=C.near=rt,N.far=F.far=C.far=ot,(P!==N.near||A!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,A=N.far),N.layers.mask=K.layers.mask|6,C.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;const Tt=K.parent,gt=N.cameras;H(N,Tt);for(let Ft=0;Ft<gt.length;Ft++)H(gt[Ft],Tt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),q(K,N,Tt)};function q(K,rt,ot){ot===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(ot.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=yl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let tt=null;function pt(K,rt){if(h=rt.getViewerPose(c||a),f=rt,h!==null){const ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Tt=!1;ot.length!==N.cameras.length&&(N.cameras.length=0,Tt=!0);for(let Ct=0;Ct<ot.length;Ct++){const Qt=ot[Ct];let de=null;if(p!==null)de=p.getViewport(Qt);else{const ke=d.getViewSubImage(u,Qt);de=ke.viewport,Ct===0&&(t.setRenderTargetTextures(M,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(M))}let qt=D[Ct];qt===void 0&&(qt=new Un,qt.layers.enable(Ct),qt.viewport=new _e,D[Ct]=qt),qt.matrix.fromArray(Qt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Qt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),Ct===0&&(N.matrix.copy(qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Tt===!0&&N.cameras.push(qt)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ct=d.getDepthInformation(ot[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<ot.length;Ct++){const Qt=ot[Ct].camera;if(Qt){let de=g[Qt];de||(de=new $u,g[Qt]=de);const qt=d.getCameraImage(Qt);de.sourceTexture=qt}}}}for(let ot=0;ot<R.length;ot++){const Tt=S[ot],gt=R[ot];Tt!==null&&gt!==void 0&&gt.update(Tt,rt,c||a)}tt&&tt(K,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),f=null}const It=new Ku;It.setAnimationLoop(pt),this.setAnimationLoop=function(K){tt=K},this.dispose=function(){}}}const gv=new Gt,ad=new Ot;ad.set(-1,0,0,0,1,0,0,0,1);function xv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ad),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,t,e,n){let s={},r={};function a(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(f(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(v,R);const S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){const y=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,_=M.length;S<_;S++){const w=M[S];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)h(w[L],S,L,R);else h(w,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,M,R){if(u(v,y,M,R)===!0){const S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let L=0;L<_.length;L++){const C=_[L],F=x(C,!0);d(C,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function u(v,y,M,R){const S=v.value,_=y+"_"+M;if(Array.isArray(S)){R[_]===void 0&&(R[_]=[]);const w=R[_];let L=!1;for(let C=0;C<S.length;C++)p(S[C],w,C)===!0&&(L=!0);return L}return p(S,R,_)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const R=y[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function f(v){const y=v.uniforms;let M=0;const R=16;for(let _=0,w=y.length;_<w;_++){const L=Array.isArray(y[_])?y[_]:[y[_]];for(let C=0,F=L.length;C<F;C++){const D=L[C],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(y[_])||Array.isArray(D.value);let A=M;for(let O=0,V=N.length;O<V;O++){const H=N[O],q=x(H,P),tt=M%R,pt=tt%q.boundary,It=tt+pt;M+=pt,It!==0&&R-It<q.storage&&(M+=R-It),O===0&&(A=M),M+=q.storage}const z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((M-A)/Float32Array.BYTES_PER_ELEMENT),D.__offset=A}}const S=M%R;return S>0&&(M+=R-S),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $n=null;function Mv(){return $n===null&&($n=new Qi(_v,16,16,ei,An),$n.name="DFG_LUT",$n.minFilter=Ce,$n.magFilter=Ce,$n.wrapS=pi,$n.wrapT=pi,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}class yv{constructor(t={}){const{canvas:e=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=rn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=p,m=new Set([Yl,ql,Xl]),g=new Set([rn,ii,or,As,Wl,$l]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let R=null,S=null;const _=[],w=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,D=null,N=null,P=null,A=null;this._outputColorSpace=yn;let z=0,O=0,V=null,H=-1,q=null;const tt=new _e,pt=new _e;let It=null;const K=new Dt(0);let rt=0,ot=e.width,Tt=e.height,gt=1,Ft=null,ve=null;const Ct=new _e(0,0,ot,Tt),Qt=new _e(0,0,ot,Tt);let de=!1;const qt=new hr,ke=new jl;let Se=!1,gn=!1;const me=new Gt,Rn=new k,Oe=new _e,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xn=!1;function vn(){return V===null?gt:1}let G=n;function _n(T,B){return e.getContext(T,B)}let ge,xe,ht,Le,Lt,kt,I,b,W,et,j,at,ut,J,Q,lt,yt,U,Z,nt,st,mt,xt;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hl}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",vt,!1),G===null){const B="webgl2";if(G=_n(B,T),G===null)throw _n(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(T){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),jt("WebGLRenderer: "+T.message),T}function Pt(){ge=new bg(G),ge.init(),st=new uv(G,ge),xe=new fg(G,ge,t,st),ht=new cv(G,ge),xe.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),N=G.createFramebuffer(),P=G.createFramebuffer(),A=G.createFramebuffer(),Le=new Ag(G),Lt=new Kx,kt=new hv(G,ge,ht,Lt,xe,st,Le),I=new wg(C),b=new Ep(G),mt=new ug(G,b),W=new Eg(G,b,Le,mt),et=new Cg(G,W,b,mt,Le),U=new Rg(G,xe,kt),Q=new pg(Lt),j=new Yx(C,I,ge,xe,mt,Q),at=new xv(C,Lt),ut=new Jx,J=new iv(ge),yt=new hg(C,I,ht,et,f,l),lt=new lv(C,et,xe),xt=new vv(G,Le,xe,ht),Z=new dg(G,ge,Le),nt=new Tg(G,ge,Le),Le.programs=j.programs,C.capabilities=xe,C.extensions=ge,C.properties=Lt,C.renderLists=ut,C.shadowMap=lt,C.state=ht,C.info=Le}x!==rn&&(L=new Pg(x,e.width,e.height,o,s,r));const it=new mv(C,G);this.xr=it,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T===void 0||T===gt||(gt=T,this.setSize(ot,Tt,!1))},this.getSize=function(T){return T.set(ot,Tt)},this.setSize=function(T,B,Y=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,Tt=B,e.width=Math.floor(T*gt),e.height=Math.floor(B*gt),Y===!0&&(e.style.width=T+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ot*gt,Tt*gt).floor()},this.setDrawingBufferSize=function(T,B,Y){ot=T,Tt=B,gt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(B*Y),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===rn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,B,Y,$){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,B,Y,$),ht.viewport(tt.copy(Ct).multiplyScalar(vn()).round())},this.getScissor=function(T){return T.copy(Qt)},this.setScissor=function(T,B,Y,$){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,B,Y,$),ht.scissor(pt.copy(Qt).multiplyScalar(vn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){ht.setScissorTest(de=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){ve=T},this.getClearColor=function(T){return T.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let $=0;if(T){let X=!1;if(V!==null){const dt=V.texture.format;X=m.has(dt)}if(X){const dt=V.texture.type,St=g.has(dt),ft=yt.getClearColor(),Mt=yt.getClearAlpha(),At=ft.r,Nt=ft.g,Yt=ft.b;St?(v[0]=At,v[1]=Nt,v[2]=Yt,v[3]=Mt,G.clearBufferuiv(G.COLOR,0,v)):(y[0]=At,y[1]=Nt,y[2]=Yt,y[3]=Mt,G.clearBufferiv(G.COLOR,0,y))}else $|=G.COLOR_BUFFER_BIT}B&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),L!==null&&L.dispose(),yt.dispose(),ut.dispose(),J.dispose(),kt.dispose(),Lt.dispose(),I.dispose(),et.dispose(),W.dispose(),mt.dispose(),xt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",xc),it.removeEventListener("sessionend",vc),Vi.stop()};function Bt(T){T.preventDefault(),Ic("WebGLRenderer: Context Lost."),F=!0}function Et(){Ic("WebGLRenderer: Context Restored."),F=!1;const T=Le.autoReset,B=lt.enabled,Y=lt.autoUpdate,$=lt.needsUpdate,X=lt.type;Pt(),Le.autoReset=T,lt.enabled=B,lt.autoUpdate=Y,lt.needsUpdate=$,lt.type=X}function vt(T){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ht(T){const B=T.target;B.removeEventListener("dispose",Ht),Ae(B)}function Ae(T){Cn(T),Lt.remove(T)}function Cn(T){const B=Lt.get(T).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,$,X,dt){B===null&&(B=ln);const St=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=Zd(T,B,Y,$,X);ht.setMaterial($,St);let Mt=Y.index,At=1;if($.wireframe===!0){if(Mt=W.getWireframeAttribute(Y),Mt===void 0)return;At=2}const Nt=Y.drawRange,Yt=Y.attributes.position;let bt=Nt.start*At,Vt=(Nt.start+Nt.count)*At;dt!==null&&(bt=Math.max(bt,dt.start*At),Vt=Math.min(Vt,(dt.start+dt.count)*At)),Mt!==null?(bt=Math.max(bt,0),Vt=Math.min(Vt,Mt.count)):Yt!=null&&(bt=Math.max(bt,0),Vt=Math.min(Vt,Yt.count));const we=Vt-bt;if(we<0||we===1/0)return;mt.setup(X,$,ft,Y,Mt);let he,re=Z;if(Mt!==null&&(he=b.get(Mt),re=nt,re.setIndex(he)),X.isMesh)$.wireframe===!0?(ht.setLineWidth($.wireframeLinewidth*vn()),re.setMode(G.LINES)):re.setMode(G.TRIANGLES);else if(X.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),ht.setLineWidth(ze*vn()),X.isLineSegments?re.setMode(G.LINES):X.isLineLoop?re.setMode(G.LINE_LOOP):re.setMode(G.LINE_STRIP)}else X.isPoints?re.setMode(G.POINTS):X.isSprite&&re.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ze=X._multiDrawStarts,wt=X._multiDrawCounts,Ye=X._multiDrawCount,te=Mt?b.get(Mt).bytesPerElement:1,Wi=Lt.get($).currentProgram.getUniforms();for(let He=0;He<Ye;He++)Wi.setValue(G,"_gl_DrawID",He),re.render(ze[He]/te,wt[He])}else if(X.isInstancedMesh)re.renderInstances(bt,we,X.count);else if(Y.isInstancedBufferGeometry){const ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,ze);re.renderInstances(bt,we,wt)}else re.render(bt,we)};function gc(T,B,Y,$){D!==null&&T.isNodeMaterial&&D.setObject($,T),Se===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,Hs(T,B,$),T.side=ni,T.needsUpdate=!0,Hs(T,B,$),T.side=Je):Hs(T,B,$)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,B,Y),S=J.get(Y),S.init(B),w.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),gn=this.localClippingEnabled,Se=Q.init(this.clippingPlanes,gn),Se===!0&&Q.setGlobalState(this.clippingPlanes,B),D!==null&&lt.render(S.state.shadowsArray,Y,B);const $=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const dt=X.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){const ft=dt[St];gc(ft,Y,B,X),$.add(ft)}else gc(dt,Y,B,X),$.add(dt)}),S=w.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(T,B,Y=null){const $=this.compile(T,B,Y);return new Promise(X=>{function dt(){if($.forEach(function(St){const Mt=Lt.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&$.delete(St)}),$.size===0){X(T);return}setTimeout(dt,10)}ge.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let $a=null;function Yd(T){$a&&$a(T)}function xc(){Vi.stop()}function vc(){Vi.start()}const Vi=new Ku;Vi.setAnimationLoop(Yd),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(T){$a=T,it.setAnimationLoop(T),T===null?Vi.stop():Vi.start()},it.addEventListener("sessionstart",xc),it.addEventListener("sessionend",vc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(T,B);const Y=it.enabled===!0&&it.isPresenting===!0,$=L!==null&&(V===null||Y)&&L.begin(C,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,V),S=J.get(T,w.length),S.init(B),S.state.textureUnits=kt.getTextureUnits(),w.push(S),me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ke.setFromArrayCamera(B):qt.setFromProjectionMatrix(me,Fn,B.reversedDepth),gn=this.localClippingEnabled,Se=Q.init(this.clippingPlanes,gn),R=ut.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const St=C.xr.getDepthSensingMesh();St!==null&&Xa(St,B,-1/0,C.sortObjects)}Xa(T,B,0,C.sortObjects),R.finish(),D!==null&&D.updateLights(S.state.lightsArray),C.sortObjects===!0&&R.sort(Ft,ve),xn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,xn&&yt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Q.beginShadows();const X=S.state.shadowsArray;if(lt.render(X,T,B),Se===!0&&Q.endShadows(),($&&L.hasRenderPass())===!1){const St=R.opaque,ft=R.transmissive;if(S.setupLights(),B.isArrayCamera){const Mt=B.cameras;if(ft.length>0)for(let At=0,Nt=Mt.length;At<Nt;At++){const Yt=Mt[At];Mc(St,ft,T,Yt)}xn&&yt.render(T);for(let At=0,Nt=Mt.length;At<Nt;At++){const Yt=Mt[At];_c(R,T,Yt,Yt.viewport)}}else ft.length>0&&Mc(St,ft,T,B),xn&&yt.render(T),_c(R,T,B)}V!==null&&O===0&&(kt.updateMultisampleRenderTarget(V),kt.updateRenderTargetMipmap(V)),$&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),mt.resetDefaultState(),H=-1,q=null,w.pop(),w.length>0?(S=w[w.length-1],kt.setTextureUnits(S.state.textureUnits),Se===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,D!==null&&D.renderEnd()};function Xa(T,B,Y,$){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){const St=B.isArrayCamera?ke:qt;if(!T.frustumCulled||T.intersectsFrustum(St)){$&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(me);const ft=et.update(T),Mt=T.material;Mt.visible&&R.push(T,ft,Mt,Y,Oe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const St=B.isArrayCamera?ke:qt;if(!T.frustumCulled||T.intersectsFrustum(St)){const ft=et.update(T),Mt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Oe.copy(ft.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(me)),Array.isArray(Mt)){const At=ft.groups;for(let Nt=0,Yt=At.length;Nt<Yt;Nt++){const bt=At[Nt],Vt=Mt[bt.materialIndex];Vt&&Vt.visible&&R.push(T,ft,Vt,Y,Oe.z,bt,B)}}else Mt.visible&&R.push(T,ft,Mt,Y,Oe.z,null,B)}}}const dt=T.children;for(let St=0,ft=dt.length;St<ft;St++)Xa(dt[St],B,Y,$)}function _c(T,B,Y,$){const{opaque:X,transmissive:dt,transparent:St}=T;S.setupLightsView(Y),Se===!0&&Q.setGlobalState(C.clippingPlanes,Y),$&&ht.viewport(tt.copy($)),X.length>0&&br(X,B,Y),dt.length>0&&br(dt,B,Y),St.length>0&&br(St,B,Y),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Mc(T,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){const bt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new dn(1,1,{generateMipmaps:!0,type:bt?An:rn,minFilter:Bi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const dt=S.state.transmissionRenderTarget[$.id],St=$.viewport||tt;dt.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);const ft=C.getRenderTarget(),Mt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(K),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),xn&&yt.render(Y);const Nt=C.toneMapping;C.toneMapping=ti;const Yt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Se===!0&&Q.setGlobalState(C.clippingPlanes,$),br(T,Y,$),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Vt=0,we=B.length;Vt<we;Vt++){const he=B[Vt],{object:re,geometry:ze,material:wt,group:Ye}=he;if(wt.side===Je&&re.layers.test($.layers)){const te=wt.side;wt.side=Qe,wt.needsUpdate=!0,yc(re,Y,$,ze,wt,Ye),wt.side=te,wt.needsUpdate=!0,bt=!0}}bt===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}C.setRenderTarget(ft,Mt,At),C.setClearColor(K,rt),Yt!==void 0&&($.viewport=Yt),C.toneMapping=Nt}function br(T,B,Y){const $=B.isScene===!0?B.overrideMaterial:null;for(let X=0,dt=T.length;X<dt;X++){const St=T[X],{object:ft,geometry:Mt,group:At}=St;let Nt=St.material;Nt.allowOverride===!0&&$!==null&&(Nt=$),ft.layers.test(Y.layers)&&yc(ft,B,Y,Mt,Nt,At)}}function yc(T,B,Y,$,X,dt){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(C,B,Y,$,X,dt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(C,B,Y,$,T,dt),X.transparent===!0&&X.side===Je&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,C.renderBufferDirect(Y,B,$,X,T,dt),X.side=ni,X.needsUpdate=!0,C.renderBufferDirect(Y,B,$,X,T,dt),X.side=Je):C.renderBufferDirect(Y,B,$,X,T,dt),T.onAfterRender(C,B,Y,$,X,dt)}function Sc(T){let B=0;for(const Y of T)Y.texture!==null&&B++;return B}function Hs(T,B,Y){B.isScene!==!0&&(B=ln);const $=Lt.get(T),X=S.state.lights,dt=S.state.shadowsArray,St=X.state.version,ft=j.getParameters(T,X.state,dt,B,Y,S.state.lightProbeGridArray),Mt=j.getProgramCacheKey(ft);let At=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;const Nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=I.get(T.envMap||$.environment,Nt),$.envMapRotation=$.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,At===void 0&&(T.addEventListener("dispose",Ht),At=new Map,$.programs=At,$.programVariants=new Map);let Yt=At.get(Mt);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===St)return bc(T,ft),Yt}else ft.uniforms=j.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,ft),T.onBeforeCompile(ft,C),Yt=j.acquireProgram(ft,Mt),At.set(Mt,Yt),$.uniforms=ft.uniforms;const bt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(bt.clippingPlanes=Q.uniform),bc(T,ft),$.needsLights=Qd(T),$.lightsStateVersion=St,$.needsLights&&(bt.ambientLightColor.value=X.state.ambient,bt.sunLights.value=X.state.sun,bt.sunLightShadows.value=X.state.sunShadow,bt.directionalLights.value=X.state.directional,bt.directionalLightShadows.value=X.state.directionalShadow,bt.spotLights.value=X.state.spot,bt.spotLightShadows.value=X.state.spotShadow,bt.rectAreaLights.value=X.state.rectArea,bt.ltc_1.value=X.state.rectAreaLTC1,bt.ltc_2.value=X.state.rectAreaLTC2,bt.pointLights.value=X.state.point,bt.pointLightShadows.value=X.state.pointShadow,bt.hemisphereLights.value=X.state.hemi,bt.sunShadowMatrix.value=X.state.sunShadowMatrix,bt.sunShadowCascade.value=X.state.sunShadowCascade,bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,bt.spotLightMatrix.value=X.state.spotLightMatrix,bt.spotLightMap.value=X.state.spotLightMap,bt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=Sc(S.state.lightProbeGridArray),$.currentProgram=Yt,$.uniformsList=null,Yt}function Kd(T,B,Y,$,X){const dt=Lt.get(T),St=dt.currentProgram.id+","+$+","+X;let ft=dt.programVariants.get(St);return ft===void 0?(ft=Hs(T,B,Y),dt.programVariants.set(St,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=$,dt.toneMapping=X),ft}function wc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=da.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function bc(T,B){const Y=Lt.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Zd(T,B,Y,$,X){B.isScene!==!0&&(B=ln),kt.resetTextureUnits();const dt=B.fog,St=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,ft=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Kt.workingColorSpace,Mt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,At=I.get($.envMap||St,Mt),Nt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),bt=!!Y.morphAttributes.position,Vt=!!Y.morphAttributes.normal,we=!!Y.morphAttributes.color;let he=ti;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(he=C.toneMapping);const re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ze=re!==void 0?re.length:0,wt=Lt.get($),Ye=S.state.lights;if(Se===!0&&(gn===!0||T!==q)){const fe=T===q&&$.id===H;Q.setState($,T,fe)}let te=!1,Wi=!1;$.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ye.state.version||X.isBatchedMesh&&wt.batching===!1||!X.isBatchedMesh&&wt.batching===!0||X.isBatchedMesh&&wt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&wt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&wt.instancing===!1||!X.isInstancedMesh&&wt.instancing===!0||X.isSkinnedMesh&&wt.skinning===!1||!X.isSkinnedMesh&&wt.skinning===!0||X.isInstancedMesh&&wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&wt.instancingMorph===!1&&X.morphTexture!==null||wt.envMap!==At||$.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Yt||wt.morphTargets!==bt||wt.morphNormals!==Vt||wt.morphColors!==we||wt.morphTargetsCount!==ze||wt.numLightProbeGrids!==Sc(S.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==ft||wt.toneMapping!==he)&&(Wi=!0):(te=!0,wt.__version=$.version);let He=wt.currentProgram;(te===!0||Wi===!0)&&(He=Wi===!0?Kd($,B,X,ft,he):Hs($,B,X),D&&$.isNodeMaterial&&D.onUpdateProgram($,He,wt));let Er=!1,wi=!1,$i=!1;const Jt=He.getUniforms(),Ne=wt.uniforms;if(ht.useProgram(He.program)&&(Er=!0,wi=!0,$i=!0),$.id!==H&&(H=$.id,wi=!0),Er||q!==T){ht.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Jt.setValue(G,"projectionMatrix",T.projectionMatrix),Jt.setValue(G,"viewMatrix",T.matrixWorldInverse);const Pe=Jt.map.cameraPosition;Pe!==void 0&&Pe.setValue(G,Rn.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&Jt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Jt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,wi=!0,$i=!0)}if(wt.needsLights&&(Ye.state.sunShadowMap.length>0&&Jt.setValue(G,"sunShadowMap",Ye.state.sunShadowMap,kt),Ye.state.directionalShadowMap.length>0&&Jt.setValue(G,"directionalShadowMap",Ye.state.directionalShadowMap,kt),Ye.state.spotShadowMap.length>0&&Jt.setValue(G,"spotShadowMap",Ye.state.spotShadowMap,kt),Ye.state.pointShadowMap.length>0&&Jt.setValue(G,"pointShadowMap",Ye.state.pointShadowMap,kt)),X.isSkinnedMesh){Jt.setOptional(G,X,"bindMatrix"),Jt.setOptional(G,X,"bindMatrixInverse");const fe=X.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),Jt.setValue(G,"boneTexture",fe.boneTexture,kt))}X.isBatchedMesh&&(Jt.setOptional(G,X,"batchingTexture"),Jt.setValue(G,"batchingTexture",X._matricesTexture,kt),Jt.setOptional(G,X,"batchingIdTexture"),Jt.setValue(G,"batchingIdTexture",X._indirectTexture,kt),Jt.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&Jt.setValue(G,"batchingColorTexture",X._colorsTexture,kt));const Ln=Y.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&U.update(X,Y,He),(wi||wt.receiveShadow!==X.receiveShadow)&&(wt.receiveShadow=X.receiveShadow,Jt.setValue(G,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(Ne.envMapIntensity.value=B.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=Mv()),wi){if(Jt.setValue(G,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Jd(Ne,$i),dt&&$.fog===!0&&at.refreshFogUniforms(Ne,dt),at.refreshMaterialUniforms(Ne,$,gt,Tt,S.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){const fe=M;let Pe=0;for(const Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(fe.textures[Pe]=Gn.texture,fe.min[Pe]=Gn.boundingBox.min,fe.max[Pe]=Gn.boundingBox.max,fe.resolution[Pe]=Gn.resolution,fe.intensity[Pe]=Gn.intensity,Pe++);for(const Gn in fe)fe[Gn].length=Pe;Ne.probesSH.value=fe.textures,Ne.probesMin.value=fe.min,Ne.probesMax.value=fe.max,Ne.probesResolution.value=fe.resolution,Ne.probesIntensity.value=fe.intensity}da.upload(G,wc(wt),Ne,kt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(da.upload(G,wc(wt),Ne,kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Jt.setValue(G,"center",X.center),Jt.setValue(G,"modelViewMatrix",X.modelViewMatrix),Jt.setValue(G,"normalMatrix",X.normalMatrix),Jt.setValue(G,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){const fe=$.uniformsGroups;for(let Pe=0,Gn=fe.length;Pe<Gn;Pe++){const Tc=fe[Pe];xt.update(Tc,He),xt.bind(Tc,He)}}return He}function Jd(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Qd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,B,Y){const $=Lt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=B,Lt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Y=Lt.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){V=T,z=B,O=Y;let $=null,X=!1,dt=!1;if(T){const ft=Lt.get(T);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(G.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(T.viewport),pt.copy(T.scissor),It=T.scissorTest,ht.viewport(tt),ht.scissor(pt),ht.setScissorTest(It),H=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ft.__hasExternalTextures)kt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Nt=T.depthTexture;if(ft.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}const Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);const At=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(At[B])?$=At[B][Y]:$=At[B],X=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?$=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(At)?$=At[Y]:$=At,tt.copy(T.viewport),pt.copy(T.scissor),It=T.scissorTest}else tt.copy(Ct).multiplyScalar(gt).round(),pt.copy(Qt).multiplyScalar(gt).round(),It=de;if(Y!==0&&($=N),ht.bindFramebuffer(G.FRAMEBUFFER,$)&&ht.drawBuffers(T,$),ht.viewport(tt),ht.scissor(pt),ht.setScissorTest(It),X){const ft=Lt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,ft.__webglTexture,Y)}else if(dt){const ft=B;for(let Mt=0;Mt<T.textures.length;Mt++){const At=Lt.get(T.textures[Mt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Mt,At.__webglTexture,Y,ft)}}else if(T!==null&&Y!==0){const ft=Lt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,Y)}H=-1};function Ec(T){const B=Lt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=xe.textureFormatReadable(T.format),B.__typeReadable=xe.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,$,X,dt,St,ft=0){if(!(T&&T.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){const At=ht.getBoundFramebuffer(G.READ_FRAMEBUFFER);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);try{const Nt=T.textures[ft],Yt=Nt.format,bt=Nt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ft);const Vt=Ec(Nt);if(Vt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-$&&Y>=0&&Y<=T.height-X&&G.readPixels(B,Y,$,X,st.convert(Yt),st.convert(bt),dt)}finally{ht.bindFramebuffer(G.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,$,X,dt,St,ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(B>=0&&B<=T.width-$&&Y>=0&&Y<=T.height-X){const At=ht.getBoundFramebuffer(G.READ_FRAMEBUFFER);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);const Nt=T.textures[ft],Yt=Nt.format,bt=Nt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ft);const Vt=Ec(Nt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,we),G.bufferData(G.PIXEL_PACK_BUFFER,dt.byteLength,G.STREAM_READ),G.readPixels(B,Y,$,X,st.convert(Yt),st.convert(bt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(G.READ_FRAMEBUFFER,At);const he=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await If(G,he,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,we),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,dt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(we),G.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){const $=Math.pow(2,-Y),X=Math.floor(T.image.width*$),dt=Math.floor(T.image.height*$),St=B!==null?B.x:0,ft=B!==null?B.y:0;kt.setTexture2D(T,0),ht.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,St,ft,X,dt),ht.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,$=null,X=0,dt=0){let St,ft,Mt,At,Nt,Yt,bt,Vt,we;const he=T.isCompressedTexture?T.mipmaps[dt]:T.image;if(Y!==null)St=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,At=Y.min.x,Nt=Y.min.y,Yt=Y.isBox3?Y.min.z:0;else{const Jt=Math.pow(2,-X);St=Math.floor(T.width*Jt),ft=Math.floor(T.height*Jt),T.isDataArrayTexture?Mt=he.depth:T.isData3DTexture?Mt=Math.floor(he.depth*Jt):Mt=1,At=0,Nt=0,Yt=0}$!==null?(bt=$.x,Vt=$.y,we=$.z):(bt=0,Vt=0,we=0);const re=st.convert(B.format),ze=st.convert(B.type);let wt;B.isData3DTexture?(kt.setTexture3D(B,0),wt=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(kt.setTexture2DArray(B,0),wt=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(B,0),wt=G.TEXTURE_2D),ht.activeTexture(G.TEXTURE0),ht.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ht.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ht.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const Ye=ht.getParameter(G.UNPACK_ROW_LENGTH),te=ht.getParameter(G.UNPACK_IMAGE_HEIGHT),Wi=ht.getParameter(G.UNPACK_SKIP_PIXELS),He=ht.getParameter(G.UNPACK_SKIP_ROWS),Er=ht.getParameter(G.UNPACK_SKIP_IMAGES);ht.pixelStorei(G.UNPACK_ROW_LENGTH,he.width),ht.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he.height),ht.pixelStorei(G.UNPACK_SKIP_PIXELS,At),ht.pixelStorei(G.UNPACK_SKIP_ROWS,Nt),ht.pixelStorei(G.UNPACK_SKIP_IMAGES,Yt);const wi=T.isDataArrayTexture||T.isData3DTexture,$i=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Jt=Lt.get(T),Ne=Lt.get(B),Ln=Lt.get(Jt.__renderTarget),fe=Lt.get(Ne.__renderTarget);ht.bindFramebuffer(G.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Pe=0;Pe<Mt;Pe++)wi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,X,Yt+Pe),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,dt,we+Pe)),G.blitFramebuffer(At,Nt,At+St,Nt+ft,bt,Vt,bt+St,Vt+ft,G.DEPTH_BUFFER_BIT,G.NEAREST);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Lt.has(T)){const Jt=Lt.get(T),Ne=Lt.get(B);ht.bindFramebuffer(G.READ_FRAMEBUFFER,P),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,A);for(let Ln=0;Ln<Mt;Ln++)wi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.__webglTexture,X,Yt+Ln):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Jt.__webglTexture,X),$i?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.__webglTexture,dt,we+Ln):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ne.__webglTexture,dt),X!==0?G.blitFramebuffer(At,Nt,At+St,Nt+ft,bt,Vt,bt+St,Vt+ft,G.COLOR_BUFFER_BIT,G.NEAREST):$i?G.copyTexSubImage3D(wt,dt,bt,Vt,we+Ln,At,Nt,St,ft):G.copyTexSubImage2D(wt,dt,bt,Vt,At,Nt,St,ft);ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else $i?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(wt,dt,bt,Vt,we,St,ft,Mt,re,ze,he.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(wt,dt,bt,Vt,we,he.width,he.height,Mt,re,he.data):G.texSubImage3D(wt,dt,bt,Vt,we,St,ft,Mt,re,ze,he):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,dt,bt,Vt,St,ft,re,ze,he.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,dt,bt,Vt,he.width,he.height,re,he.data):G.texSubImage2D(G.TEXTURE_2D,dt,bt,Vt,St,ft,re,ze,he);ht.pixelStorei(G.UNPACK_ROW_LENGTH,Ye),ht.pixelStorei(G.UNPACK_IMAGE_HEIGHT,te),ht.pixelStorei(G.UNPACK_SKIP_PIXELS,Wi),ht.pixelStorei(G.UNPACK_SKIP_ROWS,He),ht.pixelStorei(G.UNPACK_SKIP_IMAGES,Er),dt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(wt),ht.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){z=0,O=0,V=null,ht.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const be={uSunDir:{value:new k(.8,.22,-.55).normalize()},uSunCol:{value:new Dt(3.5,2.55,1.75)},uDust:{value:.1},uTime:{value:0},uShade:{value:null},uHasShade:{value:0},uExposure:{value:1}},Va=`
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
`,Sv=`
uniform sampler2D uShade;
uniform float uHasShade;
vec2 shadeAt(vec3 p) {
  vec2 uv = p.xz / 1600.0 + 0.5;
  if (uHasShade < 0.5 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(1.0);
  // Baked shade ends at the edge of the map, so fade it out before a straight line shows.
  vec2 rim = min(uv, 1.0 - uv);
  return mix(vec2(1.0), texture2D(uShade, uv).rg, smoothstep(0.0, 0.05, min(rim.x, rim.y)));
}
`,od=zt.lights_fragment_begin.replace(/getDirectionalLightInfo\(\s*directionalLight,\s*(?:geometryPosition,\s*)?directLight\s*\);/,i=>`${i}
		directLight.color *= bakedSun;`);od.includes("bakedSun")||console.warn("Redline: baked shadows could not be attached to the light shader.");function fr(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,be,t.uniforms??{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${t.vertexHead??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
        #endif
        vWorld = (modelMatrix * wp0).xyz;
        ${t.vertexBody??""}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${Va}
${Sv}
${t.head??""}`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 shade = shadeAt(vWorld);
float bakedSun = shade.r;`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.normal??""}`).replace("#include <lights_fragment_begin>",od).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= shade.g;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${t.final??""}
gl_FragColor.rgb = throughAir(gl_FragColor.rgb, cameraPosition, vWorld);`)},i.customProgramCacheKey=()=>t.key,i}function wv(){const i=new qe({side:Qe,depthWrite:!1,uniforms:be,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`${Va}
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
      }`}),t=new ie(new dr(10,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}const Ih={shared:{name:"Shared GPU",samples:2,maxPixels:1920*1080,shadow:1024,shade:1024,rocks:2600,particles:900,sheets:26,fps:60},high:{name:"High",samples:4,maxPixels:2560*1440,shadow:2048,shade:1536,rocks:6500,particles:2200,sheets:60,fps:120}},bo="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class bv{renderer;scene=new wl;camera=new Un(38,1,2,9e3);sun=new Mp(16777215,1);sky=wv();fill=new xp(16777215,16777215,1);main;bloom=[];quad;quadScene=new wl;quadCam=new za(-1,1,1,-1,0,1);down;up;final;settings;scale=1;slow=0;fast=0;adaptive=!0;fade=0;stats={triangles:0,calls:0,ms:16,fps:0};cssW=1;cssH=1;constructor(t,e){this.settings=Ih[e],this.renderer=new yv({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sr,this.renderer.toneMapping=ti,this.renderer.outputColorSpace=lr,this.renderer.info.autoReset=!1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.25,this.scene.add(this.sun,this.sun.target,this.fill,this.sky),this.down=new qe({uniforms:{t:{value:null},px:{value:new Rt},cut:{value:0}},vertexShader:bo,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform vec2 px; uniform float cut; varying vec2 vUv;
        vec3 g(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(cut, cut + 0.9, l + (1.0 - step(0.001, cut)) * 10.0); }
        void main(){ gl_FragColor = vec4((g(vec2(-1,-1)) + g(vec2(1,-1)) + g(vec2(-1,1)) + g(vec2(1,1))) * 0.25, 1.0); }`}),this.up=new qe({uniforms:{t:{value:null},px:{value:new Rt}},vertexShader:bo,depthTest:!1,depthWrite:!1,transparent:!0,blending:_a,fragmentShader:`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
        void main(){ vec3 c = texture2D(t, vUv).rgb * 4.0;
          for (int i=0;i<4;i++){ vec2 o = i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1); c += texture2D(t, vUv + o*px*1.5).rgb * 2.0; c += texture2D(t, vUv + (o + o.yx)*px*1.5).rgb; }
          gl_FragColor = vec4(c / 16.0 * 0.72, 1.0); }`}),this.final=new qe({uniforms:{t:{value:null},b:{value:null},res:{value:new Rt},time:be.uTime,fade:{value:0},expo:be.uExposure,bars:{value:0}},vertexShader:bo,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform sampler2D b; uniform vec2 res; uniform float time; uniform float fade; uniform float expo; uniform float bars; varying vec2 vUv;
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
        }`}),this.quad=new ie(new si(2,2),this.final),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize()}setSun(t,e,n){const s=Math.cos(e);be.uSunDir.value.set(Math.cos(t)*s,Math.sin(e),Math.sin(t)*s),be.uDust.value=n,this.applyLight()}applyLight(){const t=be.uDust.value;be.uSunCol.value.setRGB(3.6,2.62,1.82).multiplyScalar(1-.82*t*t),this.sun.color.copy(be.uSunCol.value),this.sun.intensity=2.3,this.fill.color.setRGB(.62+.12*t,.47+.02*t,.46-.1*t),this.fill.groundColor.setRGB(.36,.19,.11),this.fill.intensity=1.05+.9*t,be.uExposure.value=.98+.35*t}aimShadow(t,e){const n=this.sun.shadow.camera;Math.abs(n.right-e)>1&&(n.left=n.bottom=-e,n.right=n.top=e,n.near=10,n.far=1400,n.updateProjectionMatrix()),this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(be.uSunDir.value,700),this.sun.target.updateMatrixWorld()}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.cssW=t,this.cssH=e;const n=t*e*Math.min(window.devicePixelRatio||1,2)**2,s=Math.sqrt(Math.min(n,this.settings.maxPixels)/(t*e)),r=Math.round(t*s),a=Math.round(e*s);this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.allocate()}allocate(){const t=this.renderer.getSize(new Rt).multiplyScalar(this.scale).round();this.main?.dispose(),this.bloom.forEach(s=>s.dispose()),this.main=new dn(t.x,t.y,{type:An,samples:this.settings.samples}),this.bloom=[];let e=t.x,n=t.y;for(let s=0;s<5;s++)e=Math.max(2,Math.round(e/2)),n=Math.max(2,Math.round(n/2)),this.bloom.push(new dn(e,n,{type:An,depthBuffer:!1}))}setQuality(t){this.settings=Ih[t],this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scale=1,this.resize()}adapt(t){if(this.stats.ms+=(t-this.stats.ms)*.08,!this.adaptive)return;const e=1e3/58;this.stats.ms>e*1.28?this.slow++:this.slow=Math.max(0,this.slow-1),this.stats.ms<e*1.04?this.fast++:this.fast=0;const n=this.scale;this.slow>24?this.scale=Math.max(.5,this.scale-.1):this.fast>420&&(this.scale=Math.min(1,this.scale+.1)),n!==this.scale&&(this.slow=this.fast=0,this.allocate())}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t=0){const e=this.renderer;e.info.reset(),e.setRenderTarget(this.main),e.setClearColor(0,1),e.autoClear=!0,e.render(this.scene,this.camera),this.stats.triangles=e.info.render.triangles,this.stats.calls=e.info.render.calls,e.autoClear=!1;let n=this.main;this.bloom.forEach((s,r)=>{this.down.uniforms.t.value=n.texture,this.down.uniforms.px.value.set(1/n.width,1/n.height),this.down.uniforms.cut.value=r===0?1.1:0,this.pass(this.down,s),n=s});for(let s=this.bloom.length-1;s>0;s--)this.up.uniforms.t.value=this.bloom[s].texture,this.up.uniforms.px.value.set(1/this.bloom[s].width,1/this.bloom[s].height),this.pass(this.up,this.bloom[s-1]);this.final.uniforms.t.value=this.main.texture,this.final.uniforms.b.value=this.bloom[0].texture,this.final.uniforms.fade.value=this.fade,this.final.uniforms.bars.value=t,this.pass(this.final,null),e.autoClear=!0}memory(){const e=this.main.width*this.main.height,n=this.renderer.getSize(new Rt);let s=e*8+e*this.settings.samples*12+n.x*n.y*4*3;for(const l of this.bloom)s+=l.width*l.height*8;s+=this.settings.shadow**2*4;let r=2048*2048*2+this.settings.shade**2*2+256*256*4*1.33+4096*4*2+16384,a=0;const o=new Set;return this.scene.traverse(l=>{const c=l;if(!(!c.geometry||o.has(c.geometry))){o.add(c.geometry);for(const h of Object.values(c.geometry.attributes))a+=h.array?.byteLength??0;a+=c.geometry.index?.array.byteLength??0,c.isInstancedMesh&&(a+=c.instanceMatrix.array.byteLength+(c.instanceColor?.array.byteLength??0))}}),r+=0,{targets:s/1048576,textures:r/1048576,geometry:a/1048576,total:(s+r+a)/1048576+60}}get aspect(){return this.cssW/this.cssH}}class Si{s;constructor(t){this.s=typeof t=="string"?ld(t):t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}pick(t){return t[this.int(t.length)]}chance(t){return this.next()<t}}function ld(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}const hi=1600,ne=hi/2,Ue=257,Sn=hi/(Ue-1),Wt=(i,t,e)=>i<t?t:i>e?e:i,fn=(i,t,e)=>i+(t-i)*e,Zn=(i,t,e)=>{const n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ta(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^e;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Pa(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=ta(n,s,e),h=ta(n+1,s,e),d=ta(n,s+1,e),u=ta(n+1,s+1,e);return fn(fn(c,h,o),fn(d,u,o),l)*2-1}function Al(i,t,e,n){let s=0,r=.5;for(let a=0;a<n;a++){s+=r*Pa(i,t,e+a*1013);const o=i*1.62+t*1.18;t=t*1.62-i*1.18,i=o,r*=.5}return s}class Ev{constructor(t,e){this.flats=e,this.seed=ld("terrain:"+t);const n=new Si(this.seed);for(let s=0;this.craters.length<26&&s<400;s++){const r=16+62*Math.pow(n.next(),2.2),a=n.range(-690,690),o=n.range(-690,690),l=e.every(d=>Math.hypot(d.x-a,d.z-o)>d.r+r*1.25),c=this.craters.every(d=>Math.hypot(d.x-a,d.z-o)>(d.r+r)*1.15);if(!l||!c||Math.hypot(a,o)<r*1.5)continue;const h=r*n.range(.15,.23);this.craters.push({x:a,z:o,r,d:h},{x:-a,z:-o,r,d:h})}this.flatHeights=e.map(s=>this.natural(s.x,s.z)+s.lift);for(let s=0;s<Ue;s++)for(let r=0;r<Ue;r++)this.height[s*Ue+r]=this.raw(r*Sn-ne,s*Sn-ne);for(let s=0;s<Ue;s++)for(let r=0;r<Ue;r++){const a=r*Sn-ne,o=s*Sn-ne,l=.5+1.15*this.even(a/210,o/210,77,3),c=Zn(.2,.5,this.slopeAt(a,o));this.soft[s*Ue+r]=Wt(l,0,1)*(1-c)}}flats;height=new Float32Array(Ue*Ue);soft=new Float32Array(Ue*Ue);craters=[];flatHeights=[];seed;even(t,e,n,s){const r=this.seed+n;return(Al(t,e,r,s)+Al(-t,-e,r,s))*.72}natural(t,e){const n=Math.hypot(t,e),s=this.even(t/330,e/330,1,5)*34,r=1-Math.abs(this.even(t/260,e/260,2,4))*2.1,a=Math.max(0,r)**2*26*Zn(120,320,n),o=30*Math.exp(-(n*n)/22050),l=Math.atan2(e,t),c=46*Math.sin(l*4+.6)+26*Math.sin(l*10),h=Zn(730,1260,n+c),d=1+.38*this.even(t/240,e/240,3,5),u=h*215*d,p=46,f=(Math.floor(u/p)+Zn(.35,1,u%p/p))*p;return s+a+o+fn(u,f,.62*Zn(.02,.2,h))}raw(t,e){let n=this.natural(t,e);for(const s of this.craters){const r=Math.hypot(t-s.x,e-s.z)/s.r;if(r>1.9)continue;const a=r<1?-s.d*(1-r*r):0,o=s.d*.42*Math.exp(-((r-1.04)**2)/.045);n+=a+o}for(let s=0;s<this.flats.length;s++){const r=this.flats[s],a=Math.hypot(t-r.x,e-r.z);a<r.r+r.spread&&(n=fn(this.flatHeights[s],n,Zn(r.r,r.r+r.spread,a)))}return n}sample(t,e,n){const s=Wt((e+ne)/Sn,0,Ue-1.001),r=Wt((n+ne)/Sn,0,Ue-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*Ue+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+Ue]*(1-l)+t[h+Ue+1]*l)*c}at(t,e){return this.sample(this.height,t,e)}softAt(t,e){return this.sample(this.soft,t,e)}slopeAt(t,e){const s=(this.at(t+5,e)-this.at(t-5,e))/10,r=(this.at(t,e+5)-this.at(t,e-5))/10;return Math.hypot(s,r)}gradeAt(t,e,n,s){return(this.at(t+n*4,e+s*4)-this.at(t-n*4,e-s*4))/8}soilAt(t,e){return Wa(this.softAt(t,e))}sees(t,e,n,s,r,a){const o=this.at(t,e)+n,l=this.at(s,r)+a,c=Math.ceil(Math.hypot(s-t,r-e)/10);for(let h=1;h<c;h++){const d=h/c;if(this.at(t+(s-t)*d,e+(r-e)*d)>o+(l-o)*d)return!1}return!0}}function Wa(i){return{tanPhi:fn(.78,.52,i),cohesion:fn(2200,350,i),kphi:fn(26e5,12e4,Math.pow(i,.4))}}const Tv={hq:{ice:40,solar:260,claim:0,sight:260},ice:{ice:70,solar:0,claim:1,sight:130},solar:{ice:0,solar:420,claim:1,sight:130},ridge:{ice:0,solar:0,claim:1,sight:400},relay:{ice:0,solar:0,claim:3,sight:220}},Nh=[["Halcyon","Obsidian","hq",-580,400],["Coldwell","Frostgate","ice",-600,90],["Causeway","Saltpan","solar",-310,500],["Lookout","Highmark","ridge",-330,200],["Bitterwell","Deepwell","ice",-80,330],["Westflat","Eastflat","solar",-480,-230],["Gantry","Quarry","ice",-205,-95]],Av=[["Halcyon","Coldwell"],["Halcyon","Causeway"],["Halcyon","Lookout"],["Coldwell","Lookout"],["Coldwell","Westflat"],["Causeway","Bitterwell"],["Lookout","Bitterwell"],["Lookout","Gantry"],["Westflat","Gantry"],["Gantry","Relay"],["Bitterwell","Relay"],["Bitterwell","Quarry"]],kn=["Halcyon","Obsidian"];function Rv(){const i=new Map([["Relay","Relay"]]),t=[],e=(r,a,o,l)=>t.push({id:r,kind:a,x:o,z:l,links:[],...Tv[a]});for(const[r,a,o,l,c]of Nh)i.set(r,a),i.set(a,r),e(r,o,l,c);e("Relay","relay",0,0);for(const[,r,a,o,l]of[...Nh].reverse())e(r,a,-o,-l);const n=new Map(t.map(r=>[r.id,r])),s=(r,a)=>{const o=n.get(r);o.links.includes(a)||o.links.push(a)};for(const[r,a]of Av)for(const[o,l]of[[r,a],[i.get(r),i.get(a)]])s(o,l),s(l,o);return t}const Zt=Rv(),cd=new Map(Zt.map(i=>[i.id,i])),Te=i=>{const t=cd.get(i);if(!t)throw new Error(`Unknown site ${i}`);return t},Rl=i=>typeof i=="string"&&cd.has(i);function Cv(){return Zt.map(i=>({x:i.x,z:i.z,r:i.kind==="hq"?62:i.kind==="ridge"?26:36,lift:i.kind==="ridge"?30:i.kind==="relay"?6:i.kind==="ice"?-5:0,spread:i.kind==="ridge"?105:i.kind==="hq"?80:62}))}const Zs=new Map;function pr(i){let t=Zs.get(i);return t||(t=new Ev(i,Cv()),Zs.size>6&&Zs.delete(Zs.keys().next().value),Zs.set(i,t)),t}function mr(i,t){let e=Zt[0],n=1/0;for(const s of Zt){const r=Math.hypot(s.x-i,s.z-t);r<n&&(n=r,e=s)}return{site:e,dist:n}}const Fi=3.71,Lv=567e-10,fa=6,Pv=5e7,Uh=4,Fh=62,hd=1.24,Cl=1.2,ud=34e5,dd=18,Dv=.085,ac={methane:500,electric:348},fd=215,mn={cannon:{id:"cannon",name:"30 mm autocannon",damage:8,pen:30,range:330,velocity:900,reload:.7,ammo:70,accuracy:.66,mass:240,cost:18,indirect:!1,splash:0},rail:{id:"rail",name:"Railgun",damage:46,pen:95,range:600,velocity:2600,reload:5.2,ammo:14,accuracy:.74,mass:520,cost:44,indirect:!1,splash:0},missile:{id:"missile",name:"Guided missiles",damage:58,pen:120,range:500,velocity:190,reload:7.5,ammo:6,accuracy:.82,mass:280,cost:34,indirect:!1,splash:0},mortar:{id:"mortar",name:"98 mm mortar",damage:30,pen:22,range:780,velocity:95,reload:5.5,ammo:16,accuracy:.56,mass:330,cost:28,indirect:!0,splash:24}},pd={mesh:{name:"Woven spring mesh",grip:1,softGrip:1,roll:1,mass:1},cleat:{name:"Cleated band",grip:1.08,softGrip:1.14,roll:1.3,mass:1.25},paddle:{name:"Sand paddles",grip:.92,softGrip:1.34,roll:1.6,mass:1.35}},Bs=i=>Math.PI/4*(i.bore/1e3)**2*(i.stroke/1e3)*i.cylinders,di=i=>i.drive==="electric"?12e3:Math.min(9e3,dd*60/(2*(i.stroke/1e3))),oc=i=>1-Math.pow(i,1-hd),gr=i=>14.4-(i.bore-90)*.055;function Iv(i,t){const e=i.bore/1e3,n=i.stroke/1e3,s=Bs(i),r=2*n*t/60,a=di(i),o=r/(.3*.35*290),l=Math.exp(-(((t/(a*.62)-1)/.5)**2)),c=.95/(1+(o/.78)**4)*(.84+.16*l),h=Wt(.25*Math.pow(.1/e,.35)*Math.pow(3e3/Math.max(600,t),.22),.1,.5),d=Math.max(0,i.compression-gr(i)),u=1-.075*d,p=oc(i.compression)*(1-h)*.95*Math.max(.3,u),f=ud*Cl*c,x=f*p,g=(.4+.005*(Cl*Math.pow(i.compression,1.3)*2.4)+.09*r+9e-4*r*r)*1e5,v=Math.max(0,x-g),y=v*s/(4*Math.PI);return{rpm:t,torque:y,power:y*t*2*Math.PI/60,ve:c,bmep:v,fmep:g,eff:v/f,coolant:h*.85+g/f+.02*d,pistonSpeed:r}}const kh=4500,Ls=(i,t=0)=>i.batteryKwh*2.2*(1-.3*t);function md(i,t,e=0){const n=Math.max(t,1)*2*Math.PI/60,s=kh*2*Math.PI/60,r=Math.min(i.motorKw,Ls(i,e)),a=Math.min(i.motorKw*1e3/s,r*1e3/n),o=a*n,l=a/(i.motorKw*1e3/s),c=i.motorKw*1e3*(.055*l*l+.022*(t/kh)+.008),h=o*.05*(o/1e3/Math.max(1,Ls(i,e))),d=o/(o+c+h);return{rpm:t,torque:a,power:o,ve:1,bmep:0,fmep:0,eff:d,coolant:(c+h)/Math.max(1,o+c+h),pistonSpeed:0}}const Da=(i,t,e=0)=>i.drive==="methane"?Iv(i,t):md(i,t,e);function Oh(i,t=60){const e=di(i),n=i.drive==="methane"?700:0;return Array.from({length:t},(s,r)=>Da(i,n+(e-n)*r/(t-1)))}function lc(i){const t=Bs(i)*1e3,e=[];i.drive==="methane"?(e.push({part:"Engine",kg:42+58*t*(1+(i.compression-10)*.02)+i.cylinders*6}),e.push({part:"Methane and oxygen",kg:i.fuel*(1+Uh)}),e.push({part:"Tanks",kg:i.fuel*(1+Uh)*.3+15})):(e.push({part:"Motor and inverter",kg:30+i.motorKw*.95}),e.push({part:"Battery",kg:i.batteryKwh*5.3})),e.push({part:"Gearbox",kg:38+13*i.gears.length}),e.push({part:"Tires",kg:fa*(14+210*i.tireR*i.tireR*i.tireW*2)*pd[i.tread].mass}),e.push({part:"Armor",kg:(3.2*i.armorFront+11*i.armorSide)*4.5}),e.push({part:"Radiators",kg:7.5*i.radiator}),e.push({part:"Weapon",kg:mn[i.weapon].mass});const n=e.reduce((s,r)=>s+r.kg,0);return e.push({part:"Chassis",kg:560+.14*n}),e}const Nv=i=>lc(i).reduce((t,e)=>t+e.kg,0);function is(i){const t=Bs(i)*1e3,e=i.drive==="methane"?14+t*6+Math.max(0,i.compression-11)*1.6+i.fuel*.12:10+i.motorKw*.12+i.batteryKwh*.34;return Math.round(26+e+i.gears.length*1.5+(3.2*i.armorFront+11*i.armorSide)*.05+i.radiator*1.1+mn[i.weapon].cost+(i.tread==="mesh"?4:i.tread==="cleat"?6:8))}const ea=new Map;function ye(i){const t=JSON.stringify(i),e=ea.get(t);if(e)return e;const n=di(i),s=[];for(let o=0;o<=n+99;o+=100)s.push(Da(i,o));const r=Nv(i),a={design:i,mass:r,cost:is(i),hp:Math.round(88+r*.015),table:s,redline:n,idle:i.drive==="methane"?900:0,peakKw:Math.max(...s.map(o=>o.power))/1e3,peakTorque:Math.max(...s.map(o=>o.torque)),store:i.drive==="methane"?i.fuel:i.batteryKwh,tLimit:ac[i.drive],heatMass:i.drive==="methane"?9e3+i.radiator*260:5200+i.batteryKwh*45+i.radiator*260};return ea.size>400&&ea.clear(),ea.set(t,a),a}function vi(i,t,e,n=1){const s=t*Fi*n/fa,r=i.tireR*.72,a=r*i.tireW,o=Math.min(s/a/e.kphi,i.tireR*.6),l=Wt((.78-e.tanPhi)/.26,0,1),c=pd[i.tread],h=(a*e.cohesion+s*e.tanPhi)*fn(c.grip,c.softGrip,l),u=(i.tireW*e.kphi*o*o/2+s*Dv)*c.roll;return{max:h*fa,drag:u*fa,sink:o,patch:r}}function Uv(i,t){const e=Wt(Math.abs(i)/t.max,0,.985);return Wt(-.018/t.patch*Math.log(1-e)*1.6,0,.95)}function Ps(i,t,e,n=0){const s=2*i*(1-.25*n),r=.9+.55*Math.pow(Math.max(0,e),.7);return s*(.9*Lv*(t**4-190**4)+r*(t-fd))}const gd=i=>({speed:0,rpm:i.idle,gear:0,load:0,slip:0,tempK:i.design.drive==="methane"?390:290,store:i.store,hot:!1}),Fv=.93;function ki(i,t,e,n=0){const s=i.design,r=s.gears[t]*s.final;let a=e/s.tireR*r*(60/(2*Math.PI));if(a>i.redline)return{force:0,rpm:a};a=Math.max(a,s.drive==="methane"?1500:60);const o=Math.min(i.table.length-1,a/100),l=i.table[Math.floor(o)],c=i.table[Math.min(i.table.length-1,Math.floor(o)+1)];let h=fn(l.torque,c.torque,o%1);return s.drive==="electric"&&n>0&&(h=Math.min(h,Ls(s,n)*1e3/(a*2*Math.PI/60))),{force:h*r*Fv/s.tireR,rpm:a}}function cc(i,t,e,n){const s=i.design,r=1/Math.sqrt(1+e.grade*e.grade),a=i.mass*Fi*e.grade*r,o=vi(s,i.mass,e.soil,r),l=t.speed/Math.max(.05,1-t.slip);let c=0,h=-1,d=i.idle;for(let w=0;w<s.gears.length;w++){const L=ki(i,w,l,e.cold),C=L.force*(w===t.gear?1.08:1);C>h&&(h=C,c=w,d=L.rpm)}let u=ki(i,c,l,e.cold).force;t.store<=0&&(u=0),t.hot&&(u*=.38);const p=Wt((e.target-t.speed)/1.1,-3.2,2.6)*i.mass+a+o.drag,f=Wt(p,0,u),x=Math.min(f,o.max),m=f>o.max?Wt((f-o.max)/o.max,0,.6):0;t.slip=Wt(fn(t.slip,Uv(x,o)+m,.45),0,.95);const g=p<0?Math.max(p,-o.max):0;let v=(x+g-a-o.drag)/i.mass;if(t.speed<=.05&&v<0&&(v=0),t.speed=Math.max(0,t.speed+v*n),t.store<=0&&(t.speed=Math.min(t.speed,1.2)),f<u*.6&&p>0)for(let w=s.gears.length-1;w>c;w--){const L=ki(i,w,l,e.cold);if(L.force*.85>f&&L.rpm>i.redline*.25){c=w,d=L.rpm,u=L.force;break}}t.gear=c,t.rpm=fn(t.rpm,Wt(d,i.idle,i.redline),.5),t.load=u>0?Wt(f/u,0,1):0;const y=i.table[Math.min(i.table.length-1,Math.round(t.rpm/100))],M=y.power*t.load;let R,S;if(s.drive==="methane"){const w=ud*Cl*y.ve,L=Bs(s)*t.rpm/120,C=w*L,F=y.bmep>0?(t.load*y.bmep+y.fmep)/(y.bmep+y.fmep):.2;R=C*F,S=R*y.coolant,t.store-=R/Pv*Fh*n}else R=y.power>0?M/Math.max(.3,y.eff)+s.motorKw*8:0,S=Math.max(0,R-M),t.store-=R/36e5*Fh*n;t.store=Math.max(0,t.store);const _=Ps(s.radiator*e.radiator,t.tempK,t.speed,e.dust);t.tempK=Math.max(fd+40,t.tempK+(S-_)/i.heatMass*n*1.35),t.tempK>i.tLimit?t.hot=!0:t.tempK<i.tLimit-24&&(t.hot=!1),t.tempK=Math.min(t.tempK,i.tLimit+40)}function xr(i,t){const e=ye(i);let n=0,s=1.2;for(let r=0;r<18;r++){const a=(n+s)/2,o=1/Math.sqrt(1+a*a),l=vi(i,e.mass,t,o);let c=0;for(let d=0;d<i.gears.length;d++)c=Math.max(c,ki(e,d,2).force);const h=e.mass*Fi*a*o+l.drag;Math.min(c,l.max*.95)>h?n=a:s=a}return n}function kv(i,t,e=0){const n=ye(i),s=1/Math.sqrt(1+e*e),r=vi(i,n.mass,t,s),a=n.mass*Fi*e*s+r.drag;let o=0;for(let l=.5;l<40;l+=.25){let c=0;for(let h=0;h<i.gears.length;h++)c=Math.max(c,ki(n,h,l).force);Math.min(c,r.max)>a&&(o=l)}return o}function Ov(i,t=10){const e=ye(i),n=e.table.reduce((r,a)=>a.power>r.power?a:r),s=n.power/Math.max(.05,n.eff);return Ps(i.radiator,e.tLimit-6,t)/Math.max(1,s*n.coolant)}const pa={cylinders:4,bore:96,stroke:92,compression:12,motorKw:90,batteryKwh:60},pn=[{...pa,name:"Jackal",drive:"electric",fuel:0,motorKw:82,batteryKwh:55,gears:[2.6,1.2],final:6.2,tireR:.52,tireW:.32,tread:"mesh",armorFront:18,armorSide:8,radiator:3.5,weapon:"missile"},{...pa,name:"Drover",drive:"methane",fuel:34,gears:[4.2,2.5,1.6,1.05],final:5.4,tireR:.56,tireW:.36,tread:"cleat",armorFront:34,armorSide:14,radiator:7.5,weapon:"cannon"},{...pa,name:"Longshot",drive:"methane",fuel:30,bore:100,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.56,tireW:.4,tread:"cleat",armorFront:24,armorSide:10,radiator:7.5,weapon:"rail"}],Bv={...pa,name:"Kettle",drive:"methane",fuel:28,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.54,tireW:.36,tread:"mesh",armorFront:16,armorSide:10,radiator:6.5,weapon:"mortar"};pn.push(Bv);const _i=i=>({...i,gears:[...i.gears]}),zv=1150,Hv=26.1,Gv=3.4,Eo=Hv+Gv,hc=2.25,Vv=2.87*.7,Wv=330,$v=210,Xv=9,Be=160,Ll=40,Ia=55,Pl=190,qv=420,Ds=7,xd=115;function wr(i,t){const e=new Set,n=[kn[t]];for(;n.length;){const s=n.pop();e.has(s)||i.sites[s].owner!==t||(e.add(s),n.push(...Te(s).links))}return e}const vd=i=>1-.86*i,Yv=i=>Wv+$v*i;function _d(i,t,e,n=wr(i,t)){const s=i.sides[t];let r=s.panels,a=0;for(const o of n)i.sites[o].wrecked>0||(r+=Te(o).solar,a+=Te(o).ice);return{gross:(zv+r*vd(e))*s.handicap,ice:a,heat:Yv(e)}}function Md(i,t,e){let n=0,s=0,r=0;const a=i/hc;for(let c=0;c<6;c++)r=Math.min(t.heat,n*Vv),s=Math.max(0,t.gross-(t.heat-r)),n=Math.min(a,s*e.fuel/100/Eo);const o=s*e.fuel/100,l=e.fuel===0?"none":a<o/Eo-.01?"ice":"power";return{methane:n,spare:s,heatFree:r,limit:l,parts:s*e.build/100/Xv,bank:s*e.charge/100+Math.max(0,o-n*Eo)*.6}}function Kv(i,t,e){const n=i.sides[t.side],s=ye(t.design);let r=0,a=0;const o=s.store-t.store;t.design.drive==="methane"?(r=Math.min(o,n.ch4),n.ch4-=r,n.o2=Math.max(0,n.o2-r*4),t.store+=r):(a=Math.min(o/.92,n.bank),n.bank-=a,t.store+=a*.92),t.ammo=mn[t.design.weapon].ammo;const l=t.maxHp-t.hp,c=Math.min(l,e?45:16,n.parts*2.5);c>0&&(t.hp+=c,n.parts-=c/2.5);const h=e?1:.25;return t.radiator=Math.min(1,t.radiator+h),t.mobility=Math.min(1,t.mobility+h),t.gun=Math.min(1,t.gun+h),{ch4:r,kwh:a}}function yd(i){for(const t of[0,1]){const e=wr(i,t);for(const n of i.units)n.side===t&&(n.supplied=[...e].some(s=>Math.hypot(Te(s).x-n.x,Te(s).z-n.z)<xd))}}function Zv(i,t,e,n,s){const r=i.sides[t],a=_d(i,t,n);r.ice+=a.ice;const o=Md(r.ice,a,e.power);r.ice=Math.max(0,r.ice-o.methane*hc),r.ch4+=o.methane,r.o2+=o.methane*4,r.parts+=o.parts,r.bank=Math.min(qv,r.bank+o.bank);const l=Math.min(Ll,r.ch4*e.ascent/100,Be-r.ascent);r.ch4-=l,r.o2=Math.max(0,r.o2-l*4),r.ascent+=l,yd(i);let c=0,h=0;const d=Te(kn[t]),u=i.units.filter(f=>f.side===t&&f.hp>0&&f.supplied);u.sort((f,x)=>f.store/ye(f.design).store-x.store/ye(x.design).store);for(const f of u){const x=f.fixed?{ch4:0,kwh:0}:Kv(i,f,Math.hypot(d.x-f.x,d.z-f.z)<xd);f.fixed&&(f.ammo=mn[f.design.weapon].ammo,f.hp=Math.min(f.maxHp,f.hp+30)),c+=x.ch4,h+=x.kwh}let p=null;if(e.build==="solar")r.parts>=Ia&&(r.parts-=Ia,r.panels+=Pl,p="solar");else if(e.build){const f=r.blueprints.find(x=>x.name===e.build);if(f&&r.parts>=is(f)){const x=s(t,f.name);x&&(r.parts-=is(f),p=x)}}for(const f of i.units)!f.fixed&&f.hp>0&&f.side===t&&(f.tempK=Math.max(f.design.drive==="methane"?360:288,f.tempK-90));return{gross:a.gross,heatNeed:a.heat,heatFree:o.heatFree,spare:o.spare,iceMined:a.ice,methane:o.methane,oxygen:o.methane*4,water:o.methane*4.5,hydrogen:o.methane*.503,parts:o.parts,banked:o.bank,toAscent:l,built:p,limit:o.limit,refuelled:c,recharged:h}}const ws=25,ee=hi/ws,Jv=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Bh=new WeakMap,Jn=i=>(i+.5)*ws-ne;function Qv(i){let t=Bh.get(i);if(t)return t;const e=new Float32Array(ee*ee),n=new Float32Array(ee*ee),s=new Float32Array(ee*ee);for(let r=0;r<ee;r++)for(let a=0;a<ee;a++)e[r*ee+a]=i.at(Jn(a),Jn(r)),n[r*ee+a]=i.softAt(Jn(a),Jn(r));for(let r=0;r<ee;r++)for(let a=0;a<ee;a++){let o=0;const l=Jn(a),c=Jn(r);for(let h=0;h<12;h++){const d=h%2?170:300,u=Wt(l+Math.cos(h*Math.PI/6)*d,-ne,ne),p=Wt(c+Math.sin(h*Math.PI/6)*d,-ne,ne);i.sees(u,p,5,l,c,3)&&o++}s[r*ee+a]=o/12}return t={h:e,soft:n,exposure:s},Bh.set(i,t),t}function ma(i,t,e,n,s,r){const a=Qv(i),o=g=>Wt(Math.floor((g+ne)/ws),0,ee-1),l=o(e)*ee+o(t),c=o(s)*ee+o(n);if(l===c)return[[n,s]];const h=new Float32Array(ee*ee).fill(1/0),d=new Int32Array(ee*ee).fill(-1),u=new Uint8Array(ee*ee),p=new t_,f=c%ee,x=c/ee|0;for(h[l]=0,p.push(l,0);p.size;){const g=p.pop();if(g===c)break;if(u[g])continue;u[g]=1;const v=g%ee,y=g/ee|0;for(const[M,R]of Jv){const S=v+M,_=y+R;if(S<0||_<0||S>=ee||_>=ee)continue;const w=_*ee+S;if(u[w])continue;const L=M&&R?ws*1.4142:ws,C=(a.h[w]-a.h[g])/L,F=Math.abs(C)/r.climb;let D=1+(C>0?3:1)*F*F+a.soft[w]*.9;if(F>.9&&(D+=26*(F-.9)+6),r.hide>0){D+=r.hide*a.exposure[w];for(const P of r.avoid){const A=Math.hypot(Jn(S)-P.x,Jn(_)-P.z);A<300&&(D+=r.hide*1.6*(1-A/300))}}const N=h[g]+L*D;N<h[w]&&(h[w]=N,d[w]=g,p.push(w,N+Math.hypot(S-f,_-x)*ws))}}const m=[];for(let g=c;g!==-1&&g!==l;g=d[g])m.push([Jn(g%ee),Jn(g/ee|0)]);m.reverse(),m.length&&(m[m.length-1]=[n,s]);for(let g=0;g<2;g++)for(let v=1;v<m.length-1;v++)m[v]=[(m[v-1][0]+2*m[v][0]+m[v+1][0])/4,(m[v-1][1]+2*m[v][1]+m[v+1][1])/4];return m}function jv(i,t,e,n,s,r){let a=0,o=e,l=n;for(const[c,h]of t){const d=Math.hypot(c-o,h-l);if(d<.01)continue;const u=(i.at(c,h)-i.at(o,l))/Math.max(d,Sn),p=1-.6*Zn(.15,r,Math.max(0,u))-.25*i.softAt(c,h);a+=d/(s*Math.max(.25,p)),o=c,l=h}return a}class t_{keys=[];pri=[];get size(){return this.keys.length}push(t,e){const{keys:n,pri:s}=this;let r=n.length;for(n.push(t),s.push(e);r>0;){const a=r-1>>1;if(s[a]<=e)break;n[r]=n[a],s[r]=s[a],r=a}n[r]=t,s[r]=e}pop(){const{keys:t,pri:e}=this,n=t[0],s=t.pop(),r=e.pop(),a=t.length;if(a){let o=0;for(;;){let l=2*o+1;if(l>=a||(l+1<a&&e[l+1]<e[l]&&l++,e[l]>=r))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=s,e[o]=r}return n}}const Tn=i=>i===0?1:0,Hi=["move","assault","sneak","raid","hold"],ae={x:0,z:1,heading:2,speed:3,rpm:4,load:5,slip:6,temp:7,hp:8,turret:9,gear:10,seen:11,store:12,hot:13},Ii=14,vr=.25,Na=45,tn=.1,e_=58,n_=4,Sd=210,ji={move:14,assault:19,sneak:8.5,raid:15,retreat:16,hold:0},na=new Map;function wd(i){let t=na.get(i);return t===void 0&&(t=Wt(xr(i.design,Wa(.4)),.12,.75),na.size>300&&na.clear(),na.set(i,t)),t}const Di=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e};function uc(i,t,e){const n=(e===0?2.4:-.74)+t*1.9,s=i.kind==="hq"?46:30;return[i.x+Math.cos(n)*s,i.z+Math.sin(n)*s]}function bd(i){const t=.42*Math.pow(i.tempK/480,4)*(i.radiatorM2/7.5),e=.4*Zn(4,18,i.speed);let n=.62+t+e;return i.order==="sneak"&&(n*=.62),i.still&&(n*=.72),n}const Ed=290,Ua=i=>Ed*(1-.62*i),i_=i=>1+.45*(1-Zn(3,16,i)),Fa=(i,t)=>fn(.1,1,Zn(.45,1.35,i/Math.max(1,t)))*i_(t);function s_(i,t,e=!0){const n=pr(i.seed),s=new Si(`${i.seed}:battle:${i.turn}`),r=i.dust[i.turn-1]??0,a=r>.55?1:r*.5,o=i.units.filter(D=>D.hp>0),l=[],c=[],h=e?o.map(D=>({...D})):[],d=new Map,u={};for(const D of Zt)u[D.id]={side:null,time:0};let p=null;const f=D=>Object.values(i.sides[D].intel).filter(N=>N.turn>=i.turn-1),x=o.map(D=>{const N=ye(D.design),P=D.fixed?{do:"hold",to:null}:t[D.side].units[D.id]??{do:"hold",to:null},A=wd(N),z={u:D,spec:N,w:mn[D.design.weapon],order:P,climb:A,drive:{speed:0,rpm:N.idle,gear:0,load:0,slip:0,tempK:D.tempK,store:D.store,hot:!1},path:[],at:0,origin:[D.x,D.z],goal:null,turret:D.heading,cool:s.range(.2,1.4),phase:"stay",work:0,retreating:!1,seen:0,everSeen:!1,target:null,arrived:!1,dugIn:0,bogged:0,underFire:0,driedOut:!1};if(P.do!=="hold"&&P.to){const O=Te(P.to),V=`${D.side}:${O.id}`,H=d.get(V)??0;d.set(V,H+1);const[q,tt]=uc(O,H,D.side);z.goal=O,z.phase="go",z.path=ma(n,D.x,D.z,q,tt,{climb:A,hide:P.do==="sneak"?3:P.do==="raid"?1.2:0,avoid:f(D.side)})}return z}),m=D=>D.u.hp>0,g=[],v=D=>{const N=Ua(r);for(const P of x){if(!m(P))continue;P.seen=Math.max(0,P.seen-.5);const A=P.u.fixed?1.3:bd({speed:P.drive.speed,tempK:P.drive.tempK,radiatorM2:P.u.design.radiator*P.u.radiator,order:P.order.do,still:P.drive.speed<.5}),z=n.at(P.u.x,P.u.z);let O=!1;for(const V of Zt){if(O||i.sites[V.id].owner!==Tn(P.u.side))continue;const H=V.sight*(1-.62*r)*A;Math.hypot(V.x-P.u.x,V.z-P.u.z)<H&&n.sees(V.x,V.z,16,P.u.x,P.u.z,3)&&(O=!0)}for(const V of x){if(O)break;if(V.u.side===P.u.side||!m(V))continue;const H=Math.hypot(V.u.x-P.u.x,V.u.z-P.u.z),q=Wt((n.at(V.u.x,V.u.z)-z)/90,0,.5);H<N*A*(1+q)&&(H<40||n.sees(V.u.x,V.u.z,5,P.u.x,P.u.z,3))&&(O=!0)}O&&(P.everSeen||(P.everSeen=!0,l.push({t:D,k:"spotted",side:Tn(P.u.side),unit:P.u.id})),P.seen=2.4)}},y=(D,N,P)=>{const A=Math.abs(Di(D.u.heading,Math.atan2(P-D.u.z,N-D.u.x)));return A<.87?"front":A<2.2?"side":"rear"},M=(D,N)=>N==="front"?D.u.design.armorFront:N==="side"?D.u.design.armorSide:D.u.design.armorSide*.75,R=(D,N,P,A,z)=>{const O=Fa(N.w.pen,M(P,z)),V=Math.min(P.u.hp,A*O*s.range(.85,1.15));P.u.hp-=V,P.underFire=4;let H=null;if(O>.45&&!P.u.fixed&&P.u.hp>0){const q=s.next()*(30/Math.max(12,V));q<.1?(H="radiator",P.u.radiator=Math.max(.2,P.u.radiator*.55)):q<.17?(H="wheels",P.u.mobility=Math.max(.35,P.u.mobility*.65)):q<.23&&(H="gun",P.u.gun=Math.max(.4,P.u.gun*.65))}if(l.push({t:D,k:"hit",from:N.u.id,to:P.u.id,weapon:N.w.id,damage:V,face:z,pierced:O>.45,broke:H,x:P.u.x,z:P.u.z}),P.u.hp<=0)P.u.hp=0,N.u.kills++,l.push({t:D,k:"kill",from:N.u.id,to:P.u.id,x:P.u.x,z:P.u.z});else if(!P.retreating&&!P.u.fixed&&P.order.do!=="assault"&&P.order.do!=="hold"&&P.u.hp<P.u.maxHp*.28){P.retreating=!0,P.phase="home";const q=Zt.filter(tt=>i.sites[tt.id].owner===P.u.side).sort((tt,pt)=>Math.hypot(tt.x-P.u.x,tt.z-P.u.z)-Math.hypot(pt.x-P.u.x,pt.z-P.u.z)).find(tt=>Math.hypot(tt.x-N.u.x,tt.z-N.u.z)>260)??Te(P.u.side===0?"Halcyon":"Obsidian");P.path=ma(n,P.u.x,P.u.z,q.x,q.z,{climb:P.climb,hide:1.5,avoid:[N.u]}),P.at=0,l.push({t:D,k:"retreat",unit:P.u.id})}},S=(D,N,P)=>{const A=N.drive.speed*Math.abs(Math.sin(Di(N.u.heading,Math.atan2(N.u.z-D.u.z,N.u.x-D.u.x))));let z=D.w.accuracy*(1-.5*(P/D.w.range)**2);z*=1/(1+A/(D.w.id==="mortar"?7:D.w.id==="missile"?60:24)),z*=1/(1+D.drive.speed/(D.w.id==="missile"?40:20)),N.dugIn>3&&(z*=D.w.indirect?.9:.68),D.dugIn>3&&(z*=1.12),D.w.id==="missile"?z*=Wt(N.drive.tempK/380,.72,1.15)*(1-.55*r):z*=1-.22*r;const O=n.at(D.u.x,D.u.z)-n.at(N.u.x,N.u.z);z*=1+Wt(O/220,-.12,.18);const V=t[D.u.side].read;if(V){const H=Te(V);Math.hypot(H.x-N.u.x,H.z-N.u.z)<Sd&&(z*=1.3)}return Wt(z,.04,.95)},_=(D,N)=>n.sees(D.u.x,D.u.z,4.5,N.u.x,N.u.z,3),w=D=>{let N=null,P=0;for(const A of x){if(A.u.side===D.u.side||!m(A)||A.seen<=0)continue;const z=Math.hypot(A.u.x-D.u.x,A.u.z-D.u.z);if(z>D.w.range||D.w.indirect&&z<90||!D.w.indirect&&!_(D,A))continue;const O=D.w.indirect?"side":y(A,D.u.x,D.u.z),V=S(D,A,z)*D.w.damage*Fa(D.w.pen,M(A,O));let H=V*(1+.8*(1-A.u.hp/A.u.maxHp))+(A===D.target?V*.25:0);A.u.fixed&&(H*=.75),A.u.hp<V*1.5&&(H*=1.4),H>P&&(P=H,N=A)}D.target=N},L=Math.round(Na/tn);let C=0;for(let D=0;D<=L;D++){const N=D*tn;D%5===0&&v(N);for(let P=0;P<x.length;P++){const A=x[P];if(!m(A))continue;if(A.underFire=Math.max(0,A.underFire-tn),(D+P)%3===0&&w(A),!A.u.fixed){let V=0;const H=A.path[A.at];if((A.phase==="go"||A.phase==="home")&&H){const rt=H[0]-A.u.x,ot=H[1]-A.u.z,Tt=Math.hypot(rt,ot),gt=A.at===A.path.length-1,Ft=Math.atan2(ot,rt),ve=Di(A.u.heading,Ft),Ct=A.drive.speed,Qt=Math.min(1.5,.55*Fi/Math.max(2.4,Ct));A.u.heading+=Wt(ve,-Qt*tn,Qt*tn),V=(A.retreating?ji.retreat:ji[A.order.do])*Math.max(.16,Math.cos(Math.min(1.45,Math.abs(ve))))*A.u.mobility*Math.sqrt(A.u.design.tireR/.55),A.target&&A.order.do==="move"&&!A.retreating&&(V*=.42),gt&&(V=Math.min(V,Math.max(1.5,Tt*.42))),Tt<(gt?6:20)&&(gt?A.phase==="go"?(A.phase=A.order.do==="raid"?"work":"stay",!A.arrived&&A.goal&&(A.arrived=!0,l.push({t:N,k:"arrive",unit:A.u.id,site:A.goal.id}))):A.phase="stay":A.at++)}else(A.phase==="go"||A.phase==="home")&&(A.phase="stay");const q=Math.cos(A.u.heading),tt=Math.sin(A.u.heading),pt=n.gradeAt(A.u.x,A.u.z,q,tt),It=n.soilAt(A.u.x,A.u.z);cc(A.spec,A.drive,{target:V,grade:pt,soil:It,dust:r,cold:a,radiator:A.u.radiator},tn);const K=A.drive.speed*tn;if(A.u.x=Wt(A.u.x+q*K,-ne+12,ne-12),A.u.z=Wt(A.u.z+tt*K,-ne+12,ne-12),A.dugIn=A.drive.speed<.3&&A.phase==="stay"?A.dugIn+tn*(A.order.do==="hold"?1:.45):0,V>3&&A.drive.slip>.3&&A.drive.speed<4?(A.bogged+=tn,A.bogged>2.5&&(l.push({t:N,k:"bogged",unit:A.u.id,slip:A.drive.slip}),A.bogged=-12)):A.bogged>0&&(A.bogged=0),A.drive.hot&&A.spec.tLimit>0&&!A.wasHot&&l.push({t:N,k:"overheat",unit:A.u.id}),A.wasHot=A.drive.hot,A.drive.store<=0&&!A.driedOut&&(A.driedOut=!0,l.push({t:N,k:"dry",unit:A.u.id})),A.phase==="work"&&A.goal&&(A.work+=tn,A.work>3)){const rt=i.sites[A.goal.id];rt.owner!==A.u.side&&rt.owner!==null&&A.goal.kind!=="hq"&&(rt.wrecked=2,l.push({t:N,k:"wreck",side:A.u.side,site:A.goal.id,from:A.u.id})),A.phase="home",A.path=ma(n,A.u.x,A.u.z,A.origin[0],A.origin[1],{climb:A.climb,hide:1.2,avoid:[]}),A.at=0}}A.cool-=tn*A.u.gun;const z=A.target?Math.atan2(A.target.u.z-A.u.z,A.target.u.x-A.u.x):A.u.heading;A.turret+=Wt(Di(A.turret,z),-1.9*tn,1.9*tn);const O=A.order.do==="sneak"&&A.underFire<=0&&A.phase==="go";if(A.target&&m(A.target)&&A.cool<=0&&A.u.ammo>0&&!O&&Math.abs(Di(A.turret,z))<.09){const V=A.target,H=Math.hypot(V.u.x-A.u.x,V.u.z-A.u.z);if(H<=A.w.range&&(A.w.indirect||_(A,V))){const q=s.chance(S(A,V,H)),tt=A.w.id==="mortar"?2.6+H/260:H/A.w.velocity,pt=A.w.id==="rail"&&A.u.design.drive==="electric"?.78:1;A.cool=A.w.reload*pt*s.range(.9,1.12),A.u.ammo--,A.seen=2.4,A.drive.tempK+=A.w.id==="cannon"?.7:A.w.id==="rail"?7:1;const It=q?0:s.range(5,13)*(s.chance(.5)?1:-1),K=z+Math.PI/2,rt=V.drive.speed*tt,ot=V.u.x+Math.cos(V.u.heading)*rt+Math.cos(K)*It,Tt=V.u.z+Math.sin(V.u.heading)*rt+Math.sin(K)*It;l.push({t:N,k:"fire",from:A.u.id,to:V.u.id,weapon:A.w.id,hit:q,tof:tt,x:A.u.x,z:A.u.z,tx:ot,tz:Tt}),g.push({at:N+tt,from:A,to:V,hit:q,x:ot,z:Tt})}}}for(let P=g.length-1;P>=0;P--){const A=g[P];if(!(A.at>N)&&(g.splice(P,1),A.hit&&m(A.to)?R(N,A.from,A.to,A.from.w.damage,A.from.w.indirect?"top":y(A.to,A.from.u.x,A.from.u.z)):(l.push({t:N,k:"miss",from:A.from.u.id,to:A.to.u.id,weapon:A.from.w.id,x:A.x,z:A.z}),A.to.underFire=Math.max(A.to.underFire,2)),A.from.w.splash>0))for(const z of x){if(z===A.to||!m(z)||z.u.side===A.from.u.side)continue;const O=Math.hypot(z.u.x-A.x,z.u.z-A.z);O<A.from.w.splash&&R(N,A.from,z,A.from.w.damage*.5*(1-O/A.from.w.splash),"top")}}if(D%2===0)for(let P=0;P<x.length;P++)for(let A=P+1;A<x.length;A++){const z=x[P],O=x[A];if(!m(z)||!m(O))continue;const V=O.u.x-z.u.x,H=O.u.z-z.u.z,q=Math.hypot(V,H);if(q>13||q<.001)continue;const tt=(13-q)*.12;!z.u.fixed&&z.drive.speed>.3&&(z.u.x-=V/q*tt,z.u.z-=H/q*tt),!O.u.fixed&&O.drive.speed>.3&&(O.u.x+=V/q*tt,O.u.z+=H/q*tt)}if(D%5===0)for(const P of Zt){const A=[0,0];let z=!1;for(const q of x)m(q)&&(Math.hypot(q.u.x-P.x,q.u.z-P.z)>e_||(q.u.fixed&&(z=!0),(q.order.do!=="raid"||q.u.fixed)&&A[q.u.side]++));const O=i.sites[P.id],V=u[P.id],H=A[0]&&!A[1]?0:A[1]&&!A[0]?1:null;if(H===null||H===O.owner||P.kind==="hq"&&z){V.side=null,V.time=0;continue}V.side!==H&&(V.side=H,V.time=0),V.time+=tn*5,V.time>=(P.kind==="hq"?6:n_)&&(l.push({t:N,k:"capture",side:H,site:P.id,was:O.owner}),P.kind==="hq"&&(p=O.owner,p!==null&&l.push({t:N,k:"hqfall",side:p})),O.owner=H,V.side=null)}if(e&&N+1e-6>=C){C+=vr;for(const P of x)c.push(P.u.x,P.u.z,P.u.heading,P.drive.speed,P.drive.rpm,P.drive.load,P.drive.slip,P.drive.tempK,P.u.hp,P.turret,P.drive.gear,P.seen>0?1:0,P.drive.store,P.drive.hot?1:0)}}for(const D of x){D.u.store=D.drive.store,D.u.tempK=D.drive.tempK;const N=i.sides[Tn(D.u.side)].intel;m(D)?!D.u.fixed&&D.seen>0&&(N[D.u.id]=Td(D.u,i.turn)):delete N[D.u.id]}const F=x.length?c.length/(x.length*Ii):0;return{fallen:p,battle:{duration:Na,unitIds:o.map(D=>D.id),units:h,frames:new Float32Array(c),frameCount:F,events:l}}}const Td=(i,t)=>({id:i.id,name:i.design.name,weapon:i.design.weapon,drive:i.design.drive,x:i.x,z:i.z,health:i.hp/i.maxHp,turn:t});function r_(i,t,e){const n=new Si(i+":rocks"),s=[],r=(o,l,c)=>Zt.every(h=>Math.hypot(h.x-o,h.z-l)>(h.kind==="hq"?92:58)+c);let a=0;for(;s.length<e&&a++<e*8;){const o=n.range(-795,795),l=n.range(-795,795);if(n.next()<t.softAt(o,l)*.9)continue;const c=.9+7.5*Math.pow(n.next(),5.5);if(r(o,l,c)&&(s.push({x:o,z:l,r:c,tall:n.range(.55,1.05),turn:n.range(0,6.28),kind:n.int(3)}),c>4))for(let h=0;h<5&&s.length<e;h++){const d=n.range(0,6.28),u=c*n.range(1.1,3.2);s.push({x:o+Math.cos(d)*u,z:l+Math.sin(d)*u,r:c*n.range(.1,.3),tall:n.range(.6,1),turn:d,kind:n.int(3)})}}return s}function a_(i){const t=new Float32Array(i*i),e=(a,o,l,c)=>{const h=a/i,d=o/i,u=(p,f)=>Al(p*l,f*l,c,4);return(u(h,d)*(1-h)+u(h-1,d)*h)*(1-d)+(u(h,d-1)*(1-h)+u(h-1,d-1)*h)*d};for(let a=0;a<i;a++)for(let o=0;o<i;o++)t[a*i+o]=e(o,a,16,5)*1.1+Math.max(0,e(o,a,42,9))*.9;const n=new Uint8Array(i*i*4),s=(a,o)=>t[(o+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let o=0;o<i;o++){const l=(a*i+o)*4;n[l]=127.5+Math.max(-1,Math.min(1,(s(o-1,a)-s(o+1,a))*2.6))*127,n[l+1]=127.5+Math.max(-1,Math.min(1,(s(o,a-1)-s(o,a+1))*2.6))*127,n[l+2]=127.5+Math.max(-1,Math.min(1,t[a*i+o]*1.3))*127,n[l+3]=127.5+Math.max(-1,Math.min(1,e(o,a,4,21)*2))*127}const r=new Qi(n,i,i,bn);return r.wrapS=r.wrapT=Ma,r.magFilter=Ce,r.minFilter=Bi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}const o_=`
uniform sampler2D uDetail;
uniform sampler2D uTracks;
uniform sampler2D uSight;
uniform float uSightOn;
uniform sampler2D uLand;
uniform float uLandOn;
uniform float uTrackTexel;
varying float vSoft;
varying vec3 vUp;
vec4 dA; vec4 dB; float gSteep; float gTrack; vec2 gTrackN; float gFade;
float band(float y, float fine) {
  return sin(y * 0.21) * 0.5 + sin(y * 0.55 + 1.7) * 0.34 + (sin(y * 1.31 + 0.4) * 0.26 + sin(y * 3.1 + 0.4) * 0.16) * fine;
}
`,l_=`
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
`,c_=`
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
`,h_=`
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
  if (uLandOn > 0.001) {
    // The planning map: quieter ground, with each side's land washed and edged in its color.
    vec2 land = texture2D(uLand, vWorld.xz / 1600.0 + 0.5).rg;
    float grey = dot(gl_FragColor.rgb, vec3(0.3, 0.55, 0.15));
    vec3 calm = mix(gl_FragColor.rgb, vec3(grey) * vec3(1.12, 0.94, 0.80), 0.5) * 0.72;
    vec2 inside = smoothstep(0.44, 0.56, land);
    vec2 rimD = abs(land - 0.5) / max(fwidth(land), vec2(1e-4));
    vec2 rim = 1.0 - smoothstep(0.8, 2.0, rimD);
    vec2 glow = inside * (1.0 - smoothstep(0.5, 0.95, land));
    calm = mix(calm, calm * 0.75 + vec3(0.09, 0.16, 0.20), inside.r * 0.55 + glow.r * 0.25);
    calm = mix(calm, calm * 0.75 + vec3(0.24, 0.085, 0.045), inside.g * 0.55 + glow.g * 0.25);
    calm = mix(calm, vec3(0.42, 0.66, 0.80), rim.r * 0.75);
    calm = mix(calm, vec3(0.90, 0.32, 0.17), rim.g * 0.75);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, calm, uLandOn);
  }
  if (uSightOn > 0.001) {
    vec2 suv = vWorld.xz / 1600.0 + 0.5;
    float see = texture2D(uSight, suv).r;
    float edge = smoothstep(0.15, 0.5, see) * (1.0 - smoothstep(0.5, 0.85, see));
    vec3 lit = gl_FragColor.rgb * 1.16 + vec3(0.035, 0.05, 0.058);
    vec3 dim = gl_FragColor.rgb * vec3(0.44, 0.42, 0.45);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(dim, lit, smoothstep(0.25, 0.7, see)) + vec3(0.30, 0.42, 0.48) * edge * 0.35, uSightOn);
  }
`,To=2048;class u_{constructor(t,e){this.shadeSize=t,this.rockCount=e,this.tracks=new dn(To,To,{format:ei,type:rn,depthBuffer:!1,minFilter:Ce}),this.sight=new Qi(new Uint8Array(16384),128,128,Oa),this.sight.magFilter=this.sight.minFilter=Ce,this.land=new Qi(new Uint8Array(16384*2),128,128,ei),this.land.magFilter=this.land.minFilter=Ce,this.uniforms={uDetail:{value:a_(256)},uTracks:{value:this.tracks.texture},uTrackTexel:{value:1/To},uSight:{value:this.sight},uSightOn:{value:0},uLand:{value:this.land},uLandOn:{value:0}},this.mat=fr(new Ra,{key:"ground",uniforms:this.uniforms,vertexHead:"attribute float soft; varying float vSoft; varying vec3 vUp;",vertexBody:"vSoft = soft; vUp = normal;",head:o_,color:l_,normal:c_,final:h_}),this.rockMat=fr(new Ra({vertexColors:!0,flatShading:!0}),{key:"rock",uniforms:{uDetail:this.uniforms.uDetail},head:"uniform sampler2D uDetail;",color:`{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * 0.7) / 7.0); diffuseColor.rgb *= 0.6 + 0.8 * g.b;
        float top = smoothstep(0.2, 0.9, normalize(cross(dFdx(vWorld), dFdy(vWorld))).y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.235, 0.115), top * 0.6); }`,normal:"{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * vec2(0.7, -0.6)) / 9.0); vec2 t = (g.rg - 0.5) * 1.1; normal = normalize(normal + (viewMatrix * vec4(t.x, 0.0, t.y, 0.0)).xyz); }"}),this.worker.onmessage=r=>{if(r.data.id!==this.bakeId)return;const{data:a,size:o}=r.data,l=new Qi(a,o,o,ei);l.magFilter=l.minFilter=Ce,l.needsUpdate=!0,be.uShade.value?.dispose(),be.uShade.value=l,be.uHasShade.value=1,this.waiting.splice(0).forEach(c=>c(!0))};const n=new si(1,1).rotateX(-Math.PI/2),s=new qe({side:Je,transparent:!0,depthTest:!1,depthWrite:!1,blending:gu,blendEquation:xu,blendSrc:Fo,blendDst:Fo,vertexShader:"varying vec2 vUv; varying vec3 vC; void main(){ vUv = uv; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; varying vec3 vC; void main(){ vec2 p = abs(vUv-0.5)*2.0;
        float sq = smoothstep(1.0,0.7,p.y) * smoothstep(1.0, 0.8, p.x); float ro = smoothstep(1.0,0.15,length(p));
        gl_FragColor = vec4(vC.r*sq, vC.g*ro, 0.0, 1.0); }`});this.stamps=new zi(n,s,512),this.stamps.setColorAt(0,new Dt),this.stamps.frustumCulled=!1,this.stampScene.add(this.stamps),this.stampCam.position.set(0,5,0),this.stampCam.up.set(0,0,1),this.stampCam.lookAt(0,0,0),this.stampCam.left=ne,this.stampCam.right=-ne,this.stampCam.updateProjectionMatrix()}shadeSize;group=new an;terrain;seed="";inner;outer;rocks=[];mat;rockMat;worker=new Worker(new URL(""+new URL("bake.worker-C9f4jreA.js",import.meta.url).href,import.meta.url),{type:"module"});bakeId=0;waiting=[];tracks;stampScene=new wl;stampCam=new za(-ne,ne,ne,-ne,-10,10);stamps;stampCount=0;wiped=!1;sight;land;uniforms;rockCount;load(t){if(t!==this.seed){this.seed=t,this.terrain=pr(t),this.wiped=!1;for(const e of[this.inner,this.outer,...this.rocks])e&&(this.group.remove(e),e.geometry.dispose());this.rocks=[],this.buildInner(),this.buildOuter(),this.buildRocks()}}buildInner(){const t=this.terrain,e=new si(hi,hi,Ue-1,Ue-1).rotateX(-Math.PI/2),n=e.attributes.position,s=e.attributes.normal,r=new Float32Array(n.count),a=new k;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getZ(o);n.setY(o,t.at(l,c)),a.set(t.raw(l-Sn,c)-t.raw(l+Sn,c),2*Sn,t.raw(l,c-Sn)-t.raw(l,c+Sn)).normalize(),s.setXYZ(o,a.x,a.y,a.z),r[o]=t.softAt(l,c)}e.setAttribute("soft",new Bn(r,1)),e.deleteAttribute("uv"),e.computeBoundingSphere(),this.inner=new ie(e,this.mat),this.inner.receiveShadow=!0,this.group.add(this.inner)}buildOuter(){const t=this.terrain,e=224,n=22,s=[],r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const d=h/e*Math.PI*2,u=Math.cos(d),p=Math.sin(d),f=(ne-5)/Math.max(Math.abs(u),Math.abs(p)),x=c/n,m=f+(5200-f)*Math.pow(x,2.3),g=u*m,v=p*m,y=14+x*60;s.push(g,t.raw(g,v)-(c===0?1.2:0),v);const M=new k(t.raw(g-y,v)-t.raw(g+y,v),2*y,t.raw(g,v-y)-t.raw(g,v+y)).normalize();if(r.push(M.x,M.y,M.z),a.push(.2),c<n&&h<e){const R=c*(e+1)+h;o.push(R,R+1,R+e+1,R+1,R+e+2,R+e+1)}}const l=new Me;l.setAttribute("position",new $t(s,3)),l.setAttribute("normal",new $t(r,3)),l.setAttribute("soft",new $t(a,1)),l.setIndex(o),this.outer=new ie(l,this.mat),this.outer.frustumCulled=!1,this.group.add(this.outer)}buildRocks(){const t=r_(this.seed,this.terrain,this.rockCount),e=new Gt,n=new En,s=new k(0,1,0),r=new Dt;for(let a=0;a<3;a++)for(const o of[!1,!0]){const l=t.filter(d=>d.kind===a&&d.r>4===o);if(!l.length)continue;const c=d_(a+(o?2:0),o?2:0),h=new zi(c,this.rockMat,l.length);l.forEach((d,u)=>{n.setFromAxisAngle(s,d.turn),e.compose(new k(d.x,this.terrain.at(d.x,d.z)-d.r*.12,d.z),n,new k(d.r,d.r*d.tall,d.r*.86)),h.setMatrixAt(u,e);const p=.75+.5*(Pa(d.x*.4,d.z*.4,3)*.5+.5);h.setColorAt(u,r.setRGB(.3*p,.165*p,.108*p))}),h.receiveShadow=!0,h.computeBoundingSphere(),this.rocks.push(h),this.group.add(h)}}bake(){const t=be.uSunDir.value,e={id:++this.bakeId,seed:this.seed,sun:[t.x,t.y,t.z],size:this.shadeSize,rocks:this.rockCount};return this.worker.postMessage(e),new Promise(n=>this.waiting.push(n))}stamp(t,e,n,s,r,a,o=0){if(this.stampCount>=512)return;const l=new Gt().makeRotationY(-n);l.scale(new k(s,1,r)),l.setPosition(t,0,e),this.stamps.setMatrixAt(this.stampCount,l),this.stamps.setColorAt(this.stampCount,new Dt(a,o,0)),this.stampCount++}flushStamps(t){if(this.wiped&&!this.stampCount)return;const e=t.getRenderTarget(),n=t.autoClear;t.setRenderTarget(this.tracks),t.autoClear=!1,this.wiped||(t.setClearColor(0,1),t.clear(!0,!1,!1),this.wiped=!0),this.stampCount&&(this.stamps.count=this.stampCount,this.stamps.instanceMatrix.needsUpdate=!0,this.stamps.instanceColor.needsUpdate=!0,t.render(this.stampScene,this.stampCam)),this.stampCount=0,t.setRenderTarget(e),t.autoClear=n}showLand(t){if(this.uniforms.uLandOn.value=t?1:0,!t)return;const e=this.land.image.data,n=128;for(let s=0;s<n;s++)for(let r=0;r<n;r++){const a=(r+.5)/n*hi-ne,o=(s+.5)/n*hi-ne,l=[0,0,0];for(const c of Zt){const h=t[c.id],d=Math.max(0,1-Math.hypot(a-c.x,o-c.z)/260),u=h===null?2:h;l[u]=Math.max(l[u],d)+.35*Math.min(l[u],d)}for(const c of[0,1]){const h=.5+(l[c]-Math.max(.42,l[1-c],l[2]*.9))*2.2;e[(s*n+r)*2+c]=Math.max(0,Math.min(255,h*255))}}this.land.needsUpdate=!0}showSight(t){if(!t){this.uniforms.uSightOn.value=0;return}const e=this.sight.image.data,n=128,s=this.terrain;for(let r=0;r<n;r++)for(let a=0;a<n;a++){const o=(a+.5)/n*hi-ne,l=(r+.5)/n*hi-ne,c=Math.hypot(o-t.x,l-t.z);e[r*n+a]=c<t.range&&s.sees(t.x,t.z,t.eye,o,l,3)?255:0}this.sight.needsUpdate=!0,this.uniforms.uSightOn.value=1}dispose(){this.worker.terminate()}}function d_(i,t){const e=new ic(1,t),n=e.attributes.position,s=new k,r=new Si(`rock${i}`),a=Array.from({length:t?11:4},()=>{const o=r.range(0,6.283),l=r.range(-.35,.95),c=Math.sqrt(1-l*l);return{n:new k(Math.cos(o)*c,l,Math.sin(o)*c),d:r.range(.58,.86)}});for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o),s.multiplyScalar(1+.24*Pa(s.x*1.7+i*9,s.y*1.7+s.z*2.1,40+i));for(const l of a){const c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.93)}t&&s.multiplyScalar(1+.05*Pa(s.x*6+i,s.y*6+s.z*5,70+i)),n.setXYZ(o,s.x,s.y,s.z)}return e.setAttribute("color",new Bn(new Float32Array(n.count*3).fill(1),3)),e.deleteAttribute("uv"),e.computeVertexNormals(),e}const f_=`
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
}`,p_=`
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
}`;function Ad(){const t=new Uint8Array(16384),e=(s,r)=>{let a=0;for(let o=1;o<=4;o++){const l=2**o*1.4;a+=Math.sin(s*l*3.1+Math.cos(r*l*2.7+o)*1.7)*Math.cos(r*l*2.9+Math.sin(s*l*2.3+o*2)*1.5)/2**(o-1)}return a};for(let s=0;s<64;s++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,o=(s+.5)/64*2-1,l=e(a,o),c=Math.hypot(a,o)+l*.13,h=Math.max(0,Math.min(1,(1-c)*1.5)),d=(s*64+r)*4;t[d]=t[d+1]=t[d+2]=Math.max(0,Math.min(255,128+l*60)),t[d+3]=h*h*(3-2*h)*255}const n=new Qi(t,64,64,bn);return n.magFilter=Ce,n.minFilter=Bi,n.generateMipmaps=!0,n.needsUpdate=!0,n}class m_{constructor(t){this.max=t;const e=new si(1,1);this.geo=new yp,this.geo.index=e.index,this.geo.setAttribute("position",e.attributes.position),this.geo.setAttribute("uv",e.attributes.uv);const n=r=>{const a=new bl(new Float32Array(t*r),r);return a.setUsage(Lf),a};this.geo.setAttribute("aPos",this.pos=n(4)),this.geo.setAttribute("aLook",this.look=n(4)),this.geo.setAttribute("aKind",this.kind=n(2));const s=new qe({transparent:!0,depthWrite:!1,uniforms:{...be,uPuff:{value:Ad()}},vertexShader:`uniform vec3 uSunDir;
`+f_,fragmentShader:Va+p_});this.mesh=new ie(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.group.add(this.mesh),this.boltMesh=new zi(new os(1,1,1),new Ba({transparent:!0,blending:_a,depthWrite:!1}),48),this.boltMesh.setColorAt(0,new Dt),this.boltMesh.frustumCulled=!1,this.boltMesh.renderOrder=6,this.group.add(this.boltMesh)}max;group=new an;live=[];mesh;geo;pos;look;kind;order=[];bolts=[];boltMesh;add(t){this.live.length>=this.max&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:1,shine:0,drag:.6,gravity:0,...t,age:0,spin:Math.random()*6.28,turn:(Math.random()-.5)*.5})}bolt(t,e,n,s,r){this.bolts.length>=48&&this.bolts.shift(),this.bolts.push({a:t.clone(),b:e.clone(),w:n,age:0,life:s,col:r})}clear(){this.live.length=0,this.bolts.length=0}get count(){return this.live.length}update(t,e){const n=1.6+7*be.uDust.value;let s=0;for(const f of this.live){if(f.age+=t,f.age>=f.life)continue;const x=Math.exp(-f.drag*t);f.vx=f.vx*x+n*.82*(1-x),f.vz=f.vz*x+n*.57*(1-x),f.vy=f.vy*x-f.gravity*t,f.x+=f.vx*t,f.y+=f.vy*t,f.z+=f.vz*t,f.size+=f.grow*t,f.spin+=f.turn*t,this.live[s++]=f}this.live.length=s;const r=e.position;this.order.length=0;for(const f of this.live)this.order.push({l:f,d:(f.x-r.x)**2+(f.y-r.y)**2+(f.z-r.z)**2});this.order.sort((f,x)=>x.d-f.d);const a=this.pos.array,o=this.look.array,l=this.kind.array;this.order.forEach(({l:f},x)=>{const m=f.age/f.life,g=Math.min(1,m*9)*(1-m)**1.3;a.set([f.x,f.y,f.z,f.size],x*4),o.set([f.color[0],f.color[1],f.color[2],f.alpha*g],x*4),l.set([f.spin,f.shine*(1-m)],x*2)}),this.geo.instanceCount=this.live.length;for(const f of[this.pos,this.look,this.kind])f.clearUpdateRanges(),f.addUpdateRange(0,this.live.length*f.itemSize),f.needsUpdate=!0;const c=new Gt,h=new En,d=new k,u=new k(1,0,0),p=new Dt;this.bolts=this.bolts.filter(f=>(f.age+=t)<f.life),this.bolts.forEach((f,x)=>{d.copy(f.b).sub(f.a);const m=d.length();h.setFromUnitVectors(u,d.normalize());const g=1-f.age/f.life;c.compose(f.a.clone().add(f.b).multiplyScalar(.5),h,new k(m,f.w*(.4+g),f.w*(.4+g))),this.boltMesh.setMatrixAt(x,c),this.boltMesh.setColorAt(x,p.copy(f.col).multiplyScalar(g*g))}),this.boltMesh.count=this.bolts.length,this.boltMesh.visible=this.bolts.length>0,this.boltMesh.instanceMatrix.needsUpdate=!0,this.boltMesh.instanceColor&&(this.boltMesh.instanceColor.needsUpdate=!0)}wheelDust(t,e,n,s,r,a,o){const l=2+a*2.6;this.add({x:t+(Math.random()-.5)*3,y:e+.6,z:n+(Math.random()-.5)*3,vx:s*.45+(Math.random()-.5)*2,vy:1.2+Math.random()*2.2*a+Math.hypot(s,r)*.13*Math.random(),vz:r*.45+(Math.random()-.5)*2,size:l,grow:3.4+a*3.4,life:2.6+Math.random()*2.6,color:[.52,.285,.15],alpha:(.12+.24*a)*(.6+.6*o),drag:1,gravity:.12})}flash(t,e,n,s){this.add({x:t.x,y:t.y,z:t.z,vx:e*6,vz:n*6,size:3.2*s,grow:22*s,life:.13,color:[1,.72,.38],alpha:1,shine:14*s,drag:0});for(let r=0;r<3*s;r++)this.add({x:t.x,y:t.y,z:t.z,vx:e*(6+Math.random()*14),vy:Math.random()*2,vz:n*(6+Math.random()*14),size:1.6*s,grow:5,life:1.1+Math.random(),color:[.4,.33,.28],alpha:.3,drag:2})}impact(t,e,n,s,r){if(r){this.add({x:t,y:e+2.5,z:n,size:3*s,grow:16,life:.16,color:[1,.8,.5],alpha:1,shine:12*s,drag:0});for(let a=0;a<7*s;a++)this.add({x:t,y:e+2.5,z:n,vx:(Math.random()-.5)*26,vy:3+Math.random()*14,vz:(Math.random()-.5)*26,size:.55,grow:-.3,life:.6+Math.random()*.7,color:[1,.55,.2],alpha:1,shine:9,drag:.2,gravity:11})}for(let a=0;a<6*s;a++)this.add({x:t+(Math.random()-.5)*2,y:e+.5,z:n+(Math.random()-.5)*2,vx:(Math.random()-.5)*7,vy:4+Math.random()*10*s,vz:(Math.random()-.5)*7,size:2,grow:4.5,life:1.6+Math.random()*1.6,color:[.42,.22,.12],alpha:.42,drag:.8,gravity:3.71})}explosion(t,e,n){this.add({x:t,y:e+3,z:n,size:12,grow:80,life:.22,color:[1,.82,.55],alpha:1,shine:22,drag:0});for(let s=0;s<16;s++){const r=Math.random()*6.28,a=3+Math.random()*11;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:4+Math.random()*11,vz:Math.sin(r)*a,size:4,grow:8,life:.5+Math.random()*.7,color:[1,.42,.12],alpha:.9,shine:7,drag:1.7})}for(let s=0;s<30;s++){const r=Math.random()*6.28,a=8+Math.random()*24;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:8+Math.random()*22,vz:Math.sin(r)*a,size:.7+Math.random(),grow:-.2,life:1.5+Math.random()*1.8,color:[1,.5,.16],alpha:1,shine:7,drag:.1,gravity:9})}for(let s=0;s<26;s++){const r=s/26*6.28;this.add({x:t,y:e+1,z:n,vx:Math.cos(r)*25,vy:1.4,vz:Math.sin(r)*25,size:5,grow:8,life:2.4+Math.random(),color:[.5,.275,.15],alpha:.42,drag:1.5})}for(let s=0;s<14;s++)this.smoke(t,e+2+s*1.4,n,1.5)}smoke(t,e,n,s){this.add({x:t+(Math.random()-.5)*2,y:e,z:n+(Math.random()-.5)*2,vx:.4,vy:4+Math.random()*3*s,vz:.3,size:2.6*s,grow:3.2*s,life:5+Math.random()*4,color:[.055,.047,.044],alpha:.62,drag:.45})}steam(t,e,n,s){this.add({x:t,y:e,z:n,vx:(Math.random()-.5)*3,vy:3+Math.random()*3,vz:(Math.random()-.5)*3,size:1.3*s,grow:4*s,life:1.6+Math.random(),color:[.75,.78,.8],alpha:.32,drag:.7})}}class g_{mesh;seeds=[];mat;constructor(t){this.mat=new qe({transparent:!0,depthWrite:!1,side:Je,uniforms:{...be,uPuff:{value:Ad()},uAmount:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 c = modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
        vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); vec4 mv = viewMatrix * c; mv.xy += position.xy * s; vP = c.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`${Va} uniform sampler2D uPuff; uniform float uAmount; varying vec2 vUv; varying vec3 vP;
        void main(){ float a = texture2D(uPuff, vUv).a; float near = smoothstep(25.0, 130.0, distance(vP, cameraPosition));
          vec3 l = normalize(vP - cameraPosition); float mu = pow(max(dot(l, uSunDir), 0.0), 4.0);
          vec3 c = vec3(0.50, 0.285, 0.155) * (0.7 + 1.5 * mu);
          gl_FragColor = vec4(throughAir(c, cameraPosition, vP), a * near * uAmount); }`}),this.mesh=new zi(new si(1,1),this.mat,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4;for(let e=0;e<t;e++)this.seeds.push([Math.random()*1900,Math.random()*1900-950,90+Math.random()*170,Math.random()])}update(t){const e=be.uDust.value;this.mat.uniforms.uAmount.value=.035+.24*e*e;const n=be.uTime.value,s=new Gt;this.seeds.forEach(([r,a,o,l],c)=>{const h=(r+n*(5+26*e)*(.7+l*.6))%1900-950,d=h*.82-a*.57,u=h*.57+a*.82;s.makeScale(o*1.7,o*(.28+.4*e),1),s.setPosition(d,t(d,u)+o*.12,u),this.mesh.setMatrixAt(c,s)}),this.mesh.instanceMatrix.needsUpdate=!0}}class Gi{pos=[];nor=[];col=[];glow=[];m=new Gt;stack=[];push(t=0,e=0,n=0,s=0,r=0,a=0){return this.stack.push(this.m.clone()),this.m.multiply(new Gt().compose(new k(t,e,n),new En().setFromEuler(new Hn(s,r,a)),new k(1,1,1))),this}pop(){return this.m=this.stack.pop(),this}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=0){const h=t.index?t.toNonIndexed():t,d=this.m.clone().multiply(new Gt().compose(new k(n,s,r),new En().setFromEuler(new Hn(a,o,l)),new k(1,1,1))),u=new Ot().getNormalMatrix(d),p=h.attributes.position,f=h.attributes.normal,x=new k;for(let m=0;m<p.count;m++)x.fromBufferAttribute(p,m).applyMatrix4(d),this.pos.push(x.x,x.y,x.z),x.fromBufferAttribute(f,m).applyMatrix3(u).normalize(),this.nor.push(x.x,x.y,x.z),this.col.push(...e),this.glow.push(c);return this}box(t,e,n,s,r=0,a=0,o=0,l=0,c=0,h=0,d=0,u){return this.add(u===void 0&&Math.min(t,e,n)<.13?new os(t,e,n):x_(t,e,n,u??Math.min(t,e,n)*.14),s,r,a,o,l,c,h,d)}tube(t,e,n,s,r=0,a=0,o=0,l="y",c=14,h=0){const d=new zn(e,t,n,c,1);return this.add(d,s,r,a,o,l==="z"?Math.PI/2:0,0,l==="x"?-Math.PI/2:0,h)}capsule(t,e,n,s=0,r=0,a=0,o="x",l=14){return this.add(new tc(t,e,4,l),n,s,r,a,o==="z"?Math.PI/2:0,0,o==="x"?-Math.PI/2:0)}strut(t,e,n,s,r=6){const a=new k(...t),o=new k(...e),l=a.distanceTo(o),c=new zn(n,n,l,r,1,!0);c.applyQuaternion(new En().setFromUnitVectors(new k(0,1,0),o.clone().sub(a).normalize()));const h=a.add(o).multiplyScalar(.5);return this.add(c,s,h.x,h.y,h.z)}geometry(){const t=new Me;return t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("normal",new $t(this.nor,3)),t.setAttribute("color",new $t(this.col,3)),t.setAttribute("glow",new $t(this.glow,1)),t.computeBoundingSphere(),t}}function x_(i,t,e,n){const s=i/2,r=t/2,a=e/2;n=Math.min(n,s*.98,r*.98,a*.98);const o=[],l=(h,d,u,p)=>{const f=new k().crossVectors(new k(d[0]-h[0],d[1]-h[1],d[2]-h[2]),new k(u[0]-h[0],u[1]-h[1],u[2]-h[2])),x=new k((h[0]+u[0])/2,(h[1]+u[1])/2,(h[2]+u[2])/2);f.dot(x)<0?o.push(...h,...u,...d,...h,...p,...u):o.push(...h,...d,...u,...h,...u,...p)};for(const h of[1,-1]){l([h*s,r-n,a-n],[h*s,-r+n,a-n],[h*s,-r+n,-a+n],[h*s,r-n,-a+n]),l([s-n,h*r,a-n],[-s+n,h*r,a-n],[-s+n,h*r,-a+n],[s-n,h*r,-a+n]),l([s-n,r-n,h*a],[-s+n,r-n,h*a],[-s+n,-r+n,h*a],[s-n,-r+n,h*a]);for(const d of[1,-1]){l([h*s,d*(r-n),a-n],[h*(s-n),d*r,a-n],[h*(s-n),d*r,-a+n],[h*s,d*(r-n),-a+n]),l([h*s,r-n,d*(a-n)],[h*(s-n),r-n,d*a],[h*(s-n),-r+n,d*a],[h*s,-r+n,d*(a-n)]),l([s-n,h*r,d*(a-n)],[s-n,h*(r-n),d*a],[-s+n,h*(r-n),d*a],[-s+n,h*r,d*(a-n)]);for(const u of[1,-1]){const p=[h*s,d*(r-n),u*(a-n)],f=[h*(s-n),d*r,u*(a-n)],x=[h*(s-n),d*(r-n),u*a];l(p,f,x,x)}}}const c=new Me;return c.setAttribute("position",new $t(o,3)),c.computeVertexNormals(),c}const Yn=[.52,.49,.44],Ni=[.09,.09,.1],ue=[.27,.27,.28],Rd=[.028,.04,.085],nr=[.3,.12,.05],Ui=[1,.74,.42],Dl=[.62,.68,.72];function v_(i,t){const e=new Gi,n=new Si("build:"+i.id),s=(a,o)=>t.at(i.x+a,i.z+o),r=(a,o,l=0)=>e.push(i.x+a,s(a,o),i.z+o,0,l,0);if(i.kind==="ice"){r(0,0,n.range(0,6));for(const[a,o]of[[4,4],[-4,4],[4,-4],[-4,-4]])e.strut([a,0,o],[a*.25,19,o*.25],.28,ue),e.strut([a,0,o],[-a*.62,7.4,o*.62],.13,ue),e.strut([a*.62,7.4,o*.62],[-a*.35,14,o*.35],.12,ue);e.box(3,1.4,3,nr,0,19.4,0),e.tube(.35,.35,19,Ni,0,9.5,0,"y",10),e.box(6.5,2.6,5,Yn,8.5,1.3,0),e.box(1.8,.9,.1,Ui,8.5,1.5,2.52,0,0,0,1),e.pop();for(const a of[0,1,2])r(-13+a*1.2,-9+a*7.2),e.capsule(2.1,5,a===1?Dl:Yn,0,2.4,0,"x",16),e.box(5.4,.6,3,Ni,0,.3,0),e.pop();r(9,14),e.add(new ec(6,3.6,11),Dl,0,1.4,0),e.pop()}else if(i.kind==="solar"){for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){if(a===0&&o===0)continue;const l=o*13,c=a*10.5;if(!(Math.hypot(l,c)>33)){r(l,c,.5),e.strut([0,0,0],[0,2.4,0],.2,ue),e.box(9.6,.14,5,Rd,0,3,0,.42),e.box(9.9,.08,.12,ue,0,3.06,0,.42);for(const h of[-1,1])e.box(9.9,.2,.12,[.45,.44,.42],0,3-h*1.02,h*2.28,.42);e.pop()}}r(0,0),e.box(5,3,4,Yn,0,1.5,0),e.box(1.6,.8,.1,Ui,0,1.8,2.02,0,0,0,1),e.pop()}else if(i.kind==="ridge"){r(0,0,.7);for(const a of[0,2.09,4.19])e.strut([Math.cos(a)*3.6,0,Math.sin(a)*3.6],[Math.cos(a)*.5,17,Math.sin(a)*.5],.2,ue);for(const a of[5,10,14])for(const o of[0,2.09,4.19]){const l=1-a/19.8;e.strut([Math.cos(o)*3.6*l,a,Math.sin(o)*3.6*l],[Math.cos(o+2.09)*3.6*l,a,Math.sin(o+2.09)*3.6*l],.09,ue)}e.box(5.6,1.9,.5,Yn,0,18.6,.3);for(let a=-2;a<=2;a++)e.box(.8,1.5,.1,Ni,a*1.05,18.6,.6);e.box(4.4,2.3,3.4,Yn,6,1.15,0),e.box(1.4,.7,.1,Ui,6,1.4,1.72,0,0,0,1),e.pop()}else if(i.kind==="relay"){r(0,0,.5),e.tube(3.4,2.2,13,Yn,0,6.5,0,"y",18),e.box(6,3,4,ue,0,13.6,0),e.push(0,15.5,0,0,0,-.72);const a=[];for(let l=0;l<=9;l++)a.push(new Rt(.01+l*1.62,(l*1.62)**2*.031));e.add(new ur(a,40),[.56,.54,.49],0,2,0);const o=a.map(l=>new Rt(l.x,l.y-.35)).reverse();e.add(new ur(o,40),[.26,.25,.24],0,2,0);for(let l=0;l<4;l++){const c=l*1.571;e.strut([Math.cos(c)*12,6.6,Math.sin(c)*12],[0,15,0],.16,ue)}e.tube(.9,.6,1.8,Ni,0,14.6,0,"y",12),e.pop(),e.box(9,3.2,6,Yn,-13,1.6,5),e.box(3,.9,.1,Ui,-13,1.9,8.03,0,0,0,1),e.pop();for(const[l,c,h]of[[20,-16,24],[-20,-18,16]]){r(l,c),e.tube(.35,.16,h,ue,0,h/2,0,"y",8);for(let d=1;d<4;d++)e.box(3.2-d*.5,.14,.14,ue,0,h*(.5+d*.14),0,0,d);e.pop()}}else __(e,i,s,r);return e.geometry()}const ga=i=>i.x<0?[-44,30]:[44,-30];function __(i,t,e,n){const s=t.x<0?1:-1;for(let o=0;o<3;o++){n(-22*s,(-24+o*15)*s,.12*o),i.capsule(4.6,15,Yn,0,3.1,0,"x",20);for(const l of[-5,0,5])i.tube(4.72,4.72,.5,ue,l,3.1,0,"x",20);for(const l of[-7.4,-2.5,2.5,7.4])i.box(1.5,.8,.2,Ui,l,4.4,4.44*s,-.3*s,0,0,1);i.pop()}n(-4*s,-30*s),i.add(new dr(8.5,28,10,0,6.2832,0,1.45),[.44,.42,.39],0,0,0);for(let o=0;o<9;o++){const l=o/9*6.283;i.box(1.6,1,.2,Ui,Math.cos(l)*7.9,2.9,Math.sin(l)*7.9,0,Math.PI/2-l,0,1)}i.pop(),n(-54*s,-6*s),i.tube(2.2,1.6,5,ue,0,2.5,0,"y",16);for(let o=0;o<10;o++){const l=o/10*Math.PI*2;i.box(6.6,3.6,.14,[.6,.59,.56],Math.cos(l)*5.4,4.2,Math.sin(l)*5.4,0,-l,0)}i.pop(),n(16*s,34*s,.3),i.tube(1.5,1.5,14,Yn,0,7,0,"y",16);for(const o of[3,6,9,12])i.tube(1.75,1.75,.4,ue,0,o,0,"y",16);i.tube(1,1,10,[.42,.18,.08],4.2,5,0,"y",14),i.strut([0,13,0],[4.2,10.3,0],.22,ue),i.strut([4.2,1,0],[10,2.4,0],.22,ue);for(const[o,l,c]of[[11,0,[.62,.62,.6]],[18,1,[.62,.62,.6]],[14,7,Dl]]){i.add(new dr(3,18,12),c,o,4,l);for(const h of[0,2.1,4.2])i.strut([o+Math.cos(h)*2.4,0,l+Math.sin(h)*2.4],[o+Math.cos(h)*2.2,3.4,l+Math.sin(h)*2.2],.16,ue)}i.box(.3,.3,.3,Ui,0,14.4,0,0,0,0,1),i.pop(),n(30*s,-22*s,s>0?0:Math.PI),i.box(18,7,14,Yn,0,3.5,0,0,0,0,0,1.2),i.box(.2,4.6,8.4,Ui,9.05,2.5,0,0,0,0,.75);for(let o=-3;o<=3;o++)i.box(.3,4.8,.18,Ni,9.1,2.5,o*1.3);i.box(15,.5,11,ue,0,7.1,0),i.pop();for(let o=0;o<6;o++)n((-8+o*9)*s,54*s,.4),i.strut([0,0,0],[0,2,0],.18,ue),i.box(7,.12,4.2,Rd,0,2.6,0,.42),i.pop();const[r,a]=ga(t);n(r,a),i.tube(10,9,1,ue,0,.3,0,"y",24);for(const[o,l]of[[-6,-2],[-6,2],[-9,-2],[-9,2]])i.strut([o,0,l],[o,24,l],.2,nr);for(let o=3;o<24;o+=3.5)i.strut([-6,o,-2],[-9,o+3.5,2],.09,nr,4),i.strut([-9,o,-2],[-6,o+3.5,2],.09,nr,4);i.box(5,.5,2.4,nr,-4.4,18,0),i.pop()}function M_(){const i=new Gi,t=[.66,.65,.62];i.tube(2,2,15,t,0,9.5,0,"y",24),i.tube(2.03,2.03,1.2,Ni,0,9,0,"y",24);const e=Array.from({length:11},(n,s)=>new Rt(2*Math.sqrt(Math.max(0,1-(s/10)**1.9))+(s===10?.02:0),s/10*6.2));i.add(new ur(e,24),t,0,17,0),i.tube(2.03,2.03,.18,ue,0,17,0,"y",24),i.tube(2.03,2.03,.18,ue,0,13.6,0,"y",24),i.tube(2.03,2.03,.18,ue,0,5.4,0,"y",24),i.add(new zn(2.05,2.05,12.4,14,1,!0,.4,Math.PI),[.13,.13,.14],0,11,0),i.box(.5,11,.34,ue,-2.05,10.6,.2);for(const n of[1,-1])i.box(1.5,2.6,.22,Ni,0,17.6,n*2.15);i.tube(1.2,.7,1.7,Ni,0,1.2,0,"y",16);for(let n=0;n<4;n++){const s=n*1.571+.785;i.strut([Math.cos(s)*1.8,4,Math.sin(s)*1.8],[Math.cos(s)*3.8,0,Math.sin(s)*3.8],.22,ue)}return i.geometry()}function y_(){const i=new Gi;return i.tube(.3,.16,26,ue,0,13,0,"y",7),i.tube(.75,.75,1.8,[1,1,1],0,26.4,0,"y",10,1),i.geometry()}const S_=[{hull:[.6,.575,.52],dark:[.115,.12,.13],stripe:[.1,.27,.4]},{hull:[.085,.088,.095],dark:[.045,.045,.05],stripe:[.62,.115,.035]}],We=[.3,.3,.31],Js=[.45,.19,.08],zh=[.72,.72,.7],w_=[.62,.38,.09],b_=[.05,.048,.047],Hh=[.03,.06,.08],ia=new Map;function dc(i,t){const e=t+JSON.stringify({...i,name:""}),n=ia.get(e);if(n)return n;const s=S_[t],r=i.tireR,a=i.tireW,o=r+.42,l=1.02+a/2,c=[],h=(m,g,v)=>{const y=new Gi;v(y),c.push({name:m,geo:y.geometry(),explode:g})};if(h("chassis",[0,0,0],m=>{m.box(3.5,.24,1.1,s.dark,0,o-.05,0);for(const g of[1,-1]){m.box(3.3,.14,.16,We,0,o-.12,g*.56),m.strut([1.42,r,g*(l-a/2-.08)],[.35,o+.02,g*.66],.07,We),m.strut([.35,o+.02,g*.66],[-.72,r+.24,g*(l-a/2-.1)],.075,We),m.strut([-.72,r+.24,g*(l-a/2-.1)],[0,r,g*(l-a/2-.08)],.06,We),m.strut([-.72,r+.24,g*(l-a/2-.1)],[-1.42,r,g*(l-a/2-.08)],.06,We),m.tube(.12,.12,.2,s.dark,.35,o+.02,g*.68,"z",10);for(const v of[1.42,0,-1.42])m.tube(.13,.13,.22,s.dark,v,r,g*(l-a/2-.02),"z",10)}m.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,.38,0,0,0,.8),m.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,-.38,0,0,0,.8),m.box(.05,.05,.14,s.stripe,-1.78,o+.02,.4,0,0,0,.7),m.box(.05,.05,.14,s.stripe,-1.78,o+.02,-.4,0,0,0,.7)}),i.drive==="methane"){const m=i.bore/1e3,g=i.stroke/1e3,v=m*1.28,y=v*i.cylinders+.12;h("power",[0,1.15,0],R=>{R.push(-.62,o+.12,0),R.box(y,.2,.34,We,0,.1,0),R.box(y*.94,.11+g*1.5,.1+m*1.5,[.24,.235,.23],0,.22+g*.75,0),R.box(y*.92,.1,.12+m*1.5,s.stripe,0,.32+g*1.5,0);for(let S=0;S<i.cylinders;S++){const _=(S-(i.cylinders-1)/2)*v;R.tube(m*.24,m*.24,.12,zh,_,.4+g*1.5,0,"y",8),R.strut([_,.24+g*1.5,.05+m*.7],[_-.08,.2,.32+m],.026,Js,7)}R.tube(.04,.04,y,Js,-.05,.2,.32+m,"x",9),R.strut([-y/2,.2,.32+m],[-y/2-.42,.44,.3+m],.045,Js,9),R.tube(.17,.17,.07,We,y/2+.04,.13,0,"x",18),R.pop()});const M=Math.cbrt(i.fuel/34);h("tanks",[-1.35,.55,0],R=>{for(const S of[1,-1])R.capsule(.19*M,.62*M,zh,-1.3,o+.34,S*.3,"x",14),R.tube(.2*M,.2*M,.05,s.stripe,-1.16,o+.34,S*.3,"x",14);R.capsule(.15*M,.55*M,w_,-1.3,o+.34+.27*M,0,"x",14)})}else{const m=.12+i.batteryKwh*.0042,g=Math.cbrt(i.motorKw/90);h("power",[0,1.15,0],v=>{v.push(-.55,o+.24,0),v.tube(.2*g,.2*g,.5*g,[.33,.33,.35],0,.06,0,"x",20);for(let y=-3;y<=3;y++)v.tube(.215*g,.215*g,.018,We,y*.062*g,.06,0,"x",20);v.box(.34,.15,.4,s.dark,.1,.32*g+.02,0);for(const y of[-.09,0,.09])v.strut([-.08,.3*g,y],[-.55,.12,y],.022,[.75,.28,.03],7);v.pop()}),h("tanks",[-1.35,.55,0],v=>{v.box(1,m,.98,[.16,.165,.17],-1.24,o+.1+m/2,0);const y=Math.max(2,Math.round(i.batteryKwh/14));for(let M=0;M<y;M++)v.box(.9/y*.8,.04,.9,s.stripe,-1.24+(M-(y-1)/2)*(.9/y),o+.12+m,0)})}h("gearbox",[.5,-.75,0],m=>{const g=.22+i.gears.length*.085;m.push(.12,o+.18,0),m.box(g,.27,.34,[.27,.27,.28],g/2-.05,0,0);for(let v=0;v<i.gears.length;v++)m.box(.028,.33,.4,We,v*.085+.08,0,0);m.tube(.05,.05,.95,We,g+.35,-.07,0,"x",9),m.box(.26,.24,.3+i.final*.012,s.dark,g+.82,-.08,0),m.pop()}),h("armor",[1.05,.95,0],m=>{const g=.05+i.armorFront*.0021,v=.035+i.armorSide*.0024;m.box(1.35,g,1.42,s.hull,1.18,o+.44,0,0,0,-.32),m.box(g,.42,1.42,s.hull,1.84,o+.08,0,0,0,.22),m.box(.5,g*.8,1.38,s.hull,.35,o+.66,0),m.box(.62,.02,.2,s.stripe,1.2,o+.45+g*.55,.42,0,0,-.32);for(const y of[1,-1]){m.box(2.7,.42,v,s.hull,-.1,o+.34,y*.77,y*.16),m.box(1,.09,v*1.15,s.stripe,-.7,o+.43,y*.768,y*.16);for(const M of[1.42,0,-1.42])m.box(r*1.5,.03,a*1.1,s.dark,M,r*2+.09,y*l)}m.box(.09,.12,.8,Hh,.62,o+.72,0,0,0,.35)}),h("radiator",[-.35,0,1.6],m=>{const g=Math.max(.3,i.radiator/2/1.6),v=Math.min(1.85,.75+g*.35),y=g/v;for(const M of[1,-1]){m.push(-.75,o+.78,M*.78,M*.95,0,0),m.box(v,.045,y,s.dark,0,0,M*y/2);const R=Math.max(3,Math.round(v/.16));for(let S=0;S<R;S++)m.box(.035,.03,y*.94,[.42,.42,.42],-v/2+(S+.5)*v/R,.03,M*y/2,0,0,0,2);m.pop(),m.strut([-.75,o+.4,M*.55],[-.75,o+.79,M*.8],.035,Js)}});const d=[.28,o+.72,0];let u=[1.6,.22,0];h("turret",[0,1.9,0],m=>{m.tube(.42,.38,.1,s.dark,0,.03,0,"y",20);const g=.06+i.armorFront*.0016;if(i.weapon==="cannon")m.box(.86,.34,.76,s.hull,0,.26,0,0,0,0,0,.09),m.box(g,.3,.66,s.hull,.45,.26,0,0,0,.2),m.tube(.055,.042,1.35,s.dark,1.08,.27,0,"x",10),m.tube(.07,.07,.17,We,1.76,.27,0,"x",10),m.box(.3,.24,.16,s.dark,-.05,.27,.46),u=[1.85,.27,0];else if(i.weapon==="rail"){m.box(1,.32,.7,s.hull,-.1,.25,0,0,0,0,0,.09);for(const v of[1,-1])m.box(2.3,.15,.055,We,1.15,.3,v*.075);for(let v=0;v<6;v++)m.box(.07,.24,.25,s.dark,.4+v*.33,.3,0);m.box(.5,.24,.52,Js,-.55,.28,0),u=[2.32,.3,0]}else if(i.weapon==="missile"){m.box(.5,.3,.5,s.hull,0,.24,0);for(const v of[1,-1]){m.push(.05,.42,v*.46,0,0,.16),m.box(.95,.38,.34,s.hull,0,0,0);for(const[y,M]of[[.09,.08],[.09,-.08],[-.09,0]])m.tube(.068,.068,.03,[.02,.02,.02],.48,y,M,"x",10);m.box(.5,.03,.345,s.stripe,-.15,.185,0),m.pop()}u=[.6,.5,0]}else{m.box(.8,.22,.8,s.hull,0,.2,0),m.push(0,.3,0,0,0,.95),m.tube(.14,.125,1.35,s.dark,.6,0,0,"x",14),m.tube(.16,.16,.1,We,1.22,0,0,"x",14),m.pop();for(const v of[1,-1])m.strut([-.25,.25,v*.25],[.35,.85,v*.1],.035,We);u=[.75,1.35,0]}m.strut([-.3,.3,-.3],[-.3,1,-.3],.03,We),m.box(.2,.15,.3,s.hull,-.28,1.05,-.3),m.box(.03,.08,.09,Hh,-.17,1.06,-.23,0,0,0,.12),m.strut([-.4,.35,.3],[-.55,1.35,.36],.012,We,4)});const p=new Gi;E_(p,i);const f=[];for(const m of[1,-1])for(const g of[1.42,0,-1.42])f.push([g,r,m*l]);const x={parts:c,wheel:p.geometry(),hubs:f,turretAt:d,muzzle:u};return ia.size>60&&ia.clear(),ia.set(e,x),x}function E_(i,t){const e=t.tireR,n=t.tireW,s=18;if(t.tread==="mesh"){i.tube(e*.94,e*.94,n*.9,[.33,.32,.31],0,0,0,"z",s);for(let r=0;r<12;r++){const a=r/12*Math.PI*2;i.box(.03,.03,n*1.02,[.5,.49,.47],Math.cos(a)*e*.965,Math.sin(a)*e*.965,0,.35,0,a)}}else{i.tube(e*.92,e*.92,n,b_,0,0,0,"z",s);const r=t.tread==="cleat"?16:11,a=t.tread==="cleat"?.05:.11;for(let o=0;o<r;o++){const l=o/r*Math.PI*2,c=e-a/2;i.box(a,t.tread==="cleat"?.07:.03,n*1.02,t.tread==="cleat"?[.09,.088,.085]:[.36,.35,.34],Math.cos(l)*c,Math.sin(l)*c,0,0,0,l,0,.008)}}i.tube(e*.55,e*.5,n*1.04,[.2,.2,.205],0,0,0,"z",12);for(let r=0;r<5;r++){const a=r/5*Math.PI*2;i.box(e*.5,.05,n*1.08,[.42,.41,.4],Math.cos(a)*e*.26,Math.sin(a)*e*.26,0,0,0,a)}}const Xe=2.1,ir=[11128802,15690298],T_=[new Dt(.9,3.4,6),new Dt(8,1.3,.25),new Dt(.5,.42,.34)],ka={head:"attribute float glow; varying float vGlow;",body:"vGlow = glow;"},A_=`
  if (vGlow > 1.5) gl_FragColor.rgb += vec3(2.6, 0.32, 0.05) * uHeat * uHeat;
  else gl_FragColor.rgb += diffuseColor.rgb * vGlow * uLamp;
`;function Is(i,t={}){return fr(new pp({vertexColors:!0,roughness:.62,metalness:.25,...t}),{key:"lit",uniforms:i,vertexHead:ka.head,vertexBody:ka.body,head:"varying float vGlow; uniform float uHeat; uniform float uLamp;",final:A_})}const Gh=new Ba({colorWrite:!1,depthWrite:!1}),R_=fr(new Ra({color:3814706}),{key:"plain"}),C_=new si(5.6,4).rotateX(-Math.PI/2),L_=new qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; void main(){ vec2 q = vP * vP; float a = (1.0 - smoothstep(0.25, 1.0, sqrt(q.x * q.x + q.y * q.y))) * 0.72; gl_FragColor = vec4(0.03, 0.014, 0.012, a); }"});class P_{constructor(t,e,n,s){this.id=t,this.side=e,this.design=n,this.fixed=s;const r=dc(n,e);this.model=r;const a=Is(this.heat);this.body=new ie(Il(r,c=>c!=="turret"&&c!=="wheels"),a),this.turret=new ie(Il(r,c=>c==="turret"),a),this.turret.position.set(...r.turretAt),this.wheels=new zi(r.wheel,a,6);const o=new zn(n.tireR,n.tireR,n.tireW,12).rotateX(Math.PI/2);this.simple=new zi(o,Gh,6),this.simple.instanceMatrix=this.wheels.instanceMatrix,this.wheels.frustumCulled=this.simple.frustumCulled=!1;for(const c of[this.body,this.turret,this.wheels,this.simple])c.castShadow=c!==this.wheels,c.receiveShadow=!0,this.group.add(c);const l=new ie(C_,L_);l.position.y=.12,l.renderOrder=1,l.visible=!s,this.group.add(l),this.group.scale.setScalar(s?2.8:Xe),s&&(this.wheels.visible=this.simple.visible=!1,this.body.visible=!1)}id;side;design;fixed;group=new an;body;turret;wheels;simple;heat={uHeat:{value:0},uLamp:{value:3.2}};model;roll=[0,0,0,0,0,0];bounce=0;travel=0;dustDebt=0;place(t,e,n,s){const r=e.terrain,a=Math.cos(t.heading),o=Math.sin(t.heading),l=3.4,c=2.4,h=r.at(t.x+a*l,t.z+o*l),d=r.at(t.x-a*l,t.z-o*l),u=r.at(t.x-o*c,t.z+a*c),p=r.at(t.x+o*c,t.z-a*c),f=new k(a*2*l,h-d,o*2*l).normalize(),x=new k(-o*2*c,u-p,a*2*c).normalize(),m=new k().crossVectors(x,f).normalize();x.crossVectors(f,m),this.group.quaternion.setFromRotationMatrix(new Gt().makeBasis(f,m,x));const g=Math.min(1,t.speed/14);this.bounce=Math.sin(s*7.3+this.travel*.2)*.06*g;const v=t.slip>.35&&t.speed<6?Math.min(1,t.slip)*.95:0;this.dug+=(v-this.dug)*(1-Math.exp(-n*(v>this.dug?.5:.9))),this.group.position.set(t.x,(h+d+u+p)/4+(this.fixed?5:0)-this.dug,t.z),this.body.position.y=this.bounce,this.body.rotation.set(Math.sin(s*5.1)*.012*g,0,Math.sin(s*6.2)*.014*g+t.load*.02*(t.speed>1?1:0)),this.turret.position.y=this.model.turretAt[1]+this.bounce,this.turret.rotation.y=-Di(t.heading,t.turret);const y=t.speed/Math.max(.12,1-t.slip)/(t.design.tireR*Xe);this.travel+=t.speed*n;const M=new Gt,R=new En,S=new k(0,0,1);this.model.hubs.forEach((L,C)=>{this.roll[C]-=y*n,R.setFromAxisAngle(S,this.roll[C]);const F=t.x+(a*L[0]-o*L[2])*Xe,D=t.z+(o*L[0]+a*L[2])*Xe,N=this.group.position.y+(f.y*L[0]+x.y*L[2])*Xe,P=Math.max(-.2,Math.min(.24,(r.at(F,D)-N)/Xe));M.compose(new k(L[0],L[1]+P,L[2]),R,new k(1,1,1)),this.wheels.setMatrixAt(C,M)}),this.wheels.instanceMatrix.needsUpdate=!0;const _=t.design.drive==="methane"?500:348,w=t.design.drive==="methane"?400:305;this.heat.uHeat.value=Math.max(0,Math.min(1.15,(t.tempK-w)/(_-w)))}detail(t){if(this.fixed)return;const e=t.position.distanceTo(this.group.position)>270;this.wheels.visible=!e,this.simple.material=e?R_:Gh}dug=0;dispose(){this.simple.geometry.dispose(),this.simple.dispose(),this.body.material.dispose(),this.wheels.dispose()}}const Vh=new WeakMap;function Il(i,t){const e=t("turret")?"turret":"body";let n=Vh.get(i);n||Vh.set(i,n=new Map);let s=n.get(e);if(s)return s;const r=new Gi;for(const a of i.parts){if(!t(a.name))continue;const o=a.geo.attributes;for(const[l,c]of[["position",r.pos],["normal",r.nor],["color",r.col],["glow",r.glow]]){const h=o[l].array;for(let d=0;d<h.length;d++)c.push(h[d])}}return s=r.geometry(),n.set(e,s),s}class D_{constructor(t){this.stage=t;const e=t.settings;this.ground=new u_(e.shade,e.rocks),this.effects=new m_(e.particles),this.sheets=new g_(e.sheets);const n=Is(this.worksMat);this.beacons=new zi(y_(),fr(new Ra({vertexColors:!0}),{key:"beacon",vertexHead:ka.head,vertexBody:ka.body,head:"varying float vGlow;",final:"if (vGlow > 0.5) gl_FragColor.rgb = vColor.rgb * (0.75 + 0.25 * sin(uTime * 2.4 + vWorld.x));"}),Zt.length),this.beacons.frustumCulled=!1,this.rockets=new zi(M_(),n,2),this.rockets.castShadow=!0,this.rockets.frustumCulled=!1,this.works.userData.mat=n,this.wreckMat=Is({uHeat:{value:0},uLamp:{value:0}},{color:1841174,roughness:.95,metalness:0});const s=new qe({transparent:!0,depthWrite:!1,side:Je,uniforms:{uTime:be.uTime},polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute vec4 rgba; attribute vec3 lane; varying vec4 vC; varying vec3 vL; void main(){ vC = rgba; vL = lane; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec4 vC; varying vec3 vL; void main(){
        float dash = vL.z > 0.0 ? smoothstep(0.0, 0.08, 0.62 - fract((vL.x - uTime * 14.0) / vL.z)) : 1.0;
        float edge = 1.0 - smoothstep(0.55, 1.0, abs(vL.y));
        gl_FragColor = vec4(vC.rgb, vC.a * max(dash, 0.16) * edge); }`});this.ribbons=new ie(new Me,s),this.rings=new ie(new Me,s);for(const r of[this.ribbons,this.rings])r.frustumCulled=!1,r.renderOrder=3;t.scene.add(this.ground.group,this.works,this.beacons,this.rockets,this.wrecks,this.ribbons,this.rings,this.effects.group,this.sheets.mesh)}stage;ground;effects;sheets;works=new an;beacons;rockets;launch=null;views=new Map;wrecks=new an;wreckMat;ribbons;rings;worksMat={uHeat:{value:0},uLamp:{value:3.4}};units=new Map;owners={};smokes=[];battle=null;time=0;playing=!1;speed=1;cursor=0;flying=[];reveal=!1;onEvent=()=>{};onEnd=()=>{};ended=!1;ownersBefore={};load(t){if(this.ground.seed!==t.seed){this.ground.load(t.seed),this.works.children.forEach(n=>n.geometry.dispose()),this.works.clear();for(const n of Zt){const s=new ie(v_(n,this.ground.terrain),this.works.userData.mat);s.castShadow=s.receiveShadow=!0,this.works.add(s)}const e=new Gt;Zt.forEach((n,s)=>{const[r,a]=I_(n);e.makeTranslation(r,this.ground.terrain.at(r,a),a),this.beacons.setMatrixAt(s,e)}),this.beacons.instanceMatrix.needsUpdate=!0}this.clearWrecks(),this.effects.clear(),this.smokes=[],this.launch=null,this.setRockets(t),this.showState(t,0)}setRockets(t){const e=new Gt;[0,1].forEach(n=>{const s=Zt[n===0?0:Zt.length-1],[r,a]=ga(s),o=this.launch?.side===n?1.6*this.launch.t**2:0;e.makeTranslation(s.x+r,this.ground.terrain.at(s.x+r,s.z+a)+.8+o,s.z+a),this.rockets.setMatrixAt(n,e)}),this.rockets.instanceMatrix.needsUpdate=!0,this.rockets.userData.fill=t.sides.map(n=>n.ascent/Be)}startLaunch(t){this.launch={side:t,t:0}}setOwners(t){this.owners=t,Zt.forEach((e,n)=>{const s=t[e.id];this.beacons.setColorAt(n,T_[s??2])}),this.beacons.instanceColor&&(this.beacons.instanceColor.needsUpdate=!0)}view(t){let e=this.views.get(t.id);const n=JSON.stringify(t.design);return e&&JSON.stringify(e.design)!==n&&(this.stage.scene.remove(e.group),e.dispose(),e=void 0),e||(e=new P_(t.id,t.side,t.design,t.fixed),this.views.set(t.id,e),this.stage.scene.add(e.group)),e}showState(t,e){this.battle=null,this.playing=!1,this.flying=[],this.setOwners(Object.fromEntries(Object.entries(t.sites).map(([s,r])=>[s,r.owner]))),this.setRockets(t);const n=t.sides[e].intel;this.units.clear();for(const s of t.units){const r=s.side===e,a=n[s.id];!r&&!s.fixed&&!this.reveal&&(!a||a.turn<t.turn-1)||this.units.set(s.id,Wh(s))}this.syncViews()}syncViews(){for(const[t,e]of this.views)this.units.has(t)||(this.stage.scene.remove(e.group),e.dispose(),this.views.delete(t));for(const t of this.units.values())this.view(t)}startBattle(t,e){this.battle=t.battle,this.ownersBefore={...e},this.tracked=0,this.seek(0),this.playing=!0}seek(t){const e=this.battle;if(!e)return;this.effects.clear(),this.flying=[],this.smokes=[],this.ended=!1,this.time=Math.max(0,Math.min(e.duration,t)),this.cursor=0;const n={...this.ownersBefore};this.clearWrecks(e.units[0]?"battle":void 0),this.units.clear();for(const s of e.units)this.units.set(s.id,Wh(s));for(;this.cursor<e.events.length&&e.events[this.cursor].t<=this.time;){const s=e.events[this.cursor++];if(s.k==="capture"&&(n[s.site]=s.side),s.k==="kill"){const r=this.units.get(s.to);r&&this.addWreck(r,s.x,s.z,!0)}}this.setOwners(n),this.syncViews(),this.trackTo(this.time),this.sample()}trackTo(t){const e=this.battle,n=e.unitIds.length,s=e.frames,r=Math.min(e.frameCount-1,Math.floor(t/vr));let a=0;for(let o=Math.max(1,this.tracked+1);o<=r;o++)e.unitIds.forEach((l,c)=>{const h=(o*n+c)*Ii,d=h-n*Ii,u=this.units.get(l);if(!u||u.fixed||s[h+ae.hp]<=0)return;const p=s[d+ae.x],f=s[d+ae.z],x=s[h+ae.x],m=s[h+ae.z],g=Math.hypot(x-p,m-f);if(g<.1)return;const v=Math.atan2(m-f,x-p);this.trackMark((p+x)/2,(f+m)/2,v,g+.8,u,s[h+ae.slip]),a+=2}),a>440&&(this.ground.flushStamps(this.stage.renderer),a=0);this.ground.flushStamps(this.stage.renderer),this.tracked=Math.max(this.tracked,r)}tracked=0;trackMark(t,e,n,s,r,a){const o=Math.cos(n),l=Math.sin(n),c=this.views.get(r.id)?.model.hubs[0][2]??1;for(const h of[1,-1]){const d=h*Math.abs(c)*Xe;this.ground.stamp(t-l*d,e+o*d,n,s,Math.max(1.3,r.design.tireW*Xe*1.7),.62+.38*Math.min(1,a*3))}}sample(){const t=this.battle;if(!t)return;const e=t.unitIds.length,n=Math.min(t.frameCount-1,this.time/vr),s=Math.floor(n),r=Math.min(t.frameCount-1,s+1),a=n-s,o=t.frames;t.unitIds.forEach((l,c)=>{const h=this.units.get(l);if(!h)return;const d=(s*e+c)*Ii,u=(r*e+c)*Ii,p=f=>o[d+f]+(o[u+f]-o[d+f])*a;h.x=p(ae.x),h.z=p(ae.z),h.heading=o[d+ae.heading]+Di(o[d+ae.heading],o[u+ae.heading])*a,h.speed=p(ae.speed),h.rpm=p(ae.rpm),h.load=p(ae.load),h.slip=p(ae.slip),h.tempK=p(ae.temp),h.hp=o[d+ae.hp],h.turret=o[d+ae.turret]+Di(o[d+ae.turret],o[u+ae.turret])*a,h.gear=o[d+ae.gear],h.seen=o[d+ae.seen]>0,h.store=p(ae.store),h.hot=o[d+ae.hot]>0})}muzzle(t){const e=this.views.get(t),n=this.units.get(t);return!e||!n?new k:(e.group.updateMatrixWorld(),e.turret.localToWorld(new k(...e.model.muzzle)))}isVisible(t){return t.hp>0&&(t.side===0||t.fixed||this.reveal||t.seen)}play(t){const e=this.ground.terrain;if(t.k==="fire"){const n=this.muzzle(t.from),s=this.units.get(t.from),r=Math.cos(s?.turret??0),a=Math.sin(s?.turret??0),o=new k(t.tx,e.at(t.tx,t.tz)+(t.hit?3:.5),t.tz);t.weapon==="cannon"?(this.effects.flash(n,r,a,.9),this.effects.bolt(n,o,.34,.16,new Dt(9,4.4,1.3))):t.weapon==="rail"?(this.effects.flash(n,r,a,1.4),this.effects.bolt(n,o,.62,.5,new Dt(5,8,12))):(this.effects.flash(n,r,a,1.3),this.flying.push({weapon:t.weapon,a:n,to:[t.tx,t.tz],t0:t.t,tof:t.tof,trail:0}))}else if(t.k==="hit")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.7:1.5,!0);else if(t.k==="miss")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.55:1.3,!1),t.weapon!=="cannon"&&this.ground.stamp(t.x,t.z,0,13,13,0,.75);else if(t.k==="kill"){const n=this.units.get(t.to);this.effects.explosion(t.x,e.at(t.x,t.z),t.z),this.ground.stamp(t.x,t.z,0,30,30,0,1),n&&this.addWreck(n,t.x,t.z,!0)}else if(t.k==="capture")this.setOwners({...this.owners,[t.site]:t.side});else if(t.k==="wreck"){const n=Te(t.site);for(let s=0;s<4;s++)this.effects.impact(n.x+(Math.random()-.5)*14,e.at(n.x,n.z)+2,n.z+(Math.random()-.5)*14,1.3,!0);this.smokes.push({x:n.x+3,z:n.z,until:t.t+60,next:0})}this.onEvent(t)}addWreck(t,e,n,s){if(t.fixed)return;const r=dc(t.design,t.side),a=new ie(Il(r,o=>o!=="turret"&&o!=="wheels"),this.wreckMat);a.position.set(e,this.ground.terrain.at(e,n)-.8,n),a.rotation.set(.12,-t.heading,.16),a.scale.setScalar(Xe),a.userData.id=t.id,a.userData.battle=s,this.wrecks.add(a),this.wrecks.children.length>14&&this.wrecks.remove(this.wrecks.children[0]),s&&this.smokes.push({x:e,z:n,until:this.time+40,next:0})}clearWrecks(t){for(const e of[...this.wrecks.children])(!t||e.userData.battle)&&this.wrecks.remove(e)}keepWrecks(){this.wrecks.children.forEach(t=>t.userData.battle=!1)}update(t){be.uTime.value+=t;const e=this.playing?t*this.speed:0;if(this.battle&&this.playing){for(this.time=Math.min(this.battle.duration,this.time+e),this.sample();this.cursor<this.battle.events.length&&this.battle.events[this.cursor].t<=this.time;)this.play(this.battle.events[this.cursor++]);this.time>=this.battle.duration&&!this.ended&&(this.ended=!0,this.playing=!1,this.onEnd())}const s=this.battle!==null&&!this.playing&&!this.ended?0:Math.min(.06,this.battle&&this.playing?e:t),r=this.ground.terrain;for(const o of this.units.values()){const l=this.views.get(o.id);if(l){if(l.group.visible=this.isVisible(o),l.place(o,this.ground,e,this.battle?this.time:0),l.detail(this.stage.camera),e>0&&(o.speed>.6||o.slip>.3)&&o.hp>0&&!o.fixed){const c=Math.cos(o.heading),h=Math.sin(o.heading);if(o.speed>.6&&this.trackMark(o.x-c*3,o.z-h*3,o.heading,Math.max(1.6,o.speed*e+1.1),o,o.slip),l.group.visible){const d=r.softAt(o.x,o.z);for(l.dustDebt+=e*(o.speed*.42+o.slip*11)*(.5+d)*(this.stage.settings.particles/900);l.dustDebt>1;){l.dustDebt-=1;const u=Math.min(26,(o.speed+1)/Math.max(.05,1-o.slip)-o.speed),p=Math.random()<.5?1:-1,f=p*2.4;this.effects.wheelDust(o.x-c*3.4-h*f,r.at(o.x,o.z),o.z-h*3.4+c*f,-c*u,-h*u,Math.min(1,o.speed/16+o.slip*.45),d)}}}o.hot&&l.group.visible&&Math.random()<s*14&&this.effects.steam(o.x,r.at(o.x,o.z)+5,o.z,1)}}for(const o of this.flying){const l=Math.min(1,(this.time-o.t0)/o.tof);if(l>=1)continue;const c=o.a.x+(o.to[0]-o.a.x)*l,h=o.a.z+(o.to[1]-o.a.z)*l,d=r.at(o.to[0],o.to[1])+2,u=o.weapon==="mortar"?(28+40*o.tof)*4*l*(1-l):9*Math.sin(l*Math.PI),p=o.a.y+(d-o.a.y)*l+u;for(this.effects.add({x:c,y:p,z:h,size:o.weapon==="missile"?3:1.8,grow:0,life:.09,color:[1,.7,.36],alpha:1,shine:16,drag:0}),o.trail+=e*(o.weapon==="missile"?42:16);o.trail>1;)o.trail-=1,this.effects.add({x:c,y:p,z:h,size:1.1,grow:1.7,life:1.7,color:[.55,.47,.42],alpha:.34,drag:1})}this.flying=this.flying.filter(o=>this.time-o.t0<o.tof);for(const o of this.smokes)o.next-=s,o.next<=0&&(o.next=.24,this.effects.smoke(o.x,r.at(o.x,o.z)+3,o.z,.8));const a=this.rockets.userData.fill??[0,0];if([0,1].forEach(o=>{if(Math.random()<s*7*a[o]){const l=Zt[o===0?0:Zt.length-1],[c,h]=ga(l);this.effects.steam(l.x+c,r.at(l.x+c,l.z+h)+9+Math.random()*7,l.z+h,1.3)}}),this.launch){this.launch.t+=t;const o=Zt[this.launch.side===0?0:Zt.length-1],[l,c]=ga(o),h=r.at(o.x+l,o.z+c)+1.6*this.launch.t**2,d=new Gt().makeTranslation(o.x+l,h+.8,o.z+c);this.rockets.setMatrixAt(this.launch.side,d),this.rockets.instanceMatrix.needsUpdate=!0;for(let u=0;u<4;u++)this.effects.add({x:o.x+l,y:h-1,z:o.z+c,vx:(Math.random()-.5)*6,vy:-26,vz:(Math.random()-.5)*6,size:3.4,grow:5,life:.5,color:[.7,.8,1],alpha:1,shine:13,drag:0});if(this.launch.t<7)for(let u=0;u<3;u++){const p=Math.random()*6.28;this.effects.add({x:o.x+l,y:r.at(o.x+l,o.z+c)+2,z:o.z+c,vx:Math.cos(p)*30,vy:3,vz:Math.sin(p)*30,size:7,grow:9,life:4,color:[.55,.32,.18],alpha:.5,drag:1})}}this.effects.update(s,this.stage.camera),this.sheets.update((o,l)=>Math.abs(o)<800&&Math.abs(l)<800?r.at(o,l):0),this.ground.flushStamps(this.stage.renderer)}setRibbons(t){this.ribbons.geometry.dispose(),this.ribbons.geometry=this.ribbonGeometry(t),this.ribbons.visible=t.length>0}setRings(t){this.rings.geometry.dispose(),this.rings.geometry=this.ribbonGeometry(t.map(e=>({points:Array.from({length:49},(n,s)=>[e.x+Math.cos(s/48*6.2832)*e.r,e.z+Math.sin(s/48*6.2832)*e.r]),color:e.color,width:e.width??1.4,dash:e.dash??0,arrow:!1,alpha:e.alpha}))),this.rings.visible=t.length>0}ribbonGeometry(t){const e=[],n=[],s=[],r=[],a=this.ground.terrain,o=new Dt;for(const c of t){const h=[];for(let x=0;x<c.points.length;x++){const[m,g]=c.points[x];if(x){const[v,y]=c.points[x-1],M=Math.ceil(Math.hypot(m-v,g-y)/7);for(let R=1;R<M;R++)h.push([v+(m-v)*R/M,y+(g-y)*R/M])}h.push([m,g])}if(h.length<2)continue;o.set(c.color).multiplyScalar(1.5);let d=0;const u=e.length/3,p=c.arrow?16:0;let f=0;for(let x=1;x<h.length;x++)f+=Math.hypot(h[x][0]-h[x-1][0],h[x][1]-h[x-1][1]);for(let x=0;x<h.length;x++){const[m,g]=h[x],[v,y]=h[Math.max(0,x-1)],[M,R]=h[Math.min(h.length-1,x+1)];x&&(d+=Math.hypot(m-v,g-y));const S=Math.hypot(M-v,R-y)||1,_=-(R-y)/S,w=(M-v)/S,L=f-d,C=c.arrow&&L<p?Math.max(.1,L/p*c.width*3.2):c.width;for(const F of[1,-1]){const D=m+_*C*F,N=g+w*C*F;e.push(D,Math.max(a.at(D,N),a.at(m,g)-.5)+1.3,N),n.push(o.r,o.g,o.b,c.alpha),s.push(d,F,c.arrow&&L<p?0:c.dash)}if(x){const F=u+x*2;r.push(F-2,F-1,F,F-1,F+1,F)}}}const l=new Me;return l.setAttribute("position",new $t(e,3)),l.setAttribute("rgba",new $t(n,4)),l.setAttribute("lane",new $t(s,3)),l.setIndex(r),l}supplyRibbons(t){const e=[];for(const n of[0,1]){const s=wr(t,n);for(const r of s)for(const a of Te(r).links){if(!s.has(a)||a<r)continue;const o=Te(r),l=Te(a);e.push({points:[[o.x,o.z],[l.x,l.z]],color:ir[n],width:.9,dash:0,arrow:!1,alpha:.34})}}return e}}const I_=i=>i.kind==="hq"?[i.x+(i.x<0?12:-12),i.z+(i.x<0?-4:4)]:[i.x-15,i.z-15];function Wh(i){return{id:i.id,side:i.side,design:i.design,fixed:i.fixed,maxHp:i.maxHp,x:i.x,z:i.z,heading:i.heading,speed:0,rpm:i.design.drive==="methane"?900:0,load:0,slip:0,tempK:i.tempK,hp:i.hp,turret:i.heading,gear:0,seen:!0,store:i.store,hot:!1}}class N_{constructor(t,e,n){this.camera=t,this.el=e,this.ground=n,e.addEventListener("pointerdown",r=>{this.enabled&&(e.setPointerCapture(r.pointerId),this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.pinch=0)}),e.addEventListener("pointermove",r=>{const a=this.pointers.get(r.pointerId);if(!a||!this.enabled)return;const o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,this.moved+=Math.abs(o)+Math.abs(l),this.moved>4&&this.touch(),this.pointers.size===2){const[c,h]=[...this.pointers.values()],d=Math.hypot(c.x-h.x,c.y-h.y);this.pinch&&this.zoom(this.pinch/d),this.pinch=d,this.slide(o*.5,l*.5)}else r.buttons&6||r.shiftKey?this.slide(o,l):(this.want.yaw+=o*.005,this.want.pitch=Wt(this.want.pitch+l*.004,.06,1.45))});const s=r=>{this.pointers.delete(r.pointerId),this.pinch=0};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault(),this.enabled&&(this.touch(),this.zoom(Math.exp(Wt(r.deltaY,-120,120)*.0016)))},{passive:!1}),window.addEventListener("keydown",r=>{r.target?.closest?.("input,select,textarea")||/^(Arrow|Key[WASDQE]$)/.test(r.code)&&this.keys.add(r.code)}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.keys.clear())}camera;el;ground;target=new k;yaw=0;pitch=.5;dist=400;want={x:0,z:0,yaw:0,pitch:.5,dist:400};now={x:0,z:0,y:0};keys=new Set;pointers=new Map;pinch=0;lastInput=0;moved=0;enabled=!0;ease=9;onUserMove=()=>{};touch(){this.lastInput=performance.now(),this.onUserMove()}zoom(t){this.want.dist=Wt(this.want.dist*t,26,3e3)}slide(t,e){const n=this.want.dist*.0011,s=Math.cos(this.want.yaw),r=Math.sin(this.want.yaw);this.want.x=Wt(this.want.x+(t*r-e*s)*n,-ne,ne),this.want.z=Wt(this.want.z+(-t*s-e*r)*n,-ne,ne)}go(t,e=!1){for(Object.assign(this.want,t);this.want.yaw-this.yaw>Math.PI;)this.yaw+=Math.PI*2;for(;this.want.yaw-this.yaw<-Math.PI;)this.yaw-=Math.PI*2;e&&(this.yaw=this.want.yaw,this.pitch=this.want.pitch,this.dist=this.want.dist,this.now.x=this.want.x,this.now.z=this.want.z,this.now.y=this.ground(this.now.x,this.now.z))}fit(t,e,n,s){const r=Math.tan(this.camera.fov*Math.PI/360),a=r*this.camera.aspect,o=Math.cos(n),l=Math.sin(n),c=Math.cos(e),h=Math.sin(e),d=t.map(y=>({r:y.x*h-y.z*c,f:-(y.x*c+y.z*h),y:this.ground(y.x,y.z)})),u=s.l*2-1,p=s.r*2-1,f=1-s.b*2,x=1-s.t*2;let m=0,g=0,v=1400;for(let y=0;y<60;y++){let M=9,R=-9,S=9,_=-9;const w=this.ground(this.groundX(m,g,c,h),this.groundZ(m,g,c,h))+4;for(const C of d){const F=C.y-w,D=C.f-g,N=v+D*o-F*l,P=(C.r-m)/(N*a),A=(D*l+F*o)/(N*r);M=Math.min(M,P),R=Math.max(R,P),S=Math.min(S,A),_=Math.max(_,A)}const L=Math.max((R-M)/(p-u),(_-S)/(x-f));m+=((M+R)/2-(u+p)/2)*v*a*.7,g+=((S+_)/2-(f+x)/2)*v*r*.7/Math.max(.3,l),v*=1+(L-1)*.6}return{x:this.groundX(m,g,c,h),z:this.groundZ(m,g,c,h),yaw:e,pitch:n,dist:Wt(v,300,3e3)}}groundX=(t,e,n,s)=>t*s-e*n;groundZ=(t,e,n,s)=>-t*n-e*s;get view(){return{...this.want}}update(t){if(this.enabled&&this.keys.size){const a=t*620,o=(...l)=>l.some(c=>this.keys.has(c));o("ArrowUp","KeyW")&&this.slide(0,a),o("ArrowDown","KeyS")&&this.slide(0,-a),o("ArrowLeft","KeyA")&&this.slide(a,0),o("ArrowRight","KeyD")&&this.slide(-a,0),o("KeyQ")&&(this.want.yaw+=t*1.3),o("KeyE")&&(this.want.yaw-=t*1.3),this.touch()}const e=1-Math.exp(-t*this.ease);this.yaw+=(this.want.yaw-this.yaw)*e,this.pitch+=(this.want.pitch-this.pitch)*e,this.dist+=(this.want.dist-this.dist)*e,this.now.x+=(this.want.x-this.now.x)*e,this.now.z+=(this.want.z-this.now.z)*e,this.now.y+=(this.ground(this.now.x,this.now.z)-this.now.y)*Math.min(1,e*.7),this.target.set(this.now.x,this.now.y+4,this.now.z);const n=Math.cos(this.pitch),s=this.camera.position;s.set(this.target.x+Math.cos(this.yaw)*n*this.dist,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+Math.sin(this.yaw)*n*this.dist);const r=this.ground(s.x,s.z)+5;s.y<r&&(s.y=r),this.camera.lookAt(this.target)}}const U_={kill:10,capture:5,wreck:6,hit:3,fire:1.4,retreat:1.5,overheat:2,bogged:2};class F_{constructor(t,e){this.field=t,this.rig=e}field;rig;until=0;focus="";watching=null;reset(){this.until=0,this.focus=""}visible(t){const e=this.field.units.get(t);return e&&(e.side===0||this.field.isVisible(e))?e:null}update(t){if(!this.field.battle)return;const n=this.field.time;(n>=this.until||n<this.until-14)&&this.pick(n);const s=this.focus?this.field.units.get(this.focus):null;s&&this.rig.go({x:s.x+Math.cos(s.heading)*s.speed*1.2,z:s.z+Math.sin(s.heading)*s.speed*1.2,yaw:this.rig.view.yaw+t*.035})}pick(t){const e=this.field.battle;let n=null;for(const c of e.events){if(c.t<t||c.t>t+7)continue;const h=U_[c.k];if(!h)continue;const d="from"in c?["to"in c?c.to:c.from,c.from]:"unit"in c?[c.unit]:[];if(c.k==="capture"||c.k==="wreck"){const x=[...this.field.units.values()].filter(m=>m.side===c.side&&m.hp>0&&this.visible(m.id)).sort((m,g)=>g.speed-m.speed)[0];x&&d.push(x.id)}const u=d.map(x=>this.visible(x)).filter(x=>!!x);if(!u.length)continue;const p=u.find(x=>x.side===0)??u[0],f=h-(c.t-t)*.35+(p.id===this.focus?.8:0);(!n||f>n.score)&&(n={id:p.id,other:d.find(x=>x!==p.id)??null,score:f,t:c.t})}if(!n){const c=[...this.field.units.values()].filter(h=>h.side===0&&!h.fixed&&h.hp>0).sort((h,d)=>d.speed-h.speed)[0];if(!c)return;n={id:c.id,other:null,score:0,t}}const s=this.field.units.get(n.id),r=n.other?this.field.units.get(n.other):null,a=this.focus!==n.id;if(this.focus=this.watching=n.id,this.until=t+(n.score>2?Math.max(4,n.t-t+2.5):4),!a)return;const o=r?Math.atan2(r.z-s.z,r.x-s.x):s.heading,l=Math.hypot(this.rig.view.x-s.x,this.rig.view.z-s.z)>260;this.rig.go({x:s.x,z:s.z,yaw:o+Math.PI+(s.side===0?.55:-.55),pitch:.24,dist:r?84:66},l)}}const k_=12,fi=45,$h=["Drover","Drover","Jackal","Longshot"],Cd=["M","K"],O_={..._i(pn[1]),name:"Base gun",armorFront:40,armorSide:40,radiator:8};function Nl(i,t,e,n){const s=ye(e),[r,a]=uc(Te(kn[t]),n,t);return{id:`${Cd[t]}${i.sides[t].nextId++}`,side:t,design:_i(e),fixed:!1,hp:s.hp,maxHp:s.hp,x:r,z:a,heading:t===0?-.6:Math.PI-.6,store:s.store,ammo:mn[e.weapon].ammo,tempK:e.drive==="methane"?380:290,radiator:1,mobility:1,gun:1,supplied:!0,kills:0}}function B_(i,t){const e=new Si(i+":dust"),n=Array.from({length:t+3},()=>e.range(0,.18)),s=e.chance(.55)?2:1;let r=3+e.int(3);for(let a=0;a<s;a++)[.45,e.range(.75,1),e.chance(.5)?.8:.4,.3].forEach((l,c)=>{r-1+c<n.length&&(n[r-1+c]=Math.max(n[r-1+c],l))}),r+=5+e.int(2);return n}function Ao(i){const t=i.maxTurns??k_,e={};for(const r of Zt)e[r.id]={owner:null,wrecked:0};e.Halcyon.owner=e.Coldwell.owner=0,e.Obsidian.owner=e.Frostgate.owner=1;const n=r=>({ice:120,ch4:70,o2:280,parts:60,bank:160,ascent:0,claim:0,panels:0,blueprints:(i.blueprints?.[r]??pn).map(_i),nextId:1,intel:{},handicap:i.handicap?.[r]??1}),s={seed:i.seed,turn:1,maxTurns:t,sites:e,sides:[n(0),n(1)],units:[],dust:B_(i.seed,t),winner:null,reason:""};for(const r of[0,1]){const a=s.sides[r].blueprints;(i.fleets?.[r]??$h).forEach((l,c)=>{s.units.push(Nl(s,r,a.find(h=>h.name===l)??a[c%a.length],c))});const o=Te(kn[r]);s.units.push({...Nl(s,r,O_,0),id:`${Cd[r]}-gun`,fixed:!0,hp:240,maxHp:240,x:o.x,z:o.z+(r===0?-20:20)}),s.sides[r].nextId=(i.fleets?.[r]??$h).length+1}return s}const sn=(i,t)=>i.units.filter(e=>e.side===t&&!e.fixed&&e.hp>0);function Ld(i,t){const e=i.sides[Tn(t)],n=i.turn-1,s=new Si(`${i.seed}:sky:${i.turn}`).range(-.25,.25);return{seed:i.seed,side:t,turn:i.turn,maxTurns:i.maxTurns,own:i.units.filter(r=>r.side===t&&r.hp>0).map(r=>({...r})),enemies:Object.values(i.sides[t].intel).map(r=>({...r})),sites:Object.fromEntries(Object.entries(i.sites).map(([r,a])=>[r,{...a}])),me:{...i.sides[t]},enemyClaim:e.claim,enemyAscent:e.ascent,dust:[i.dust[n]??0,i.dust[n+1]??0,Math.min(1,Math.max(0,(i.dust[n+2]??0)+s))],chain:[...wr(i,t)]}}const z_={fuel:45,build:40,charge:15},Ro=()=>({units:{},power:{...z_},build:null,ascent:0,read:null});function H_(i,t){const e={units:{}},n=[];let s=0;const r=(h,d)=>n.push({path:h,message:d}),a=t&&typeof t=="object"?t:{},o=new Map(i.own.filter(h=>!h.fixed).map(h=>[h.id,h])),l=Zt.map(h=>h.id).join(", "),c=a.units&&typeof a.units=="object"?a.units:{};for(const[h,d]of Object.entries(c)){s++;const u=d&&typeof d=="object"?d:{};if(!o.has(h)){r(h,`You have no rover called ${h}. Yours are ${[...o.keys()].join(", ")}.`);continue}if(!Hi.includes(u.do)){r(h,`"${String(u.do)}" is not an order. Use ${Hi.join(", ")}.`);continue}const p=u.do;if(p==="hold"){e.units[h]={do:"hold",to:null};continue}if(!Rl(u.to)){r(h,`"${String(u.to)}" is not a site. Sites: ${l}.`);continue}if(p==="raid"&&(i.sites[u.to].owner===i.side||i.sites[u.to].owner===null)){r(h,`Raid only works on a site the enemy holds, and ${u.to} is not one.`);continue}if(p==="raid"&&u.to===kn[Tn(i.side)]){r(h,"You cannot raid the enemy base. Assault it instead.");continue}e.units[h]={do:p,to:u.to}}if(a.power!==void 0&&a.power!==null){s++;const h=a.power,d=["fuel","build","charge"].map(p=>Number(h?.[p]??0)),u=d.reduce((p,f)=>p+f,0);if(d.some(p=>!Number.isFinite(p)||p<0)||u<=0)r("power","Power needs fuel, build and charge as numbers from 0 to 100.");else{const p=Math.round(d[0]/u*100),f=Math.round(d[1]/u*100);e.power={fuel:p,build:Math.min(f,100-p),charge:Math.max(0,100-p-f)}}}if(a.build!==void 0)if(a.build===null||a.build==="none"||a.build==="")e.build=null;else{s++;const h=i.me.blueprints.find(d=>d.name.toLowerCase()===String(a.build).toLowerCase());String(a.build).toLowerCase()==="solar"?e.build="solar":h?o.size>=Ds?r("build",`You already have ${Ds} rovers, which is the most allowed.`):e.build=h.name:r("build",`"${String(a.build)}" cannot be built. Choose ${i.me.blueprints.map(d=>d.name).join(", ")}, solar or none.`)}if(a.ascent!==void 0&&a.ascent!==null){s++;const h=Number(a.ascent);!Number.isFinite(h)||h<0||h>100?r("ascent","Ascent must be a number from 0 to 100."):e.ascent=Math.round(h)}return a.read!==void 0&&(a.read===null||a.read===""?e.read=null:(s++,Rl(a.read)?e.read=a.read:r("read",`"${String(a.read)}" is not a site. Sites: ${l}.`))),{good:e,problems:n,checked:s}}function G_(i,t){return{units:{...t.units,...i.units},power:i.power??t.power,build:i.build!==void 0?i.build:t.build,ascent:i.ascent??t.ascent,read:i.read!==void 0?i.read:t.read}}function Xh(i,t){const e=Object.values(t.units).filter(n=>n.do!=="hold"&&n.to).map(n=>n.to);return!i||!e.length?null:e.includes(i)}function V_(i,t,e=!0){const n=i.turn,s=i.dust[n-1]??0,r=new Set(i.units.filter(x=>x.hp>0).map(x=>x.id)),{battle:a,fallen:o}=s_(i,t,e),l=[[],[]];for(const x of i.units)x.hp<=0&&r.has(x.id)&&l[x.side].push(x.id);i.units=i.units.filter(x=>x.hp>0);const c=[],h=[];for(const x of a.events)x.k==="capture"&&c.push({site:x.site,side:x.side,was:x.was}),x.k==="wreck"&&h.push({site:x.site,side:x.side});const d=(x,m)=>{const g=sn(i,x),v=i.sides[x].blueprints.find(M=>M.name===m);if(!v||g.length>=Ds)return null;const y=Nl(i,x,v,i.sides[x].nextId);return i.units.push(y),y.id},u=[0,1].map(x=>Zv(i,x,t[x],s,d)),p=[0,0];for(const x of Zt){const m=i.sites[x.id];m.owner!==null&&m.wrecked===0&&(p[m.owner]+=x.claim),m.wrecked>0&&m.wrecked--}i.sides[0].claim+=p[0],i.sides[1].claim+=p[1];for(const x of[0,1])if(i.sites.Relay.owner===x)for(const m of sn(i,Tn(x)))i.sides[x].intel[m.id]=Td(m,n);for(const x of[0,1])for(const m of Object.values(i.sides[x].intel))m.turn<n-2&&delete i.sides[x].intel[m.id];W_(i,o);const f={turn:n,dust:s,orders:t,battle:a,econ:u,claimGain:p,lost:l,captured:c,wrecked:h,readHit:[Xh(t[0].read,t[1]),Xh(t[1].read,t[0])]};return i.turn++,yd(i),f}function W_(i,t){const[e,n]=i.sides,s=(l,c)=>{i.winner=l,i.reason=c};if(t!==null)return s(Tn(t),"base");const r=[e.ascent>=Be-.01,n.ascent>=Be-.01];if(r[0]!==r[1])return s(r[0]?0:1,"ascent");const a=[sn(i,0).length,sn(i,1).length];if(!a[0]!=!a[1])return s(a[0]?0:1,"rout");const o=e.claim-n.claim;if(Math.abs(o)>=fi)return s(o>0?0:1,"claim");if(i.turn>=i.maxTurns||r[0]&&r[1]){if(o!==0)return s(o>0?0:1,"time");const l=sn(i,0).reduce((c,h)=>c+h.hp,0)-sn(i,1).reduce((c,h)=>c+h.hp,0);s(Math.abs(l)<1?"draw":l>0?0:1,"tiebreak")}}let sa=null,$_=1;const Co=new Map;function X_(i,t){sa||(sa=new Worker(new URL(""+new URL("ai.worker-DHUk_iK-.js",import.meta.url).href,import.meta.url),{type:"module"}),sa.onmessage=n=>{const{plan:s,reach:r}=n.data;Co.get(n.data.id)?.({best:s.orders,options:s.second?[s.orders,s.second]:[s.orders],reach:r}),Co.delete(n.data.id)});const e=$_++;return new Promise(n=>{Co.set(e,n),sa.postMessage({id:e,view:i,level:t})})}const q_={easy:.8,normal:1,hard:1.15},Pd="redline.settings",qh={quality:"shared",difficulty:"normal",showStats:!1,commander:null,advice:!0,think:!1,patience:3};function Y_(){try{return{...qh,...JSON.parse(localStorage.getItem(Pd)??"{}")}}catch{return{...qh}}}const ce=Y_();function ts(i){Object.assign(ce,i),fc(Pd,ce)}function fc(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,JSON.stringify(t))}catch{}}function Ul(i){try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}}function E(i,t,...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t??{}))r==null||r===!1||(s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="tip"?n.dataset.tip=String(r):s==="value"?n.value=String(r):n.setAttribute(s,r===!0?"":String(r)));return n.append(...e.flat().filter(s=>s!=null&&s!==!1).map(s=>s instanceof Node?s:String(s))),n}const Ns=(i,t="")=>{const e=document.createElement("span");return e.className="ico "+t,e.innerHTML=i,e},pe=(i,...t)=>i.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1).map(e=>e instanceof Node?e:String(e))),ct=i=>Math.round(i).toLocaleString("en-US"),Fe=i=>Math.round(i*100)+"%";function K_(){const i=document.getElementById("tip");let t=null;const e=()=>{t=null,i.classList.remove("on")},n=r=>{t=r,i.innerHTML=r.dataset.tip,i.classList.add("on");const a=r.getBoundingClientRect(),o=i.getBoundingClientRect();let l=a.left+a.width/2-o.width/2,c=a.top-o.height-10;c<8&&(c=a.bottom+10),c+o.height>innerHeight-8&&(c=Math.max(8,innerHeight-o.height-8)),l=Math.max(8,Math.min(innerWidth-o.width-8,l)),i.style.transform=`translate(${Math.round(l)}px, ${Math.round(c)}px)`},s=r=>r.target?.closest?.("[data-tip]")??null;document.addEventListener("pointerover",r=>{const a=s(r);a&&a!==t?n(a):a||e()}),document.addEventListener("focusin",r=>{const a=s(r);a&&a.matches(":focus-visible")&&n(a)}),document.addEventListener("focusout",e),document.addEventListener("pointerdown",r=>{r.pointerType!=="touch"&&e()}),setInterval(()=>{t&&!t.isConnected&&e()},300)}const Ke=i=>`<svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,jn={move:Ke('<path d="M3 10h13M11 5l5 5-5 5"/>'),assault:Ke('<path d="M2 5l5 5-5 5M8 5l5 5-5 5M14 5l4 5-4 5"/>'),sneak:Ke('<path d="M2 13c3-6 5 4 8-1s4 3 8-3"/><path d="M2 17h16" stroke-dasharray="1.5 3"/>'),raid:Ke('<path d="M11 2 5 11h5l-1 7 6-9h-5z"/>'),hold:Ke('<path d="M10 2l7 3v5c0 4-3 6.500-7 8-4-1.500-7-4-7-8V5z"/>'),ice:Ke('<path d="M10 2v16M3 6l14 8M17 6 3 14M10 5 8 3.500M10 5l2-1.500"/>'),solar:Ke('<path d="M3 5h14l1 9H2zM10 5v9M2.500 9.500h15M10 14v4M7 18h6"/>'),ridge:Ke('<path d="M1 16 7 6l3 5 3-4 6 9zM13 3v4"/>'),relay:Ke('<path d="M4 4a9 9 0 0 0 12 12M4 4l12 12M10 10l5-5M8 17l-2 2"/>'),hq:Ke('<path d="M2 16a8 8 0 0 1 16 0zM10 8V3l4 1.500L10 6"/>'),play:Ke('<path d="M6 4l10 6-10 6z" fill="currentColor"/>'),pause:Ke('<path d="M7 4v12M13 4v12" stroke-width="2.600"/>'),again:Ke('<path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4"/>'),menu:Ke('<path d="M3 6h14M3 10h14M3 14h14"/>'),eye:Ke('<path d="M1.500 10S4.500 4.500 10 4.500 18.500 10 18.500 10 15.500 15.500 10 15.500 1.500 10 1.500 10z"/><circle cx="10" cy="10" r="2.500"/>')},Mi=["Meridian","Karst"],Z_={hq:"Base",ice:"Ice well",solar:"Solar field",ridge:"Ridge lookout",relay:"Relay mast"},J_={move:"<b>Move</b><p>Drive at a steady pace. Stops to shoot if it meets the enemy, then carries on.</p>",assault:"<b>Assault</b><p>Flat out, guns first. Gets there soonest, but burns fuel, builds heat and throws a dust plume the enemy can see.</p>",sneak:"<b>Sneak</b><p>Slow, using low ground. Spotted from about 40% closer. Holds fire until found or in place.</p>",raid:"<b>Raid</b><p>Dash to an enemy site, wreck its machinery for two sols, then run home. Does not capture it.</p>",hold:"<b>Hold</b><p>Dig in here. Steadier aim, harder to hit, and the engine cools.</p>"},Dd={move:"Move",assault:"Assault",sneak:"Sneak",raid:"Raid",hold:"Hold"},Id=i=>!i||i.do==="hold"?"Holding":`${Dd[i.do]} to ${i.to}`,Yh=i=>[i.ice?`${i.ice} kg ice`:"",i.solar?`${i.solar} kWh`:"",i.claim?`+${i.claim} claim`:""].filter(Boolean).join(", "),Q_={easy:"The enemy plans one move at a time and has 20% less power.",normal:"Equal footing. The enemy compares several plans before it commits.",hard:"The enemy weighs dozens of plans against your likely replies, and has 15% more power."};function j_(i,t){const e=t===0;switch(i){case"base":return e?"Your rovers took Obsidian. Karst has nowhere left to go.":"Karst rovers took Halcyon.";case"ascent":return e?"Your rocket is fuelled and away. The survey data, and the claim, go home with it.":"The Karst rocket launched first. Their claim is filed.";case"rout":return e?"Karst has no rovers left to fight with.":"Your last rover is gone.";case"claim":return e?"Your claim lead is beyond their reach.":"Karst pulled too far ahead on claim.";case"time":return e?"The window closes with your claim ahead.":"The window closes with Karst ahead on claim.";default:return t==="draw"?"Level on claim and level on strength.":e?"Level on claim, but your rovers are in better shape.":"Level on claim, but theirs are in better shape."}}const Nd={cannon:"autocannon",rail:"railgun",missile:"missile",mortar:"mortar"};function tM(i,t){const e=n=>n.startsWith("M")?0:1;switch(i.k){case"kill":return{text:`${t(i.to)} destroyed by ${t(i.from)}`,side:e(i.from)};case"hit":return i.broke?{text:`${t(i.to)}: ${i.broke==="gun"?"gun damaged":i.broke==="wheels"?"wheels damaged":"radiator holed"}`,side:e(i.from)}:i.weapon==="rail"||i.weapon==="missile"?{text:`${Nd[i.weapon]} hits ${t(i.to)}, ${i.face} armor${i.pierced?"":" holds"}, ${Math.round(i.damage)} damage`,side:e(i.from)}:null;case"capture":return{text:`${i.site} taken by ${Mi[i.side]}`,side:i.side};case"wreck":return{text:`${i.site} sabotaged by ${Mi[i.side]}`,side:i.side};case"spotted":return i.side===0?{text:`${t(i.unit)} spotted`,side:0}:{text:`${t(i.unit)} has been seen`,side:1};case"overheat":return e(i.unit)===0?{text:`${t(i.unit)} overheating, power cut`,side:1}:null;case"dry":return e(i.unit)===0?{text:`${t(i.unit)} is out of fuel`,side:1}:{text:`${t(i.unit)} is out of fuel`,side:0};case"retreat":return{text:`${t(i.unit)} pulls back`,side:e(i.unit)===0?1:0};case"bogged":return e(i.unit)===0?{text:`${t(i.unit)} bogged, ${Math.round(i.slip*100)}% wheel slip`,side:1}:null;case"hqfall":return{text:`${Mi[i.side]} base has fallen`,side:i.side===0?1:0};default:return null}}class Kh{constructor(t){this.host=t}host;top=E("header",{class:"top"});fleet=E("section",{class:"fleet","aria-label":"Your rovers"});strip=E("section",{class:"strip","aria-label":"Orders"});base=E("section",{class:"panel base","aria-label":"Base"});commit=E("section",{class:"commit"});radio=E("p",{class:"radio",role:"status"});flow=E("div");outs={};sliders={};builds=E("div",{class:"builds"});stock=E("div",{class:"dim num"});rocketOut=E("output");mount(t){this.buildBase(),t.append(this.top,this.radio,this.fleet,this.base,this.strip,this.commit),this.refresh()}refresh(){Fl(this.top,this.host.match,()=>this.host.menu()),this.renderFleet(),this.renderStrip(),this.refreshBase(),this.refreshCommit(),this.refreshTags()}renderFleet(){const{match:t,orders:e,selected:n}=this.host;pe(this.fleet,sn(t,0).map(s=>{const r=ye(s.design),a=e.units[s.id],o=this.host.eta(s.id),l=o!==null&&o>43;return E("button",{class:"card","aria-pressed":String(n===s.id),onclick:()=>this.host.select(s.id),ondblclick:()=>this.host.select(s.id,!0),tip:eM(s)},E("div",{class:"row"},E("span",{class:"name"},`${s.id} ${s.design.name}`),s.supplied?null:E("span",{class:"warn cap"},"cut off")),E("div",{class:`order${a&&a.do!=="hold"?"":" none"}`},Id(a),o!==null?E("span",{class:l?"warn":"dim"},l?" (two sols)":` ${Math.round(o)} s`):null),E("div",{class:"bars"},E("div",null,"Hull",Zh(s.hp/s.maxHp)),E("div",null,s.design.drive==="methane"?"Fuel":"Charge",Zh(s.store/r.store))))}))}renderStrip(){const{selected:t,verb:e,readMode:n,match:s}=this.host,r=s.units.find(o=>o.id===t),a=n?"Click the site where you expect Karst to strike.":r?e==="hold"?`${r.id} will dig in where it stands.`:e==="raid"?`Click a Karst site for ${r.id} to sabotage.`:`Click a site to send ${r.id} there.`:"Pick a rover, then click a site.";pe(this.strip,E("div",{class:"hint"},a),r?E("div",{class:"verbs",role:"group","aria-label":"Order type"},Hi.map((o,l)=>E("button",{"aria-pressed":String(!n&&e===o),onclick:()=>this.host.setVerb(o),tip:J_[o]+`<p class="dim">Key ${l+1}</p>`},Ns(jn[o]),Dd[o]))):null)}renderCommit(){const{orders:t,readMode:e}=this.host;pe(this.commit,E("button",{class:"panel read","aria-pressed":String(e),onclick:()=>this.host.toggleRead(),tip:"<b>The Read</b><p>Name the site where you expect the enemy to go. If any Karst rover was ordered there, your rovers within 210 m of it shoot 30% more accurately. Karst is making the same guess about you.</p>"},E("span",null,t.read?"You expect them at":"Where will Karst strike?",E("small",null,"Guess right: 30% better aim there")),E("b",{class:t.read?"them":"warn"},t.read??(e?"click a site":"Guess"))),E("button",{class:"btn go",onclick:()=>this.host.execute()},`Play sol ${this.host.match.turn}`,E("small",null,this.host.enemyLine())))}refreshCommit(){this.renderCommit();const t=this.host.radio();this.radio.dataset.said!==t&&(this.radio.dataset.said=t,pe(this.radio,t?[E("b",{class:"them"},"Karst "),`“${t}”`]:[]))}buildBase(){const t=(n,s,r)=>{const a=E("input",{type:"range",min:0,max:100,step:5,"aria-label":s});return a.addEventListener("input",()=>{this.rebalance(n,+a.value),this.host.changed()}),this.sliders[n]=a,this.outs[n]=E("output"),E("label",{tip:r},s,a,this.outs[n])},e=E("input",{type:"range",min:0,max:100,step:5,"aria-label":"Methane sent to the rocket"});e.addEventListener("input",()=>{this.host.orders.ascent=+e.value,this.host.changed()}),this.sliders.ascent=e,pe(this.base,E("h2",null,"Halcyon Base",this.stock),this.flow,E("div",{class:"split"},t("fuel","Fuel",`<b>Power to fuel</b><p>Runs the electrolysis cell and the ice drills. <code>2 H₂O → 2 H₂ + O₂</code>, then <code>CO₂ + 4 H₂ → CH₄ + 2 H₂O</code>. One kg of methane costs 29.5 kWh and ${hc} kg of new ice.</p>`),t("build","Shop","<b>Power to the workshop</b><p>Makes parts for repairs, new rovers and solar panels, at 9 kWh each.</p>"),t("charge","Bank","<b>Power to the battery bank</b><p>Recharges your electric rovers after each battle. Holds 420 kWh. Fuel power that has no ice to work on ends up here too, at a loss.</p>")),E("div",{class:"sect"},E("div",{class:"cap",tip:`<b>Workshop</b><p>One job a sol, paid in parts when the sol ends. A solar array adds ${Pl} kWh every clear sol. You can have ${Ds} rovers at most.</p>`},"Build this sol"),this.builds,E("button",{class:"btn small gopen",onclick:()=>this.host.openGarage(),tip:"<b>Garage</b><p>Change the designs you can build. Rovers already in the field stay as they are.</p>"},"Open the Garage")),E("div",{class:"sect split"},E("label",{tip:`<b>Ascent rocket</b><p>Fill it with ${Be} kg of methane and it launches: you win at once. Its plumbing takes ${Ll} kg a sol at most, and every kilogram is one your rovers cannot burn. Both sides can see both rockets.</p>`},"Rocket",e,this.rocketOut)))}rebalance(t,e){const n=this.host.orders.power,s=["fuel","build","charge"].filter(l=>l!==t),r=100-e,a=n[s[0]]+n[s[1]],o=a>0?Math.round(r*n[s[0]]/a/5)*5:Math.round(r/10)*5;n[t]=e,n[s[0]]=o,n[s[1]]=r-o}refreshBase(){const{match:t,orders:e}=this.host,n=t.sides[0],s=t.dust[t.turn-1]??0,r=_d(t,0,s),a=Md(n.ice+r.ice,r,e.power);this.stock.textContent=`${ct(n.parts)} parts`,this.stock.title="";const o=(u,p,f)=>{const x=this.sliders[u];(document.activeElement!==x||+x.value!==p)&&(x.value=String(p)),x.style.setProperty("--p",p+"%"),this.outs[u]&&(this.outs[u].textContent=f)};o("fuel",e.power.fuel,`+${ct(a.methane)} kg CH₄`),o("build",e.power.build,`+${ct(a.parts)} parts`),o("charge",e.power.charge,`+${ct(a.bank)} kWh`),o("ascent",e.ascent,"");const l=Math.min(Ll,(n.ch4+a.methane)*e.ascent/100,Be-n.ascent);this.rocketOut.textContent=`+${ct(l)} kg`,this.flow.innerHTML=iM({power:r.gross,heat:r.heat-a.heatFree,iceIn:r.ice,ice:n.ice,made:a.methane,tank:n.ch4,bank:n.bank,limit:a.limit}),this.flow.dataset.tip=`<b>This sol at Halcyon</b><p>${ct(r.gross)} kWh comes in: a 1,150 kWh reactor plus sunlight, at ${Fe(vd(s))} strength through today's dust.</p><p>Heating the habitat takes ${ct(r.heat)} kWh. The Sabatier reaction gives off heat, which covers ${ct(a.heatFree)} of it for free.</p><p>${a.limit==="ice"?'<span class="warn">Ice is the bottleneck.</span> Take another ice well, or move power elsewhere.':a.limit==="power"?"Power is the bottleneck, not ice.":"The fuel plant is idle."}</p>`;const c=sn(t,0).length>=Ds,h=n.parts+a.parts,d=(u,p,f,x)=>{const m=f>h;return E("button",{class:m?"short":"","aria-pressed":String(e.build===u),tip:x,disabled:u!==null&&u!=="solar"&&c,onclick:()=>{e.build=u,this.host.changed()}},p,E("small",null,f?m?`${f}, ${Math.ceil(f-h)} short`:`${f} parts`:"save up"))};pe(this.builds,n.blueprints.map(u=>{const p=ye(u),f=mn[u.weapon];return d(u.name,u.name,is(u),`<b>${u.name}</b><p>${u.drive==="methane"?"Methane engine":"Battery-electric"}, ${ct(p.peakKw)} kW, ${(p.mass/1e3).toFixed(1)} t. ${f.name}: ${f.damage} damage out to ${f.range} m, beats ${f.pen} mm of armor. Front armor ${u.armorFront} mm.</p>`)}),d("solar","Solar array",Ia,`<b>Solar array</b><p>Adds ${Pl} kWh to every clear sol. Dust storms cut it like any other panel.</p>`),d(null,"Nothing",0,"<b>Save up</b><p>Keep the parts for repairs or something bigger next sol.</p>"))}refreshTags(){}}const Zh=i=>{const t=E("i");return t.style.width=`${Math.max(0,Math.min(1,i))*100}%`,i<.3&&(t.style.background="var(--them)"),E("div",{class:"bar"},t)};function eM(i){const t=ye(i.design),e=mn[i.design.weapon],n=[i.radiator<.99?`radiator ${Fe(i.radiator)}`:"",i.mobility<.99?`wheels ${Fe(i.mobility)}`:"",i.gun<.99?`gun ${Fe(i.gun)}`:""].filter(Boolean);return`<b>${i.id} ${i.design.name}</b><p>${e.name}, ${i.ammo} rounds, reaches ${e.range} m and beats ${e.pen} mm of armor.</p><p>${ct(t.peakKw)} kW ${i.design.drive==="methane"?"methane engine":"electric"}, ${(t.mass/1e3).toFixed(1)} t. Armor ${i.design.armorFront} mm front, ${i.design.armorSide} mm sides.</p>${n.length?`<p class="warn">Damaged: ${n.join(", ")}. Repairs fastest at base.</p>`:""}${i.supplied?"":'<p class="warn">Not next to a site joined to base, so it gets no fuel, ammo or repairs.</p>'}<p class="dim">Double-click to look closer. Tab picks the next one.</p>`}function nM(i,t){const e=Zt.find(a=>a.id===t),n=i.sites[t],s=wr(i,0).has(t),r=e.kind==="ridge"?`High ground. Sees ${e.sight} m, and rovers firing from it hit more often.`:e.kind==="relay"?"The most valuable claim, and it overhears where every enemy rover ends its sol.":e.kind==="hq"?"Lose this and lose the match.":"";return`<b>${e.id}</b><p>${Z_[e.kind]}${Yh(e)?`: ${Yh(e)} a sol`:""}. ${r}</p><p>${n.owner===null?"Unclaimed.":`Held by <span class="${n.owner===0?"us":"them"}">${Mi[n.owner]}</span>.`} ${n.wrecked>0?`<span class="warn">Sabotaged, back in ${n.wrecked} sol${n.wrecked>1?"s":""}.</span>`:""} ${n.owner===0&&!s?'<span class="warn">Cut off from base, so it sends nothing home.</span>':""}</p><p class="dim">Roads to ${e.links.join(", ")}</p>`}function Fl(i,t,e,n=Ld(t,0)){const[s,r]=[t.sides[0],t.sides[1]],a=s.claim-r.claim,o=Math.max(-1,Math.min(1,a/fi))*50,l=E("i");l.style.left=`${o<0?50+o:50}%`,l.style.width=`${Math.abs(o)}%`,l.style.background=a>=0?"var(--us)":"var(--them)";const c=Math.min(t.turn,t.maxTurns),h=Math.abs(a),d=h?Math.max(1,fi-h):0,u=h?`${a>0?"You lead":"Karst leads"} by ${h}, ${t.winner===null?`wins in ${d} more`:"match over"}`:`level, ${fi} ahead wins`;pe(i,E("div",{class:"left"},E("span",{class:"sol"},`Sol ${c} `,E("small",null,`of ${t.maxTurns}`)),E("span",{class:"dust",tip:`<b>Dust: today, tomorrow, the day after</b><p>Dust starves solar panels and shortens sight. Rovers can see ${ct(Ua(n.dust[0]))} m today, against ${ct(Ua(0))} m in clear air. Tomorrow's forecast is firm. The third is a guess.</p>`},["Now","+1","+2"].map((p,f)=>{const x=E("i");return x.style.height=`${n.dust[f]*100}%`,E("span",null,E("b",null,x),p)}))),E("div",{class:"tally",tip:`<b>Claim</b><p>Every working site you hold earns 1 claim a sol, and the Relay earns 3. Lead by ${fi} and you win at once. Otherwise the higher claim after sol ${t.maxTurns} wins.</p><p>You also win by taking Obsidian, by destroying every rover, or by fuelling your rocket with ${Be} kg of methane.</p>`},E("span",{class:"v us num"},String(s.claim)),E("div",{class:"rail"},l,E("i",{class:"mid"})),E("span",{class:"v them num"},String(r.claim)),E("div",{class:"rockets"},E("span",null,`Meridian, rocket ${Fe(s.ascent/Be)}`),E("span",{class:h>=fi*.5?a>0?"us":"warn":""},u),E("span",null,`Karst, rocket ${Fe(r.ascent/Be)}`))),E("div",{class:"right"},E("button",{class:"iconbtn","aria-label":"Menu",onclick:e},Ns(jn.menu))))}function iM(i){const t=i.made*.503,e=i.made*4.5,n=i.made*2.25,s=(o,l,c,h,d=!1)=>`<rect x="${o}" y="${l}" width="${c}" height="30" rx="2" fill="rgba(0,0,0,.3)" stroke="${d?"#eebb5c":"rgba(242,234,223,.35)"}"/><text x="${o+c/2}" y="${l+19}" text-anchor="middle">${h}</text>`,r=(o,l="rgba(242,234,223,.55)")=>`<path d="${o}" fill="none" stroke="${l}" stroke-width="1.4" marker-end="url(#ar)"/>`,a=(o,l,c,h="middle",d="lab")=>`<text x="${o}" y="${l}" text-anchor="${h}" class="${d}">${c}</text>`;return`<svg class="flow" viewBox="0 0 280 150" role="img" aria-label="Ice to methane">
  <defs><marker id="ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 6 3 0 6z" fill="rgba(242,234,223,.7)"/></marker></defs>
  ${a(0,12,"Power","start")}<text x="0" y="28">${ct(i.power)} kWh</text>
  ${a(140,12,"Heating")}<text x="140" y="28" text-anchor="middle">−${ct(i.heat)}</text>
  ${a(280,12,"Bank","end")}<text x="280" y="28" text-anchor="end">${ct(i.bank)} kWh</text>
  ${s(0,58,58,"Ice",i.limit==="ice")}${s(92,58,82,"Electrolysis",i.limit==="power")}${s(208,58,72,"Sabatier")}
  ${r("M58 73H90")}${r("M174 73H206")}
  ${r("M244 88V101H133V90","#a9cfe2")}
  ${r("M222 40V56")}
  ${a(74,67,ct(e/2))}${a(190,67,`H₂ ${t.toFixed(0)}`)}
  ${a(218,50,"CO₂","end")}
  ${a(188,113,`water back ${ct(n)} kg`)}
  ${a(0,104,`${ct(i.ice)} kg, +${ct(i.iceIn)}`,"start")}
  <path d="M0 124H280" stroke="rgba(242,234,223,.15)"/>
  ${a(0,143,"Methane tank","start")}<text x="280" y="143" text-anchor="end">${ct(i.tank)} kg <tspan fill="#b9cf9a">+${ct(i.made)}</tspan></text></svg>`}const sM=Array.from({length:156},(i,t)=>[(t%13-6)*14,(Math.floor(t/13)-2)*11]).sort((i,t)=>Math.hypot(i[0],i[1]<0?i[1]*2:i[1])-Math.hypot(t[0],t[1]<0?t[1]*2:t[1]));class rM{constructor(t){this.field=t;for(const e of Zt){const n=E("small"),s=E("div",{class:"tag site nn",onclick:()=>this.onSite(e.id),onpointerenter:()=>this.onHover(e.id),onpointerleave:()=>this.onHover(null)},E("div",{class:"in"},E("span",{class:"nm"},Ns(jn[e.kind]),e.id),n));this.root.append(s),this.sites.set(e.id,{el:s,note:n})}}field;root=document.getElementById("tags");sites=new Map;units=new Map;onSite=()=>{};onUnit=()=>{};onHover=()=>{};v=new k;hidden=!1;setNote(t,e){const n=this.sites.get(t).note;n.textContent!==e&&(n.textContent=e)}setTip(t,e){const n=this.sites.get(t).el;n.dataset.tip!==e&&(n.dataset.tip=e)}update(t,e,n,s){if(this.root.style.display=this.hidden?"none":"",this.hidden)return;const r=this.field.ground.terrain,a=innerWidth,o=innerHeight,l=[];let c=!1;const h=(u,p,f,x,m,g,v,y)=>{this.v.set(p,f,x);const M=t.position.distanceTo(this.v);this.v.project(t);const R=(-this.v.y*.5+.5)*o,S=this.v.z<1&&Math.abs(this.v.x)<1.05&&R>84&&R<o+30&&M<m;if(u.style.display=S?"":"none",S){const _={x:(this.v.x*.5+.5)*a,y:R,w:g,h:v},w=L=>l.some(C=>Math.abs(C.x-L.x)<(C.w+L.w)/2+2&&C.y>L.y-L.h-1&&C.y-C.h<L.y+1);if(y&&w(_)){const L=_.x,C=_.y;for(const[F,D]of sM)if(_.x=L+F,_.y=C+D,!w(_))break}l.push(_),u.style.transform=`translate(${_.x.toFixed(1)}px, ${_.y.toFixed(1)}px)`,u.style.zIndex=String(Math.max(1,3e3-Math.round(M)))}};for(const u of Zt){const p=this.sites.get(u.id),f=this.field.owners[u.id],x=`tag site ${f===0?"n0":f===1?"n1":"nn"}${n===u.id?" hover":""}`;p.el.className!==x&&(p.el.className=x),h(p.el,u.x,r.at(u.x,u.z)+(u.kind==="relay"?40:28),u.z,4200,34+u.id.length*8,42,!1)}const d=new Set;c=t.position.y-r.at(0,0)>480;for(const u of this.field.units.values()){if(!this.field.isVisible(u))continue;d.add(u.id);let p=this.units.get(u.id);if(!p){const m=E("i"),g=E("span"),v=E("div",{class:"tag unit",onclick:()=>this.onUnit(u.id)},E("div",{class:"in"},g,E("div",{class:"hp"},m)));this.root.append(v),p={el:v,hp:m,name:g},this.units.set(u.id,p)}const f=c&&u.id!==e?u.fixed?"Gun":u.id:this.label(u);p.name.textContent!==f&&(p.name.textContent=f),p.hp.style.width=`${Math.round(u.hp/u.maxHp*100)}%`;const x=`tag unit n${u.side}${e===u.id?" sel":""}${s.has(u.id)?" ghost":""}`;p.el.className!==x&&(p.el.className=x),h(p.el,u.x,r.at(u.x,u.z)+3.3*Xe,u.z,4200,16+f.length*7,27,!0)}for(const[u,p]of this.units)d.has(u)||(p.el.remove(),this.units.delete(u))}label(t){return t.fixed?"Base gun":`${t.id} ${t.design.name}`}}class aM{constructor(t){this.host=t}host;reel=E("section",{class:"panel reel","aria-label":"Battle playback"});feed=E("div",{class:"feed","aria-live":"polite"});gaugeBox=E("div",{class:"panel gauge"});gauge=E("canvas",{width:416,height:210});playBtn=E("button",{class:"iconbtn","aria-label":"Play or pause"});track=E("div",{class:"track",role:"slider","aria-label":"Battle time",tabindex:0});done=E("div",{class:"done"});head=E("div",{class:"head"});right=E("div",{style:"display:flex;gap:8px;align-items:center"});lines=[];wasPlaying=null;mount(t){const e=this.host.field.battle;this.gaugeBox.append(this.gauge);const n=e.events.filter(r=>r.k==="kill"||r.k==="capture"||r.k==="wreck"||r.k==="hit"&&r.damage>4).map(r=>{const a=r.k==="capture"||r.k==="wreck"?r.side:r.from.startsWith("M")?0:1,o=E("div",{class:`ev s${a}`});return o.style.left=`${r.t/e.duration*100}%`,o.style.height=r.k==="kill"?"13px":r.k==="capture"||r.k==="wreck"?"9px":"4px",o});pe(this.track,n,this.done,this.head);const s=r=>{const a=this.track.getBoundingClientRect();this.clearFeed(),this.host.field.seek(Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*e.duration)};this.track.addEventListener("pointerdown",r=>{this.track.setPointerCapture(r.pointerId);const a=this.host.field.playing;this.host.field.playing=!1,s(r);const o=c=>s(c),l=()=>{this.track.removeEventListener("pointermove",o),this.host.field.playing=a&&this.host.field.time<e.duration};this.track.addEventListener("pointermove",o),this.track.addEventListener("pointerup",l,{once:!0})}),this.track.addEventListener("keydown",r=>{const a=r.key==="ArrowLeft"?-2:r.key==="ArrowRight"?2:0;a&&(r.stopPropagation(),this.clearFeed(),this.host.field.seek(this.host.field.time+a))}),this.playBtn.addEventListener("click",()=>this.toggle()),this.renderRight(),pe(this.reel,this.playBtn,this.track,this.right),t.append(this.feed,this.gaugeBox,this.reel),this.update()}renderRight(){const t=this.host.field;pe(this.right,E("div",{class:"seg",role:"group","aria-label":"Speed"},[.5,1,2].map(e=>E("button",{"aria-pressed":String(t.speed===e),onclick:()=>{t.speed=e,this.renderRight()}},e===.5?"½×":`${e}×`))),E("button",{class:"btn small","aria-pressed":String(this.host.auto),tip:"<b>Camera</b><p>Auto follows the action. Drag the view at any time to take over, and press this to hand it back.</p>",onclick:()=>this.host.setAuto(!this.host.auto)},Ns(jn.eye),this.host.auto?" Auto":" Free"),E("button",{class:"btn small go",onclick:()=>this.host.finish()},"Report"))}refresh(){this.renderRight()}toggle(){const t=this.host.field;t.battle&&(!t.playing&&t.time>=t.battle.duration-.01&&(this.clearFeed(),t.seek(0)),t.playing=!t.playing)}say(t){const e=tM(t,s=>{const r=this.host.field.units.get(s);return r?r.fixed?"base gun":`${s} ${r.design.name}`:s});if(!e||!this.host.field.reveal&&(t.k==="retreat"||t.k==="dry")&&!this.seen(t.unit))return;const n=E("p",{class:e.side===0?"us":e.side===1?"them":""},e.text);for(this.feed.append(n),this.lines.push({el:n,until:this.host.field.time+9});this.lines.length>6;)this.lines.shift().el.remove()}seen(t){const e=this.host.field.units.get(t);return!!e&&this.host.field.isVisible(e)}clearFeed(){this.lines.forEach(t=>t.el.remove()),this.lines=[]}update(){const t=this.host.field,e=t.battle;if(!e)return;const n=`${t.time/e.duration*100}%`;for(this.done.style.width=n,this.head.style.left=n,this.wasPlaying!==t.playing&&(this.wasPlaying=t.playing,pe(this.playBtn,Ns(t.playing?jn.pause:t.time>=e.duration-.01?jn.again:jn.play)));this.lines.length&&this.lines[0].until<t.time;)this.lines.shift().el.remove();this.drawGauge(this.host.watched())}drawGauge(t){if(this.gaugeBox.style.display=t?"":"none",!t)return;const e=this.gauge.getContext("2d"),n=416;e.clearRect(0,0,n,210);const r=ye(t.design),a="#f2eadf",o="rgba(242,234,223,.4)",l="#f07c4e",c=(f,x=600)=>`${x} ${f}px Bahnschrift, "DIN Alternate", "Roboto Condensed", "Liberation Sans Narrow", "Arial Narrow", sans-serif`,h=(f,x,m,g,v,y,M)=>{const R=Math.PI*.8,S=Math.PI*2.2,_=L=>R+(S-R)*Math.max(0,Math.min(1.03,L));e.lineWidth=3,e.strokeStyle=o,e.beginPath(),e.arc(f,x,m,R,_(v)),e.stroke(),e.strokeStyle=l,e.lineWidth=6,e.beginPath(),e.arc(f,x,m-1.5,_(v),S),e.stroke(),e.lineWidth=2;for(let L=0;L<=10;L++){const C=_(L/10),F=L%2?6:12;e.strokeStyle=L/10>=v?l:a,e.beginPath(),e.moveTo(f+Math.cos(C)*(m-5),x+Math.sin(C)*(m-5)),e.lineTo(f+Math.cos(C)*(m-5-F),x+Math.sin(C)*(m-5-F)),e.stroke()}const w=_(g);e.strokeStyle=g>=v?l:a,e.lineWidth=4,e.beginPath(),e.moveTo(f-Math.cos(w)*10,x-Math.sin(w)*10),e.lineTo(f+Math.cos(w)*(m-14),x+Math.sin(w)*(m-14)),e.stroke(),e.textAlign="center",e.fillStyle=g>=v?l:a,e.font=c(27),e.fillText(y,f,x+m*.62),e.fillStyle="#b9aa9a",e.font=c(19,500),e.fillText(M,f,x+m*.62+22)};e.textAlign="left",e.fillStyle=t.side===0?"#a9cfe2":l,e.font=c(25),e.fillText(`${t.id} ${t.design.name}`,0,22),e.textAlign="right",e.fillStyle=t.slip>.3?"#eebb5c":"#b9aa9a",e.font=c(21,500),e.fillText(t.slip>.12?`wheel slip ${Math.round(t.slip*100)}%`:`${(t.speed*3.6).toFixed(0)} km/h, gear ${t.gear+1}`,n,22);const d=t.design.drive==="methane"?r.redline*1.12:r.redline*1.05;h(108,128,88,t.rpm/d,r.redline/d,String(Math.round(t.rpm/10)*10),"rpm");const u=215,p=r.tLimit*1.08;h(312,128,74,(t.tempK-u)/(p-u),(r.tLimit-u)/(p-u),`${Math.round(t.tempK-273)} °C`,t.hot?"power cut":"coolant")}}const Xn=(i,t,e="")=>E("div",{class:"kv"},E("span",null,i),E("span",{class:e},t));function _r(i,t,e,n){const s=E("div",{class:"seg",role:"group","aria-label":i}),r=()=>pe(s,t.map(([a,o,l])=>E("button",{"aria-pressed":String(e()===a),tip:l?`<b>${o}</b><p>${l}</p>`:void 0,onclick:()=>{n(a),r()}},o)));return r(),E("div",null,E("div",{class:"cap"},i),s)}const oM=()=>_r("Difficulty",["easy","normal","hard"].map(i=>[i,i[0].toUpperCase()+i.slice(1),Q_[i]]),()=>ce.difficulty,i=>ts({difficulty:i})),Ud=i=>_r("Graphics",[["shared","Shared GPU","For a graphics card that is also running a language model. Aims to stay under 500 MB of video memory."],["high","High","Sharper shadows, more rocks and dust. Takes a few hundred megabytes more."]],()=>ce.quality,t=>{ts({quality:t}),i(t)});function lM(i){return[E("div",{class:"shade"}),E("main",{class:"title"},E("h1",null,"Redline"),E("p",{class:"sub"},"Two expeditions, one crater, twelve sols. You both give orders at the same moment, and then you find out."),E("div",{class:"opts"},oM(),Ud(i.quality),i.options),E("div",{class:"acts"},i.canContinue?E("button",{class:"btn go",onclick:i.resume},i.canContinue):null,E("button",{class:`btn${i.canContinue?"":" go"}`,onclick:i.start},"New match"),i.extras,E("button",{class:"btn",onclick:i.help},"How to play")))]}function zs(...i){return E("div",{class:"veil"},E("div",{class:"sheet",role:"dialog","aria-modal":"true"},i))}function cM(i){return zs(E("h1",null,"How to play"),E("div",{class:"cols"},E("div",null,E("h2",null,"Each sol"),E("p",null,"Click a rover, choose an order, click a site. Set how the base spends its power. Then press Play. Karst has been planning at the same time, and both sets of orders run together for 45 seconds."),E("p",null,"You cannot steer once it starts. What you can do is guess well.")),E("div",null,E("h2",null,"Four ways to win"),E("ul",null,E("li",null,`Claim: hold sites. Lead by ${fi}, or be ahead when time runs out.`),E("li",null,`Rocket: pump ${Be} kg of methane into it and launch.`),E("li",null,"Base: take Obsidian, past its gun."),E("li",null,"Rout: destroy every enemy rover."))),E("div",null,E("h2",null,"What decides fights"),E("ul",null,E("li",null,"Armor is thick in front and thin on the sides. Come from two directions."),E("li",null,"Hills hide you. Press V to see what the selected rover can see."),E("li",null,"Fast rovers throw dust, and hot radiators glow. Both give you away."),E("li",null,"Rovers refuel only beside a site joined to your base by sites you hold."),E("li",null,"Storms blind everyone and starve solar panels."))),E("div",null,E("h2",null,"Controls"),E("ul",null,E("li",null,"Drag to orbit, right-drag or arrow keys to slide, wheel to zoom."),E("li",null,"Tab next rover. 1 to 5 choose an order. R names your Read. C sees the whole crater."),E("li",null,"Enter plays the sol. Space pauses a battle."),E("li",null,"Hover over almost anything for what it means.")))),E("div",{class:"foot"},E("button",{class:"btn go",onclick:i},"Got it")))}function hM(i){const t=E("button",{class:"btn small","aria-pressed":String(ce.showStats),onclick:()=>{ts({showStats:!ce.showStats}),t.textContent=ce.showStats?"Hide graphics load":"Show graphics load"}},ce.showStats?"Hide graphics load":"Show graphics load");return zs(E("h1",null,"Paused"),E("div",{class:"cols"},Ud(i.quality),E("div",null,E("div",{class:"cap"},"Video memory, triangles and frame time"),t)),E("p",{class:"dim"},"The match is saved at the start of every sol, so you can close the page and come back."),E("div",{class:"foot"},i.mind?E("button",{class:"btn",onclick:i.mind},"Karst's mind"):null,E("button",{class:"btn",onclick:i.commander},"Enemy commander"),E("button",{class:"btn",onclick:i.help},"How to play"),E("button",{class:"btn",onclick:i.quit},"Leave match"),E("button",{class:"btn go",onclick:i.close},"Back to it")))}function uM(i,t){const e=s=>{const r=i.units.find(a=>a.id===s)??t.battle?.units?.find(a=>a.id===s);return r?r.fixed?`${Mi[r.side]}'s base gun`:`${s} ${r.design.name}`:s},n=t.battle.events.flatMap(s=>{if(s.k!=="kill")return[];const r=i.units.find(o=>o.id===s.from)??t.battle?.units?.find(o=>o.id===s.from),a=s.to.startsWith("M");return[E("li",null,E("b",{class:a?"us":"them"},e(s.to)),` destroyed near ${mr(s.x,s.z).site.id} by ${e(s.from)}${r?`, ${Nd[r.design.weapon]}`:""}`)]});return n.length?E("ul",{class:"losses"},n):null}function dM(i,t){const e=i.sides[0].claim-i.sides[1].claim,n=fi-Math.abs(e),s=Math.max(1,Math.abs(t.claimGain[0]-t.claimGain[1]));if(i.winner!==null||n>s*2||Math.sign(e)!==Math.sign(t.claimGain[0]-t.claimGain[1]))return null;const r=Math.ceil(n/s);return E("p",{class:"alarm"},e<0?`Karst wins ${r<=1?"next sol":`in ${r} sols`} on claim unless you take land back. The Relay is worth 3 a sol, every other site 1.`:`You win ${r<=1?"next sol":`in ${r} sols`} on claim if you hold what you have.`)}function fM(i){const t=i.captured.filter(o=>o.side===0).map(o=>o.site),e=i.captured.filter(o=>o.side===1&&o.was===0).map(o=>o.site),n=i.lost[1].length,s=i.lost[0].length,r=[];if(n&&r.push(`${n} Karst rover${n>1?"s":""} destroyed`),s&&r.push(`${s} of yours lost`),t.length&&r.push(`${t.join(" and ")} taken`),e.length&&r.push(`${e.join(" and ")} lost`),!r.length)return i.battle.events.some(o=>o.k==="hit")?"Shots traded, nothing settled":"A quiet sol";const a=r.slice(0,3).join(", ");return a[0].toUpperCase()+a.slice(1)}function pM(i,t,e){const n=t.econ[0],s=t.readHit[0];return zs(E("h1",null,fM(t)),dM(i,t),uM(i,t),E("div",{class:"cols"},E("div",null,E("h2",null,`Claim after sol ${t.turn}`),Xn(Mi[0],`${i.sides[0].claim}  (+${t.claimGain[0]})`,"us"),Xn(Mi[1],`${i.sides[1].claim}  (+${t.claimGain[1]})`,"them"),Xn("Your rocket",Fe(i.sides[0].ascent/Be)),Xn("Their rocket",Fe(i.sides[1].ascent/Be))),E("div",null,E("h2",null,"Base"),Xn("Methane made",`${ct(n.methane)} kg`),Xn("Fuelling rovers",n.refuelled>=.5?`−${ct(n.refuelled)} kg`:"none"),n.toAscent?Xn("Into the rocket",`−${ct(n.toAscent)} kg`):null,Xn("Left in the tank",`${ct(i.sides[0].ch4)} kg`),Xn("Parts in store",ct(i.sides[0].parts)),Xn("Workshop",n.built==="solar"?"solar array added":n.built?`${n.built} rolled out`:t.orders[0].build?"not enough parts":"nothing ordered",n.built||!t.orders[0].build?"":"warn")),E("div",null,E("h2",null,"Your read"),E("p",{style:"margin:4px 0 8px"},t.orders[0].read?E("span",null,"You expected them at ",E("b",null,t.orders[0].read),s===null?". They stayed home.":s?". Right, and your aim was sharper there.":". They went elsewhere."):"You named no site this sol. Naming the right one makes your rovers near it shoot 30% better."))),e.mind,E("div",{class:"foot"},E("button",{class:"btn",onclick:e.again},"Watch again"),E("button",{class:"btn go",onclick:e.next},i.winner!==null?"See how it ended":`Plan sol ${i.turn}`)))}function mM(i,t,e){const n=i.winner,s=o=>t.reduce((l,c)=>l+c.lost[o===0?1:0].length,0),r=o=>{const l=t.filter(c=>c.readHit[o]!==null);return l.length?`${l.filter(c=>c.readHit[o]).length} of ${l.length}`:"none"},a=(o,l,c)=>E("tr",null,E("td",null,o),E("td",{class:"us num"},l),E("td",{class:"them num"},c));return zs(E("h1",null,n==="draw"?"A draw":n===0?"You hold the crater":"Karst holds the crater"),E("p",null,j_(i.reason,n)),E("div",{class:"cols"},gM(t),E("table",{style:"border-spacing:0 6px;width:100%"},E("tr",{class:"cap"},E("td"),E("td",null,Mi[0]),E("td",null,Mi[1])),a("Claim",String(i.sides[0].claim),String(i.sides[1].claim)),a("Rovers destroyed",String(s(0)),String(s(1))),a("Reads that were right",r(0),r(1)),a("Methane made",`${ct(t.reduce((o,l)=>o+l.econ[0].methane,0))} kg`,`${ct(t.reduce((o,l)=>o+l.econ[1].methane,0))} kg`),a("Rocket",Fe(i.sides[0].ascent/Be),Fe(i.sides[1].ascent/Be)))),E("div",{class:"foot"},E("button",{class:"btn",onclick:e.mind},"Karst's mind"),E("button",{class:"btn",onclick:e.again},"Watch the last battle"),E("button",{class:"btn",onclick:e.title},"Title"),E("button",{class:"btn go",onclick:e.fresh},"New match")))}function gM(i,t){const s=Math.max(1,i.length),r=[[0,0]];for(const f of i)r.push([r[r.length-1][0]+f.claimGain[0],r[r.length-1][1]+f.claimGain[1]]);const a=Math.max(10,...r.flat()),o=f=>30+f/s*350,l=f=>166-f/a*146,c=f=>r.map((x,m)=>`${m?"L":"M"}${o(m).toFixed(1)} ${l(x[f]).toFixed(1)}`).join(""),h=E("figure",{style:"margin:0"}),d=r[r.length-1];let u=l(d[0])+5,p=l(d[1])+5;if(Math.abs(u-p)<17){const f=(u+p)/2,x=d[0]>=d[1]?-8.5:8.5;u=f+x,p=f-x}return h.innerHTML=`<svg viewBox="0 0 420 190" width="100%" role="img" aria-label="Claim by sol">
    <g stroke="rgba(242,234,223,.14)">${[0,.5,1].map(f=>`<path d="M30 ${l(a*f)}H380"/>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="end">${[0,.5,1].map(f=>`<text x="24" y="${l(a*f)+4}">${Math.round(a*f)}</text>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="middle"><text x="${o(s)}" y="185">sol ${s}</text><text x="${o(0)}" y="185">start</text></g>
    <path d="${c(1)}" fill="none" stroke="#f07c4e" stroke-width="2.500"/><path d="${c(0)}" fill="none" stroke="#a9cfe2" stroke-width="2.500"/>
    <g font-size="16" font-weight="600"><text x="${o(s)+7}" y="${u}" fill="#a9cfe2">${d[0]}</text><text x="${o(s)+7}" y="${p}" fill="#f07c4e">${d[1]}</text></g></svg>`,h}class Ji extends Error{constructor(t,e){super(t),this.kind=e}kind}async function Fd(){try{const i=await fetch("api/engines",{signal:AbortSignal.timeout(6e3)});return i.ok?(await i.json()).engines:null}catch{return null}}async function kd(i,t,e){let n;try{if(n=await fetch("api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i),signal:t}),!n.ok||!n.body)throw new Ji(`The game's local server answered ${n.status}.`,"error");const s=n.body.pipeThrough(new TextDecoderStream).getReader();let r="";for(;;){const{value:a,done:o}=await s.read();r+=a??"";let l;for(;(l=r.indexOf(`
`))>=0;){const c=JSON.parse(r.slice(0,l));if(r=r.slice(l+1),c.done)return c.done;if(c.error)throw new Ji(c.error,c.kind??"error");e?.(c.tokens??0,!!c.thinking)}if(o)throw new Ji("The connection closed before the reply was complete.","error")}}catch(s){throw s instanceof Ji?s:t?.aborted?new Ji("Stopped.","stopped"):new Ji("The game's local server is not answering.","offline")}}const Lo=()=>({notes:[],radio:[]}),Us=["Meridian","Karst"];function xM(i,t,e){const n=Tn(e),s=Us[n],r=new Map(t.battle.units.map(h=>[h.id,`${h.id} ${h.design.name}`])),a=h=>t.battle.units.find(d=>d.id===h)?.side===e,o=(h,d=!1)=>i.notes.push({turn:t.turn,text:h,big:d});for(const h of t.battle.events)if(h.k==="kill"){const d=mr(h.x,h.z).site.id,u=t.battle.events.some(p=>p.k==="spotted"&&p.side===e&&p.unit===h.from&&p.t<=h.t);a(h.to)?o(u?`${s} rover ${r.get(h.from)??h.from} destroyed your ${r.get(h.to)} near ${d}`:`an unseen ${s} gun destroyed your ${r.get(h.to)} near ${d}`,!0):o(`your ${r.get(h.from)??h.from} destroyed ${s}'s ${r.get(h.to)} near ${d}`,!0)}else h.k==="capture"?h.side===e?o(h.was===n?`you took ${h.site} from ${s}`:`you claimed ${h.site}`,h.was===n):o(h.was===e?`${s} took ${h.site} from you`:`${s} claimed ${h.site}`,h.was===e):h.k==="wreck"&&o(h.side===e?`you sabotaged ${h.site}`:`${s} sabotaged your ${h.site}`,!0);const l=t.orders[e].read,c=t.readHit[e];l&&o(c===null?`you expected ${s} at ${l}, but nobody came`:c?`you expected ${s} at ${l} and you were right`:`you expected ${s} at ${l} and you were wrong`),t.dust>.7&&o("a dust storm blinded everyone")}function vM(i,t){const e=i.notes.filter(r=>r.turn>=t-2),n=i.notes.filter(r=>r.turn<t-2&&r.big).slice(-6),s=r=>{const a=new Map;for(const o of r)a.set(o.turn,[...a.get(o.turn)??[],o.text]);return[...a].map(([o,l])=>`Sol ${o}: ${l.slice(-7).join("; ")}.`)};return[...s(n),...s(e)]}function _M(i,t,e,n,s){const r=Us[Tn(e)],a=Us[e],o=i.notes.filter(m=>m.turn===t-1),l=(m,g=o)=>[...g].reverse().map(v=>({n:v,m:m.exec(v.text)})).find(v=>v.m),c=[],h=l(/rover (\S+ \S+) destroyed your (\S+ \S+) near (\w+)/),d=l(/destroyed \w+'s (\S+ \S+) near (\w+)/),u=l(/you took (\w+) from/),p=l(/took (\w+) from you/),f=l(/at (\w+) and you were right/);h&&c.push(`${h.m[2]} had a good crew, ${r}. We know it was ${h.m[1]}.`,`You will find ${h.m[3]} an expensive place to have won a fight.`);const x=l(/unseen \w+ gun destroyed your (\S+ \S+) near (\w+)/);if(x&&c.push(`We never saw what killed ${x.m[1]} at ${x.m[2]}. We will come and look.`),d&&c.push(`Your ${d.m[1]} is still smoking at ${d.m[2]}. Send someone for it, if you can spare them.`),u&&c.push(`${u.m[1]} has changed its transponder. Update your maps.`),p&&c.push(`Enjoy ${p.m[1]}. We left the heating on.`),f&&c.push(`We were expecting you at ${f.m[1]}. You were punctual.`),t>4){const m=l(/destroyed your (\S+ \S+) near (\w+)/,i.notes.filter(g=>g.turn<t-1));m&&c.push(`Sol ${m.n.turn}, ${m.m[2]}. We have not forgotten ${m.m[1]}.`)}return c.length||(t===1?c.push(`${a} to ${r}. There is ice enough here for one expedition. We counted.`,`Good evening, ${r}. Your lights are visible from our ridge.`):n>12?c.push("The survey office is already spelling our name.","You could still leave with your rovers."):n<-12?c.push("A long way ahead is a long way from home.","Count your methane before you count the crater."):c.push("Quiet sol. We do not trust it either.","Dust on the horizon. Yours or the weather?")),c[s(c.length)]}const kl=["You are courteous, exact and quietly menacing.","You are dry, tired and very experienced. You find war absurd.","You are proud and keep a ledger of every slight.","You are a geologist first. You are patient, and you talk about rock and time.","You are cheerful and reckless, and you enjoy a good opponent."],MM={hq:"base",ice:"ice well",solar:"solar field",ridge:"ridge, sees far",relay:"relay mast, reveals all enemy rovers"};function yM(i,t){const e=Us[i],n=Us[Tn(i)];return`You command ${e}, a Mars expedition fighting ${n} for a crater. ${t}
Both sides give secret orders, then both play out together for ${Na} seconds. That is one sol.
WIN BY: a claim lead of ${fi}, or most claim after the last sol; or ${Be} kg of methane in your rocket; or taking the enemy base; or destroying every enemy rover.
ORDERS for each rover:
move = drive to a site and capture it. assault = faster and aggressive, but hot, thirsty and dusty. sneak = slow and hard to see. raid = wreck an enemy site and run home, no capture. hold = dig in, best aim.
FACTS: Two rovers together beat one. Front armor is thick, sides are thin. Rovers refuel only at sites linked to your base through sites you hold. A site must be reached within ${Na} s to count this sol. An empty site only needs one rover.
ECONOMY: split spare power between fuel (methane from ice), build (parts for new rovers) and charge (electric rovers, railguns). rocket = percent of your methane pumped into the rocket.
EXPECT: name the site where you think ${n} will send rovers. If you are right, your rovers near it shoot 30% better.
SITES (claim per sol; links):
${Zt.map(s=>`${s.id}: ${MM[s.kind]}${s.ice?`, ${s.ice} ice`:""}${s.solar?`, ${s.solar} kWh`:""}, claim ${s.claim}; ${s.links.join(", ")}`).join(`
`)}
Your base is ${kn[i]}. The enemy base is ${kn[Tn(i)]}, and it has a gun.
Answer with one JSON object and nothing else.`}const Jh=(i,t)=>{const e=mr(i,t);return`${e.dist<70?"at":"near"} ${e.site.id}`},Qs=i=>`${Math.round(i*100)}%`;function SM(i){return Object.entries(i.units).map(([t,e])=>`${t} ${e.do}${e.to?" "+e.to:""}`).join(", ")}function wM(i,t,e,n){const s=i.side,r=Tn(s),a=Us[r],o=g=>Zt.filter(v=>i.sites[v.id].owner===g).map(v=>v.id+(i.sites[v.id].wrecked?" (sabotaged)":"")).join(", ")||"none",l=g=>g>.7?"storm":g>.35?"dusty":"clear",c=i.own.filter(g=>!g.fixed).map(g=>{const v=ye(g.design),y=[g.gun<.7&&"gun damaged",g.mobility<.7&&"wheels damaged",g.radiator<.7&&"radiator holed"].filter(Boolean),M=(e[g.id]??[]).slice(0,5).map(R=>`${R.site} ${R.seconds}s`).join(", ");return`${g.id} ${g.design.name} (${mn[g.design.weapon].name}) ${Jh(g.x,g.z)}, hull ${Qs(g.hp/g.maxHp)}, ${g.design.drive==="methane"?"fuel":"charge"} ${Qs(g.store/v.store)}${g.supplied?"":", CUT OFF"}${y.length?", "+y.join(", "):""}. Reaches: ${M||"nothing soon"}`}),h=i.enemies.map(g=>`${g.id} ${g.name} ${Jh(g.x,g.z)}, hull ${Qs(g.health)}${g.turn<i.turn-1?`, seen ${i.turn-g.turn} sols ago`:""}`),d=i.me,u=i.me.blueprints.map(g=>`${g.name} ${is(g)}`).concat(`solar ${Ia}`).join(", "),p=vM(t,i.turn),f=t.radio.filter(g=>g.from==="me").slice(-3).map(g=>`"${g.text}"`),x=[`SOL ${i.turn} of ${i.maxTurns}. Sky: ${l(i.dust[0])}, then ${l(i.dust[1])}.`,`CLAIM you ${d.claim}, ${a} ${i.enemyClaim}. ROCKET you ${Qs(d.ascent/Be)}, ${a} ${Qs(i.enemyAscent/Be)}.`,`YOU HOLD ${o(s)}. ${a.toUpperCase()} HOLDS ${o(r)}. EMPTY ${o(null)}.`,`STORES methane ${Math.round(d.ch4)} kg, ice ${Math.round(d.ice)} kg, parts ${Math.round(d.parts)}. Can build (parts needed): ${u}. Limit ${Ds} rovers.`,"YOUR ROVERS",...c,`${a.toUpperCase()} ROVERS YOU KNOW OF`,...h.length?h:["none seen"]];p.length&&x.push("WHAT HAS HAPPENED",...p),f.length&&x.push(`YOUR LAST RADIO MESSAGES (do not repeat yourself): ${f.join(" ")}`),n.length&&x.push("YOUR STAFF OFFERS (use, mix or ignore)",...n.map((g,v)=>`${"AB"[v]}: ${SM(g)}`));const m=i.own.filter(g=>!g.fixed).map(g=>g.id);return x.push(`Reply as JSON with these keys, in this order:
{"plan": "your idea this sol, one sentence", "expect": "a site", "why": "why you expect them there, a few words", "orders": {${m.map(g=>`"${g}": {"do": "${Hi.join("|")}", "to": "site"}`).slice(0,1).join("")}${m.length>1?`, ...one for each of ${m.join(", ")}`:""}}, "power": {"fuel": 40, "build": 45, "charge": 15}, "build": "name|solar|none", "rocket": 0, "radio": "one short message to ${a}, under 25 words${p.length?", about something that has happened":""}, giving nothing away"}`),x.join(`
`)}function bM(i){const t=Zt.map(a=>a.id),e=i.own.filter(a=>!a.fixed).map(a=>a.id),n=a=>({type:"object",properties:a,required:Object.keys(a),additionalProperties:!1}),s={type:"integer"},r={type:"string"};return n({plan:r,expect:{type:"string",enum:t},why:r,orders:n(Object.fromEntries(e.map(a=>[a,n({do:{type:"string",enum:Hi},to:{type:"string",enum:t}})]))),power:n({fuel:s,build:s,charge:s}),build:{type:"string",enum:[...i.me.blueprints.map(a=>a.name),"solar","none"]},rocket:s,radio:r})}function EM(i){let t=i.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi," ");const e=t.search(/<\/(think|thinking|reasoning)>/i);e>=0&&(t=t.slice(e));const n=[];let s=0,r=!1;for(let l=0;l<t.length;l++){const c=t[l];r?c==="\\"?l++:c==='"'&&(r=!1):c==='"'&&s?r=!0:c==="{"?(s||n.push(l),s++):c==="}"&&s&&s--}const a=l=>!!l&&typeof l=="object"&&!Array.isArray(l)&&Object.keys(l).length>0;let o=null;for(const l of n.slice(-6).reverse()){const c=TM(t.slice(l));if(a(c)){if(Object.keys(c).some(h=>/order|rover|unit/i.test(h)))return c;o??=c}}return o}function TM(i){let t=0;const e=Symbol("end"),n=()=>{for(;;){for(;t<i.length&&/[\s,;]/.test(i[t]);)t++;if(i.startsWith("//",t)||i[t]==="#")for(;t<i.length&&i[t]!==`
`;)t++;else if(i.startsWith("/*",t))t=i.indexOf("*/",t)<0?i.length:i.indexOf("*/",t)+2;else return}},s=()=>{const c=i[t++],h=c==="“"?"”":c==="‘"?"’":c;let d="";for(;t<i.length&&i[t]!==h;){if(i[t]==="\\"){const u=i[++t];u==="u"?(d+=String.fromCharCode(parseInt(i.slice(t+1,t+5),16)||32),t+=4):d+=u==="n"?`
`:u==="t"?"	":u??""}else d+=i[t];t++}return t++,d},r=c=>{let h="";for(;t<i.length&&!c.test(i[t]);)h+=i[t++];return h.trim()},a=c=>c==='"'||c==="'"||c==="“"||c==="‘"||c==="`",o=c=>{if(n(),t>=i.length||c>12)return e;if(i[t]==="{"){t++;const u={};for(;;){if(n(),t>=i.length)return u;if(i[t]==="}"||i[t]==="]")return t++,u;const p=t,f=a(i[t])?s():r(/[:=\s{}\[\],]/);for(;t<i.length&&/[\s:=>]/.test(i[t]);)t++;const x=o(c+1);if(x===e)return u;f&&f!=="__proto__"&&(u[f]=x),t===p&&t++}}if(i[t]==="["){t++;const u=[];for(;;){if(n(),t>=i.length)return u;if(i[t]==="]"||i[t]==="}")return i[t]==="]"&&t++,u;const p=t,f=o(c+1);if(f===e)return u;u.push(f),t===p&&t++}}if(a(i[t]))return s();const h=r(/[,}\]\n]/);if(/^(null|none|undefined)$/i.test(h))return null;if(/^true$/i.test(h))return!0;if(/^false$/i.test(h))return!1;const d=Number(h.replace(/%$/,""));return h!==""&&Number.isFinite(d)?d:h},l=o(0);return l===e?null:l}const AM=(i,t)=>{let e=Array.from({length:t.length+1},(n,s)=>s);for(let n=1;n<=i.length;n++){const s=[n];for(let r=1;r<=t.length;r++)s[r]=Math.min(e[r]+1,s[r-1]+1,e[r-1]+(i[n-1]===t[r-1]?0:1));e=s}return e[t.length]};function Po(i){if(typeof i!="string")return i;const t=i.toLowerCase().replace(/[^a-z ]/g," ").trim(),e=Zt.find(s=>s.id.toLowerCase()===t)??Zt.find(s=>new RegExp(`\\b${s.id}\\b`,"i").test(i));if(e)return e.id;const n=Zt.map(s=>({s,d:AM(t,s.id.toLowerCase())})).sort((s,r)=>s.d-r.d)[0];return n.d<=2&&t.length>=5?n.s.id:i}const RM={attack:"assault",charge:"assault",rush:"assault",capture:"move",go:"move",advance:"move",drive:"move",take:"move",claim:"move",travel:"move",defend:"hold",stay:"hold",wait:"hold",guard:"hold",dig:"hold",stop:"hold",stealth:"sneak",infiltrate:"sneak",sabotage:"raid",wreck:"raid",retreat:"move",withdraw:"move"},Qh=i=>{if(typeof i!="string")return i;const t=i.toLowerCase().trim();return Hi.includes(t)?t:RM[t]??Hi.find(e=>t.startsWith(e))??i},un=(i,...t)=>{for(const e of t)for(const n of Object.keys(i))if(n.toLowerCase().replace(/[^a-z]/g,"")===e)return i[n]},Do=(i,t)=>{i&&typeof i=="object"&&(i=Object.values(i).filter(n=>typeof n=="string").join(" "));const e=typeof i=="string"?i.replace(/\s+/g," ").trim():"";return e.length>t?e.slice(0,t).replace(/\s+\S*$/,"")+"…":e};function CM(i,t){const e=EM(t),n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},s=i.own.filter(p=>!p.fixed).map(p=>p.id),r=p=>s.find(f=>new RegExp(`(^|[^a-z0-9])${f}([^a-z0-9]|$)`,"i").test(p))??p,a={},o=(p,f)=>{if(typeof f=="string"){const x=f.trim().split(/[\s:]+/);a[r(p)]={do:Qh(x[0]),to:Po(x.slice(1).join(" "))}}else if(f&&typeof f=="object"){const x=f;a[r(p)]={do:Qh(un(x,"do","order","action","verb","type","command")),to:Po(un(x,"to","target","site","destination","location","where"))}}};let l=un(n,"orders","units","rovers","rover","moves","commands");if(l===void 0&&s.some(p=>p in n)&&(l=Object.fromEntries(s.filter(p=>p in n).map(p=>[p,n[p]]))),Array.isArray(l))for(const p of l)if(typeof p=="string"){const f=/^\W*([A-Za-z]\d+)\W+(.*)$/.exec(p);f&&o(f[1],f[2])}else p&&typeof p=="object"&&o(String(un(p,"id","unit","rover","name")??"?"),p);else if(l&&typeof l=="object")for(const[p,f]of Object.entries(l))o(p,f);let c=un(n,"expect","read","prediction","predict","expected"),h=un(n,"why","because","reason");c&&typeof c=="object"&&(h??=un(c,"why","reason","text"),c=un(c,"site","to","target","where"));const d=un(n,"build","construct","produce"),u=H_(i,{units:a,power:un(n,"power","energy")??void 0,read:c===void 0?void 0:Po(c),build:typeof d=="string"?/^(none|nothing|no|null)$/i.test(d.trim())?null:d.trim():d===void 0?void 0:null,ascent:un(n,"rocket","ascent")??void 0});return{found:e!==null,checked:u,missing:s.filter(p=>!(p in u.good.units)),plan:Do(un(n,"plan","intent","strategy","idea"),260),why:Do(h,180),radio:Do(un(n,"radio","message","radiomessage","taunt"),220).replace(/^["“]|["”]$/g,"")}}const Od=i=>!!i.model&&Object.keys(i.orders.units).length>0&&i.filled.length>=Object.keys(i.orders.units).length,Bd=(i,t)=>({turn:i,model:null,orders:t,plan:"",why:"",radio:"",filled:Object.keys(t.units),ownRead:!1,attempts:0,problems:[],checked:0,illegal:0,tokens:0,promptTokens:0,tps:0,ms:0,error:"",brief:"",reply:""});async function LM(i){const{view:t,staff:e}=i,n={...Bd(t.turn,e.best),model:i.who.model},s=Date.now(),r=s+i.timeoutMs,a=[{role:"system",content:yM(t.side,kl[i.temper%kl.length])},{role:"user",content:wM(t,i.memory,e.reach,i.advice?e.options:[])}];n.brief=a.map(u=>u.content).join(`

`);let o={units:{}},l=0,c=0,h=0;const d=()=>h?"You did not wait, so the built-in AI took over.":"It had not said a word when you moved on, so the built-in AI took over.";try{for(let u=1;u<=2;u++){if(i.signal?.aborted){n.error=d();break}const p=r-Date.now();if(p<1500){n.error||="It ran out of time.";break}n.attempts=u;let f;h=0;try{f=await i.ask({...i.who,messages:a,schema:bM(t),think:i.think,temperature:u===1?.7:.3,maxTokens:i.think?4e3:1800,timeoutMs:p,seed:i.seed},i.signal,(v,y)=>{h=v,i.progress?.(v,y,u)})}catch(v){if(n.tokens+=h,n.error=i.signal?.aborted?d():v instanceof Error?v.message:String(v),v instanceof Ji&&v.kind!=="error")break;continue}n.tokens+=f.tokens,n.promptTokens=f.promptTokens||n.promptTokens,l+=f.tps*f.tokens,c+=f.tokens,n.reply+=(n.reply?`

--- second try ---
`:"")+(f.text||"(nothing)");const x=CM(t,f.text);n.checked+=x.checked.checked,n.illegal+=x.checked.problems.length,o={...o,...x.checked.good,units:{...o.units,...x.checked.good.units}},n.plan=x.plan||n.plan,n.why=x.why||n.why,n.radio=x.radio||n.radio;const m=t.own.filter(v=>!v.fixed&&!(v.id in o.units)).map(v=>v.id),g=x.checked.problems.map(v=>`${v.path}: ${v.message}`);if(!x.found)g.push("There was no JSON object in your reply.");else if(m.length){const v=m.filter(y=>!x.checked.problems.some(M=>M.path===y));v.length&&g.push(`No order for ${v.join(", ")}.`)}if(n.problems.push(...g),n.error="",!g.length)break;u===1&&(a.push({role:"assistant",content:f.text.slice(0,2500)||"(empty)"}),a.push({role:"user",content:`Some of that could not be carried out:
${g.slice(0,8).join(`
`)}
Send the whole JSON object again, corrected. JSON only.`}))}}catch(u){n.error=u instanceof Error?u.message:String(u)}return n.orders=G_(o,e.best),n.filled=Object.keys(n.orders.units).filter(u=>!(u in o.units)),n.ownRead=!!o.read,n.ownRadio=!!n.radio,i.advice&&(n.ownIdeas=Object.entries(o.units).filter(([u,p])=>!e.options.some(f=>f.units[u]?.do===p.do&&(f.units[u]?.to===p.to||p.do==="hold"))).map(([u])=>u)),n.tps=c?l/c:0,n.ms=Date.now()-s,n}const PM={ollama:"Start the Ollama app, or run “ollama serve”.",lmstudio:"In LM Studio, open the Developer tab and switch the server on.",llamacpp:"Start llama-server with your model. It uses port 8080 unless told otherwise."},jh=()=>ce.commander?ce.commander.model:"Built-in AI";function DM(i){const t=E("span",{class:"dim"}),e=E("b",null,jh());return{el:E("div",null,E("div",{class:"cap"},"Enemy commander"),E("button",{class:"who",onclick:i},e,t)),look:async()=>{e.textContent=jh(),t.textContent="Looking for local models";const a=(await Fd())?.filter(c=>c.up)??[],o=a.reduce((c,h)=>c+h.models.length,0),l=ce.commander;if(l){const c=a.some(h=>h.id===l.engine&&h.models.some(d=>d.id===l.model));t.textContent=c?`ready on ${l.name}`:`not found on ${l.name}. The built-in AI will stand in.`,t.className=c?"dim":"warn"}else t.textContent=o?`${o} local model${o>1?"s":""} found. Choose one.`:"No local model running",t.className=o?"good":"dim"}}}function tu(i){const t=E("div",{class:"engines"}),e=E("p",{class:"dim",role:"status"});let n=null;const s=d=>{n?.abort(),ts({commander:d}),l(),d?r():e.textContent="The built-in AI needs no model and no graphics memory."},r=async()=>{const d=ce.commander;n=new AbortController;const u=n;e.textContent=`Calling ${d.model}. The first call can take a minute while it loads.`;try{const p=await kd({engine:d.engine,model:d.model,think:!1,maxTokens:400,timeoutMs:18e4,messages:[{role:"user",content:"You are a rival Mars expedition commander. Greet me over the radio in one short sentence."}]},u.signal);if(ce.commander?.model!==d.model)return;const f=p.text.replace(/<think>[\s\S]*?<\/think>/g,"").trim().slice(0,200);pe(e,E("span",{class:"them"},`“${f||"(silence)"}”`),` Answered in ${(p.ms/1e3).toFixed(1)} s, ${p.tps.toFixed(0)} tokens a second.`)}catch(p){u.signal.aborted||pe(e,E("span",{class:"warn"},p.message)," You can still play. The built-in AI covers for a model that does not answer.")}};let a;const o=(d,u,p,f)=>E("button",{class:"model","aria-pressed":String(d),onclick:f},E("b",null,u),E("span",{class:"dim"},p)),l=()=>{const d=ce.commander;pe(t,E("div",null,E("h2",null,"No model"),o(!d,"Built-in AI","plays forward its own battles",()=>s(null))),a===void 0?E("p",{class:"dim"},"Looking for Ollama, LM Studio and llama.cpp on this computer."):a===null?E("p",{class:"warn"},"The game's local server is not answering. Start Redline with “npm start” and open the address it prints."):a.map(u=>E("div",null,E("h2",null,u.name," ",E("small",{class:"dim"},u.up?`port ${u.port}`:u.why)),u.up?u.models.length?u.models.map(p=>o(d?.engine===u.id&&d.model===p.id,p.id,[p.params,p.size,p.loaded?"loaded":""].filter(Boolean).join(", "),()=>s({engine:u.id,name:u.name,model:p.id}))):E("p",{class:"dim"},"Running, but it has no chat models yet."):E("p",{class:"dim"},PM[u.id]))))},c=async()=>{a=void 0,l(),a=await Fd(),l()};c();const h=(d,u,p,f,x)=>_r(u,[["off",p],["on",f,x]],()=>ce[d]?"on":"off",m=>ts({[d]:m==="on"}));return zs(E("h1",null,"Who commands Karst?"),E("p",null,"A language model on your own computer can plan every enemy move, guess yours, and talk to you by radio. Nothing leaves this machine."),t,e,E("div",{class:"title-opts"},h("advice","Staff advice","Alone","Two ideas","The model is shown the built-in AI’s two best plans and may use, mix or ignore them. Helps small models put up a fight."),h("think","Thinking models","Answer at once","Think first","Models that can reason aloud do so before answering. Better plans, often several minutes a sol."),_r("Give up after",[["1","1 min"],["3","3 min"],["10","10 min"]],()=>String(ce.patience),d=>ts({patience:+d}))),E("div",{class:"foot"},E("button",{class:"btn",onclick:()=>{c()}},"Look again"),E("button",{class:"btn go",onclick:()=>{n?.abort(),i()}},"Done")))}const IM=(i,t)=>{const e=new Map;for(const[n,s]of Object.entries(i.units))s.do!=="hold"&&s.to&&t.battle.units.some(r=>r.id===n)&&e.set(s.to,[...e.get(s.to)??[],n]);return[...e].sort((n,s)=>s[1].length-n[1].length)};function NM(i,t,e,n){const s=Od(t),r=!!t.model&&!t.ownRead,a=s&&!t.ownRead&&!t.ownRadio&&!t.plan,o=IM(i.orders[0],i),l=i.readHit[1],c=i.orders[1].read,h=Object.entries(i.orders[1].units).filter(([u])=>i.battle.units.some(p=>p.id===u)),d=l===null?"You sent nobody out.":l?`${r?"The built-in AI":"It"} read you correctly, and Karst shot better for it.`:`${r?"The built-in AI":"It"} guessed wrong.`;return E("section",{class:"mind"},E("div",{class:"mindhead"},E("h2",null,"Karst's mind"),E("span",{class:"dim"},t.model??"built-in AI",t.model&&t.ms?`, ${(t.ms/1e3).toFixed(0)} s, ${ct(t.tokens)} tokens${t.tps?`, ${t.tps.toFixed(0)} a second`:", never finished"}`:"")),s?E("div",{class:"alarm"},E("b",null,a?`${t.model} played no part in this sol. `:`None of ${t.model}’s orders could be used. `),a?t.error||"It answered, but nothing in the reply could be used.":t.error,a?" Everything below is the built-in AI’s work.":" The built-in AI commanded every rover.",n&&n.failed>1?E("div",{class:"gacts"},E("span",null,`That is ${n.failed} sols in a row.`),E("button",{class:"btn small",onclick:n.open},"Choose another commander")):null):null,t.radio?E("p",{class:"said"},`“${t.radio}”`,t.model&&t.ownRadio===!1?E("small",{class:"dim"}," Stock message. The model sent none."):null):null,E("div",{class:"versus"},E("div",null,E("div",{class:"cap"},r?"The built-in AI expected you at":"It expected you at"),E("p",{class:"big them"},c??"nowhere in particular"),t.why&&t.ownRead?E("p",{class:"dim"},t.why):null),E("div",null,E("div",{class:"cap"},"You went to"),E("p",{class:"big us"},o.length?o.map(([u])=>u).join(", "):"nowhere"),E("p",{class:l?"warn":"dim"},d)),E("div",null,E("div",{class:"cap"},s&&!t.plan?"The built-in AI’s plan":"Its plan"),t.plan?E("p",null,t.plan):null,s&&t.plan?E("div",{class:"cap"},"What the built-in AI ordered"):null,E("ul",{class:"plain"},h.map(([u,p])=>E("li",null,E("b",null,u)," ",Id(p),s?"":t.model&&t.filled.includes(u)?E("span",{class:"dim",tip:"The model gave no usable order for this rover, so the built-in AI did."}," (built-in AI)"):t.ownIdeas?.includes(u)?E("span",{class:"them",tip:"This differs from both plans its staff offered."}," (its own idea)"):""))))),t.model&&!s&&(t.error||t.illegal)?E("p",{class:"warn"},[t.error,t.illegal?`${t.illegal} of its ${t.checked} orders broke the rules${t.attempts>1?", and it was asked again":""}.`:""].filter(Boolean).join(" ")):null,e?E("button",{class:"btn small",onclick:e},t.model?"Read its briefing and reply":"Earlier sols"):null)}const UM=i=>{try{return JSON.stringify(JSON.parse(i),null,2)}catch{return i}};function FM(i,t,e){const n=i.some(u=>u.model),s=u=>t.filter(p=>p.readHit[1]!==null&&(i.find(f=>f.turn===p.turn)?.ownRead??!1)===u),r=u=>`${u.filter(p=>p.readHit[1]).length} of ${u.length} sols (${Fe(u.filter(p=>p.readHit[1]).length/u.length)})`,a=s(!0),o=s(!1),l=E("div"),c=u=>pe(l,u.plan?E("p",null,u.plan):null,u.radio?E("p",{class:"said"},`“${u.radio}”`,u.model&&u.ownRadio===!1?E("small",{class:"dim"}," Stock message. The model sent none."):null):null,u.model?[u.problems.length?E("div",null,E("h2",null,"What had to be corrected"),E("ul",{class:"plain"},[...new Set(u.problems)].map(p=>E("li",null,p)))):null,E("div",{class:"talk"},E("div",null,E("h2",null,"What it was told"),E("pre",null,u.brief)),E("div",null,E("h2",null,"What it answered"),E("pre",null,UM(u.reply)||u.error||"(nothing)")))]:E("p",{class:"dim"},"The built-in AI planned this one by playing its options forward. It has no words to show.")),h=i[i.length-1];h&&c(h);let d=h?.turn??1;return zs(E("h1",null,"Karst's mind, sol by sol"),E("p",{class:"dim"},[a.length?`The model has read you correctly on ${r(a)}.`:"",o.length?`${n?"When it named no site, the built-in AI guessed for it and was right":"It has read you correctly"} on ${r(o)}.`:""].filter(Boolean).join(" ")||"No predictions to judge yet."),_r("Sol",i.map(u=>[String(u.turn),String(u.turn)]),()=>String(d),u=>{d=+u;const p=i.find(f=>f.turn===d);p&&c(p)}),l,E("div",{class:"foot"},E("button",{class:"btn go",onclick:e},"Back")))}function kM(i){const t=E("p",{class:"num",role:"status"},i.status()),e=E("div",{class:"veil clear"},E("div",{class:"sheet small",role:"dialog"},E("h1",null,`${i.model} is still planning`),t,E("p",{class:"dim"},"The battle starts as soon as it answers. The picture is running slowly so the model gets the graphics card."),E("div",{class:"foot"},E("button",{class:"btn",onclick:i.giveUp},"Let the built-in AI take this sol"),E("button",{class:"btn go",onclick:i.back},"Keep planning")))),n=setInterval(()=>e.isConnected?t.textContent=i.status():clearInterval(n),500);return e}const $e=[.46,.46,.47],Mr=[.13,.13,.135],Qn=[.27,.262,.25],eu=[.5,.13,.05],OM=[.62,.25,.09],xa=[.62,.61,.58],nu=[.6,.38,.1],iu={1:[0],2:[0,1],3:[0,2,1],4:[0,3,1,2],5:[0,1,4,2,3],6:[0,4,2,5,1,3]},gi=Math.PI*2,pc=()=>{const i=[],t=[];return{lit:(s=ni,r=.35)=>{const a=Is({uHeat:{value:0},uLamp:{value:2}},{side:s,metalness:r,roughness:.5});return i.push(a),a},mesh:(s,r)=>{const a=new Gi;s(a);const o=a.geometry();t.push(o);const l=new ie(o,r);return l.castShadow=l.receiveShadow=!0,l},mats:i,geos:t,dispose:()=>[...i,...t].forEach(s=>s.dispose())}},On=(i,t,e)=>new k(i,t,e);function BM(i){const{lit:t,mesh:e,mats:n,dispose:s}=pc(),r=i.bore/1e3,a=i.stroke/1e3,o=i.cylinders,l=a/2,c=a*1.72,h=r*1.28,d=r*.42,u=a/(i.compression-1),p=l+c+d,f=p+u,x=h*o,m=z=>(z-(o-1)/2)*h,g=iu[o]??iu[4],v=z=>-g[z]*2*gi/o,y=new an,M=t(),R=t(Je);y.add(e(z=>{const O=p-a-d-r*.12,V=r*.1;for(let H=0;H<o;H++){z.add(new zn(r/2,r/2,f-O,26,1,!0,Math.PI/2,Math.PI),xa,m(H),(f+O)/2,0);for(const q of[1,-1])z.box(V,f-O,.004,eu,m(H)+q*(r/2+V/2),(f+O)/2,.001)}z.box(x+r*.3,f-O,r*.22,Qn,0,(f+O)/2,-r*.66);for(const H of[1,-1])z.box(r*.1,f-O,r*.62,Qn,H*(x/2+r*.1),(f+O)/2,-r*.34);z.add(new zn(l*1.75+r*.1,l*1.75+r*.1,x+r*.3,22,1,!0,Math.PI,Math.PI),Qn,0,0,0,0,0,-Math.PI/2);for(let H=0;H<=o;H++)z.box(r*.1,O+l*.9,r*.5,Qn,(H-o/2)*h,(O-l*.9)/2+l*.45,-r*.42);z.box(x+r*.3,r*.34,r*.62,Qn,0,f+r*.18,-r*.42),z.box(x+r*.3,r*.34,.004,eu,0,f+r*.18,-r*.108);for(let H=0;H<o;H++)z.tube(r*.05,r*.05,r*.62,[.75,.75,.72],m(H),f+r*.28,-r*.06,"y",10),z.tube(r*.018,r*.018,r*.06,$e,m(H),f-r*.02,-r*.06,"y",6);z.tube(r*.1,r*.1,x+r*.2,Mr,0,f+r*.78,-r*.24,"x",14),z.tube(l*1.75,l*1.75,r*.16,$e,x/2+r*.34,0,0,"x",36)},R));const S=e(z=>{for(let O=0;O<=o;O++)z.tube(r*.24,r*.24,h*.34,$e,(O-o/2)*h,0,0,"x",18);for(let O=0;O<o;O++){const V=v(O);z.push(m(O),0,0,V,0,0),z.tube(r*.2,r*.2,h*.4,xa,0,l,0,"x",18);for(const H of[1,-1])z.box(h*.13,l+r*.5,r*.42,$e,H*h*.265,l/2,0),z.tube(l*.95,l*.95,h*.13,$e,H*h*.265,-l*.42,0,"x",20);z.pop()}},M);y.add(S);const _=t(ni,.45),w=e(z=>{z.tube(r*.488,r*.488,d+r*.2,xa,0,d/2-r*.1,0,"y",30);for(const O of[.12,.2,.3])z.tube(r*.494,r*.494,r*.028,Mr,0,d-r*O,0,"y",30);z.tube(r*.1,r*.1,r*.9,$e,0,0,0,"z",14)},_).geometry,L=e(z=>{z.box(r*.12,c-r*.44,r*.24,$e,0,c/2,0),z.tube(r*.3,r*.3,r*.24,$e,0,0,0,"x",20),z.tube(r*.18,r*.18,r*.24,$e,0,c,0,"x",18)},M).geometry,C=e(z=>{z.tube(r*.16,r*.16,r*.03,$e,0,0,0,"y",16),z.tube(r*.03,r*.03,r*.72,$e,0,r*.36,0,"y",8)},M).geometry,F=new zn(r*.485,r*.485,1,24),D=Array.from({length:o},(z,O)=>{const V=new ie(w,_),H=new ie(L,M),q=new ie(C,M),tt=new ie(C,M),pt=new Ba({transparent:!0,depthWrite:!1});n.push(pt);const It=new ie(F,pt);for(const K of[V,H,q,tt])K.castShadow=!0;return y.add(V,H,q,tt,It),{p:V,r:H,vi:q,vo:tt,gas:It,mat:pt}}),N=z=>{S.rotation.x=z,D.forEach((O,V)=>{const H=z+v(V),q=Math.cos(H)*l,tt=Math.sin(H)*l,pt=q+Math.sqrt(c*c-tt*tt);O.p.position.set(m(V),pt,0),O.r.position.set(m(V),q,tt),O.r.rotation.x=Math.atan2(-tt,pt-q);const It=Math.max(.001,f-pt-d);O.gas.position.set(m(V),f-It/2,-.001),O.gas.scale.y=It;const K=(H%(2*gi)+2*gi)%(2*gi)/Math.PI,rt=ot=>Math.max(0,Math.sin((K-ot)*Math.PI))*(K>=ot&&K<ot+1?1:0)*r*.17;if(O.vo.position.set(m(V)+r*.25,f-r*.015-rt(1),-r*.14),O.vi.position.set(m(V)-r*.25,f-r*.015-rt(2),-r*.14),K<1){const ot=Math.exp(-K*2.6);O.mat.color.setRGB(.5+9*ot,.16+3.4*ot,.05+.7*ot),O.mat.opacity=.35+.5*ot}else if(K<2)O.mat.color.setRGB(.3,.2,.15),O.mat.opacity=.32;else{const ot=K<3?0:K-3;O.mat.color.setRGB(.12+.1*ot,.34+.3*ot,.6+.5*ot),O.mat.opacity=.28+.4*ot}})};N(0);const P=m(0),A=f+r*.9;return{group:y,turn:N,dispose:()=>{s(),F.dispose()},size:Math.max(x/2+r*.5,(f+l*2)*.75),mid:On(0,(A-l*1.8)/2,0),callouts:[{text:`bore ${i.bore} mm`,at:On(P,f+r*.62,r*.1)},{text:`stroke ${i.stroke} mm`,at:On(-x/2-r*.42,p-a/2,0)},{text:`gap at the top ${(u*1e3).toFixed(1)} mm`,at:On(m(o-1)+r*.62,f-u/2,0)}]}}function zM(i){const{lit:t,mesh:e,dispose:n}=pc(),s=Math.cbrt(i.motorKw/90),r=.19*s,a=.34*s,o=24,l=new an,c=t(Je);l.add(e(d=>{d.add(new zn(r*1.32,r*1.32,a*1.3,40,1,!0,Math.PI,Math.PI),Qn,0,0,0,0,0,-Math.PI/2);for(let u=0;u<o/2;u++){const p=Math.PI/2+(u+.5)/o*gi;d.push(0,0,0,p-Math.PI/2,0,0),d.box(a,r*.24,r*.09,Mr,0,0,-r*1.16),d.pop();const f=(u+1)/o*gi;d.push(0,0,0,f,0,0),d.box(a*1.16,r*.17,r*.2,OM,0,0,-r*1.14),d.pop()}for(const u of[1,-1])d.tube(r*.3,r*.3,a*.12,Qn,u*a*.74,0,0,"x",20);d.box(a*1.2,r*.5,r*1.5,Mr,0,r*1.75,-r*.3);for(const u of[-1,0,1])d.strut([u*a*.3,r*1.5,r*.1],[u*a*.3,r*1.1,-r*.5],r*.05,[.8,.28,.03],8)},c));const h=e(d=>{d.tube(r*.17,r*.17,a*2,$e,0,0,0,"x",18),d.tube(r*.9,r*.9,a,Qn,0,0,0,"x",40);for(let u=0;u<8;u++)d.push(0,0,0,u/8*gi,0,0),d.box(a*.98,r*.1,r*.5,u%2?[.5,.1,.04]:[.12,.28,.4],0,r*.92,0),d.pop()},t());return l.add(h),{group:l,dispose:n,size:Math.max(a*1.25,r*2.2),mid:On(0,r*.45,0),turn:d=>{h.rotation.x=d},callouts:[{text:`${i.motorKw} kW motor`,at:On(-a*.9,-r*.6,r*.6)},{text:"copper windings",at:On(a*.85,r*1.1,-r*.4)},{text:"inverter",at:On(0,r*2.15,r*.3)}]}}function HM(i){const{lit:t,mesh:e,dispose:n}=pc(),s=.3,r=.1,a=.062,o=i.gears.length,l=.0062,c=new an,h=t(ni,.5),d=t(Je),u=(L,C,F,D,N=a)=>{const P=Math.max(9,Math.round(gi*C/(l*Math.PI)));L.tube(C-l,C-l,N,D,F,0,0,"x",40);for(let A=0;A<P;A++)L.push(F,0,0,A/P*gi,0,0),L.box(N,l*2.2,l*1.5,D,0,C,0),L.pop();L.tube(C*.6,C*.6,N*1.06,Mr,F,0,0,"x",24),L.tube(.032,.032,N*1.5,D,F,0,0,"x",14)},p=i.gears.map((L,C)=>(C-(o-1)/2)*r),f=i.gears.map(L=>s/(1+L)),x=o*r/2,m=e(L=>{L.tube(.022,.022,o*r+.2,$e,-.04,0,0,"x",16),f.forEach((C,F)=>u(L,C,p[F],xa))},h),g=i.gears.map((L,C)=>{const F=e(D=>u(D,s-f[C],0,C%2?$e:[.38,.375,.37]),h);return F.position.set(p[C],s,0),F}),v=.034,y=v*i.final,M=x+.12,R=e(L=>{L.tube(.026,.026,M+x,$e,-(M+x)/2,0,0,"x",16),u(L,v,0,nu,.05)},h);R.position.set(M,s,0);const S=e(L=>{L.push(0,0,0,0,Math.PI/2,0),u(L,y,0,nu,.045),L.pop(),L.tube(.035,.035,.34,$e,0,0,0,"z",16)},h);S.position.set(M+.02,s,-v-.024-0),c.add(m,...g,R,S,e(L=>{L.box(o*r+.1,.012,.36,Qn,0,-.24,-.04);for(const C of[1,-1])L.box(.014,.5,.12,Qn,C*(x+.03),0,-.08)},d));const _=-x-.1,w=M+y;return{group:c,dispose:n,size:Math.max((w-_)/2,s),mid:On((_+w)/2,s*.5,0),turn:L=>{m.rotation.x=L,g.forEach((C,F)=>C.rotation.x=-L/i.gears[F]),R.rotation.x=-L/i.gears[0],S.rotation.z=L/i.gears[0]/i.final},callouts:[...i.gears.map((L,C)=>({text:`${C+1}: ${L.toFixed(2)}`,at:On(p[C],s+(s-f[C])+.035,0)})),{text:`final ${i.final.toFixed(1)}`,at:On(M+y*.72,s-y*.72-.03,0)}]}}const GM={all:{at:[0,1.85,0],dist:28},chassis:{at:[0,1,0],dist:18},power:{at:[0,0,0],dist:9},gearbox:{at:[0,0,0],dist:9},tanks:{at:[-1.6,1.6,0],dist:17},armor:{at:[1,1.9,0],dist:20},radiator:{at:[-.9,1.4,.6],dist:18},turret:{at:[.7,2.7,0],dist:18},wheels:{at:[.2,.6,.9],dist:19}},su=5.4,VM=new k(.7,.95,.6);class WM{constructor(t,e){this.stage=t,this.lines=new lp(new Me,new Gu({color:15919839,transparent:!0,opacity:.34})),this.lines.frustumCulled=!1;const n=new Gi;n.tube(5.1,5.1,.1,[.2,.185,.17],0,-.02,0,"y",48),n.tube(5.2,5.2,.06,[.32,.3,.27],0,-.05,0,"y",48);for(const a of[1,-1])n.box(6.4,.03,.5,[.27,.25,.23],0,.035,a*1.25);const s=new ie(n.geometry(),Is({uHeat:{value:0},uLamp:{value:1}},{roughness:.85,metalness:.1}));s.receiveShadow=!0,this.group.scale.setScalar(Xe),this.group.add(s,this.lines),this.group.visible=!1,t.scene.add(this.group),e.addEventListener("pointerdown",a=>this.active&&this.pointers.set(a.pointerId,[a.clientX,a.clientY])),e.addEventListener("pointermove",a=>{const o=this.pointers.get(a.pointerId);if(!o||!this.active)return;const l=a.clientX-o[0],c=a.clientY-o[1];if(this.pointers.set(a.pointerId,[a.clientX,a.clientY]),this.lastInput=performance.now(),this.pointers.size===2){const[h,d]=[...this.pointers.values()],u=Math.hypot(h[0]-d[0],h[1]-d[1]);this.pinch&&this.zoom(this.pinch/u),this.pinch=u;return}this.want.yaw+=l*.006,this.want.pitch=Wt(this.want.pitch+c*.004,.02,1.3)});const r=a=>{this.pointers.delete(a.pointerId),this.pinch=0};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",a=>this.active&&this.zoom(Math.exp(Wt(a.deltaY,-120,120)*.0014)),{passive:!0})}stage;group=new an;open=0;wantOpen=1;pieces=[];lines;cut=null;cutKind="";angle=0;part=null;model=null;yaw=.9;pitch=.2;dist=30;want={yaw:.9,pitch:.2,dist:28};look=new k(0,3,0);lookTo=new k(0,3,0);pointers=new Map;pinch=0;active=!1;lastInput=0;inset={l:0,r:0,b:0};pace=.5;zoom(t){this.lastInput=performance.now(),this.want.dist=Wt(this.want.dist*t,7,60)}enter(t,e,n){this.active=this.group.visible=!0,this.group.position.set(t,e+.1,n),this.group.rotation.y=0,this.open=0,this.select(null),this.yaw=1.75,this.want.yaw=1.05,this.pitch=this.want.pitch=.17,this.dist=30,this.look.copy(this.lookTo)}leave(){this.active=this.group.visible=!1,this.pointers.clear(),this.stage.camera.clearViewOffset(),this.viewKey=""}setDesign(t){const e=dc(t,0);if(e!==this.model){this.model=e;for(const a of this.pieces)this.group.remove(a.mesh),a.mat.dispose();this.pieces=[];const s=(a,o,l,c,h,d)=>{const u={value:0},p=Is({uHeat:u,uLamp:{value:2.4}}),f=new an;if(d)for(const x of d){const m=new ie(o,p);m.position.set(...x),m.castShadow=m.receiveShadow=!0,f.add(m)}else{const x=new ie(o,p);x.castShadow=x.receiveShadow=!0,f.add(x)}this.group.add(f),this.pieces.push({name:a,mesh:f,home:l,out:c,mat:p,heat:u,tip:h})},r=new k;for(const a of e.parts){const o=a.name==="turret"?new k(...e.turretAt):r.clone(),l=a.geo.boundingBox??(a.geo.computeBoundingBox(),a.geo.boundingBox),c=l.getCenter(new k);if(c.y=l.max.y,a.name==="gearbox"&&(c.y=l.min.y-.05),a.name==="radiator"){const[h,d]=[1,-1].map(u=>$M(a.geo,u));s("radiator",h,o,new k(-.35,.1,1.25),new k(c.x,c.y,l.max.z)),s("radiator",d,o,new k(-.35,.1,-1.25),new k(c.x,c.y,l.min.z))}else s(a.name,a.geo,o,new k(...a.explode),c)}for(const a of[1,-1]){const o=e.hubs.filter(l=>Math.sign(l[2])===a);s("wheels",e.wheel,r,new k(0,0,a*.95),new k(1.42,t.tireR*2,a*Math.abs(o[0][2])),o)}}const n=Wt(1.15-Ov(t),0,1);for(const s of this.pieces)s.name==="radiator"&&(s.heat.value=n);this.buildCut(t)}design=null;buildCut(t){this.design=t;const e=this.part==="power"?JSON.stringify([t.drive,t.bore,t.stroke,t.cylinders,t.compression,t.motorKw]):this.part==="gearbox"?JSON.stringify([t.gears,t.final]):"";if(e===this.cutKind||(this.cutKind=e,this.cut&&(this.group.remove(this.cut.group),this.cut.dispose(),this.cut=null),!e))return;this.cut=this.part==="gearbox"?HM(t):t.drive==="methane"?BM(t):zM(t);const n=su/Xe;this.cut.group.scale.setScalar(n),this.cut.group.position.copy(this.cut.mid).multiplyScalar(-n).add(new k(0,2.1,0)),this.group.add(this.cut.group)}select(t){const e=this.part;this.part=t,this.design&&this.buildCut(this.design);const n=GM[t??"all"];this.lookTo.set(...n.at).multiplyScalar(Xe),this.cut?(this.lookTo.set(0,2.1*Xe,0),this.want.dist=Wt(this.cut.size*su*4.1,8,25),this.want.yaw=Math.PI/2-.38,this.want.pitch=.16):(this.want.dist=n.dist,(e==="power"||e==="gearbox")&&(this.want.yaw=1.05))}get inside(){return!!this.cut}viewKey="";update(t){if(!this.active)return;const e=1-Math.exp(-t*5.5),n=this.stage.camera;if(this.open+=(this.wantOpen-this.open)*e,this.yaw+=(this.want.yaw-this.yaw)*e,this.pitch+=(this.want.pitch-this.pitch)*e,this.dist+=(this.want.dist-this.dist)*e,this.part&&!this.cut){const d=this.pieces.find(u=>u.name===this.part);d&&this.lookTo.copy(d.tip).add(d.home).addScaledVector(d.out,this.open*1.12).multiply(VM).setY(this.lookTo.y-.35).multiplyScalar(Xe)}this.look.lerp(this.lookTo,e);const s=[],r=1.12;for(const d of this.pieces){d.mesh.position.copy(d.home).addScaledVector(d.out,this.open*r),d.mesh.visible=!this.cut;const u=this.part===d.name;if(d.mat.color.setScalar(!this.part||u?1:.45),!this.cut&&d.out.lengthSq()>0){const p=d.tip.clone();d.name!=="wheels"&&d.name!=="radiator"&&(p.y-=.2);const f=d.home.clone().add(p),x=f.clone().addScaledVector(d.out,this.open*r);this.open>.05&&s.push(f.x,f.y,f.z,x.x,x.y,x.z)}}this.lines.geometry.dispose(),this.lines.geometry=new Me().setAttribute("position",new $t(s,3)),this.lines.visible=s.length>0,this.cut&&(this.angle+=t*this.pace*Math.PI*2,this.cut.turn(this.angle));const a=this.group.position,o=Math.cos(this.pitch),l=this.dist*Wt(.75*innerHeight/Math.max(200,innerHeight-this.inset.b-58),1,1.5),c=this.look.clone().add(a);n.position.set(c.x+Math.cos(this.yaw)*o*l,Math.max(a.y+.7,c.y+Math.sin(this.pitch)*l),c.z+Math.sin(this.yaw)*o*l),n.lookAt(c);const h=`${innerWidth}:${innerHeight}:${this.inset.l}:${this.inset.r}:${this.inset.b}`;h!==this.viewKey&&(this.viewKey=h,n.setViewOffset(innerWidth,innerHeight,(this.inset.r-this.inset.l)/2,(this.inset.b-58)/2,innerWidth,innerHeight)),n.updateMatrixWorld()}get focus(){return this.group.position}tags(){const t=this.stage.camera,e=new k,n=(o,l)=>(e.project(t),{id:o,text:l,x:(e.x*.5+.5)*innerWidth,y:(.5-e.y*.5)*innerHeight,on:e.z<1});if(this.cut)return this.cut.callouts.map((o,l)=>(e.copy(o.at),this.cut.group.localToWorld(e),n(`c${l}`,o.text)));const s=new Set,r=[],a=[...this.pieces].sort((o,l)=>Math.sin(this.yaw)>0?l.tip.z-o.tip.z:o.tip.z-l.tip.z);for(const o of a)s.has(o.name)||(s.add(o.name),e.copy(o.tip).add(o.mesh.position),this.group.localToWorld(e),r.push(n(o.name)));return r}}function $M(i,t){const e=new Me,n=i.attributes.position,s=[];for(let r=0;r<n.count;r+=3)(n.getZ(r)+n.getZ(r+1)+n.getZ(r+2))*t>0&&s.push(r,r+1,r+2);for(const[r,a]of Object.entries(i.attributes)){const o=new Float32Array(s.length*a.itemSize);s.forEach((l,c)=>{for(let h=0;h<a.itemSize;h++)o[c*a.itemSize+h]=a.array[l*a.itemSize+h]}),e.setAttribute(r,new Bn(o,a.itemSize))}return e}const zd="redline.designs",va={bore:[70,130,1],stroke:[60,140,1],cylinders:[2,6,1],compression:[8,18,.5],fuel:[10,60,1],motorKw:[40,200,2],batteryKwh:[25,120,5],final:[3,10,.1],gear:[.7,6,.05],tireR:[.4,.75,.01],tireW:[.2,.6,.02],armorFront:[5,90,1],armorSide:[3,45,1],radiator:[1,16,.5]},Hd=6,Gd=[1,1,0,2],en=(i,t,e)=>{const[n,s]=va[t],r=Number(i);return Number.isFinite(r)&&i!==null&&i!==""?Math.min(s,Math.max(n,r)):e},Ol=i=>String(i??"").replace(/[^\p{L}\p{N} '\-]/gu,"").replace(/\s+/g," ").trim().slice(0,12);function mc(i,t){const e=pn[t],n=i&&typeof i=="object"?i:{},s=(Array.isArray(n.gears)&&n.gears.length?n.gears:e.gears).slice(0,Hd).map(a=>en(a,"gear",1)).sort((a,o)=>o-a),r=(a,o,l)=>o.includes(a)?a:l;return{name:Ol(n.name)||e.name,drive:r(n.drive,["methane","electric"],e.drive),bore:en(n.bore,"bore",e.bore),stroke:en(n.stroke,"stroke",e.stroke),cylinders:Math.round(en(n.cylinders,"cylinders",e.cylinders)),compression:en(n.compression,"compression",e.compression),fuel:en(n.fuel,"fuel",e.fuel||30),motorKw:en(n.motorKw,"motorKw",e.motorKw),batteryKwh:en(n.batteryKwh,"batteryKwh",e.batteryKwh),gears:s,final:en(n.final,"final",e.final),tireR:en(n.tireR,"tireR",e.tireR),tireW:en(n.tireW,"tireW",e.tireW),tread:r(n.tread,["mesh","cleat","paddle"],e.tread),armorFront:en(n.armorFront,"armorFront",e.armorFront),armorSide:en(n.armorSide,"armorSide",e.armorSide),radiator:en(n.radiator,"radiator",e.radiator),weapon:r(n.weapon,["cannon","rail","missile","mortar"],e.weapon)}}function Vd(i,t,e){const n=r=>["solar","none","base gun"].includes(r.toLowerCase())||e.some((a,o)=>o!==t&&a.name.toLowerCase()===r.toLowerCase());let s=Ol(i)||pn[t].name;for(let r=2;n(s);r++)s=`${(Ol(i)||pn[t].name).slice(0,9)} ${r}`;return s}function ru(){const i=Ul(zd),t=pn.map((e,n)=>mc(Array.isArray(i)?i[n]:null,n));return t.forEach((e,n)=>e.name=Vd(e.name,n,t)),t}const XM=i=>fc(zd,i),au=i=>JSON.stringify(mc({...i,name:"x"},0)),Wd=(i,t)=>au(i)===au(mc(_i(pn[t]),t)),$d=i=>Gd.reduce((t,e)=>t+is(i[e])-is(pn[e]),0),es=Wa(.35),yr=Wa(.85),oe=(i,t,e,n)=>`<b>${i}</b><p><code>${t}</code></p>${e?`<p class="dim">${e}</p>`:""}<p>${n}</p>`,bs=i=>`<sup>${i}</sup>`;function Xd(i){const t=gd(i);let e=0;for(let n=0;n<450;n++)cc(i,t,{target:ji.move,grade:0,soil:es,dust:0,cold:0,radiator:1},.1),e+=t.speed*.1;return{used:1-t.store/i.store,tempK:t.tempK,speed:e/45}}function qd(i){const t=ye(i),e=t.table.reduce((o,l)=>l.power>o.power?l:o),n=e.power/Math.max(.05,e.eff)*e.coolant,s=Ps(i.radiator,t.tLimit,12);let r=i.drive==="methane"?390:290,a=0;for(;r<t.tLimit&&a<180;)r+=(n-Ps(i.radiator,r,12))/t.heatMass*1.35*.25,a+=.25;return{made:n,shed:s,seconds:a}}function ou(i){const t=ye(i),e=i.drive==="methane",n=Xd(t),s=qd(i),r=t.table.reduce((g,v)=>v.power>g.power?v:g),a=t.table.reduce((g,v)=>v.torque>g.torque?v:g),o=vi(i,t.mass,es),l=vi(i,t.mass,yr),c=t.mass*Fi,h=kv(i,es,.35),d=xr(i,es),u=xr(i,yr),p=bd({speed:Math.min(n.speed,ji.move),tempK:n.tempK,radiatorM2:i.radiator,order:"move",still:!1}),f=ki(t,0,0).force,x=lc(i).map(g=>`${g.part} ${ct(g.kg)}`).join(", ");return[["mass","Mass",t.mass,"kg",-1,0,oe("Mass","m = sum of every part",x,"Weight on Mars is only 38% of Earth's, but every kilo still sinks tires into sand, slows climbs and burns fuel. Heavier rovers do survive a little more damage.")],["cost","Cost",t.cost,"parts",-1,0,oe("Cost","parts = engine + gears + armor + radiators + weapon + 26","","A base at full power makes around 25 parts a sol. Cheap rovers mean more rovers. The four you start with are charged against your starting parts too.")],["kw","Peak power",t.peakKw,"kW",1,0,oe("Power","P = T &times; 2&pi; &times; rpm / 60",`${ct(r.torque)} N&middot;m at ${ct(r.rpm)} rpm`,"Power is what holds speed on a long climb. Torque gets you moving, power keeps you going.")],["nm","Peak torque",t.peakTorque,"N&middot;m",1,0,e?oe("Torque","T = BMEP &times; V / 4&pi;",`${(a.bmep/1e5).toFixed(1)} bar &times; ${(Bs(i)*1e3).toFixed(2)} litres / 4&pi;, at ${ct(a.rpm)} rpm`,"Twist at the crankshaft. Times the gearing, it is the push at the wheels."):oe("Torque","T = P / &omega;, held flat below base speed",`${i.motorKw} kW at 4,500 rpm`,"A motor gives all its torque from a standstill, so it pulls out of sand that would stall an engine.")],["pw","Power to mass",t.peakKw*1e3/t.mass,"W/kg",1,1,oe("Power to mass","P / m",`${ct(t.peakKw)} kW / ${ct(t.mass)} kg`,`Climbing a 1 in 3 slope at 10 m/s needs about ${(Fi*10*.316/.93).toFixed(0)} W for every kilo, before sand takes its share.`)],["top","On a 35% hill",h*3.6,"km/h",1,0,oe("Speed it can hold up a 35% hill","push(v) = m g sin&theta; + rolling drag",`needs ${ct(t.mass*Fi*.33+o.drag)} N at the wheels, all the way up`,`On the flat almost anything keeps pace, because there is no air to push through. Hills sort designs out. Move asks for ${ct(ji.move*3.6)} km/h and Assault for ${ct(ji.assault*3.6)}, a bit more on tall tires, so extra speed here is spare power.`)],["hill","Climbs, firm",d*100,"% grade",1,0,oe("Steepest hill on firm ground","push = m g sin&theta; + drag",`first gear gives ${ct(f)} N, the rover weighs ${ct(c)} N`,"Routes are planned around slopes steeper than this, so a weak climber takes the long way. The proving hill peaks at 37%.")],["sand","Climbs, sand",u*100,"% grade",1,0,oe("Steepest hill on loose sand","grip = A c + W tan&phi;",`grip ${ct(l.max)} N, sinks ${(l.sink*1e3).toFixed(0)} mm, drag ${ct(l.drag)} N`,"Sand gives way before the engine does. Wider, taller tires spread the load. Near zero means it bogs down in dunes.")],["hot","Flat out for",s.seconds,"s",1,0,oe("Time at full power before power is cut","t = C &Delta;T / (Q made &minus; Q shed)",`makes ${ct(s.made/1e3)} kW of heat, sheds ${ct(s.shed/1e3)} kW at the limit`,`Air this thin carries away almost nothing, so heat must be radiated. At ${ct(ac[i.drive]-273)} &deg;C the controller cuts power to 38% until it cools. A battle lasts 45 s.`)],["range","Tank lasts",1/Math.max(.01,n.used),"sols",1,1,oe("Sols of driving on one fill",e?"burn = charge &times; V &times; rpm / 120":"draw = shaft power / efficiency",`${e?`${i.fuel} kg of methane with ${i.fuel*4} kg of oxygen`:`${i.batteryKwh} kWh`}, ${ct(n.used*100)}% used by 45 s of Move`,"Rovers refill only beside a supplied site. Below 1, it can run dry in the middle of a battle.")],["hp","Health",t.hp,"",1,0,oe("Health","88 + 0.015 &times; mass","","Damage it can take after armor. Armor decides how much of each hit gets through at all.")],["seen","Seen from",Ed*p,"m",-1,0,oe("Distance it can be picked out while driving","290 m &times; (0.62 + heat + dust plume)",`radiators at ${ct(n.tempK-273)} &deg;C, T${bs("4")} glow over ${i.radiator} m${bs("2")}`,"Big hot radiators shine in the infrared. An electric rover runs cooler and gets closer before it is spotted.")]].map(([g,v,y,M,R,S,_])=>({id:g,label:v,value:y,unit:M,better:R,digits:S,tip:_,show:g==="hot"&&y>=180?"no limit":y.toLocaleString("en-US",{minimumFractionDigits:S,maximumFractionDigits:S})}))}function qM(i){const t=[],e=ye(i),n=qd(i);return xr(i,yr)<.03&&t.push("Cannot pull away on loose sand. Shorter gearing, more torque, less mass or bigger tires would fix it."),xr(i,es)<.22&&t.push("Too weak for the hills. It will take long detours."),i.drive==="methane"&&i.compression>gr(i)+.01&&t.push(`Knocking: compression ${i.compression} is over this bore's limit of ${gr(i).toFixed(1)}. Power is lost and heat rises.`),i.drive==="electric"&&Ls(i)<i.motorKw*.98&&t.push(`The battery can feed only ${ct(Ls(i))} of the motor's ${i.motorKw} kW.`),n.seconds<20&&t.push(`Overheats after ${ct(n.seconds)} s flat out, and each battle is 45 s.`),1/Math.max(.01,Xd(e).used)<1.1&&t.push("Runs dry within one sol of driving."),t}const lu=i=>Object.values(mn).map(t=>({name:t.name,front:t.damage*Fa(t.pen,t.indirect?i.armorSide:i.armorFront),side:t.damage*Fa(t.pen,i.armorSide),full:t.damage})),cu=i=>{const t=Bs(i)*1e3;return{bore:oe("Bore","V = &pi;/4 &times; bore&sup2; &times; stroke &times; cylinders",`${t.toFixed(2)} litres`,"Wider cylinders burn more fuel per stroke for more torque, and waste less heat into their walls. But the flame has further to go, so the fuel knocks at a lower compression."),stroke:oe("Stroke","piston speed = 2 &times; stroke &times; rpm / 60",`redline ${ct(di(i))} rpm at ${dd} m/s`,"A long stroke adds torque but the piston travels further each turn, so the engine cannot rev as high."),cylinders:oe("Cylinders","V = one cylinder &times; how many",`${t.toFixed(2)} litres`,"More cylinders, more torque at the same revs. Also more mass, cost, fuel and heat."),compression:oe("Compression ratio",`efficiency = 1 &minus; r${bs("1 &minus; &gamma;")}`,`1 &minus; ${i.compression}${bs((1-hd).toFixed(2))} = ${(oc(i.compression)*100).toFixed(1)}%. Knock limit ${gr(i).toFixed(1)}`,"Squeezing harder gets more work from the same methane and leaves less heat to lose, right up to the knock limit. Past it, the charge explodes instead of burning."),fuel:oe("Methane","CH&#8324; + 2 O&#8322; &rarr; CO&#8322; + 2 H&#8322;O",`${i.fuel} kg needs ${i.fuel*4} kg of oxygen with it`,"There is no air to breathe here, so the rover carries four times as much oxygen as fuel."),motorKw:oe("Motor size","torque = power / base speed",`${ct(md(i,1e3).torque)} N&middot;m`,"Strong from a standstill. It also needs a battery big enough to feed it."),batteryKwh:oe("Battery","most power = 2.2 &times; capacity",`${ct(Ls(i))} kW, less in the cold of a storm`,"Range and the power it can feed the motor, at 5.3 kg for each kWh."),final:oe("Final drive","push = torque &times; gear &times; final / tire radius",`first gear overall ${(i.gears[0]*i.final).toFixed(1)} to 1`,"Multiplies every gear. Shorter (a bigger number) climbs harder and tops out sooner."),gear:oe("Gear ratio","wheel rpm = engine rpm / (gear &times; final)","","A big number pulls hard and runs out of revs early. Close steps keep the engine near its best rpm."),tireR:oe("Tire radius","push = torque / radius",`contact patch ${(i.tireR*.72*100).toFixed(0)} cm long`,"Tall tires sink less, roll faster and sit higher. They also need shorter gearing to pull the same."),tireW:oe("Tire width","sinkage = pressure / soil stiffness",`sinks ${(vi(i,ye(i).mass,yr).sink*1e3).toFixed(0)} mm in loose sand`,"Spreads the load on sand. Extra width is dead weight on rock."),armorFront:oe("Front armor","gets through = pen / thickness",`${i.armorFront} mm`,"Enemies ahead of you hit this. It is most of what keeps an Assault alive. Under 16 mm, splinters and near misses get in too, for up to 45% more damage."),armorSide:oe("Side armor","11 m&sup2; of plate against 3.2 in front",`${i.armorSide} mm`,"Each millimeter costs over three times as much mass as in front. Mortars always hit here, from above. Under 16 mm, splinters get in as well."),radiator:oe("Radiator area",`Q = 2 A &epsilon; &sigma; (T${bs("4")} &minus; T&#8320;${bs("4")})`,`sheds ${ct(Ps(i.radiator,ye(i).tLimit,12)/1e3)} kW at the limit`,"Both faces of each panel radiate. Bigger panels let you run flat out for longer, but they glow, and the enemy sees that.")}},qn=34,Ss=8,Ci=23,YM=34;function js(i,t=3){const e=i/t,n=10**Math.floor(Math.log10(e)),s=e/n,r=(s>5?10:s>2?5:s>1?2:1)*n;return Array.from({length:Math.floor(i/r+1e-6)+1},(a,o)=>o*r)}function Bl(i){const t=i.width,e=t-qn-Ss,[n,s]=i.x,r=x=>qn+(x-n)/(s-n)*e;let a=0,o="";const l=i.panes.reduce((x,m)=>x+m.height+Ci,0)+YM-8;i.panes.forEach(x=>{const m=a+Ci-4,g=x.height,v=x.min??0,y=M=>m+g-(Math.max(v,Math.min(x.max,M))-v)/(x.max-v)*g;o+=`<text class="ct" x="${qn}" y="${a+13}">${x.title}</text>`;for(const M of x.ticks)M<=x.max&&M>=v&&(o+=`<line class="cg" x1="${qn}" x2="${t-Ss}" y1="${y(M).toFixed(1)}" y2="${y(M).toFixed(1)}"/><text class="ca" x="${qn-5}" y="${(y(M)+4).toFixed(1)}" text-anchor="end">${M}</text>`);for(const M of x.lines){if(M.pts.length<2)continue;const R=M.pts.map(([S,_],w)=>`${w?"L":"M"}${r(S).toFixed(1)} ${y(_).toFixed(1)}`).join("");x.fill&&M.kind==="mine"&&(o+=`<path class="cf" d="${R}L${r(M.pts[M.pts.length-1][0])} ${m+g}L${r(M.pts[0][0])} ${m+g}Z"/>`),o+=`<path class="c-${M.kind}" d="${R}"/>`}for(const M of x.lines)if(M.label&&M.pts.length>1){const R=M.at??M.pts[M.pts.length-1][0],S=M.pts.reduce((L,C)=>Math.abs(C[0]-R)<Math.abs(L[0]-R)?C:L),_=r(S[0]),w=_>t-90;o+=`<text class="cl" x="${(w?Math.min(_,t-Ss):_).toFixed(1)}" y="${(y(S[1])+(M.below?14:-6)).toFixed(1)}" text-anchor="${w?"end":_<qn+30?"start":"middle"}">${M.label}</text>`}a+=g+Ci});const c=a-4;for(const x of i.xTicks)o+=`<text class="ca" x="${r(x).toFixed(1)}" y="${c+14}" text-anchor="middle">${x.toLocaleString("en-US")}</text>`;o+=`<text class="ca" x="${t-Ss}" y="${c+27}" text-anchor="end">${i.xLabel}</text>`,i.mark&&(o+=`<line class="cm" x1="${r(i.mark.x)}" x2="${r(i.mark.x)}" y1="${Ci-4}" y2="${c}"/><text class="cl" x="${r(i.mark.x)+4}" y="${Ci+8}">${i.mark.label}</text>`);const h=E("div",{class:"chart"}),d=E("p",{class:"cread"});d.innerHTML=i.idle;const u=E("div");u.innerHTML=`<svg viewBox="0 0 ${t} ${l+2}" role="img" aria-label="${i.panes.map(x=>x.title.replace(/<[^>]*>/g,"")).join(", ")}">${o}<line class="cx" x1="0" x2="0" y1="${Ci-4}" y2="${c}" visibility="hidden"/></svg>`;const p=u.firstElementChild,f=p.querySelector(".cx");return p.addEventListener("pointermove",x=>{const m=p.getBoundingClientRect(),g=Math.max(qn,Math.min(t-Ss,(x.clientX-m.left)/m.width*t));f.setAttribute("x1",String(g)),f.setAttribute("x2",String(g)),f.setAttribute("visibility","visible"),d.innerHTML=i.read(n+(g-qn)/e*(s-n))}),p.addEventListener("pointerleave",()=>{f.setAttribute("visibility","hidden"),d.innerHTML=i.idle}),h.append(p,d),h}const KM=["power","tanks","gearbox","wheels","armor","radiator","turret"],Io=(i,t)=>({power:t.drive==="methane"?"Engine":"Motor",tanks:t.drive==="methane"?"Fuel tanks":"Battery",gearbox:"Gearbox",wheels:"Tires",armor:"Armor",radiator:"Radiators",turret:"Weapon",chassis:"Chassis"})[i],hu={Engine:"power","Motor and inverter":"power","Methane and oxygen":"tanks",Tanks:"tanks",Battery:"tanks",Gearbox:"gearbox",Tires:"wheels",Armor:"armor",Radiators:"radiator",Weapon:"turret",Chassis:"chassis"},ZM={power:i=>i.drive==="methane"?"Cut open and slowed down. Blue is fresh methane and oxygen, orange is burning, brown is exhaust. The gap left at the top is the compression ratio.":"Magnets on the rotor chase the field in the copper. Full torque from a standstill, and very little heat, but every kilowatt has to come out of the battery.",tanks:i=>i.drive==="methane"?"Two oxygen tanks for each methane tank, because there is nothing outside to burn it with.":"Heavy, quiet and cool. Refills from the power your base puts in the bank, not from the methane plant.",gearbox:()=>"Each pair of gears is drawn at its true ratio. The gold pair is the final drive.",wheels:()=>"Six driven wheels. How far they sink decides how much of the engine is wasted plowing.",armor:()=>"What gets through depends on the weapon and the face it hits. Under 16 mm, splinters get in too.",radiator:()=>"The panels are drawn at their real area. They glow when they are too small for the engine.",turret:()=>"Range, punch and rate of fire. It also decides what your rover is for.",chassis:()=>"Rails, rocker arms and electronics. It grows with everything it has to carry."};class JM{constructor(t){this.host=t,this.root.append(this.tags,this.head,this.left,this.right,this.foot),this.refresh()}host;root=E("div",{class:"garage"});head=E("header",{class:"ghead"});left=E("section",{class:"panel gleft","aria-label":"Part"});right=E("section",{class:"panel gright","aria-label":"Curves"});foot=E("section",{class:"panel gfoot","aria-label":"Numbers"});tags=E("div",{class:"gtags"});tagEls=new Map;body=E("div");notes=E("div");table=!1;late=0;get d(){return this.host.designs[this.host.slot]}get stock(){return pn[this.host.slot]}insets(){if(innerWidth<900)return{l:0,r:0,b:0};const[t,e,n]=[this.left,this.right,this.foot].map(s=>s.getBoundingClientRect());return{l:t.right,r:innerWidth-e.left,b:innerHeight-n.top-40}}refresh(){this.drawHead(),this.drawLeft(),this.drawNumbers()}live(){this.host.changed(),this.drawNotes(),clearTimeout(this.late),this.late=window.setTimeout(()=>this.drawNumbers(),40)}drawHead(){const{designs:t,slot:e}=this.host,n=E("input",{class:"gname",value:this.d.name,maxlength:12,"aria-label":"Design name",spellcheck:"false",tip:"<b>Name</b><p>Click to rename this design. Up to 12 letters.</p>"});n.addEventListener("change",()=>{this.d.name=n.value=Vd(n.value,e,t),this.host.changed(),this.drawHead()}),n.addEventListener("keydown",s=>s.key==="Enter"&&n.blur()),pe(this.head,E("div",{class:"seg",role:"group","aria-label":"Designs"},t.map((s,r)=>E("button",{"aria-pressed":String(r===e),onclick:()=>{this.host.pickSlot(r),this.refresh()}},s.name))),n,E("div",{class:"grow"}),E("div",{class:"seg",role:"group","aria-label":"View"},[[!0,"Apart"],[!1,"Together"]].map(([s,r])=>E("button",{"aria-pressed":String(this.host.open===s),onclick:()=>{this.host.setOpen(s),this.drawHead()}},r))),E("button",{class:"btn",onclick:()=>this.host.done()},this.host.inMatch?"Back to the match":"Done"),E("button",{class:"btn go",onclick:()=>this.host.drive(),tip:"<b>Test drive</b><p>Runs your design beside the stock one across deep sand and up a hill, using the same driving code as the battles.</p>"},"Test drive"))}pick(t){this.host.pickPart(t),this.drawLeft(),this.placeSel()}slider(t,e,n,s,r,a=0,o=t){const[l,c,h]=va[t],d=E("output",null),u=E("input",{type:"range",min:l,max:c,step:h,value:s(),"aria-label":e}),p=E("label",{class:"gslide",tip:cu(this.d)[o]},E("span",null,e),d,u),f=()=>{d.textContent=`${s().toFixed(a)}${n}`,u.style.setProperty("--p",`${(s()-l)/(c-l)*100}%`)};return u.addEventListener("input",()=>{r(+u.value),f(),this.live(),p.dataset.tip=cu(this.d)[o];const x=document.getElementById("tip");x.classList.contains("on")&&p.matches(":hover")&&(x.innerHTML=p.dataset.tip)}),f(),p}choice(t,e,n,s){return E("div",{class:"gchoice"},t?E("div",{class:"cap"},t):null,E("div",{class:"gpick",role:"group","aria-label":t},e.map(([r,a,o])=>E("button",{"aria-pressed":String(n()===r),tip:o,onclick:()=>{s(r),this.host.changed(),this.refresh()}},a))))}drawLeft(){const t=this.d,e=this.host.part,n=(r,a,o,l=0)=>this.slider(r,a,o,()=>t[r],c=>t[r]=c,l),s=[];if(!e)s.push(E("h2",null,"Choose a part"),this.massList());else if(s.push(E("div",{class:"gtitle"},E("h2",null,Io(e,t)),E("button",{class:"btn small",onclick:()=>this.pick(null)},"All parts")),E("p",{class:"dim gabout"},ZM[e](t))),e==="power")s.push(this.choice("Drive",[["methane","Methane engine","<b>Methane piston engine</b><p>Range and sustained power from fuel your own Sabatier plant makes. Runs hot, needs gears, carries its own oxygen.</p>"],["electric","Battery-electric","<b>Battery-electric</b><p>All its torque at once, cool and hard to spot. Heavy for its range. Fires a railgun faster too.</p>"]],()=>t.drive,r=>{t.drive=r;const a=pn.find(o=>o.drive===r);t.gears=[...(this.stock.drive===r?this.stock:a).gears],t.final=(this.stock.drive===r?this.stock:a).final,r==="methane"&&t.fuel<va.fuel[0]&&(t.fuel=30)})),t.drive==="methane"?s.push(n("bore","Bore"," mm"),n("stroke","Stroke"," mm"),n("cylinders","Cylinders",""),n("compression","Compression"," : 1",1)):s.push(n("motorKw","Motor"," kW"));else if(e==="tanks")s.push(t.drive==="methane"?n("fuel","Methane"," kg"):n("batteryKwh","Battery"," kWh"));else if(e==="gearbox"){s.push(...t.gears.map((a,o)=>this.slider("gear",`Gear ${o+1}`,"",()=>t.gears[o],l=>t.gears[o]=l,2,"gear")),n("final","Final drive","",1));const r=(a,o,l,c)=>E("button",{class:"btn small",disabled:o,tip:c,onclick:()=>{l(),this.host.changed(),this.refresh()}},a);s.push(E("div",{class:"gacts"},r("Add a gear",t.gears.length>=Hd,()=>t.gears.push(Math.max(va.gear[0],+(t.gears[t.gears.length-1]/1.5).toFixed(2)))),r("Remove one",t.gears.length<2,()=>t.gears.pop()),r("Space evenly",t.gears.length<3,()=>{const a=[...t.gears].sort((l,c)=>c-l),o=a.length-1;t.gears=a.map((l,c)=>+(a[0]*(a[o]/a[0])**(c/o)).toFixed(2))},"<b>Space evenly</b><p>Keeps the first and last gear and makes every step between them the same proportion, so revs drop equally at each shift.</p>")))}else e==="wheels"?s.push(n("tireR","Radius"," m",2),n("tireW","Width"," m",2),this.choice("Tread",[["mesh","Mesh","<b>Woven spring mesh</b><p>Lightest and rolls easiest. The most ordinary grip on sand.</p>"],["cleat","Cleats","<b>Cleated band</b><p>8% more grip on rock, 14% more on sand, 30% more rolling drag.</p>"],["paddle","Paddles","<b>Sand paddles</b><p>34% more grip on loose sand, 8% less on rock, 60% more drag. A dune specialist.</p>"]],()=>t.tread,r=>t.tread=r)):e==="armor"?s.push(n("armorFront","Front"," mm"),n("armorSide","Sides"," mm")):e==="radiator"?s.push(n("radiator","Panel area"," m²",1)):e==="turret"&&s.push(this.choice("",Object.values(mn).map(r=>[r.id,r.name.replace("30 mm a","A").replace("98 mm m","M").replace("Guided m","M"),`<b>${r.name}</b><p>${r.damage} damage every ${r.reload} s out to ${r.range} m. Defeats about ${r.pen} mm of armor. ${r.mass} kg, ${r.cost} parts.${r.indirect?" Lobs shells over hills at anything your side can see.":""}${r.id==="rail"?" Reloads 22% faster on an electric rover.":""}</p>`]),()=>t.weapon,r=>t.weapon=r));s.push(this.notes),pe(this.body,s),this.body.isConnected||pe(this.left,this.body),this.drawNotes()}massList(){const t=this.d,e=new Map;for(const s of lc(t))e.set(hu[s.part],(e.get(hu[s.part])??0)+s.kg);const n=Math.max(...e.values());return E("div",{class:"gmass"},[...KM,"chassis"].map(s=>{const r=e.get(s)??0;return E("button",{disabled:s==="chassis",onclick:()=>this.pick(s)},E("span",null,Io(s,t)),E("span",{class:"num"},`${ct(r)} kg`),E("i",{style:`width:${r/n*100}%`}))}))}drawNotes(){const t=this.d,e=this.host.part,n=[];if(e==="armor"||e==="turret"){const a=lu(e==="armor"?t:{...pn[1]});n.push(E("table",{class:"gtable"},E("caption",null,e==="armor"?"Damage that gets through to you":"Damage to a stock Drover"),E("tr",null,E("th",null,"Weapon"),E("th",null,"Front"),E("th",null,"Side"),E("th",{tip:"What the weapon is rated for. Thin plate can take more than this, because splinters get in too."},"Rated")),a.map(o=>E("tr",{class:e==="turret"&&mn[t.weapon].name===o.name?"on":""},E("td",null,o.name),[o.front,o.side,o.full].map(l=>E("td",{class:"num"},l.toFixed(0)))))))}e==="power"&&t.drive==="methane"&&n.push(E("p",{class:"dim"},`Turns up to ${ct(di(t))} rpm. Knocks above ${gr(t).toFixed(1)} : 1. An ideal engine at ${t.compression} : 1 would turn ${(oc(t.compression)*100).toFixed(0)}% of its fuel into work. This one manages ${(Math.max(...ye(t).table.map(a=>a.eff))*100).toFixed(0)}% at best.`)),n.push(...qM(t).map(a=>E("p",{class:"alarm galarm"},a)));const s=Wd(t,this.host.slot),r=$d(this.host.designs);n.push(E("div",{class:"gfair"},this.host.inMatch?E("p",{class:"dim"},"Changes apply to rovers you build from now on. Those already in the field stay as they are."):E("p",{class:"dim",tip:"<b>Fair start</b><p>You start with two rovers from the second slot, one from the first and one from the third. If your designs cost more than the stock four, the difference comes out of your 60 starting parts. If they cost less, you keep it.</p>"},r===0?"You start a match with 60 parts.":`Your starting four cost ${ct(Math.abs(r))} parts ${r>0?"more":"less"} than stock, so you start with ${ct(60-r)} parts, not 60.`),s?null:E("button",{class:"btn small",onclick:()=>{Object.assign(t,_i(this.stock),{name:t.name}),this.host.changed(),this.refresh()}},`Reset to stock ${this.stock.name}`))),pe(this.notes,n)}drawNumbers(){const t=ou(this.d),e=new Map(ou(this.stock).map(s=>[s.id,s]));pe(this.foot,t.map(s=>{const r=e.get(s.id),a=s.value-r.value,o=.5*10**-s.digits,l=Math.abs(a)<o||s.show===r.show?"":`${a>0?"+":"−"}${Math.abs(a).toLocaleString("en-US",{minimumFractionDigits:s.digits,maximumFractionDigits:s.digits})}`,c=E("b",{class:"num"});return c.innerHTML=`${s.show}${s.show==="no limit"?"":` <small>${s.unit}</small>`}`,E("div",{class:"fact",tabindex:0,tip:s.tip},E("span",null,s.label),c,E("em",{class:l?a*s.better>0?"good":"warn":"dim"},l||" "))}));const n=this.right.scrollTop;pe(this.right,E("div",{class:"gtitle"},E("div",{class:"key"},E("span",null,E("i",{class:"k-mine"}),this.d.name),E("span",null,E("i",{class:"k-stock"}),`stock ${this.stock.name}`)),E("button",{class:"btn small","aria-pressed":String(this.table),onclick:()=>{this.table=!this.table,this.drawNumbers()}},this.table?"Curves":"Table")),this.table?this.numbersTable():[this.shaftChart(),this.pushChart()]),this.right.scrollTop=n}numbersTable(){const t=this.d,e=di(t),n=t.drive==="methane",s=Array.from({length:13},(r,a)=>Da(t,Math.max(n?700:100,e*(a+1)/13)));return E("table",{class:"gtable"},E("caption",null,"At full throttle"),E("tr",null,["rpm","N·m","kW",n?"m/s piston":"heat kW","work %"].map(r=>E("th",null,r))),s.map(r=>E("tr",null,[ct(r.rpm),ct(r.torque),ct(r.power/1e3),n?r.pistonSpeed.toFixed(1):(r.power/Math.max(.05,r.eff)*r.coolant/1e3).toFixed(1),(r.eff*100).toFixed(0)].map(a=>E("td",{class:"num"},a)))))}shaftChart(){const t=this.d,e=this.stock,n=Oh(t,70),s=Oh(e,70),r=x=>x.eff>.02?x.power/x.eff*x.coolant/1e3:0,a=x=>Math.max(...n.map(x),...s.map(x))*1.12,o=ye(t),l=Ps(t.radiator,o.tLimit,12)/1e3,c=Math.max(di(t),di(e)),h=a(x=>x.torque),d=a(x=>x.power/1e3),u=Math.max(a(r),l*1.15),p=innerHeight<800?60:82,f=x=>[{pts:s.map(m=>[m.rpm,x(m)]),kind:"stock"},{pts:n.map(m=>[m.rpm,x(m)]),kind:"mine"}];return Bl({width:344,x:[0,c],xTicks:js(c,4),xLabel:"rpm",panes:[{title:"Torque, N&middot;m",height:p,max:h,ticks:js(h,3),unit:"",lines:f(x=>x.torque)},{title:"Power, kW",height:p,max:d,ticks:js(d,3),unit:"",lines:f(x=>x.power/1e3)},{title:"Heat into the coolant, kW",height:p*.75,max:u,ticks:js(u,2),unit:"",lines:[...f(r),{pts:[[0,l],[c,l]],kind:"limit",label:"most the radiators can shed",at:c*.3}]}],idle:"Move along the curves to read them.",read:x=>{if(x>di(t))return`<b>${ct(x)} rpm</b> is past this ${t.drive==="methane"?"engine's":"motor's"} redline.`;const m=Da(t,Math.max(t.drive==="methane"?700:60,x));return`<b>${ct(m.rpm)} rpm:</b> ${ct(m.torque)} N&middot;m, ${ct(m.power/1e3)} kW, ${ct(r(m))} kW of heat. ${t.drive==="methane"?`Fills ${(m.ve*100).toFixed(0)}% of each cylinder, piston at ${m.pistonSpeed.toFixed(1)} m/s, `:""}${(m.eff*100).toFixed(0)}% of the ${t.drive==="methane"?"fuel":"charge"} becomes work.`}})}pushChart(){const t=this.d,e=ye(t),n=e.mass,s=n*3.71,r=90,a=t.gears.map((f,x)=>{const m=[];for(let g=0;g<=90;g+=1.5){const v=ki(e,x,g/3.6);if(v.force<=0&&g>0)break;m.push([g,v.force/1e3])}return m}),o=vi(t,n,yr),l=vi(t,n,es),c=f=>{const x=1/Math.sqrt(1+f*f);return(s*f*x+vi(t,n,es,x).drag)/1e3},h=f=>[[0,f],[r,f]],d=o.max/1e3,u=Math.max(c(.35)*1.25,Math.min(Math.max(...a.map(f=>f[0]?.[1]??0)),d*1.7)*1.1,d*1.15),p=f=>f[Math.min(f.length-1,Math.floor(f.length*.72))]?.[0]??0;return Bl({width:344,x:[0,r],xTicks:[0,20,40,60,80],xLabel:"km/h",panes:[{title:"Push at the wheels in each gear, kN",height:innerHeight<800?110:150,max:u,ticks:js(u,4),unit:"",lines:[{pts:h(l.drag/1e3),kind:"ref",label:"flat, firm ground",at:0,below:!0},{pts:h(c(.35)),kind:"ref",label:"35% hill",at:r},{pts:h(d),kind:"limit",label:"wheels spin above this on sand",at:r},...a.map((f,x)=>({pts:f,kind:"mine",label:`${x+1}`,at:p(f)}))]}],idle:"Where a gear crosses a dashed line is the fastest it can go there.",read:f=>{const x=t.gears.map((g,v)=>({g:v,...ki(e,v,f/3.6)})).sort((g,v)=>v.force-g.force)[0];if(x.force<=0)return`<b>${ct(f)} km/h:</b> beyond the last gear.`;const m=Math.max(0,Math.min(x.force,l.max)-l.drag)/s;return`<b>${ct(f)} km/h, gear ${x.g+1}:</b> ${(x.force/1e3).toFixed(1)} kN at ${ct(x.rpm)} rpm. Holds this speed up a ${(100*m/Math.sqrt(Math.max(.01,1-m*m))).toFixed(0)}% slope${x.force>o.max?", but would spin its wheels on sand":""}.`}})}placeSel(){this.tagEls.forEach((t,e)=>t.setAttribute("aria-pressed",String(e===this.host.part)))}place(t){const e=new Set,n=this.insets(),s=[];for(const r of[...t].sort((a,o)=>+(o.id===this.host.part)-+(a.id===this.host.part))){const a=r.text?`${r.id}:${r.text}`:r.id;if(r.id==="chassis")continue;e.add(a);let o=this.tagEls.get(a);const l=r.text??Io(r.id,this.d);o?o.textContent!==l&&(o.textContent=l):(o=r.text?E("span",{class:"gcall"},l):E("button",{class:"gtag",onclick:()=>this.pick(this.host.part===r.id?null:r.id)},l),this.tagEls.set(a,o),this.tags.append(o),this.placeSel());const c=r.on&&r.x>n.l+24&&r.x<innerWidth-n.r-24&&r.y<innerHeight-n.b;o.style.visibility=c?"":"hidden";let h=Math.max(r.y,104);if(c){for(let d=0;d<4;d++){const u=s.find(([p,f])=>Math.abs(p-r.x)<84&&Math.abs(f-h)<28);if(!u)break;h=u[1]+29}s.push([r.x,h])}o.style.transform=`translate(${r.x.toFixed(1)}px, ${h.toFixed(1)}px) translate(-50%, ${r.id==="gearbox"?"20%":"-120%"})`}for(const[r,a]of this.tagEls)e.has(r)||(a.remove(),this.tagEls.delete(r))}}const zl="opening",QM=2/64*Math.PI*2,le={x:-660,z:108,heading:QM,sand:250,length:345},ra=.1,uu=60,du=7.5;function jM(i,t){const e=pr(zl),n=Math.cos(le.heading),s=Math.sin(le.heading),r=[i,t].map((u,p)=>{const f=ye(u),x=p===0?-du:du,m=gd(f);return{d:u,spec:f,drive:m,run:{sand:null,top:null,reached:0,best:0,crawl:99,slipSand:0,slipHill:0,hottestK:0,cut:!1,used:0},s:0,side:x}}),a=r.map((u,p)=>({id:`M${p+1}`,side:0,design:{..._i(u.d),name:p?`Stock ${u.d.name}`:u.d.name},fixed:!1,hp:u.spec.hp,maxHp:u.spec.hp,x:le.x-s*u.side,z:le.z+n*u.side,heading:le.heading,store:u.spec.store,ammo:mn[u.d.weapon].ammo,tempK:u.drive.tempK,radiator:1,mobility:1,gun:1,supplied:!0,kills:0})),o=[],l=[];let c=0,h=uu,d=0;for(let u=0;u*ra<=Math.min(uu,h);u++){const p=u*ra;for(const[f,x]of r.entries()){const m=a[f].x+n*x.s,g=a[f].z+s*x.s,v=x.s>=le.length;cc(x.spec,x.drive,{target:v||p<1?0:19*Math.sqrt(x.d.tireR/.55),grade:e.gradeAt(m,g,n,s),soil:e.soilAt(m,g),dust:0,cold:0,radiator:1},ra),x.s+=x.drive.speed*ra;const y=x.run,M=x.s>le.sand+15;v||(y.reached=Math.min(le.length,x.s),y.best=Math.max(y.best,x.drive.speed),M?(y.slipHill=Math.max(y.slipHill,x.drive.slip),y.crawl=Math.min(y.crawl,x.drive.speed)):p>1&&(y.slipSand=Math.max(y.slipSand,x.drive.slip)),y.hottestK=Math.max(y.hottestK,x.drive.tempK),x.drive.hot&&!y.cut&&(y.cut=!0,l.push({t:p,k:"overheat",unit:a[f].id})),y.used=1-x.drive.store/x.spec.store,y.sand===null&&x.s>=le.sand&&(y.sand=p-1),y.top===null&&x.s>=le.length&&(y.top=p-1,r.every(R=>R.run.top!==null)&&(h=p+2.5)))}p+1e-6>=d&&(d+=vr,c++,r.forEach((f,x)=>o.push(a[x].x+n*f.s,a[x].z+s*f.s,le.heading,f.drive.speed,f.drive.rpm,f.drive.load,f.drive.slip,f.drive.tempK,a[x].hp,le.heading,f.drive.gear,1,f.drive.store,f.drive.hot?1:0)))}if(o.length!==c*2*Ii)throw new Error("proving ground: bad recording");return{runs:[r[0].run,r[1].run],battle:{duration:(c-1)*vr,unitIds:a.map(u=>u.id),units:a,frames:new Float32Array(o),frameCount:c,events:l}}}const fu=78,No=40,pu=420;function ty(i,t,e,n){if(n)return`This is the stock ${i.name}, so both drive alike: ${t.top===null?"neither makes the hill":`${t.top.toFixed(1)} s to the top`}. Change something and come back.`;const s=a=>a.reached<5?"never pulled out of the sand":a.top===null?`stopped after ${ct(a.reached)} m`:`reached the top in ${a.top.toFixed(1)} s`,r=[];return t.reached<5?r.push("First gear cannot push harder than the sand drags. Try a shorter final drive, more torque or less mass."):(t.cut&&r.push(`It overheated and lost most of its power${e.cut?", and so did the stock one":""}.`),t.slipSand>e.slipSand+.15?r.push(`Its wheels spun more on the sand, up to ${Fe(t.slipSand)} slip.`):t.slipSand<e.slipSand-.15&&r.push(`It dug in cleanly, with ${Fe(t.slipSand)} slip at worst against ${Fe(e.slipSand)}.`),t.crawl>90||e.crawl>90?r.push(t.crawl>90?"It never got as far as the hill.":""):t.crawl<e.crawl-1.5?r.push(`It slowed to ${ct(t.crawl*3.6)} km/h on the hill, where stock held ${ct(e.crawl*3.6)}.`):t.crawl>e.crawl+1.5&&r.push(`It held ${ct(t.crawl*3.6)} km/h on the hill, where stock fell to ${ct(e.crawl*3.6)}.`),Math.abs(t.used-e.used)>.04&&r.push(`It used ${Fe(t.used)} of its ${i.drive==="methane"?"tank":"battery"}. Stock used ${Fe(e.used)}.`)),r.filter(Boolean).length||r.push(`Little between them. Yours held ${ct(t.crawl*3.6)} km/h on the hill, stock ${ct(e.crawl*3.6)}.`),`Yours ${s(t)}. Stock ${s(e)}. ${r.filter(Boolean).slice(0,3).join(" ")}`}class ey{constructor(t,e,n,s,r){this.field=t,this.trial=e,this.design=n,this.same=s,this.leave=r;const a=pr(zl),o=Math.cos(le.heading),l=Math.sin(le.heading),c=a.at(le.x,le.z);this.ground=v=>a.at(le.x+o*v,le.z+l*v)-c;const h=[0,1].map(v=>{const y=e.battle.frames,M=[[0,0]];for(let R=0;R<e.battle.frameCount;R++){const S=this.dist(R,v);S>M[M.length-1][0]+1.5&&S<le.length&&M.push([S,y[(R*2+v)*Ii+ae.speed]*3.6])}return M}),d=Math.max(60,...h.flat().map(v=>v[1]))*1.1,p=Array.from({length:70},(v,y)=>y/69*le.length).map(v=>[v,this.ground(v)]);this.gMax=Math.max(...p.map(v=>v[1]))*1.15,this.gMin=Math.min(...p.map(v=>v[1]));const f=(v,y)=>v.reduce((M,R)=>Math.abs(R[0]-y)<Math.abs(M[0]-y)?R:M),x=Bl({width:pu,x:[0,le.length],xTicks:[0,100,200,300],xLabel:"meters",mark:{x:le.sand,label:"hill"},panes:[{title:"Speed, km/h",height:fu,max:d,ticks:[0,20,40,60].filter(v=>v<d),unit:"",lines:[{pts:h[1],kind:"stock"},{pts:h[0],kind:"mine"}]},{title:"The course: loose sand, then a 1 in 3 hill",height:No,max:this.gMax,min:this.gMin,ticks:[0,20].filter(v=>v<this.gMax),unit:"",lines:[{pts:p,kind:"ref"}]}],idle:"Solid is yours, dashed is stock.",read:v=>`<b>${ct(v)} m:</b> yours ${h[0][h[0].length-1][0]<v-4?"stopped":`${ct(f(h[0],v)[1])} km/h`}, stock ${h[1][h[1].length-1][0]<v-4?"stopped":`${ct(f(h[1],v)[1])} km/h`}.`}),m=x.querySelector("svg");this.dots=[1,0].map(v=>{const y=document.createElementNS("http://www.w3.org/2000/svg","circle");return y.setAttribute("r","4.5"),y.setAttribute("class",v?"d-stock":"d-mine"),m.append(y),y}).reverse(),this.play.addEventListener("click",()=>{!t.playing&&t.time>=e.battle.duration-.01&&t.seek(0),t.playing=!t.playing}),this.drawSpeeds();const g=E("div",{class:"panel gcar"},this.say,x,E("div",{class:"gacts"},this.play,this.speeds,E("div",{class:"grow"}),E("button",{class:"btn go",onclick:r},"Back to the Garage")));this.root.append(...this.names,E("header",{class:"ghead"},E("h1",null,`Proving ground: ${n.name}`)),E("div",{class:"gtwo"},this.cards[0],g,this.cards[1])),this.names.forEach(v=>v.style.pointerEvents="none")}field;trial;design;same;leave;root=E("div",{class:"garage"});cards=[E("div",{class:"panel gcar"}),E("div",{class:"panel gcar"})];names=[E("span",{class:"gcall us"},"Yours"),E("span",{class:"gcall"},"Stock")];dots=[];say=E("p",{class:"gverdict",role:"status"});play=E("button",{class:"iconbtn","aria-label":"Play or pause"});speeds=E("div",{class:"seg",role:"group","aria-label":"Speed"});was=null;ground;done=!1;gMax=1;gMin=0;dist(t,e){const n=this.trial.battle.frames,s=(t*2+e)*Ii,r=this.trial.battle.units[e];return Math.hypot(n[s+ae.x]-r.x,n[s+ae.z]-r.z)}drawSpeeds(){pe(this.speeds,[.5,1,2].map(t=>E("button",{"aria-pressed":String(this.field.speed===t),onclick:()=>{this.field.speed=t,this.drawSpeeds()}},t===.5?"½×":`${t}×`)))}update(t){const e=this.field,n=[...e.units.values()],s=e.time>=this.trial.battle.duration-.05;this.was!==e.playing&&(this.was=e.playing,pe(this.play,Ns(e.playing?jn.pause:s?jn.again:jn.play))),s&&!this.done?(this.done=!0,this.say.textContent=ty(this.design,this.trial.runs[0],this.trial.runs[1],this.same)):!s&&!this.say.textContent&&(this.say.textContent="Same start, same sand, same hill, both flat out.");const r=new k;n.forEach((a,o)=>{const l=ac[a.design.drive],c=(p,f,x="")=>E("div",{class:`kv ${x}`},E("span",null,p),E("span",null,f));pe(this.cards[o],E("h2",{class:o?"":"us"},o?a.design.name:`Your ${a.design.name}`),c("Speed",`${ct(a.speed*3.6)} km/h`),c("Gear",String(a.gear+1)),c("Shaft",`${ct(a.rpm)} rpm, ${Fe(a.load)} load`),c("Wheel slip",Fe(a.slip),a.slip>.3?"warn":""),c(a.design.drive==="methane"?"Coolant":"Motor",`${ct(a.tempK-273)} °C of ${l-273}`,a.hot?"them":a.tempK>l-20?"warn":""),c(a.design.drive==="methane"?"Methane left":"Charge left",a.design.drive==="methane"?`${a.store.toFixed(1)} kg`:`${a.store.toFixed(1)} kWh`),E("div",{class:"cap"},a.hot?"Overheated: power cut to 38%":a.slip>.5?"Digging itself in":a.slip>.3?"Wheels spinning":a.speed<.3&&e.time>3&&!s?"Stuck":" ")),r.set(a.x,pr(zl).at(a.x,a.z)+2.9*Xe,a.z).project(t),this.names[o].style.transform=`translate(${(r.x+1)/2*innerWidth}px, ${(1-r.y)/2*innerHeight}px) translate(-50%, -100%)`,this.names[o].style.visibility=r.z<1?"":"hidden";const h=this.trial.battle.units[o],d=Math.min(le.length,Math.hypot(a.x-h.x,a.z-h.z)),u=fu+Ci+Ci-4;this.dots[o].setAttribute("cx",String(qn+d/le.length*(pu-qn-Ss))),this.dots[o].setAttribute("cy",String(u+No-(this.ground(d)-this.gMin)/(this.gMax-this.gMin)*No))})}}const Uo="redline.match",mu="opening",nn=document.getElementById("ui");class ny{stage;field;rig;tags;director;garage;hud;phase="title";match;difficulty=ce.difficulty;orders=Ro();selected=null;verb="move";readMode=!1;auto=!0;hover=null;history=[];report=null;ownersBefore={};battleView=null;enemy=null;memory=Lo();minds=[];overlay=null;paths=new Map;sightOn=!1;statsBox=E("div",{class:"stats"});last=performance.now();lastDraw=0;frames=0;fpsCap=Number(new URLSearchParams(location.search).get("fps"))||0;constructor(){K_();const t=document.getElementById("view");this.stage=new bv(t,ce.quality),this.field=new D_(this.stage),this.rig=new N_(this.stage.camera,t,(e,n)=>this.field.ground.terrain?.at(e,n)??0),this.tags=new rM(this.field),this.director=new F_(this.field,this.rig),this.garage=new WM(this.stage,t),this.hud=new Kh(this),this.tags.onSite=e=>this.clickSite(e),this.tags.onUnit=e=>this.clickUnit(e),this.tags.onHover=e=>{this.hover=e,this.phase==="plan"&&this.drawOrders()},this.rig.onUserMove=()=>{this.phase==="battle"&&this.auto&&this.setAuto(!1)},this.field.onEvent=e=>this.battleView?.say(e),this.field.onEnd=()=>{this.phase==="battle"&&setTimeout(()=>this.phase==="battle"&&this.showReport(),900)},t.addEventListener("pointerup",e=>this.clickGround(e)),window.addEventListener("resize",()=>this.stage.resize()),window.addEventListener("keydown",e=>this.key(e)),document.addEventListener("visibilitychange",()=>this.last=performance.now()),this.title(),requestAnimationFrame(e=>this.frame(e))}clearUi(){nn.replaceChildren(),ce.showStats&&nn.append(this.statsBox),this.overlay=null,this.battleView=null}sunFor(t,e){this.stage.setSun(-.74+(t-1)*.035,.235-(t-1)*.004,e),this.field.ground.bake()}title(){this.phase="title",this.enemy?.stop.abort(),this.enemy=null,this.match=Ao({seed:mu}),this.field.load(this.match),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.field.ground.showLand(null),this.sunFor(1,.12),this.tags.hidden=!0;const t=sn(this.match,0)[0];this.rig.enabled=!1,this.rig.go({x:t.x-8,z:t.z-22,yaw:2.5,pitch:.1,dist:86},!0),this.clearUi();const e=Ul(Uo),n=DM(()=>this.open(tu(()=>{this.close(),n.look()})));n.look(),nn.append(...lM({canContinue:e?.v===1&&e.match.winner===null?`Continue, sol ${e.match.turn}`:null,start:()=>this.newMatch(),resume:()=>this.resume(),help:()=>this.openHelp(),quality:s=>this.setQuality(s),extras:[E("button",{class:"btn",onclick:()=>this.openGarage()},"Garage")],options:[n.el]}))}setQuality(t){ts({quality:t}),this.stage.setQuality(t)}newMatch(t=Math.random().toString(36).slice(2,9)){this.difficulty=ce.difficulty;const e=ru();this.match=Ao({seed:t,handicap:[1,q_[this.difficulty]],blueprints:[e,void 0],fleets:[Gd.map(n=>e[n].name),void 0]}),this.match.sides[0].parts-=$d(e),this.history=[],this.memory=Lo(),this.minds=[],this.planView=null,this.orders=Ro(),this.field.load(this.match),this.planPhase(!0)}resume(){const t=Ul(Uo);if(!t)return this.newMatch();this.match=t.match,this.difficulty=t.difficulty,this.orders=t.orders,this.history=t.history,this.memory=t.memory??Lo(),this.minds=t.minds??[],this.field.load(this.match),this.planPhase(!0)}save(){const t=this.history.map(({battle:e,...n})=>n);fc(Uo,this.match.winner===null?{v:1,match:this.match,difficulty:this.difficulty,orders:this.orders,history:t,memory:this.memory,minds:this.minds}:null)}planPhase(t=!1){this.phase="plan",this.paths.clear(),this.field.showState(this.match,0),this.sunFor(this.match.turn,this.match.dust[this.match.turn-1]??0),this.tags.hidden=!1,this.rig.enabled=!0,this.clearUi(),this.keepSensibleOrders();const e=sn(this.match,0);e.some(n=>n.id===this.selected)||(this.selected=e[0]?.id??null),this.verb="move",this.readMode=!1,t?this.rig.go(this.overview(),!0):this.rig.go(this.planView??this.overview()),this.save(),this.startEnemy(),this.hud=new Kh(this),this.hud.mount(nn),this.drawOrders()}overview(){const t=innerWidth,e=innerHeight,n=t>900?1:.15,s={l:(270*n+34)/t,r:1-(340*n+34)/t,t:136/e,b:1-186/e};return[0,.15,.3,.45,.6].map(r=>this.rig.fit(Zt,2.36+r,.92,s)).sort((r,a)=>r.dist-a.dist)[0]}planView=null;startEnemy(){const t=this.match,e=t.turn;if(this.enemy?.match===t&&this.enemy.turn===e)return;this.enemy?.stop.abort();const n=ce.commander,s=new AbortController,r={turn:e,who:JSON.stringify(n),match:t,promise:null,done:null,stop:s,model:n?.model??null,began:Date.now(),tokens:0,musing:!1,attempt:1},a=Ld(t,1),o=new Si(`${t.seed}:radio:${e}`),l=c=>Bd(e,c.best);r.promise=(async()=>{const c=await X_(a,this.difficulty),h=n?await LM({who:{engine:n.engine,model:n.model},view:a,memory:this.memory,staff:c,ask:kd,advice:ce.advice,think:ce.think,timeoutMs:ce.patience*6e4,signal:s.signal,temper:new Si(t.seed+":temper").int(kl.length),progress:(d,u,p)=>Object.assign(r,{tokens:d,musing:u,attempt:p})}):l(c);return h.radio||=_M(this.memory,e,1,t.sides[1].claim-t.sides[0].claim,d=>o.int(d)),r.done=h,this.enemy===r&&this.phase==="plan"&&this.hud.refreshCommit(),h})(),this.enemy=r}get thinking(){return!!this.enemy?.model&&!this.enemy.done}keepSensibleOrders(){const t=this.orders;this.orders={...Ro(),power:{...t.power},ascent:t.ascent,build:t.build};for(const e of sn(this.match,0)){const n=t.units[e.id];if(!n||n.do==="hold"||!n.to)continue;const s=Te(n.to);Math.hypot(s.x-e.x,s.z-e.z)<70||n.do==="raid"&&this.match.sites[n.to].owner!==1||(this.orders.units[e.id]={...n})}}garageUi=null;proving=null;shop={designs:[],slot:1,part:null,open:!0,inMatch:!1};openGarage(){this.shop.inMatch=this.phase==="plan",this.shop.designs=this.shop.inMatch?this.match.sides[0].blueprints.map(_i):ru(),this.shop.part=null,this.shop.open=!0,this.shop.inMatch&&(this.planView=this.rig.view),this.showGarage(!0)}showGarage(t){this.phase="garage",this.clearUi(),this.tags.hidden=!0,this.rig.enabled=!1,this.field.load({...Ao({seed:mu}),units:[]}),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.field.ground.showLand(null),this.stage.setSun(.12,.3,.1),this.field.ground.bake();const e=Te(kn[0]),n=e.x+20,s=e.z-65,r=this.shop;this.garage.setDesign(r.designs[r.slot]),this.garage.enter(n,this.field.ground.terrain.at(n,s),s),this.garage.wantOpen=r.open?1:0,t||this.garage.select(r.part);const a=this;this.garageUi=new JM({get designs(){return r.designs},get slot(){return r.slot},get part(){return r.part},get open(){return r.open},inMatch:r.inMatch,pickSlot(o){r.slot=o,a.garage.setDesign(r.designs[o])},pickPart(o){r.part=o,a.garage.select(o)},setOpen(o){r.open=o,a.garage.wantOpen=o?1:0},changed(){a.garage.lastInput=performance.now(),a.garage.setDesign(r.designs[r.slot]),a.keepDesigns()},drive:()=>this.testDrive(),done:()=>this.closeGarage()}),nn.append(this.garageUi.root),this.garage.inset=this.garageUi.insets()}keepDesigns(){if(XM(this.shop.designs),this.shop.inMatch){const t=this.match.sides[0].blueprints.map(n=>n.name);this.match.sides[0].blueprints=this.shop.designs.map(_i);const e=this.orders.build?t.indexOf(this.orders.build):-1;e>=0&&(this.orders.build=this.shop.designs[e].name)}}closeGarage(){if(this.garage.leave(),this.garageUi=null,!this.shop.inMatch)return this.title();const t=this.orders;this.field.load(this.match),this.planPhase(),this.orders=t,this.save(),this.changed()}testDrive(){const t=this.shop.designs[this.shop.slot],e=pn[this.shop.slot],n=jM(_i(t),e);this.garage.leave(),this.garageUi=null,this.phase="drive",this.clearUi(),this.sunFor(1,.1),this.field.speed=1,this.field.startBattle({battle:n.battle},{}),this.rig.enabled=!0,this.rig.go({x:le.x,z:le.z,yaw:le.heading+Math.PI+.62,pitch:.13,dist:50},!0),this.proving=new ey(this.field,n,t,Wd(t,this.shop.slot),()=>{this.stage.camera.clearViewOffset(),this.proving=null,this.field.playing=!1,this.showGarage(!1)}),nn.append(this.proving.root)}route(t){const e=this.orders.units[t],n=this.match.units.find(a=>a.id===t);if(!n||!e||e.do==="hold"||!e.to)return null;const s=`${t}:${e.do}:${e.to}`;let r=this.paths.get(s);if(!r){const a=Te(e.to),o=this.field.ground.terrain,l=wd(ye(n.design)),[c,h]=uc(a,0,0),d=Object.values(this.match.sides[0].intel).filter(p=>p.turn>=this.match.turn-1),u=ma(o,n.x,n.z,c,h,{climb:l,hide:e.do==="sneak"?3:e.do==="raid"?1.2:0,avoid:d});r={path:u,time:jv(o,u,n.x,n.z,ji[e.do],l)},this.paths.set(s,r)}return r}eta(t){return this.route(t)?.time??null}select(t,e=!1){this.selected=t,this.readMode=!1;const n=this.match.units.find(r=>r.id===t),s=t?this.orders.units[t]:void 0;this.verb=s?s.do:"move",n&&e&&this.rig.go({x:n.x,z:n.z,dist:Math.min(this.rig.view.dist,420)}),this.changed()}setVerb(t){if(!this.selected)return;this.verb=t,this.readMode=!1;const e=this.orders.units[this.selected];t==="hold"?this.orders.units[this.selected]={do:"hold",to:null}:e?.to&&(t!=="raid"||this.match.sites[e.to].owner===1)&&(this.orders.units[this.selected]={do:t,to:e.to}),this.changed()}toggleRead(){this.readMode=!this.readMode,this.changed()}changed(){this.hud.refresh(),this.drawOrders()}menu(){this.openMenu()}enemyLine(){const t=this.enemy;return t?.done?"Karst has sealed its orders":t?.model?`${t.model} is planning, ${this.waitLine()}`:"Karst is planning"}radio(){return this.enemy?.done?.radio??""}waitLine(){const t=this.enemy;if(!t)return"";const e=Math.floor((Date.now()-t.began)/1e3),n=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;return t.tokens?`${n}, ${t.tokens} tokens ${t.musing?"of thinking":"written"}${t.attempt>1?", second try":""}`:`${n}, waiting for its first word`}clickSite(t){if(this.phase!=="plan"||this.overlay)return;if(this.readMode)return this.orders.read=this.orders.read===t?null:t,this.readMode=!1,this.changed();if(!this.selected)return;let e=this.verb==="hold"?"move":this.verb;e==="raid"&&(this.match.sites[t].owner!==1||t===kn[1])&&(e="move"),this.verb=e,this.orders.units[this.selected]={do:e,to:t},this.changed()}clickUnit(t){if(this.phase==="plan"){const e=this.match.units.find(n=>n.id===t);e&&e.side===0&&!e.fixed?this.select(t):e&&this.clickSite(mr(e.x,e.z).site.id)}else this.phase==="battle"&&(this.setAuto(!1),this.follow=t)}follow=null;ray=new wp;clickGround(t){if(this.phase!=="plan"||this.rig.moved>6||t.button!==0||this.overlay)return;this.ray.setFromCamera(new Rt(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight)*2+1),this.stage.camera);const e=this.field.ground.terrain,n=this.ray.ray.origin.clone(),s=this.ray.ray.direction;for(let r=0;r<900;r++)if(n.addScaledVector(s,4),Math.abs(n.x)<800&&Math.abs(n.z)<800&&n.y<e.at(n.x,n.z)){const a=sn(this.match,0).map(l=>({x:l,d:Math.hypot(l.x-n.x,l.z-n.z)})).sort((l,c)=>l.d-c.d)[0];if(a&&a.d<14)return this.select(a.x.id);const o=mr(n.x,n.z);o.dist<75&&this.clickSite(o.site.id);return}}drawOrders(){if(this.phase!=="plan")return;const t=this.field.supplyRibbons(this.match);for(const s of sn(this.match,0)){const r=this.route(s.id);if(!r)continue;const a=s.id===this.selected;t.push({points:[[s.x,s.z],...r.path],color:ir[0],width:a?3:2,dash:this.orders.units[s.id].do==="sneak"?9:22,arrow:!0,alpha:a?.95:.6})}this.field.setRibbons(t);const e=[],n=this.match.units.find(s=>s.id===this.selected);if(n&&e.push({x:n.x,z:n.z,r:13,color:ir[0],alpha:.95}),this.orders.read){const s=Te(this.orders.read);e.push({x:s.x,z:s.z,r:62,color:ir[1],alpha:.9,width:2},{x:s.x,z:s.z,r:Sd,color:ir[1],alpha:.4,dash:20})}if(this.hover&&Rl(this.hover)){const s=Te(this.hover);e.push({x:s.x,z:s.z,r:58,color:15919839,alpha:.7})}this.field.setRings(e),this.field.ground.showLand(Object.fromEntries(Zt.map(s=>[s.id,this.match.sites[s.id].owner])));for(const s of Zt)this.tags.setNote(s.id,this.match.sites[s.id].wrecked>0?"sabotaged":""),this.tags.setTip(s.id,nM(this.match,s.id));this.showSight()}showSight(){const t=this.match.units.find(e=>e.id===this.selected);if(!this.sightOn||!t||this.phase!=="plan")return this.field.ground.showSight(null);this.field.ground.showSight({x:t.x,z:t.z,eye:5,range:Ua(this.match.dust[this.match.turn-1]??0)})}busy=!1;async execute(){if(!(this.phase!=="plan"||this.busy||!this.enemy)){this.busy=!0;try{const t=this.enemy;if(!t.done&&t.model){let n=!1;this.open(kM({model:t.model,status:()=>this.waitLine(),giveUp:()=>t.stop.abort(),back:()=>{n=!0,this.close()}}));const s=this.overlay;for(;!t.done&&!n&&this.overlay===s;)await Promise.race([t.promise,new Promise(r=>setTimeout(r,150))]);if(this.overlay===s&&this.close(),!t.done)return}const e=await t.promise;if(this.phase!=="plan"||this.enemy!==t)return;this.ownersBefore=Object.fromEntries(Object.entries(this.match.sites).map(([n,s])=>[n,s.owner])),this.report=V_(this.match,[this.orders,e.orders]),this.planView=this.rig.view,this.history.push(this.report),this.minds.push(e),this.memory.radio.push({turn:this.report.turn,from:"me",text:e.radio}),xM(this.memory,this.report,1),this.save(),this.startBattle()}finally{this.busy=!1}}}startBattle(){this.phase="battle",this.clearUi(),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.field.ground.showLand(null),this.rig.enabled=!0,this.auto=!0,this.follow=null,this.director.reset(),this.field.startBattle(this.report,this.ownersBefore);const t=E("header",{class:"top"});Fl(t,{...this.match,turn:this.report.turn,sides:this.match.sides.map((e,n)=>({...e,claim:e.claim-this.report.claimGain[n]}))},()=>this.openMenu()),nn.append(t),this.battleView=new aM({field:this.field,auto:!0,setAuto:e=>this.setAuto(e),finish:()=>this.showReport(),watched:()=>this.watched()}),this.battleView.mount(nn)}watched(){const t=this.auto?this.director.watching:this.follow??this.director.watching,e=t?this.field.units.get(t):null;return e&&e.hp>0&&this.field.isVisible(e)?e:null}setAuto(t){this.auto=t,t&&(this.director.reset(),this.follow=null),this.battleView&&(this.battleView.host.auto=t,this.battleView.refresh())}showReport(){if(this.phase!=="battle")return;this.phase="report",this.field.playing=!1,this.clearUi(),this.field.seek(this.report.battle.duration),this.field.keepWrecks(),this.tags.hidden=!0;const t=E("header",{class:"top"});Fl(t,this.match,()=>this.openMenu()),nn.append(t,pM(this.match,this.report,{next:()=>this.match.winner!==null?this.showEnd():this.planPhase(),again:()=>this.replay(),mind:NM(this.report,this.minds[this.minds.length-1],()=>this.openMind(),{failed:this.failedInARow(),open:()=>this.openPicker()})})),this.match.winner===null&&this.startEnemy(),this.focusFirst()}failedInARow(){let t=0;for(;t<this.minds.length&&Od(this.minds[this.minds.length-1-t]);)t++;return t}openPicker(){this.open(tu(()=>{this.close(),this.swapCommander()}))}swapCommander(){!this.enemy||this.overlay||this.busy||this.phase!=="plan"&&this.phase!=="report"||this.match.winner!==null||this.enemy.who!==JSON.stringify(ce.commander)&&(this.enemy.stop.abort(),this.enemy=null,this.startEnemy(),this.phase==="plan"&&this.hud.refreshCommit())}slowNote=E("div",{class:"slownote"});replay(){this.tags.hidden=!1,this.startBattle()}showEnd(){this.phase="end",this.clearUi(),this.tags.hidden=!0;const t=this.match.winner;if(this.match.reason==="ascent"&&t!=="draw"&&t!==null){const e=Te(kn[t]);this.field.startLaunch(t),this.rig.go({x:e.x,z:e.z,dist:260,pitch:.16,yaw:2.4},!0)}else{const e=Te(kn[t===1?1:0]);this.rig.go({x:e.x,z:e.z,dist:190,pitch:.2,yaw:2.36+(t===1?.5:0)},!0)}nn.append(mM(this.match,this.history,{fresh:()=>this.newMatch(),title:()=>this.title(),again:()=>this.replay(),mind:()=>this.openMind()})),this.focusFirst()}focusFirst(){nn.querySelector(".sheet .btn.go")?.focus({preventScroll:!0})}open(t){this.overlay?.remove(),this.overlay=t,nn.append(t),t.querySelector(".btn.go")?.focus({preventScroll:!0})}close=()=>{this.overlay?.remove(),this.overlay=null,ce.showStats?nn.append(this.statsBox):this.statsBox.remove()};openHelp(){this.open(cM(this.close))}openMind(){this.open(FM(this.minds,this.history,this.close))}openMenu(){this.field.playing=!1,this.open(hM({close:this.close,quit:()=>this.title(),help:()=>this.openHelp(),mind:this.minds.length?()=>this.openMind():null,commander:()=>this.openPicker(),quality:t=>this.setQuality(t)}))}key(t){if(!(t.target?.closest?.("input,select,textarea")&&t.key!=="Escape")){if(t.key==="Escape"){this.overlay?this.close():this.readMode?this.toggleRead():this.phase==="garage"?this.shop.part?(this.shop.part=null,this.garage.select(null),this.garageUi?.refresh()):this.closeGarage():this.phase==="drive"?this.proving?.leave():this.phase!=="title"&&this.openMenu();return}if(!(this.overlay||t.ctrlKey||t.metaKey||t.altKey))if(this.phase==="plan"){const e=sn(this.match,0);if(t.key==="Tab"&&!t.target?.closest?.("button")){const n=e.findIndex(s=>s.id===this.selected);this.select(e[(n+(t.shiftKey?e.length-1:1))%e.length]?.id??null)}else if(/^[1-5]$/.test(t.key))this.setVerb(Hi[+t.key-1]);else if(t.key==="r")this.toggleRead();else if(t.key==="c")this.rig.go(this.overview());else if(t.key==="v")this.sightOn=!this.sightOn,this.showSight();else if(t.key==="Enter"&&!t.target?.closest?.("button"))this.execute();else return;t.preventDefault()}else this.phase==="battle"&&t.key===" "&&(t.preventDefault(),this.battleView?.toggle())}}targetFps(){return document.hidden?1:this.fpsCap?this.fpsCap:this.thinking&&this.phase==="battle"||this.thinking&&this.phase==="drive"?this.field.playing?15:8:this.thinking?performance.now()-Math.max(this.rig.lastInput,this.garage.lastInput)<700?24:8:this.stage.settings.fps}frame(t){requestAnimationFrame(r=>this.frame(r));const e=this.targetFps();if(t-this.lastDraw<1e3/e-3)return;const n=t-this.last;this.last=this.lastDraw=t;const s=Math.min(.25,Math.max(0,n/1e3));this.step(s),e>=60&&n<400&&this.stage.adapt(n)}lastTick=0;tick(){if(performance.now()-this.lastTick<1e3)return;if(this.lastTick=performance.now(),this.swapCommander(),this.phase==="plan"&&this.thinking){const e=document.querySelector(".commit .go small");e&&(e.textContent=this.enemyLine())}this.thinking&&(this.phase==="battle"||this.phase==="drive")?this.slowNote.isConnected||(this.slowNote.textContent=`The picture runs slower while ${this.enemy.model} plans`,nn.append(this.slowNote)):this.slowNote.remove()}step(t){if(this.tick(),(this.phase==="title"||this.phase==="end")&&this.rig.go({yaw:this.rig.view.yaw+t*.006}),this.phase==="battle"){if(this.auto)this.director.update(this.field.playing?t*this.field.speed:0);else if(this.follow){const e=this.field.units.get(this.follow);e&&this.rig.go({x:e.x,z:e.z})}}if(this.phase==="drive"){const[e,n]=[...this.field.units.values()],s=e&&n&&Math.hypot(e.x-n.x,e.z-n.z)<45;e&&this.rig.go({x:s?(e.x+n.x)/2:e.x,z:s?(e.z+n.z)/2:e.z}),this.stage.camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*.23,innerWidth,innerHeight)}if(this.field.update(t),this.garage.active?(this.garageUi&&(this.garage.inset=this.garageUi.insets()),this.garage.update(t),this.garageUi?.place(this.garage.tags()),this.stage.aimShadow(this.garage.focus,22)):(this.rig.update(t),this.stage.aimShadow(this.rig.target,Math.max(60,Math.min(420,this.rig.dist*.75)))),this.proving?.update(this.stage.camera),this.stage.sky.position.copy(this.stage.camera.position),this.stage.camera.updateMatrixWorld(),this.tags.update(this.stage.camera,this.phase==="plan"?this.selected:null,this.hover,this.ghosts()),this.battleView?.update(),this.stage.render(),this.frames++,ce.showStats){const e=this.stage.memory(),n=this.stage.stats;this.statsBox.textContent=`video memory  ~${ct(e.total)} MB
triangles     ${ct(n.triangles)}
draw calls    ${n.calls}
resolution    ${Math.round(this.stage.scale*100)}%
frame         ${n.ms.toFixed(1)} ms`}}none=new Set;ghosts(){if(this.phase!=="plan")return this.none;const t=new Set;for(const e of Object.values(this.match.sides[0].intel))e.turn<this.match.turn-1&&t.add(e.id);return t}}window.redline=new ny;
