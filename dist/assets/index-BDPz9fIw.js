(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Qo="188",Lu=0,Dl=1,Du=2,Ps=1,Iu=2,Es=3,Ui=0,$e=1,un=2,ns=0,Ls=1,kr=2,Il=3,Nl=4,ih=5,ts=100,Nu=101,Uu=102,Fu=103,sh=104,Ou=200,Xa=201,ku=202,Bu=203,rh=204,ah=205,zu=206,Hu=207,Gu=208,Vu=209,Wu=210,$u=211,Xu=212,qu=213,Yu=214,qa=0,Ya=1,Ka=2,Ds=3,Za=4,Ja=5,Qa=6,ja=7,jo=0,Ku=1,Zu=2,Bn=0,oh=1,lh=2,ch=3,hh=4,uh=5,dh=6,fh=7,ph=300,_i=301,Fi=302,Tr=303,Ar=304,Br=1e3,ti=1001,to=1002,_e=1003,la=1004,Ul=1005,we=1006,Ju=1007,Mi=1008,Ke=1009,mh=1010,gh=1011,Is=1012,tl=1013,Vn=1014,dn=1015,gn=1016,el=1017,nl=1018,ss=1020,xh=35902,vh=35899,_h=1021,Mh=1022,fn=1023,ri=1026,Qn=1027,jr=1028,il=1029,zn=1030,sl=1031,rl=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,zr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,vo=37814,_o=37815,Mo=37816,So=37817,yo=37818,bo=37819,wo=37820,Eo=37821,To=36492,Ao=36494,Ro=36495,Co=36283,Po=36284,Hr=36285,Lo=36286,Qu=3200,Gr=0,ju=1,pi="",cn="srgb",Ns="srgb-linear",Vr="linear",ie="srgb",ca=7680,td=519,ed=512,nd=513,id=514,Sh=515,sd=516,rd=517,yh=518,bh=519,ad=35044,od=35048,Fl="300 es",An=2e3,Us=2001;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){const i=Wr("canvas");return i.style.display="block",i}const Ol={};function kl(...i){const t="THREE."+i.shift();console.log(t,...i)}function wh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=wh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=wh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){const t=i.join(" ");t in Ol||(Ol[t]=!0,Ut(...i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ud={[qa]:qa,[Ka]:Qa,[Za]:Za,[Ds]:Ja,[Ya]:Ya,[Qa]:Ka,[ja]:ja,[Ja]:Ds};class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=Math.PI/180,Do=180/Math.PI;function Ws(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function dd(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function al(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class At{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==m||h!==g){let p=l*u+c*m+h*g+d*v;p<0&&(u=-u,m=-m,g=-g,v=-v,p=-p);let f=1-o;if(p<.9995){const _=Math.acos(p),T=Math.sin(_);f=Math.sin(f*_)/T,o=Math.sin(o*_)/T,l=l*f+u*o,c=c*f+m*o,h=h*f+g*o,d=d*f+v*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+g*o,d=d*f+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new k,Bl=new pn;class Ft{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],_=s[1],T=s[4],w=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*p+o*T+l*b,r[6]=a*f+o*w+l*x,r[1]=c*v+h*_+d*A,r[4]=c*p+h*T+d*b,r[7]=c*f+h*w+d*x,r[2]=u*v+m*_+g*A,r[5]=u*p+m*T+g*b,r[8]=u*f+m*w+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Ft,zl=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){const i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const Xt=md();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class gd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Wr("canvas")),Hi.width=t.width,Hi.height=t.height;const s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xd=0;class ol{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pa(s[a].image)):r.push(pa(s[a]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let vd=0;const ma=new k;class Xe extends ki{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=ti,s=ti,r=we,a=Mi,o=fn,l=Ke,c=Xe.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ws(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=ph;Xe.DEFAULT_ANISOTROPY=1;class me{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Vt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,w=(m+1)/2,A=(f+1)/2,b=(h+u)/4,x=(d+v)/4,M=(g+p)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ol(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends _d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eh extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Md extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ht{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,v,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,yd)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ci.crossVectors(n,Je),ci.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ci.crossVectors(n,Je)),ci.normalize(),Ks.crossVectors(Je,ci),s[0]=ci.x,s[4]=Ks.x,s[8]=Je.x,s[1]=ci.y,s[5]=Ks.y,s[9]=Je.y,s[2]=ci.z,s[6]=Ks.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],_=n[3],T=n[7],w=n[11],A=n[15],b=s[0],x=s[4],M=s[8],I=s[12],R=s[1],F=s[5],L=s[9],D=s[13],C=s[2],E=s[6],V=s[10],z=s[14],H=s[3],G=s[7],Y=s[11],it=s[15];return r[0]=a*b+o*R+l*C+c*H,r[4]=a*x+o*F+l*E+c*G,r[8]=a*M+o*L+l*V+c*Y,r[12]=a*I+o*D+l*z+c*it,r[1]=h*b+d*R+u*C+m*H,r[5]=h*x+d*F+u*E+m*G,r[9]=h*M+d*L+u*V+m*Y,r[13]=h*I+d*D+u*z+m*it,r[2]=g*b+v*R+p*C+f*H,r[6]=g*x+v*F+p*E+f*G,r[10]=g*M+v*L+p*V+f*Y,r[14]=g*I+v*D+p*z+f*it,r[3]=_*b+T*R+w*C+A*H,r[7]=_*x+T*F+w*E+A*G,r[11]=_*M+T*L+w*V+A*Y,r[15]=_*I+T*D+w*z+A*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15],_=l*m-c*u,T=o*m-c*d,w=o*u-l*d,A=a*m-c*h,b=a*u-l*h,x=a*d-o*h;return e*(v*_-p*T+f*w)-n*(g*_-p*A+f*b)+s*(g*T-v*A+f*x)-r*(g*w-v*b+p*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],_=e*o-n*a,T=e*l-s*a,w=e*c-r*a,A=n*l-s*o,b=n*c-r*o,x=s*c-r*l,M=h*v-d*g,I=h*p-u*g,R=h*f-m*g,F=d*p-u*v,L=d*f-m*v,D=u*f-m*p,C=_*D-T*L+w*F+A*R-b*I+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return t[0]=(o*D-l*L+c*F)*E,t[1]=(s*L-n*D-r*F)*E,t[2]=(v*x-p*b+f*A)*E,t[3]=(u*b-d*x-m*A)*E,t[4]=(l*R-a*D-c*I)*E,t[5]=(e*D-s*R+r*I)*E,t[6]=(p*w-g*x-f*T)*E,t[7]=(h*x-u*w+m*T)*E,t[8]=(a*L-o*R+c*M)*E,t[9]=(n*R-e*L-r*M)*E,t[10]=(g*b-v*w+f*_)*E,t[11]=(d*w-h*b-m*_)*E,t[12]=(o*I-a*F-l*M)*E,t[13]=(e*F-n*I+s*M)*E,t[14]=(v*T-g*A-p*_)*E,t[15]=(h*A-d*T+u*_)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,v=a*h,p=a*d,f=o*d,_=l*c,T=l*h,w=l*d,A=n.x,b=n.y,x=n.z;return s[0]=(1-(v+f))*A,s[1]=(m+w)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(m-w)*b,s[5]=(1-(u+f))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),l=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,d=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===An)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new k,Sn=new Ht,Sd=new k(0,0,0),yd=new k(1,1,1),ci=new k,Ks=new k,Je=new k,Gl=new Ht,Vl=new pn;class Cn{constructor(t=0,e=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bd=0;const Wl=new k,Vi=new pn,$n=new Ht,Zs=new k,ms=new k,wd=new k,Ed=new pn,$l=new k(1,0,0),Xl=new k(0,1,0),ql=new k(0,0,1),Yl={type:"added"},Td={type:"removed"},Wi={type:"childadded",child:null},ga={type:"childremoved",child:null};let xa=!0,va=!0;class nn extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new k,e=new Cn,n=new pn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ft}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=xa,this.matrixWorldAutoUpdate=va,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ms,Zs,this.up):$n.lookAt(Zs,ms,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix($n),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),va}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),va=t}}nn.DEFAULT_UP=new k(0,1,0);class ni extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ad={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ad)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=dd(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ma(a,r,t+1/3),this.g=Ma(a,r,t),this.b=Ma(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Xt.workingToColorSpace(ke.copy(this),t),Math.round(Vt(ke.r*255,0,255))*65536+Math.round(Vt(ke.g*255,0,255))*256+Math.round(Vt(ke.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=cn){Xt.workingToColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(Ti),yn.s===0&&(yn.h=Ti.h),Ti.s===0&&(Ti.h=yn.h);const n=ua(yn.h,Ti.h,e),s=ua(yn.s,Ti.s,e),r=ua(yn.l,Ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Dt;Dt.NAMES=Th;class No extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bn=new k,Xn=new k,Sa=new k,qn=new k,$i=new k,Xi=new k,Kl=new k,ya=new k,ba=new k,wa=new k,Ea=new me,Ta=new me,Aa=new me;class mi{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Xn.subVectors(n,e),Sa.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(Sa),c=Xn.dot(Xn),h=Xn.dot(Sa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ea,r.x),a.addScaledVector(Ta,r.y),a.addScaledVector(Aa,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;$i.subVectors(s,n),Xi.subVectors(r,n),ya.subVectors(t,n);const l=$i.dot(ya),c=Xi.dot(ya);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);const h=$i.dot(ba),d=Xi.dot(ba);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);wa.subVectors(t,r);const m=$i.dot(wa),g=Xi.dot(wa);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Xi,o);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Kl.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Kl,o);const f=1/(p+v+u);return a=v*f,o=u*f,e.copy(n).addScaledVector($i,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gs),Qs.subVectors(this.max,gs),qi.subVectors(t.a,gs),Yi.subVectors(t.b,gs),Ki.subVectors(t.c,gs),!Ra(Rd,qi,Yi,Ki,Qs)))return!1;hi.subVectors(Yi,qi),ui.subVectors(Ki,Yi),Ai.subVectors(qi,Ki);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ai.z,Ai.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ai.z,0,-Ai.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ai.y,Ai.x,0];return Ra(e,qi,Yi,Ki,Qs)?(js.crossVectors(hi,ui),e=[js.x,js.y,js.z],Ra(e,qi,Yi,Ki,Qs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new k,new k,new k,new k,new k,new k,new k,new k],wn=new k,Js=new Bi,qi=new k,Yi=new k,Ki=new k,hi=new k,ui=new k,Ai=new k,gs=new k,Qs=new k,js=new k,Ri=new k,Rd=[1,0,0,0,1,0,0,0,1];function Ra(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);const o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const be=new k,tr=new At;let Cd=0;class Hn extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?al(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):pd(t,this.array)}}class Ah extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rh extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Pd=new Bi,xs=new k,Ca=new k;class $s{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Ca)),this.expandByPoint(xs.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ld=0;const ln=new Ht,Pa=new nn,Zi=new k,Qe=new Bi,vs=new Bi,Ln=new k,er=new k,nr=new k;class Ae extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Rh:Ah)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Pa.lookAt(t),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(er.addVectors(this.boundingBox.min,Qe.min),nr.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(er),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(er.addVectors(Qe.min,vs.min),nr.addVectors(Qe.max,vs.max),Qe.expandByPoint(er),Qe.expandByPoint(nr)):(Qe.expandByPoint(vs.min),Qe.expandByPoint(vs.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ln.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Ln.add(Zi)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;const h=new k,d=new k,u=new k,m=new At,g=new At,v=new At,p=new k,f=new k;function _(I,R,F){c[I]=c[R]=c[F]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(m),v.sub(m);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(L),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(L),o[I].add(p),o[R].add(p),o[F].add(p),l[I].add(f),l[R].add(f),l[F].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){const F=T[I],L=F.start,D=F.count;for(let C=L,E=Math.min(t.count,L+D);C<E;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const w=new k,A=new k,b=new k,x=new k;function M(I){b.fromBufferAttribute(s,I),x.copy(b);const R=o[I];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,R);const L=A.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new Hn(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const La=new k,Dd=new k,Id=new Ft;class fi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=La.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(La),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Id.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Nd=0;class hs extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Ls,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Kn=new k,Da=new k,ir=new k,sr=new k;class Ch{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),sr.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ir),o=sr.dot(this.direction),l=-sr.dot(ir),c=sr.lengthSq(),h=Math.abs(1-a*a);let d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Da).addScaledVector(ir,u),m}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,f=n.x-a.x,_=n.y-a.y,T=n.z-a.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(h);let x,M,I,R,F,L,D,C,E,V,z,H;if(w>=A&&w>=b?(I=l,L=d,E=g,H=f,l>=0?(x=c,M=h,R=u,F=m,D=v,C=p,V=_,z=T):(x=h,M=c,R=m,F=u,D=p,C=v,V=T,z=_)):A>=b?(I=c,L=u,E=v,H=_,c>=0?(x=h,M=l,R=m,F=d,D=p,C=g,V=T,z=f):(x=l,M=h,R=d,F=m,D=g,C=p,V=f,z=T)):(I=h,L=m,E=p,H=T,h>=0?(x=l,M=c,R=d,F=u,D=g,C=v,V=f,z=_):(x=c,M=l,R=u,F=d,D=v,C=g,V=_,z=f)),I===0)return null;const G=x/I,Y=M/I,it=1/I,vt=R-G*L,Ot=F-Y*L,Z=D-G*E,rt=C-Y*E,_t=V-G*H,Et=z-Y*H,ft=_t*rt-Et*Z,It=vt*Et-Ot*_t,pe=Z*Ot-rt*vt;if(s){if(ft<0||It<0||pe<0)return null}else if((ft<0||It<0||pe<0)&&(ft>0||It>0||pe>0))return null;const Rt=ft+It+pe;if(Rt===0)return null;const Zt=it*(ft*L+It*E+pe*H);return(Rt>0?Zt<0:Zt>0)?null:this.at(Zt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cl extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Zl=new Ht,Ci=new Ch,rr=new $s,Jl=new k,ar=new k,or=new k,lr=new k,Ql=new k,jl=new k,tc=new k,cr=new At,hr=new At,ur=new At,Ia=new me,dr=new me,ec=new k,fr=new k;class Se extends nn{constructor(t=new Ae,e=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){dr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(Ia.fromBufferAttribute(a[c],e),o?dr.addScaledVector(Ia,d):dr.addScaledVector(Ia.sub(n),d))}n.add(dr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(rr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(rr,Jl)===null||Ci.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=a[p.materialIndex],_=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=_,A=T;w<A;w+=3){const b=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);s=pr(this,f,t,n,c,h,d,b,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const _=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=pr(this,a,t,n,c,h,d,_,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=a[p.materialIndex],_=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=_,A=T;w<A;w+=3){const b=w,x=w+1,M=w+2;s=pr(this,f,t,n,c,h,d,b,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const _=p,T=p+1,w=p+2;s=pr(this,a,t,n,c,h,d,_,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Ud(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ar),i.getVertexAttribute("position",l,or),i.getVertexAttribute("position",c,lr);const h=Ud(i,t,e,n,ar,or,lr,ec);if(h){const d=new k;mi.getBarycoord(ec,ar,or,lr,d),s&&(i.getVertexAttribute("uv",o,cr),i.getVertexAttribute("uv",l,hr),i.getVertexAttribute("uv",c,ur),h.uv=new At().addScaledVector(cr,d.x).addScaledVector(hr,d.y).addScaledVector(ur,d.z)),r&&(i.getVertexAttribute("uv1",o,cr),i.getVertexAttribute("uv1",l,hr),i.getVertexAttribute("uv1",c,ur),h.uv1=new At().addScaledVector(cr,d.x).addScaledVector(hr,d.y).addScaledVector(ur,d.z)),a&&(i.getVertexAttribute("normal",o,Ql),i.getVertexAttribute("normal",l,jl),i.getVertexAttribute("normal",c,tc),h.normal=new k().addScaledVector(Ql,d.x).addScaledVector(jl,d.y).addScaledVector(tc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};mi.getNormal(ar,or,lr,u.normal),h.face=u,h.barycoord=d}return h}class Ii extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uo extends Hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new Ht,nc=new Ht,mr=[],ic=new Bi,Fd=new Ht,_s=new Se,Ms=new $s;class Si extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),ic.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(ic)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ms.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),nc.multiplyMatrices(n,Ji),_s.matrixWorld=nc,_s.raycast(t,mr);for(let a=0,o=mr.length;a<o;a++){const l=mr[a];l.instanceId=r,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,jr,dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Pi=new $s,Od=new At(.5,.5),gr=new k;class Fs{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],v=r[9],p=r[10],f=r[11],_=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,f-g,A-_).normalize(),s[1].setComponents(c+a,m+h,f+g,A+_).normalize(),s[2].setComponents(c+o,m+d,f+v,A+T).normalize(),s[3].setComponents(c-o,m-d,f-v,A-T).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,m-u,f-p,A-w).normalize();else if(s[4].setComponents(c-l,m-u,f-p,A-w).normalize(),e===An)s[5].setComponents(c+l,m+u,f+p,A+w).normalize();else if(e===Us)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);const e=Od.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(gr.x=s.normal.x>0?t.max.x:t.min.x,gr.y=s.normal.y>0?t.max.y:t.min.y,gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sc=new Ht;class hl{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(sc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new hl().copy(this)}}class Ph extends Xe{constructor(t=[],e=_i,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rs extends Xe{constructor(t,e,n=Vn,s,r,a,o=_e,l=_e,c,h=ri,d=1){if(h!==ri&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Lh extends rs{constructor(t,e=Vn,n=_i,s,r,a=_e,o=_e,l,c=ri){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Dh extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class zi extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function g(v,p,f,_,T,w,A,b,x,M,I){const R=w/x,F=A/M,L=w/2,D=A/2,C=b/2,E=x+1,V=M+1;let z=0,H=0;const G=new k;for(let Y=0;Y<V;Y++){const it=Y*F-D;for(let vt=0;vt<E;vt++){const Ot=vt*R-L;G[v]=Ot*_,G[p]=it*T,G[f]=C,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[f]=b>0?1:-1,h.push(G.x,G.y,G.z),d.push(vt/x),d.push(1-Y/M),z+=1}}for(let Y=0;Y<M;Y++)for(let it=0;it<x;it++){const vt=u+it+E*Y,Ot=u+it+E*(Y+1),Z=u+(it+1)+E*(Y+1),rt=u+(it+1)+E*Y;l.push(vt,Ot,rt),l.push(Ot,Z,rt),H+=6}o.addGroup(m,H,I),m+=H,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ul extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,m=2*d+u,g=n*2+r,v=s+1,p=new k,f=new k;for(let _=0;_<=g;_++){let T=0,w=0,A=0,b=0;if(_<=n){const I=_/n,R=I*Math.PI/2;w=-h-t*Math.cos(R),A=t*Math.sin(R),b=-t*Math.cos(R),T=I*d}else if(_<=n+r){const I=(_-n)/r;w=-h+I*e,A=t,b=0,T=d+I*u}else{const I=(_-n-r)/n,R=I*Math.PI/2;w=h+t*Math.sin(R),A=t*Math.cos(R),b=t*Math.sin(R),T=d+u+I*d}const x=Math.max(0,Math.min(1,T/m));let M=0;_===0?M=-.5/s:_===g&&(M=.5/s);for(let I=0;I<=s;I++){const R=I/s,F=R*Math.PI*2,L=Math.sin(F),D=Math.cos(F);f.x=-A*D,f.y=w,f.z=A*L,o.push(f.x,f.y,f.z),p.set(-A*D,b,A*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,x)}if(_>0){const I=(_-1)*v;for(let R=0;R<s;R++){const F=I+R,L=I+R+1,D=_*v+R,C=_*v+R+1;a.push(F,L,D),a.push(L,C,D)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Oi extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],m=[];let g=0;const v=[],p=n/2;let f=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(m,2));function _(){const w=new k,A=new k;let b=0;const x=(e-t)/n;for(let M=0;M<=r;M++){const I=[],R=M/r,F=R*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,C=D*l+o,E=Math.sin(C),V=Math.cos(C);A.x=F*E,A.y=-R*n+p,A.z=F*V,d.push(A.x,A.y,A.z),w.set(E,x,V).normalize(),u.push(w.x,w.y,w.z),m.push(D,1-R),I.push(g++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){const R=v[I][M],F=v[I+1][M],L=v[I+1][M+1],D=v[I][M+1];(t>0||I!==0)&&(h.push(R,F,D),b+=3),(e>0||I!==r-1)&&(h.push(F,L,D),b+=3)}c.addGroup(f,b,0),f+=b}function T(w){const A=g,b=new At,x=new k;let M=0;const I=w===!0?t:e,R=w===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,p*R,0),u.push(0,R,0),m.push(.5,.5),g++;const F=g;for(let L=0;L<=s;L++){const C=L/s*l+o,E=Math.cos(C),V=Math.sin(C);x.x=I*V,x.y=p*R,x.z=I*E,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=E*.5+.5,b.y=V*.5*R+.5,m.push(b.x,b.y),g++}for(let L=0;L<s;L++){const D=A+L,C=F+L;w===!0?h.push(C,C+1,D):h.push(C+1,C,D),M+=3}c.addGroup(f,M,w===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends Oi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new dl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fl extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const T=new k,w=new k,A=new k;for(let b=0;b<e.length;b+=3)m(e[b+0],T),m(e[b+1],w),m(e[b+2],A),l(T,w,A,_)}function l(_,T,w,A){const b=A+1,x=[];for(let M=0;M<=b;M++){x[M]=[];const I=_.clone().lerp(w,M/b),R=T.clone().lerp(w,M/b),F=b-M;for(let L=0;L<=F;L++)L===0&&M===b?x[M][L]=I:x[M][L]=I.clone().lerp(R,L/F)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){const R=Math.floor(I/2);I%2===0?(u(x[M][R+1]),u(x[M+1][R]),u(x[M][R])):(u(x[M][R+1]),u(x[M+1][R+1]),u(x[M+1][R]))}}function c(_){const T=new k;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(_),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){const _=new k;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];const w=p(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;a.push(w,1-A)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const T=a[_+0],w=a[_+2],A=a[_+4],b=Math.max(T,w,A),x=Math.min(T,w,A);b>.9&&x<.1&&(T<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,T){const w=_*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function g(){const _=new k,T=new k,w=new k,A=new k,b=new At,x=new At,M=new At;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),b.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),A.copy(_).add(T).add(w).divideScalar(3);const F=p(A);v(b,R+0,_,F),v(x,R+2,T,F),v(M,R+4,w,F)}}function v(_,T,w,A){A<0&&_.x===1&&(a[T]=_.x-1),w.x===0&&w.z===0&&(a[T]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.vertices,t.indices,t.radius,t.detail)}}class pl extends fl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class Os extends Ae{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Vt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new k,u=new At,m=new k,g=new k,v=new k;let p=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-p,m.z=f*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let _=0;_<=e;_++){const T=n+_*h*s,w=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*w,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);const x=l[3*b+0]*w,M=l[3*b+1],I=l[3*b+0]*A;c.push(x,M,I)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){const w=T+_*t.length,A=w,b=w+t.length,x=w+t.length+1,M=w+1;r.push(A,b,M),r.push(x,M,b)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.points,t.segments,t.phiStart,t.phiLength)}}class Wn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const _=f*u-a;for(let T=0;T<c;T++){const w=T*d-r;g.push(w,-_,0),v.push(0,0,1),p.push(T/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){const T=_+c*f,w=_+c*(f+1),A=_+1+c*(f+1),b=_+1+c*f;m.push(T,w,b),m.push(w,A,b)}this.setIndex(m),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ks extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new k,u=new k,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){const _=[],T=f/n,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A);let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const I=M/e,R=s+I*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(I+x,1-T),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const T=h[f][_+1],w=h[f][_],A=h[f+1][_],b=h[f+1][_+1];(f!==0||a>0)&&m.push(T,w,b),(f!==n-1||l<Math.PI)&&m.push(w,A,b)}this.setIndex(m),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(rc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const Bd={clone:as,merge:We};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Gd extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vd extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $r extends hs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wd extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $d extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Nh extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Xd extends Nh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Na=new Ht,ac=new k,oc=new k;class qd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xr=new k,vr=new pn,Dn=new k;class Uh extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,vr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xr,vr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,vr,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const di=new k,lc=new At,cc=new At;class Tn extends Uh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,lc,cc),e.subVectors(cc,lc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ta extends Uh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yd extends qd{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends Nh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Yd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Zd extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Qi=-90,ji=1;class ml extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(Qi,ji,t,e);s.layers=this.layers,this.add(s);const r=new Tn(Qi,ji,t,e);r.layers=this.layers,this.add(r);const a=new Tn(Qi,ji,t,e);a.layers=this.layers,this.add(a);const o=new Tn(Qi,ji,t,e);o.layers=this.layers,this.add(o);const l=new Tn(Qi,ji,t,e);l.layers=this.layers,this.add(l);const c=new Tn(Qi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jd extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const hc=new Ht;class Qd{constructor(t,e,n=0,s=1/0){this.ray=new Ch(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(t,e=!0,n=[]){return Fo(t,this,n,e),n.sort(uc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fo(t[s],this,n,e);return n.sort(uc),n}}function uc(i,t){return i.distance-t.distance}function Fo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Fo(r[a],t,e,!0)}}function dc(i,t,e,n){const s=jd(n);switch(e){case _h:return i*t;case jr:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case zn:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case zr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(i){switch(i){case Ke:case mh:return{byteLength:1,components:1};case Is:case gh:case gn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Vn:case tl:case dn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);function Fh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tf(i){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){const v=u[m],p=u[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,u[m]=p)}u.length=m+1;for(let g=0,v=u.length;g<v;g++){const p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qf=`#ifdef USE_ANISOTROPY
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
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
#endif`,jf=`uniform sampler2D dfgLUT;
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mp=`#if defined( USE_MORPHCOLORS )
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
#endif`,gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform float backgroundBlurriness;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:ef,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:af,alphatest_pars_fragment:of,aomap_fragment:lf,aomap_pars_fragment:cf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:xf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:yf,color_pars_vertex:bf,color_vertex:wf,common:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Uf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:qf,envmap_vertex:Of,fog_vertex:kf,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:$f,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Kf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Qf,lights_physical_pars_fragment:jf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,lightprobes_pars_fragment:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:op,map_fragment:lp,map_pars_fragment:cp,map_particle_fragment:hp,map_particle_pars_fragment:up,metalnessmap_fragment:dp,metalnessmap_pars_fragment:fp,morphinstance_vertex:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:xp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:yp,normal_vertex:bp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Ip,dithering_pars_fragment:Np,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:kp,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Wp,specularmap_fragment:$p,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:jp,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:am,depth_vert:om,depth_frag:lm,distance_vert:cm,distance_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:xm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:ym,meshphong_vert:bm,meshphong_frag:wm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Im,sprite_frag:Nm};class gl extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ph(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ns});r.uniforms.tEquirect.value=e;const a=new Se(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=we),new ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Oh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ml(1,10,null),this._boxMesh=new Se(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xr(i,t,e){return new gl(i,{minFilter:Mi,generateMipmaps:t,type:gn,colorSpace:Ns,depthBuffer:e})}function us(i,t,e){return new He({name:i,uniforms:t,vertexShader:Bt.cube_vert,fragmentShader:e,side:$e,blending:ns,depthTest:!1,depthWrite:!1})}function fc(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pc(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Um=256,mc=256,Fm=512;class Om{constructor(t){this._cubeMapGenerator=new Oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),Um),o=Math.min(2*a,mc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xr(a,!1,!1),n.texture.minFilter=we);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=km());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===_i||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Io(s),mc),Fm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function km(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Fn={basic:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:We([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:We([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:We([gt.points,gt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:We([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:We([gt.common,gt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:We([gt.sprite,gt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:We([gt.common,gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:We([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Fn.physical={uniforms:We([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const _r={r:0,b:0,g:0},Bm=new Ht,kh=new Ft;kh.set(-1,0,0,0,1,0,0,0,1);function zm(i,t,e,n,s,r){const a=new Dt(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,g=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const x=b.mapping;(x===_i||x===Fi||x===Tr||x===Ar)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){const b=A.background;let x=m.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(A,x));const M=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){const I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Om(i)),x.renderTarget=g.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function f(A){let b=!1;const x=v(A);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,b){const x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Se(new zi(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:as(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kh),c.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ie,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Se(new Wn(2,2),new He({name:"BackgroundMaterial",uniforms:as(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(_r,Ih(i)),e.buffers.color.setClear(_r.r,_r.g,_r.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:f,addToRenderList:_,dispose:w}}function Hm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(F,L,D,C,E){let V=!1;const z=d(F,C,D,L);r!==z&&(r=z,c(r.object)),V=m(F,C,D,E),V&&g(F,C,D,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(F,L,D,C),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,L,D,C){const E=C.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const z=F.isInstancedMesh===!0?F.id:0;let H=V[z];H===void 0&&(H={},V[z]=H);let G=H[D.id];G===void 0&&(G={},H[D.id]=G);let Y=G[E];return Y===void 0&&(Y=u(l()),G[E]=Y),Y}function u(F){const L=[],D=[],C=[];for(let E=0;E<e;E++)L[E]=0,D[E]=0,C[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:C,object:F,attributes:{},index:null}}function m(F,L,D,C){const E=r.attributes,V=L.attributes;let z=0;const H=D.getAttributes();for(const G in H)if(H[G].location>=0){const it=E[G];let vt=V[G];if(vt===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor)),it===void 0||it.attribute!==vt||vt&&it.data!==vt.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(F,L,D,C){const E={},V=L.attributes;let z=0;const H=D.getAttributes();for(const G in H)if(H[G].location>=0){let it=V[G];it===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));const vt={};vt.attribute=it,it&&it.data&&(vt.data=it.data),E[G]=vt,z++}r.attributes=E,r.attributesNum=z,r.index=C}function v(){const F=r.newAttributes;for(let L=0,D=F.length;L<D;L++)F[L]=0}function p(F){f(F,0)}function f(F,L){const D=r.newAttributes,C=r.enabledAttributes,E=r.attributeDivisors;D[F]=1,C[F]===0&&(i.enableVertexAttribArray(F),C[F]=1),E[F]!==L&&(i.vertexAttribDivisor(F,L),E[F]=L)}function _(){const F=r.newAttributes,L=r.enabledAttributes;for(let D=0,C=L.length;D<C;D++)L[D]!==F[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function T(F,L,D,C,E,V,z){z===!0?i.vertexAttribIPointer(F,L,D,E,V):i.vertexAttribPointer(F,L,D,C,E,V)}function w(F,L,D,C){v();const E=C.attributes,V=D.getAttributes(),z=L.defaultAttributeValues;for(const H in V){const G=V[H];if(G.location>=0){let Y=E[H];if(Y===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),Y!==void 0){const it=Y.normalized,vt=Y.itemSize,Ot=t.get(Y);if(Ot===void 0)continue;const Z=Ot.buffer,rt=Ot.type,_t=Ot.bytesPerElement,Et=rt===i.INT||rt===i.UNSIGNED_INT||Y.gpuType===tl;if(Y.isInterleavedBufferAttribute){const ft=Y.data,It=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,pe=Y.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Rt=0;Rt<G.locationSize;Rt++)f(G.location+Rt,ft.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Rt=0;Rt<G.locationSize;Rt++)T(G.location+Rt,vt/G.locationSize,rt,it,It*_t,(pe+vt/G.locationSize*Rt)*_t,Et)}else{if(Y.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)f(G.location+ft,Y.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<G.locationSize;ft++)p(G.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ft=0;ft<G.locationSize;ft++)T(G.location+ft,vt/G.locationSize,rt,it,vt*_t,vt/G.locationSize*ft*_t,Et)}}else if(z!==void 0){const it=z[H];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(G.location,it);break;case 3:i.vertexAttrib3fv(G.location,it);break;case 4:i.vertexAttrib4fv(G.location,it);break;default:i.vertexAttrib1fv(G.location,it)}}}}_()}function A(){I();for(const F in n){const L=n[F];for(const D in L){const C=L[D];for(const E in C){const V=C[E];for(const z in V)h(V[z].object),delete V[z];delete C[E]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;const L=n[F.id];for(const D in L){const C=L[D];for(const E in C){const V=C[E];for(const z in V)h(V[z].object),delete V[z];delete C[E]}}delete n[F.id]}function x(F){for(const L in n){const D=n[L];for(const C in D){const E=D[C];if(E[F.id]===void 0)continue;const V=E[F.id];for(const z in V)h(V[z].object),delete V[z];delete E[F.id]}}}function M(F){for(const L in n){const D=n[L],C=F.isInstancedMesh===!0?F.id:0,E=D[C];if(E!==void 0){for(const V in E){const z=E[V];for(const H in z)h(z[H].object),delete z[H];delete E[V]}delete D[C],Object.keys(D).length===0&&delete n[L]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Gm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ke&&x!==dn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function Wm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new fi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,T=_*4;let w=f.clippingState||null;l.value=w,w=h(g,u,T,m);for(let A=0;A!==T;++A)w[A]=e[A];f.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,w=m;T!==v;++T,w+=4)a.copy(d[T]).applyMatrix4(_,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}const gc=256,$m=3,Xm=20,Bh=256,zh=16,qm=3,Ym=new k,Km=new Dt;class qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Ym}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Km));const p=new ml(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gc,Io(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Fi?this._setSize(t.image.length===0?gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Xr(t,!1,!1),n=Math.log2(t)-$m;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zm(),this._integrationMaterial=Jm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zh);for(let a=0;a<=n;a++){const o=qr.lodToRoughness(a,n);if(a>n-qm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Bh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function Zm(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bh}u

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
	`)}function Jm(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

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
	`)}function Qm(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function jm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){const m=u.mapping;if(m===Tr||m===Ar)if(t.has(u)){const g=t.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new gl(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,g=m===Tr||m===Ar,v=m===_i||m===Fi;if(g||v){let p=e.get(u);const f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Tr?u.mapping=_i:m===Ar&&(u.mapping=Fi),u}function l(u){let m=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&m++;return m===g}function c(u){const m=u.target;m.removeEventListener("dispose",c);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function t0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function e0(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){const v=g.attributes;for(const p in v)t.update(v[p],i.ARRAY_BUFFER)}function d(g){const v=g.index,p=g.attributes.position;let f=0;if(p===void 0)return;const _=v!==null?v.count:p.count-1,T=p.count>=65535?Rh:Ah,w=new T(Math.ceil(_/3)*6,1),A=w.array;if(v!==null){const x=v.array;f=v.version;for(let M=0,I=0;M<_;M+=3){const R=x[M+0],F=x[M+1],L=x[M+2];A[I++]=R,A[I++]=F,A[I++]=F,A[I++]=L,A[I++]=L,A[I++]=R}}else{f=p.version;for(let x=0,M=0;x<_;x+=3){const I=x+0,R=x+1,F=x+2;A[M++]=I,A[M++]=R,A[M++]=R,A[M++]=F,A[M++]=F,A[M++]=I}}w.version=f;const b=r.get(g);b&&t.remove(b),r.set(g,w)}function u(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function m(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function n0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s0(i,t,e){const n=new WeakMap,s=new me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*A*4*d),x=new Eh(b,w,A,d);x.type=dn,x.needsUpdate=!0;const M=T*4;for(let R=0;R<d;R++){const F=p[R],L=f[R],D=_[R],C=w*A*4*R;for(let E=0;E<F.count;E++){const V=E*M;m===!0&&(s.fromBufferAttribute(F,E),b[C+V+0]=s.x,b[C+V+1]=s.y,b[C+V+2]=s.z,b[C+V+3]=0),g===!0&&(s.fromBufferAttribute(L,E),b[C+V+4]=s.x,b[C+V+5]=s.y,b[C+V+6]=s.z,b[C+V+7]=0),v===!0&&(s.fromBufferAttribute(D,E),b[C+V+8]=s.x,b[C+V+9]=s.y,b[C+V+10]=s.z,b[C+V+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new At(w,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function r0(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const a0={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function o0(i,t,e,n,s,r){const a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ae;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const d=new Gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,d),m=new ta(-1,1,1,-1,0,1);let g=null,v=null,p=!1,f,_=null,T=[],w=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<T.length;M++){const I=T[M];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;const x=a.width,M=a.height;T.length>0&&o===null&&(o=new tn(x,M,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(x,M,{type:gn,depthBuffer:!1,stencilBuffer:!1}));const I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new rs(x,M),r===!0&&(c.format=Qn,c.type=ss)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){const F=T[R];F.setSize&&F.setSize(x,M),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Bn&&T.length===0)return!1;if(_=x,x!==null){const M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return w===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=Bn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=f,p=!0;const x=performance.now(),M=(x-A)/1e3;A=x;let I=a,R=o;for(let F=0;F<T.length;F++){const L=T[F];L.enabled!==!1&&(L.render(b,R,I,M),L.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},Xt.getTransfer(g)===ie&&(d.defines.SRGB_TRANSFER="");const F=a0[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(u,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Hh=new Xe,Gh=new rs(1,1),Vh=new Lh(1),Wh=new Eh,$h=new Md,Xh=new Ph,xc=[],vc=[],_c=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ea(i,t){let e=vc[t];e===void 0&&(e=new Int32Array(t),vc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function d0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Ce(e,n)}}function f0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Ce(e,n)}}function p0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;_c.set(n),i.uniformMatrix4fv(this.addr,!1,_c),Ce(e,n)}}function m0(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function _0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function na(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=na(Gh):r=Hh,e.setTexture2D(t||r,s)}function w0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function E0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=na(Vh):r=Xh,e.setTextureCube(t||r,s)}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wh,s)}function A0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return _0;case 36294:return M0;case 36295:return S0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return T0}}function R0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){const e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){const e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function L0(i,t){const e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function D0(i,t){const e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I0(i,t){const e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N0(i,t){const e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U0(i,t){i.uniform1iv(this.addr,t)}function F0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function k0(i,t){i.uniform4iv(this.addr,t)}function B0(i,t){i.uniform1uiv(this.addr,t)}function z0(i,t){i.uniform2uiv(this.addr,t)}function H0(i,t){i.uniform3uiv(this.addr,t)}function G0(i,t){i.uniform4uiv(this.addr,t)}function V0(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=na(Gh):a=Hh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function W0(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$h,r[a])}function $0(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=na(Vh):a=Xh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X0(i,t,e){const n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wh,r[a])}function q0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return L0;case 35674:return D0;case 35675:return I0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return k0;case 5125:return B0;case 36294:return z0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return X0}}class Y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A0(e.type)}}class K0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q0(e.type)}}class Z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function yc(i,t){i.seq.push(t),i.map[t.id]=t}function J0(i,t,e){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),a=Ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yc(e,c===void 0?new Y0(o,i,t):new K0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Z0(o),yc(e,d)),e=d}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);J0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function bc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q0=37297;let j0=0;function tg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const wc=new Ft;function eg(i){Xt._getMatrix(wc,Xt.workingColorSpace,i);const t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(t),o)}else return r}function ng(i,t){const e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ig={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function sg(i,t){const e=ig[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new k;function rg(){Xt.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function og(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Tc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(i){return i.replace(cg,hg)}function hg(i,t){const e=Bt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oo(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const fg={[Ps]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function pg(i){return fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mg={[Fi]:"ENVMAP_MODE_REFRACTION"};function gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xg={[jo]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xg[i.combine]||"ENVMAP_BLENDING_NONE"}function _g(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=pg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gg(e),d=vg(e),u=ag(e),m=og(r),g=s.createProgram();let v,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ts).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(v=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Oo(a),a=Tc(a,e),a=Ac(a,e),o=Oo(o),o=Tc(o,e),o=Ac(o,e),a=Rc(a),o=Rc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=f+v+a,T=f+p+o,w=bc(s,s.VERTEX_SHADER,_),A=bc(s,s.FRAGMENT_SHADER,T);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(A)||"",C=F.trim(),E=L.trim(),V=D.trim();let z=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{const G=Ec(s,w,"vertex"),Y=Ec(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+G+`
`+Y)}else C!==""?Ut("WebGLProgram: Program Info Log:",C):(E===""||V==="")&&(H=!1);H&&(R.diagnostics={runnable:z,programLog:C,vertexShader:{log:E,prefix:v},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(A),x=new Dr(s,g),M=lg(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Q0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}let Mg=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}}function bg(i){return i===zn||i===zr||i===Hr}function wg(i,t,e,n,s,r){const a=new ll,o=new Sg,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,I,R,F,L){const D=R.fog,C=F.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||E,V),H=u[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=Y!==void 0?Y.length:0;let vt=0;C.morphAttributes.position!==void 0&&(vt=1),C.morphAttributes.normal!==void 0&&(vt=2),C.morphAttributes.color!==void 0&&(vt=3);let Ot,Z,rt,_t;if(H){const mt=Fn[H];Ot=mt.vertexShader,Z=mt.fragmentShader}else{Ot=x.vertexShader,Z=x.fragmentShader;const mt=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,mt,zt),rt=mt.id,_t=zt.id}const Et=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,Rt=!!x.map,Zt=!!x.matcap,le=!!z,Wt=le&&z.isPMREMTexture===!0,De=!!x.aoMap,ge=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,vn=!!x.displacementMap,Ie=!!x.emissiveMap,Ze=!!x.metalnessMap,rn=!!x.roughnessMap,an=x.anisotropy>0,B=x.clearcoat>0,on=x.diffuseRoughness>0,ue=x.dispersion>0,de=x.retroreflectivity>0,lt=x.iridescence>0,Ee=x.sheen>0,Ct=x.transmission>0,Nt=an&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,S=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,tt=on&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,at=lt&&!!x.iridescenceThicknessMap,ct=Ee&&!!x.sheenColorMap,J=Ee&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ot=!!x.specularColorMap,Mt=!!x.specularIntensityMap,U=Ct&&!!x.transmissionMap,K=Ct&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,dt=x.alphaTest>0,pt=!!x.alphaHash,Pt=!!x.extensions;let nt=Bn;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(nt=i.toneMapping);const kt=Wt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,wt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:Z,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Zt,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?kt.length-1:null,envMapSize:Wt?kt[0].width:null,aoMap:De,lightMap:ge,bumpMap:sn,normalMap:he,displacementMap:vn,emissiveMap:Ie,normalMapObjectSpace:he&&x.normalMapType===ju,normalMapTangentSpace:he&&x.normalMapType===Gr,packedNormalMap:he&&x.normalMapType===Gr&&bg(x.normalMap.format),metalnessMap:Ze,roughnessMap:rn,anisotropy:an,anisotropyMap:Nt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:on,diffuseRoughnessMap:tt,dispersion:ue,retroreflection:de,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Ee,sheenColorMap:ct,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ot,specularIntensityMap:Mt,transmission:Ct,transmissionMap:U,thicknessMap:K,gradientMap:et,opaque:x.transparent===!1&&x.blending===Ls&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:pt,combine:x.combine,mapUv:Rt&&m(x.map.channel),aoMapUv:De&&m(x.aoMap.channel),lightMapUv:ge&&m(x.lightMap.channel),bumpMapUv:sn&&m(x.bumpMap.channel),normalMapUv:he&&m(x.normalMap.channel),displacementMapUv:vn&&m(x.displacementMap.channel),emissiveMapUv:Ie&&m(x.emissiveMap.channel),metalnessMapUv:Ze&&m(x.metalnessMap.channel),roughnessMapUv:rn&&m(x.roughnessMap.channel),anisotropyMapUv:Nt&&m(x.anisotropyMap.channel),clearcoatMapUv:P&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(x.sheenRoughnessMap.channel),specularMapUv:Q&&m(x.specularMap.channel),specularColorMapUv:ot&&m(x.specularColorMap.channel),specularIntensityMapUv:Mt&&m(x.specularIntensityMap.channel),transmissionMapUv:U&&m(x.transmissionMap.channel),thicknessMapUv:K&&m(x.thicknessMap.channel),alphaMapUv:st&&m(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(he||an),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(Rt||st),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:vt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Xt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(M,x),f(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function f(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const M=u[x.type];let I;if(M){const R=Fn[M];I=Bd.clone(R.uniforms)}else I=x.uniforms;return I}function T(x,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new _g(i,M,x,s),c.push(I),h.set(M,I)),I}function w(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function Eg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,v,p,f){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:f},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=g,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=f),t++,_}function l(u,m,g,v,p,f,_){_.reversedDepth===!0&&(p=-p);const T=o(u,m,g,v,p,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,m,g,v,p,f){const _=o(u,m,g,v,p,f);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||Tg),n.length>1&&n.sort(m||Pc),s.length>1&&s.sort(m||Pc)}function d(){for(let u=t,m=i.length;u<m;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ag(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lc,i.set(n,[a])):s>=r.length?(a=new Lc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Dt};break;case"SpotLight":e={position:new k,direction:new k,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){const t=new Rg,e=Cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Ht,a=new Ht;function o(c){let h=0,d=0,u=0,m=0,g=0,v=0,p=0,f=0,_=0,T=0,w=0,A=0,b=0,x=0,M=0,I=0;c.sort(Lg);for(let F=0,L=c.length;F<L;F++){const D=c[F],C=D.color,E=D.intensity,V=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===zn?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=C.r*E,d+=C.g*E,u+=C.b*E;else if(D.isSunLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=z;const it=G.getViewportCount();for(let vt=0;vt<it;vt++)n.sunShadowMatrix[v+vt]=G.getMatrix(vt),n.sunShadowCascade[v+vt]=G._cascadeData[vt];v+=it,g++}n.sun[m]=H,m++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=H,p++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(C).multiplyScalar(E),H.distance=V,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const G=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,G.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=G.matrix,D.castShadow){const Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=z,x++}_++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(C).multiplyScalar(E),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=H,T++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const G=D.shadow,Y=e.get(D);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[f]=Y,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=D.shadow.matrix,b++}n.point[f]=H,f++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(E),H.groundColor.copy(D.groundColor).multiplyScalar(E),n.hemi[w]=H,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==_||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=p,n.spot.length=_,n.rectArea.length=T,n.point.length=f,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=m,R.directionalLength=p,R.pointLength=f,R.spotLength=_,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=M,n.version=Pg++)}function l(c,h){let d=0,u=0,m=0,g=0,v=0,p=0;const f=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){const w=c[_];if(w.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),d++}else if(w.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(w.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),g++}else if(w.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){const A=n.point[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function Dc(i){const t=new Dg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Dc(i),t.set(s,[o])):r>=a.length?(o=new Dc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`,Fg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Og=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ic=new Ht,Ss=new k,Fa=new k;function kg(i,t,e){let n=new Fs;const s=new At,r=new At,a=new me,o=new Wd,l=new $d,c={},h=e.maxTextureSize,d={[Ui]:$e,[$e]:Ui,[un]:un},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Ng,fragmentShader:Ug}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let f=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Iu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);const I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ns),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=f!==this.type;D&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(E=>E.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,E=b.length;C<E;C++){const V=b[C],z=V.shadow;if(z===void 0){Ut("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const H=z.getFrameExtents();s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Es){if(V.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new tn(s.x,s.y,{format:zn,type:gn,minFilter:we,magFilter:we,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new rs(s.x,s.y,dn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=ri,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e}else V.isPointLight?(z.map=new gl(s.x),z.map.depthTexture=new Lh(s.x,Vn)):(z.map=new tn(s.x,s.y),z.map.depthTexture=new rs(s.x,s.y,Vn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=ri,this.type===Ps?(z.map.depthTexture.compareFunction=G?yh:Sh,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,M);const it=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let vt=0;vt<Y;vt++){const Ot=z.getCamera(vt);if(V.isPointLight){const Z=z.camera,rt=z.matrix,_t=V.distance||Z.far;_t!==Z.far&&(Z.far=_t,Z.updateProjectionMatrix()),Ss.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Ss),Fa.copy(Z.position),Fa.add(Fg[vt]),Z.up.copy(Og[vt]),Z.lookAt(Fa),Z.updateMatrixWorld(),rt.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Ic.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ic,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(z.map),i.clear());const Z=z.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}n=z.getFrustum(vt),w(x,M,Ot,V,it,this.type)}z.isPointLightShadow!==!0&&this.type===Es&&_(z,M),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,F)};function _(b,x){const M=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(s.x,s.y,{format:zn,type:gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,m,v,null)}function T(b,x,M,I){let R=null;const F=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const L=R.uuid,D=x.uuid;let C=c[L];C===void 0&&(C={},c[L]=C);let E=C[D];E===void 0&&(E=R.clone(),C[D]=E,x.addEventListener("dispose",A)),R=E}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Es?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=i.properties.get(R);L.light=M}return R}function w(b,x,M,I,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const C=t.update(b),E=b.material;if(Array.isArray(E)){const V=C.groups;for(let z=0,H=V.length;z<H;z++){const G=V[z],Y=E[G.materialIndex];if(Y&&Y.visible){const it=T(b,Y,I,F);b.onBeforeShadow(i,b,x,M,C,it,G),i.renderBufferDirect(M,null,C,it,b,G),b.onAfterShadow(i,b,x,M,C,it,G)}}}else if(E.visible){const V=T(b,E,I,F);b.onBeforeShadow(i,b,x,M,C,V,null),i.renderBufferDirect(M,null,C,V,b,null),b.onAfterShadow(i,b,x,M,C,V,null)}}const D=b.children;for(let C=0,E=D.length;C<E;C++)w(D[C],x,M,I,R,F)}function A(b){b.target.removeEventListener("dispose",A);for(const M in c){const I=c[M],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Bg(i,t){function e(){let U=!1;const K=new me;let et=null;const st=new me(0,0,0,0);return{setMask:function(dt){et!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){U=dt},setClear:function(dt,pt,Pt,nt,kt){kt===!0&&(dt*=nt,pt*=nt,Pt*=nt),K.set(dt,pt,Pt,nt),st.equals(K)===!1&&(i.clearColor(dt,pt,Pt,nt),st.copy(K))},reset:function(){U=!1,et=null,st.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,et=null,st=null,dt=null;return{setReversed:function(pt){if(K!==pt){const Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),K=pt;const nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return K},setTest:function(pt){pt?ft(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(pt){et!==pt&&!U&&(i.depthMask(pt),et=pt)},setFunc:function(pt){if(K&&(pt=ud[pt]),st!==pt){switch(pt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){U=pt},setClear:function(pt){dt!==pt&&(dt=pt,K&&(pt=1-pt),i.clearDepth(pt))},reset:function(){U=!1,et=null,st=null,dt=null,K=!1}}}function s(){let U=!1,K=null,et=null,st=null,dt=null,pt=null,Pt=null,nt=null,kt=null;return{setTest:function(wt){U||(wt?ft(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(wt){K!==wt&&!U&&(i.stencilMask(wt),K=wt)},setFunc:function(wt,mt,zt){(et!==wt||st!==mt||dt!==zt)&&(i.stencilFunc(wt,mt,zt),et=wt,st=mt,dt=zt)},setOp:function(wt,mt,zt){(pt!==wt||Pt!==mt||nt!==zt)&&(i.stencilOp(wt,mt,zt),pt=wt,Pt=mt,nt=zt)},setLocked:function(wt){U=wt},setClear:function(wt){kt!==wt&&(i.clearStencil(wt),kt=wt)},reset:function(){U=!1,K=null,et=null,st=null,dt=null,pt=null,Pt=null,nt=null,kt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},m=new WeakMap,g=[],v=null,p=!1,f=null,_=null,T=null,w=null,A=null,b=null,x=null,M=new Dt(0,0,0),I=0,R=!1,F=null,L=null,D=null,C=null,E=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=H>=2);let Y=null,it={};const vt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Z=new me().fromArray(vt),rt=new me().fromArray(Ot);function _t(U,K,et,st){const dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<et;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(K+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}const Et={};Et[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Ds),he(!1),vn(Dl),ft(i.CULL_FACE),ge(ns);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function It(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function pe(U,K){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(i.bindFramebuffer(U,K),u[U]=K,!0)}function Rt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Zt(U,K){let et=g,st=!1;if(U){et=m.get(K),et===void 0&&(et=[],m.set(K,et));const dt=U.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Pt=dt.length;pt<Pt;pt++)et[pt]=i.COLOR_ATTACHMENT0+pt;et.length=dt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function le(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const Wt={[ts]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};Wt[Fu]=i.MIN,Wt[sh]=i.MAX;const De={[Ou]:i.ZERO,[Xa]:i.ONE,[ku]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(U,K,et,st,dt,pt,Pt,nt,kt,wt){if(U===ns){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),U!==ih){if(U!==f||wt!==R){if((_!==ts||A!==ts)&&(i.blendEquation(i.FUNC_ADD),_=ts,A=ts),wt)switch(U){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",U);break}T=null,w=null,b=null,x=null,M.set(0,0,0),I=0,f=U,R=wt}return}dt=dt||K,pt=pt||et,Pt=Pt||st,(K!==_||dt!==A)&&(i.blendEquationSeparate(Wt[K],Wt[dt]),_=K,A=dt),(et!==T||st!==w||pt!==b||Pt!==x)&&(i.blendFuncSeparate(De[et],De[st],De[pt],De[Pt]),T=et,w=st,b=pt,x=Pt),(nt.equals(M)===!1||kt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,kt),M.copy(nt),I=kt),f=U,R=!1}function sn(U,K){U.side===un?It(i.CULL_FACE):ft(i.CULL_FACE);let et=U.side===$e;K&&(et=!et),he(et),U.blending===Ls&&U.transparent===!1?ge(ns):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function vn(U){U!==Lu?(ft(i.CULL_FACE),U!==L&&(U===Dl?i.cullFace(i.BACK):U===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),L=U}function Ie(U){U!==D&&(z&&i.lineWidth(U),D=U)}function Ze(U,K,et){U?(ft(i.POLYGON_OFFSET_FILL),(C!==K||E!==et)&&(C=K,E=et,a.getReversed()&&(K=-K,et=-et),i.polygonOffset(K,et))):It(i.POLYGON_OFFSET_FILL)}function rn(U){U?ft(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function an(U){U===void 0&&(U=i.TEXTURE0+V-1),Y!==U&&(i.activeTexture(U),Y=U)}function B(U,K,et){et===void 0&&(Y===null?et=i.TEXTURE0+V-1:et=Y);let st=it[et];st===void 0&&(st={type:void 0,texture:void 0},it[et]=st),(st.type!==U||st.texture!==K)&&(Y!==et&&(i.activeTexture(et),Y=et),i.bindTexture(U,K||Et[U]),st.type=U,st.texture=K)}function on(){const U=it[Y];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function lt(){try{i.texSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function tt(){try{i.texImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function j(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function at(U,K){d[U]!==K&&(i.pixelStorei(U,K),d[U]=K)}function ct(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Q(U,K){let et=c.get(K);et===void 0&&(et=new WeakMap,c.set(K,et));let st=et.get(U);st===void 0&&(st=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,st,st),et.set(U,st))}function ot(U,K,et){const dt=c.get(K).get(U);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,it={},u={},l={},m=new WeakMap,g=[],v=null,p=!1,f=null,_=null,T=null,w=null,A=null,b=null,x=null,M=new Dt(0,0,0),I=0,R=!1,F=null,L=null,D=null,C=null,E=null,Z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:It,bindFramebuffer:pe,getBoundFramebuffer:Rt,drawBuffers:Zt,useProgram:le,setBlending:ge,setMaterial:sn,setFlipSided:he,setCullFace:vn,setLineWidth:Ie,setPolygonOffset:Ze,setScissorTest:rn,activeTexture:an,bindTexture:B,unbindTexture:on,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:W,texImage3D:tt,pixelStorei:at,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ot,texStorage2D:P,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Ee,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Nt,scissor:ct,viewport:J,reset:Mt}}function zg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d=new Set;let u;const m=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,S){return p?new OffscreenCanvas(P,S):Wr("canvas")}function _(P,S,W){let tt=1;const j=Nt(P);if((j.width>W||j.height>W)&&(tt=W/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);u===void 0&&(u=f(at,ct));const J=S?f(at,ct):u;return J.width=at,J.height=ct,J.getContext("2d").drawImage(P,0,0,at,ct),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),J}else return"data"in P&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function T(P){return P.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,W,tt,j,at=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.R16_EXT),W===i.SHORT&&ct&&(J=ct.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),S===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.RG16_EXT),W===i.SHORT&&ct&&(J=ct.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&ct&&(J=ct.RGB16_EXT),W===i.SHORT&&ct&&(J=ct.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){const Q=at?Vr:Xt.getTransfer(j);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ct&&(J=ct.RGBA16_EXT),W===i.SHORT&&ct&&(J=ct.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,S){let W;return P?S===null||S===Vn||S===ss?W=i.DEPTH24_STENCIL8:S===dn?W=i.DEPTH32F_STENCIL8:S===Is&&(W=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vn||S===ss?W=i.DEPTH_COMPONENT24:S===dn?W=i.DEPTH_COMPONENT32F:S===Is&&(W=i.DEPTH_COMPONENT16),W}function M(P,S){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==_e&&P.minFilter!==we?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function I(P){const S=new WeakRef(P);n.get(P).__ref=S,g.add(S),v.register(P,S,S)}function R(P){const S=n.get(P).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function F(P){D(P.target)}function L(P){C(P.target)}function D(P){P.removeEventListener("dispose",F),R(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function C(P){P.removeEventListener("dispose",L),R(P),H(P)}function E(){for(const P of g){const S=P.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):D(S))}g.clear(),d.clear()}function V(P){const S=n.get(P);if(S.__webglInit===void 0)return;const W=P.source,tt=m.get(W);if(tt){const j=tt[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(P),Object.keys(tt).length===0&&m.delete(W)}n.remove(P)}function z(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const W=P.source,tt=m.get(W);delete tt[S.__cacheKey],a.memory.textures--}function H(P){const S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();const W=P.depthTexture;if(W&&W.renderTarget===P&&D(W),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let at=0;at<S.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(S.__webglFramebuffer[j][at]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const tt=P.textures;for(let j=0,at=tt.length;j<at;j++){const ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(P)}let G=0;function Y(){G=0}function it(){return G}function vt(P){G=P}function Ot(){const P=G;return P>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function Z(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function rt(P,S){const W=n.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){const tt=P.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function _t(P,S){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ge(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function Et(P,S){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ge(W,P,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function ft(P,S){const W=n.get(P);if(P.version>0&&W.__version!==P.version){sn(W,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}const It={[Br]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},pe={[_e]:i.NEAREST,[la]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Rt={[ed]:i.NEVER,[bh]:i.ALWAYS,[nd]:i.LESS,[Sh]:i.LEQUAL,[id]:i.EQUAL,[yh]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Zt(P,S){let W=S.magFilter,tt=S.minFilter;if(S.type===dn&&S.format!==ri&&S.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((W!==_e||tt!==_e&&tt!==la)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=_e,tt=tt!==_e&&tt!==we&&S.mipmaps.length>0?la:_e),i.texParameteri(P,i.TEXTURE_WRAP_S,It[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,It[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,It[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pe[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pe[tt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_e||S.minFilter!==Ul&&S.minFilter!==Mi||S.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function le(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",F),I(S));const tt=S.source;let j=m.get(tt);j===void 0&&(j={},m.set(tt,j));const at=Z(S);if(at!==P.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[at].usedTimes++;const ct=j[P.__cacheKey];ct!==void 0&&(j[P.__cacheKey].usedTimes--,ct.usedTimes===0&&z(S)),P.__cacheKey=at,P.__webglTexture=j[at].texture}return W}function Wt(P,S,W){return Math.floor(Math.floor(P/W)/S)}function De(P,S,W,tt){const at=P.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,tt,S.data);else{at.sort((Mt,U)=>Mt.start-U.start);let ct=0;for(let Mt=1;Mt<at.length;Mt++){const U=at[ct],K=at[Mt],et=U.start+U.count,st=Wt(K.start,S.width,4),dt=Wt(U.start,S.width,4);K.start<=et+1&&st===dt&&Wt(K.start+K.count-1,S.width,4)===st?U.count=Math.max(U.count,K.start+K.count-U.start):(++ct,at[ct]=K)}at.length=ct+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Mt=0,U=at.length;Mt<U;Mt++){const K=at[Mt],et=Math.floor(K.start/4),st=Math.ceil(K.count/4),dt=et%S.width,pt=Math.floor(et/S.width),Pt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,dt,pt,Pt,nt,W,tt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ge(P,S,W){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);const j=le(P,S),at=S.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+W);const ct=n.get(at);if(at.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const nt=Xt.getPrimaries(Xt.workingColorSpace),kt=S.colorSpace===pi?null:Xt.getPrimaries(S.colorSpace),wt=S.colorSpace===pi||nt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=_(S.image,!1,s.maxTextureSize);Q=Ct(S,Q);const ot=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type);let U=b(S.internalFormat,ot,Mt,S.normalized,S.colorSpace,S.isVideoTexture);Zt(tt,S);let K;const et=S.mipmaps,st=S.isVideoTexture!==!0,dt=ct.__version===void 0||j===!0,pt=at.dataReady,Pt=M(S,Q);if(S.isDepthTexture)U=x(S.format===Qn,S.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ot,Mt,null));else if(S.isDataTexture)if(et.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,et[0].width,et[0].height);for(let nt=0,kt=et.length;nt<kt;nt++)K=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,Mt,K.data):e.texImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,ot,Mt,K.data);S.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height),pt&&De(S,Q,ot,Mt)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ot,Mt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,et[0].width,et[0].height,Q.depth);for(let nt=0,kt=et.length;nt<kt;nt++)if(K=et[nt],S.format!==fn)if(ot!==null)if(st){if(pt)if(S.layerUpdates.size>0){const wt=dc(K.width,K.height,S.format,S.type);for(const mt of S.layerUpdates){const zt=K.data.subarray(mt*wt/K.data.BYTES_PER_ELEMENT,(mt+1)*wt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,mt,K.width,K.height,1,ot,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,K.width,K.height,Q.depth,ot,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,U,K.width,K.height,Q.depth,0,K.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,K.width,K.height,Q.depth,ot,Mt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,U,K.width,K.height,Q.depth,0,ot,Mt,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,et[0].width,et[0].height);for(let nt=0,kt=et.length;nt<kt;nt++)K=et[nt],S.format!==fn?ot!==null?st?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,K.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,K.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,K.width,K.height,ot,Mt,K.data):e.texImage2D(i.TEXTURE_2D,nt,U,K.width,K.height,0,ot,Mt,K.data)}else if(S.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,Q.width,Q.height,Q.depth),pt)if(S.layerUpdates.size>0){const nt=dc(Q.width,Q.height,S.format,S.type);for(const kt of S.layerUpdates){const wt=Q.data.subarray(kt*nt/Q.data.BYTES_PER_ELEMENT,(kt+1)*nt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,Q.width,Q.height,1,ot,Mt,wt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(S.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,Pt,U,Q.width,Q.height,Q.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(S.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,Pt,U,Q.width,Q.height);else{let nt=Q.width,kt=Q.height;for(let wt=0;wt<Pt;wt++)e.texImage2D(i.TEXTURE_2D,wt,U,nt,kt,0,ot,Mt,null),nt>>=1,kt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==nt){nt.appendChild(Q),d.add(S),nt.onpaint=zt=>{const ye=zt.changedElements;for(const _n of d)ye.includes(_n.image)&&(_n.needsUpdate=!0)},nt.requestPaint();return}let kt;try{kt=nt.getElementImageDefaultSize(Q)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;nt.requestPaint();return}const wt=Math.ceil(kt.width),mt=Math.ceil(kt.height);if(wt===0||mt===0)return;(dt||P.__width!==wt||P.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=wt,P.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:wt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&dt){const nt=Nt(et[0]);e.texStorage2D(i.TEXTURE_2D,Pt,U,nt.width,nt.height)}for(let nt=0,kt=et.length;nt<kt;nt++)K=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ot,Mt,K):e.texImage2D(i.TEXTURE_2D,nt,U,ot,Mt,K);S.generateMipmaps=!1}else if(st){if(dt){const nt=Nt(Q);e.texStorage2D(i.TEXTURE_2D,Pt,U,nt.width,nt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,ot,Mt,Q);T(S)&&S.mipmapsAutoUpdate===!0&&w(tt),ct.__version=at.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function sn(P,S,W){if(S.image.length!==6)return;const tt=le(P,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const at=n.get(j);if(j.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);const ct=Xt.getPrimaries(Xt.workingColorSpace),J=S.colorSpace===pi?null:Xt.getPrimaries(S.colorSpace),Q=S.colorSpace===pi||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ot=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let mt=0;mt<6;mt++)!ot&&!Mt?U[mt]=_(S.image[mt],!0,s.maxCubemapSize):U[mt]=Mt?S.image[mt].image:S.image[mt],U[mt]=Ct(S,U[mt]);const K=U[0],et=r.convert(S.format,S.colorSpace),st=r.convert(S.type);let dt=b(S.internalFormat,et,st,S.normalized,S.colorSpace);const pt=S.isVideoTexture!==!0,Pt=at.__version===void 0||tt===!0,nt=j.dataReady;let kt=M(S,K);Zt(i.TEXTURE_CUBE_MAP,S);let wt;if(S.isDepthTexture){if(dt=x(S.format===Qn,S.type),Pt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,K.width,K.height,0,et,st,null)}else if(ot){pt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,dt,K.width,K.height);for(let mt=0;mt<6;mt++){wt=U[mt].mipmaps;for(let zt=0;zt<wt.length;zt++){const ye=wt[zt];S.format!==fn?et!==null?pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,dt,ye.width,ye.height,0,ye.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,ye.width,ye.height,et,st,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,dt,ye.width,ye.height,0,et,st,ye.data)}}}else{if(wt=S.mipmaps,pt&&Pt){wt.length>0&&kt++;const mt=Nt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,dt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Mt){pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,U[mt].width,U[mt].height,et,st,U[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,U[mt].width,U[mt].height,0,et,st,U[mt].data);for(let zt=0;zt<wt.length;zt++){const _n=wt[zt].image[mt].image;pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,_n.width,_n.height,et,st,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,dt,_n.width,_n.height,0,et,st,_n.data)}}else{pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,st,U[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,et,st,U[mt]);for(let zt=0;zt<wt.length;zt++){const ye=wt[zt];pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,et,st,ye.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,dt,et,st,ye.image[mt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),at.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function he(P,S,W,tt,j,at){const ct=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=b(W.internalFormat,ct,J,W.normalized,W.colorSpace),ot=n.get(S),Mt=n.get(W);if(Mt.__renderTarget=S,!ot.__hasExternalTextures){const U=Math.max(1,S.width>>at),K=Math.max(1,S.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,Q,U,K,S.depth,0,ct,J,null):e.texImage2D(j,at,Q,U,K,0,ct,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,0,de(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const tt=S.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,at=x(S.stencilBuffer,j),ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),at,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,P)}else{const tt=S.textures;for(let j=0;j<tt.length;j++){const at=tt[j],ct=r.convert(at.format,at.colorSpace),J=r.convert(at.type),Q=b(at.internalFormat,ct,J,at.normalized,at.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),Q,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(P,S,W){const tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(S.depthTexture);j.__renderTarget=S;const at=tt?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||at.width!==S.width||at.height!==S.height)&&(at.width=S.width,at.height=S.height,S.depthTexture.needsUpdate=!0),tt?ft(S.depthTexture,0):rt(S.depthTexture,0);const ct=j.__webglTexture,J=de(S),Q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ot=S.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ri)lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else if(S.depthTexture.format===Qn)lt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(P){const S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=tt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let tt=0;tt<6;tt++)Ie(S.__webglFramebuffer[tt],P,tt);else P.texture.mipmaps.length>0?Ie(S.__webglFramebuffer[0],P,0):Ie(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),vn(S.__webglDepthbuffer[tt],P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),vn(S.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(P,S,W){const tt=n.get(P);S!==void 0&&he(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ze(P)}function an(P){const S=P.texture,W=n.get(P),tt=n.get(S);P.addEventListener("dispose",L),I(P);const j=P.textures,at=P.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,a.memory.textures++),at){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ct)for(let J=0,Q=j.length;J<Q;J++){const ot=n.get(j[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&lt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){const Q=j[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const ot=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),U=b(Q.internalFormat,ot,Mt,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)he(W.__webglFramebuffer[J][Q],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else he(W.__webglFramebuffer[J],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let J=0,Q=j.length;J<Q;J++){const ot=j[J],Mt=n.get(ot);let U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Mt.__webglTexture),Zt(U,ot),he(W.__webglFramebuffer,P,ot,i.COLOR_ATTACHMENT0+J,U,0),T(ot)&&w(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),Zt(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)he(W.__webglFramebuffer[Q],P,S,i.COLOR_ATTACHMENT0,J,Q);else he(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,J,0);T(S)?w(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ze(P)}function B(P){const S=P.textures;for(let W=0,tt=S.length;W<tt;W++){const j=S[W];if(T(j)&&j.mipmapsAutoUpdate===!0){const at=A(P),ct=n.get(j).__webglTexture;e.bindTexture(at,ct),w(at),e.unbindTexture()}}}const on=[];function ue(P){if(P.samples>0){if(lt(P)===!1){const S=P.textures,W=P.width,tt=P.height;let j=i.COLOR_BUFFER_BIT;const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(P),J=S.length>1;if(J)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const Mt=n.get(S[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,j,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&on.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);const Mt=n.get(S[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(P){return Math.min(s.maxSamples,P.samples)}function lt(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ee(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ct(P,S){const W=P.colorSpace,tt=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ns&&W!==pi&&(Xt.getTransfer(W)===ie?(tt!==fn||j!==Ke)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",W)),S}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=vt,this.setTexture2D=rt,this.setTexture2DArray=_t,this.setTexture3D=Et,this.setTextureCube=ft,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=he,this.useMultisampledRTT=lt,this.dispose=E}function Hg(i,t){function e(n,s=pi){let r;const a=Xt.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===Mh)return i.RGB;if(n===fn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===il)return i.RED_INTEGER;if(n===zn)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Lr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===zr||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===Mo||n===So||n===yo||n===bo||n===wo||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Ao||n===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Po||n===Hr||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`;class Wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Dh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $g extends ki{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Wg,f={},_=e.getContextAttributes();let T=null,w=null;const A=[],b=[],x=new At;let M=null,I=null;const R=new Tn;R.viewport=new me;const F=new Tn;F.viewport=new me;const L=[R,F],D=new Jd;let C=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=A[Z];return rt===void 0&&(rt=new _a,A[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=A[Z];return rt===void 0&&(rt=new _a,A[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=A[Z];return rt===void 0&&(rt=new _a,A[Z]=rt),rt.getHandSpace()};function V(Z){const rt=b.indexOf(Z.inputSource);if(rt===-1)return;const _t=A[rt];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,c||a),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<A.length;Z++){const rt=b[Z];rt!==null&&(b[Z]=null,A[Z].disconnect(rt))}C=null,E=null,p.reset();for(const Z in f)delete f[Z];if(t.setRenderTarget(T),m=null,u=null,d=null,s=null,w=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){const Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Et=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=_.stencil?Qn:ri,Et=_.stencil?ss:Vn);const It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new tn(u.textureWidth,u.textureHeight,{format:fn,type:Ke,depthTexture:new rs(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new tn(m.framebufferWidth,m.framebufferHeight,{format:fn,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(Z){for(let rt=0;rt<Z.removed.length;rt++){const _t=Z.removed[rt],Et=b.indexOf(_t);Et>=0&&(b[Et]=null,A[Et].disconnect(_t))}for(let rt=0;rt<Z.added.length;rt++){const _t=Z.added[rt];let Et=b.indexOf(_t);if(Et===-1){for(let It=0;It<A.length;It++)if(It>=b.length){b.push(_t),Et=It;break}else if(b[It]===null){b[It]=_t,Et=It;break}if(Et===-1)break}const ft=A[Et];ft&&ft.connect(_t)}}function G(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,_t=Z.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),D.near=F.near=R.near=rt,D.far=F.far=R.far=_t,(C!==D.near||E!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,E=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;const Et=Z.parent,ft=D.cameras;G(D,Et);for(let It=0;It<ft.length;It++)G(ft[It],Et);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,D,Et)};function Y(Z,rt,_t){_t===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Do*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let it=null;function vt(Z,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){const _t=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Et=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,Et=!0);for(let Rt=0;Rt<_t.length;Rt++){const Zt=_t[Rt];let le=null;if(m!==null)le=m.getViewport(Zt);else{const De=d.getViewSubImage(u,Zt);le=De.viewport,Rt===0&&(t.setRenderTargetTextures(w,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(w))}let Wt=L[Rt];Wt===void 0&&(Wt=new Tn,Wt.layers.enable(Rt),Wt.viewport=new me,L[Rt]=Wt),Wt.matrix.fromArray(Zt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Zt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(D.matrix.copy(Wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Et===!0&&D.cameras.push(Wt)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Rt=d.getDepthInformation(_t[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(ft&&ft.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<_t.length;Rt++){const Zt=_t[Rt].camera;if(Zt){let le=f[Zt];le||(le=new Dh,f[Zt]=le);const Wt=d.getCameraImage(Zt);le.sourceTexture=Wt}}}}for(let _t=0;_t<A.length;_t++){const Et=b[_t],ft=A[_t];Et!==null&&ft!==void 0&&ft.update(Et,rt,c||a)}it&&it(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Ot=new Fh;Ot.setAnimationLoop(vt),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const Xg=new Ht,qh=new Ft;qh.set(-1,0,0,0,1,0,0,0,1);function qg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ih(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,T,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,w)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,_,T):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$e&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$e&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const _=t.get(f),T=_.envMap,w=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=T*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const _=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={};function a(_,T){const w=T.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,T){let w=s[_.id];w===void 0&&(g(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(_,A);const b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){const T=i.createBuffer(),w=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){const T=s[_.id],w=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=w.length;b<x;b++){const M=w[b];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],b,I,A);else h(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,w,A){if(u(_,T,w,A)===!0){const b=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){const R=x[I],F=v(R,!0);d(R,_.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function d(_,T,w){typeof _=="number"||typeof _=="boolean"?T[w]=_:_.isMatrix3?(T[w]=_.elements[0],T[w+1]=_.elements[1],T[w+2]=_.elements[2],T[w+3]=0,T[w+4]=_.elements[3],T[w+5]=_.elements[4],T[w+6]=_.elements[5],T[w+7]=0,T[w+8]=_.elements[6],T[w+9]=_.elements[7],T[w+10]=_.elements[8],T[w+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-w),w):_.toArray(T,w)}function u(_,T,w,A){const b=_.value,x=T+"_"+w;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);const M=A[x];let I=!1;for(let R=0;R<b.length;R++)m(b[R],M,R)===!0&&(I=!0);return I}return m(b,A,x)}function m(_,T,w){if(T[w]===void 0)return typeof _=="number"||typeof _=="boolean"?T[w]=_:ArrayBuffer.isView(_)?T[w]=_.slice():T[w]=_.clone(),!0;{const A=T[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return T[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const T=_.uniforms;let w=0;const A=16;for(let x=0,M=T.length;x<M;x++){const I=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,F=I.length;R<F;R++){const L=I[R],D=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(T[x])||Array.isArray(L.value);let E=w;for(let z=0,H=D.length;z<H;z++){const G=D[z],Y=v(G,C),it=w%A,vt=it%Y.boundary,Ot=it+vt;w+=vt,Ot!==0&&A-Ot<Y.storage&&(w+=A-Ot),z===0&&(E=w),w+=Y.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-E)/Float32Array.BYTES_PER_ELEMENT),L.__offset=E}}const b=w%A;return b>0&&(w+=A-b),_.__size=w,_.__cache={},this}function v(_,T){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(_){const T=_.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}const Kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let In=null;function Zg(){return In===null&&(In=new Ii(Kg,16,16,zn,gn),In.name="DFG_LUT",In.minFilter=we,In.magFilter=we,In.wrapS=ti,In.wrapT=ti,In.generateMipmaps=!1,In.needsUpdate=!0),In}class Jg{constructor(t={}){const{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ke}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=m,p=new Set([rl,sl,il]),f=new Set([Ke,Vn,Is,ss,el,nl]),_=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const x=[],M=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1,L=null,D=null,C=null,E=null;this._outputColorSpace=cn;let V=0,z=0,H=null,G=-1,Y=null;const it=new me,vt=new me;let Ot=null;const Z=new Dt(0);let rt=0,_t=e.width,Et=e.height,ft=1,It=null,pe=null;const Rt=new me(0,0,_t,Et),Zt=new me(0,0,_t,Et);let le=!1;const Wt=new Fs,De=new hl;let ge=!1,sn=!1;const he=new Ht,vn=new k,Ie=new me,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rn=!1;function an(){return H===null?ft:1}let B=n;function on(y,O){return e.getContext(y,O)}let ue,de,lt,Ee,Ct,Nt,P,S,W,tt,j,at,ct,J,Q,ot,Mt,U,K,et,st,dt,pt;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qo}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){const O="webgl2";if(B=on(O,y),B===null)throw on(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Jt("WebGLRenderer: "+y.message),y}function Pt(){ue=new t0(B),ue.init(),st=new Hg(B,ue),de=new Vm(B,ue,t,st),lt=new Bg(B,ue),de.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),C=B.createFramebuffer(),E=B.createFramebuffer(),Ee=new i0(B),Ct=new Eg,Nt=new zg(B,ue,lt,Ct,de,st,Ee),P=new jm(R),S=new tf(B),dt=new Hm(B,S),W=new e0(B,S,Ee,dt),tt=new r0(B,W,S,dt,Ee),U=new s0(B,de,Nt),Q=new Wm(Ct),j=new wg(R,P,ue,de,dt,Q),at=new qg(R,Ct),ct=new Ag,J=new Ig(ue),Mt=new zm(R,P,lt,tt,g,l),ot=new kg(R,tt,de),pt=new Yg(B,Ee,de,lt),K=new Gm(B,ue,Ee),et=new n0(B,ue,Ee),Ee.programs=j.programs,R.capabilities=de,R.extensions=ue,R.properties=Ct,R.renderLists=ct,R.shadowMap=ot,R.state=lt,R.info=Ee}v!==Ke&&(I=new o0(v,e.width,e.height,o,s,r));const nt=new $g(R,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const y=ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(y){y===void 0||y===ft||(ft=y,this.setSize(_t,Et,!1))},this.getSize=function(y){return y.set(_t,Et)},this.setSize=function(y,O,q=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=y,Et=O,e.width=Math.floor(y*ft),e.height=Math.floor(O*ft),q===!0&&(e.style.width=y+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(_t*ft,Et*ft).floor()},this.setDrawingBufferSize=function(y,O,q){_t=y,Et=O,ft=q,e.width=Math.floor(y*q),e.height=Math.floor(O*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,O)},this.setEffects=function(y){if(v===Ke){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(it)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,O,q,$){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,O,q,$),lt.viewport(it.copy(Rt).multiplyScalar(an()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,O,q,$){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,O,q,$),lt.scissor(vt.copy(Zt).multiplyScalar(an()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(y){lt.setScissorTest(le=y)},this.setOpaqueSort=function(y){It=y},this.setTransparentSort=function(y){pe=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,q=!0){let $=0;if(y){let X=!1;if(H!==null){const ht=H.texture.format;X=p.has(ht)}if(X){const ht=H.texture.type,St=f.has(ht),ut=Mt.getClearColor(),xt=Mt.getClearAlpha(),Tt=ut.r,Lt=ut.g,$t=ut.b;St?(_[0]=Tt,_[1]=Lt,_[2]=$t,_[3]=xt,B.clearBufferuiv(B.COLOR,0,_)):(T[0]=Tt,T[1]=Lt,T[2]=$t,T[3]=xt,B.clearBufferiv(B.COLOR,0,T))}else $|=B.COLOR_BUFFER_BIT}O&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),I!==null&&I.dispose(),Mt.dispose(),ct.dispose(),J.dispose(),Nt.dispose(),Ct.dispose(),P.dispose(),tt.dispose(),W.dispose(),dt.dispose(),pt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",yl),nt.removeEventListener("sessionend",bl),bi.stop()};function kt(y){y.preventDefault(),kl("WebGLRenderer: Context Lost."),F=!0}function wt(){kl("WebGLRenderer: Context Restored."),F=!1;const y=Ee.autoReset,O=ot.enabled,q=ot.autoUpdate,$=ot.needsUpdate,X=ot.type;Pt(),Ee.autoReset=y,ot.enabled=O,ot.autoUpdate=q,ot.needsUpdate=$,ot.type=X}function mt(y){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const O=y.target;O.removeEventListener("dispose",zt),ye(O)}function ye(y){_n(y),Ct.remove(y)}function _n(y){const O=Ct.get(y).programs;O!==void 0&&(O.forEach(function(q){j.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,q,$,X,ht){O===null&&(O=Ze);const St=X.isMesh&&X.matrixWorld.determinantAffine()<0,ut=Ru(y,O,q,$,X);lt.setMaterial($,St);let xt=q.index,Tt=1;if($.wireframe===!0){if(xt=W.getWireframeAttribute(q),xt===void 0)return;Tt=2}const Lt=q.drawRange,$t=q.attributes.position;let bt=Lt.start*Tt,Gt=(Lt.start+Lt.count)*Tt;ht!==null&&(bt=Math.max(bt,ht.start*Tt),Gt=Math.min(Gt,(ht.start+ht.count)*Tt)),xt!==null?(bt=Math.max(bt,0),Gt=Math.min(Gt,xt.count)):$t!=null&&(bt=Math.max(bt,0),Gt=Math.min(Gt,$t.count));const xe=Gt-bt;if(xe<0||xe===1/0)return;dt.setup(X,$,ut,q,xt);let re,se=K;if(xt!==null&&(re=S.get(xt),se=et,se.setIndex(re)),X.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*an()),se.setMode(B.LINES)):se.setMode(B.TRIANGLES);else if(X.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),lt.setLineWidth(Ue*an()),X.isLineSegments?se.setMode(B.LINES):X.isLineLoop?se.setMode(B.LINE_LOOP):se.setMode(B.LINE_STRIP)}else X.isPoints?se.setMode(B.POINTS):X.isSprite&&se.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ue=X._multiDrawStarts,yt=X._multiDrawCounts,Ge=X._multiDrawCount,jt=xt?S.get(xt).bytesPerElement:1,wi=Ct.get($).currentProgram.getUniforms();for(let Fe=0;Fe<Ge;Fe++)wi.setValue(B,"_gl_DrawID",Fe),se.render(Ue[Fe]/jt,yt[Fe])}else if(X.isInstancedMesh)se.renderInstances(bt,xe,X.count);else if(q.isInstancedBufferGeometry){const Ue=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,yt=Math.min(q.instanceCount,Ue);se.renderInstances(bt,xe,yt)}else se.render(bt,xe)};function Sl(y,O,q,$){L!==null&&y.isNodeMaterial&&L.setObject($,y),ge===!0&&Q.setState(y,q,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=$e,y.needsUpdate=!0,ps(y,O,$),y.side=Ui,y.needsUpdate=!0,ps(y,O,$),y.side=un):ps(y,O,$)}this.compile=function(y,O,q=null){q===null&&(q=y),L!==null&&L.renderStart(y,O,q),b=J.get(q),b.init(O),M.push(b),q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),y!==q&&y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),sn=this.localClippingEnabled,ge=Q.init(this.clippingPlanes,sn),ge===!0&&Q.setGlobalState(this.clippingPlanes,O),L!==null&&ot.render(b.state.shadowsArray,q,O);const $=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ht=X.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const ut=ht[St];Sl(ut,q,O,X),$.add(ut)}else Sl(ht,q,O,X),$.add(ht)}),b=M.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(y,O,q=null){const $=this.compile(y,O,q);return new Promise(X=>{function ht(){if($.forEach(function(St){const xt=Ct.get(St).currentProgram;(xt===void 0||xt.isReady())&&$.delete(St)}),$.size===0){X(y);return}setTimeout(ht,10)}ue.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let aa=null;function Tu(y){aa&&aa(y)}function yl(){bi.stop()}function bl(){bi.start()}const bi=new Fh;bi.setAnimationLoop(Tu),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(y){aa=y,nt.setAnimationLoop(y),y===null?bi.stop():bi.start()},nt.addEventListener("sessionstart",yl),nt.addEventListener("sessionend",bl),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(y,O);const q=nt.enabled===!0&&nt.isPresenting===!0,$=I!==null&&(H===null||q)&&I.begin(R,H);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,O,H),b=J.get(y,M.length),b.init(O),b.state.textureUnits=Nt.getTextureUnits(),M.push(b),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?De.setFromArrayCamera(O):Wt.setFromProjectionMatrix(he,An,O.reversedDepth),sn=this.localClippingEnabled,ge=Q.init(this.clippingPlanes,sn),A=ct.get(y,x.length),A.init(),x.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){const St=R.xr.getDepthSensingMesh();St!==null&&oa(St,O,-1/0,R.sortObjects)}oa(y,O,0,R.sortObjects),A.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(It,pe),rn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rn&&Mt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Q.beginShadows();const X=b.state.shadowsArray;if(ot.render(X,y,O),ge===!0&&Q.endShadows(),($&&I.hasRenderPass())===!1){const St=A.opaque,ut=A.transmissive;if(b.setupLights(),O.isArrayCamera){const xt=O.cameras;if(ut.length>0)for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){const $t=xt[Tt];El(St,ut,y,$t)}rn&&Mt.render(y);for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){const $t=xt[Tt];wl(A,y,$t,$t.viewport)}}else ut.length>0&&El(St,ut,y,O),rn&&Mt.render(y),wl(A,y,O)}H!==null&&z===0&&(Nt.updateMultisampleRenderTarget(H),Nt.updateRenderTargetMipmap(H)),$&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,O),dt.resetDefaultState(),G=-1,Y=null,M.pop(),M.length>0?(b=M[M.length-1],Nt.setTextureUnits(b.state.textureUnits),ge===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function oa(y,O,q,$){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const St=O.isArrayCamera?De:Wt;if(!y.frustumCulled||y.intersectsFrustum(St)){$&&Ie.setFromMatrixPosition(y.matrixWorld).applyMatrix4(he);const ut=tt.update(y),xt=y.material;xt.visible&&A.push(y,ut,xt,q,Ie.z,null,O)}}else if(y.isMesh||y.isLine||y.isPoints){const St=O.isArrayCamera?De:Wt;if(!y.frustumCulled||y.intersectsFrustum(St)){const ut=tt.update(y),xt=y.material;if($&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ie.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ie.copy(ut.boundingSphere.center)),Ie.applyMatrix4(y.matrixWorld).applyMatrix4(he)),Array.isArray(xt)){const Tt=ut.groups;for(let Lt=0,$t=Tt.length;Lt<$t;Lt++){const bt=Tt[Lt],Gt=xt[bt.materialIndex];Gt&&Gt.visible&&A.push(y,ut,Gt,q,Ie.z,bt,O)}}else xt.visible&&A.push(y,ut,xt,q,Ie.z,null,O)}}}const ht=y.children;for(let St=0,ut=ht.length;St<ut;St++)oa(ht[St],O,q,$)}function wl(y,O,q,$){const{opaque:X,transmissive:ht,transparent:St}=y;b.setupLightsView(q),ge===!0&&Q.setGlobalState(R.clippingPlanes,q),$&&lt.viewport(it.copy($)),X.length>0&&qs(X,O,q),ht.length>0&&qs(ht,O,q),St.length>0&&qs(St,O,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function El(y,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){const bt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new tn(1,1,{generateMipmaps:!0,type:bt?gn:Ke,minFilter:Mi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}const ht=b.state.transmissionRenderTarget[$.id],St=$.viewport||it;ht.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);const ut=R.getRenderTarget(),xt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),rn&&Mt.render(q);const Lt=R.toneMapping;R.toneMapping=Bn;const $t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),ge===!0&&Q.setGlobalState(R.clippingPlanes,$),qs(y,q,$),Nt.updateMultisampleRenderTarget(ht),Nt.updateRenderTargetMipmap(ht),ue.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Gt=0,xe=O.length;Gt<xe;Gt++){const re=O[Gt],{object:se,geometry:Ue,material:yt,group:Ge}=re;if(yt.side===un&&se.layers.test($.layers)){const jt=yt.side;yt.side=$e,yt.needsUpdate=!0,Tl(se,q,$,Ue,yt,Ge),yt.side=jt,yt.needsUpdate=!0,bt=!0}}bt===!0&&(Nt.updateMultisampleRenderTarget(ht),Nt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,xt,Tt),R.setClearColor(Z,rt),$t!==void 0&&($.viewport=$t),R.toneMapping=Lt}function qs(y,O,q){const $=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ht=y.length;X<ht;X++){const St=y[X],{object:ut,geometry:xt,group:Tt}=St;let Lt=St.material;Lt.allowOverride===!0&&$!==null&&(Lt=$),ut.layers.test(q.layers)&&Tl(ut,O,q,xt,Lt,Tt)}}function Tl(y,O,q,$,X,ht){L!==null&&X.isNodeMaterial&&L.setObject(y,X),y.onBeforeRender(R,O,q,$,X,ht),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,O,q,$,y,ht),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,R.renderBufferDirect(q,O,$,X,y,ht),X.side=Ui,X.needsUpdate=!0,R.renderBufferDirect(q,O,$,X,y,ht),X.side=un):R.renderBufferDirect(q,O,$,X,y,ht),y.onAfterRender(R,O,q,$,X,ht)}function Al(y){let O=0;for(const q of y)q.texture!==null&&O++;return O}function ps(y,O,q){O.isScene!==!0&&(O=Ze);const $=Ct.get(y),X=b.state.lights,ht=b.state.shadowsArray,St=X.state.version,ut=j.getParameters(y,X.state,ht,O,q,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(ut);let Tt=$.programs;$.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;const Lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;$.envMap=P.get(y.envMap||$.environment,Lt),$.envMapRotation=$.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",zt),Tt=new Map,$.programs=Tt,$.programVariants=new Map);let $t=Tt.get(xt);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===St)return Cl(y,ut),$t}else ut.uniforms=j.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,q,ut),y.onBeforeCompile(ut,R),$t=j.acquireProgram(ut,xt),Tt.set(xt,$t),$.uniforms=ut.uniforms;const bt=$.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=Q.uniform),Cl(y,ut),$.needsLights=Pu(y),$.lightsStateVersion=St,$.needsLights&&(bt.ambientLightColor.value=X.state.ambient,bt.sunLights.value=X.state.sun,bt.sunLightShadows.value=X.state.sunShadow,bt.directionalLights.value=X.state.directional,bt.directionalLightShadows.value=X.state.directionalShadow,bt.spotLights.value=X.state.spot,bt.spotLightShadows.value=X.state.spotShadow,bt.rectAreaLights.value=X.state.rectArea,bt.ltc_1.value=X.state.rectAreaLTC1,bt.ltc_2.value=X.state.rectAreaLTC2,bt.pointLights.value=X.state.point,bt.pointLightShadows.value=X.state.pointShadow,bt.hemisphereLights.value=X.state.hemi,bt.sunShadowMatrix.value=X.state.sunShadowMatrix,bt.sunShadowCascade.value=X.state.sunShadowCascade,bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,bt.spotLightMatrix.value=X.state.spotLightMatrix,bt.spotLightMap.value=X.state.spotLightMap,bt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=Al(b.state.lightProbeGridArray),$.currentProgram=$t,$.uniformsList=null,$t}function Au(y,O,q,$,X){const ht=Ct.get(y),St=ht.currentProgram.id+","+$+","+X;let ut=ht.programVariants.get(St);return ut===void 0?(ut=ps(y,O,q),ht.programVariants.set(St,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=$,ht.toneMapping=X),ut}function Rl(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=Dr.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function Cl(y,O){const q=Ct.get(y);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Ru(y,O,q,$,X){O.isScene!==!0&&(O=Ze),Nt.resetTextureUnits();const ht=O.fog,St=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?O.environment:null,ut=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xt.workingColorSpace,xt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Tt=P.get($.envMap||St,xt),Lt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$t=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),bt=!!q.morphAttributes.position,Gt=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let re=Bn;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(re=R.toneMapping);const se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ue=se!==void 0?se.length:0,yt=Ct.get($),Ge=b.state.lights;if(ge===!0&&(sn===!0||y!==Y)){const ce=y===Y&&$.id===G;Q.setState($,y,ce)}let jt=!1,wi=!1;$.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ge.state.version||X.isBatchedMesh&&yt.batching===!1||!X.isBatchedMesh&&yt.batching===!0||X.isBatchedMesh&&yt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&yt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&yt.instancing===!1||!X.isInstancedMesh&&yt.instancing===!0||X.isSkinnedMesh&&yt.skinning===!1||!X.isSkinnedMesh&&yt.skinning===!0||X.isInstancedMesh&&yt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&yt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&yt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&yt.instancingMorph===!1&&X.morphTexture!==null||yt.envMap!==Tt||$.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==Lt||yt.vertexTangents!==$t||yt.morphTargets!==bt||yt.morphNormals!==Gt||yt.morphColors!==xe||yt.morphTargetsCount!==Ue||yt.numLightProbeGrids!==Al(b.state.lightProbeGridArray)?jt=!0:(yt.outputColorSpace!==ut||yt.toneMapping!==re)&&(wi=!0):(jt=!0,yt.__version=$.version);let Fe=yt.currentProgram;(jt===!0||wi===!0)&&(Fe=wi===!0?Au($,O,X,ut,re):ps($,O,X),L&&$.isNodeMaterial&&L.onUpdateProgram($,Fe,yt));let Ys=!1,li=!1,Ei=!1;const Kt=Fe.getUniforms(),Pe=yt.uniforms;if(lt.useProgram(Fe.program)&&(Ys=!0,li=!0,Ei=!0),$.id!==G&&(G=$.id,li=!0),Ys||Y!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Kt.setValue(B,"projectionMatrix",y.projectionMatrix),Kt.setValue(B,"viewMatrix",y.matrixWorldInverse);const Te=Kt.map.cameraPosition;Te!==void 0&&Te.setValue(B,vn.setFromMatrixPosition(y.matrixWorld)),de.logarithmicDepthBuffer&&Kt.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Kt.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),Y!==y&&(Y=y,li=!0,Ei=!0)}if(yt.needsLights&&(Ge.state.sunShadowMap.length>0&&Kt.setValue(B,"sunShadowMap",Ge.state.sunShadowMap,Nt),Ge.state.directionalShadowMap.length>0&&Kt.setValue(B,"directionalShadowMap",Ge.state.directionalShadowMap,Nt),Ge.state.spotShadowMap.length>0&&Kt.setValue(B,"spotShadowMap",Ge.state.spotShadowMap,Nt),Ge.state.pointShadowMap.length>0&&Kt.setValue(B,"pointShadowMap",Ge.state.pointShadowMap,Nt)),X.isSkinnedMesh){Kt.setOptional(B,X,"bindMatrix"),Kt.setOptional(B,X,"bindMatrixInverse");const ce=X.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Kt.setValue(B,"boneTexture",ce.boneTexture,Nt))}X.isBatchedMesh&&(Kt.setOptional(B,X,"batchingTexture"),Kt.setValue(B,"batchingTexture",X._matricesTexture,Nt),Kt.setOptional(B,X,"batchingIdTexture"),Kt.setValue(B,"batchingIdTexture",X._indirectTexture,Nt),Kt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Kt.setValue(B,"batchingColorTexture",X._colorsTexture,Nt));const Mn=q.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&U.update(X,q,Fe),(li||yt.receiveShadow!==X.receiveShadow)&&(yt.receiveShadow=X.receiveShadow,Kt.setValue(B,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&O.environment!==null&&(Pe.envMapIntensity.value=O.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=Zg()),li){if(Kt.setValue(B,"toneMappingExposure",R.toneMappingExposure),yt.needsLights&&Cu(Pe,Ei),ht&&$.fog===!0&&at.refreshFogUniforms(Pe,ht),at.refreshMaterialUniforms(Pe,$,ft,Et,b.state.transmissionRenderTarget[y.id]),yt.needsLights&&yt.numLightProbeGrids>0){const ce=w;let Te=0;for(const Pn of b.state.lightProbeGridArray)Pn.texture!==null&&(ce.textures[Te]=Pn.texture,ce.min[Te]=Pn.boundingBox.min,ce.max[Te]=Pn.boundingBox.max,ce.resolution[Te]=Pn.resolution,ce.intensity[Te]=Pn.intensity,Te++);for(const Pn in ce)ce[Pn].length=Te;Pe.probesSH.value=ce.textures,Pe.probesMin.value=ce.min,Pe.probesMax.value=ce.max,Pe.probesResolution.value=ce.resolution,Pe.probesIntensity.value=ce.intensity}Dr.upload(B,Rl(yt),Pe,Nt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dr.upload(B,Rl(yt),Pe,Nt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Kt.setValue(B,"center",X.center),Kt.setValue(B,"modelViewMatrix",X.modelViewMatrix),Kt.setValue(B,"normalMatrix",X.normalMatrix),Kt.setValue(B,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){const ce=$.uniformsGroups;for(let Te=0,Pn=ce.length;Te<Pn;Te++){const Ll=ce[Te];pt.update(Ll,Fe),pt.bind(Ll,Fe)}}return Fe}function Cu(y,O){y.ambientLightColor.needsUpdate=O,y.sunLights.needsUpdate=O,y.sunLightShadows.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function Pu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(y,O,q){const $=Ct.get(y);$.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ct.get(y.texture).__webglTexture=O,Ct.get(y.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){const q=Ct.get(y);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,q=0){H=y,V=O,z=q;let $=null,X=!1,ht=!1;if(y){const ut=Ct.get(y);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),it.copy(y.viewport),vt.copy(y.scissor),Ot=y.scissorTest,lt.viewport(it),lt.scissor(vt),lt.setScissorTest(Ot),G=-1;return}else if(ut.__webglFramebuffer===void 0)Nt.setupRenderTarget(y);else if(ut.__hasExternalTextures)Nt.rebindTextures(y,Ct.get(y.texture).__webglTexture,Ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Lt=y.depthTexture;if(ut.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(y)}}const xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ht=!0);const Tt=Ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[O])?$=Tt[O][q]:$=Tt[O],X=!0):y.samples>0&&Nt.useMultisampledRTT(y)===!1?$=Ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?$=Tt[q]:$=Tt,it.copy(y.viewport),vt.copy(y.scissor),Ot=y.scissorTest}else it.copy(Rt).multiplyScalar(ft).round(),vt.copy(Zt).multiplyScalar(ft).round(),Ot=le;if(q!==0&&($=D),lt.bindFramebuffer(B.FRAMEBUFFER,$)&&lt.drawBuffers(y,$),lt.viewport(it),lt.scissor(vt),lt.setScissorTest(Ot),X){const ut=Ct.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ut.__webglTexture,q)}else if(ht){const ut=O;for(let xt=0;xt<y.textures.length;xt++){const Tt=Ct.get(y.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,q,ut)}}else if(y!==null&&q!==0){const ut=Ct.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,q)}G=-1};function Pl(y){const O=Ct.get(y);return(O.__readFormat!==y.format||O.__readType!==y.type)&&(O.__readFormat=y.format,O.__readType=y.type,O.__formatReadable=de.textureFormatReadable(y.format),O.__typeReadable=de.textureTypeReadable(y.type)),O}this.readRenderTargetPixels=function(y,O,q,$,X,ht,St,ut=0){if(!(y&&y.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){const Tt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);try{const Lt=y.textures[ut],$t=Lt.format,bt=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);const Gt=Pl(Lt);if(Gt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-$&&q>=0&&q<=y.height-X&&B.readPixels(O,q,$,X,st.convert($t),st.convert(bt),ht)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,O,q,$,X,ht,St,ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(O>=0&&O<=y.width-$&&q>=0&&q<=y.height-X){const Tt=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,xt);const Lt=y.textures[ut],$t=Lt.format,bt=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);const Gt=Pl(Lt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(O,q,$,X,st.convert($t),st.convert(bt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);const re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hd(B,re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(xe),B.deleteSync(re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,q=0){const $=Math.pow(2,-q),X=Math.floor(y.image.width*$),ht=Math.floor(y.image.height*$),St=O!==null?O.x:0,ut=O!==null?O.y:0;Nt.setTexture2D(y,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,St,ut,X,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,O,q=null,$=null,X=0,ht=0){let St,ut,xt,Tt,Lt,$t,bt,Gt,xe;const re=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(q!==null)St=q.max.x-q.min.x,ut=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Lt=q.min.y,$t=q.isBox3?q.min.z:0;else{const Kt=Math.pow(2,-X);St=Math.floor(y.width*Kt),ut=Math.floor(y.height*Kt),y.isDataArrayTexture?xt=re.depth:y.isData3DTexture?xt=Math.floor(re.depth*Kt):xt=1,Tt=0,Lt=0,$t=0}$!==null?(bt=$.x,Gt=$.y,xe=$.z):(bt=0,Gt=0,xe=0);const se=st.convert(O.format),Ue=st.convert(O.type);let yt;O.isData3DTexture?(Nt.setTexture3D(O,0),yt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Nt.setTexture2DArray(O,0),yt=B.TEXTURE_2D_ARRAY):(Nt.setTexture2D(O,0),yt=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ge=lt.getParameter(B.UNPACK_ROW_LENGTH),jt=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),wi=lt.getParameter(B.UNPACK_SKIP_PIXELS),Fe=lt.getParameter(B.UNPACK_SKIP_ROWS),Ys=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,re.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,$t);const li=y.isDataArrayTexture||y.isData3DTexture,Ei=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){const Kt=Ct.get(y),Pe=Ct.get(O),Mn=Ct.get(Kt.__renderTarget),ce=Ct.get(Pe.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<xt;Te++)li&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(y).__webglTexture,X,$t+Te),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,ht,xe+Te)),B.blitFramebuffer(Tt,Lt,Tt+St,Lt+ut,bt,Gt,bt+St,Gt+ut,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Ct.has(y)){const Kt=Ct.get(y),Pe=Ct.get(O);lt.bindFramebuffer(B.READ_FRAMEBUFFER,C),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,E);for(let Mn=0;Mn<xt;Mn++)li?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.__webglTexture,X,$t+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Kt.__webglTexture,X),Ei?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,ht,xe+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,ht),X!==0?B.blitFramebuffer(Tt,Lt,Tt+St,Lt+ut,bt,Gt,bt+St,Gt+ut,B.COLOR_BUFFER_BIT,B.NEAREST):Ei?B.copyTexSubImage3D(yt,ht,bt,Gt,xe+Mn,Tt,Lt,St,ut):B.copyTexSubImage2D(yt,ht,bt,Gt,Tt,Lt,St,ut);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ei?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(yt,ht,bt,Gt,xe,St,ut,xt,se,Ue,re.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(yt,ht,bt,Gt,xe,re.width,re.height,xt,se,re.data):B.texSubImage3D(yt,ht,bt,Gt,xe,St,ut,xt,se,Ue,re):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,bt,Gt,St,ut,se,Ue,re.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,bt,Gt,re.width,re.height,se,re.data):B.texSubImage2D(B.TEXTURE_2D,ht,bt,Gt,St,ut,se,Ue,re);lt.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jt),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,wi),lt.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ys),ht===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(yt),lt.unbindTexture()},this.initRenderTarget=function(y){Ct.get(y).__webglFramebuffer===void 0&&Nt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Nt.setTextureCube(y,0):y.isData3DTexture?Nt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Nt.setTexture2DArray(y,0):Nt.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){V=0,z=0,H=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}const ve={uSunDir:{value:new k(.8,.22,-.55).normalize()},uSunCol:{value:new Dt(3.5,2.55,1.75)},uDust:{value:.1},uTime:{value:0},uShade:{value:null},uHasShade:{value:0},uExposure:{value:1}},ia=`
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
`,Qg=`
uniform sampler2D uShade;
uniform float uHasShade;
vec2 shadeAt(vec3 p) {
  vec2 uv = p.xz / 1600.0 + 0.5;
  if (uHasShade < 0.5 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(1.0);
  // Baked shade ends at the edge of the map, so fade it out before a straight line shows.
  vec2 rim = min(uv, 1.0 - uv);
  return mix(vec2(1.0), texture2D(uShade, uv).rg, smoothstep(0.0, 0.05, min(rim.x, rim.y)));
}
`,Yh=Bt.lights_fragment_begin.replace(/getDirectionalLightInfo\(\s*directionalLight,\s*(?:geometryPosition,\s*)?directLight\s*\);/,i=>`${i}
		directLight.color *= bakedSun;`);Yh.includes("bakedSun")||console.warn("Redline: baked shadows could not be attached to the light shader.");function Bs(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,ve,t.uniforms??{}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${t.vertexHead??""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp0 = instanceMatrix * wp0;
        #endif
        vWorld = (modelMatrix * wp0).xyz;
        ${t.vertexBody??""}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;
${ia}
${Qg}
${t.head??""}`).replace("#include <map_fragment>",`#include <map_fragment>
vec2 shade = shadeAt(vWorld);
float bakedSun = shade.r;`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.normal??""}`).replace("#include <lights_fragment_begin>",Yh).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= shade.g;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${t.final??""}
gl_FragColor.rgb = throughAir(gl_FragColor.rgb, cameraPosition, vWorld);`)},i.customProgramCacheKey=()=>t.key,i}function jg(){const i=new He({side:$e,depthWrite:!1,uniforms:ve,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`${ia}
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
      }`}),t=new Se(new ks(10,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}const Nc={shared:{name:"Shared GPU",samples:2,maxPixels:1920*1080,shadow:1024,shade:1024,rocks:2600,particles:900,sheets:26,fps:60},high:{name:"High",samples:4,maxPixels:2560*1440,shadow:2048,shade:1536,rocks:6500,particles:2200,sheets:60,fps:120}},Oa="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class tx{renderer;scene=new No;camera=new Tn(38,1,2,9e3);sun=new Kd(16777215,1);sky=jg();fill=new Xd(16777215,16777215,1);main;bloom=[];quad;quadScene=new No;quadCam=new ta(-1,1,1,-1,0,1);down;up;final;settings;scale=1;slow=0;fast=0;adaptive=!0;fade=0;stats={triangles:0,calls:0,ms:16,fps:0};cssW=1;cssH=1;constructor(t,e){this.settings=Nc[e],this.renderer=new Jg({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ps,this.renderer.toneMapping=Bn,this.renderer.outputColorSpace=Ns,this.renderer.info.autoReset=!1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.25,this.scene.add(this.sun,this.sun.target,this.fill,this.sky),this.down=new He({uniforms:{t:{value:null},px:{value:new At},cut:{value:0}},vertexShader:Oa,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform vec2 px; uniform float cut; varying vec2 vUv;
        vec3 g(vec2 o){ vec3 c = texture2D(t, vUv + o*px).rgb; c = min(c, vec3(24.0)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(cut, cut + 0.9, l + (1.0 - step(0.001, cut)) * 10.0); }
        void main(){ gl_FragColor = vec4((g(vec2(-1,-1)) + g(vec2(1,-1)) + g(vec2(-1,1)) + g(vec2(1,1))) * 0.25, 1.0); }`}),this.up=new He({uniforms:{t:{value:null},px:{value:new At}},vertexShader:Oa,depthTest:!1,depthWrite:!1,transparent:!0,blending:kr,fragmentShader:`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
        void main(){ vec3 c = texture2D(t, vUv).rgb * 4.0;
          for (int i=0;i<4;i++){ vec2 o = i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1); c += texture2D(t, vUv + o*px*1.5).rgb * 2.0; c += texture2D(t, vUv + (o + o.yx)*px*1.5).rgb; }
          gl_FragColor = vec4(c / 16.0 * 0.72, 1.0); }`}),this.final=new He({uniforms:{t:{value:null},b:{value:null},res:{value:new At},time:ve.uTime,fade:{value:0},expo:ve.uExposure,bars:{value:0}},vertexShader:Oa,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D t; uniform sampler2D b; uniform vec2 res; uniform float time; uniform float fade; uniform float expo; uniform float bars; varying vec2 vUv;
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
        }`}),this.quad=new Se(new Wn(2,2),this.final),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize()}setSun(t,e,n){const s=Math.cos(e);ve.uSunDir.value.set(Math.cos(t)*s,Math.sin(e),Math.sin(t)*s),ve.uDust.value=n,this.applyLight()}applyLight(){const t=ve.uDust.value;ve.uSunCol.value.setRGB(3.6,2.62,1.82).multiplyScalar(1-.82*t*t),this.sun.color.copy(ve.uSunCol.value),this.sun.intensity=2.3,this.fill.color.setRGB(.62+.12*t,.47+.02*t,.46-.1*t),this.fill.groundColor.setRGB(.36,.19,.11),this.fill.intensity=1.05+.9*t,ve.uExposure.value=.98+.35*t}aimShadow(t,e){const n=this.sun.shadow.camera;Math.abs(n.right-e)>1&&(n.left=n.bottom=-e,n.right=n.top=e,n.near=10,n.far=1400,n.updateProjectionMatrix()),this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(ve.uSunDir.value,700),this.sun.target.updateMatrixWorld()}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.cssW=t,this.cssH=e;const n=t*e*Math.min(window.devicePixelRatio||1,2)**2,s=Math.sqrt(Math.min(n,this.settings.maxPixels)/(t*e)),r=Math.round(t*s),a=Math.round(e*s);this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.allocate()}allocate(){const t=this.renderer.getSize(new At).multiplyScalar(this.scale).round();this.main?.dispose(),this.bloom.forEach(s=>s.dispose()),this.main=new tn(t.x,t.y,{type:gn,samples:this.settings.samples}),this.bloom=[];let e=t.x,n=t.y;for(let s=0;s<5;s++)e=Math.max(2,Math.round(e/2)),n=Math.max(2,Math.round(n/2)),this.bloom.push(new tn(e,n,{type:gn,depthBuffer:!1}))}setQuality(t){this.settings=Nc[t],this.sun.shadow.mapSize.set(this.settings.shadow,this.settings.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scale=1,this.resize()}adapt(t){if(this.stats.ms+=(t-this.stats.ms)*.08,!this.adaptive)return;const e=1e3/58;this.stats.ms>e*1.28?this.slow++:this.slow=Math.max(0,this.slow-1),this.stats.ms<e*1.04?this.fast++:this.fast=0;const n=this.scale;this.slow>24?this.scale=Math.max(.5,this.scale-.1):this.fast>420&&(this.scale=Math.min(1,this.scale+.1)),n!==this.scale&&(this.slow=this.fast=0,this.allocate())}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t=0){const e=this.renderer;e.info.reset(),e.setRenderTarget(this.main),e.setClearColor(0,1),e.autoClear=!0,e.render(this.scene,this.camera),this.stats.triangles=e.info.render.triangles,this.stats.calls=e.info.render.calls,e.autoClear=!1;let n=this.main;this.bloom.forEach((s,r)=>{this.down.uniforms.t.value=n.texture,this.down.uniforms.px.value.set(1/n.width,1/n.height),this.down.uniforms.cut.value=r===0?1.1:0,this.pass(this.down,s),n=s});for(let s=this.bloom.length-1;s>0;s--)this.up.uniforms.t.value=this.bloom[s].texture,this.up.uniforms.px.value.set(1/this.bloom[s].width,1/this.bloom[s].height),this.pass(this.up,this.bloom[s-1]);this.final.uniforms.t.value=this.main.texture,this.final.uniforms.b.value=this.bloom[0].texture,this.final.uniforms.fade.value=this.fade,this.final.uniforms.bars.value=t,this.pass(this.final,null),e.autoClear=!0}memory(){const e=this.main.width*this.main.height,n=this.renderer.getSize(new At);let s=e*8+e*this.settings.samples*12+n.x*n.y*4*3;for(const l of this.bloom)s+=l.width*l.height*8;s+=this.settings.shadow**2*4;let r=2048*2048*2+this.settings.shade**2*2+256*256*4*1.33+4096*4*2+16384,a=0;const o=new Set;return this.scene.traverse(l=>{const c=l;if(!(!c.geometry||o.has(c.geometry))){o.add(c.geometry);for(const h of Object.values(c.geometry.attributes))a+=h.array?.byteLength??0;a+=c.geometry.index?.array.byteLength??0,c.isInstancedMesh&&(a+=c.instanceMatrix.array.byteLength+(c.instanceColor?.array.byteLength??0))}}),r+=0,{targets:s/1048576,textures:r/1048576,geometry:a/1048576,total:(s+r+a)/1048576+60}}get aspect(){return this.cssW/this.cssH}}class ai{s;constructor(t){this.s=typeof t=="string"?Kh(t):t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}pick(t){return t[this.int(t.length)]}chance(t){return this.next()<t}}function Kh(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}const Zn=1600,ee=Zn/2,Le=257,hn=Zn/(Le-1),Qt=(i,t,e)=>i<t?t:i>e?e:i,en=(i,t,e)=>i+(t-i)*e,Jn=(i,t,e)=>{const n=Qt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Sr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^e;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Yr(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10),c=Sr(n,s,e),h=Sr(n+1,s,e),d=Sr(n,s+1,e),u=Sr(n+1,s+1,e);return en(en(c,h,o),en(d,u,o),l)*2-1}function ko(i,t,e,n){let s=0,r=.5;for(let a=0;a<n;a++){s+=r*Yr(i,t,e+a*1013);const o=i*1.62+t*1.18;t=t*1.62-i*1.18,i=o,r*=.5}return s}class ex{constructor(t,e){this.flats=e,this.seed=Kh("terrain:"+t);const n=new ai(this.seed);for(let s=0;this.craters.length<26&&s<400;s++){const r=16+62*Math.pow(n.next(),2.2),a=n.range(-690,690),o=n.range(-690,690),l=e.every(d=>Math.hypot(d.x-a,d.z-o)>d.r+r*1.25),c=this.craters.every(d=>Math.hypot(d.x-a,d.z-o)>(d.r+r)*1.15);if(!l||!c||Math.hypot(a,o)<r*1.5)continue;const h=r*n.range(.15,.23);this.craters.push({x:a,z:o,r,d:h},{x:-a,z:-o,r,d:h})}this.flatHeights=e.map(s=>this.natural(s.x,s.z)+s.lift);for(let s=0;s<Le;s++)for(let r=0;r<Le;r++)this.height[s*Le+r]=this.raw(r*hn-ee,s*hn-ee);for(let s=0;s<Le;s++)for(let r=0;r<Le;r++){const a=r*hn-ee,o=s*hn-ee,l=.5+1.15*this.even(a/210,o/210,77,3),c=Jn(.2,.5,this.slopeAt(a,o));this.soft[s*Le+r]=Qt(l,0,1)*(1-c)}}flats;height=new Float32Array(Le*Le);soft=new Float32Array(Le*Le);craters=[];flatHeights=[];seed;even(t,e,n,s){const r=this.seed+n;return(ko(t,e,r,s)+ko(-t,-e,r,s))*.72}natural(t,e){const n=Math.hypot(t,e),s=this.even(t/330,e/330,1,5)*34,r=1-Math.abs(this.even(t/260,e/260,2,4))*2.1,a=Math.max(0,r)**2*26*Jn(120,320,n),o=30*Math.exp(-(n*n)/22050),l=Math.atan2(e,t),c=46*Math.sin(l*4+.6)+26*Math.sin(l*10),h=Jn(730,1260,n+c),d=1+.38*this.even(t/240,e/240,3,5),u=h*215*d,m=46,g=(Math.floor(u/m)+Jn(.35,1,u%m/m))*m;return s+a+o+en(u,g,.62*Jn(.02,.2,h))}raw(t,e){let n=this.natural(t,e);for(const s of this.craters){const r=Math.hypot(t-s.x,e-s.z)/s.r;if(r>1.9)continue;const a=r<1?-s.d*(1-r*r):0,o=s.d*.42*Math.exp(-((r-1.04)**2)/.045);n+=a+o}for(let s=0;s<this.flats.length;s++){const r=this.flats[s],a=Math.hypot(t-r.x,e-r.z);a<r.r+r.spread&&(n=en(this.flatHeights[s],n,Jn(r.r,r.r+r.spread,a)))}return n}sample(t,e,n){const s=Qt((e+ee)/hn,0,Le-1.001),r=Qt((n+ee)/hn,0,Le-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*Le+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+Le]*(1-l)+t[h+Le+1]*l)*c}at(t,e){return this.sample(this.height,t,e)}softAt(t,e){return this.sample(this.soft,t,e)}slopeAt(t,e){const s=(this.at(t+5,e)-this.at(t-5,e))/10,r=(this.at(t,e+5)-this.at(t,e-5))/10;return Math.hypot(s,r)}gradeAt(t,e,n,s){return(this.at(t+n*4,e+s*4)-this.at(t-n*4,e-s*4))/8}soilAt(t,e){return Zh(this.softAt(t,e))}sees(t,e,n,s,r,a){const o=this.at(t,e)+n,l=this.at(s,r)+a,c=Math.ceil(Math.hypot(s-t,r-e)/10);for(let h=1;h<c;h++){const d=h/c;if(this.at(t+(s-t)*d,e+(r-e)*d)>o+(l-o)*d)return!1}return!0}}function Zh(i){return{tanPhi:en(.78,.52,i),cohesion:en(2200,350,i),kphi:en(26e5,12e4,Math.pow(i,.4))}}const nx={hq:{ice:40,solar:260,claim:0,sight:260},ice:{ice:70,solar:0,claim:1,sight:130},solar:{ice:0,solar:420,claim:1,sight:130},ridge:{ice:0,solar:0,claim:1,sight:400},relay:{ice:0,solar:0,claim:3,sight:220}},Uc=[["Halcyon","Obsidian","hq",-580,400],["Coldwell","Frostgate","ice",-600,90],["Causeway","Saltpan","solar",-310,500],["Lookout","Highmark","ridge",-330,200],["Bitterwell","Deepwell","ice",-80,330],["Westflat","Eastflat","solar",-480,-230],["Gantry","Quarry","ice",-205,-95]],ix=[["Halcyon","Coldwell"],["Halcyon","Causeway"],["Halcyon","Lookout"],["Coldwell","Lookout"],["Coldwell","Westflat"],["Causeway","Bitterwell"],["Lookout","Bitterwell"],["Lookout","Gantry"],["Westflat","Gantry"],["Gantry","Relay"],["Bitterwell","Relay"],["Bitterwell","Quarry"]],Gn=["Halcyon","Obsidian"];function sx(){const i=new Map([["Relay","Relay"]]),t=[],e=(r,a,o,l)=>t.push({id:r,kind:a,x:o,z:l,links:[],...nx[a]});for(const[r,a,o,l,c]of Uc)i.set(r,a),i.set(a,r),e(r,o,l,c);e("Relay","relay",0,0);for(const[,r,a,o,l]of[...Uc].reverse())e(r,a,-o,-l);const n=new Map(t.map(r=>[r.id,r])),s=(r,a)=>{const o=n.get(r);o.links.includes(a)||o.links.push(a)};for(const[r,a]of ix)for(const[o,l]of[[r,a],[i.get(r),i.get(a)]])s(o,l),s(l,o);return t}const qt=sx(),Jh=new Map(qt.map(i=>[i.id,i])),Me=i=>{const t=Jh.get(i);if(!t)throw new Error(`Unknown site ${i}`);return t},Bo=i=>typeof i=="string"&&Jh.has(i);function rx(){return qt.map(i=>({x:i.x,z:i.z,r:i.kind==="hq"?62:i.kind==="ridge"?26:36,lift:i.kind==="ridge"?30:i.kind==="relay"?6:i.kind==="ice"?-5:0,spread:i.kind==="ridge"?105:i.kind==="hq"?80:62}))}const ys=new Map;function Qh(i){let t=ys.get(i);return t||(t=new ex(i,rx()),ys.size>6&&ys.delete(ys.keys().next().value),ys.set(i,t)),t}function zs(i,t){let e=qt[0],n=1/0;for(const s of qt){const r=Math.hypot(s.x-i,s.z-t);r<n&&(n=r,e=s)}return{site:e,dist:n}}const sa=3.71,ax=567e-10,Ir=6,ox=5e7,Fc=4,Oc=62,lx=1.24,zo=1.2,jh=34e5,cx=18,hx=.085,ux={methane:500,electric:348},tu=215,oi={cannon:{id:"cannon",name:"30 mm autocannon",damage:8,pen:30,range:330,velocity:900,reload:.7,ammo:70,accuracy:.66,mass:240,cost:18,indirect:!1,splash:0},rail:{id:"rail",name:"Railgun",damage:46,pen:95,range:600,velocity:2600,reload:5.2,ammo:14,accuracy:.74,mass:520,cost:44,indirect:!1,splash:0},missile:{id:"missile",name:"Guided missiles",damage:58,pen:120,range:500,velocity:190,reload:7.5,ammo:6,accuracy:.82,mass:280,cost:34,indirect:!1,splash:0},mortar:{id:"mortar",name:"98 mm mortar",damage:30,pen:22,range:780,velocity:95,reload:5.5,ammo:16,accuracy:.56,mass:330,cost:28,indirect:!0,splash:24}},eu={mesh:{name:"Woven spring mesh",grip:1,softGrip:1,roll:1,mass:1},cleat:{name:"Cleated band",grip:1.08,softGrip:1.14,roll:1.3,mass:1.25},paddle:{name:"Sand paddles",grip:.92,softGrip:1.34,roll:1.6,mass:1.35}},ra=i=>Math.PI/4*(i.bore/1e3)**2*(i.stroke/1e3)*i.cylinders,nu=i=>i.drive==="electric"?12e3:Math.min(9e3,cx*60/(2*(i.stroke/1e3))),dx=i=>1-Math.pow(i,1-lx),fx=i=>14.4-(i.bore-90)*.055;function px(i,t){const e=i.bore/1e3,n=i.stroke/1e3,s=ra(i),r=2*n*t/60,a=nu(i),o=r/(.3*.35*290),l=Math.exp(-(((t/(a*.62)-1)/.5)**2)),c=.95/(1+(o/.78)**4)*(.84+.16*l),h=Qt(.25*Math.pow(.1/e,.35)*Math.pow(3e3/Math.max(600,t),.22),.1,.5),d=Math.max(0,i.compression-fx(i)),u=1-.075*d,m=dx(i.compression)*(1-h)*.95*Math.max(.3,u),g=jh*zo*c,v=g*m,f=(.4+.005*(zo*Math.pow(i.compression,1.3)*2.4)+.09*r+9e-4*r*r)*1e5,_=Math.max(0,v-f),T=_*s/(4*Math.PI);return{rpm:t,torque:T,power:T*t*2*Math.PI/60,ve:c,bmep:_,fmep:f,eff:_/g,coolant:h*.85+f/g+.02*d,pistonSpeed:r}}const kc=4500,Ho=(i,t=0)=>i.batteryKwh*2.2*(1-.3*t);function mx(i,t,e=0){const n=Math.max(t,1)*2*Math.PI/60,s=kc*2*Math.PI/60,r=Math.min(i.motorKw,Ho(i,e)),a=Math.min(i.motorKw*1e3/s,r*1e3/n),o=a*n,l=a/(i.motorKw*1e3/s),c=i.motorKw*1e3*(.055*l*l+.022*(t/kc)+.008),h=o*.05*(o/1e3/Math.max(1,Ho(i,e))),d=o/(o+c+h);return{rpm:t,torque:a,power:o,ve:1,bmep:0,fmep:0,eff:d,coolant:(c+h)/Math.max(1,o+c+h),pistonSpeed:0}}const gx=(i,t,e=0)=>i.drive==="methane"?px(i,t):mx(i,t,e);function xx(i){const t=ra(i)*1e3,e=[];i.drive==="methane"?(e.push({part:"Engine",kg:42+58*t*(1+(i.compression-10)*.02)+i.cylinders*6}),e.push({part:"Methane and oxygen",kg:i.fuel*(1+Fc)}),e.push({part:"Tanks",kg:i.fuel*(1+Fc)*.3+15})):(e.push({part:"Motor and inverter",kg:30+i.motorKw*.95}),e.push({part:"Battery",kg:i.batteryKwh*5.3})),e.push({part:"Gearbox",kg:38+13*i.gears.length}),e.push({part:"Tires",kg:Ir*(14+210*i.tireR*i.tireR*i.tireW*2)*eu[i.tread].mass}),e.push({part:"Armor",kg:(3.2*i.armorFront+11*i.armorSide)*4.5}),e.push({part:"Radiators",kg:7.5*i.radiator}),e.push({part:"Weapon",kg:oi[i.weapon].mass});const n=e.reduce((s,r)=>s+r.kg,0);return e.push({part:"Chassis",kg:560+.14*n}),e}const vx=i=>xx(i).reduce((t,e)=>t+e.kg,0);function Hs(i){const t=ra(i)*1e3,e=i.drive==="methane"?14+t*6+Math.max(0,i.compression-11)*1.6+i.fuel*.12:10+i.motorKw*.12+i.batteryKwh*.34;return Math.round(26+e+i.gears.length*1.5+(3.2*i.armorFront+11*i.armorSide)*.05+i.radiator*1.1+oi[i.weapon].cost+(i.tread==="mesh"?4:i.tread==="cleat"?6:8))}const yr=new Map;function xn(i){const t=JSON.stringify(i),e=yr.get(t);if(e)return e;const n=nu(i),s=[];for(let o=0;o<=n+99;o+=100)s.push(gx(i,o));const r=vx(i),a={design:i,mass:r,cost:Hs(i),hp:Math.round(88+r*.015),table:s,redline:n,idle:i.drive==="methane"?900:0,peakKw:Math.max(...s.map(o=>o.power))/1e3,peakTorque:Math.max(...s.map(o=>o.torque)),store:i.drive==="methane"?i.fuel:i.batteryKwh,tLimit:ux[i.drive],heatMass:i.drive==="methane"?9e3+i.radiator*260:5200+i.batteryKwh*45+i.radiator*260};return yr.size>400&&yr.clear(),yr.set(t,a),a}function iu(i,t,e,n=1){const s=t*sa*n/Ir,r=i.tireR*.72,a=r*i.tireW,o=Math.min(s/a/e.kphi,i.tireR*.6),l=Qt((.78-e.tanPhi)/.26,0,1),c=eu[i.tread],h=(a*e.cohesion+s*e.tanPhi)*en(c.grip,c.softGrip,l),u=(i.tireW*e.kphi*o*o/2+s*hx)*c.roll;return{max:h*Ir,drag:u*Ir,sink:o,patch:r}}function _x(i,t){const e=Qt(Math.abs(i)/t.max,0,.985);return Qt(-.018/t.patch*Math.log(1-e)*1.6,0,.95)}function Mx(i,t,e,n=0){const s=2*i*(1-.25*n),r=.9+.55*Math.pow(Math.max(0,e),.7);return s*(.9*ax*(t**4-190**4)+r*(t-tu))}const Sx=.93;function Nr(i,t,e,n=0){const s=i.design,r=s.gears[t]*s.final;let a=e/s.tireR*r*(60/(2*Math.PI));if(a>i.redline)return{force:0,rpm:a};a=Math.max(a,s.drive==="methane"?1500:60);const o=Math.min(i.table.length-1,a/100),l=i.table[Math.floor(o)],c=i.table[Math.min(i.table.length-1,Math.floor(o)+1)];let h=en(l.torque,c.torque,o%1);return s.drive==="electric"&&n>0&&(h=Math.min(h,Ho(s,n)*1e3/(a*2*Math.PI/60))),{force:h*r*Sx/s.tireR,rpm:a}}function yx(i,t,e,n){const s=i.design,r=1/Math.sqrt(1+e.grade*e.grade),a=i.mass*sa*e.grade*r,o=iu(s,i.mass,e.soil,r),l=t.speed/Math.max(.05,1-t.slip);let c=0,h=-1,d=i.idle;for(let M=0;M<s.gears.length;M++){const I=Nr(i,M,l,e.cold),R=I.force*(M===t.gear?1.08:1);R>h&&(h=R,c=M,d=I.rpm)}let u=Nr(i,c,l,e.cold).force;t.store<=0&&(u=0),t.hot&&(u*=.38);const m=Qt((e.target-t.speed)/1.1,-3.2,2.6)*i.mass+a+o.drag,g=Qt(m,0,u),v=Math.min(g,o.max),p=g>o.max?Qt((g-o.max)/o.max,0,.6):0;t.slip=Qt(en(t.slip,_x(v,o)+p,.45),0,.95);const f=m<0?Math.max(m,-o.max):0;let _=(v+f-a-o.drag)/i.mass;if(t.speed<=.05&&_<0&&(_=0),t.speed=Math.max(0,t.speed+_*n),t.store<=0&&(t.speed=Math.min(t.speed,1.2)),g<u*.6&&m>0)for(let M=s.gears.length-1;M>c;M--){const I=Nr(i,M,l,e.cold);if(I.force*.85>g&&I.rpm>i.redline*.25){c=M,d=I.rpm,u=I.force;break}}t.gear=c,t.rpm=en(t.rpm,Qt(d,i.idle,i.redline),.5),t.load=u>0?Qt(g/u,0,1):0;const T=i.table[Math.min(i.table.length-1,Math.round(t.rpm/100))],w=T.power*t.load;let A,b;if(s.drive==="methane"){const M=jh*zo*T.ve,I=ra(s)*t.rpm/120,R=M*I,F=T.bmep>0?(t.load*T.bmep+T.fmep)/(T.bmep+T.fmep):.2;A=R*F,b=A*T.coolant,t.store-=A/ox*Oc*n}else A=T.power>0?w/Math.max(.3,T.eff)+s.motorKw*8:0,b=Math.max(0,A-w),t.store-=A/36e5*Oc*n;t.store=Math.max(0,t.store);const x=Mx(s.radiator*e.radiator,t.tempK,t.speed,e.dust);t.tempK=Math.max(tu+40,t.tempK+(b-x)/i.heatMass*n*1.35),t.tempK>i.tLimit?t.hot=!0:t.tempK<i.tLimit-24&&(t.hot=!1),t.tempK=Math.min(t.tempK,i.tLimit+40)}function bx(i,t){const e=xn(i);let n=0,s=1.2;for(let r=0;r<18;r++){const a=(n+s)/2,o=1/Math.sqrt(1+a*a),l=iu(i,e.mass,t,o);let c=0;for(let d=0;d<i.gears.length;d++)c=Math.max(c,Nr(e,d,2).force);const h=e.mass*sa*a*o+l.drag;Math.min(c,l.max*.95)>h?n=a:s=a}return n}const Ur={cylinders:4,bore:96,stroke:92,compression:12,motorKw:90,batteryKwh:60},xl=[{...Ur,name:"Jackal",drive:"electric",fuel:0,motorKw:82,batteryKwh:55,gears:[2.6,1.2],final:6.2,tireR:.52,tireW:.32,tread:"mesh",armorFront:18,armorSide:8,radiator:3.5,weapon:"missile"},{...Ur,name:"Drover",drive:"methane",fuel:34,gears:[4.2,2.5,1.6,1.05],final:5.4,tireR:.56,tireW:.36,tread:"cleat",armorFront:34,armorSide:14,radiator:7.5,weapon:"cannon"},{...Ur,name:"Longshot",drive:"methane",fuel:30,bore:100,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.56,tireW:.4,tread:"cleat",armorFront:24,armorSide:10,radiator:7.5,weapon:"rail"}],wx={...Ur,name:"Kettle",drive:"methane",fuel:28,gears:[4.4,2.6,1.6,1.05],final:5.4,tireR:.54,tireW:.36,tread:"mesh",armorFront:16,armorSide:10,radiator:6.5,weapon:"mortar"};xl.push(wx);const vl=i=>({...i,gears:[...i.gears]}),Ex=1150,Tx=26.1,Ax=3.4,ka=Tx+Ax,_l=2.25,Rx=2.87*.7,Cx=330,Px=210,Lx=9,Ne=160,Go=40,Kr=55,Vo=190,Dx=420,os=7,su=115;function Xs(i,t){const e=new Set,n=[Gn[t]];for(;n.length;){const s=n.pop();e.has(s)||i.sites[s].owner!==t||(e.add(s),n.push(...Me(s).links))}return e}const ru=i=>1-.86*i,Ix=i=>Cx+Px*i;function au(i,t,e,n=Xs(i,t)){const s=i.sides[t];let r=s.panels,a=0;for(const o of n)i.sites[o].wrecked>0||(r+=Me(o).solar,a+=Me(o).ice);return{gross:(Ex+r*ru(e))*s.handicap,ice:a,heat:Ix(e)}}function ou(i,t,e){let n=0,s=0,r=0;const a=i/_l;for(let c=0;c<6;c++)r=Math.min(t.heat,n*Rx),s=Math.max(0,t.gross-(t.heat-r)),n=Math.min(a,s*e.fuel/100/ka);const o=s*e.fuel/100,l=e.fuel===0?"none":a<o/ka-.01?"ice":"power";return{methane:n,spare:s,heatFree:r,limit:l,parts:s*e.build/100/Lx,bank:s*e.charge/100+Math.max(0,o-n*ka)*.6}}function Nx(i,t,e){const n=i.sides[t.side],s=xn(t.design);let r=0,a=0;const o=s.store-t.store;t.design.drive==="methane"?(r=Math.min(o,n.ch4),n.ch4-=r,n.o2=Math.max(0,n.o2-r*4),t.store+=r):(a=Math.min(o/.92,n.bank),n.bank-=a,t.store+=a*.92),t.ammo=oi[t.design.weapon].ammo;const l=t.maxHp-t.hp,c=Math.min(l,e?45:16,n.parts*2.5);c>0&&(t.hp+=c,n.parts-=c/2.5);const h=e?1:.25;return t.radiator=Math.min(1,t.radiator+h),t.mobility=Math.min(1,t.mobility+h),t.gun=Math.min(1,t.gun+h),{ch4:r,kwh:a}}function lu(i){for(const t of[0,1]){const e=Xs(i,t);for(const n of i.units)n.side===t&&(n.supplied=[...e].some(s=>Math.hypot(Me(s).x-n.x,Me(s).z-n.z)<su))}}function Ux(i,t,e,n,s){const r=i.sides[t],a=au(i,t,n);r.ice+=a.ice;const o=ou(r.ice,a,e.power);r.ice=Math.max(0,r.ice-o.methane*_l),r.ch4+=o.methane,r.o2+=o.methane*4,r.parts+=o.parts,r.bank=Math.min(Dx,r.bank+o.bank);const l=Math.min(Go,r.ch4*e.ascent/100,Ne-r.ascent);r.ch4-=l,r.o2=Math.max(0,r.o2-l*4),r.ascent+=l,lu(i);let c=0,h=0;const d=Me(Gn[t]),u=i.units.filter(g=>g.side===t&&g.hp>0&&g.supplied);u.sort((g,v)=>g.store/xn(g.design).store-v.store/xn(v.design).store);for(const g of u){const v=g.fixed?{ch4:0,kwh:0}:Nx(i,g,Math.hypot(d.x-g.x,d.z-g.z)<su);g.fixed&&(g.ammo=oi[g.design.weapon].ammo,g.hp=Math.min(g.maxHp,g.hp+30)),c+=v.ch4,h+=v.kwh}let m=null;if(e.build==="solar")r.parts>=Kr&&(r.parts-=Kr,r.panels+=Vo,m="solar");else if(e.build){const g=r.blueprints.find(v=>v.name===e.build);if(g&&r.parts>=Hs(g)){const v=s(t,g.name);v&&(r.parts-=Hs(g),m=v)}}for(const g of i.units)!g.fixed&&g.hp>0&&g.side===t&&(g.tempK=Math.max(g.design.drive==="methane"?360:288,g.tempK-90));return{gross:a.gross,heatNeed:a.heat,heatFree:o.heatFree,spare:o.spare,iceMined:a.ice,methane:o.methane,oxygen:o.methane*4,water:o.methane*4.5,hydrogen:o.methane*.503,parts:o.parts,banked:o.bank,toAscent:l,built:m,limit:o.limit,refuelled:c,recharged:h}}const es=25,te=Zn/es,Fx=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Bc=new WeakMap,On=i=>(i+.5)*es-ee;function Ox(i){let t=Bc.get(i);if(t)return t;const e=new Float32Array(te*te),n=new Float32Array(te*te),s=new Float32Array(te*te);for(let r=0;r<te;r++)for(let a=0;a<te;a++)e[r*te+a]=i.at(On(a),On(r)),n[r*te+a]=i.softAt(On(a),On(r));for(let r=0;r<te;r++)for(let a=0;a<te;a++){let o=0;const l=On(a),c=On(r);for(let h=0;h<12;h++){const d=h%2?170:300,u=Qt(l+Math.cos(h*Math.PI/6)*d,-ee,ee),m=Qt(c+Math.sin(h*Math.PI/6)*d,-ee,ee);i.sees(u,m,5,l,c,3)&&o++}s[r*te+a]=o/12}return t={h:e,soft:n,exposure:s},Bc.set(i,t),t}function Fr(i,t,e,n,s,r){const a=Ox(i),o=f=>Qt(Math.floor((f+ee)/es),0,te-1),l=o(e)*te+o(t),c=o(s)*te+o(n);if(l===c)return[[n,s]];const h=new Float32Array(te*te).fill(1/0),d=new Int32Array(te*te).fill(-1),u=new Uint8Array(te*te),m=new Bx,g=c%te,v=c/te|0;for(h[l]=0,m.push(l,0);m.size;){const f=m.pop();if(f===c)break;if(u[f])continue;u[f]=1;const _=f%te,T=f/te|0;for(const[w,A]of Fx){const b=_+w,x=T+A;if(b<0||x<0||b>=te||x>=te)continue;const M=x*te+b;if(u[M])continue;const I=w&&A?es*1.4142:es,R=(a.h[M]-a.h[f])/I,F=Math.abs(R)/r.climb;let L=1+(R>0?3:1)*F*F+a.soft[M]*.9;if(F>.9&&(L+=26*(F-.9)+6),r.hide>0){L+=r.hide*a.exposure[M];for(const C of r.avoid){const E=Math.hypot(On(b)-C.x,On(x)-C.z);E<300&&(L+=r.hide*1.6*(1-E/300))}}const D=h[f]+I*L;D<h[M]&&(h[M]=D,d[M]=f,m.push(M,D+Math.hypot(b-g,x-v)*es))}}const p=[];for(let f=c;f!==-1&&f!==l;f=d[f])p.push([On(f%te),On(f/te|0)]);p.reverse(),p.length&&(p[p.length-1]=[n,s]);for(let f=0;f<2;f++)for(let _=1;_<p.length-1;_++)p[_]=[(p[_-1][0]+2*p[_][0]+p[_+1][0])/4,(p[_-1][1]+2*p[_][1]+p[_+1][1])/4];return p}function kx(i,t,e,n,s,r){let a=0,o=e,l=n;for(const[c,h]of t){const d=Math.hypot(c-o,h-l);if(d<.01)continue;const u=(i.at(c,h)-i.at(o,l))/Math.max(d,hn),m=1-.6*Jn(.15,r,Math.max(0,u))-.25*i.softAt(c,h);a+=d/(s*Math.max(.25,m)),o=c,l=h}return a}class Bx{keys=[];pri=[];get size(){return this.keys.length}push(t,e){const{keys:n,pri:s}=this;let r=n.length;for(n.push(t),s.push(e);r>0;){const a=r-1>>1;if(s[a]<=e)break;n[r]=n[a],s[r]=s[a],r=a}n[r]=t,s[r]=e}pop(){const{keys:t,pri:e}=this,n=t[0],s=t.pop(),r=e.pop(),a=t.length;if(a){let o=0;for(;;){let l=2*o+1;if(l>=a||(l+1<a&&e[l+1]<e[l]&&l++,e[l]>=r))break;t[o]=t[l],e[o]=e[l],o=l}t[o]=s,e[o]=r}return n}}const mn=i=>i===0?1:0,yi=["move","assault","sneak","raid","hold"],fe={x:0,z:1,heading:2,speed:3,rpm:4,load:5,slip:6,temp:7,hp:8,turret:9,gear:10,seen:11,store:12,hot:13},As=14,Wo=.25,Zr=45,qe=.1,zx=58,Hx=4,cu=210,$o={move:14,assault:19,sneak:8.5,raid:15,retreat:16,hold:0},br=new Map;function hu(i){let t=br.get(i);return t===void 0&&(t=Qt(bx(i.design,Zh(.4)),.12,.75),br.size>300&&br.clear(),br.set(i,t)),t}const gi=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e};function Ml(i,t,e){const n=(e===0?2.4:-.74)+t*1.9,s=i.kind==="hq"?46:30;return[i.x+Math.cos(n)*s,i.z+Math.sin(n)*s]}function Gx(i){const t=.42*Math.pow(i.tempK/480,4)*(i.radiatorM2/7.5),e=.4*Jn(4,18,i.speed);let n=.62+t+e;return i.order==="sneak"&&(n*=.62),i.still&&(n*=.72),n}const Vx=290,Jr=i=>Vx*(1-.62*i),zc=(i,t)=>en(.1,1,Jn(.45,1.35,i/Math.max(1,t)));function Wx(i,t,e=!0){const n=Qh(i.seed),s=new ai(`${i.seed}:battle:${i.turn}`),r=i.dust[i.turn-1]??0,a=r>.55?1:r*.5,o=i.units.filter(L=>L.hp>0),l=[],c=[],h=e?o.map(L=>({...L})):[],d=new Map,u={};for(const L of qt)u[L.id]={side:null,time:0};let m=null;const g=L=>Object.values(i.sides[L].intel).filter(D=>D.turn>=i.turn-1),v=o.map(L=>{const D=xn(L.design),C=L.fixed?{do:"hold",to:null}:t[L.side].units[L.id]??{do:"hold",to:null},E=hu(D),V={u:L,spec:D,w:oi[L.design.weapon],order:C,climb:E,drive:{speed:0,rpm:D.idle,gear:0,load:0,slip:0,tempK:L.tempK,store:L.store,hot:!1},path:[],at:0,origin:[L.x,L.z],goal:null,turret:L.heading,cool:s.range(.2,1.4),phase:"stay",work:0,retreating:!1,seen:0,everSeen:!1,target:null,arrived:!1,dugIn:0,bogged:0,underFire:0,driedOut:!1};if(C.do!=="hold"&&C.to){const z=Me(C.to),H=`${L.side}:${z.id}`,G=d.get(H)??0;d.set(H,G+1);const[Y,it]=Ml(z,G,L.side);V.goal=z,V.phase="go",V.path=Fr(n,L.x,L.z,Y,it,{climb:E,hide:C.do==="sneak"?3:C.do==="raid"?1.2:0,avoid:g(L.side)})}return V}),p=L=>L.u.hp>0,f=[],_=L=>{const D=Jr(r);for(const C of v){if(!p(C))continue;C.seen=Math.max(0,C.seen-.5);const E=C.u.fixed?1.3:Gx({speed:C.drive.speed,tempK:C.drive.tempK,radiatorM2:C.u.design.radiator*C.u.radiator,order:C.order.do,still:C.drive.speed<.5}),V=n.at(C.u.x,C.u.z);let z=!1;for(const H of qt){if(z||i.sites[H.id].owner!==mn(C.u.side))continue;const G=H.sight*(1-.62*r)*E;Math.hypot(H.x-C.u.x,H.z-C.u.z)<G&&n.sees(H.x,H.z,16,C.u.x,C.u.z,3)&&(z=!0)}for(const H of v){if(z)break;if(H.u.side===C.u.side||!p(H))continue;const G=Math.hypot(H.u.x-C.u.x,H.u.z-C.u.z),Y=Qt((n.at(H.u.x,H.u.z)-V)/90,0,.5);G<D*E*(1+Y)&&(G<40||n.sees(H.u.x,H.u.z,5,C.u.x,C.u.z,3))&&(z=!0)}z&&(C.everSeen||(C.everSeen=!0,l.push({t:L,k:"spotted",side:mn(C.u.side),unit:C.u.id})),C.seen=2.4)}},T=(L,D,C)=>{const E=Math.abs(gi(L.u.heading,Math.atan2(C-L.u.z,D-L.u.x)));return E<.87?"front":E<2.2?"side":"rear"},w=(L,D)=>D==="front"?L.u.design.armorFront:D==="side"?L.u.design.armorSide:L.u.design.armorSide*.75,A=(L,D,C,E,V)=>{const z=zc(D.w.pen,w(C,V)),H=Math.min(C.u.hp,E*z*s.range(.85,1.15));C.u.hp-=H,C.underFire=4;let G=null;if(z>.45&&!C.u.fixed&&C.u.hp>0){const Y=s.next()*(30/Math.max(12,H));Y<.1?(G="radiator",C.u.radiator=Math.max(.2,C.u.radiator*.55)):Y<.17?(G="wheels",C.u.mobility=Math.max(.35,C.u.mobility*.65)):Y<.23&&(G="gun",C.u.gun=Math.max(.4,C.u.gun*.65))}if(l.push({t:L,k:"hit",from:D.u.id,to:C.u.id,weapon:D.w.id,damage:H,face:V,pierced:z>.45,broke:G,x:C.u.x,z:C.u.z}),C.u.hp<=0)C.u.hp=0,D.u.kills++,l.push({t:L,k:"kill",from:D.u.id,to:C.u.id,x:C.u.x,z:C.u.z});else if(!C.retreating&&!C.u.fixed&&C.order.do!=="assault"&&C.order.do!=="hold"&&C.u.hp<C.u.maxHp*.28){C.retreating=!0,C.phase="home";const Y=qt.filter(it=>i.sites[it.id].owner===C.u.side).sort((it,vt)=>Math.hypot(it.x-C.u.x,it.z-C.u.z)-Math.hypot(vt.x-C.u.x,vt.z-C.u.z)).find(it=>Math.hypot(it.x-D.u.x,it.z-D.u.z)>260)??Me(C.u.side===0?"Halcyon":"Obsidian");C.path=Fr(n,C.u.x,C.u.z,Y.x,Y.z,{climb:C.climb,hide:1.5,avoid:[D.u]}),C.at=0,l.push({t:L,k:"retreat",unit:C.u.id})}},b=(L,D,C)=>{const E=D.drive.speed*Math.abs(Math.sin(gi(D.u.heading,Math.atan2(D.u.z-L.u.z,D.u.x-L.u.x))));let V=L.w.accuracy*(1-.5*(C/L.w.range)**2);V*=1/(1+E/(L.w.id==="mortar"?7:L.w.id==="missile"?60:24)),V*=1/(1+L.drive.speed/(L.w.id==="missile"?40:20)),D.dugIn>3&&(V*=L.w.indirect?.9:.68),L.dugIn>3&&(V*=1.12),L.w.id==="missile"?V*=Qt(D.drive.tempK/380,.72,1.15)*(1-.55*r):V*=1-.22*r;const z=n.at(L.u.x,L.u.z)-n.at(D.u.x,D.u.z);V*=1+Qt(z/220,-.12,.18);const H=t[L.u.side].read;if(H){const G=Me(H);Math.hypot(G.x-D.u.x,G.z-D.u.z)<cu&&(V*=1.3)}return Qt(V,.04,.95)},x=(L,D)=>n.sees(L.u.x,L.u.z,4.5,D.u.x,D.u.z,3),M=L=>{let D=null,C=0;for(const E of v){if(E.u.side===L.u.side||!p(E)||E.seen<=0)continue;const V=Math.hypot(E.u.x-L.u.x,E.u.z-L.u.z);if(V>L.w.range||L.w.indirect&&V<90||!L.w.indirect&&!x(L,E))continue;const z=L.w.indirect?"side":T(E,L.u.x,L.u.z),H=b(L,E,V)*L.w.damage*zc(L.w.pen,w(E,z));let G=H*(1+.8*(1-E.u.hp/E.u.maxHp))+(E===L.target?H*.25:0);E.u.fixed&&(G*=.75),E.u.hp<H*1.5&&(G*=1.4),G>C&&(C=G,D=E)}L.target=D},I=Math.round(Zr/qe);let R=0;for(let L=0;L<=I;L++){const D=L*qe;L%5===0&&_(D);for(let C=0;C<v.length;C++){const E=v[C];if(!p(E))continue;if(E.underFire=Math.max(0,E.underFire-qe),(L+C)%3===0&&M(E),!E.u.fixed){let H=0;const G=E.path[E.at];if((E.phase==="go"||E.phase==="home")&&G){const rt=G[0]-E.u.x,_t=G[1]-E.u.z,Et=Math.hypot(rt,_t),ft=E.at===E.path.length-1,It=Math.atan2(_t,rt),pe=gi(E.u.heading,It),Rt=E.drive.speed,Zt=Math.min(1.5,.55*sa/Math.max(2.4,Rt));E.u.heading+=Qt(pe,-Zt*qe,Zt*qe),H=(E.retreating?$o.retreat:$o[E.order.do])*Math.max(.16,Math.cos(Math.min(1.45,Math.abs(pe))))*E.u.mobility*Math.sqrt(E.u.design.tireR/.55),E.target&&E.order.do==="move"&&!E.retreating&&(H*=.42),ft&&(H=Math.min(H,Math.max(1.5,Et*.42))),Et<(ft?6:20)&&(ft?E.phase==="go"?(E.phase=E.order.do==="raid"?"work":"stay",!E.arrived&&E.goal&&(E.arrived=!0,l.push({t:D,k:"arrive",unit:E.u.id,site:E.goal.id}))):E.phase="stay":E.at++)}else(E.phase==="go"||E.phase==="home")&&(E.phase="stay");const Y=Math.cos(E.u.heading),it=Math.sin(E.u.heading),vt=n.gradeAt(E.u.x,E.u.z,Y,it),Ot=n.soilAt(E.u.x,E.u.z);yx(E.spec,E.drive,{target:H,grade:vt,soil:Ot,dust:r,cold:a,radiator:E.u.radiator},qe);const Z=E.drive.speed*qe;if(E.u.x=Qt(E.u.x+Y*Z,-ee+12,ee-12),E.u.z=Qt(E.u.z+it*Z,-ee+12,ee-12),E.dugIn=E.drive.speed<.3&&E.phase==="stay"?E.dugIn+qe*(E.order.do==="hold"?1:.45):0,H>3&&E.drive.slip>.3&&E.drive.speed<4?(E.bogged+=qe,E.bogged>2.5&&(l.push({t:D,k:"bogged",unit:E.u.id,slip:E.drive.slip}),E.bogged=-12)):E.bogged>0&&(E.bogged=0),E.drive.hot&&E.spec.tLimit>0&&!E.wasHot&&l.push({t:D,k:"overheat",unit:E.u.id}),E.wasHot=E.drive.hot,E.drive.store<=0&&!E.driedOut&&(E.driedOut=!0,l.push({t:D,k:"dry",unit:E.u.id})),E.phase==="work"&&E.goal&&(E.work+=qe,E.work>3)){const rt=i.sites[E.goal.id];rt.owner!==E.u.side&&rt.owner!==null&&E.goal.kind!=="hq"&&(rt.wrecked=2,l.push({t:D,k:"wreck",side:E.u.side,site:E.goal.id,from:E.u.id})),E.phase="home",E.path=Fr(n,E.u.x,E.u.z,E.origin[0],E.origin[1],{climb:E.climb,hide:1.2,avoid:[]}),E.at=0}}E.cool-=qe*E.u.gun;const V=E.target?Math.atan2(E.target.u.z-E.u.z,E.target.u.x-E.u.x):E.u.heading;E.turret+=Qt(gi(E.turret,V),-1.9*qe,1.9*qe);const z=E.order.do==="sneak"&&E.underFire<=0&&E.phase==="go";if(E.target&&p(E.target)&&E.cool<=0&&E.u.ammo>0&&!z&&Math.abs(gi(E.turret,V))<.09){const H=E.target,G=Math.hypot(H.u.x-E.u.x,H.u.z-E.u.z);if(G<=E.w.range&&(E.w.indirect||x(E,H))){const Y=s.chance(b(E,H,G)),it=E.w.id==="mortar"?2.6+G/260:G/E.w.velocity,vt=E.w.id==="rail"&&E.u.design.drive==="electric"?.78:1;E.cool=E.w.reload*vt*s.range(.9,1.12),E.u.ammo--,E.seen=2.4,E.drive.tempK+=E.w.id==="cannon"?.7:E.w.id==="rail"?7:1;const Ot=Y?0:s.range(5,13)*(s.chance(.5)?1:-1),Z=V+Math.PI/2,rt=H.drive.speed*it,_t=H.u.x+Math.cos(H.u.heading)*rt+Math.cos(Z)*Ot,Et=H.u.z+Math.sin(H.u.heading)*rt+Math.sin(Z)*Ot;l.push({t:D,k:"fire",from:E.u.id,to:H.u.id,weapon:E.w.id,hit:Y,tof:it,x:E.u.x,z:E.u.z,tx:_t,tz:Et}),f.push({at:D+it,from:E,to:H,hit:Y,x:_t,z:Et})}}}for(let C=f.length-1;C>=0;C--){const E=f[C];if(!(E.at>D)&&(f.splice(C,1),E.hit&&p(E.to)?A(D,E.from,E.to,E.from.w.damage,E.from.w.indirect?"top":T(E.to,E.from.u.x,E.from.u.z)):(l.push({t:D,k:"miss",from:E.from.u.id,to:E.to.u.id,weapon:E.from.w.id,x:E.x,z:E.z}),E.to.underFire=Math.max(E.to.underFire,2)),E.from.w.splash>0))for(const V of v){if(V===E.to||!p(V)||V.u.side===E.from.u.side)continue;const z=Math.hypot(V.u.x-E.x,V.u.z-E.z);z<E.from.w.splash&&A(D,E.from,V,E.from.w.damage*.5*(1-z/E.from.w.splash),"top")}}if(L%2===0)for(let C=0;C<v.length;C++)for(let E=C+1;E<v.length;E++){const V=v[C],z=v[E];if(!p(V)||!p(z))continue;const H=z.u.x-V.u.x,G=z.u.z-V.u.z,Y=Math.hypot(H,G);if(Y>13||Y<.001)continue;const it=(13-Y)*.12;!V.u.fixed&&V.drive.speed>.3&&(V.u.x-=H/Y*it,V.u.z-=G/Y*it),!z.u.fixed&&z.drive.speed>.3&&(z.u.x+=H/Y*it,z.u.z+=G/Y*it)}if(L%5===0)for(const C of qt){const E=[0,0];let V=!1;for(const Y of v)p(Y)&&(Math.hypot(Y.u.x-C.x,Y.u.z-C.z)>zx||(Y.u.fixed&&(V=!0),(Y.order.do!=="raid"||Y.u.fixed)&&E[Y.u.side]++));const z=i.sites[C.id],H=u[C.id],G=E[0]&&!E[1]?0:E[1]&&!E[0]?1:null;if(G===null||G===z.owner||C.kind==="hq"&&V){H.side=null,H.time=0;continue}H.side!==G&&(H.side=G,H.time=0),H.time+=qe*5,H.time>=(C.kind==="hq"?6:Hx)&&(l.push({t:D,k:"capture",side:G,site:C.id,was:z.owner}),C.kind==="hq"&&(m=z.owner,m!==null&&l.push({t:D,k:"hqfall",side:m})),z.owner=G,H.side=null)}if(e&&D+1e-6>=R){R+=Wo;for(const C of v)c.push(C.u.x,C.u.z,C.u.heading,C.drive.speed,C.drive.rpm,C.drive.load,C.drive.slip,C.drive.tempK,C.u.hp,C.turret,C.drive.gear,C.seen>0?1:0,C.drive.store,C.drive.hot?1:0)}}for(const L of v){L.u.store=L.drive.store,L.u.tempK=L.drive.tempK;const D=i.sides[mn(L.u.side)].intel;p(L)?!L.u.fixed&&L.seen>0&&(D[L.u.id]=uu(L.u,i.turn)):delete D[L.u.id]}const F=v.length?c.length/(v.length*As):0;return{fallen:m,battle:{duration:Zr,unitIds:o.map(L=>L.id),units:h,frames:new Float32Array(c),frameCount:F,events:l}}}const uu=(i,t)=>({id:i.id,name:i.design.name,weapon:i.design.weapon,drive:i.design.drive,x:i.x,z:i.z,health:i.hp/i.maxHp,turn:t});function $x(i,t,e){const n=new ai(i+":rocks"),s=[],r=(o,l,c)=>qt.every(h=>Math.hypot(h.x-o,h.z-l)>(h.kind==="hq"?92:58)+c);let a=0;for(;s.length<e&&a++<e*8;){const o=n.range(-795,795),l=n.range(-795,795);if(n.next()<t.softAt(o,l)*.9)continue;const c=.9+7.5*Math.pow(n.next(),5.5);if(r(o,l,c)&&(s.push({x:o,z:l,r:c,tall:n.range(.55,1.05),turn:n.range(0,6.28),kind:n.int(3)}),c>4))for(let h=0;h<5&&s.length<e;h++){const d=n.range(0,6.28),u=c*n.range(1.1,3.2);s.push({x:o+Math.cos(d)*u,z:l+Math.sin(d)*u,r:c*n.range(.1,.3),tall:n.range(.6,1),turn:d,kind:n.int(3)})}}return s}function Xx(i){const t=new Float32Array(i*i),e=(a,o,l,c)=>{const h=a/i,d=o/i,u=(m,g)=>ko(m*l,g*l,c,4);return(u(h,d)*(1-h)+u(h-1,d)*h)*(1-d)+(u(h,d-1)*(1-h)+u(h-1,d-1)*h)*d};for(let a=0;a<i;a++)for(let o=0;o<i;o++)t[a*i+o]=e(o,a,16,5)*1.1+Math.max(0,e(o,a,42,9))*.9;const n=new Uint8Array(i*i*4),s=(a,o)=>t[(o+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let o=0;o<i;o++){const l=(a*i+o)*4;n[l]=127.5+Math.max(-1,Math.min(1,(s(o-1,a)-s(o+1,a))*2.6))*127,n[l+1]=127.5+Math.max(-1,Math.min(1,(s(o,a-1)-s(o,a+1))*2.6))*127,n[l+2]=127.5+Math.max(-1,Math.min(1,t[a*i+o]*1.3))*127,n[l+3]=127.5+Math.max(-1,Math.min(1,e(o,a,4,21)*2))*127}const r=new Ii(n,i,i,fn);return r.wrapS=r.wrapT=Br,r.magFilter=we,r.minFilter=Mi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}const qx=`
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
`,Yx=`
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
`,Kx=`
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
`,Zx=`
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
`,Ba=2048;class Jx{constructor(t,e){this.shadeSize=t,this.rockCount=e,this.tracks=new tn(Ba,Ba,{format:zn,type:Ke,depthBuffer:!1,minFilter:we}),this.sight=new Ii(new Uint8Array(16384),128,128,jr),this.sight.magFilter=this.sight.minFilter=we,this.land=new Ii(new Uint8Array(16384*2),128,128,zn),this.land.magFilter=this.land.minFilter=we,this.uniforms={uDetail:{value:Xx(256)},uTracks:{value:this.tracks.texture},uTrackTexel:{value:1/Ba},uSight:{value:this.sight},uSightOn:{value:0},uLand:{value:this.land},uLandOn:{value:0}},this.mat=Bs(new $r,{key:"ground",uniforms:this.uniforms,vertexHead:"attribute float soft; varying float vSoft; varying vec3 vUp;",vertexBody:"vSoft = soft; vUp = normal;",head:qx,color:Yx,normal:Kx,final:Zx}),this.rockMat=Bs(new $r({vertexColors:!0,flatShading:!0}),{key:"rock",uniforms:{uDetail:this.uniforms.uDetail},head:"uniform sampler2D uDetail;",color:`{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * 0.7) / 7.0); diffuseColor.rgb *= 0.6 + 0.8 * g.b;
        float top = smoothstep(0.2, 0.9, normalize(cross(dFdx(vWorld), dFdy(vWorld))).y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.235, 0.115), top * 0.6); }`,normal:"{ vec4 g = texture2D(uDetail, (vWorld.xz + vWorld.y * vec2(0.7, -0.6)) / 9.0); vec2 t = (g.rg - 0.5) * 1.1; normal = normalize(normal + (viewMatrix * vec4(t.x, 0.0, t.y, 0.0)).xyz); }"}),this.worker.onmessage=r=>{if(r.data.id!==this.bakeId)return;const{data:a,size:o}=r.data,l=new Ii(a,o,o,zn);l.magFilter=l.minFilter=we,l.needsUpdate=!0,ve.uShade.value?.dispose(),ve.uShade.value=l,ve.uHasShade.value=1,this.waiting.splice(0).forEach(c=>c(!0))};const n=new Wn(1,1).rotateX(-Math.PI/2),s=new He({side:un,transparent:!0,depthTest:!1,depthWrite:!1,blending:ih,blendEquation:sh,blendSrc:Xa,blendDst:Xa,vertexShader:"varying vec2 vUv; varying vec3 vC; void main(){ vUv = uv; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; varying vec3 vC; void main(){ vec2 p = abs(vUv-0.5)*2.0;
        float sq = smoothstep(1.0,0.7,p.y) * smoothstep(1.0, 0.8, p.x); float ro = smoothstep(1.0,0.15,length(p));
        gl_FragColor = vec4(vC.r*sq, vC.g*ro, 0.0, 1.0); }`});this.stamps=new Si(n,s,512),this.stamps.setColorAt(0,new Dt),this.stamps.frustumCulled=!1,this.stampScene.add(this.stamps),this.stampCam.position.set(0,5,0),this.stampCam.up.set(0,0,1),this.stampCam.lookAt(0,0,0),this.stampCam.left=ee,this.stampCam.right=-ee,this.stampCam.updateProjectionMatrix()}shadeSize;group=new ni;terrain;seed="";inner;outer;rocks=[];mat;rockMat;worker=new Worker(new URL(""+new URL("bake.worker-C9f4jreA.js",import.meta.url).href,import.meta.url),{type:"module"});bakeId=0;waiting=[];tracks;stampScene=new No;stampCam=new ta(-ee,ee,ee,-ee,-10,10);stamps;stampCount=0;wiped=!1;sight;land;uniforms;rockCount;load(t){if(t!==this.seed){this.seed=t,this.terrain=Qh(t),this.wiped=!1;for(const e of[this.inner,this.outer,...this.rocks])e&&(this.group.remove(e),e.geometry.dispose());this.rocks=[],this.buildInner(),this.buildOuter(),this.buildRocks()}}buildInner(){const t=this.terrain,e=new Wn(Zn,Zn,Le-1,Le-1).rotateX(-Math.PI/2),n=e.attributes.position,s=e.attributes.normal,r=new Float32Array(n.count),a=new k;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getZ(o);n.setY(o,t.at(l,c)),a.set(t.raw(l-hn,c)-t.raw(l+hn,c),2*hn,t.raw(l,c-hn)-t.raw(l,c+hn)).normalize(),s.setXYZ(o,a.x,a.y,a.z),r[o]=t.softAt(l,c)}e.setAttribute("soft",new Hn(r,1)),e.deleteAttribute("uv"),e.computeBoundingSphere(),this.inner=new Se(e,this.mat),this.inner.receiveShadow=!0,this.group.add(this.inner)}buildOuter(){const t=this.terrain,e=224,n=22,s=[],r=[],a=[],o=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){const d=h/e*Math.PI*2,u=Math.cos(d),m=Math.sin(d),g=(ee-5)/Math.max(Math.abs(u),Math.abs(m)),v=c/n,p=g+(5200-g)*Math.pow(v,2.3),f=u*p,_=m*p,T=14+v*60;s.push(f,t.raw(f,_)-(c===0?1.2:0),_);const w=new k(t.raw(f-T,_)-t.raw(f+T,_),2*T,t.raw(f,_-T)-t.raw(f,_+T)).normalize();if(r.push(w.x,w.y,w.z),a.push(.2),c<n&&h<e){const A=c*(e+1)+h;o.push(A,A+1,A+e+1,A+1,A+e+2,A+e+1)}}const l=new Ae;l.setAttribute("position",new Yt(s,3)),l.setAttribute("normal",new Yt(r,3)),l.setAttribute("soft",new Yt(a,1)),l.setIndex(o),this.outer=new Se(l,this.mat),this.outer.frustumCulled=!1,this.group.add(this.outer)}buildRocks(){const t=$x(this.seed,this.terrain,this.rockCount),e=new Ht,n=new pn,s=new k(0,1,0),r=new Dt;for(let a=0;a<3;a++)for(const o of[!1,!0]){const l=t.filter(d=>d.kind===a&&d.r>4===o);if(!l.length)continue;const c=Qx(a+(o?2:0),o?2:0),h=new Si(c,this.rockMat,l.length);l.forEach((d,u)=>{n.setFromAxisAngle(s,d.turn),e.compose(new k(d.x,this.terrain.at(d.x,d.z)-d.r*.12,d.z),n,new k(d.r,d.r*d.tall,d.r*.86)),h.setMatrixAt(u,e);const m=.75+.5*(Yr(d.x*.4,d.z*.4,3)*.5+.5);h.setColorAt(u,r.setRGB(.3*m,.165*m,.108*m))}),h.receiveShadow=!0,h.computeBoundingSphere(),this.rocks.push(h),this.group.add(h)}}bake(){const t=ve.uSunDir.value,e={id:++this.bakeId,seed:this.seed,sun:[t.x,t.y,t.z],size:this.shadeSize,rocks:this.rockCount};return this.worker.postMessage(e),new Promise(n=>this.waiting.push(n))}stamp(t,e,n,s,r,a,o=0){if(this.stampCount>=512)return;const l=new Ht().makeRotationY(-n);l.scale(new k(s,1,r)),l.setPosition(t,0,e),this.stamps.setMatrixAt(this.stampCount,l),this.stamps.setColorAt(this.stampCount,new Dt(a,o,0)),this.stampCount++}flushStamps(t){if(this.wiped&&!this.stampCount)return;const e=t.getRenderTarget(),n=t.autoClear;t.setRenderTarget(this.tracks),t.autoClear=!1,this.wiped||(t.setClearColor(0,1),t.clear(!0,!1,!1),this.wiped=!0),this.stampCount&&(this.stamps.count=this.stampCount,this.stamps.instanceMatrix.needsUpdate=!0,this.stamps.instanceColor.needsUpdate=!0,t.render(this.stampScene,this.stampCam)),this.stampCount=0,t.setRenderTarget(e),t.autoClear=n}showLand(t){if(this.uniforms.uLandOn.value=t?1:0,!t)return;const e=this.land.image.data,n=128;for(let s=0;s<n;s++)for(let r=0;r<n;r++){const a=(r+.5)/n*Zn-ee,o=(s+.5)/n*Zn-ee,l=[0,0,0];for(const c of qt){const h=t[c.id],d=Math.max(0,1-Math.hypot(a-c.x,o-c.z)/260),u=h===null?2:h;l[u]=Math.max(l[u],d)+.35*Math.min(l[u],d)}for(const c of[0,1]){const h=.5+(l[c]-Math.max(.42,l[1-c],l[2]*.9))*2.2;e[(s*n+r)*2+c]=Math.max(0,Math.min(255,h*255))}}this.land.needsUpdate=!0}showSight(t){if(!t){this.uniforms.uSightOn.value=0;return}const e=this.sight.image.data,n=128,s=this.terrain;for(let r=0;r<n;r++)for(let a=0;a<n;a++){const o=(a+.5)/n*Zn-ee,l=(r+.5)/n*Zn-ee,c=Math.hypot(o-t.x,l-t.z);e[r*n+a]=c<t.range&&s.sees(t.x,t.z,t.eye,o,l,3)?255:0}this.sight.needsUpdate=!0,this.uniforms.uSightOn.value=1}dispose(){this.worker.terminate()}}function Qx(i,t){const e=new pl(1,t),n=e.attributes.position,s=new k,r=new ai(`rock${i}`),a=Array.from({length:t?11:4},()=>{const o=r.range(0,6.283),l=r.range(-.35,.95),c=Math.sqrt(1-l*l);return{n:new k(Math.cos(o)*c,l,Math.sin(o)*c),d:r.range(.58,.86)}});for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o),s.multiplyScalar(1+.24*Yr(s.x*1.7+i*9,s.y*1.7+s.z*2.1,40+i));for(const l of a){const c=s.dot(l.n)-l.d;c>0&&s.addScaledVector(l.n,-c*.93)}t&&s.multiplyScalar(1+.05*Yr(s.x*6+i,s.y*6+s.z*5,70+i)),n.setXYZ(o,s.x,s.y,s.z)}return e.setAttribute("color",new Hn(new Float32Array(n.count*3).fill(1),3)),e.deleteAttribute("uv"),e.computeVertexNormals(),e}const jx=`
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
}`,tv=`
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
}`;function du(){const t=new Uint8Array(16384),e=(s,r)=>{let a=0;for(let o=1;o<=4;o++){const l=2**o*1.4;a+=Math.sin(s*l*3.1+Math.cos(r*l*2.7+o)*1.7)*Math.cos(r*l*2.9+Math.sin(s*l*2.3+o*2)*1.5)/2**(o-1)}return a};for(let s=0;s<64;s++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,o=(s+.5)/64*2-1,l=e(a,o),c=Math.hypot(a,o)+l*.13,h=Math.max(0,Math.min(1,(1-c)*1.5)),d=(s*64+r)*4;t[d]=t[d+1]=t[d+2]=Math.max(0,Math.min(255,128+l*60)),t[d+3]=h*h*(3-2*h)*255}const n=new Ii(t,64,64,fn);return n.magFilter=we,n.minFilter=Mi,n.generateMipmaps=!0,n.needsUpdate=!0,n}class ev{constructor(t){this.max=t;const e=new Wn(1,1);this.geo=new Zd,this.geo.index=e.index,this.geo.setAttribute("position",e.attributes.position),this.geo.setAttribute("uv",e.attributes.uv);const n=r=>{const a=new Uo(new Float32Array(t*r),r);return a.setUsage(od),a};this.geo.setAttribute("aPos",this.pos=n(4)),this.geo.setAttribute("aLook",this.look=n(4)),this.geo.setAttribute("aKind",this.kind=n(2));const s=new He({transparent:!0,depthWrite:!1,uniforms:{...ve,uPuff:{value:du()}},vertexShader:`uniform vec3 uSunDir;
`+jx,fragmentShader:ia+tv});this.mesh=new Se(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.group.add(this.mesh),this.boltMesh=new Si(new zi(1,1,1),new cl({transparent:!0,blending:kr,depthWrite:!1}),48),this.boltMesh.setColorAt(0,new Dt),this.boltMesh.frustumCulled=!1,this.boltMesh.renderOrder=6,this.group.add(this.boltMesh)}max;group=new ni;live=[];mesh;geo;pos;look;kind;order=[];bolts=[];boltMesh;add(t){this.live.length>=this.max&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:1,shine:0,drag:.6,gravity:0,...t,age:0,spin:Math.random()*6.28,turn:(Math.random()-.5)*.5})}bolt(t,e,n,s,r){this.bolts.length>=48&&this.bolts.shift(),this.bolts.push({a:t.clone(),b:e.clone(),w:n,age:0,life:s,col:r})}clear(){this.live.length=0,this.bolts.length=0}get count(){return this.live.length}update(t,e){const n=1.6+7*ve.uDust.value;let s=0;for(const g of this.live){if(g.age+=t,g.age>=g.life)continue;const v=Math.exp(-g.drag*t);g.vx=g.vx*v+n*.82*(1-v),g.vz=g.vz*v+n*.57*(1-v),g.vy=g.vy*v-g.gravity*t,g.x+=g.vx*t,g.y+=g.vy*t,g.z+=g.vz*t,g.size+=g.grow*t,g.spin+=g.turn*t,this.live[s++]=g}this.live.length=s;const r=e.position;this.order.length=0;for(const g of this.live)this.order.push({l:g,d:(g.x-r.x)**2+(g.y-r.y)**2+(g.z-r.z)**2});this.order.sort((g,v)=>v.d-g.d);const a=this.pos.array,o=this.look.array,l=this.kind.array;this.order.forEach(({l:g},v)=>{const p=g.age/g.life,f=Math.min(1,p*9)*(1-p)**1.3;a.set([g.x,g.y,g.z,g.size],v*4),o.set([g.color[0],g.color[1],g.color[2],g.alpha*f],v*4),l.set([g.spin,g.shine*(1-p)],v*2)}),this.geo.instanceCount=this.live.length;for(const g of[this.pos,this.look,this.kind])g.clearUpdateRanges(),g.addUpdateRange(0,this.live.length*g.itemSize),g.needsUpdate=!0;const c=new Ht,h=new pn,d=new k,u=new k(1,0,0),m=new Dt;this.bolts=this.bolts.filter(g=>(g.age+=t)<g.life),this.bolts.forEach((g,v)=>{d.copy(g.b).sub(g.a);const p=d.length();h.setFromUnitVectors(u,d.normalize());const f=1-g.age/g.life;c.compose(g.a.clone().add(g.b).multiplyScalar(.5),h,new k(p,g.w*(.4+f),g.w*(.4+f))),this.boltMesh.setMatrixAt(v,c),this.boltMesh.setColorAt(v,m.copy(g.col).multiplyScalar(f*f))}),this.boltMesh.count=this.bolts.length,this.boltMesh.visible=this.bolts.length>0,this.boltMesh.instanceMatrix.needsUpdate=!0,this.boltMesh.instanceColor&&(this.boltMesh.instanceColor.needsUpdate=!0)}wheelDust(t,e,n,s,r,a,o){const l=2+a*2.6;this.add({x:t+(Math.random()-.5)*3,y:e+.6,z:n+(Math.random()-.5)*3,vx:s*.25+(Math.random()-.5)*2,vy:1.2+Math.random()*2.2*a,vz:r*.25+(Math.random()-.5)*2,size:l,grow:3.4+a*3.4,life:2.6+Math.random()*2.6,color:[.52,.285,.15],alpha:(.12+.24*a)*(.6+.6*o),drag:1,gravity:.12})}flash(t,e,n,s){this.add({x:t.x,y:t.y,z:t.z,vx:e*6,vz:n*6,size:3.2*s,grow:22*s,life:.13,color:[1,.72,.38],alpha:1,shine:14*s,drag:0});for(let r=0;r<3*s;r++)this.add({x:t.x,y:t.y,z:t.z,vx:e*(6+Math.random()*14),vy:Math.random()*2,vz:n*(6+Math.random()*14),size:1.6*s,grow:5,life:1.1+Math.random(),color:[.4,.33,.28],alpha:.3,drag:2})}impact(t,e,n,s,r){if(r){this.add({x:t,y:e+2.5,z:n,size:3*s,grow:16,life:.16,color:[1,.8,.5],alpha:1,shine:12*s,drag:0});for(let a=0;a<7*s;a++)this.add({x:t,y:e+2.5,z:n,vx:(Math.random()-.5)*26,vy:3+Math.random()*14,vz:(Math.random()-.5)*26,size:.55,grow:-.3,life:.6+Math.random()*.7,color:[1,.55,.2],alpha:1,shine:9,drag:.2,gravity:11})}for(let a=0;a<6*s;a++)this.add({x:t+(Math.random()-.5)*2,y:e+.5,z:n+(Math.random()-.5)*2,vx:(Math.random()-.5)*7,vy:4+Math.random()*10*s,vz:(Math.random()-.5)*7,size:2,grow:4.5,life:1.6+Math.random()*1.6,color:[.42,.22,.12],alpha:.42,drag:.8,gravity:3.71})}explosion(t,e,n){this.add({x:t,y:e+3,z:n,size:12,grow:80,life:.22,color:[1,.82,.55],alpha:1,shine:22,drag:0});for(let s=0;s<16;s++){const r=Math.random()*6.28,a=3+Math.random()*11;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:4+Math.random()*11,vz:Math.sin(r)*a,size:4,grow:8,life:.5+Math.random()*.7,color:[1,.42,.12],alpha:.9,shine:7,drag:1.7})}for(let s=0;s<30;s++){const r=Math.random()*6.28,a=8+Math.random()*24;this.add({x:t,y:e+2,z:n,vx:Math.cos(r)*a,vy:8+Math.random()*22,vz:Math.sin(r)*a,size:.7+Math.random(),grow:-.2,life:1.5+Math.random()*1.8,color:[1,.5,.16],alpha:1,shine:7,drag:.1,gravity:9})}for(let s=0;s<26;s++){const r=s/26*6.28;this.add({x:t,y:e+1,z:n,vx:Math.cos(r)*25,vy:1.4,vz:Math.sin(r)*25,size:5,grow:8,life:2.4+Math.random(),color:[.5,.275,.15],alpha:.42,drag:1.5})}for(let s=0;s<14;s++)this.smoke(t,e+2+s*1.4,n,1.5)}smoke(t,e,n,s){this.add({x:t+(Math.random()-.5)*2,y:e,z:n+(Math.random()-.5)*2,vx:.4,vy:4+Math.random()*3*s,vz:.3,size:2.6*s,grow:3.2*s,life:5+Math.random()*4,color:[.055,.047,.044],alpha:.62,drag:.45})}steam(t,e,n,s){this.add({x:t,y:e,z:n,vx:(Math.random()-.5)*3,vy:3+Math.random()*3,vz:(Math.random()-.5)*3,size:1.3*s,grow:4*s,life:1.6+Math.random(),color:[.75,.78,.8],alpha:.32,drag:.7})}}class nv{mesh;seeds=[];mat;constructor(t){this.mat=new He({transparent:!0,depthWrite:!1,side:un,uniforms:{...ve,uPuff:{value:du()},uAmount:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 c = modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
        vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); vec4 mv = viewMatrix * c; mv.xy += position.xy * s; vP = c.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`${ia} uniform sampler2D uPuff; uniform float uAmount; varying vec2 vUv; varying vec3 vP;
        void main(){ float a = texture2D(uPuff, vUv).a; float near = smoothstep(25.0, 130.0, distance(vP, cameraPosition));
          vec3 l = normalize(vP - cameraPosition); float mu = pow(max(dot(l, uSunDir), 0.0), 4.0);
          vec3 c = vec3(0.50, 0.285, 0.155) * (0.7 + 1.5 * mu);
          gl_FragColor = vec4(throughAir(c, cameraPosition, vP), a * near * uAmount); }`}),this.mesh=new Si(new Wn(1,1),this.mat,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4;for(let e=0;e<t;e++)this.seeds.push([Math.random()*1900,Math.random()*1900-950,90+Math.random()*170,Math.random()])}update(t){const e=ve.uDust.value;this.mat.uniforms.uAmount.value=.035+.24*e*e;const n=ve.uTime.value,s=new Ht;this.seeds.forEach(([r,a,o,l],c)=>{const h=(r+n*(5+26*e)*(.7+l*.6))%1900-950,d=h*.82-a*.57,u=h*.57+a*.82;s.makeScale(o*1.7,o*(.28+.4*e),1),s.setPosition(d,t(d,u)+o*.12,u),this.mesh.setMatrixAt(c,s)}),this.mesh.instanceMatrix.needsUpdate=!0}}class ls{pos=[];nor=[];col=[];glow=[];m=new Ht;stack=[];push(t=0,e=0,n=0,s=0,r=0,a=0){return this.stack.push(this.m.clone()),this.m.multiply(new Ht().compose(new k(t,e,n),new pn().setFromEuler(new Cn(s,r,a)),new k(1,1,1))),this}pop(){return this.m=this.stack.pop(),this}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=0){const h=t.index?t.toNonIndexed():t,d=this.m.clone().multiply(new Ht().compose(new k(n,s,r),new pn().setFromEuler(new Cn(a,o,l)),new k(1,1,1))),u=new Ft().getNormalMatrix(d),m=h.attributes.position,g=h.attributes.normal,v=new k;for(let p=0;p<m.count;p++)v.fromBufferAttribute(m,p).applyMatrix4(d),this.pos.push(v.x,v.y,v.z),v.fromBufferAttribute(g,p).applyMatrix3(u).normalize(),this.nor.push(v.x,v.y,v.z),this.col.push(...e),this.glow.push(c);return this}box(t,e,n,s,r=0,a=0,o=0,l=0,c=0,h=0,d=0,u){return this.add(u===void 0&&Math.min(t,e,n)<.13?new zi(t,e,n):iv(t,e,n,u??Math.min(t,e,n)*.14),s,r,a,o,l,c,h,d)}tube(t,e,n,s,r=0,a=0,o=0,l="y",c=14,h=0){const d=new Oi(e,t,n,c,1);return this.add(d,s,r,a,o,l==="z"?Math.PI/2:0,0,l==="x"?-Math.PI/2:0,h)}capsule(t,e,n,s=0,r=0,a=0,o="x",l=14){return this.add(new ul(t,e,4,l),n,s,r,a,o==="z"?Math.PI/2:0,0,o==="x"?-Math.PI/2:0)}strut(t,e,n,s,r=6){const a=new k(...t),o=new k(...e),l=a.distanceTo(o),c=new Oi(n,n,l,r,1,!0);c.applyQuaternion(new pn().setFromUnitVectors(new k(0,1,0),o.clone().sub(a).normalize()));const h=a.add(o).multiplyScalar(.5);return this.add(c,s,h.x,h.y,h.z)}geometry(){const t=new Ae;return t.setAttribute("position",new Yt(this.pos,3)),t.setAttribute("normal",new Yt(this.nor,3)),t.setAttribute("color",new Yt(this.col,3)),t.setAttribute("glow",new Yt(this.glow,1)),t.computeBoundingSphere(),t}}function iv(i,t,e,n){const s=i/2,r=t/2,a=e/2;n=Math.min(n,s*.98,r*.98,a*.98);const o=[],l=(h,d,u,m)=>{const g=new k().crossVectors(new k(d[0]-h[0],d[1]-h[1],d[2]-h[2]),new k(u[0]-h[0],u[1]-h[1],u[2]-h[2])),v=new k((h[0]+u[0])/2,(h[1]+u[1])/2,(h[2]+u[2])/2);g.dot(v)<0?o.push(...h,...u,...d,...h,...m,...u):o.push(...h,...d,...u,...h,...u,...m)};for(const h of[1,-1]){l([h*s,r-n,a-n],[h*s,-r+n,a-n],[h*s,-r+n,-a+n],[h*s,r-n,-a+n]),l([s-n,h*r,a-n],[-s+n,h*r,a-n],[-s+n,h*r,-a+n],[s-n,h*r,-a+n]),l([s-n,r-n,h*a],[-s+n,r-n,h*a],[-s+n,-r+n,h*a],[s-n,-r+n,h*a]);for(const d of[1,-1]){l([h*s,d*(r-n),a-n],[h*(s-n),d*r,a-n],[h*(s-n),d*r,-a+n],[h*s,d*(r-n),-a+n]),l([h*s,r-n,d*(a-n)],[h*(s-n),r-n,d*a],[h*(s-n),-r+n,d*a],[h*s,-r+n,d*(a-n)]),l([s-n,h*r,d*(a-n)],[s-n,h*(r-n),d*a],[-s+n,h*(r-n),d*a],[-s+n,h*r,d*(a-n)]);for(const u of[1,-1]){const m=[h*s,d*(r-n),u*(a-n)],g=[h*(s-n),d*r,u*(a-n)],v=[h*(s-n),d*(r-n),u*a];l(m,g,v,v)}}}const c=new Ae;return c.setAttribute("position",new Yt(o,3)),c.computeVertexNormals(),c}const Un=[.52,.49,.44],xi=[.09,.09,.1],ae=[.27,.27,.28],fu=[.028,.04,.085],Rs=[.3,.12,.05],vi=[1,.74,.42],Xo=[.62,.68,.72];function sv(i,t){const e=new ls,n=new ai("build:"+i.id),s=(a,o)=>t.at(i.x+a,i.z+o),r=(a,o,l=0)=>e.push(i.x+a,s(a,o),i.z+o,0,l,0);if(i.kind==="ice"){r(0,0,n.range(0,6));for(const[a,o]of[[4,4],[-4,4],[4,-4],[-4,-4]])e.strut([a,0,o],[a*.25,19,o*.25],.28,ae),e.strut([a,0,o],[-a*.62,7.4,o*.62],.13,ae),e.strut([a*.62,7.4,o*.62],[-a*.35,14,o*.35],.12,ae);e.box(3,1.4,3,Rs,0,19.4,0),e.tube(.35,.35,19,xi,0,9.5,0,"y",10),e.box(6.5,2.6,5,Un,8.5,1.3,0),e.box(1.8,.9,.1,vi,8.5,1.5,2.52,0,0,0,1),e.pop();for(const a of[0,1,2])r(-13+a*1.2,-9+a*7.2),e.capsule(2.1,5,a===1?Xo:Un,0,2.4,0,"x",16),e.box(5.4,.6,3,xi,0,.3,0),e.pop();r(9,14),e.add(new dl(6,3.6,11),Xo,0,1.4,0),e.pop()}else if(i.kind==="solar"){for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++){if(a===0&&o===0)continue;const l=o*13,c=a*10.5;if(!(Math.hypot(l,c)>33)){r(l,c,.5),e.strut([0,0,0],[0,2.4,0],.2,ae),e.box(9.6,.14,5,fu,0,3,0,.42),e.box(9.9,.08,.12,ae,0,3.06,0,.42);for(const h of[-1,1])e.box(9.9,.2,.12,[.45,.44,.42],0,3-h*1.02,h*2.28,.42);e.pop()}}r(0,0),e.box(5,3,4,Un,0,1.5,0),e.box(1.6,.8,.1,vi,0,1.8,2.02,0,0,0,1),e.pop()}else if(i.kind==="ridge"){r(0,0,.7);for(const a of[0,2.09,4.19])e.strut([Math.cos(a)*3.6,0,Math.sin(a)*3.6],[Math.cos(a)*.5,17,Math.sin(a)*.5],.2,ae);for(const a of[5,10,14])for(const o of[0,2.09,4.19]){const l=1-a/19.8;e.strut([Math.cos(o)*3.6*l,a,Math.sin(o)*3.6*l],[Math.cos(o+2.09)*3.6*l,a,Math.sin(o+2.09)*3.6*l],.09,ae)}e.box(5.6,1.9,.5,Un,0,18.6,.3);for(let a=-2;a<=2;a++)e.box(.8,1.5,.1,xi,a*1.05,18.6,.6);e.box(4.4,2.3,3.4,Un,6,1.15,0),e.box(1.4,.7,.1,vi,6,1.4,1.72,0,0,0,1),e.pop()}else if(i.kind==="relay"){r(0,0,.5),e.tube(3.4,2.2,13,Un,0,6.5,0,"y",18),e.box(6,3,4,ae,0,13.6,0),e.push(0,15.5,0,0,0,-.72);const a=[];for(let l=0;l<=9;l++)a.push(new At(.01+l*1.62,(l*1.62)**2*.031));e.add(new Os(a,40),[.56,.54,.49],0,2,0);const o=a.map(l=>new At(l.x,l.y-.35)).reverse();e.add(new Os(o,40),[.26,.25,.24],0,2,0);for(let l=0;l<4;l++){const c=l*1.571;e.strut([Math.cos(c)*12,6.6,Math.sin(c)*12],[0,15,0],.16,ae)}e.tube(.9,.6,1.8,xi,0,14.6,0,"y",12),e.pop(),e.box(9,3.2,6,Un,-13,1.6,5),e.box(3,.9,.1,vi,-13,1.9,8.03,0,0,0,1),e.pop();for(const[l,c,h]of[[20,-16,24],[-20,-18,16]]){r(l,c),e.tube(.35,.16,h,ae,0,h/2,0,"y",8);for(let d=1;d<4;d++)e.box(3.2-d*.5,.14,.14,ae,0,h*(.5+d*.14),0,0,d);e.pop()}}else rv(e,i,s,r);return e.geometry()}const Or=i=>i.x<0?[-44,30]:[44,-30];function rv(i,t,e,n){const s=t.x<0?1:-1;for(let o=0;o<3;o++){n(-22*s,(-24+o*15)*s,.12*o),i.capsule(4.6,15,Un,0,3.1,0,"x",20);for(const l of[-5,0,5])i.tube(4.72,4.72,.5,ae,l,3.1,0,"x",20);for(const l of[-7.4,-2.5,2.5,7.4])i.box(1.5,.8,.2,vi,l,4.4,4.44*s,-.3*s,0,0,1);i.pop()}n(-4*s,-30*s),i.add(new ks(8.5,28,10,0,6.2832,0,1.45),[.44,.42,.39],0,0,0);for(let o=0;o<9;o++){const l=o/9*6.283;i.box(1.6,1,.2,vi,Math.cos(l)*7.9,2.9,Math.sin(l)*7.9,0,Math.PI/2-l,0,1)}i.pop(),n(-54*s,-6*s),i.tube(2.2,1.6,5,ae,0,2.5,0,"y",16);for(let o=0;o<10;o++){const l=o/10*Math.PI*2;i.box(6.6,3.6,.14,[.6,.59,.56],Math.cos(l)*5.4,4.2,Math.sin(l)*5.4,0,-l,0)}i.pop(),n(16*s,34*s,.3),i.tube(1.5,1.5,14,Un,0,7,0,"y",16);for(const o of[3,6,9,12])i.tube(1.75,1.75,.4,ae,0,o,0,"y",16);i.tube(1,1,10,[.42,.18,.08],4.2,5,0,"y",14),i.strut([0,13,0],[4.2,10.3,0],.22,ae),i.strut([4.2,1,0],[10,2.4,0],.22,ae);for(const[o,l,c]of[[11,0,[.62,.62,.6]],[18,1,[.62,.62,.6]],[14,7,Xo]]){i.add(new ks(3,18,12),c,o,4,l);for(const h of[0,2.1,4.2])i.strut([o+Math.cos(h)*2.4,0,l+Math.sin(h)*2.4],[o+Math.cos(h)*2.2,3.4,l+Math.sin(h)*2.2],.16,ae)}i.box(.3,.3,.3,vi,0,14.4,0,0,0,0,1),i.pop(),n(30*s,-22*s,s>0?0:Math.PI),i.box(18,7,14,Un,0,3.5,0,0,0,0,0,1.2),i.box(.2,4.6,8.4,vi,9.05,2.5,0,0,0,0,.75);for(let o=-3;o<=3;o++)i.box(.3,4.8,.18,xi,9.1,2.5,o*1.3);i.box(15,.5,11,ae,0,7.1,0),i.pop();for(let o=0;o<6;o++)n((-8+o*9)*s,54*s,.4),i.strut([0,0,0],[0,2,0],.18,ae),i.box(7,.12,4.2,fu,0,2.6,0,.42),i.pop();const[r,a]=Or(t);n(r,a),i.tube(10,9,1,ae,0,.3,0,"y",24);for(const[o,l]of[[-6,-2],[-6,2],[-9,-2],[-9,2]])i.strut([o,0,l],[o,24,l],.2,Rs);for(let o=3;o<24;o+=3.5)i.strut([-6,o,-2],[-9,o+3.5,2],.09,Rs,4),i.strut([-9,o,-2],[-6,o+3.5,2],.09,Rs,4);i.box(5,.5,2.4,Rs,-4.4,18,0),i.pop()}function av(){const i=new ls,t=[.66,.65,.62];i.tube(2,2,15,t,0,9.5,0,"y",24),i.tube(2.03,2.03,1.2,xi,0,9,0,"y",24);const e=Array.from({length:11},(n,s)=>new At(2*Math.sqrt(Math.max(0,1-(s/10)**1.9))+(s===10?.02:0),s/10*6.2));i.add(new Os(e,24),t,0,17,0),i.tube(2.03,2.03,.18,ae,0,17,0,"y",24),i.tube(2.03,2.03,.18,ae,0,13.6,0,"y",24),i.tube(2.03,2.03,.18,ae,0,5.4,0,"y",24),i.add(new Oi(2.05,2.05,12.4,14,1,!0,.4,Math.PI),[.13,.13,.14],0,11,0),i.box(.5,11,.34,ae,-2.05,10.6,.2);for(const n of[1,-1])i.box(1.5,2.6,.22,xi,0,17.6,n*2.15);i.tube(1.2,.7,1.7,xi,0,1.2,0,"y",16);for(let n=0;n<4;n++){const s=n*1.571+.785;i.strut([Math.cos(s)*1.8,4,Math.sin(s)*1.8],[Math.cos(s)*3.8,0,Math.sin(s)*3.8],.22,ae)}return i.geometry()}function ov(){const i=new ls;return i.tube(.3,.16,26,ae,0,13,0,"y",7),i.tube(.75,.75,1.8,[1,1,1],0,26.4,0,"y",10,1),i.geometry()}const lv=[{hull:[.6,.575,.52],dark:[.115,.12,.13],stripe:[.1,.27,.4]},{hull:[.085,.088,.095],dark:[.045,.045,.05],stripe:[.62,.115,.035]}],Be=[.3,.3,.31],bs=[.45,.19,.08],Hc=[.72,.72,.7],cv=[.62,.38,.09],hv=[.05,.048,.047],Gc=[.03,.06,.08],wr=new Map;function pu(i,t){const e=t+JSON.stringify({...i,name:""}),n=wr.get(e);if(n)return n;const s=lv[t],r=i.tireR,a=i.tireW,o=r+.42,l=1.02+a/2,c=[],h=(p,f,_)=>{const T=new ls;_(T),c.push({name:p,geo:T.geometry(),explode:f})};if(h("chassis",[0,0,0],p=>{p.box(3.5,.24,1.1,s.dark,0,o-.05,0);for(const f of[1,-1]){p.box(3.3,.14,.16,Be,0,o-.12,f*.56),p.strut([1.42,r,f*(l-a/2-.08)],[.35,o+.02,f*.66],.07,Be),p.strut([.35,o+.02,f*.66],[-.72,r+.24,f*(l-a/2-.1)],.075,Be),p.strut([-.72,r+.24,f*(l-a/2-.1)],[0,r,f*(l-a/2-.08)],.06,Be),p.strut([-.72,r+.24,f*(l-a/2-.1)],[-1.42,r,f*(l-a/2-.08)],.06,Be),p.tube(.12,.12,.2,s.dark,.35,o+.02,f*.68,"z",10);for(const _ of[1.42,0,-1.42])p.tube(.13,.13,.22,s.dark,_,r,f*(l-a/2-.02),"z",10)}p.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,.38,0,0,0,.8),p.box(.1,.09,.2,[1,.93,.78],1.79,o+.02,-.38,0,0,0,.8),p.box(.05,.05,.14,s.stripe,-1.78,o+.02,.4,0,0,0,.7),p.box(.05,.05,.14,s.stripe,-1.78,o+.02,-.4,0,0,0,.7)}),i.drive==="methane"){const p=i.bore/1e3,f=i.stroke/1e3,_=p*1.28,T=_*i.cylinders+.12;h("power",[0,1.15,0],A=>{A.push(-.62,o+.12,0),A.box(T,.2,.34,Be,0,.1,0),A.box(T*.94,.11+f*1.5,.1+p*1.5,[.24,.235,.23],0,.22+f*.75,0),A.box(T*.92,.1,.12+p*1.5,s.stripe,0,.32+f*1.5,0);for(let b=0;b<i.cylinders;b++){const x=(b-(i.cylinders-1)/2)*_;A.tube(p*.24,p*.24,.12,Hc,x,.4+f*1.5,0,"y",8),A.strut([x,.24+f*1.5,.05+p*.7],[x-.08,.2,.32+p],.026,bs,7)}A.tube(.04,.04,T,bs,-.05,.2,.32+p,"x",9),A.strut([-T/2,.2,.32+p],[-T/2-.42,.44,.3+p],.045,bs,9),A.tube(.17,.17,.07,Be,T/2+.04,.13,0,"x",18),A.pop()});const w=Math.cbrt(i.fuel/34);h("tanks",[-1.35,.55,0],A=>{for(const b of[1,-1])A.capsule(.19*w,.62*w,Hc,-1.3,o+.34,b*.3,"x",14),A.tube(.2*w,.2*w,.05,s.stripe,-1.16,o+.34,b*.3,"x",14);A.capsule(.15*w,.55*w,cv,-1.3,o+.34+.27*w,0,"x",14)})}else{const p=.12+i.batteryKwh*.0042,f=Math.cbrt(i.motorKw/90);h("power",[0,1.15,0],_=>{_.push(-.55,o+.24,0),_.tube(.2*f,.2*f,.5*f,[.33,.33,.35],0,.06,0,"x",20);for(let T=-3;T<=3;T++)_.tube(.215*f,.215*f,.018,Be,T*.062*f,.06,0,"x",20);_.box(.34,.15,.4,s.dark,.1,.32*f+.02,0);for(const T of[-.09,0,.09])_.strut([-.08,.3*f,T],[-.55,.12,T],.022,[.75,.28,.03],7);_.pop()}),h("tanks",[-1.35,.55,0],_=>{_.box(1,p,.98,[.16,.165,.17],-1.24,o+.1+p/2,0);const T=Math.max(2,Math.round(i.batteryKwh/14));for(let w=0;w<T;w++)_.box(.9/T*.8,.04,.9,s.stripe,-1.24+(w-(T-1)/2)*(.9/T),o+.12+p,0)})}h("gearbox",[.5,-.75,0],p=>{const f=.22+i.gears.length*.085;p.push(.12,o+.18,0),p.box(f,.27,.34,[.27,.27,.28],f/2-.05,0,0);for(let _=0;_<i.gears.length;_++)p.box(.028,.33,.4,Be,_*.085+.08,0,0);p.tube(.05,.05,.95,Be,f+.35,-.07,0,"x",9),p.box(.26,.24,.3+i.final*.012,s.dark,f+.82,-.08,0),p.pop()}),h("armor",[1.05,.95,0],p=>{const f=.05+i.armorFront*.0021,_=.035+i.armorSide*.0024;p.box(1.35,f,1.42,s.hull,1.18,o+.44,0,0,0,-.32),p.box(f,.42,1.42,s.hull,1.84,o+.08,0,0,0,.22),p.box(.5,f*.8,1.38,s.hull,.35,o+.66,0),p.box(.62,.02,.2,s.stripe,1.2,o+.45+f*.55,.42,0,0,-.32);for(const T of[1,-1]){p.box(2.7,.42,_,s.hull,-.1,o+.34,T*.77,T*.16),p.box(1,.09,_*1.15,s.stripe,-.7,o+.43,T*.768,T*.16);for(const w of[1.42,0,-1.42])p.box(r*1.5,.03,a*1.1,s.dark,w,r*2+.09,T*l)}p.box(.09,.12,.8,Gc,.62,o+.72,0,0,0,.35)}),h("radiator",[-.35,0,1.6],p=>{const f=Math.max(.3,i.radiator/2/1.6),_=Math.min(1.85,.75+f*.35),T=f/_;for(const w of[1,-1]){p.push(-.75,o+.78,w*.78,w*.95,0,0),p.box(_,.045,T,s.dark,0,0,w*T/2);const A=Math.max(3,Math.round(_/.16));for(let b=0;b<A;b++)p.box(.035,.03,T*.94,[.42,.42,.42],-_/2+(b+.5)*_/A,.03,w*T/2,0,0,0,2);p.pop(),p.strut([-.75,o+.4,w*.55],[-.75,o+.79,w*.8],.035,bs)}});const d=[.28,o+.72,0];let u=[1.6,.22,0];h("turret",[0,1.9,0],p=>{p.tube(.42,.38,.1,s.dark,0,.03,0,"y",20);const f=.06+i.armorFront*.0016;if(i.weapon==="cannon")p.box(.86,.34,.76,s.hull,0,.26,0,0,0,0,0,.09),p.box(f,.3,.66,s.hull,.45,.26,0,0,0,.2),p.tube(.055,.042,1.35,s.dark,1.08,.27,0,"x",10),p.tube(.07,.07,.17,Be,1.76,.27,0,"x",10),p.box(.3,.24,.16,s.dark,-.05,.27,.46),u=[1.85,.27,0];else if(i.weapon==="rail"){p.box(1,.32,.7,s.hull,-.1,.25,0,0,0,0,0,.09);for(const _ of[1,-1])p.box(2.3,.15,.055,Be,1.15,.3,_*.075);for(let _=0;_<6;_++)p.box(.07,.24,.25,s.dark,.4+_*.33,.3,0);p.box(.5,.24,.52,bs,-.55,.28,0),u=[2.32,.3,0]}else if(i.weapon==="missile"){p.box(.5,.3,.5,s.hull,0,.24,0);for(const _ of[1,-1]){p.push(.05,.42,_*.46,0,0,.16),p.box(.95,.38,.34,s.hull,0,0,0);for(const[T,w]of[[.09,.08],[.09,-.08],[-.09,0]])p.tube(.068,.068,.03,[.02,.02,.02],.48,T,w,"x",10);p.box(.5,.03,.345,s.stripe,-.15,.185,0),p.pop()}u=[.6,.5,0]}else{p.box(.8,.22,.8,s.hull,0,.2,0),p.push(0,.3,0,0,0,.95),p.tube(.14,.125,1.35,s.dark,.6,0,0,"x",14),p.tube(.16,.16,.1,Be,1.22,0,0,"x",14),p.pop();for(const _ of[1,-1])p.strut([-.25,.25,_*.25],[.35,.85,_*.1],.035,Be);u=[.75,1.35,0]}p.strut([-.3,.3,-.3],[-.3,1,-.3],.03,Be),p.box(.2,.15,.3,s.hull,-.28,1.05,-.3),p.box(.03,.08,.09,Gc,-.17,1.06,-.23,0,0,0,.12),p.strut([-.4,.35,.3],[-.55,1.35,.36],.012,Be,4)});const m=new ls;uv(m,i);const g=[];for(const p of[1,-1])for(const f of[1.42,0,-1.42])g.push([f,r,p*l]);const v={parts:c,wheel:m.geometry(),hubs:g,turretAt:d,muzzle:u};return wr.size>60&&wr.clear(),wr.set(e,v),v}function uv(i,t){const e=t.tireR,n=t.tireW,s=18;if(t.tread==="mesh"){i.tube(e*.94,e*.94,n*.9,[.33,.32,.31],0,0,0,"z",s);for(let r=0;r<12;r++){const a=r/12*Math.PI*2;i.box(.03,.03,n*1.02,[.5,.49,.47],Math.cos(a)*e*.965,Math.sin(a)*e*.965,0,.35,0,a)}}else{i.tube(e*.92,e*.92,n,hv,0,0,0,"z",s);const r=t.tread==="cleat"?16:11,a=t.tread==="cleat"?.05:.11;for(let o=0;o<r;o++){const l=o/r*Math.PI*2,c=e-a/2;i.box(a,t.tread==="cleat"?.07:.03,n*1.02,t.tread==="cleat"?[.09,.088,.085]:[.36,.35,.34],Math.cos(l)*c,Math.sin(l)*c,0,0,0,l,0,.008)}}i.tube(e*.55,e*.5,n*1.04,[.2,.2,.205],0,0,0,"z",12);for(let r=0;r<5;r++){const a=r/5*Math.PI*2;i.box(e*.5,.05,n*1.08,[.42,.41,.4],Math.cos(a)*e*.26,Math.sin(a)*e*.26,0,0,0,a)}}const kn=2.1,Cs=[11128802,15690298],dv=[new Dt(.9,3.4,6),new Dt(8,1.3,.25),new Dt(.5,.42,.34)],Qr={head:"attribute float glow; varying float vGlow;",body:"vGlow = glow;"},fv=`
  if (vGlow > 1.5) gl_FragColor.rgb += vec3(2.6, 0.32, 0.05) * uHeat * uHeat;
  else gl_FragColor.rgb += diffuseColor.rgb * vGlow * uLamp;
`;function qo(i,t={}){return Bs(new Vd({vertexColors:!0,roughness:.62,metalness:.25,...t}),{key:"lit",uniforms:i,vertexHead:Qr.head,vertexBody:Qr.body,head:"varying float vGlow; uniform float uHeat; uniform float uLamp;",final:fv})}const Vc=new cl({colorWrite:!1,depthWrite:!1}),pv=Bs(new $r({color:3814706}),{key:"plain"}),mv=new Wn(5.6,4).rotateX(-Math.PI/2),gv=new He({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; void main(){ vec2 q = vP * vP; float a = (1.0 - smoothstep(0.25, 1.0, sqrt(q.x * q.x + q.y * q.y))) * 0.72; gl_FragColor = vec4(0.03, 0.014, 0.012, a); }"});class xv{constructor(t,e,n,s){this.id=t,this.side=e,this.design=n,this.fixed=s;const r=pu(n,e);this.model=r;const a=qo(this.heat);this.body=new Se(Yo(r,c=>c!=="turret"&&c!=="wheels"),a),this.turret=new Se(Yo(r,c=>c==="turret"),a),this.turret.position.set(...r.turretAt),this.wheels=new Si(r.wheel,a,6);const o=new Oi(n.tireR,n.tireR,n.tireW,12).rotateX(Math.PI/2);this.simple=new Si(o,Vc,6),this.simple.instanceMatrix=this.wheels.instanceMatrix,this.wheels.frustumCulled=this.simple.frustumCulled=!1;for(const c of[this.body,this.turret,this.wheels,this.simple])c.castShadow=c!==this.wheels,c.receiveShadow=!0,this.group.add(c);const l=new Se(mv,gv);l.position.y=.12,l.renderOrder=1,l.visible=!s,this.group.add(l),this.group.scale.setScalar(s?2.8:kn),s&&(this.wheels.visible=this.simple.visible=!1,this.body.visible=!1)}id;side;design;fixed;group=new ni;body;turret;wheels;simple;heat={uHeat:{value:0},uLamp:{value:3.2}};model;roll=[0,0,0,0,0,0];bounce=0;travel=0;dustDebt=0;place(t,e,n,s){const r=e.terrain,a=Math.cos(t.heading),o=Math.sin(t.heading),l=3.4,c=2.4,h=r.at(t.x+a*l,t.z+o*l),d=r.at(t.x-a*l,t.z-o*l),u=r.at(t.x-o*c,t.z+a*c),m=r.at(t.x+o*c,t.z-a*c),g=new k(a*2*l,h-d,o*2*l).normalize(),v=new k(-o*2*c,u-m,a*2*c).normalize(),p=new k().crossVectors(v,g).normalize();v.crossVectors(g,p),this.group.quaternion.setFromRotationMatrix(new Ht().makeBasis(g,p,v));const f=Math.min(1,t.speed/14);this.bounce=Math.sin(s*7.3+this.travel*.2)*.06*f,this.group.position.set(t.x,(h+d+u+m)/4+(this.fixed?5:0),t.z),this.body.position.y=this.bounce,this.body.rotation.set(Math.sin(s*5.1)*.012*f,0,Math.sin(s*6.2)*.014*f+t.load*.02*(t.speed>1?1:0)),this.turret.position.y=this.model.turretAt[1]+this.bounce,this.turret.rotation.y=-gi(t.heading,t.turret);const _=t.speed/Math.max(.12,1-t.slip)/(t.design.tireR*kn);this.travel+=t.speed*n;const T=new Ht,w=new pn,A=new k(0,0,1);this.model.hubs.forEach((M,I)=>{this.roll[I]-=_*n,w.setFromAxisAngle(A,this.roll[I]);const R=t.x+(a*M[0]-o*M[2])*kn,F=t.z+(o*M[0]+a*M[2])*kn,L=this.group.position.y+(g.y*M[0]+v.y*M[2])*kn,D=Math.max(-.2,Math.min(.24,(r.at(R,F)-L)/kn));T.compose(new k(M[0],M[1]+D,M[2]),w,new k(1,1,1)),this.wheels.setMatrixAt(I,T)}),this.wheels.instanceMatrix.needsUpdate=!0;const b=t.design.drive==="methane"?500:348,x=t.design.drive==="methane"?400:305;this.heat.uHeat.value=Math.max(0,Math.min(1.15,(t.tempK-x)/(b-x)))}detail(t){if(this.fixed)return;const e=t.position.distanceTo(this.group.position)>270;this.wheels.visible=!e,this.simple.material=e?pv:Vc}dispose(){this.simple.geometry.dispose(),this.simple.dispose(),this.body.material.dispose(),this.wheels.dispose()}}const Wc=new WeakMap;function Yo(i,t){const e=t("turret")?"turret":"body";let n=Wc.get(i);n||Wc.set(i,n=new Map);let s=n.get(e);if(s)return s;const r=new ls;for(const a of i.parts){if(!t(a.name))continue;const o=a.geo.attributes;for(const[l,c]of[["position",r.pos],["normal",r.nor],["color",r.col],["glow",r.glow]]){const h=o[l].array;for(let d=0;d<h.length;d++)c.push(h[d])}}return s=r.geometry(),n.set(e,s),s}class vv{constructor(t){this.stage=t;const e=t.settings;this.ground=new Jx(e.shade,e.rocks),this.effects=new ev(e.particles),this.sheets=new nv(e.sheets);const n=qo(this.worksMat);this.beacons=new Si(ov(),Bs(new $r({vertexColors:!0}),{key:"beacon",vertexHead:Qr.head,vertexBody:Qr.body,head:"varying float vGlow;",final:"if (vGlow > 0.5) gl_FragColor.rgb = vColor.rgb * (0.75 + 0.25 * sin(uTime * 2.4 + vWorld.x));"}),qt.length),this.beacons.frustumCulled=!1,this.rockets=new Si(av(),n,2),this.rockets.castShadow=!0,this.rockets.frustumCulled=!1,this.works.userData.mat=n,this.wreckMat=qo({uHeat:{value:0},uLamp:{value:0}},{color:1841174,roughness:.95,metalness:0});const s=new He({transparent:!0,depthWrite:!1,side:un,uniforms:{uTime:ve.uTime},polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"attribute vec4 rgba; attribute vec3 lane; varying vec4 vC; varying vec3 vL; void main(){ vC = rgba; vL = lane; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uTime; varying vec4 vC; varying vec3 vL; void main(){
        float dash = vL.z > 0.0 ? smoothstep(0.0, 0.08, 0.62 - fract((vL.x - uTime * 14.0) / vL.z)) : 1.0;
        float edge = 1.0 - smoothstep(0.55, 1.0, abs(vL.y));
        gl_FragColor = vec4(vC.rgb, vC.a * max(dash, 0.16) * edge); }`});this.ribbons=new Se(new Ae,s),this.rings=new Se(new Ae,s);for(const r of[this.ribbons,this.rings])r.frustumCulled=!1,r.renderOrder=3;t.scene.add(this.ground.group,this.works,this.beacons,this.rockets,this.wrecks,this.ribbons,this.rings,this.effects.group,this.sheets.mesh)}stage;ground;effects;sheets;works=new ni;beacons;rockets;launch=null;views=new Map;wrecks=new ni;wreckMat;ribbons;rings;worksMat={uHeat:{value:0},uLamp:{value:3.4}};units=new Map;owners={};smokes=[];battle=null;time=0;playing=!1;speed=1;cursor=0;flying=[];reveal=!1;onEvent=()=>{};onEnd=()=>{};ended=!1;ownersBefore={};load(t){if(this.ground.seed!==t.seed){this.ground.load(t.seed),this.works.children.forEach(n=>n.geometry.dispose()),this.works.clear();for(const n of qt){const s=new Se(sv(n,this.ground.terrain),this.works.userData.mat);s.castShadow=s.receiveShadow=!0,this.works.add(s)}const e=new Ht;qt.forEach((n,s)=>{const[r,a]=_v(n);e.makeTranslation(r,this.ground.terrain.at(r,a),a),this.beacons.setMatrixAt(s,e)}),this.beacons.instanceMatrix.needsUpdate=!0}this.clearWrecks(),this.effects.clear(),this.smokes=[],this.launch=null,this.setRockets(t),this.showState(t,0)}setRockets(t){const e=new Ht;[0,1].forEach(n=>{const s=qt[n===0?0:qt.length-1],[r,a]=Or(s),o=this.launch?.side===n?1.6*this.launch.t**2:0;e.makeTranslation(s.x+r,this.ground.terrain.at(s.x+r,s.z+a)+.8+o,s.z+a),this.rockets.setMatrixAt(n,e)}),this.rockets.instanceMatrix.needsUpdate=!0,this.rockets.userData.fill=t.sides.map(n=>n.ascent/Ne)}startLaunch(t){this.launch={side:t,t:0}}setOwners(t){this.owners=t,qt.forEach((e,n)=>{const s=t[e.id];this.beacons.setColorAt(n,dv[s??2])}),this.beacons.instanceColor&&(this.beacons.instanceColor.needsUpdate=!0)}view(t){let e=this.views.get(t.id);const n=JSON.stringify(t.design);return e&&JSON.stringify(e.design)!==n&&(this.stage.scene.remove(e.group),e.dispose(),e=void 0),e||(e=new xv(t.id,t.side,t.design,t.fixed),this.views.set(t.id,e),this.stage.scene.add(e.group)),e}showState(t,e){this.battle=null,this.playing=!1,this.flying=[],this.setOwners(Object.fromEntries(Object.entries(t.sites).map(([s,r])=>[s,r.owner]))),this.setRockets(t);const n=t.sides[e].intel;this.units.clear();for(const s of t.units){const r=s.side===e,a=n[s.id];!r&&!s.fixed&&!this.reveal&&(!a||a.turn<t.turn-1)||this.units.set(s.id,$c(s))}this.syncViews()}syncViews(){for(const[t,e]of this.views)this.units.has(t)||(this.stage.scene.remove(e.group),e.dispose(),this.views.delete(t));for(const t of this.units.values())this.view(t)}startBattle(t,e){this.battle=t.battle,this.ownersBefore={...e},this.tracked=0,this.seek(0),this.playing=!0}seek(t){const e=this.battle;if(!e)return;this.effects.clear(),this.flying=[],this.smokes=[],this.ended=!1,this.time=Math.max(0,Math.min(e.duration,t)),this.cursor=0;const n={...this.ownersBefore};this.clearWrecks(e.units[0]?"battle":void 0),this.units.clear();for(const s of e.units)this.units.set(s.id,$c(s));for(;this.cursor<e.events.length&&e.events[this.cursor].t<=this.time;){const s=e.events[this.cursor++];if(s.k==="capture"&&(n[s.site]=s.side),s.k==="kill"){const r=this.units.get(s.to);r&&this.addWreck(r,s.x,s.z,!0)}}this.setOwners(n),this.syncViews(),this.trackTo(this.time),this.sample()}trackTo(t){const e=this.battle,n=e.unitIds.length,s=e.frames,r=Math.min(e.frameCount-1,Math.floor(t/Wo));let a=0;for(let o=Math.max(1,this.tracked+1);o<=r;o++)e.unitIds.forEach((l,c)=>{const h=(o*n+c)*As,d=h-n*As,u=this.units.get(l);if(!u||u.fixed||s[h+fe.hp]<=0)return;const m=s[d+fe.x],g=s[d+fe.z],v=s[h+fe.x],p=s[h+fe.z],f=Math.hypot(v-m,p-g);if(f<.1)return;const _=Math.atan2(p-g,v-m);this.trackMark((m+v)/2,(g+p)/2,_,f+.8,u,s[h+fe.slip]),a+=2}),a>440&&(this.ground.flushStamps(this.stage.renderer),a=0);this.ground.flushStamps(this.stage.renderer),this.tracked=Math.max(this.tracked,r)}tracked=0;trackMark(t,e,n,s,r,a){const o=Math.cos(n),l=Math.sin(n),c=this.views.get(r.id)?.model.hubs[0][2]??1;for(const h of[1,-1]){const d=h*Math.abs(c)*kn;this.ground.stamp(t-l*d,e+o*d,n,s,Math.max(1.3,r.design.tireW*kn*1.7),.62+.38*Math.min(1,a*3))}}sample(){const t=this.battle;if(!t)return;const e=t.unitIds.length,n=Math.min(t.frameCount-1,this.time/Wo),s=Math.floor(n),r=Math.min(t.frameCount-1,s+1),a=n-s,o=t.frames;t.unitIds.forEach((l,c)=>{const h=this.units.get(l);if(!h)return;const d=(s*e+c)*As,u=(r*e+c)*As,m=g=>o[d+g]+(o[u+g]-o[d+g])*a;h.x=m(fe.x),h.z=m(fe.z),h.heading=o[d+fe.heading]+gi(o[d+fe.heading],o[u+fe.heading])*a,h.speed=m(fe.speed),h.rpm=m(fe.rpm),h.load=m(fe.load),h.slip=m(fe.slip),h.tempK=m(fe.temp),h.hp=o[d+fe.hp],h.turret=o[d+fe.turret]+gi(o[d+fe.turret],o[u+fe.turret])*a,h.gear=o[d+fe.gear],h.seen=o[d+fe.seen]>0,h.store=m(fe.store),h.hot=o[d+fe.hot]>0})}muzzle(t){const e=this.views.get(t),n=this.units.get(t);return!e||!n?new k:(e.group.updateMatrixWorld(),e.turret.localToWorld(new k(...e.model.muzzle)))}isVisible(t){return t.hp>0&&(t.side===0||t.fixed||this.reveal||t.seen)}play(t){const e=this.ground.terrain;if(t.k==="fire"){const n=this.muzzle(t.from),s=this.units.get(t.from),r=Math.cos(s?.turret??0),a=Math.sin(s?.turret??0),o=new k(t.tx,e.at(t.tx,t.tz)+(t.hit?3:.5),t.tz);t.weapon==="cannon"?(this.effects.flash(n,r,a,.9),this.effects.bolt(n,o,.34,.16,new Dt(9,4.4,1.3))):t.weapon==="rail"?(this.effects.flash(n,r,a,1.4),this.effects.bolt(n,o,.62,.5,new Dt(5,8,12))):(this.effects.flash(n,r,a,1.3),this.flying.push({weapon:t.weapon,a:n,to:[t.tx,t.tz],t0:t.t,tof:t.tof,trail:0}))}else if(t.k==="hit")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.7:1.5,!0);else if(t.k==="miss")this.effects.impact(t.x,e.at(t.x,t.z),t.z,t.weapon==="cannon"?.55:1.3,!1),t.weapon!=="cannon"&&this.ground.stamp(t.x,t.z,0,13,13,0,.75);else if(t.k==="kill"){const n=this.units.get(t.to);this.effects.explosion(t.x,e.at(t.x,t.z),t.z),this.ground.stamp(t.x,t.z,0,30,30,0,1),n&&this.addWreck(n,t.x,t.z,!0)}else if(t.k==="capture")this.setOwners({...this.owners,[t.site]:t.side});else if(t.k==="wreck"){const n=Me(t.site);for(let s=0;s<4;s++)this.effects.impact(n.x+(Math.random()-.5)*14,e.at(n.x,n.z)+2,n.z+(Math.random()-.5)*14,1.3,!0);this.smokes.push({x:n.x+3,z:n.z,until:t.t+60,next:0})}this.onEvent(t)}addWreck(t,e,n,s){if(t.fixed)return;const r=pu(t.design,t.side),a=new Se(Yo(r,o=>o!=="turret"&&o!=="wheels"),this.wreckMat);a.position.set(e,this.ground.terrain.at(e,n)-.8,n),a.rotation.set(.12,-t.heading,.16),a.scale.setScalar(kn),a.userData.id=t.id,a.userData.battle=s,this.wrecks.add(a),this.wrecks.children.length>14&&this.wrecks.remove(this.wrecks.children[0]),s&&this.smokes.push({x:e,z:n,until:this.time+40,next:0})}clearWrecks(t){for(const e of[...this.wrecks.children])(!t||e.userData.battle)&&this.wrecks.remove(e)}keepWrecks(){this.wrecks.children.forEach(t=>t.userData.battle=!1)}update(t){ve.uTime.value+=t;const e=this.playing?t*this.speed:0;if(this.battle&&this.playing){for(this.time=Math.min(this.battle.duration,this.time+e),this.sample();this.cursor<this.battle.events.length&&this.battle.events[this.cursor].t<=this.time;)this.play(this.battle.events[this.cursor++]);this.time>=this.battle.duration&&!this.ended&&(this.ended=!0,this.playing=!1,this.onEnd())}const s=this.battle!==null&&!this.playing&&!this.ended?0:Math.min(.06,this.battle&&this.playing?e:t),r=this.ground.terrain;for(const o of this.units.values()){const l=this.views.get(o.id);if(l){if(l.group.visible=this.isVisible(o),l.place(o,this.ground,e,this.battle?this.time:0),l.detail(this.stage.camera),e>0&&o.speed>.6&&o.hp>0&&!o.fixed){const c=Math.cos(o.heading),h=Math.sin(o.heading);if(this.trackMark(o.x-c*3,o.z-h*3,o.heading,Math.max(1.6,o.speed*e+1.1),o,o.slip),l.group.visible){const d=r.softAt(o.x,o.z);for(l.dustDebt+=e*(o.speed*.42+o.slip*16)*(.5+d)*(this.stage.settings.particles/900);l.dustDebt>1;){l.dustDebt-=1;const u=Math.random()<.5?1:-1,m=u*2.4;this.effects.wheelDust(o.x-c*3.4-h*m,r.at(o.x,o.z),o.z-h*3.4+c*m,-c*o.speed*o.slip*2,-h*o.speed*o.slip*2,Math.min(1,o.speed/16+o.slip),d)}}}o.hot&&l.group.visible&&Math.random()<s*14&&this.effects.steam(o.x,r.at(o.x,o.z)+5,o.z,1)}}for(const o of this.flying){const l=Math.min(1,(this.time-o.t0)/o.tof);if(l>=1)continue;const c=o.a.x+(o.to[0]-o.a.x)*l,h=o.a.z+(o.to[1]-o.a.z)*l,d=r.at(o.to[0],o.to[1])+2,u=o.weapon==="mortar"?(28+40*o.tof)*4*l*(1-l):9*Math.sin(l*Math.PI),m=o.a.y+(d-o.a.y)*l+u;for(this.effects.add({x:c,y:m,z:h,size:o.weapon==="missile"?3:1.8,grow:0,life:.09,color:[1,.7,.36],alpha:1,shine:16,drag:0}),o.trail+=e*(o.weapon==="missile"?42:16);o.trail>1;)o.trail-=1,this.effects.add({x:c,y:m,z:h,size:1.1,grow:1.7,life:1.7,color:[.55,.47,.42],alpha:.34,drag:1})}this.flying=this.flying.filter(o=>this.time-o.t0<o.tof);for(const o of this.smokes)o.next-=s,o.next<=0&&(o.next=.24,this.effects.smoke(o.x,r.at(o.x,o.z)+3,o.z,.8));const a=this.rockets.userData.fill??[0,0];if([0,1].forEach(o=>{if(Math.random()<s*7*a[o]){const l=qt[o===0?0:qt.length-1],[c,h]=Or(l);this.effects.steam(l.x+c,r.at(l.x+c,l.z+h)+9+Math.random()*7,l.z+h,1.3)}}),this.launch){this.launch.t+=t;const o=qt[this.launch.side===0?0:qt.length-1],[l,c]=Or(o),h=r.at(o.x+l,o.z+c)+1.6*this.launch.t**2,d=new Ht().makeTranslation(o.x+l,h+.8,o.z+c);this.rockets.setMatrixAt(this.launch.side,d),this.rockets.instanceMatrix.needsUpdate=!0;for(let u=0;u<4;u++)this.effects.add({x:o.x+l,y:h-1,z:o.z+c,vx:(Math.random()-.5)*6,vy:-26,vz:(Math.random()-.5)*6,size:3.4,grow:5,life:.5,color:[.7,.8,1],alpha:1,shine:13,drag:0});if(this.launch.t<7)for(let u=0;u<3;u++){const m=Math.random()*6.28;this.effects.add({x:o.x+l,y:r.at(o.x+l,o.z+c)+2,z:o.z+c,vx:Math.cos(m)*30,vy:3,vz:Math.sin(m)*30,size:7,grow:9,life:4,color:[.55,.32,.18],alpha:.5,drag:1})}}this.effects.update(s,this.stage.camera),this.sheets.update((o,l)=>Math.abs(o)<800&&Math.abs(l)<800?r.at(o,l):0),this.ground.flushStamps(this.stage.renderer)}setRibbons(t){this.ribbons.geometry.dispose(),this.ribbons.geometry=this.ribbonGeometry(t),this.ribbons.visible=t.length>0}setRings(t){this.rings.geometry.dispose(),this.rings.geometry=this.ribbonGeometry(t.map(e=>({points:Array.from({length:49},(n,s)=>[e.x+Math.cos(s/48*6.2832)*e.r,e.z+Math.sin(s/48*6.2832)*e.r]),color:e.color,width:e.width??1.4,dash:e.dash??0,arrow:!1,alpha:e.alpha}))),this.rings.visible=t.length>0}ribbonGeometry(t){const e=[],n=[],s=[],r=[],a=this.ground.terrain,o=new Dt;for(const c of t){const h=[];for(let v=0;v<c.points.length;v++){const[p,f]=c.points[v];if(v){const[_,T]=c.points[v-1],w=Math.ceil(Math.hypot(p-_,f-T)/7);for(let A=1;A<w;A++)h.push([_+(p-_)*A/w,T+(f-T)*A/w])}h.push([p,f])}if(h.length<2)continue;o.set(c.color).multiplyScalar(1.5);let d=0;const u=e.length/3,m=c.arrow?16:0;let g=0;for(let v=1;v<h.length;v++)g+=Math.hypot(h[v][0]-h[v-1][0],h[v][1]-h[v-1][1]);for(let v=0;v<h.length;v++){const[p,f]=h[v],[_,T]=h[Math.max(0,v-1)],[w,A]=h[Math.min(h.length-1,v+1)];v&&(d+=Math.hypot(p-_,f-T));const b=Math.hypot(w-_,A-T)||1,x=-(A-T)/b,M=(w-_)/b,I=g-d,R=c.arrow&&I<m?Math.max(.1,I/m*c.width*3.2):c.width;for(const F of[1,-1]){const L=p+x*R*F,D=f+M*R*F;e.push(L,Math.max(a.at(L,D),a.at(p,f)-.5)+1.3,D),n.push(o.r,o.g,o.b,c.alpha),s.push(d,F,c.arrow&&I<m?0:c.dash)}if(v){const F=u+v*2;r.push(F-2,F-1,F,F-1,F+1,F)}}}const l=new Ae;return l.setAttribute("position",new Yt(e,3)),l.setAttribute("rgba",new Yt(n,4)),l.setAttribute("lane",new Yt(s,3)),l.setIndex(r),l}supplyRibbons(t){const e=[];for(const n of[0,1]){const s=Xs(t,n);for(const r of s)for(const a of Me(r).links){if(!s.has(a)||a<r)continue;const o=Me(r),l=Me(a);e.push({points:[[o.x,o.z],[l.x,l.z]],color:Cs[n],width:.9,dash:0,arrow:!1,alpha:.34})}}return e}}const _v=i=>i.kind==="hq"?[i.x+(i.x<0?12:-12),i.z+(i.x<0?-4:4)]:[i.x-15,i.z-15];function $c(i){return{id:i.id,side:i.side,design:i.design,fixed:i.fixed,maxHp:i.maxHp,x:i.x,z:i.z,heading:i.heading,speed:0,rpm:i.design.drive==="methane"?900:0,load:0,slip:0,tempK:i.tempK,hp:i.hp,turret:i.heading,gear:0,seen:!0,store:i.store,hot:!1}}class Mv{constructor(t,e,n){this.camera=t,this.el=e,this.ground=n,e.addEventListener("pointerdown",r=>{this.enabled&&(e.setPointerCapture(r.pointerId),this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.moved=0,this.pinch=0)}),e.addEventListener("pointermove",r=>{const a=this.pointers.get(r.pointerId);if(!a||!this.enabled)return;const o=r.clientX-a.x,l=r.clientY-a.y;if(a.x=r.clientX,a.y=r.clientY,this.moved+=Math.abs(o)+Math.abs(l),this.moved>4&&this.touch(),this.pointers.size===2){const[c,h]=[...this.pointers.values()],d=Math.hypot(c.x-h.x,c.y-h.y);this.pinch&&this.zoom(this.pinch/d),this.pinch=d,this.slide(o*.5,l*.5)}else r.buttons&6||r.shiftKey?this.slide(o,l):(this.want.yaw+=o*.005,this.want.pitch=Qt(this.want.pitch+l*.004,.06,1.45))});const s=r=>{this.pointers.delete(r.pointerId),this.pinch=0};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{r.preventDefault(),this.enabled&&(this.touch(),this.zoom(Math.exp(Qt(r.deltaY,-120,120)*.0016)))},{passive:!1}),window.addEventListener("keydown",r=>{r.target?.closest?.("input,select,textarea")||/^(Arrow|Key[WASDQE]$)/.test(r.code)&&this.keys.add(r.code)}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.keys.clear())}camera;el;ground;target=new k;yaw=0;pitch=.5;dist=400;want={x:0,z:0,yaw:0,pitch:.5,dist:400};now={x:0,z:0,y:0};keys=new Set;pointers=new Map;pinch=0;lastInput=0;moved=0;enabled=!0;ease=9;onUserMove=()=>{};touch(){this.lastInput=performance.now(),this.onUserMove()}zoom(t){this.want.dist=Qt(this.want.dist*t,26,3e3)}slide(t,e){const n=this.want.dist*.0011,s=Math.cos(this.want.yaw),r=Math.sin(this.want.yaw);this.want.x=Qt(this.want.x+(t*r-e*s)*n,-ee,ee),this.want.z=Qt(this.want.z+(-t*s-e*r)*n,-ee,ee)}go(t,e=!1){for(Object.assign(this.want,t);this.want.yaw-this.yaw>Math.PI;)this.yaw+=Math.PI*2;for(;this.want.yaw-this.yaw<-Math.PI;)this.yaw-=Math.PI*2;e&&(this.yaw=this.want.yaw,this.pitch=this.want.pitch,this.dist=this.want.dist,this.now.x=this.want.x,this.now.z=this.want.z,this.now.y=this.ground(this.now.x,this.now.z))}fit(t,e,n,s){const r=Math.tan(this.camera.fov*Math.PI/360),a=r*this.camera.aspect,o=Math.cos(n),l=Math.sin(n),c=Math.cos(e),h=Math.sin(e),d=t.map(T=>({r:T.x*h-T.z*c,f:-(T.x*c+T.z*h),y:this.ground(T.x,T.z)})),u=s.l*2-1,m=s.r*2-1,g=1-s.b*2,v=1-s.t*2;let p=0,f=0,_=1400;for(let T=0;T<60;T++){let w=9,A=-9,b=9,x=-9;const M=this.ground(this.groundX(p,f,c,h),this.groundZ(p,f,c,h))+4;for(const R of d){const F=R.y-M,L=R.f-f,D=_+L*o-F*l,C=(R.r-p)/(D*a),E=(L*l+F*o)/(D*r);w=Math.min(w,C),A=Math.max(A,C),b=Math.min(b,E),x=Math.max(x,E)}const I=Math.max((A-w)/(m-u),(x-b)/(v-g));p+=((w+A)/2-(u+m)/2)*_*a*.7,f+=((b+x)/2-(g+v)/2)*_*r*.7/Math.max(.3,l),_*=1+(I-1)*.6}return{x:this.groundX(p,f,c,h),z:this.groundZ(p,f,c,h),yaw:e,pitch:n,dist:Qt(_,300,3e3)}}groundX=(t,e,n,s)=>t*s-e*n;groundZ=(t,e,n,s)=>-t*n-e*s;get view(){return{...this.want}}update(t){if(this.enabled&&this.keys.size){const a=t*620,o=(...l)=>l.some(c=>this.keys.has(c));o("ArrowUp","KeyW")&&this.slide(0,a),o("ArrowDown","KeyS")&&this.slide(0,-a),o("ArrowLeft","KeyA")&&this.slide(a,0),o("ArrowRight","KeyD")&&this.slide(-a,0),o("KeyQ")&&(this.want.yaw+=t*1.3),o("KeyE")&&(this.want.yaw-=t*1.3),this.touch()}const e=1-Math.exp(-t*this.ease);this.yaw+=(this.want.yaw-this.yaw)*e,this.pitch+=(this.want.pitch-this.pitch)*e,this.dist+=(this.want.dist-this.dist)*e,this.now.x+=(this.want.x-this.now.x)*e,this.now.z+=(this.want.z-this.now.z)*e,this.now.y+=(this.ground(this.now.x,this.now.z)-this.now.y)*Math.min(1,e*.7),this.target.set(this.now.x,this.now.y+4,this.now.z);const n=Math.cos(this.pitch),s=this.camera.position;s.set(this.target.x+Math.cos(this.yaw)*n*this.dist,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+Math.sin(this.yaw)*n*this.dist);const r=this.ground(s.x,s.z)+5;s.y<r&&(s.y=r),this.camera.lookAt(this.target)}}const Sv={kill:10,capture:5,wreck:6,hit:3,fire:1.4,retreat:1.5,overheat:2,bogged:2};class yv{constructor(t,e){this.field=t,this.rig=e}field;rig;until=0;focus="";watching=null;reset(){this.until=0,this.focus=""}visible(t){const e=this.field.units.get(t);return e&&(e.side===0||this.field.isVisible(e))?e:null}update(t){if(!this.field.battle)return;const n=this.field.time;(n>=this.until||n<this.until-14)&&this.pick(n);const s=this.focus?this.field.units.get(this.focus):null;s&&this.rig.go({x:s.x+Math.cos(s.heading)*s.speed*1.2,z:s.z+Math.sin(s.heading)*s.speed*1.2,yaw:this.rig.view.yaw+t*.035})}pick(t){const e=this.field.battle;let n=null;for(const c of e.events){if(c.t<t||c.t>t+7)continue;const h=Sv[c.k];if(!h)continue;const d="from"in c?["to"in c?c.to:c.from,c.from]:"unit"in c?[c.unit]:[];if(c.k==="capture"||c.k==="wreck"){const v=[...this.field.units.values()].filter(p=>p.side===c.side&&p.hp>0&&this.visible(p.id)).sort((p,f)=>f.speed-p.speed)[0];v&&d.push(v.id)}const u=d.map(v=>this.visible(v)).filter(v=>!!v);if(!u.length)continue;const m=u.find(v=>v.side===0)??u[0],g=h-(c.t-t)*.35+(m.id===this.focus?.8:0);(!n||g>n.score)&&(n={id:m.id,other:d.find(v=>v!==m.id)??null,score:g,t:c.t})}if(!n){const c=[...this.field.units.values()].filter(h=>h.side===0&&!h.fixed&&h.hp>0).sort((h,d)=>d.speed-h.speed)[0];if(!c)return;n={id:c.id,other:null,score:0,t}}const s=this.field.units.get(n.id),r=n.other?this.field.units.get(n.other):null,a=this.focus!==n.id;if(this.focus=this.watching=n.id,this.until=t+(n.score>2?Math.max(4,n.t-t+2.5):4),!a)return;const o=r?Math.atan2(r.z-s.z,r.x-s.x):s.heading,l=Math.hypot(this.rig.view.x-s.x,this.rig.view.z-s.z)>260;this.rig.go({x:s.x,z:s.z,yaw:o+Math.PI+(s.side===0?.55:-.55),pitch:.24,dist:r?84:66},l)}}const bv=12,jn=45,Xc=["Drover","Drover","Jackal","Longshot"],mu=["M","K"],wv={...vl(xl[1]),name:"Base gun",armorFront:40,armorSide:40,radiator:8};function Ko(i,t,e,n){const s=xn(e),[r,a]=Ml(Me(Gn[t]),n,t);return{id:`${mu[t]}${i.sides[t].nextId++}`,side:t,design:vl(e),fixed:!1,hp:s.hp,maxHp:s.hp,x:r,z:a,heading:t===0?-.6:Math.PI-.6,store:s.store,ammo:oi[e.weapon].ammo,tempK:e.drive==="methane"?380:290,radiator:1,mobility:1,gun:1,supplied:!0,kills:0}}function Ev(i,t){const e=new ai(i+":dust"),n=Array.from({length:t+3},()=>e.range(0,.18)),s=e.chance(.55)?2:1;let r=3+e.int(3);for(let a=0;a<s;a++)[.45,e.range(.75,1),e.chance(.5)?.8:.4,.3].forEach((l,c)=>{r-1+c<n.length&&(n[r-1+c]=Math.max(n[r-1+c],l))}),r+=5+e.int(2);return n}function qc(i){const t=i.maxTurns??bv,e={};for(const r of qt)e[r.id]={owner:null,wrecked:0};e.Halcyon.owner=e.Coldwell.owner=0,e.Obsidian.owner=e.Frostgate.owner=1;const n=r=>({ice:120,ch4:70,o2:280,parts:60,bank:160,ascent:0,claim:0,panels:0,blueprints:(i.blueprints?.[r]??xl).map(vl),nextId:1,intel:{},handicap:i.handicap?.[r]??1}),s={seed:i.seed,turn:1,maxTurns:t,sites:e,sides:[n(0),n(1)],units:[],dust:Ev(i.seed,t),winner:null,reason:""};for(const r of[0,1]){const a=s.sides[r].blueprints;(i.fleets?.[r]??Xc).forEach((l,c)=>{s.units.push(Ko(s,r,a.find(h=>h.name===l)??a[c%a.length],c))});const o=Me(Gn[r]);s.units.push({...Ko(s,r,wv,0),id:`${mu[r]}-gun`,fixed:!0,hp:240,maxHp:240,x:o.x,z:o.z+(r===0?-20:20)}),s.sides[r].nextId=(i.fleets?.[r]??Xc).length+1}return s}const Ye=(i,t)=>i.units.filter(e=>e.side===t&&!e.fixed&&e.hp>0);function gu(i,t){const e=i.sides[mn(t)],n=i.turn-1,s=new ai(`${i.seed}:sky:${i.turn}`).range(-.25,.25);return{seed:i.seed,side:t,turn:i.turn,maxTurns:i.maxTurns,own:i.units.filter(r=>r.side===t&&r.hp>0).map(r=>({...r})),enemies:Object.values(i.sides[t].intel).map(r=>({...r})),sites:Object.fromEntries(Object.entries(i.sites).map(([r,a])=>[r,{...a}])),me:{...i.sides[t]},enemyClaim:e.claim,enemyAscent:e.ascent,dust:[i.dust[n]??0,i.dust[n+1]??0,Math.min(1,Math.max(0,(i.dust[n+2]??0)+s))],chain:[...Xs(i,t)]}}const Tv={fuel:45,build:40,charge:15},za=()=>({units:{},power:{...Tv},build:null,ascent:0,read:null});function Av(i,t){const e={units:{}},n=[];let s=0;const r=(h,d)=>n.push({path:h,message:d}),a=t&&typeof t=="object"?t:{},o=new Map(i.own.filter(h=>!h.fixed).map(h=>[h.id,h])),l=qt.map(h=>h.id).join(", "),c=a.units&&typeof a.units=="object"?a.units:{};for(const[h,d]of Object.entries(c)){s++;const u=d&&typeof d=="object"?d:{};if(!o.has(h)){r(h,`You have no rover called ${h}. Yours are ${[...o.keys()].join(", ")}.`);continue}if(!yi.includes(u.do)){r(h,`"${String(u.do)}" is not an order. Use ${yi.join(", ")}.`);continue}const m=u.do;if(m==="hold"){e.units[h]={do:"hold",to:null};continue}if(!Bo(u.to)){r(h,`"${String(u.to)}" is not a site. Sites: ${l}.`);continue}if(m==="raid"&&(i.sites[u.to].owner===i.side||i.sites[u.to].owner===null)){r(h,`Raid only works on a site the enemy holds, and ${u.to} is not one.`);continue}if(m==="raid"&&u.to===Gn[mn(i.side)]){r(h,"You cannot raid the enemy base. Assault it instead.");continue}e.units[h]={do:m,to:u.to}}if(a.power!==void 0&&a.power!==null){s++;const h=a.power,d=["fuel","build","charge"].map(m=>Number(h?.[m]??0)),u=d.reduce((m,g)=>m+g,0);if(d.some(m=>!Number.isFinite(m)||m<0)||u<=0)r("power","Power needs fuel, build and charge as numbers from 0 to 100.");else{const m=Math.round(d[0]/u*100),g=Math.round(d[1]/u*100);e.power={fuel:m,build:Math.min(g,100-m),charge:Math.max(0,100-m-g)}}}if(a.build!==void 0)if(a.build===null||a.build==="none"||a.build==="")e.build=null;else{s++;const h=i.me.blueprints.find(d=>d.name.toLowerCase()===String(a.build).toLowerCase());String(a.build).toLowerCase()==="solar"?e.build="solar":h?o.size>=os?r("build",`You already have ${os} rovers, which is the most allowed.`):e.build=h.name:r("build",`"${String(a.build)}" cannot be built. Choose ${i.me.blueprints.map(d=>d.name).join(", ")}, solar or none.`)}if(a.ascent!==void 0&&a.ascent!==null){s++;const h=Number(a.ascent);!Number.isFinite(h)||h<0||h>100?r("ascent","Ascent must be a number from 0 to 100."):e.ascent=Math.round(h)}return a.read!==void 0&&(a.read===null||a.read===""?e.read=null:(s++,Bo(a.read)?e.read=a.read:r("read",`"${String(a.read)}" is not a site. Sites: ${l}.`))),{good:e,problems:n,checked:s}}function Rv(i,t){return{units:{...t.units,...i.units},power:i.power??t.power,build:i.build!==void 0?i.build:t.build,ascent:i.ascent??t.ascent,read:i.read!==void 0?i.read:t.read}}function Yc(i,t){const e=Object.values(t.units).filter(n=>n.do!=="hold"&&n.to).map(n=>n.to);return!i||!e.length?null:e.includes(i)}function Cv(i,t,e=!0){const n=i.turn,s=i.dust[n-1]??0,r=new Set(i.units.filter(v=>v.hp>0).map(v=>v.id)),{battle:a,fallen:o}=Wx(i,t,e),l=[[],[]];for(const v of i.units)v.hp<=0&&r.has(v.id)&&l[v.side].push(v.id);i.units=i.units.filter(v=>v.hp>0);const c=[],h=[];for(const v of a.events)v.k==="capture"&&c.push({site:v.site,side:v.side,was:v.was}),v.k==="wreck"&&h.push({site:v.site,side:v.side});const d=(v,p)=>{const f=Ye(i,v),_=i.sides[v].blueprints.find(w=>w.name===p);if(!_||f.length>=os)return null;const T=Ko(i,v,_,i.sides[v].nextId);return i.units.push(T),T.id},u=[0,1].map(v=>Ux(i,v,t[v],s,d)),m=[0,0];for(const v of qt){const p=i.sites[v.id];p.owner!==null&&p.wrecked===0&&(m[p.owner]+=v.claim),p.wrecked>0&&p.wrecked--}i.sides[0].claim+=m[0],i.sides[1].claim+=m[1];for(const v of[0,1])if(i.sites.Relay.owner===v)for(const p of Ye(i,mn(v)))i.sides[v].intel[p.id]=uu(p,n);for(const v of[0,1])for(const p of Object.values(i.sides[v].intel))p.turn<n-2&&delete i.sides[v].intel[p.id];Pv(i,o);const g={turn:n,dust:s,orders:t,battle:a,econ:u,claimGain:m,lost:l,captured:c,wrecked:h,readHit:[Yc(t[0].read,t[1]),Yc(t[1].read,t[0])]};return i.turn++,lu(i),g}function Pv(i,t){const[e,n]=i.sides,s=(l,c)=>{i.winner=l,i.reason=c};if(t!==null)return s(mn(t),"base");const r=[e.ascent>=Ne-.01,n.ascent>=Ne-.01];if(r[0]!==r[1])return s(r[0]?0:1,"ascent");const a=[Ye(i,0).length,Ye(i,1).length];if(!a[0]!=!a[1])return s(a[0]?0:1,"rout");const o=e.claim-n.claim;if(Math.abs(o)>=jn)return s(o>0?0:1,"claim");if(i.turn>=i.maxTurns||r[0]&&r[1]){if(o!==0)return s(o>0?0:1,"time");const l=Ye(i,0).reduce((c,h)=>c+h.hp,0)-Ye(i,1).reduce((c,h)=>c+h.hp,0);s(Math.abs(l)<1?"draw":l>0?0:1,"tiebreak")}}let Er=null,Lv=1;const Ha=new Map;function Dv(i,t){Er||(Er=new Worker(new URL(""+new URL("ai.worker-BYGZ9LCv.js",import.meta.url).href,import.meta.url),{type:"module"}),Er.onmessage=n=>{const{plan:s,reach:r}=n.data;Ha.get(n.data.id)?.({best:s.orders,options:s.second?[s.orders,s.second]:[s.orders],reach:r}),Ha.delete(n.data.id)});const e=Lv++;return new Promise(n=>{Ha.set(e,n),Er.postMessage({id:e,view:i,level:t})})}const Iv={easy:.8,normal:1,hard:1.15},xu="redline.settings",Kc={quality:"shared",difficulty:"normal",showStats:!1,commander:null,advice:!0,think:!1,patience:3};function Nv(){try{return{...Kc,...JSON.parse(localStorage.getItem(xu)??"{}")}}catch{return{...Kc}}}const oe=Nv();function Ni(i){Object.assign(oe,i),vu(xu,oe)}function vu(i,t){try{t===null?localStorage.removeItem(i):localStorage.setItem(i,JSON.stringify(t))}catch{}}function Zc(i){try{return JSON.parse(localStorage.getItem(i)??"null")}catch{return null}}function N(i,t,...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t??{}))r==null||r===!1||(s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2).toLowerCase(),r):s==="tip"?n.dataset.tip=String(r):s==="value"?n.value=String(r):n.setAttribute(s,r===!0?"":String(r)));return n.append(...e.flat().filter(s=>s!=null&&s!==!1).map(s=>s instanceof Node?s:String(s))),n}const Gs=(i,t="")=>{const e=document.createElement("span");return e.className="ico "+t,e.innerHTML=i,e},ze=(i,...t)=>i.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1).map(e=>e instanceof Node?e:String(e))),ne=i=>Math.round(i).toLocaleString("en-US"),Rn=i=>Math.round(i*100)+"%";function Uv(){const i=document.getElementById("tip");let t=null;const e=()=>{t=null,i.classList.remove("on")},n=r=>{t=r,i.innerHTML=r.dataset.tip,i.classList.add("on");const a=r.getBoundingClientRect(),o=i.getBoundingClientRect();let l=a.left+a.width/2-o.width/2,c=a.top-o.height-10;c<8&&(c=a.bottom+10),c+o.height>innerHeight-8&&(c=Math.max(8,innerHeight-o.height-8)),l=Math.max(8,Math.min(innerWidth-o.width-8,l)),i.style.transform=`translate(${Math.round(l)}px, ${Math.round(c)}px)`},s=r=>r.target?.closest?.("[data-tip]")??null;document.addEventListener("pointerover",r=>{const a=s(r);a&&a!==t?n(a):a||e()}),document.addEventListener("focusin",r=>{const a=s(r);a&&a.matches(":focus-visible")&&n(a)}),document.addEventListener("focusout",e),document.addEventListener("pointerdown",r=>{r.pointerType!=="touch"&&e()}),setInterval(()=>{t&&!t.isConnected&&e()},300)}const Ve=i=>`<svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,Di={move:Ve('<path d="M3 10h13M11 5l5 5-5 5"/>'),assault:Ve('<path d="M2 5l5 5-5 5M8 5l5 5-5 5M14 5l4 5-4 5"/>'),sneak:Ve('<path d="M2 13c3-6 5 4 8-1s4 3 8-3"/><path d="M2 17h16" stroke-dasharray="1.5 3"/>'),raid:Ve('<path d="M11 2 5 11h5l-1 7 6-9h-5z"/>'),hold:Ve('<path d="M10 2l7 3v5c0 4-3 6.500-7 8-4-1.500-7-4-7-8V5z"/>'),ice:Ve('<path d="M10 2v16M3 6l14 8M17 6 3 14M10 5 8 3.500M10 5l2-1.500"/>'),solar:Ve('<path d="M3 5h14l1 9H2zM10 5v9M2.500 9.500h15M10 14v4M7 18h6"/>'),ridge:Ve('<path d="M1 16 7 6l3 5 3-4 6 9zM13 3v4"/>'),relay:Ve('<path d="M4 4a9 9 0 0 0 12 12M4 4l12 12M10 10l5-5M8 17l-2 2"/>'),hq:Ve('<path d="M2 16a8 8 0 0 1 16 0zM10 8V3l4 1.500L10 6"/>'),play:Ve('<path d="M6 4l10 6-10 6z" fill="currentColor"/>'),pause:Ve('<path d="M7 4v12M13 4v12" stroke-width="2.600"/>'),again:Ve('<path d="M4 10a6 6 0 1 0 2-4.500M6 2v4h4"/>'),menu:Ve('<path d="M3 6h14M3 10h14M3 14h14"/>'),eye:Ve('<path d="M1.500 10S4.500 4.500 10 4.500 18.500 10 18.500 10 15.500 15.500 10 15.500 1.500 10 1.500 10z"/><circle cx="10" cy="10" r="2.500"/>')},si=["Meridian","Karst"],Fv={hq:"Base",ice:"Ice well",solar:"Solar field",ridge:"Ridge lookout",relay:"Relay mast"},Ov={move:"<b>Move</b><p>Drive at a steady pace. Stops to shoot if it meets the enemy, then carries on.</p>",assault:"<b>Assault</b><p>Flat out, guns first. Gets there soonest, but burns fuel, builds heat and throws a dust plume the enemy can see.</p>",sneak:"<b>Sneak</b><p>Slow, using low ground. Spotted from about 40% closer. Holds fire until found or in place.</p>",raid:"<b>Raid</b><p>Dash to an enemy site, wreck its machinery for two sols, then run home. Does not capture it.</p>",hold:"<b>Hold</b><p>Dig in here. Steadier aim, harder to hit, and the engine cools.</p>"},_u={move:"Move",assault:"Assault",sneak:"Sneak",raid:"Raid",hold:"Hold"},Mu=i=>!i||i.do==="hold"?"Holding":`${_u[i.do]} to ${i.to}`,Jc=i=>[i.ice?`${i.ice} kg ice`:"",i.solar?`${i.solar} kWh`:"",i.claim?`+${i.claim} claim`:""].filter(Boolean).join(", "),kv={easy:"The enemy plans one move at a time and has 20% less power.",normal:"Equal footing. The enemy compares several plans before it commits.",hard:"The enemy weighs dozens of plans against your likely replies, and has 15% more power."};function Bv(i,t){const e=t===0;switch(i){case"base":return e?"Your rovers took Obsidian. Karst has nowhere left to go.":"Karst rovers took Halcyon.";case"ascent":return e?"Your rocket is fuelled and away. The survey data, and the claim, go home with it.":"The Karst rocket launched first. Their claim is filed.";case"rout":return e?"Karst has no rovers left to fight with.":"Your last rover is gone.";case"claim":return e?"Your claim lead is beyond their reach.":"Karst pulled too far ahead on claim.";case"time":return e?"The window closes with your claim ahead.":"The window closes with Karst ahead on claim.";default:return t==="draw"?"Level on claim and level on strength.":e?"Level on claim, but your rovers are in better shape.":"Level on claim, but theirs are in better shape."}}const Su={cannon:"autocannon",rail:"railgun",missile:"missile",mortar:"mortar"};function zv(i,t){const e=n=>n.startsWith("M")?0:1;switch(i.k){case"kill":return{text:`${t(i.to)} destroyed by ${t(i.from)}`,side:e(i.from)};case"hit":return i.broke?{text:`${t(i.to)}: ${i.broke==="gun"?"gun damaged":i.broke==="wheels"?"wheels damaged":"radiator holed"}`,side:e(i.from)}:i.weapon==="rail"||i.weapon==="missile"?{text:`${Su[i.weapon]} hits ${t(i.to)}, ${i.face} armor${i.pierced?"":" holds"}, ${Math.round(i.damage)} damage`,side:e(i.from)}:null;case"capture":return{text:`${i.site} taken by ${si[i.side]}`,side:i.side};case"wreck":return{text:`${i.site} sabotaged by ${si[i.side]}`,side:i.side};case"spotted":return i.side===0?{text:`${t(i.unit)} spotted`,side:0}:{text:`${t(i.unit)} has been seen`,side:1};case"overheat":return e(i.unit)===0?{text:`${t(i.unit)} overheating, power cut`,side:1}:null;case"dry":return e(i.unit)===0?{text:`${t(i.unit)} is out of fuel`,side:1}:{text:`${t(i.unit)} is out of fuel`,side:0};case"retreat":return{text:`${t(i.unit)} pulls back`,side:e(i.unit)===0?1:0};case"bogged":return e(i.unit)===0?{text:`${t(i.unit)} bogged, ${Math.round(i.slip*100)}% wheel slip`,side:1}:null;case"hqfall":return{text:`${si[i.side]} base has fallen`,side:i.side===0?1:0};default:return null}}class Qc{constructor(t){this.host=t}host;top=N("header",{class:"top"});fleet=N("section",{class:"fleet","aria-label":"Your rovers"});strip=N("section",{class:"strip","aria-label":"Orders"});base=N("section",{class:"panel base","aria-label":"Base"});commit=N("section",{class:"commit"});radio=N("p",{class:"radio",role:"status"});flow=N("div");outs={};sliders={};builds=N("div",{class:"builds"});stock=N("div",{class:"dim num"});rocketOut=N("output");mount(t){this.buildBase(),t.append(this.top,this.radio,this.fleet,this.base,this.strip,this.commit),this.refresh()}refresh(){Zo(this.top,this.host.match,()=>this.host.menu()),this.renderFleet(),this.renderStrip(),this.refreshBase(),this.refreshCommit(),this.refreshTags()}renderFleet(){const{match:t,orders:e,selected:n}=this.host;ze(this.fleet,Ye(t,0).map(s=>{const r=xn(s.design),a=e.units[s.id],o=this.host.eta(s.id),l=o!==null&&o>43;return N("button",{class:"card","aria-pressed":String(n===s.id),onclick:()=>this.host.select(s.id),ondblclick:()=>this.host.select(s.id,!0),tip:Hv(s)},N("div",{class:"row"},N("span",{class:"name"},`${s.id} ${s.design.name}`),s.supplied?null:N("span",{class:"warn cap"},"cut off")),N("div",{class:`order${a&&a.do!=="hold"?"":" none"}`},Mu(a),o!==null?N("span",{class:l?"warn":"dim"},l?" (two sols)":` ${Math.round(o)} s`):null),N("div",{class:"bars"},N("div",null,"Hull",jc(s.hp/s.maxHp)),N("div",null,s.design.drive==="methane"?"Fuel":"Charge",jc(s.store/r.store))))}))}renderStrip(){const{selected:t,verb:e,readMode:n,match:s}=this.host,r=s.units.find(o=>o.id===t),a=n?"Click the site where you expect Karst to strike.":r?e==="hold"?`${r.id} will dig in where it stands.`:e==="raid"?`Click a Karst site for ${r.id} to sabotage.`:`Click a site to send ${r.id} there.`:"Pick a rover, then click a site.";ze(this.strip,N("div",{class:"hint"},a),r?N("div",{class:"verbs",role:"group","aria-label":"Order type"},yi.map((o,l)=>N("button",{"aria-pressed":String(!n&&e===o),onclick:()=>this.host.setVerb(o),tip:Ov[o]+`<p class="dim">Key ${l+1}</p>`},Gs(Di[o]),_u[o]))):null)}renderCommit(){const{orders:t,readMode:e}=this.host;ze(this.commit,N("button",{class:"panel read","aria-pressed":String(e),onclick:()=>this.host.toggleRead(),tip:"<b>The Read</b><p>Name the site where you expect the enemy to go. If any Karst rover was ordered there, your rovers within 210 m of it shoot 30% more accurately. Karst is making the same guess about you.</p>"},N("span",null,t.read?"You expect them at":"Where will Karst strike?",N("small",null,"Guess right: 30% better aim there")),N("b",{class:t.read?"them":"warn"},t.read??(e?"click a site":"Guess"))),N("button",{class:"btn go",onclick:()=>this.host.execute()},`Play sol ${this.host.match.turn}`,N("small",null,this.host.enemyLine())))}refreshCommit(){this.renderCommit();const t=this.host.radio();this.radio.dataset.said!==t&&(this.radio.dataset.said=t,ze(this.radio,t?[N("b",{class:"them"},"Karst "),`“${t}”`]:[]))}buildBase(){const t=(n,s,r)=>{const a=N("input",{type:"range",min:0,max:100,step:5,"aria-label":s});return a.addEventListener("input",()=>{this.rebalance(n,+a.value),this.host.changed()}),this.sliders[n]=a,this.outs[n]=N("output"),N("label",{tip:r},s,a,this.outs[n])},e=N("input",{type:"range",min:0,max:100,step:5,"aria-label":"Methane sent to the rocket"});e.addEventListener("input",()=>{this.host.orders.ascent=+e.value,this.host.changed()}),this.sliders.ascent=e,ze(this.base,N("h2",null,"Halcyon Base",this.stock),this.flow,N("div",{class:"split"},t("fuel","Fuel",`<b>Power to fuel</b><p>Runs the electrolysis cell and the ice drills. <code>2 H₂O → 2 H₂ + O₂</code>, then <code>CO₂ + 4 H₂ → CH₄ + 2 H₂O</code>. One kg of methane costs 29.5 kWh and ${_l} kg of new ice.</p>`),t("build","Shop","<b>Power to the workshop</b><p>Makes parts for repairs, new rovers and solar panels, at 9 kWh each.</p>"),t("charge","Bank","<b>Power to the battery bank</b><p>Recharges your electric rovers after each battle. Holds 420 kWh. Fuel power that has no ice to work on ends up here too, at a loss.</p>")),N("div",{class:"sect"},N("div",{class:"cap",tip:`<b>Workshop</b><p>One job a sol, paid in parts when the sol ends. A solar array adds ${Vo} kWh every clear sol. You can have ${os} rovers at most.</p>`},"Build this sol"),this.builds),N("div",{class:"sect split"},N("label",{tip:`<b>Ascent rocket</b><p>Fill it with ${Ne} kg of methane and it launches: you win at once. Its plumbing takes ${Go} kg a sol at most, and every kilogram is one your rovers cannot burn. Both sides can see both rockets.</p>`},"Rocket",e,this.rocketOut)))}rebalance(t,e){const n=this.host.orders.power,s=["fuel","build","charge"].filter(l=>l!==t),r=100-e,a=n[s[0]]+n[s[1]],o=a>0?Math.round(r*n[s[0]]/a/5)*5:Math.round(r/10)*5;n[t]=e,n[s[0]]=o,n[s[1]]=r-o}refreshBase(){const{match:t,orders:e}=this.host,n=t.sides[0],s=t.dust[t.turn-1]??0,r=au(t,0,s),a=ou(n.ice+r.ice,r,e.power);this.stock.textContent=`${ne(n.parts)} parts`,this.stock.title="";const o=(u,m,g)=>{const v=this.sliders[u];(document.activeElement!==v||+v.value!==m)&&(v.value=String(m)),v.style.setProperty("--p",m+"%"),this.outs[u]&&(this.outs[u].textContent=g)};o("fuel",e.power.fuel,`+${ne(a.methane)} kg CH₄`),o("build",e.power.build,`+${ne(a.parts)} parts`),o("charge",e.power.charge,`+${ne(a.bank)} kWh`),o("ascent",e.ascent,"");const l=Math.min(Go,(n.ch4+a.methane)*e.ascent/100,Ne-n.ascent);this.rocketOut.textContent=`+${ne(l)} kg`,this.flow.innerHTML=Vv({power:r.gross,heat:r.heat-a.heatFree,iceIn:r.ice,ice:n.ice,made:a.methane,tank:n.ch4,bank:n.bank,limit:a.limit}),this.flow.dataset.tip=`<b>This sol at Halcyon</b><p>${ne(r.gross)} kWh comes in: a 1,150 kWh reactor plus sunlight, at ${Rn(ru(s))} strength through today's dust.</p><p>Heating the habitat takes ${ne(r.heat)} kWh. The Sabatier reaction gives off heat, which covers ${ne(a.heatFree)} of it for free.</p><p>${a.limit==="ice"?'<span class="warn">Ice is the bottleneck.</span> Take another ice well, or move power elsewhere.':a.limit==="power"?"Power is the bottleneck, not ice.":"The fuel plant is idle."}</p>`;const c=Ye(t,0).length>=os,h=n.parts+a.parts,d=(u,m,g,v)=>{const p=g>h;return N("button",{class:p?"short":"","aria-pressed":String(e.build===u),tip:v,disabled:u!==null&&u!=="solar"&&c,onclick:()=>{e.build=u,this.host.changed()}},m,N("small",null,g?p?`${g}, ${Math.ceil(g-h)} short`:`${g} parts`:"save up"))};ze(this.builds,n.blueprints.map(u=>{const m=xn(u),g=oi[u.weapon];return d(u.name,u.name,Hs(u),`<b>${u.name}</b><p>${u.drive==="methane"?"Methane engine":"Battery-electric"}, ${ne(m.peakKw)} kW, ${(m.mass/1e3).toFixed(1)} t. ${g.name}: ${g.damage} damage out to ${g.range} m, beats ${g.pen} mm of armor. Front armor ${u.armorFront} mm.</p>`)}),d("solar","Solar array",Kr,`<b>Solar array</b><p>Adds ${Vo} kWh to every clear sol. Dust storms cut it like any other panel.</p>`),d(null,"Nothing",0,"<b>Save up</b><p>Keep the parts for repairs or something bigger next sol.</p>"))}refreshTags(){}}const jc=i=>{const t=N("i");return t.style.width=`${Math.max(0,Math.min(1,i))*100}%`,i<.3&&(t.style.background="var(--them)"),N("div",{class:"bar"},t)};function Hv(i){const t=xn(i.design),e=oi[i.design.weapon],n=[i.radiator<.99?`radiator ${Rn(i.radiator)}`:"",i.mobility<.99?`wheels ${Rn(i.mobility)}`:"",i.gun<.99?`gun ${Rn(i.gun)}`:""].filter(Boolean);return`<b>${i.id} ${i.design.name}</b><p>${e.name}, ${i.ammo} rounds, reaches ${e.range} m and beats ${e.pen} mm of armor.</p><p>${ne(t.peakKw)} kW ${i.design.drive==="methane"?"methane engine":"electric"}, ${(t.mass/1e3).toFixed(1)} t. Armor ${i.design.armorFront} mm front, ${i.design.armorSide} mm sides.</p>${n.length?`<p class="warn">Damaged: ${n.join(", ")}. Repairs fastest at base.</p>`:""}${i.supplied?"":'<p class="warn">Not next to a site joined to base, so it gets no fuel, ammo or repairs.</p>'}<p class="dim">Double-click to look closer. Tab picks the next one.</p>`}function Gv(i,t){const e=qt.find(a=>a.id===t),n=i.sites[t],s=Xs(i,0).has(t),r=e.kind==="ridge"?`High ground. Sees ${e.sight} m, and rovers firing from it hit more often.`:e.kind==="relay"?"The most valuable claim, and it overhears where every enemy rover ends its sol.":e.kind==="hq"?"Lose this and lose the match.":"";return`<b>${e.id}</b><p>${Fv[e.kind]}${Jc(e)?`: ${Jc(e)} a sol`:""}. ${r}</p><p>${n.owner===null?"Unclaimed.":`Held by <span class="${n.owner===0?"us":"them"}">${si[n.owner]}</span>.`} ${n.wrecked>0?`<span class="warn">Sabotaged, back in ${n.wrecked} sol${n.wrecked>1?"s":""}.</span>`:""} ${n.owner===0&&!s?'<span class="warn">Cut off from base, so it sends nothing home.</span>':""}</p><p class="dim">Roads to ${e.links.join(", ")}</p>`}function Zo(i,t,e,n=gu(t,0)){const[s,r]=[t.sides[0],t.sides[1]],a=s.claim-r.claim,o=Math.max(-1,Math.min(1,a/jn))*50,l=N("i");l.style.left=`${o<0?50+o:50}%`,l.style.width=`${Math.abs(o)}%`,l.style.background=a>=0?"var(--us)":"var(--them)";const c=Math.min(t.turn,t.maxTurns),h=Math.abs(a),d=h?Math.max(1,jn-h):0,u=h?`${a>0?"You lead":"Karst leads"} by ${h}, ${t.winner===null?`wins in ${d} more`:"match over"}`:`level, ${jn} ahead wins`;ze(i,N("div",{class:"left"},N("span",{class:"sol"},`Sol ${c} `,N("small",null,`of ${t.maxTurns}`)),N("span",{class:"dust",tip:`<b>Dust: today, tomorrow, the day after</b><p>Dust starves solar panels and shortens sight. Rovers can see ${ne(Jr(n.dust[0]))} m today, against ${ne(Jr(0))} m in clear air. Tomorrow's forecast is firm. The third is a guess.</p>`},["Now","+1","+2"].map((m,g)=>{const v=N("i");return v.style.height=`${n.dust[g]*100}%`,N("span",null,N("b",null,v),m)}))),N("div",{class:"tally",tip:`<b>Claim</b><p>Every working site you hold earns 1 claim a sol, and the Relay earns 3. Lead by ${jn} and you win at once. Otherwise the higher claim after sol ${t.maxTurns} wins.</p><p>You also win by taking Obsidian, by destroying every rover, or by fuelling your rocket with ${Ne} kg of methane.</p>`},N("span",{class:"v us num"},String(s.claim)),N("div",{class:"rail"},l,N("i",{class:"mid"})),N("span",{class:"v them num"},String(r.claim)),N("div",{class:"rockets"},N("span",null,`Meridian, rocket ${Rn(s.ascent/Ne)}`),N("span",{class:h>=jn*.5?a>0?"us":"warn":""},u),N("span",null,`Karst, rocket ${Rn(r.ascent/Ne)}`))),N("div",{class:"right"},N("button",{class:"iconbtn","aria-label":"Menu",onclick:e},Gs(Di.menu))))}function Vv(i){const t=i.made*.503,e=i.made*4.5,n=i.made*2.25,s=(o,l,c,h,d=!1)=>`<rect x="${o}" y="${l}" width="${c}" height="30" rx="2" fill="rgba(0,0,0,.3)" stroke="${d?"#eebb5c":"rgba(242,234,223,.35)"}"/><text x="${o+c/2}" y="${l+19}" text-anchor="middle">${h}</text>`,r=(o,l="rgba(242,234,223,.55)")=>`<path d="${o}" fill="none" stroke="${l}" stroke-width="1.4" marker-end="url(#ar)"/>`,a=(o,l,c,h="middle",d="lab")=>`<text x="${o}" y="${l}" text-anchor="${h}" class="${d}">${c}</text>`;return`<svg class="flow" viewBox="0 0 280 150" role="img" aria-label="Ice to methane">
  <defs><marker id="ar" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 6 3 0 6z" fill="rgba(242,234,223,.7)"/></marker></defs>
  ${a(0,12,"Power","start")}<text x="0" y="28">${ne(i.power)} kWh</text>
  ${a(140,12,"Heating")}<text x="140" y="28" text-anchor="middle">−${ne(i.heat)}</text>
  ${a(280,12,"Bank","end")}<text x="280" y="28" text-anchor="end">${ne(i.bank)} kWh</text>
  ${s(0,58,58,"Ice",i.limit==="ice")}${s(92,58,82,"Electrolysis",i.limit==="power")}${s(208,58,72,"Sabatier")}
  ${r("M58 73H90")}${r("M174 73H206")}
  ${r("M244 88V101H133V90","#a9cfe2")}
  ${r("M222 40V56")}
  ${a(74,67,ne(e/2))}${a(190,67,`H₂ ${t.toFixed(0)}`)}
  ${a(218,50,"CO₂","end")}
  ${a(188,113,`water back ${ne(n)} kg`)}
  ${a(0,104,`${ne(i.ice)} kg, +${ne(i.iceIn)}`,"start")}
  <path d="M0 124H280" stroke="rgba(242,234,223,.15)"/>
  ${a(0,143,"Methane tank","start")}<text x="280" y="143" text-anchor="end">${ne(i.tank)} kg <tspan fill="#b9cf9a">+${ne(i.made)}</tspan></text></svg>`}const Wv=Array.from({length:156},(i,t)=>[(t%13-6)*14,(Math.floor(t/13)-2)*11]).sort((i,t)=>Math.hypot(i[0],i[1]<0?i[1]*2:i[1])-Math.hypot(t[0],t[1]<0?t[1]*2:t[1]));class $v{constructor(t){this.field=t;for(const e of qt){const n=N("small"),s=N("div",{class:"tag site nn",onclick:()=>this.onSite(e.id),onpointerenter:()=>this.onHover(e.id),onpointerleave:()=>this.onHover(null)},N("div",{class:"in"},N("span",{class:"nm"},Gs(Di[e.kind]),e.id),n));this.root.append(s),this.sites.set(e.id,{el:s,note:n})}}field;root=document.getElementById("tags");sites=new Map;units=new Map;onSite=()=>{};onUnit=()=>{};onHover=()=>{};v=new k;hidden=!1;setNote(t,e){const n=this.sites.get(t).note;n.textContent!==e&&(n.textContent=e)}setTip(t,e){const n=this.sites.get(t).el;n.dataset.tip!==e&&(n.dataset.tip=e)}update(t,e,n,s){if(this.root.style.display=this.hidden?"none":"",this.hidden)return;const r=this.field.ground.terrain,a=innerWidth,o=innerHeight,l=[];let c=!1;const h=(u,m,g,v,p,f,_,T)=>{this.v.set(m,g,v);const w=t.position.distanceTo(this.v);this.v.project(t);const A=(-this.v.y*.5+.5)*o,b=this.v.z<1&&Math.abs(this.v.x)<1.05&&A>84&&A<o+30&&w<p;if(u.style.display=b?"":"none",b){const x={x:(this.v.x*.5+.5)*a,y:A,w:f,h:_},M=I=>l.some(R=>Math.abs(R.x-I.x)<(R.w+I.w)/2+2&&R.y>I.y-I.h-1&&R.y-R.h<I.y+1);if(T&&M(x)){const I=x.x,R=x.y;for(const[F,L]of Wv)if(x.x=I+F,x.y=R+L,!M(x))break}l.push(x),u.style.transform=`translate(${x.x.toFixed(1)}px, ${x.y.toFixed(1)}px)`,u.style.zIndex=String(Math.max(1,3e3-Math.round(w)))}};for(const u of qt){const m=this.sites.get(u.id),g=this.field.owners[u.id],v=`tag site ${g===0?"n0":g===1?"n1":"nn"}${n===u.id?" hover":""}`;m.el.className!==v&&(m.el.className=v),h(m.el,u.x,r.at(u.x,u.z)+(u.kind==="relay"?40:28),u.z,4200,34+u.id.length*8,42,!1)}const d=new Set;c=t.position.y-r.at(0,0)>480;for(const u of this.field.units.values()){if(!this.field.isVisible(u))continue;d.add(u.id);let m=this.units.get(u.id);if(!m){const p=N("i"),f=N("span"),_=N("div",{class:"tag unit",onclick:()=>this.onUnit(u.id)},N("div",{class:"in"},f,N("div",{class:"hp"},p)));this.root.append(_),m={el:_,hp:p,name:f},this.units.set(u.id,m)}const g=c&&u.id!==e?u.fixed?"Gun":u.id:this.label(u);m.name.textContent!==g&&(m.name.textContent=g),m.hp.style.width=`${Math.round(u.hp/u.maxHp*100)}%`;const v=`tag unit n${u.side}${e===u.id?" sel":""}${s.has(u.id)?" ghost":""}`;m.el.className!==v&&(m.el.className=v),h(m.el,u.x,r.at(u.x,u.z)+3.3*kn,u.z,4200,16+g.length*7,27,!0)}for(const[u,m]of this.units)d.has(u)||(m.el.remove(),this.units.delete(u))}label(t){return t.fixed?"Base gun":`${t.id} ${t.design.name}`}}class Xv{constructor(t){this.host=t}host;reel=N("section",{class:"panel reel","aria-label":"Battle playback"});feed=N("div",{class:"feed","aria-live":"polite"});gaugeBox=N("div",{class:"panel gauge"});gauge=N("canvas",{width:416,height:210});playBtn=N("button",{class:"iconbtn","aria-label":"Play or pause"});track=N("div",{class:"track",role:"slider","aria-label":"Battle time",tabindex:0});done=N("div",{class:"done"});head=N("div",{class:"head"});right=N("div",{style:"display:flex;gap:8px;align-items:center"});lines=[];wasPlaying=null;mount(t){const e=this.host.field.battle;this.gaugeBox.append(this.gauge);const n=e.events.filter(r=>r.k==="kill"||r.k==="capture"||r.k==="wreck"||r.k==="hit"&&r.damage>4).map(r=>{const a=r.k==="capture"||r.k==="wreck"?r.side:r.from.startsWith("M")?0:1,o=N("div",{class:`ev s${a}`});return o.style.left=`${r.t/e.duration*100}%`,o.style.height=r.k==="kill"?"13px":r.k==="capture"||r.k==="wreck"?"9px":"4px",o});ze(this.track,n,this.done,this.head);const s=r=>{const a=this.track.getBoundingClientRect();this.clearFeed(),this.host.field.seek(Math.max(0,Math.min(1,(r.clientX-a.left)/a.width))*e.duration)};this.track.addEventListener("pointerdown",r=>{this.track.setPointerCapture(r.pointerId);const a=this.host.field.playing;this.host.field.playing=!1,s(r);const o=c=>s(c),l=()=>{this.track.removeEventListener("pointermove",o),this.host.field.playing=a&&this.host.field.time<e.duration};this.track.addEventListener("pointermove",o),this.track.addEventListener("pointerup",l,{once:!0})}),this.track.addEventListener("keydown",r=>{const a=r.key==="ArrowLeft"?-2:r.key==="ArrowRight"?2:0;a&&(r.stopPropagation(),this.clearFeed(),this.host.field.seek(this.host.field.time+a))}),this.playBtn.addEventListener("click",()=>this.toggle()),this.renderRight(),ze(this.reel,this.playBtn,this.track,this.right),t.append(this.feed,this.gaugeBox,this.reel),this.update()}renderRight(){const t=this.host.field;ze(this.right,N("div",{class:"seg",role:"group","aria-label":"Speed"},[.5,1,2].map(e=>N("button",{"aria-pressed":String(t.speed===e),onclick:()=>{t.speed=e,this.renderRight()}},e===.5?"½×":`${e}×`))),N("button",{class:"btn small","aria-pressed":String(this.host.auto),tip:"<b>Camera</b><p>Auto follows the action. Drag the view at any time to take over, and press this to hand it back.</p>",onclick:()=>this.host.setAuto(!this.host.auto)},Gs(Di.eye),this.host.auto?" Auto":" Free"),N("button",{class:"btn small go",onclick:()=>this.host.finish()},"Report"))}refresh(){this.renderRight()}toggle(){const t=this.host.field;t.battle&&(!t.playing&&t.time>=t.battle.duration-.01&&(this.clearFeed(),t.seek(0)),t.playing=!t.playing)}say(t){const e=zv(t,s=>{const r=this.host.field.units.get(s);return r?r.fixed?"base gun":`${s} ${r.design.name}`:s});if(!e||!this.host.field.reveal&&(t.k==="retreat"||t.k==="dry")&&!this.seen(t.unit))return;const n=N("p",{class:e.side===0?"us":e.side===1?"them":""},e.text);for(this.feed.append(n),this.lines.push({el:n,until:this.host.field.time+9});this.lines.length>6;)this.lines.shift().el.remove()}seen(t){const e=this.host.field.units.get(t);return!!e&&this.host.field.isVisible(e)}clearFeed(){this.lines.forEach(t=>t.el.remove()),this.lines=[]}update(){const t=this.host.field,e=t.battle;if(!e)return;const n=`${t.time/e.duration*100}%`;for(this.done.style.width=n,this.head.style.left=n,this.wasPlaying!==t.playing&&(this.wasPlaying=t.playing,ze(this.playBtn,Gs(t.playing?Di.pause:t.time>=e.duration-.01?Di.again:Di.play)));this.lines.length&&this.lines[0].until<t.time;)this.lines.shift().el.remove();this.drawGauge(this.host.watched())}drawGauge(t){if(this.gaugeBox.style.display=t?"":"none",!t)return;const e=this.gauge.getContext("2d"),n=416;e.clearRect(0,0,n,210);const r=xn(t.design),a="#f2eadf",o="rgba(242,234,223,.4)",l="#f07c4e",c=(g,v=600)=>`${v} ${g}px Bahnschrift, "DIN Alternate", "Roboto Condensed", "Liberation Sans Narrow", "Arial Narrow", sans-serif`,h=(g,v,p,f,_,T,w)=>{const A=Math.PI*.8,b=Math.PI*2.2,x=I=>A+(b-A)*Math.max(0,Math.min(1.03,I));e.lineWidth=3,e.strokeStyle=o,e.beginPath(),e.arc(g,v,p,A,x(_)),e.stroke(),e.strokeStyle=l,e.lineWidth=6,e.beginPath(),e.arc(g,v,p-1.5,x(_),b),e.stroke(),e.lineWidth=2;for(let I=0;I<=10;I++){const R=x(I/10),F=I%2?6:12;e.strokeStyle=I/10>=_?l:a,e.beginPath(),e.moveTo(g+Math.cos(R)*(p-5),v+Math.sin(R)*(p-5)),e.lineTo(g+Math.cos(R)*(p-5-F),v+Math.sin(R)*(p-5-F)),e.stroke()}const M=x(f);e.strokeStyle=f>=_?l:a,e.lineWidth=4,e.beginPath(),e.moveTo(g-Math.cos(M)*10,v-Math.sin(M)*10),e.lineTo(g+Math.cos(M)*(p-14),v+Math.sin(M)*(p-14)),e.stroke(),e.textAlign="center",e.fillStyle=f>=_?l:a,e.font=c(27),e.fillText(T,g,v+p*.62),e.fillStyle="#b9aa9a",e.font=c(19,500),e.fillText(w,g,v+p*.62+22)};e.textAlign="left",e.fillStyle=t.side===0?"#a9cfe2":l,e.font=c(25),e.fillText(`${t.id} ${t.design.name}`,0,22),e.textAlign="right",e.fillStyle=t.slip>.3?"#eebb5c":"#b9aa9a",e.font=c(21,500),e.fillText(t.slip>.12?`wheel slip ${Math.round(t.slip*100)}%`:`${(t.speed*3.6).toFixed(0)} km/h, gear ${t.gear+1}`,n,22);const d=t.design.drive==="methane"?r.redline*1.12:r.redline*1.05;h(108,128,88,t.rpm/d,r.redline/d,String(Math.round(t.rpm/10)*10),"rpm");const u=215,m=r.tLimit*1.08;h(312,128,74,(t.tempK-u)/(m-u),(r.tLimit-u)/(m-u),`${Math.round(t.tempK-273)} °C`,t.hot?"power cut":"coolant")}}const Nn=(i,t,e="")=>N("div",{class:"kv"},N("span",null,i),N("span",{class:e},t));function Vs(i,t,e,n){const s=N("div",{class:"seg",role:"group","aria-label":i}),r=()=>ze(s,t.map(([a,o,l])=>N("button",{"aria-pressed":String(e()===a),tip:l?`<b>${o}</b><p>${l}</p>`:void 0,onclick:()=>{n(a),r()}},o)));return r(),N("div",null,N("div",{class:"cap"},i),s)}const qv=()=>Vs("Difficulty",["easy","normal","hard"].map(i=>[i,i[0].toUpperCase()+i.slice(1),kv[i]]),()=>oe.difficulty,i=>Ni({difficulty:i})),yu=i=>Vs("Graphics",[["shared","Shared GPU","For a graphics card that is also running a language model. Aims to stay under 500 MB of video memory."],["high","High","Sharper shadows, more rocks and dust. Takes a few hundred megabytes more."]],()=>oe.quality,t=>{Ni({quality:t}),i(t)});function Yv(i){return[N("div",{class:"shade"}),N("main",{class:"title"},N("h1",null,"Redline"),N("p",{class:"sub"},"Two expeditions, one crater, twelve sols. You both give orders at the same moment, and then you find out."),N("div",{class:"opts"},qv(),yu(i.quality),i.options),N("div",{class:"acts"},i.canContinue?N("button",{class:"btn go",onclick:i.resume},i.canContinue):null,N("button",{class:`btn${i.canContinue?"":" go"}`,onclick:i.start},"New match"),i.extras,N("button",{class:"btn",onclick:i.help},"How to play")))]}function fs(...i){return N("div",{class:"veil"},N("div",{class:"sheet",role:"dialog","aria-modal":"true"},i))}function Kv(i){return fs(N("h1",null,"How to play"),N("div",{class:"cols"},N("div",null,N("h2",null,"Each sol"),N("p",null,"Click a rover, choose an order, click a site. Set how the base spends its power. Then press Play. Karst has been planning at the same time, and both sets of orders run together for 45 seconds."),N("p",null,"You cannot steer once it starts. What you can do is guess well.")),N("div",null,N("h2",null,"Four ways to win"),N("ul",null,N("li",null,`Claim: hold sites. Lead by ${jn}, or be ahead when time runs out.`),N("li",null,`Rocket: pump ${Ne} kg of methane into it and launch.`),N("li",null,"Base: take Obsidian, past its gun."),N("li",null,"Rout: destroy every enemy rover."))),N("div",null,N("h2",null,"What decides fights"),N("ul",null,N("li",null,"Armor is thick in front and thin on the sides. Come from two directions."),N("li",null,"Hills hide you. Press V to see what the selected rover can see."),N("li",null,"Fast rovers throw dust, and hot radiators glow. Both give you away."),N("li",null,"Rovers refuel only beside a site joined to your base by sites you hold."),N("li",null,"Storms blind everyone and starve solar panels."))),N("div",null,N("h2",null,"Controls"),N("ul",null,N("li",null,"Drag to orbit, right-drag or arrow keys to slide, wheel to zoom."),N("li",null,"Tab next rover. 1 to 5 choose an order. R names your Read. C sees the whole crater."),N("li",null,"Enter plays the sol. Space pauses a battle."),N("li",null,"Hover over almost anything for what it means.")))),N("div",{class:"foot"},N("button",{class:"btn go",onclick:i},"Got it")))}function Zv(i){const t=N("button",{class:"btn small","aria-pressed":String(oe.showStats),onclick:()=>{Ni({showStats:!oe.showStats}),t.textContent=oe.showStats?"Hide graphics load":"Show graphics load"}},oe.showStats?"Hide graphics load":"Show graphics load");return fs(N("h1",null,"Paused"),N("div",{class:"cols"},yu(i.quality),N("div",null,N("div",{class:"cap"},"Video memory, triangles and frame time"),t)),N("p",{class:"dim"},"The match is saved at the start of every sol, so you can close the page and come back."),N("div",{class:"foot"},i.mind?N("button",{class:"btn",onclick:i.mind},"Karst's mind"):null,N("button",{class:"btn",onclick:i.help},"How to play"),N("button",{class:"btn",onclick:i.quit},"Leave match"),N("button",{class:"btn go",onclick:i.close},"Back to it")))}function Jv(i,t){const e=s=>{const r=i.units.find(a=>a.id===s)??t.battle?.units?.find(a=>a.id===s);return r?r.fixed?`${si[r.side]}'s base gun`:`${s} ${r.design.name}`:s},n=t.battle.events.flatMap(s=>{if(s.k!=="kill")return[];const r=i.units.find(o=>o.id===s.from)??t.battle?.units?.find(o=>o.id===s.from),a=s.to.startsWith("M");return[N("li",null,N("b",{class:a?"us":"them"},e(s.to)),` destroyed near ${zs(s.x,s.z).site.id} by ${e(s.from)}${r?`, ${Su[r.design.weapon]}`:""}`)]});return n.length?N("ul",{class:"losses"},n):null}function Qv(i,t){const e=i.sides[0].claim-i.sides[1].claim,n=jn-Math.abs(e),s=Math.max(1,Math.abs(t.claimGain[0]-t.claimGain[1]));if(i.winner!==null||n>s*2||Math.sign(e)!==Math.sign(t.claimGain[0]-t.claimGain[1]))return null;const r=Math.ceil(n/s);return N("p",{class:"alarm"},e<0?`Karst wins ${r<=1?"next sol":`in ${r} sols`} on claim unless you take land back. The Relay is worth 3 a sol, every other site 1.`:`You win ${r<=1?"next sol":`in ${r} sols`} on claim if you hold what you have.`)}function jv(i){const t=i.captured.filter(o=>o.side===0).map(o=>o.site),e=i.captured.filter(o=>o.side===1&&o.was===0).map(o=>o.site),n=i.lost[1].length,s=i.lost[0].length,r=[];if(n&&r.push(`${n} Karst rover${n>1?"s":""} destroyed`),s&&r.push(`${s} of yours lost`),t.length&&r.push(`${t.join(" and ")} taken`),e.length&&r.push(`${e.join(" and ")} lost`),!r.length)return i.battle.events.some(o=>o.k==="hit")?"Shots traded, nothing settled":"A quiet sol";const a=r.slice(0,3).join(", ");return a[0].toUpperCase()+a.slice(1)}function t_(i,t,e){const n=t.econ[0],s=t.readHit[0];return fs(N("h1",null,jv(t)),Qv(i,t),Jv(i,t),N("div",{class:"cols"},N("div",null,N("h2",null,`Claim after sol ${t.turn}`),Nn(si[0],`${i.sides[0].claim}  (+${t.claimGain[0]})`,"us"),Nn(si[1],`${i.sides[1].claim}  (+${t.claimGain[1]})`,"them"),Nn("Your rocket",Rn(i.sides[0].ascent/Ne)),Nn("Their rocket",Rn(i.sides[1].ascent/Ne))),N("div",null,N("h2",null,"Base"),Nn("Methane made",`${ne(n.methane)} kg`),Nn("Fuelling rovers",n.refuelled>=.5?`−${ne(n.refuelled)} kg`:"none"),n.toAscent?Nn("Into the rocket",`−${ne(n.toAscent)} kg`):null,Nn("Left in the tank",`${ne(i.sides[0].ch4)} kg`),Nn("Parts in store",ne(i.sides[0].parts)),Nn("Workshop",n.built==="solar"?"solar array added":n.built?`${n.built} rolled out`:t.orders[0].build?"not enough parts":"nothing ordered",n.built||!t.orders[0].build?"":"warn")),N("div",null,N("h2",null,"Your read"),N("p",{style:"margin:4px 0 8px"},t.orders[0].read?N("span",null,"You expected them at ",N("b",null,t.orders[0].read),s===null?". They stayed home.":s?". Right, and your aim was sharper there.":". They went elsewhere."):"You named no site this sol. Naming the right one makes your rovers near it shoot 30% better."))),e.mind,N("div",{class:"foot"},N("button",{class:"btn",onclick:e.again},"Watch again"),N("button",{class:"btn go",onclick:e.next},i.winner!==null?"See how it ended":`Plan sol ${i.turn}`)))}function e_(i,t,e){const n=i.winner,s=o=>t.reduce((l,c)=>l+c.lost[o===0?1:0].length,0),r=o=>{const l=t.filter(c=>c.readHit[o]!==null);return l.length?`${l.filter(c=>c.readHit[o]).length} of ${l.length}`:"none"},a=(o,l,c)=>N("tr",null,N("td",null,o),N("td",{class:"us num"},l),N("td",{class:"them num"},c));return fs(N("h1",null,n==="draw"?"A draw":n===0?"You hold the crater":"Karst holds the crater"),N("p",null,Bv(i.reason,n)),N("div",{class:"cols"},n_(t),N("table",{style:"border-spacing:0 6px;width:100%"},N("tr",{class:"cap"},N("td"),N("td",null,si[0]),N("td",null,si[1])),a("Claim",String(i.sides[0].claim),String(i.sides[1].claim)),a("Rovers destroyed",String(s(0)),String(s(1))),a("Reads that were right",r(0),r(1)),a("Methane made",`${ne(t.reduce((o,l)=>o+l.econ[0].methane,0))} kg`,`${ne(t.reduce((o,l)=>o+l.econ[1].methane,0))} kg`),a("Rocket",Rn(i.sides[0].ascent/Ne),Rn(i.sides[1].ascent/Ne)))),N("div",{class:"foot"},N("button",{class:"btn",onclick:e.mind},"Karst's mind"),N("button",{class:"btn",onclick:e.again},"Watch the last battle"),N("button",{class:"btn",onclick:e.title},"Title"),N("button",{class:"btn go",onclick:e.fresh},"New match")))}function n_(i,t){const s=Math.max(1,i.length),r=[[0,0]];for(const g of i)r.push([r[r.length-1][0]+g.claimGain[0],r[r.length-1][1]+g.claimGain[1]]);const a=Math.max(10,...r.flat()),o=g=>30+g/s*350,l=g=>166-g/a*146,c=g=>r.map((v,p)=>`${p?"L":"M"}${o(p).toFixed(1)} ${l(v[g]).toFixed(1)}`).join(""),h=N("figure",{style:"margin:0"}),d=r[r.length-1];let u=l(d[0])+5,m=l(d[1])+5;if(Math.abs(u-m)<17){const g=(u+m)/2,v=d[0]>=d[1]?-8.5:8.5;u=g+v,m=g-v}return h.innerHTML=`<svg viewBox="0 0 420 190" width="100%" role="img" aria-label="Claim by sol">
    <g stroke="rgba(242,234,223,.14)">${[0,.5,1].map(g=>`<path d="M30 ${l(a*g)}H380"/>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="end">${[0,.5,1].map(g=>`<text x="24" y="${l(a*g)+4}">${Math.round(a*g)}</text>`).join("")}</g>
    <g fill="#b9aa9a" font-size="13" text-anchor="middle"><text x="${o(s)}" y="185">sol ${s}</text><text x="${o(0)}" y="185">start</text></g>
    <path d="${c(1)}" fill="none" stroke="#f07c4e" stroke-width="2.500"/><path d="${c(0)}" fill="none" stroke="#a9cfe2" stroke-width="2.500"/>
    <g font-size="16" font-weight="600"><text x="${o(s)+7}" y="${u}" fill="#a9cfe2">${d[0]}</text><text x="${o(s)+7}" y="${m}" fill="#f07c4e">${d[1]}</text></g></svg>`,h}class Li extends Error{constructor(t,e){super(t),this.kind=e}kind}async function bu(){try{const i=await fetch("api/engines",{signal:AbortSignal.timeout(6e3)});return i.ok?(await i.json()).engines:null}catch{return null}}async function wu(i,t,e){let n;try{if(n=await fetch("api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i),signal:t}),!n.ok||!n.body)throw new Li(`The game's local server answered ${n.status}.`,"error");const s=n.body.pipeThrough(new TextDecoderStream).getReader();let r="";for(;;){const{value:a,done:o}=await s.read();r+=a??"";let l;for(;(l=r.indexOf(`
`))>=0;){const c=JSON.parse(r.slice(0,l));if(r=r.slice(l+1),c.done)return c.done;if(c.error)throw new Li(c.error,c.kind??"error");e?.(c.tokens??0,!!c.thinking)}if(o)throw new Li("The connection closed before the reply was complete.","error")}}catch(s){throw s instanceof Li?s:t?.aborted?new Li("Stopped.","stopped"):new Li("The game's local server is not answering.","offline")}}const i_={ollama:"Start the Ollama app, or run “ollama serve”.",lmstudio:"In LM Studio, open the Developer tab and switch the server on.",llamacpp:"Start llama-server with your model. It uses port 8080 unless told otherwise."},th=()=>oe.commander?oe.commander.model:"Built-in AI";function s_(i){const t=N("span",{class:"dim"}),e=N("b",null,th());return{el:N("div",null,N("div",{class:"cap"},"Enemy commander"),N("button",{class:"who",onclick:i},e,t)),look:async()=>{e.textContent=th(),t.textContent="Looking for local models";const a=(await bu())?.filter(c=>c.up)??[],o=a.reduce((c,h)=>c+h.models.length,0),l=oe.commander;if(l){const c=a.some(h=>h.id===l.engine&&h.models.some(d=>d.id===l.model));t.textContent=c?`ready on ${l.name}`:`not found on ${l.name}. The built-in AI will stand in.`,t.className=c?"dim":"warn"}else t.textContent=o?`${o} local model${o>1?"s":""} found. Choose one.`:"No local model running",t.className=o?"good":"dim"}}}function r_(i){const t=N("div",{class:"engines"}),e=N("p",{class:"dim",role:"status"});let n=null;const s=d=>{n?.abort(),Ni({commander:d}),l(),d?r():e.textContent="The built-in AI needs no model and no graphics memory."},r=async()=>{const d=oe.commander;n=new AbortController;const u=n;e.textContent=`Calling ${d.model}. The first call can take a minute while it loads.`;try{const m=await wu({engine:d.engine,model:d.model,think:!1,maxTokens:400,timeoutMs:18e4,messages:[{role:"user",content:"You are a rival Mars expedition commander. Greet me over the radio in one short sentence."}]},u.signal);if(oe.commander?.model!==d.model)return;const g=m.text.replace(/<think>[\s\S]*?<\/think>/g,"").trim().slice(0,200);ze(e,N("span",{class:"them"},`“${g||"(silence)"}”`),` Answered in ${(m.ms/1e3).toFixed(1)} s, ${m.tps.toFixed(0)} tokens a second.`)}catch(m){u.signal.aborted||ze(e,N("span",{class:"warn"},m.message)," You can still play. The built-in AI covers for a model that does not answer.")}};let a;const o=(d,u,m,g)=>N("button",{class:"model","aria-pressed":String(d),onclick:g},N("b",null,u),N("span",{class:"dim"},m)),l=()=>{const d=oe.commander;ze(t,N("div",null,N("h2",null,"No model"),o(!d,"Built-in AI","plays forward its own battles",()=>s(null))),a===void 0?N("p",{class:"dim"},"Looking for Ollama, LM Studio and llama.cpp on this computer."):a===null?N("p",{class:"warn"},"The game's local server is not answering. Start Redline with “npm start” and open the address it prints."):a.map(u=>N("div",null,N("h2",null,u.name," ",N("small",{class:"dim"},u.up?`port ${u.port}`:u.why)),u.up?u.models.length?u.models.map(m=>o(d?.engine===u.id&&d.model===m.id,m.id,[m.params,m.size,m.loaded?"loaded":""].filter(Boolean).join(", "),()=>s({engine:u.id,name:u.name,model:m.id}))):N("p",{class:"dim"},"Running, but it has no chat models yet."):N("p",{class:"dim"},i_[u.id]))))},c=async()=>{a=void 0,l(),a=await bu(),l()};c();const h=(d,u,m,g,v)=>Vs(u,[["off",m],["on",g,v]],()=>oe[d]?"on":"off",p=>Ni({[d]:p==="on"}));return fs(N("h1",null,"Who commands Karst?"),N("p",null,"A language model on your own computer can plan every enemy move, guess yours, and talk to you by radio. Nothing leaves this machine."),t,e,N("div",{class:"title-opts"},h("advice","Staff advice","Alone","Two ideas","The model is shown the built-in AI’s two best plans and may use, mix or ignore them. Helps small models put up a fight."),h("think","Thinking models","Answer at once","Think first","Models that can reason aloud do so before answering. Better plans, often several minutes a sol."),Vs("Give up after",[["1","1 min"],["3","3 min"],["10","10 min"]],()=>String(oe.patience),d=>Ni({patience:+d}))),N("div",{class:"foot"},N("button",{class:"btn",onclick:()=>{c()}},"Look again"),N("button",{class:"btn go",onclick:()=>{n?.abort(),i()}},"Done")))}const a_=(i,t)=>{const e=new Map;for(const[n,s]of Object.entries(i.units))s.do!=="hold"&&s.to&&t.battle.units.some(r=>r.id===n)&&e.set(s.to,[...e.get(s.to)??[],n]);return[...e].sort((n,s)=>s[1].length-n[1].length)};function o_(i,t,e){const n=a_(i.orders[0],i),s=i.readHit[1],r=i.orders[1].read,a=Object.entries(i.orders[1].units).filter(([l])=>i.battle.units.some(c=>c.id===l)),o=s===null?"You sent nobody out.":s?"It read you correctly, and shot better for it.":"It guessed wrong.";return N("section",{class:"mind"},N("div",{class:"mindhead"},N("h2",null,"Karst's mind"),N("span",{class:"dim"},t.model??"built-in AI",t.model&&t.ms?`, ${(t.ms/1e3).toFixed(0)} s, ${ne(t.tokens)} tokens, ${t.tps.toFixed(0)} a second`:"")),t.radio?N("p",{class:"said"},`“${t.radio}”`):null,N("div",{class:"versus"},N("div",null,N("div",{class:"cap"},"It expected you at"),N("p",{class:"big them"},r??"nowhere in particular"),t.why&&t.ownRead?N("p",{class:"dim"},t.why):null),N("div",null,N("div",{class:"cap"},"You went to"),N("p",{class:"big us"},n.length?n.map(([l])=>l).join(", "):"nowhere"),N("p",{class:s?"warn":"dim"},o)),N("div",null,N("div",{class:"cap"},"Its plan"),t.plan?N("p",null,t.plan):null,N("ul",{class:"plain"},a.map(([l,c])=>N("li",null,N("b",null,l)," ",Mu(c),t.model&&t.filled.includes(l)?N("span",{class:"dim",tip:"The model gave no usable order for this rover, so the built-in AI did."}," (built-in AI)"):t.ownIdeas?.includes(l)?N("span",{class:"them",tip:"This differs from both plans its staff offered."}," (its own idea)"):""))))),t.model&&(t.error||t.illegal)?N("p",{class:"warn"},[t.error,t.illegal?`${t.illegal} of its ${t.checked} orders broke the rules${t.attempts>1?", and it was asked again":""}.`:""].filter(Boolean).join(" ")):null,e?N("button",{class:"btn small",onclick:e},t.model?"Read its briefing and reply":"Earlier sols"):null)}function l_(i,t,e){const n=t.filter(l=>l.readHit[1]!==null),s=N("div"),r=l=>ze(s,l.plan?N("p",null,l.plan):null,l.radio?N("p",{class:"said"},`“${l.radio}”`):null,l.model?[l.problems.length?N("div",null,N("h2",null,"What had to be corrected"),N("ul",{class:"plain"},l.problems.map(c=>N("li",null,c)))):null,N("h2",null,"What it was told"),N("pre",null,l.brief),N("h2",null,"What it answered"),N("pre",null,l.reply||l.error||"(nothing)")]:N("p",{class:"dim"},"The built-in AI planned this one by playing its options forward. It has no words to show.")),a=i[i.length-1];a&&r(a);let o=a?.turn??1;return fs(N("h1",null,"Karst's mind, sol by sol"),N("p",{class:"dim"},n.length?`It has read you correctly on ${n.filter(l=>l.readHit[1]).length} of ${n.length} sols (${Rn(n.filter(l=>l.readHit[1]).length/n.length)}).`:"No predictions to judge yet."),Vs("Sol",i.map(l=>[String(l.turn),String(l.turn)]),()=>String(o),l=>{o=+l;const c=i.find(h=>h.turn===o);c&&r(c)}),s,N("div",{class:"foot"},N("button",{class:"btn go",onclick:e},"Back")))}function c_(i){const t=N("p",{class:"num",role:"status"},i.status()),e=N("div",{class:"veil clear"},N("div",{class:"sheet small",role:"dialog"},N("h1",null,`${i.model} is still planning`),t,N("p",{class:"dim"},"The battle starts as soon as it answers. The picture is running slowly so the model gets the graphics card."),N("div",{class:"foot"},N("button",{class:"btn",onclick:i.giveUp},"Let the built-in AI take this sol"),N("button",{class:"btn go",onclick:i.back},"Keep planning")))),n=setInterval(()=>e.isConnected?t.textContent=i.status():clearInterval(n),500);return e}const Ga=()=>({notes:[],radio:[]}),cs=["Meridian","Karst"];function h_(i,t,e){const n=mn(e),s=cs[n],r=new Map(t.battle.units.map(h=>[h.id,`${h.id} ${h.design.name}`])),a=h=>t.battle.units.find(d=>d.id===h)?.side===e,o=(h,d=!1)=>i.notes.push({turn:t.turn,text:h,big:d});for(const h of t.battle.events)if(h.k==="kill"){const d=zs(h.x,h.z).site.id;a(h.to)?o(`${s} rover ${r.get(h.from)??h.from} destroyed your ${r.get(h.to)} near ${d}`,!0):o(`your ${r.get(h.from)??h.from} destroyed ${s}'s ${r.get(h.to)} near ${d}`,!0)}else h.k==="capture"?h.side===e?o(h.was===n?`you took ${h.site} from ${s}`:`you claimed ${h.site}`,h.was===n):o(h.was===e?`${s} took ${h.site} from you`:`${s} claimed ${h.site}`,h.was===e):h.k==="wreck"&&o(h.side===e?`you sabotaged ${h.site}`:`${s} sabotaged your ${h.site}`,!0);const l=t.orders[e].read,c=t.readHit[e];l&&o(c===null?`you expected ${s} at ${l}, but they stayed put`:c?`you expected ${s} at ${l} and you were right`:`you expected ${s} at ${l} and you were wrong`),t.dust>.7&&o("a dust storm blinded everyone")}function u_(i,t){const e=i.notes.filter(r=>r.turn>=t-2),n=i.notes.filter(r=>r.turn<t-2&&r.big).slice(-6),s=r=>{const a=new Map;for(const o of r)a.set(o.turn,[...a.get(o.turn)??[],o.text]);return[...a].map(([o,l])=>`Sol ${o}: ${l.slice(-7).join("; ")}.`)};return[...s(n),...s(e)]}function d_(i,t,e,n,s){const r=cs[mn(e)],a=cs[e],o=i.notes.filter(v=>v.turn===t-1),l=(v,p=o)=>[...p].reverse().map(f=>({n:f,m:v.exec(f.text)})).find(f=>f.m),c=[],h=l(/rover (\S+ \S+) destroyed your (\S+ \S+) near (\w+)/),d=l(/destroyed \w+'s (\S+ \S+) near (\w+)/),u=l(/you took (\w+) from/),m=l(/took (\w+) from you/),g=l(/at (\w+) and you were right/);if(h&&c.push(`${h.m[2]} had a good crew, ${r}. We know it was ${h.m[1]}.`,`You will find ${h.m[3]} an expensive place to have won a fight.`),d&&c.push(`Your ${d.m[1]} is still smoking at ${d.m[2]}. Send someone for it, if you can spare them.`),u&&c.push(`${u.m[1]} has changed its transponder. Update your maps.`),m&&c.push(`Enjoy ${m.m[1]}. We left the heating on.`),g&&c.push(`We were expecting you at ${g.m[1]}. You were punctual.`),t>4){const v=l(/destroyed your (\S+ \S+) near (\w+)/,i.notes.filter(p=>p.turn<t-1));v&&c.push(`Sol ${v.n.turn}, ${v.m[2]}. We have not forgotten ${v.m[1]}.`)}return c.length||(t===1?c.push(`${a} to ${r}. There is ice enough here for one expedition. We counted.`,`Good evening, ${r}. Your lights are visible from our ridge.`):n>12?c.push("The survey office is already spelling our name.","You could still leave with your rovers."):n<-12?c.push("A long way ahead is a long way from home.","Count your methane before you count the crater."):c.push("Quiet sol. We do not trust it either.","Dust on the horizon. Yours or the weather?")),c[s(c.length)]}const Jo=["You are courteous, exact and quietly menacing.","You are dry, tired and very experienced. You find war absurd.","You are proud and keep a ledger of every slight.","You are a geologist first. You are patient, and you talk about rock and time.","You are cheerful and reckless, and you enjoy a good opponent."],f_={hq:"base",ice:"ice well",solar:"solar field",ridge:"ridge, sees far",relay:"relay mast, reveals all enemy rovers"};function p_(i,t){const e=cs[i],n=cs[mn(i)];return`You command ${e}, a Mars expedition fighting ${n} for a crater. ${t}
Both sides give secret orders, then both play out together for ${Zr} seconds. That is one sol.
WIN BY: a claim lead of ${jn}, or most claim after the last sol; or ${Ne} kg of methane in your rocket; or taking the enemy base; or destroying every enemy rover.
ORDERS for each rover:
move = drive to a site and capture it. assault = faster and aggressive, but hot, thirsty and dusty. sneak = slow and hard to see. raid = wreck an enemy site and run home, no capture. hold = dig in, best aim.
FACTS: Two rovers together beat one. Front armor is thick, sides are thin. Rovers refuel only at sites linked to your base through sites you hold. A site must be reached within ${Zr} s to count this sol. An empty site only needs one rover.
ECONOMY: split spare power between fuel (methane from ice), build (parts for new rovers) and charge (electric rovers, railguns). rocket = percent of your methane pumped into the rocket.
EXPECT: name the site where you think ${n} will send rovers. If you are right, your rovers near it shoot 30% better.
SITES (claim per sol; links):
${qt.map(s=>`${s.id}: ${f_[s.kind]}${s.ice?`, ${s.ice} ice`:""}${s.solar?`, ${s.solar} kWh`:""}, claim ${s.claim}; ${s.links.join(", ")}`).join(`
`)}
Your base is ${Gn[i]}. The enemy base is ${Gn[mn(i)]}, and it has a gun.
Answer with one JSON object and nothing else.`}const eh=(i,t)=>{const e=zs(i,t);return`${e.dist<70?"at":"near"} ${e.site.id}`},ws=i=>`${Math.round(i*100)}%`;function m_(i){return Object.entries(i.units).map(([t,e])=>`${t} ${e.do}${e.to?" "+e.to:""}`).join(", ")}function g_(i,t,e,n){const s=i.side,r=mn(s),a=cs[r],o=f=>qt.filter(_=>i.sites[_.id].owner===f).map(_=>_.id+(i.sites[_.id].wrecked?" (sabotaged)":"")).join(", ")||"none",l=f=>f>.7?"storm":f>.35?"dusty":"clear",c=i.own.filter(f=>!f.fixed).map(f=>{const _=xn(f.design),T=[f.gun<.7&&"gun damaged",f.mobility<.7&&"wheels damaged",f.radiator<.7&&"radiator holed"].filter(Boolean),w=(e[f.id]??[]).slice(0,5).map(A=>`${A.site} ${A.seconds}s`).join(", ");return`${f.id} ${f.design.name} (${oi[f.design.weapon].name}) ${eh(f.x,f.z)}, hull ${ws(f.hp/f.maxHp)}, ${f.design.drive==="methane"?"fuel":"charge"} ${ws(f.store/_.store)}${f.supplied?"":", CUT OFF"}${T.length?", "+T.join(", "):""}. Reaches: ${w||"nothing soon"}`}),h=i.enemies.map(f=>`${f.id} ${f.name} ${eh(f.x,f.z)}, hull ${ws(f.health)}${f.turn<i.turn-1?`, seen ${i.turn-f.turn} sols ago`:""}`),d=i.me,u=i.me.blueprints.map(f=>`${f.name} ${Hs(f)}`).concat(`solar ${Kr}`).join(", "),m=u_(t,i.turn),g=t.radio.filter(f=>f.from==="me").slice(-3).map(f=>`"${f.text}"`),v=[`SOL ${i.turn} of ${i.maxTurns}. Sky: ${l(i.dust[0])}, then ${l(i.dust[1])}.`,`CLAIM you ${d.claim}, ${a} ${i.enemyClaim}. ROCKET you ${ws(d.ascent/Ne)}, ${a} ${ws(i.enemyAscent/Ne)}.`,`YOU HOLD ${o(s)}. ${a.toUpperCase()} HOLDS ${o(r)}. EMPTY ${o(null)}.`,`STORES methane ${Math.round(d.ch4)} kg, ice ${Math.round(d.ice)} kg, parts ${Math.round(d.parts)}. Can build (parts needed): ${u}. Limit ${os} rovers.`,"YOUR ROVERS",...c,`${a.toUpperCase()} ROVERS YOU KNOW OF`,...h.length?h:["none seen"]];m.length&&v.push("WHAT HAS HAPPENED",...m),g.length&&v.push(`YOUR LAST RADIO MESSAGES (do not repeat yourself): ${g.join(" ")}`),n.length&&v.push("YOUR STAFF OFFERS (use, mix or ignore)",...n.map((f,_)=>`${"AB"[_]}: ${m_(f)}`));const p=i.own.filter(f=>!f.fixed).map(f=>f.id);return v.push(`Reply as JSON with these keys, in this order:
{"plan": "your idea this sol, one sentence", "expect": "a site", "why": "why you expect them there, a few words", "orders": {${p.map(f=>`"${f}": {"do": "${yi.join("|")}", "to": "site"}`).slice(0,1).join("")}${p.length>1?`, ...one for each of ${p.join(", ")}`:""}}, "power": {"fuel": 40, "build": 45, "charge": 15}, "build": "name|solar|none", "rocket": 0, "radio": "one short message to ${a}, under 25 words${m.length?", about something that has happened":""}, giving nothing away"}`),v.join(`
`)}function x_(i){const t=qt.map(a=>a.id),e=i.own.filter(a=>!a.fixed).map(a=>a.id),n=a=>({type:"object",properties:a,required:Object.keys(a),additionalProperties:!1}),s={type:"integer"},r={type:"string"};return n({plan:r,expect:{type:"string",enum:t},why:r,orders:n(Object.fromEntries(e.map(a=>[a,n({do:{type:"string",enum:yi},to:{type:"string",enum:t}})]))),power:n({fuel:s,build:s,charge:s}),build:{type:"string",enum:[...i.me.blueprints.map(a=>a.name),"solar","none"]},rocket:s,radio:r})}function v_(i){let t=i.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi," ");const e=t.search(/<\/(think|thinking|reasoning)>/i);e>=0&&(t=t.slice(e));const n=[];let s=0,r=!1;for(let l=0;l<t.length;l++){const c=t[l];r?c==="\\"?l++:c==='"'&&(r=!1):c==='"'&&s?r=!0:c==="{"?(s||n.push(l),s++):c==="}"&&s&&s--}const a=l=>!!l&&typeof l=="object"&&!Array.isArray(l)&&Object.keys(l).length>0;let o=null;for(const l of n.slice(-6).reverse()){const c=__(t.slice(l));if(a(c)){if(Object.keys(c).some(h=>/order|rover|unit/i.test(h)))return c;o??=c}}return o}function __(i){let t=0;const e=Symbol("end"),n=()=>{for(;;){for(;t<i.length&&/[\s,;]/.test(i[t]);)t++;if(i.startsWith("//",t)||i[t]==="#")for(;t<i.length&&i[t]!==`
`;)t++;else if(i.startsWith("/*",t))t=i.indexOf("*/",t)<0?i.length:i.indexOf("*/",t)+2;else return}},s=()=>{const c=i[t++],h=c==="“"?"”":c==="‘"?"’":c;let d="";for(;t<i.length&&i[t]!==h;){if(i[t]==="\\"){const u=i[++t];u==="u"?(d+=String.fromCharCode(parseInt(i.slice(t+1,t+5),16)||32),t+=4):d+=u==="n"?`
`:u==="t"?"	":u??""}else d+=i[t];t++}return t++,d},r=c=>{let h="";for(;t<i.length&&!c.test(i[t]);)h+=i[t++];return h.trim()},a=c=>c==='"'||c==="'"||c==="“"||c==="‘"||c==="`",o=c=>{if(n(),t>=i.length||c>12)return e;if(i[t]==="{"){t++;const u={};for(;;){if(n(),t>=i.length)return u;if(i[t]==="}"||i[t]==="]")return t++,u;const m=t,g=a(i[t])?s():r(/[:=\s{}\[\],]/);for(;t<i.length&&/[\s:=>]/.test(i[t]);)t++;const v=o(c+1);if(v===e)return u;g&&g!=="__proto__"&&(u[g]=v),t===m&&t++}}if(i[t]==="["){t++;const u=[];for(;;){if(n(),t>=i.length)return u;if(i[t]==="]"||i[t]==="}")return i[t]==="]"&&t++,u;const m=t,g=o(c+1);if(g===e)return u;u.push(g),t===m&&t++}}if(a(i[t]))return s();const h=r(/[,}\]\n]/);if(/^(null|none|undefined)$/i.test(h))return null;if(/^true$/i.test(h))return!0;if(/^false$/i.test(h))return!1;const d=Number(h.replace(/%$/,""));return h!==""&&Number.isFinite(d)?d:h},l=o(0);return l===e?null:l}const M_=(i,t)=>{let e=Array.from({length:t.length+1},(n,s)=>s);for(let n=1;n<=i.length;n++){const s=[n];for(let r=1;r<=t.length;r++)s[r]=Math.min(e[r]+1,s[r-1]+1,e[r-1]+(i[n-1]===t[r-1]?0:1));e=s}return e[t.length]};function Va(i){if(typeof i!="string")return i;const t=i.toLowerCase().replace(/[^a-z ]/g," ").trim(),e=qt.find(s=>s.id.toLowerCase()===t)??qt.find(s=>new RegExp(`\\b${s.id}\\b`,"i").test(i));if(e)return e.id;const n=qt.map(s=>({s,d:M_(t,s.id.toLowerCase())})).sort((s,r)=>s.d-r.d)[0];return n.d<=2&&t.length>=5?n.s.id:i}const S_={attack:"assault",charge:"assault",rush:"assault",capture:"move",go:"move",advance:"move",drive:"move",take:"move",claim:"move",travel:"move",defend:"hold",stay:"hold",wait:"hold",guard:"hold",dig:"hold",stop:"hold",stealth:"sneak",infiltrate:"sneak",sabotage:"raid",wreck:"raid",retreat:"move",withdraw:"move"},nh=i=>{if(typeof i!="string")return i;const t=i.toLowerCase().trim();return yi.includes(t)?t:S_[t]??yi.find(e=>t.startsWith(e))??i},je=(i,...t)=>{for(const e of t)for(const n of Object.keys(i))if(n.toLowerCase().replace(/[^a-z]/g,"")===e)return i[n]},Wa=(i,t)=>{i&&typeof i=="object"&&(i=Object.values(i).filter(n=>typeof n=="string").join(" "));const e=typeof i=="string"?i.replace(/\s+/g," ").trim():"";return e.length>t?e.slice(0,t).replace(/\s+\S*$/,"")+"…":e};function y_(i,t){const e=v_(t),n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},s=i.own.filter(m=>!m.fixed).map(m=>m.id),r=m=>s.find(g=>new RegExp(`(^|[^a-z0-9])${g}([^a-z0-9]|$)`,"i").test(m))??m,a={},o=(m,g)=>{if(typeof g=="string"){const v=g.trim().split(/[\s:]+/);a[r(m)]={do:nh(v[0]),to:Va(v.slice(1).join(" "))}}else if(g&&typeof g=="object"){const v=g;a[r(m)]={do:nh(je(v,"do","order","action","verb","type","command")),to:Va(je(v,"to","target","site","destination","location","where"))}}};let l=je(n,"orders","units","rovers","rover","moves","commands");if(l===void 0&&s.some(m=>m in n)&&(l=Object.fromEntries(s.filter(m=>m in n).map(m=>[m,n[m]]))),Array.isArray(l))for(const m of l)if(typeof m=="string"){const g=/^\W*([A-Za-z]\d+)\W+(.*)$/.exec(m);g&&o(g[1],g[2])}else m&&typeof m=="object"&&o(String(je(m,"id","unit","rover","name")??"?"),m);else if(l&&typeof l=="object")for(const[m,g]of Object.entries(l))o(m,g);let c=je(n,"expect","read","prediction","predict","expected"),h=je(n,"why","because","reason");c&&typeof c=="object"&&(h??=je(c,"why","reason","text"),c=je(c,"site","to","target","where"));const d=je(n,"build","construct","produce"),u=Av(i,{units:a,power:je(n,"power","energy")??void 0,read:c===void 0?void 0:Va(c),build:typeof d=="string"?/^(none|nothing|no|null)$/i.test(d.trim())?null:d.trim():d===void 0?void 0:null,ascent:je(n,"rocket","ascent")??void 0});return{found:e!==null,checked:u,missing:s.filter(m=>!(m in u.good.units)),plan:Wa(je(n,"plan","intent","strategy","idea"),260),why:Wa(h,180),radio:Wa(je(n,"radio","message","radiomessage","taunt"),220).replace(/^["“]|["”]$/g,"")}}const Eu=(i,t)=>({turn:i,model:null,orders:t,plan:"",why:"",radio:"",filled:Object.keys(t.units),ownRead:!1,attempts:0,problems:[],checked:0,illegal:0,tokens:0,promptTokens:0,tps:0,ms:0,error:"",brief:"",reply:""});async function b_(i){const{view:t,staff:e}=i,n={...Eu(t.turn,e.best),model:i.who.model},s=Date.now(),r=s+i.timeoutMs,a=[{role:"system",content:p_(t.side,Jo[i.temper%Jo.length])},{role:"user",content:g_(t,i.memory,e.reach,i.advice?e.options:[])}];n.brief=a.map(c=>c.content).join(`

`);let o={units:{}},l=0;try{for(let c=1;c<=2;c++){if(i.signal?.aborted){n.error="You did not wait, so the built-in AI took over.";break}const h=r-Date.now();if(h<1500){n.error||="It ran out of time.";break}n.attempts=c;let d;try{d=await i.ask({...i.who,messages:a,schema:x_(t),think:i.think,temperature:c===1?.7:.3,maxTokens:i.think?4e3:1800,timeoutMs:h,seed:i.seed},i.signal,(v,p)=>i.progress?.(v,p,c))}catch(v){if(n.error=i.signal?.aborted?"You did not wait, so the built-in AI took over.":v instanceof Error?v.message:String(v),v instanceof Li&&v.kind!=="error")break;continue}n.tokens+=d.tokens,n.promptTokens=d.promptTokens||n.promptTokens,l+=d.tps*d.tokens,n.reply+=(n.reply?`

--- second try ---
`:"")+(d.text||"(nothing)");const u=y_(t,d.text);n.checked+=u.checked.checked,n.illegal+=u.checked.problems.length,o={...o,...u.checked.good,units:{...o.units,...u.checked.good.units}},n.plan=u.plan||n.plan,n.why=u.why||n.why,n.radio=u.radio||n.radio;const m=t.own.filter(v=>!v.fixed&&!(v.id in o.units)).map(v=>v.id),g=u.checked.problems.map(v=>`${v.path}: ${v.message}`);if(!u.found)g.push("There was no JSON object in your reply.");else if(m.length){const v=m.filter(p=>!u.checked.problems.some(f=>f.path===p));v.length&&g.push(`No order for ${v.join(", ")}.`)}if(n.problems.push(...g),n.error="",!g.length)break;c===1&&(a.push({role:"assistant",content:d.text.slice(0,2500)||"(empty)"}),a.push({role:"user",content:`Some of that could not be carried out:
${g.slice(0,8).join(`
`)}
Send the whole JSON object again, corrected. JSON only.`}))}}catch(c){n.error=c instanceof Error?c.message:String(c)}return n.orders=Rv(o,e.best),n.filled=Object.keys(n.orders.units).filter(c=>!(c in o.units)),n.ownRead=!!o.read,i.advice&&(n.ownIdeas=Object.entries(o.units).filter(([c,h])=>!e.options.some(d=>d.units[c]?.do===h.do&&(d.units[c]?.to===h.to||h.do==="hold"))).map(([c])=>c)),n.tps=n.tokens?l/n.tokens:0,n.ms=Date.now()-s,n}const $a="redline.match",w_="opening",En=document.getElementById("ui");class E_{stage;field;rig;tags;director;hud;phase="title";match;difficulty=oe.difficulty;orders=za();selected=null;verb="move";readMode=!1;auto=!0;hover=null;history=[];report=null;ownersBefore={};battleView=null;enemy=null;memory=Ga();minds=[];overlay=null;paths=new Map;sightOn=!1;statsBox=N("div",{class:"stats"});last=performance.now();lastDraw=0;frames=0;fpsCap=Number(new URLSearchParams(location.search).get("fps"))||0;constructor(){Uv();const t=document.getElementById("view");this.stage=new tx(t,oe.quality),this.field=new vv(this.stage),this.rig=new Mv(this.stage.camera,t,(e,n)=>this.field.ground.terrain?.at(e,n)??0),this.tags=new $v(this.field),this.director=new yv(this.field,this.rig),this.hud=new Qc(this),this.tags.onSite=e=>this.clickSite(e),this.tags.onUnit=e=>this.clickUnit(e),this.tags.onHover=e=>{this.hover=e,this.phase==="plan"&&this.drawOrders()},this.rig.onUserMove=()=>{this.phase==="battle"&&this.auto&&this.setAuto(!1)},this.field.onEvent=e=>this.battleView?.say(e),this.field.onEnd=()=>{this.phase==="battle"&&setTimeout(()=>this.phase==="battle"&&this.showReport(),900)},t.addEventListener("pointerup",e=>this.clickGround(e)),window.addEventListener("resize",()=>this.stage.resize()),window.addEventListener("keydown",e=>this.key(e)),document.addEventListener("visibilitychange",()=>this.last=performance.now()),this.title(),requestAnimationFrame(e=>this.frame(e))}clearUi(){En.replaceChildren(),oe.showStats&&En.append(this.statsBox),this.overlay=null,this.battleView=null}sunFor(t,e){this.stage.setSun(-.74+(t-1)*.035,.235-(t-1)*.004,e),this.field.ground.bake()}title(){this.phase="title",this.enemy?.stop.abort(),this.enemy=null,this.match=qc({seed:w_}),this.field.load(this.match),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.field.ground.showLand(null),this.sunFor(1,.12),this.tags.hidden=!0;const t=Ye(this.match,0)[0];this.rig.enabled=!1,this.rig.go({x:t.x-8,z:t.z-22,yaw:2.5,pitch:.1,dist:86},!0),this.clearUi();const e=Zc($a),n=s_(()=>this.open(r_(()=>{this.close(),n.look()})));n.look(),En.append(...Yv({canContinue:e?.v===1&&e.match.winner===null?`Continue, sol ${e.match.turn}`:null,start:()=>this.newMatch(),resume:()=>this.resume(),help:()=>this.openHelp(),quality:s=>this.setQuality(s),extras:[],options:[n.el]}))}setQuality(t){Ni({quality:t}),this.stage.setQuality(t)}newMatch(t=Math.random().toString(36).slice(2,9)){this.difficulty=oe.difficulty,this.match=qc({seed:t,handicap:[1,Iv[this.difficulty]]}),this.history=[],this.memory=Ga(),this.minds=[],this.planView=null,this.orders=za(),this.field.load(this.match),this.planPhase(!0)}resume(){const t=Zc($a);if(!t)return this.newMatch();this.match=t.match,this.difficulty=t.difficulty,this.orders=t.orders,this.history=t.history,this.memory=t.memory??Ga(),this.minds=t.minds??[],this.field.load(this.match),this.planPhase(!0)}save(){const t=this.history.map(({battle:e,...n})=>n);vu($a,this.match.winner===null?{v:1,match:this.match,difficulty:this.difficulty,orders:this.orders,history:t,memory:this.memory,minds:this.minds}:null)}planPhase(t=!1){this.phase="plan",this.paths.clear(),this.field.showState(this.match,0),this.sunFor(this.match.turn,this.match.dust[this.match.turn-1]??0),this.tags.hidden=!1,this.rig.enabled=!0,this.clearUi(),this.keepSensibleOrders();const e=Ye(this.match,0);e.some(n=>n.id===this.selected)||(this.selected=e[0]?.id??null),this.verb="move",this.readMode=!1,t?this.rig.go(this.overview(),!0):this.rig.go(this.planView??this.overview()),this.save(),this.startEnemy(),this.hud=new Qc(this),this.hud.mount(En),this.drawOrders()}overview(){const t=innerWidth,e=innerHeight,n=t>900?1:.15,s={l:(270*n+34)/t,r:1-(340*n+34)/t,t:136/e,b:1-186/e};return[0,.15,.3,.45,.6].map(r=>this.rig.fit(qt,2.36+r,.92,s)).sort((r,a)=>r.dist-a.dist)[0]}planView=null;startEnemy(){const t=this.match,e=t.turn;if(this.enemy?.match===t&&this.enemy.turn===e)return;this.enemy?.stop.abort();const n=oe.commander,s=new AbortController,r={turn:e,match:t,promise:null,done:null,stop:s,model:n?.model??null,began:Date.now(),tokens:0,musing:!1,attempt:1},a=gu(t,1),o=new ai(`${t.seed}:radio:${e}`),l=c=>Eu(e,c.best);r.promise=(async()=>{const c=await Dv(a,this.difficulty),h=n?await b_({who:{engine:n.engine,model:n.model},view:a,memory:this.memory,staff:c,ask:wu,advice:oe.advice,think:oe.think,timeoutMs:oe.patience*6e4,signal:s.signal,temper:new ai(t.seed+":temper").int(Jo.length),progress:(d,u,m)=>Object.assign(r,{tokens:d,musing:u,attempt:m})}):l(c);return h.radio||=d_(this.memory,e,1,t.sides[1].claim-t.sides[0].claim,d=>o.int(d)),r.done=h,this.enemy===r&&this.phase==="plan"&&this.hud.refreshCommit(),h})(),this.enemy=r}get thinking(){return!!this.enemy?.model&&!this.enemy.done}keepSensibleOrders(){const t=this.orders;this.orders={...za(),power:{...t.power},ascent:t.ascent,build:t.build};for(const e of Ye(this.match,0)){const n=t.units[e.id];if(!n||n.do==="hold"||!n.to)continue;const s=Me(n.to);Math.hypot(s.x-e.x,s.z-e.z)<70||n.do==="raid"&&this.match.sites[n.to].owner!==1||(this.orders.units[e.id]={...n})}}route(t){const e=this.orders.units[t],n=this.match.units.find(a=>a.id===t);if(!n||!e||e.do==="hold"||!e.to)return null;const s=`${t}:${e.do}:${e.to}`;let r=this.paths.get(s);if(!r){const a=Me(e.to),o=this.field.ground.terrain,l=hu(xn(n.design)),[c,h]=Ml(a,0,0),d=Object.values(this.match.sides[0].intel).filter(m=>m.turn>=this.match.turn-1),u=Fr(o,n.x,n.z,c,h,{climb:l,hide:e.do==="sneak"?3:e.do==="raid"?1.2:0,avoid:d});r={path:u,time:kx(o,u,n.x,n.z,$o[e.do],l)},this.paths.set(s,r)}return r}eta(t){return this.route(t)?.time??null}select(t,e=!1){this.selected=t,this.readMode=!1;const n=this.match.units.find(r=>r.id===t),s=t?this.orders.units[t]:void 0;this.verb=s?s.do:"move",n&&e&&this.rig.go({x:n.x,z:n.z,dist:Math.min(this.rig.view.dist,420)}),this.changed()}setVerb(t){if(!this.selected)return;this.verb=t,this.readMode=!1;const e=this.orders.units[this.selected];t==="hold"?this.orders.units[this.selected]={do:"hold",to:null}:e?.to&&(t!=="raid"||this.match.sites[e.to].owner===1)&&(this.orders.units[this.selected]={do:t,to:e.to}),this.changed()}toggleRead(){this.readMode=!this.readMode,this.changed()}changed(){this.hud.refresh(),this.drawOrders()}menu(){this.openMenu()}enemyLine(){const t=this.enemy;return t?.done?"Karst has sealed its orders":t?.model?`${t.model} is planning`:"Karst is planning"}radio(){return this.enemy?.done?.radio??""}waitLine(){const t=this.enemy;if(!t)return"";const e=Math.floor((Date.now()-t.began)/1e3),n=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;return t.tokens?`${n}, ${t.tokens} tokens ${t.musing?"of thinking":"written"}${t.attempt>1?", second try":""}`:`${n}, waiting for its first word`}clickSite(t){if(this.phase!=="plan"||this.overlay)return;if(this.readMode)return this.orders.read=this.orders.read===t?null:t,this.readMode=!1,this.changed();if(!this.selected)return;let e=this.verb==="hold"?"move":this.verb;e==="raid"&&(this.match.sites[t].owner!==1||t===Gn[1])&&(e="move"),this.verb=e,this.orders.units[this.selected]={do:e,to:t},this.changed()}clickUnit(t){if(this.phase==="plan"){const e=this.match.units.find(n=>n.id===t);e&&e.side===0&&!e.fixed?this.select(t):e&&this.clickSite(zs(e.x,e.z).site.id)}else this.phase==="battle"&&(this.setAuto(!1),this.follow=t)}follow=null;ray=new Qd;clickGround(t){if(this.phase!=="plan"||this.rig.moved>6||t.button!==0||this.overlay)return;this.ray.setFromCamera(new At(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight)*2+1),this.stage.camera);const e=this.field.ground.terrain,n=this.ray.ray.origin.clone(),s=this.ray.ray.direction;for(let r=0;r<900;r++)if(n.addScaledVector(s,4),Math.abs(n.x)<800&&Math.abs(n.z)<800&&n.y<e.at(n.x,n.z)){const a=Ye(this.match,0).map(l=>({x:l,d:Math.hypot(l.x-n.x,l.z-n.z)})).sort((l,c)=>l.d-c.d)[0];if(a&&a.d<14)return this.select(a.x.id);const o=zs(n.x,n.z);o.dist<75&&this.clickSite(o.site.id);return}}drawOrders(){if(this.phase!=="plan")return;const t=this.field.supplyRibbons(this.match);for(const s of Ye(this.match,0)){const r=this.route(s.id);if(!r)continue;const a=s.id===this.selected;t.push({points:[[s.x,s.z],...r.path],color:Cs[0],width:a?3:2,dash:this.orders.units[s.id].do==="sneak"?9:22,arrow:!0,alpha:a?.95:.6})}this.field.setRibbons(t);const e=[],n=this.match.units.find(s=>s.id===this.selected);if(n&&e.push({x:n.x,z:n.z,r:13,color:Cs[0],alpha:.95}),this.orders.read){const s=Me(this.orders.read);e.push({x:s.x,z:s.z,r:62,color:Cs[1],alpha:.9,width:2},{x:s.x,z:s.z,r:cu,color:Cs[1],alpha:.4,dash:20})}if(this.hover&&Bo(this.hover)){const s=Me(this.hover);e.push({x:s.x,z:s.z,r:58,color:15919839,alpha:.7})}this.field.setRings(e),this.field.ground.showLand(Object.fromEntries(qt.map(s=>[s.id,this.match.sites[s.id].owner])));for(const s of qt)this.tags.setNote(s.id,this.match.sites[s.id].wrecked>0?"sabotaged":""),this.tags.setTip(s.id,Gv(this.match,s.id));this.showSight()}showSight(){const t=this.match.units.find(e=>e.id===this.selected);if(!this.sightOn||!t||this.phase!=="plan")return this.field.ground.showSight(null);this.field.ground.showSight({x:t.x,z:t.z,eye:5,range:Jr(this.match.dust[this.match.turn-1]??0)})}busy=!1;async execute(){if(!(this.phase!=="plan"||this.busy||!this.enemy)){this.busy=!0;try{const t=this.enemy;if(!t.done&&t.model){let n=!1;this.open(c_({model:t.model,status:()=>this.waitLine(),giveUp:()=>t.stop.abort(),back:()=>{n=!0,this.close()}}));const s=this.overlay;for(;!t.done&&!n&&this.overlay===s;)await Promise.race([t.promise,new Promise(r=>setTimeout(r,150))]);if(this.overlay===s&&this.close(),!t.done)return}const e=await t.promise;if(this.phase!=="plan"||this.enemy!==t)return;this.ownersBefore=Object.fromEntries(Object.entries(this.match.sites).map(([n,s])=>[n,s.owner])),this.report=Cv(this.match,[this.orders,e.orders]),this.planView=this.rig.view,this.history.push(this.report),this.minds.push(e),this.memory.radio.push({turn:this.report.turn,from:"me",text:e.radio}),h_(this.memory,this.report,1),this.save(),this.startBattle()}finally{this.busy=!1}}}startBattle(){this.phase="battle",this.clearUi(),this.field.setRibbons([]),this.field.setRings([]),this.field.ground.showSight(null),this.field.ground.showLand(null),this.rig.enabled=!0,this.auto=!0,this.follow=null,this.director.reset(),this.field.startBattle(this.report,this.ownersBefore);const t=N("header",{class:"top"});Zo(t,{...this.match,turn:this.report.turn,sides:this.match.sides.map((e,n)=>({...e,claim:e.claim-this.report.claimGain[n]}))},()=>this.openMenu()),En.append(t),this.battleView=new Xv({field:this.field,auto:!0,setAuto:e=>this.setAuto(e),finish:()=>this.showReport(),watched:()=>this.watched()}),this.battleView.mount(En)}watched(){const t=this.auto?this.director.watching:this.follow??this.director.watching,e=t?this.field.units.get(t):null;return e&&e.hp>0&&this.field.isVisible(e)?e:null}setAuto(t){this.auto=t,t&&(this.director.reset(),this.follow=null),this.battleView&&(this.battleView.host.auto=t,this.battleView.refresh())}showReport(){if(this.phase!=="battle")return;this.phase="report",this.field.playing=!1,this.clearUi(),this.field.seek(this.report.battle.duration),this.field.keepWrecks(),this.tags.hidden=!0;const t=N("header",{class:"top"});Zo(t,this.match,()=>this.openMenu()),En.append(t,t_(this.match,this.report,{next:()=>this.match.winner!==null?this.showEnd():this.planPhase(),again:()=>this.replay(),mind:o_(this.report,this.minds[this.minds.length-1],()=>this.openMind())})),this.match.winner===null&&this.startEnemy(),this.focusFirst()}replay(){this.tags.hidden=!1,this.startBattle()}showEnd(){this.phase="end",this.clearUi(),this.tags.hidden=!0;const t=this.match.winner;if(this.match.reason==="ascent"&&t!=="draw"&&t!==null){const e=Me(Gn[t]);this.field.startLaunch(t),this.rig.go({x:e.x,z:e.z,dist:260,pitch:.16,yaw:2.4},!0)}else{const e=Me(Gn[t===1?1:0]);this.rig.go({x:e.x,z:e.z,dist:190,pitch:.2,yaw:2.36+(t===1?.5:0)},!0)}En.append(e_(this.match,this.history,{fresh:()=>this.newMatch(),title:()=>this.title(),again:()=>this.replay(),mind:()=>this.openMind()})),this.focusFirst()}focusFirst(){En.querySelector(".sheet .btn.go")?.focus({preventScroll:!0})}open(t){this.overlay?.remove(),this.overlay=t,En.append(t),t.querySelector(".btn.go")?.focus({preventScroll:!0})}close=()=>{this.overlay?.remove(),this.overlay=null,oe.showStats?En.append(this.statsBox):this.statsBox.remove()};openHelp(){this.open(Kv(this.close))}openMind(){this.open(l_(this.minds,this.history,this.close))}openMenu(){this.field.playing=!1,this.open(Zv({close:this.close,quit:()=>this.title(),help:()=>this.openHelp(),mind:this.minds.length?()=>this.openMind():null,quality:t=>this.setQuality(t)}))}key(t){if(!(t.target?.closest?.("input,select,textarea")&&t.key!=="Escape")){if(t.key==="Escape"){this.overlay?this.close():this.readMode?this.toggleRead():this.phase!=="title"&&this.openMenu();return}if(!(this.overlay||t.ctrlKey||t.metaKey||t.altKey))if(this.phase==="plan"){const e=Ye(this.match,0);if(t.key==="Tab"&&!t.target?.closest?.("button")){const n=e.findIndex(s=>s.id===this.selected);this.select(e[(n+(t.shiftKey?e.length-1:1))%e.length]?.id??null)}else if(/^[1-5]$/.test(t.key))this.setVerb(yi[+t.key-1]);else if(t.key==="r")this.toggleRead();else if(t.key==="c")this.rig.go(this.overview());else if(t.key==="v")this.sightOn=!this.sightOn,this.showSight();else if(t.key==="Enter"&&!t.target?.closest?.("button"))this.execute();else return;t.preventDefault()}else this.phase==="battle"&&t.key===" "&&(t.preventDefault(),this.battleView?.toggle())}}targetFps(){return document.hidden?1:this.fpsCap?this.fpsCap:this.thinking&&this.phase!=="battle"?performance.now()-this.rig.lastInput<700?24:8:this.stage.settings.fps}frame(t){requestAnimationFrame(r=>this.frame(r));const e=this.targetFps();if(t-this.lastDraw<1e3/e-3)return;const n=t-this.last;this.last=this.lastDraw=t;const s=Math.min(.25,Math.max(0,n/1e3));this.step(s),e>=60&&n<400&&this.stage.adapt(n)}step(t){if((this.phase==="title"||this.phase==="end")&&this.rig.go({yaw:this.rig.view.yaw+t*.006}),this.phase==="battle"){if(this.auto)this.director.update(this.field.playing?t*this.field.speed:0);else if(this.follow){const e=this.field.units.get(this.follow);e&&this.rig.go({x:e.x,z:e.z})}}if(this.field.update(t),this.rig.update(t),this.stage.sky.position.copy(this.stage.camera.position),this.stage.aimShadow(this.rig.target,Math.max(60,Math.min(420,this.rig.dist*.75))),this.stage.camera.updateMatrixWorld(),this.tags.update(this.stage.camera,this.phase==="plan"?this.selected:null,this.hover,this.ghosts()),this.battleView?.update(),this.stage.render(),this.frames++,oe.showStats){const e=this.stage.memory(),n=this.stage.stats;this.statsBox.textContent=`video memory  ~${ne(e.total)} MB
triangles     ${ne(n.triangles)}
draw calls    ${n.calls}
resolution    ${Math.round(this.stage.scale*100)}%
frame         ${n.ms.toFixed(1)} ms`}}none=new Set;ghosts(){if(this.phase!=="plan")return this.none;const t=new Set;for(const e of Object.values(this.match.sides[0].intel))e.turn<this.match.turn-1&&t.add(e.id);return t}}window.redline=new E_;
