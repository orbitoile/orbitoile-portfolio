(()=>{var Wc=0,ul=1,Xc=2;var tr=1,qc=2,es=3,si=0,Xe=1,tn=2,Si=0,ns=1,dl=2,fl=3,pl=4,Yc=5;var bi=100,Zc=101,Jc=102,$c=103,Kc=104,Qc=200,jc=201,th=202,eh=203,ml=204,gl=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,Jr=0,$r=1,Kr=2,Wi=3,Qr=4,jr=5,ta=6,ea=7,_l=0,uh=1,dh=2,Pn=0,xl=1,vl=2,yl=3,Ml=4,Sl=5,bl=6,Al=7;var Tl=300,Wn=301,ri=302,er=303,nr=304,na=1e3,Tn=1001,ia=1002,Ee=1003,Ua=1004;var wl=1005;var Fe=1006,fh=1007;var Ai=1008;var en=1009,El=1010,Rl=1011,is=1012,Fa=1013,gn=1014,ln=1015,_n=1016,Oa=1017,Ba=1018,Ti=1020,Cl=35902,Il=35899,Pl=1021,Ll=1022,xn=1023,Rn=1026,Ln=1027,Dl=1028,za=1029,ai=1030,ka=1031;var Va=1033,ir=33776,sr=33777,rr=33778,ar=33779,Ga=35840,Ha=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,Ja=37488,$a=37489,or=37490,Ka=37491,Qa=37808,ja=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,_o=36284,lr=36285,xo=36286;var As=2300,sa=2301,qr=2302,tl=2303,el=2400,nl=2401,il=2402;var ph=3200;var Nl=0,mh=1,Xn="",$e="srgb",_i="srgb-linear",Ts="linear",_e="srgb";var Yr=7680;var gh=519,_h=512,xh=513,vh=514,Ul=515,yh=516,Mh=517,Fl=518,Ol=519,Sh=35044;var Bl="300 es",an=2e3,ws=2001;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Eu.Float16Array=Float16Array);function Ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){let i=Xi("canvas");return i.style.display="block",i}var uc={},qi=null;function zl(...i){let t="THREE."+i.shift();qi?qi("log",t,...i):console.log(t,...i)}function Ah(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Ah(i);let t="THREE."+i.shift();if(qi)qi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Ah(i);let t="THREE."+i.shift();if(qi)qi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wn(...i){let t=i.join(" ");t in uc||(uc[t]=!0,$t(...i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wh={[Jr]:Jr,[Kr]:ta,[Qr]:Qr,[Wi]:jr,[$r]:$r,[ta]:Kr,[ea]:ea,[jr]:Wi},Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,ra=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function Co(i,t,e){return(1-e)*i+e*t}function vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ql=class ql{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ql.prototype.isVector2=!0;var At=ql,In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+f*y;m<0&&(u=-u,p=-p,_=-_,y=-y,m=-m);let d=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);d=Math.sin(d*M)/w,o=Math.sin(o*M)/w,l=l*d+u*o,c=c*d+p*o,h=h*d+_*o,f=f*d+y*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+_*o,f=f*d+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*p-c*u,t[e+1]=l*_+h*u+c*f-o*p,t[e+2]=c*_+h*p+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yl=class Yl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yl.prototype.isVector3=!0;var N=Yl,Io=new N,dc=new In,Zl=class Zl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],y=s[0],m=s[3],d=s[6],M=s[1],w=s[4],S=s[7],R=s[2],T=s[5],g=s[8];return r[0]=a*y+o*M+l*R,r[3]=a*m+o*w+l*T,r[6]=a*d+o*S+l*g,r[1]=c*y+h*M+f*R,r[4]=c*m+h*w+f*T,r[7]=c*d+h*S+f*g,r[2]=u*y+p*M+_*R,r[5]=u*m+p*w+_*T,r[8]=u*d+p*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=e*f+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(t,e)),this}rotate(t){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zl.prototype.isMatrix3=!0;var Xt=Zl,Po=new Xt,fc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var le=Lu();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Xi("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Xi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Du=0,Yi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Nu=0,Do=new N,Ge=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Fe,a=Ai,o=xn,l=en,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ss(),this.name="",this.source=new Yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Tl;Ge.DEFAULT_ANISOTROPY=1;var Jl=class Jl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(p+1)/2,R=(d+1)/2,T=(h+u)/4,g=(f+y)/4,b=(_+m)/4;return w>S&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=g/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jl.prototype.isVector4=!0;var ye=Jl,oa=class extends Cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Na=class Na{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,_,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=_,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,y=c*f;e[0]=u+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Zn.crossVectors(n,Ze),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Zn.crossVectors(n,Ze)),Zn.normalize(),_r.crossVectors(Ze,Zn),s[0]=Zn.x,s[4]=_r.x,s[8]=Ze.x,s[1]=Zn.y,s[5]=_r.y,s[9]=Ze.y,s[2]=Zn.z,s[6]=_r.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],y=n[6],m=n[10],d=n[14],M=n[3],w=n[7],S=n[11],R=n[15],T=s[0],g=s[4],b=s[8],O=s[12],C=s[1],F=s[5],Y=s[9],D=s[13],H=s[2],X=s[6],j=s[10],G=s[14],it=s[3],q=s[7],et=s[11],gt=s[15];return r[0]=a*T+o*C+l*H+c*it,r[4]=a*g+o*F+l*X+c*q,r[8]=a*b+o*Y+l*j+c*et,r[12]=a*O+o*D+l*G+c*gt,r[1]=h*T+f*C+u*H+p*it,r[5]=h*g+f*F+u*X+p*q,r[9]=h*b+f*Y+u*j+p*et,r[13]=h*O+f*D+u*G+p*gt,r[2]=_*T+y*C+m*H+d*it,r[6]=_*g+y*F+m*X+d*q,r[10]=_*b+y*Y+m*j+d*et,r[14]=_*O+y*D+m*G+d*gt,r[3]=M*T+w*C+S*H+R*it,r[7]=M*g+w*F+S*X+R*q,r[11]=M*b+w*Y+S*j+R*et,r[15]=M*O+w*D+S*G+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],y=t[7],m=t[11],d=t[15],M=l*p-c*u,w=o*p-c*f,S=o*u-l*f,R=a*p-c*h,T=a*u-l*h,g=a*f-o*h;return e*(y*M-m*w+d*S)-n*(_*M-m*R+d*T)+s*(_*w-y*R+d*g)-r*(_*S-y*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],y=t[13],m=t[14],d=t[15],M=e*o-n*a,w=e*l-s*a,S=e*c-r*a,R=n*l-s*o,T=n*c-r*o,g=s*c-r*l,b=h*y-f*_,O=h*m-u*_,C=h*d-p*_,F=f*m-u*y,Y=f*d-p*y,D=u*d-p*m,H=M*D-w*Y+S*F+R*C-T*O+g*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=(o*D-l*Y+c*F)*X,t[1]=(s*Y-n*D-r*F)*X,t[2]=(y*g-m*T+d*R)*X,t[3]=(u*T-f*g-p*R)*X,t[4]=(l*C-a*D-c*O)*X,t[5]=(e*D-s*C+r*O)*X,t[6]=(m*S-_*g-d*w)*X,t[7]=(h*g-u*S+p*w)*X,t[8]=(a*Y-o*C+c*b)*X,t[9]=(n*C-e*Y-r*b)*X,t[10]=(_*T-y*S+d*M)*X,t[11]=(f*S-h*T-p*M)*X,t[12]=(o*O-a*F-l*b)*X,t[13]=(e*F-n*O+s*b)*X,t[14]=(y*w-_*R-m*M)*X,t[15]=(h*R-f*w+u*M)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,_=r*f,y=a*h,m=a*f,d=o*f,M=l*c,w=l*h,S=l*f,R=n.x,T=n.y,g=n.z;return s[0]=(1-(y+d))*R,s[1]=(p+S)*R,s[2]=(_-w)*R,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(u+d))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(_+w)*g,s[9]=(m-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ii.set(s[0],s[1],s[2]).length(),o=Ii.set(s[4],s[5],s[6]).length(),l=Ii.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,f=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=an,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===an)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ws)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=an,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===an)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===ws)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Na.prototype.isMatrix4=!0;var he=Na,Ii=new N,cn=new he,Uu=new N(0,0,0),Fu=new N(1,1,1),Zn=new N,_r=new N,Ze=new N,mc=new he,gc=new In,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,_c=new N,Pi=new In,On=new he,xr=new N,_s=new N,Bu=new N,zu=new In,xc=new N(1,0,0),vc=new N(0,1,0),yc=new N(0,0,1),Mc={type:"added"},ku={type:"removed"},Li={type:"childadded",child:null},No={type:"childremoved",child:null},Uo=!0,Fo=!0,pn=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Qn,n=new In,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Xt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(_s,xr,this.up):On.lookAt(xr,_s,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(On),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Li.child=t,this.dispatchEvent(Li),Li.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=t}};pn.DEFAULT_UP=new N(0,1,0);var En=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Cu(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return le.workingToColorSpace(Ve.copy(this),t),Math.round(re(Ve.r*255,0,255))*65536+Math.round(re(Ve.g*255,0,255))*256+Math.round(re(Ve.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=$e){le.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(ui),hn.s===0&&(hn.h=ui.h),ui.s===0&&(ui.h=hn.h);let n=Co(hn.h,ui.h,e),s=Co(hn.s,ui.s,e),r=Co(hn.l,ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ue;ue.NAMES=Eh;var Cs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},un=new N,Bn=new N,Bo=new N,zn=new N,Di=new N,Ni=new N,Sc=new N,zo=new N,ko=new N,Vo=new N,Go=new ye,Ho=new ye,Wo=new ye,Is=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Bn.subVectors(n,e),Bo.subVectors(t,e);let a=un.dot(un),o=un.dot(Bn),l=un.dot(Bo),c=Bn.dot(Bn),h=Bn.dot(Bo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Go.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Bn.subVectors(t,e),un.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),un.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Di.subVectors(s,n),Ni.subVectors(r,n),zo.subVectors(t,n);let l=Di.dot(zo),c=Ni.dot(zo);if(l<=0&&c<=0)return e.copy(n);ko.subVectors(t,s);let h=Di.dot(ko),f=Ni.dot(ko);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);Vo.subVectors(t,r);let p=Di.dot(Vo),_=Ni.dot(Vo);if(_>=0&&p<=_)return e.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ni,o);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return Sc.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(Sc,o);let d=1/(m+y+u);return a=y*d,o=u*d,e.copy(n).addScaledVector(Di,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xs),yr.subVectors(this.max,xs),Ui.subVectors(t.a,xs),Fi.subVectors(t.b,xs),Oi.subVectors(t.c,xs),!Xo(Gu,Ui,Fi,Oi,yr)))return!1;Jn.subVectors(Fi,Ui),$n.subVectors(Oi,Fi),di.subVectors(Ui,Oi);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-di.z,di.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return Xo(e,Ui,Fi,Oi,yr)?(Mr.crossVectors(Jn,$n),e=[Mr.x,Mr.y,Mr.z],Xo(e,Ui,Fi,Oi,yr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new N,new N,new N,new N,new N,new N,new N,new N],dn=new N,vr=new jn,Ui=new N,Fi=new N,Oi=new N,Jn=new N,$n=new N,di=new N,xs=new N,yr=new N,Mr=new N,fi=new N,Gu=[1,0,0,0,1,0,0,0,1];function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new N,Sr=new At,Hu=0,we=class extends Cn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Iu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.array)}};var Ps=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=new jn,vs=new N,qo=new N,xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(qo)),this.expandByPoint(vs.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xu=0,rn=new he,Yo=new pn,Bi=new N,Je=new jn,ys=new jn,bn=new N,br=new N,Ar=new N,Oe=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,Je.min),Ar.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(Je.min,ys.min),Ar.addVectors(Je.max,ys.max),Je.expandByPoint(br),Je.expandByPoint(Ar)):(Je.expandByPoint(ys.min),Je.expandByPoint(ys.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(t,c),bn.add(Bi)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new N,l[O]=new N;let h=new N,f=new N,u=new N,p=new At,_=new At,y=new At,m=new N,d=new N;function M(O,C,F){c[O]=c[C]=c[F]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),p.fromBufferAttribute(r,O),_.fromBufferAttribute(r,C),y.fromBufferAttribute(r,F),f.sub(h),u.sub(h),_.sub(p),y.sub(p);let Y=1/(_.x*y.y-y.x*_.y);isFinite(Y)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(Y),d.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(Y),o[O].add(m),o[C].add(m),o[F].add(m),l[O].add(d),l[C].add(d),l[F].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let O=0,C=w.length;O<C;++O){let F=w[O],Y=F.start,D=F.count;for(let H=Y,X=Math.min(t.count,Y+D);H<X;H+=3)M(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let S=new N,R=new N,T=new N,g=new N;function b(O){T.fromBufferAttribute(s,O),g.copy(T);let C=o[O];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,C);let Y=R.dot(l[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,Y)}for(let O=0,C=n.count;O<C;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let d=0;d<h;d++)u[_++]=c[p++]}return new we(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zo=new N,qu=new N,Yu=new Xt,fn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zo.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,ti=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=ns,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vn=new N,Jo=new N,Tr=new N,wr=new N,Ds=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jo.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),wr.copy(this.origin).sub(Jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=wr.dot(this.direction),l=-wr.dot(Tr),c=wr.lengthSq(),h=Math.abs(1-a*a),f,u,p,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let y=1/h;f*=y,u*=y,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jo).addScaledVector(Tr,u),p}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,d=n.x-a.x,M=n.y-a.y,w=n.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(h),g,b,O,C,F,Y,D,H,X,j,G,it;if(S>=R&&S>=T?(O=l,Y=f,X=_,it=d,l>=0?(g=c,b=h,C=u,F=p,D=y,H=m,j=M,G=w):(g=h,b=c,C=p,F=u,D=m,H=y,j=w,G=M)):R>=T?(O=c,Y=u,X=y,it=M,c>=0?(g=h,b=l,C=p,F=f,D=m,H=_,j=w,G=d):(g=l,b=h,C=f,F=p,D=_,H=m,j=d,G=w)):(O=h,Y=p,X=m,it=w,h>=0?(g=l,b=c,C=f,F=u,D=_,H=y,j=d,G=M):(g=c,b=l,C=u,F=f,D=y,H=_,j=M,G=d)),O===0)return null;let q=g/O,et=b/O,gt=1/O,Rt=C-q*Y,Qt=F-et*Y,$=D-q*X,Tt=H-et*X,Ct=j-q*it,Ft=G-et*it,bt=Ct*Tt-Ft*$,Ot=Rt*Ft-Qt*Ct,xe=$*Qt-Tt*Rt;if(s){if(bt<0||Ot<0||xe<0)return null}else if((bt<0||Ot<0||xe<0)&&(bt>0||Ot>0||xe>0))return null;let kt=bt+Ot+xe;if(kt===0)return null;let zt=gt*(bt*Y+Ot*X+xe*it);return(kt>0?zt<0:zt>0)?null:this.at(zt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ca=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bc=new he,pi=new Ds,Er=new xi,Ac=new N,Rr=new N,Cr=new N,Ir=new N,Tc=new N,wc=new N,Ec=new N,Pr=new At,Lr=new At,Dr=new At,$o=new ye,Nr=new ye,Rc=new N,Ur=new N,De=class extends pn{constructor(t=new Oe,e=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Nr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&($o.fromBufferAttribute(a[c],e),o?Nr.addScaledVector($o,f):Nr.addScaledVector($o.sub(n),f))}n.add(Nr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(Er.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Er,Ac)===null||pi.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(bc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],d=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,R=w;S<R;S+=3){let T=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=Fr(this,d,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){let M=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Fr(this,a,t,n,c,h,f,M,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],d=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,R=w;S<R;S+=3){let T=S,g=S+1,b=S+2;s=Fr(this,d,t,n,c,h,f,T,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,d=y;m<d;m+=3){let M=m,w=m+1,S=m+2;s=Fr(this,a,t,n,c,h,f,M,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ju(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ur);return c<e.near||c>e.far?null:{distance:c,point:Ur.clone(),object:i}}function Fr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Rr),i.getVertexAttribute("position",l,Cr),i.getVertexAttribute("position",c,Ir);let h=Ju(i,t,e,n,Rr,Cr,Ir,Rc);if(h){let f=new N;Is.getBarycoord(Rc,Rr,Cr,Ir,f),s&&(i.getVertexAttribute("uv",o,Pr),i.getVertexAttribute("uv",l,Lr),i.getVertexAttribute("uv",c,Dr),h.uv=new At().addScaledVector(Pr,f.x).addScaledVector(Lr,f.y).addScaledVector(Dr,f.z)),r&&(i.getVertexAttribute("uv1",o,Pr),i.getVertexAttribute("uv1",l,Lr),i.getVertexAttribute("uv1",c,Dr),h.uv1=new At().addScaledVector(Pr,f.x).addScaledVector(Lr,f.y).addScaledVector(Dr,f.z)),a&&(i.getVertexAttribute("normal",o,Tc),i.getVertexAttribute("normal",l,wc),i.getVertexAttribute("normal",c,Ec),h.normal=new N().addScaledVector(Tc,f.x).addScaledVector(wc,f.y).addScaledVector(Ec,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Is.getNormal(Rr,Cr,Ir,u.normal),h.face=u,h.barycoord=f}return h}var ha=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,h=Ee,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mi=new xi,$u=new At(.5,.5),Or=new N,vi=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],y=r[9],m=r[10],d=r[11],M=r[12],w=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,d-_,R-M).normalize(),s[1].setComponents(c+a,p+h,d+_,R+M).normalize(),s[2].setComponents(c+o,p+f,d+y,R+w).normalize(),s[3].setComponents(c-o,p-f,d-y,R-w).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,d-m,R-S).normalize();else if(s[4].setComponents(c-l,p-u,d-m,R-S).normalize(),e===an)s[5].setComponents(c+l,p+u,d+m,R+S).normalize();else if(e===ws)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=$u.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new he,ua=class i{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var da=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new he,sl=new Ds,Br=new xi,zr=new N,yi=class extends pn{constructor(t=new Oe,e=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Ic.copy(s).invert(),sl.copy(t.ray).applyMatrix4(Ic);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,y=p;_<y;_++){let m=c.getX(_);zr.fromBufferAttribute(f,m),Pc(zr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=u,y=p;_<y;_++)zr.fromBufferAttribute(f,_),Pc(zr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pc(i,t,e,n,s,r,a){let o=sl.distanceSqToPoint(i);if(o<e){let l=new N;sl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Us=class extends Ge{constructor(t=[],e=Wn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Ge{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends Ge{constructor(t,e,n=gn,s,r,a,o=Ee,l=Ee,c,h=Rn,f=1){if(h!==Rn&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Os=class extends Hn{constructor(t,e=gn,n=Wn,s,r,a=Ee,o=Ee,l,c=Rn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bs=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ji=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function _(y,m,d,M,w,S,R,T,g,b,O){let C=S/g,F=R/b,Y=S/2,D=R/2,H=T/2,X=g+1,j=b+1,G=0,it=0,q=new N;for(let et=0;et<j;et++){let gt=et*F-D;for(let Rt=0;Rt<X;Rt++){let Qt=Rt*C-Y;q[y]=Qt*M,q[m]=gt*w,q[d]=H,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[d]=T>0?1:-1,h.push(q.x,q.y,q.z),f.push(Rt/g),f.push(1-et/b),G+=1}}for(let et=0;et<b;et++)for(let gt=0;gt<g;gt++){let Rt=u+gt+X*et,Qt=u+gt+X*(et+1),$=u+(gt+1)+X*(et+1),Tt=u+(gt+1)+X*et;l.push(Rt,Qt,Tt),l.push(Qt,$,Tt),it+=6}o.addGroup(p,it,O),p+=it,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new At:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new he;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$i=class extends Qe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fa=class extends $i{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lc=new N,Dc=new N,Ko=new Vl,Qo=new Vl,jo=new Vl,pa=class extends Qe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),c=Dc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Ko.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,y,m),Qo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,y,m),jo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Qo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ko.calc(l),Qo.calc(l),jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Ku(i,t){let e=1-i;return e*e*t}function Qu(i,t){return 2*(1-i)*i*t}function ju(i,t){return i*i*t}function Ss(i,t,e,n){return Ku(i,t)+Qu(i,e)+ju(i,n)}function td(i,t){let e=1-i;return e*e*e*t}function ed(i,t){let e=1-i;return 3*e*e*i*t}function nd(i,t){return 3*(1-i)*i*i*t}function id(i,t){return i*i*i*t}function bs(i,t,e,n,s){return td(i,t)+ed(i,e)+nd(i,n)+id(i,s)}var zs=class extends Qe{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Qe{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y),bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ks=class extends Qe{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Qe{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vs=class extends Qe{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Qe{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y),Ss(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gs=class extends Qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Nc(o,l.x,c.x,h.x,f.x),Nc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:pa,CubicBezierCurve:zs,CubicBezierCurve3:ma,EllipseCurve:$i,LineCurve:ks,LineCurve3:ga,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:_a,SplineCurve:Gs}),xa=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hs=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ks(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vs(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new zs(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $i(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ki=class extends Hs{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hs().fromJSON(s))}return this}};function sd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=i[u],_=i[u+1];p<o&&(o=p),_<l&&(l=_),p>h&&(h=p),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ws(r,a,e,o,l,c,0),a}function Rh(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Uc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Uc(a/n|0,i[a],i[a+1],r);return r&&Qi(r,r.next)&&(qs(r),r=r.next),r}function Mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qi(e,e.next)||Te(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ws(i,t,e,n,s,r,a){if(!i)return;!a&&r&&pd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ad(i,n,s,r):rd(i)){t.push(l.i,i.i,c.i),qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=od(Mi(i),t),Ws(i,t,e,n,s,r,2)):a===2&&ld(i,t,e,n,s,r):Ws(Mi(i),t,e,n,s,r,1);break}}}function rd(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=p&&Ms(s,o,r,l,a,c,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function ad(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),_=Math.min(h,f,u),y=Math.max(o,l,c),m=Math.max(h,f,u),d=al(p,_,t,e,n),M=al(y,m,t,e,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=d&&S&&S.z<=M;){if(w.x>=p&&w.x<=y&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&Ms(o,h,l,f,c,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=p&&S.x<=y&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Ms(o,h,l,f,c,u,S.x,S.y)&&Te(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=d;){if(w.x>=p&&w.x<=y&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&Ms(o,h,l,f,c,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=y&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Ms(o,h,l,f,c,u,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function od(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qi(n,s)&&Ih(n,e,e.next,s)&&Xs(n,s)&&Xs(s,n)&&(t.push(n.i,e.i,s.i),qs(e),qs(e.next),e=i=s),e=e.next}while(e!==i);return Mi(e)}function ld(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_d(a,o)){let l=Ph(a,o);a=Mi(a,a.next),l=Mi(l,l.next),Ws(a,t,e,n,s,r,0),Ws(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gd(c))}s.sort(hd);for(let r=0;r<s.length;r++)e=ud(s[r],e);return e}function hd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ud(i,t){let e=dd(i,t);if(!e)return t;let n=Ph(e,i);return Mi(n,n.next),Mi(e,e.next)}function dd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qi(i,e))return e;do{if(Qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ch(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Xs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&fd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function fd(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function pd(i,t,e,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,md(s)}function md(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ch(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ms(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ch(i,t,e,n,s,r,a,o)}function _d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xd(i,t)&&(Xs(i,t)&&Xs(t,i)&&vd(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Qi(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qi(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){let s=Vr(Te(i,t,e)),r=Vr(Te(i,t,n)),a=Vr(Te(e,n,i)),o=Vr(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&kr(i,e,t)||r===0&&kr(i,n,t)||a===0&&kr(e,i,n)||o===0&&kr(e,t,n))}function kr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vr(i){return i>0?1:i<0?-1:0}function xd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xs(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function vd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ph(i,t){let e=ol(i.i,i.x,i.y),n=ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uc(i,t,e,n){let s=ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ll=class{static triangulate(t,e,n=2){return sd(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fc(t),Oc(n,t);let a=t.length;e.forEach(Fc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Oc(n,e[l]);let o=ll.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ys=class i extends Oe{constructor(t=new Ki([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Md,w,S=!1,R,T,g,b;if(d){w=d.getSpacedPoints(h),S=!0,u=!1;let nt=d.isCatmullRomCurve3?d.closed:!1;R=d.computeFrenetFrames(h,nt),T=new N,g=new N,b=new N}u||(m=0,p=0,_=0,y=0);let O=o.extractPoints(c),C=O.shape,F=O.holes;!gi.isClockWise(C)&&(C=C.reverse());for(let nt=0,_t=F.length;nt<_t;nt++){let ut=F[nt];gi.isClockWise(ut)&&(F[nt]=ut.reverse())}function D(nt){let ut=10000000000000001e-36,Pt=nt[0];for(let xt=1;xt<=nt.length;xt++){let Zt=xt%nt.length,Dt=nt[Zt],jt=Dt.x-Pt.x,se=Dt.y-Pt.y,ce=jt*jt+se*se,P=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Pt.x),Math.abs(Pt.y)),be=ut*P*P;if(ce<=be){nt.splice(Zt,1),xt--;continue}Pt=Dt}}D(C),F.forEach(D);let H=F.length,X=C;for(let nt=0;nt<H;nt++){let _t=F[nt];C=C.concat(_t)}function j(nt,_t,ut){return _t||Yt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(_t,ut)}let G=C.length;function it(nt,_t,ut){let Pt,xt,Zt,Dt=nt.x-_t.x,jt=nt.y-_t.y,se=ut.x-nt.x,ce=ut.y-nt.y,P=Dt*Dt+jt*jt,be=Dt*ce-jt*se;if(Math.abs(be)>Number.EPSILON){let ne=Math.sqrt(P),fe=Math.sqrt(se*se+ce*ce),ft=_t.x-jt/ne,Me=_t.y+Dt/ne,Vt=ut.x-ce/fe,Jt=ut.y+se/fe,A=((Vt-ft)*ce-(Jt-Me)*se)/(Dt*ce-jt*se);Pt=ft+Dt*A-nt.x,xt=Me+jt*A-nt.y;let x=Pt*Pt+xt*xt;if(x<=2)return new At(Pt,xt);Zt=Math.sqrt(x/2)}else{let ne=!1;Dt>Number.EPSILON?se>Number.EPSILON&&(ne=!0):Dt<-Number.EPSILON?se<-Number.EPSILON&&(ne=!0):Math.sign(jt)===Math.sign(ce)&&(ne=!0),ne?(Pt=-jt,xt=Dt,Zt=Math.sqrt(P)):(Pt=Dt,xt=jt,Zt=Math.sqrt(P/2))}return new At(Pt/Zt,xt/Zt)}let q=[];for(let nt=0,_t=X.length,ut=_t-1,Pt=nt+1;nt<_t;nt++,ut++,Pt++)ut===_t&&(ut=0),Pt===_t&&(Pt=0),q[nt]=it(X[nt],X[ut],X[Pt]);let et=[],gt,Rt=q.concat();for(let nt=0,_t=H;nt<_t;nt++){let ut=F[nt];gt=[];for(let Pt=0,xt=ut.length,Zt=xt-1,Dt=Pt+1;Pt<xt;Pt++,Zt++,Dt++)Zt===xt&&(Zt=0),Dt===xt&&(Dt=0),gt[Pt]=it(ut[Pt],ut[Zt],ut[Dt]);et.push(gt),Rt=Rt.concat(gt)}let Qt;if(m===0)Qt=gi.triangulateShape(X,F);else{let nt=[],_t=[];for(let ut=0;ut<m;ut++){let Pt=ut/m,xt=p*Math.cos(Pt*Math.PI/2),Zt=_*Math.sin(Pt*Math.PI/2)+y;for(let Dt=0,jt=X.length;Dt<jt;Dt++){let se=j(X[Dt],q[Dt],Zt);Ot(se.x,se.y,-xt),Pt===0&&nt.push(se)}for(let Dt=0,jt=H;Dt<jt;Dt++){let se=F[Dt];gt=et[Dt];let ce=[];for(let P=0,be=se.length;P<be;P++){let ne=j(se[P],gt[P],Zt);Ot(ne.x,ne.y,-xt),Pt===0&&ce.push(ne)}Pt===0&&_t.push(ce)}}Qt=gi.triangulateShape(nt,_t)}let $=Qt.length,Tt=_+y;for(let nt=0;nt<G;nt++){let _t=u?j(C[nt],Rt[nt],Tt):C[nt];S?(g.copy(R.normals[0]).multiplyScalar(_t.x),T.copy(R.binormals[0]).multiplyScalar(_t.y),b.copy(w[0]).add(g).add(T),Ot(b.x,b.y,b.z)):Ot(_t.x,_t.y,0)}for(let nt=1;nt<=h;nt++)for(let _t=0;_t<G;_t++){let ut=u?j(C[_t],Rt[_t],Tt):C[_t];S?(g.copy(R.normals[nt]).multiplyScalar(ut.x),T.copy(R.binormals[nt]).multiplyScalar(ut.y),b.copy(w[nt]).add(g).add(T),Ot(b.x,b.y,b.z)):Ot(ut.x,ut.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){let _t=nt/m,ut=p*Math.cos(_t*Math.PI/2),Pt=_*Math.sin(_t*Math.PI/2)+y;for(let xt=0,Zt=X.length;xt<Zt;xt++){let Dt=j(X[xt],q[xt],Pt);Ot(Dt.x,Dt.y,f+ut)}for(let xt=0,Zt=F.length;xt<Zt;xt++){let Dt=F[xt];gt=et[xt];for(let jt=0,se=Dt.length;jt<se;jt++){let ce=j(Dt[jt],gt[jt],Pt);S?Ot(ce.x,ce.y+w[h-1].y,w[h-1].x+ut):Ot(ce.x,ce.y,f+ut)}}}Ct(),Ft();function Ct(){let nt=s.length/3;if(u){let _t=0,ut=G*_t;for(let Pt=0;Pt<$;Pt++){let xt=Qt[Pt];xe(xt[2]+ut,xt[1]+ut,xt[0]+ut)}_t=h+m*2,ut=G*_t;for(let Pt=0;Pt<$;Pt++){let xt=Qt[Pt];xe(xt[0]+ut,xt[1]+ut,xt[2]+ut)}}else{for(let _t=0;_t<$;_t++){let ut=Qt[_t];xe(ut[2],ut[1],ut[0])}for(let _t=0;_t<$;_t++){let ut=Qt[_t];xe(ut[0]+G*h,ut[1]+G*h,ut[2]+G*h)}}n.addGroup(nt,s.length/3-nt,0)}function Ft(){let nt=s.length/3,_t=0;bt(X,_t),_t+=X.length;for(let ut=0,Pt=F.length;ut<Pt;ut++){let xt=F[ut];bt(xt,_t),_t+=xt.length}n.addGroup(nt,s.length/3-nt,1)}function bt(nt,_t){let ut=nt.length;for(;--ut>=0;){let Pt=ut,xt=ut-1;xt<0&&(xt=nt.length-1);for(let Zt=0,Dt=h+m*2;Zt<Dt;Zt++){let jt=G*Zt,se=G*(Zt+1),ce=_t+Pt+jt,P=_t+xt+jt,be=_t+xt+se,ne=_t+Pt+se;kt(ce,P,be,ne)}}}function Ot(nt,_t,ut){l.push(nt),l.push(_t),l.push(ut)}function xe(nt,_t,ut){zt(nt),zt(_t),zt(ut);let Pt=s.length/3,xt=M.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);ae(xt[0]),ae(xt[1]),ae(xt[2])}function kt(nt,_t,ut,Pt){zt(nt),zt(_t),zt(Pt),zt(_t),zt(ut),zt(Pt);let xt=s.length/3,Zt=M.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);ae(Zt[0]),ae(Zt[1]),ae(Zt[3]),ae(Zt[1]),ae(Zt[2]),ae(Zt[3])}function zt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function ae(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,t.options)}},Md={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,l),new At(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],_=t[s*3+2],y=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new At(a,1-l),new At(c,1-f),new At(u,1-_),new At(y,1-d)]:[new At(o,1-l),new At(h,1-f),new At(p,1-_),new At(m,1-d)]}};function Sd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],_=[],y=[],m=[];for(let d=0;d<h;d++){let M=d*u-a;for(let w=0;w<c;w++){let S=w*f-r;_.push(S,-M,0),y.push(0,0,1),m.push(w/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let w=M+c*d,S=M+c*(d+1),R=M+1+c*(d+1),T=M+1+c*d;p.push(w,S,T),p.push(S,R,T)}this.setIndex(p),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,p=[],_=[],y=[],m=[];for(let d=0;d<=n;d++){let M=[],w=d/n,S=a+w*o,R=t*Math.cos(S),T=Math.sqrt(t*t-R*R),g=0;d===0&&a===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let O=b/e,C=s+O*r;f.x=-T*Math.cos(C),f.y=R,f.z=T*Math.sin(C),_.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(O+g,1-w),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let w=h[d][M+1],S=h[d][M],R=h[d+1][M],T=h[d+1][M+1];(d!==0||a>0)&&p.push(w,S,T),(d!==n-1||l<Math.PI)&&p.push(S,R,T)}this.setIndex(p),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Js=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,p=new N,_=new N;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let d=0;d<=s;d++){let M=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(M),p.y=(t+e*Math.cos(m))*Math.sin(M),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),f.push(d/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let d=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,S=(s+1)*y+m;l.push(d,M,S),l.push(M,w,S)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bc(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Lh={clone:wi,merge:He},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ya=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-n;break;case il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,l=2*n-e;break;case il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,d=-u*m+2*u*y-u*_,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,w=(-1-p)*m+(1.5+p)*y+.5*_,S=p*m-p*y;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+M*a[c+R]+w*a[l+R]+S*a[f+R];return r}},ba=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Aa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],d=p*u+_*2,M=f[d],w=f[d+1],S=t*u+_*2,R=h[S],T=h[S+1],g=Ed(n,e,M,R,s);r[_]=Dh(g,y,w,T,m)}return r}};function Dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Gr(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case qr:e=this.InterpolantFactoryMethodSmooth;break;case tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Gr(this.settings)&&(zc(this.settings.inTangents,t),zc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Gr(this.settings)&&(kc(this.settings.inTangents,t),kc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ru(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let _=0;_!==n;++_){let y=e[f+_];if(y!==e[u+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=sa;var ni=class extends je{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=As;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="color";var Ea=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Ra=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends je{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=As;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Vc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Vc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ia=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new Ia,ji=class{constructor(t){this.manager=t!==void 0?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,Pa=class extends ji{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ki.get(a);f===void 0&&(f=[],ki.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Xi("img");function l(){h(),e&&e(this);let f=ki.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Zr.remove(`image:${t}`);let u=ki.get(this)||[];for(let p=0;p<u.length;p++){let _=u[p];_.onError&&_.onError(f)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ks=class extends ji{constructor(t){super(t)}load(t,e,n,s){let r=new Ge,a=new Pa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Hr=new N,Wr=new In,An=new N,Qs=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Wr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hr,Wr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Wr,An.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Kn=new N,Gc=new At,Hc=new At,We=class extends Qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Gc,Hc),e.subVectors(Hc,Gc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var La=class extends Qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var js=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vi=-90,Gi=1,ts=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Vi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new We(Vi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new We(Vi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new We(Vi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new We(Vi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new We(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Da=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hl="\\[\\]\\.:\\/",Rd=new RegExp("["+Hl+"]","g"),Wl="[^"+Hl+"]",Cd="[^"+Hl.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",Wl),Pd=/(WCOD+)?/.source.replace("WCOD",Cd),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Nd=new RegExp("^"+Id+Pd+Ld+Dd+"$"),Ud=["material","materials","bones","map"],Xr=["__proto__","constructor","prototype"],cl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(t){let e=Nd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xr.includes(n)||Xr.includes(e.objectIndex)||Xr.includes(s)||Xr.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=cl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P0=new Float32Array(1);var $l=class $l{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};$l.prototype.isMatrix2=!0;var hl=$l;function Xl(i,t,e,n){let s=Fd(n);switch(e){case Pl:return i*t;case Dl:return i*t/s.components*s.byteLength;case za:return i*t/s.components*s.byteLength;case ai:return i*t*2/s.components*s.byteLength;case ka:return i*t*2/s.components*s.byteLength;case Ll:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Va:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case or:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case go:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lr:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case en:case El:return{byteLength:1,components:1};case is:case Rl:case _n:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case gn:case Fa:case ln:return{byteLength:4,components:1};case Cl:case Il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let _=1;_<u.length;_++){let y=u[p],m=u[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,u[p]=m)}u.length=p+1;for(let _=0,y=u.length;_<y;_++){let m=u[_];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cf=`#define PI 3.141592653589793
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
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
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
#endif`,Of=`uniform sampler2D dfgLUT;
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
}`,Bf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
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
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform float backgroundBlurriness;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,ie={alphahash_fragment:zd,alphahash_pars_fragment:kd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:$d,bsdfs:Kd,iridescence_fragment:Qd,bumpmap_pars_fragment:jd,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:of,color_vertex:lf,common:cf,defaultnormal_vertex:hf,displacementmap_pars_vertex:uf,displacementmap_vertex:df,emissivemap_fragment:ff,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:vf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:bf,fog_fragment:Af,fog_pars_fragment:Tf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:If,lights_toon_fragment:Lf,lights_toon_pars_fragment:Df,lights_phong_fragment:Nf,lights_phong_pars_fragment:Uf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:kf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Qf,morphcolor_vertex:jf,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ap,skinbase_vertex:Tp,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Ip,tonemapping_fragment:Pp,tonemapping_pars_fragment:Lp,transmission_fragment:Dp,transmission_pars_fragment:Np,uv_pars_fragment:Up,uv_pars_vertex:Fp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Wp,depth_vert:Xp,depth_frag:qp,distance_vert:Yp,distance_frag:Zp,equirect_vert:Jp,equirect_frag:$p,linedashed_vert:Kp,linedashed_frag:Qp,meshbasic_vert:jp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:xm},ur=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Si});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Fe),new ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},So=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ts(1,10,null),this._boxMesh=new De(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wn||t.mapping===ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bo(i,t,e){return new ur(i,{minFilter:Ai,generateMipmaps:t,type:_n,colorSpace:_i,depthBuffer:e})}function as(i,t,e){return new on({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Xe,blending:Si,depthTest:!1,depthWrite:!1})}function Uh(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fh(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,Oh=256,ym=512,jl=class{constructor(t){this._cubeMapGenerator=new So(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vo(6/r),16),vm),o=Math.min(2*a,Oh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bo(a,!1,!1),n.texture.minFilter=Fe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wn||t.mapping===ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vo(s),Oh),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mm(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Nn={basic:{uniforms:He([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:He([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:He([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:He([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:He([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ue(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:He([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:He([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:He([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:He([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:He([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:He([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:He([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:He([It.lights,It.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Nn.physical={uniforms:He([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var yo={r:0,b:0,g:0},Sm=new he,iu=new Xt;iu.set(-1,0,0,0,1,0,0,0,1);function bm(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,_=null;function y(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Wn||g===ri||g===er||g===nr)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=t.get(T)}return T}function m(R){let T=R.background,g=p.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(R,g));let b=R.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;_===null&&(_=new jl(i)),g.renderTarget=_.fromTexture(T,b,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(R){let T=!1,g=y(R);g===null?w(a,o):g&&g.isColor&&(w(g,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,T){let g=y(T);g&&g.isCubeTexture?(c===void 0&&(c=new De(new Ji(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:wi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iu),c.material.toneMapped=le.getTransfer(g.colorSpace)!==_e,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new De(new mn(2,2),new on({name:"BackgroundMaterial",uniforms:wi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=le.getTransfer(g.colorSpace)!==_e,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,T){R.getRGB(yo,Gl(i)),e.buffers.color.setClear(yo.r,yo.g,yo.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:d,addToRenderList:M,dispose:S}}function Am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,Y,D,H,X){let j=!1,G=f(F,H,D,Y);r!==G&&(r=G,c(r.object)),j=p(F,H,D,X),j&&_(F,H,D,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(F,Y,D,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,Y,D,H){let X=H.wireframe===!0,j=n[Y.id];j===void 0&&(j={},n[Y.id]=j);let G=F.isInstancedMesh===!0?F.id:0,it=j[G];it===void 0&&(it={},j[G]=it);let q=it[D.id];q===void 0&&(q={},it[D.id]=q);let et=q[X];return et===void 0&&(et=u(l()),q[X]=et),et}function u(F){let Y=[],D=[],H=[];for(let X=0;X<e;X++)Y[X]=0,D[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:D,attributeDivisors:H,object:F,attributes:{},index:null}}function p(F,Y,D,H){let X=r.attributes,j=Y.attributes,G=0,it=D.getAttributes();for(let q in it)if(it[q].location>=0){let gt=X[q],Rt=j[q];if(Rt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Rt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Rt=F.instanceColor)),gt===void 0||gt.attribute!==Rt||Rt&&gt.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function _(F,Y,D,H){let X={},j=Y.attributes,G=0,it=D.getAttributes();for(let q in it)if(it[q].location>=0){let gt=j[q];gt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor));let Rt={};Rt.attribute=gt,gt&&gt.data&&(Rt.data=gt.data),X[q]=Rt,G++}r.attributes=X,r.attributesNum=G,r.index=H}function y(){let F=r.newAttributes;for(let Y=0,D=F.length;Y<D;Y++)F[Y]=0}function m(F){d(F,0)}function d(F,Y){let D=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;D[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),X[F]!==Y&&(i.vertexAttribDivisor(F,Y),X[F]=Y)}function M(){let F=r.newAttributes,Y=r.enabledAttributes;for(let D=0,H=Y.length;D<H;D++)Y[D]!==F[D]&&(i.disableVertexAttribArray(D),Y[D]=0)}function w(F,Y,D,H,X,j,G){G===!0?i.vertexAttribIPointer(F,Y,D,X,j):i.vertexAttribPointer(F,Y,D,H,X,j)}function S(F,Y,D,H){y();let X=H.attributes,j=D.getAttributes(),G=Y.defaultAttributeValues;for(let it in j){let q=j[it];if(q.location>=0){let et=X[it];if(et===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let gt=et.normalized,Rt=et.itemSize,Qt=t.get(et);if(Qt===void 0)continue;let $=Qt.buffer,Tt=Qt.type,Ct=Qt.bytesPerElement,Ft=Tt===i.INT||Tt===i.UNSIGNED_INT||et.gpuType===Fa;if(et.isInterleavedBufferAttribute){let bt=et.data,Ot=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,xe=et.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)d(q.location+kt,bt.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<q.locationSize;kt++)m(q.location+kt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let kt=0;kt<q.locationSize;kt++)w(q.location+kt,Rt/q.locationSize,Tt,gt,Ot*Ct,(xe+Rt/q.locationSize*kt)*Ct,Ft)}else{if(et.isInstancedBufferAttribute){for(let bt=0;bt<q.locationSize;bt++)d(q.location+bt,et.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<q.locationSize;bt++)m(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let bt=0;bt<q.locationSize;bt++)w(q.location+bt,Rt/q.locationSize,Tt,gt,Rt*Ct,Rt/q.locationSize*bt*Ct,Ft)}}else if(G!==void 0){let gt=G[it];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(q.location,gt);break;case 3:i.vertexAttrib3fv(q.location,gt);break;case 4:i.vertexAttrib4fv(q.location,gt);break;default:i.vertexAttrib1fv(q.location,gt)}}}}M()}function R(){O();for(let F in n){let Y=n[F];for(let D in Y){let H=Y[D];for(let X in H){let j=H[X];for(let G in j)h(j[G].object),delete j[G];delete H[X]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let Y=n[F.id];for(let D in Y){let H=Y[D];for(let X in H){let j=H[X];for(let G in j)h(j[G].object),delete j[G];delete H[X]}}delete n[F.id]}function g(F){for(let Y in n){let D=n[Y];for(let H in D){let X=D[H];if(X[F.id]===void 0)continue;let j=X[F.id];for(let G in j)h(j[G].object),delete j[G];delete X[F.id]}}}function b(F){for(let Y in n){let D=n[Y],H=F.isInstancedMesh===!0?F.id:0,X=D[H];if(X!==void 0){for(let j in X){let G=X[j];for(let it in G)h(G[it].object),delete G[it];delete X[j]}delete D[H],Object.keys(D).length===0&&delete n[Y]}}}function O(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Tm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==en&&g!==ln&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:R,samples:T}}function Em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,S=d.clippingState||null;l.value=S,S=h(_,u,w,p);for(let R=0;R!==w;++R)S[R]=e[R];d.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let d=p+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,S=p;w!==y;++w,S+=4)a.copy(f[w]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Bh=256,Rm=3,Cm=20,su=256,ru=16,Im=3,Pm=new N,Lm=new ue,Ao=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new So(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Lm));let m=new ts(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bh,vo(t))}_fromTexture(t,e){t.mapping===Wn||t.mapping===ri?this._setSize(t.image.length===0?Bh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bo(t,!1,!1),n=Math.log2(t)-Rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dm(),this._integrationMaterial=Nm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Im)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dm(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${su}u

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
	`)}function Nm(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ru}},`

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
	`)}function Um(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Fm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===er||p===nr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new ur(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===er||p===nr,y=p===Wn||p===ri;if(_||y){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Ao(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return _&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ao(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===er?u.mapping=Wn:p===nr&&(u.mapping=ri),u}function l(u){let p=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Om(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(_){let y=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,w=m.count>=65535?Ls:Ps,S=new w(Math.ceil(M/3)*6,1),R=S.array;if(y!==null){let g=y.array;d=y.version;for(let b=0,O=0;b<M;b+=3){let C=g[b+0],F=g[b+1],Y=g[b+2];R[O++]=C,R[O++]=F,R[O++]=F,R[O++]=Y,R[O++]=Y,R[O++]=C}}else{d=m.version;for(let g=0,b=0;g<M;g+=3){let O=g+0,C=g+1,F=g+2;R[b++]=O,R[b++]=C,R[b++]=C,R[b++]=F,R[b++]=F,R[b++]=O}}S.version=d;let T=r.get(_);T&&t.remove(T),r.set(_,S)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return r.get(_)}function p(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function zm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=o.attributes.position.count*w,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*R*4*f),g=new Es(T,S,R,f);g.type=ln,g.needsUpdate=!0;let b=w*4;for(let C=0;C<f;C++){let F=m[C],Y=d[C],D=M[C],H=S*R*4*C;for(let X=0;X<F.count;X++){let j=X*b;p===!0&&(s.fromBufferAttribute(F,X),T[H+j+0]=s.x,T[H+j+1]=s.y,T[H+j+2]=s.z,T[H+j+3]=0),_===!0&&(s.fromBufferAttribute(Y,X),T[H+j+4]=s.x,T[H+j+5]=s.y,T[H+j+6]=s.z,T[H+j+7]=0),y===!0&&(s.fromBufferAttribute(D,X),T[H+j+8]=s.x,T[H+j+9]=s.y,T[H+j+10]=s.z,T[H+j+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new At(S,R)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Hm={[xl]:"LINEAR_TONE_MAPPING",[vl]:"REINHARD_TONE_MAPPING",[yl]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"};function Wm(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Oe;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,f),p=new La(-1,1,1,-1,0,1),_=null,y=null,m=!1,d,M=null,w=[],S=!1,R=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let b=0;b<w.length;b++){let O=w[b];O.setSize&&O.setSize(T,g)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let g=a.width,b=a.height;w.length>0&&o===null&&(o=new Ke(g,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(g,b,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&w.some(C=>C.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Hn(g,b),r===!0&&(c.format=Ln,c.type=Ti)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let C=0;C<w.length;C++){let F=w[C];F.setSize&&F.setSize(g,b),O&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,g){if(m||T.toneMapping===Pn&&w.length===0)return!1;if(M=g,g!==null){let b=g.width,O=g.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return S===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=d,m=!0;let g=performance.now(),b=(g-R)/1e3;R=g;let O=a,C=o;for(let F=0;F<w.length;F++){let Y=w[F];Y.enabled!==!1&&(Y.render(T,C,O,b),Y.needsSwap!==!1&&(O=C,C=C===o?l:o))}if(_!==T.outputColorSpace||y!==T.toneMapping){_=T.outputColorSpace,y=T.toneMapping,f.defines={},le.getTransfer(_)===_e&&(f.defines.SRGB_TRANSFER="");let F=Hm[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(M),T.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var au=new Ge,ou=new Hn(1,1),lu=new Os(1),cu=new Es,hu=new la,uu=new Us,zh=[],kh=[],Vh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),Ue(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),Ue(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Ue(e,n)}}function Qm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Eo(i){return i.version===0&&(i.compareFunction=Ol,i.needsUpdate=!0),i}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eo(ou):r=au,e.setTexture2D(t||r,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hu,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eo(lu):r=uu,e.setTextureCube(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cu,s)}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function bg(i,t){i.uniform2uiv(this.addr,t)}function Ag(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function wg(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eo(ou):a=au;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hu,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Eo(lu):a=uu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Cg(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cu,r[a])}function Ig(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Ag;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}var tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Wh(i,t){i.seq.push(t),i.map[t.id]=t}function Pg(i,t,e){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),a=Kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wh(e,c===void 0?new tc(o,i,t):new ec(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new nc(o),Wh(e,f)),e=f}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lg=37297,Dg=0;function Ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qh=new Xt;function Ug(i){le._getMatrix(qh,le.workingColorSpace,i);let t=`mat3( ${qh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(i.getShaderSource(t),o)}else return r}function Fg(i,t){let e=Ug(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[xl]:"Linear",[vl]:"Reinhard",[yl]:"Cineon",[Ml]:"ACESFilmic",[bl]:"AgX",[Al]:"Neutral",[Sl]:"Custom"};function Bg(i,t){let e=Og[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new N;function zg(){le.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function Zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(Hg,Wg)}function Wg(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ic(e)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(Xg,qg)}function qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yg={[tr]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return Yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[ri]:"ENVMAP_MODE_REFRACTION"};function $g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[_l]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function Qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$g(e),f=Qg(e),u=kg(e),p=Vg(r),_=s.createProgram(),y,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(y=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=ic(a),a=Zh(a,e),a=Jh(a,e),o=ic(o),o=Zh(o,e),o=Jh(o,e),a=$h(a),o=$h(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=d+y+a,w=d+m+o,S=Xh(s,s.VERTEX_SHADER,M),R=Xh(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(R)||"",H=F.trim(),X=Y.trim(),j=D.trim(),G=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,R);else{let q=Yh(s,S,"vertex"),et=Yh(s,R,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+q+`
`+et)}else H!==""?$t("WebGLProgram: Program Info Log:",H):(X===""||j==="")&&(it=!1);it&&(C.diagnostics={runnable:G,programLog:H,vertexShader:{log:X,prefix:y},fragmentShader:{log:j,prefix:m}})}s.deleteShader(S),s.deleteShader(R),g=new rs(s,_),b=Gg(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,Lg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=R,this}var t0=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rc(t),e.set(t,n)),n}},rc=class{constructor(t){this.id=t0++,this.code=t,this.usedTimes=0}};function e0(i){return i===ai||i===or||i===lr}function n0(i,t,e,n,s,r){let a=new Rs,o=new sc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,O,C,F,Y){let D=C.fog,H=F.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||X,j),it=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&$t("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=et!==void 0?et.length:0,Rt=0;H.morphAttributes.position!==void 0&&(Rt=1),H.morphAttributes.normal!==void 0&&(Rt=2),H.morphAttributes.color!==void 0&&(Rt=3);let Qt,$,Tt,Ct;if(it){let wt=Nn[it];Qt=wt.vertexShader,$=wt.fragmentShader}else{Qt=g.vertexShader,$=g.fragmentShader;let wt=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,wt,ee),Tt=wt.id,Ct=ee.id}let Ft=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ot=F.isInstancedMesh===!0,xe=F.isBatchedMesh===!0,kt=!!g.map,zt=!!g.matcap,ae=!!G,nt=ae&&G.isPMREMTexture===!0,_t=!!g.aoMap,ut=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Zt=!!g.displacementMap,Dt=!!g.emissiveMap,jt=!!g.metalnessMap,se=!!g.roughnessMap,ce=g.anisotropy>0,P=g.clearcoat>0,be=g.diffuseRoughness>0,ne=g.dispersion>0,fe=g.retroreflectivity>0,ft=g.iridescence>0,Me=g.sheen>0,Vt=g.transmission>0,Jt=ce&&!!g.anisotropyMap,A=P&&!!g.clearcoatMap,x=P&&!!g.clearcoatNormalMap,B=P&&!!g.clearcoatRoughnessMap,st=be&&!!g.diffuseRoughnessMap,tt=ft&&!!g.iridescenceMap,dt=ft&&!!g.iridescenceThicknessMap,yt=Me&&!!g.sheenColorMap,Z=Me&&!!g.sheenRoughnessMap,K=!!g.specularMap,pt=!!g.specularColorMap,Lt=!!g.specularIntensityMap,E=Vt&&!!g.transmissionMap,J=Vt&&!!g.thicknessMap,at=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,St=!!g.alphaHash,Ht=!!g.extensions,ot=Pn;g.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=i.toneMapping);let te=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Nt={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:Qt,fragmentShader:$,defines:g.defines,customVertexShaderID:Tt,customFragmentShaderID:Ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:xe,batchingColor:xe&&F._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&F.instanceColor!==null,instancingMorph:Ot&&F.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:zt,envMap:ae,envMapMode:ae&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?te.length-1:null,envMapSize:nt?te[0].width:null,aoMap:_t,lightMap:ut,bumpMap:Pt,normalMap:xt,displacementMap:Zt,emissiveMap:Dt,normalMapObjectSpace:xt&&g.normalMapType===mh,normalMapTangentSpace:xt&&g.normalMapType===Nl,packedNormalMap:xt&&g.normalMapType===Nl&&e0(g.normalMap.format),metalnessMap:jt,roughnessMap:se,anisotropy:ce,anisotropyMap:Jt,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:be,diffuseRoughnessMap:st,dispersion:ne,retroreflection:fe,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:Me,sheenColorMap:yt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:pt,specularIntensityMap:Lt,transmission:Vt,transmissionMap:E,thicknessMap:J,gradientMap:at,opaque:g.transparent===!1&&g.blending===ns&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:St,combine:g.combine,mapUv:kt&&p(g.map.channel),aoMapUv:_t&&p(g.aoMap.channel),lightMapUv:ut&&p(g.lightMap.channel),bumpMapUv:Pt&&p(g.bumpMap.channel),normalMapUv:xt&&p(g.normalMap.channel),displacementMapUv:Zt&&p(g.displacementMap.channel),emissiveMapUv:Dt&&p(g.emissiveMap.channel),metalnessMapUv:jt&&p(g.metalnessMap.channel),roughnessMapUv:se&&p(g.roughnessMap.channel),anisotropyMapUv:Jt&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:pt&&p(g.specularColorMap.channel),specularIntensityMapUv:Lt&&p(g.specularIntensityMap.channel),transmissionMapUv:E&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:ht&&p(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xt||ce),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(kt||ht),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:Dt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===tn,flipSided:g.side===Xe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)b.push(O),b.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(m(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=u[g.type],O;if(b){let C=Nn[b];O=Lh.clone(C.uniforms)}else O=g.uniforms;return O}function w(g,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new jg(i,b,g,s),c.push(O),h.set(b,O)),O}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function i0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,y,m,d){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:d},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=_,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=d),t++,M}function l(u,p,_,y,m,d,M){M.reversedDepth===!0&&(m=-m);let w=o(u,p,_,y,m,d);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,p,_,y,m,d){let M=o(u,p,_,y,m,d);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||s0),n.length>1&&n.sort(p||Qh),s.length>1&&s.sort(p||Qh)}function f(){for(let u=t,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function r0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jh,i.set(n,[a])):s>=r.length?(a=new jh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ue};break;case"SpotLight":e={position:new N,direction:new N,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function o0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l0=0;function c0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h0(i){let t=new a0,e=o0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new he,a=new he;function o(c){let h=0,f=0,u=0,p=0,_=0,y=0,m=0,d=0,M=0,w=0,S=0,R=0,T=0,g=0,b=0,O=0;c.sort(c0);for(let F=0,Y=c.length;F<Y;F++){let D=c[F],H=D.color,X=D.intensity,j=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ai?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*X,f+=H.g*X,u+=H.b*X;else if(D.isSunLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=G;let gt=q.getViewportCount();for(let Rt=0;Rt<gt;Rt++)n.sunShadowMatrix[y+Rt]=q.getMatrix(Rt),n.sunShadowCascade[y+Rt]=q._cascadeData[Rt];y+=gt,_++}n.sun[p]=it,p++}else if(D.isDirectionalLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=it,m++}else if(D.isSpotLight){let it=t.get(D);it.position.setFromMatrixPosition(D.matrixWorld),it.color.copy(H).multiplyScalar(X),it.distance=j,it.coneCos=Math.cos(D.angle),it.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),it.decay=D.decay,n.spot[M]=it;let q=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[M]=q.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=G,g++}M++}else if(D.isRectAreaLight){let it=t.get(D);it.color.copy(H).multiplyScalar(X),it.halfWidth.set(D.width*.5,0,0),it.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=it,w++}else if(D.isPointLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),it.distance=D.distance,it.decay=D.decay,D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,n.pointShadow[d]=et,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=D.shadow.matrix,T++}n.point[d]=it,d++}else if(D.isHemisphereLight){let it=t.get(D);it.skyColor.copy(D.color).multiplyScalar(X),it.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[S]=it,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==d||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==S||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=d,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,C.sunLength=p,C.directionalLength=m,C.pointLength=d,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=S,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=b,n.version=l0++)}function l(c,h){let f=0,u=0,p=0,_=0,y=0,m=0,d=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),u++}else if(S.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),_++}else if(S.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function tu(i){let t=new h0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tu(i),t.set(s,[o])):r>=a.length?(o=new tu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`,p0=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],m0=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],eu=new he,cr=new N,Ql=new N;function g0(i,t,e){let n=new vi,s=new At,r=new At,a=new ye,o=new ya,l=new Ma,c={},h=e.maxTextureSize,f={[si]:Xe,[Xe]:si,[tn]:tn},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:d0,fragmentShader:f0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Oe;_.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let d=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===qc&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Si),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let D=d!==this.type;D&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=T.length;H<X;H++){let j=T[H],G=j.shadow;if(G===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===es){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ke(s.x,s.y,{format:ai,type:_n,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new Hn(s.x,s.y,ln),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Rn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee}else j.isPointLight?(G.map=new ur(s.x),G.map.depthTexture=new Os(s.x,gn)):(G.map=new Ke(s.x,s.y),G.map.depthTexture=new Hn(s.x,s.y,gn)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Rn,this.type===tr?(G.map.depthTexture.compareFunction=q?Fl:Ul,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,b);let gt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Rt=0;Rt<et;Rt++){let Qt=G.getCamera(Rt);if(j.isPointLight){let $=G.camera,Tt=G.matrix,Ct=j.distance||$.far;Ct!==$.far&&($.far=Ct,$.updateProjectionMatrix()),cr.setFromMatrixPosition(j.matrixWorld),$.position.copy(cr),Ql.copy($.position),Ql.add(p0[Rt]),$.up.copy(m0[Rt]),$.lookAt(Ql),$.updateMatrixWorld(),Tt.makeTranslation(-cr.x,-cr.y,-cr.z),eu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(eu,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(G.map),i.clear());let $=G.getViewport(Rt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),Y.viewport(a)}n=G.getFrustum(Rt),S(g,b,Qt,j,gt,this.type)}G.isPointLightShadow!==!0&&this.type===es&&M(G,b),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(O,C,F)};function M(T,g){let b=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ke(s.x,s.y,{format:ai,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,p,y,null)}function w(T,g,b,O){let C=null,F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=C.uuid,D=g.uuid,H=c[Y];H===void 0&&(H={},c[Y]=H);let X=H[D];X===void 0&&(X=C.clone(),H[D]=X,g.addEventListener("dispose",R)),C=X}if(C.visible=g.visible,C.wireframe=g.wireframe,O===es?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Y=i.properties.get(C);Y.light=b}return C}function S(T,g,b,O,C,F){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===es)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let H=t.update(T),X=T.material;if(Array.isArray(X)){let j=H.groups;for(let G=0,it=j.length;G<it;G++){let q=j[G],et=X[q.materialIndex];if(et&&et.visible){let gt=w(T,et,O,F);T.onBeforeShadow(i,T,g,b,H,gt,q),i.renderBufferDirect(b,null,H,gt,T,q),T.onAfterShadow(i,T,g,b,H,gt,q)}}}else if(X.visible){let j=w(T,X,O,F);T.onBeforeShadow(i,T,g,b,H,j,null),i.renderBufferDirect(b,null,H,j,T,null),T.onAfterShadow(i,T,g,b,H,j,null)}}let D=T.children;for(let H=0,X=D.length;H<X;H++)S(D[H],g,b,O,C,F)}function R(T){T.target.removeEventListener("dispose",R);for(let b in c){let O=c[b],C=T.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function _0(i,t){function e(){let E=!1,J=new ye,at=null,ht=new ye(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!E&&(i.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){E=Mt},setClear:function(Mt,St,Ht,ot,te){te===!0&&(Mt*=ot,St*=ot,Ht*=ot),J.set(Mt,St,Ht,ot),ht.equals(J)===!1&&(i.clearColor(Mt,St,Ht,ot),ht.copy(J))},reset:function(){E=!1,at=null,ht.set(-1,0,0,0)}}}function n(){let E=!1,J=!1,at=null,ht=null,Mt=null;return{setReversed:function(St){if(J!==St){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),J=St;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(St){St?bt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(St){at!==St&&!E&&(i.depthMask(St),at=St)},setFunc:function(St){if(J&&(St=wh[St]),ht!==St){switch(St){case Jr:i.depthFunc(i.NEVER);break;case $r:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=St}},setLocked:function(St){E=St},setClear:function(St){Mt!==St&&(Mt=St,J&&(St=1-St),i.clearDepth(St))},reset:function(){E=!1,at=null,ht=null,Mt=null,J=!1}}}function s(){let E=!1,J=null,at=null,ht=null,Mt=null,St=null,Ht=null,ot=null,te=null;return{setTest:function(Nt){E||(Nt?bt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!E&&(i.stencilMask(Nt),J=Nt)},setFunc:function(Nt,wt,ee){(at!==Nt||ht!==wt||Mt!==ee)&&(i.stencilFunc(Nt,wt,ee),at=Nt,ht=wt,Mt=ee)},setOp:function(Nt,wt,ee){(St!==Nt||Ht!==wt||ot!==ee)&&(i.stencilOp(Nt,wt,ee),St=Nt,Ht=wt,ot=ee)},setLocked:function(Nt){E=Nt},setClear:function(Nt){te!==Nt&&(i.clearStencil(Nt),te=Nt)},reset:function(){E=!1,J=null,at=null,ht=null,Mt=null,St=null,Ht=null,ot=null,te=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],y=null,m=!1,d=null,M=null,w=null,S=null,R=null,T=null,g=null,b=new ue(0,0,0),O=0,C=!1,F=null,Y=null,D=null,H=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=it>=1):q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=it>=2);let et=null,gt={},Rt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),$=new ye().fromArray(Rt),Tt=new ye().fromArray(Qt);function Ct(E,J,at,ht){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(E,St),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<at;Ht++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(J+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Ft={};Ft[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Wi),xt(!1),Zt(ul),bt(i.CULL_FACE),ut(Si);function bt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Ot(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function xe(E,J){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[E]===J?!1:(i.bindFramebuffer(E,J),u[E]=J,!0)}function kt(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function zt(E,J){let at=_,ht=!1;if(E){at=p.get(J),at===void 0&&(at=[],p.set(J,at));let Mt=E.textures;if(at.length!==Mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=Mt.length;St<Ht;St++)at[St]=i.COLOR_ATTACHMENT0+St;at.length=Mt.length,ht=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ht=!0);ht&&i.drawBuffers(at)}function ae(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let nt={[bi]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Jc]:i.FUNC_REVERSE_SUBTRACT};nt[$c]=i.MIN,nt[Kc]=i.MAX;let _t={[Qc]:i.ZERO,[jc]:i.ONE,[th]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(E,J,at,ht,Mt,St,Ht,ot,te,Nt){if(E===Si){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),E!==Yc){if(E!==d||Nt!==C){if((M!==bi||R!==bi)&&(i.blendEquation(i.FUNC_ADD),M=bi,R=bi),Nt)switch(E){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",E);break}else switch(E){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",E);break}w=null,S=null,T=null,g=null,b.set(0,0,0),O=0,d=E,C=Nt}return}Mt=Mt||J,St=St||at,Ht=Ht||ht,(J!==M||Mt!==R)&&(i.blendEquationSeparate(nt[J],nt[Mt]),M=J,R=Mt),(at!==w||ht!==S||St!==T||Ht!==g)&&(i.blendFuncSeparate(_t[at],_t[ht],_t[St],_t[Ht]),w=at,S=ht,T=St,g=Ht),(ot.equals(b)===!1||te!==O)&&(i.blendColor(ot.r,ot.g,ot.b,te),b.copy(ot),O=te),d=E,C=!1}function Pt(E,J){E.side===tn?Ot(i.CULL_FACE):bt(i.CULL_FACE);let at=E.side===Xe;J&&(at=!at),xt(at),E.blending===ns&&E.transparent===!1?ut(Si):ut(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let ht=E.stencilWrite;o.setTest(ht),ht&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),jt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(E){F!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),F=E)}function Zt(E){E!==Wc?(bt(i.CULL_FACE),E!==Y&&(E===ul?i.cullFace(i.BACK):E===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),Y=E}function Dt(E){E!==D&&(G&&i.lineWidth(E),D=E)}function jt(E,J,at){E?(bt(i.POLYGON_OFFSET_FILL),(H!==J||X!==at)&&(H=J,X=at,a.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):Ot(i.POLYGON_OFFSET_FILL)}function se(E){E?bt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ce(E){E===void 0&&(E=i.TEXTURE0+j-1),et!==E&&(i.activeTexture(E),et=E)}function P(E,J,at){at===void 0&&(et===null?at=i.TEXTURE0+j-1:at=et);let ht=gt[at];ht===void 0&&(ht={type:void 0,texture:void 0},gt[at]=ht),(ht.type!==E||ht.texture!==J)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(E,J||Ft[E]),ht.type=E,ht.texture=J)}function be(){let E=gt[et];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(E){Yt("WebGLState:",E)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(E){Yt("WebGLState:",E)}}function ft(){try{i.texSubImage2D(...arguments)}catch(E){Yt("WebGLState:",E)}}function Me(){try{i.texSubImage3D(...arguments)}catch(E){Yt("WebGLState:",E)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Yt("WebGLState:",E)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Yt("WebGLState:",E)}}function A(){try{i.texStorage2D(...arguments)}catch(E){Yt("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Yt("WebGLState:",E)}}function B(){try{i.texImage2D(...arguments)}catch(E){Yt("WebGLState:",E)}}function st(){try{i.texImage3D(...arguments)}catch(E){Yt("WebGLState:",E)}}function tt(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function dt(E,J){f[E]!==J&&(i.pixelStorei(E,J),f[E]=J)}function yt(E){$.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),$.copy(E))}function Z(E){Tt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Tt.copy(E))}function K(E,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let ht=at.get(E);ht===void 0&&(ht=i.getUniformBlockIndex(J,E.name),i.uniformBlockBinding(J,ht,ht),at.set(E,ht))}function pt(E,J,at){let Mt=c.get(J).get(E);l[Mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,gt={},u={},l={},p=new WeakMap,_=[],y=null,m=!1,d=null,M=null,w=null,S=null,R=null,T=null,g=null,b=new ue(0,0,0),O=0,C=!1,F=null,Y=null,D=null,H=null,X=null,$.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Ot,bindFramebuffer:xe,getBoundFramebuffer:kt,drawBuffers:zt,useProgram:ae,setBlending:ut,setMaterial:Pt,setFlipSided:xt,setCullFace:Zt,setLineWidth:Dt,setPolygonOffset:jt,setScissorTest:se,activeTexture:ce,bindTexture:P,unbindTexture:be,compressedTexImage2D:ne,compressedTexImage3D:fe,texImage2D:B,texImage3D:st,pixelStorei:dt,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:pt,texStorage2D:A,texStorage3D:x,texSubImage2D:ft,texSubImage3D:Me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Jt,scissor:yt,viewport:Z,reset:Lt}}function x0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f=new Set,u,p=new WeakMap,_=new Set,y=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(A,x){return m?new OffscreenCanvas(A,x):Xi("canvas")}function M(A,x,B){let st=1,tt=Jt(A);if((tt.width>B||tt.height>B)&&(st=B/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let dt=Math.floor(st*tt.width),yt=Math.floor(st*tt.height);u===void 0&&(u=d(dt,yt));let Z=x?d(dt,yt):u;return Z.width=dt,Z.height=yt,Z.getContext("2d").drawImage(A,0,0,dt,yt),$t("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+yt+")."),Z}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function w(A){return A.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,x,B,st,tt,dt=!1){if(A!==null){if(i[A]!==void 0)return i[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&yt&&(Z=yt.R16_EXT),B===i.SHORT&&yt&&(Z=yt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&yt&&(Z=yt.RG16_EXT),B===i.SHORT&&yt&&(Z=yt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&yt&&(Z=yt.RGB16_EXT),B===i.SHORT&&yt&&(Z=yt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let K=dt?Ts:le.getTransfer(tt);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=K===_e?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&yt&&(Z=yt.RGBA16_EXT),B===i.SHORT&&yt&&(Z=yt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(A,x){let B;return A?x===null||x===gn||x===Ti?B=i.DEPTH24_STENCIL8:x===ln?B=i.DEPTH32F_STENCIL8:x===is&&(B=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gn||x===Ti?B=i.DEPTH_COMPONENT24:x===ln?B=i.DEPTH_COMPONENT32F:x===is&&(B=i.DEPTH_COMPONENT16),B}function b(A,x){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ee&&A.minFilter!==Fe?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function O(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),y.register(A,x,x)}function C(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function F(A){D(A.target)}function Y(A){H(A.target)}function D(A){A.removeEventListener("dispose",F),C(A),j(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function H(A){A.removeEventListener("dispose",Y),C(A),it(A)}function X(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):D(x))}_.clear(),f.clear()}function j(A){let x=n.get(A);if(x.__webglInit===void 0)return;let B=A.source,st=p.get(B);if(st){let tt=st[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(A),Object.keys(st).length===0&&p.delete(B)}n.remove(A)}function G(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let B=A.source,st=p.get(B);delete st[x.__cacheKey],a.memory.textures--}function it(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let dt=0;dt<x.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(x.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,dt=st.length;tt<dt;tt++){let yt=n.get(st[tt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(A)}let q=0;function et(){q=0}function gt(){return q}function Rt(A){q=A}function Qt(){let A=q;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Tt(A,x){let B=n.get(A);if(A.isVideoTexture&&Me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let st=A.image;if(st===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,A,x);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function Ct(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ut(B,A,x);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Ft(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ut(B,A,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function bt(A,x){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Pt(B,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Ot={[na]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},xe={[Ee]:i.NEAREST,[Ua]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},kt={[_h]:i.NEVER,[Ol]:i.ALWAYS,[xh]:i.LESS,[Ul]:i.LEQUAL,[vh]:i.EQUAL,[Fl]:i.GEQUAL,[yh]:i.GREATER,[Mh]:i.NOTEQUAL};function zt(A,x){let B=x.magFilter,st=x.minFilter;if(x.type===ln&&x.format!==Rn&&x.format!==Ln&&t.has("OES_texture_float_linear")===!1&&((B!==Ee||st!==Ee&&st!==Ua)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ee,st=st!==Ee&&st!==Fe&&x.mipmaps.length>0?Ua:Ee),i.texParameteri(A,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xe[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xe[st]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ee||x.minFilter!==wl&&x.minFilter!==Ai||x.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(A,x){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",F),O(x));let st=x.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let dt=$(x);if(dt!==A.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[dt].usedTimes++;let yt=tt[A.__cacheKey];yt!==void 0&&(tt[A.__cacheKey].usedTimes--,yt.usedTimes===0&&G(x)),A.__cacheKey=dt,A.__webglTexture=tt[dt].texture}return B}function nt(A,x,B){return Math.floor(Math.floor(A/B)/x)}function _t(A,x,B,st){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,st,x.data);else{dt.sort((Lt,E)=>Lt.start-E.start);let yt=0;for(let Lt=1;Lt<dt.length;Lt++){let E=dt[yt],J=dt[Lt],at=E.start+E.count,ht=nt(J.start,x.width,4),Mt=nt(E.start,x.width,4);J.start<=at+1&&ht===Mt&&nt(J.start+J.count-1,x.width,4)===ht?E.count=Math.max(E.count,J.start+J.count-E.start):(++yt,dt[yt]=J)}dt.length=yt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Lt=0,E=dt.length;Lt<E;Lt++){let J=dt[Lt],at=Math.floor(J.start/4),ht=Math.ceil(J.count/4),Mt=at%x.width,St=Math.floor(at/x.width),Ht=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Ht,ot,B,st,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ut(A,x,B){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let tt=ae(A,x),dt=x.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+B);let yt=n.get(dt);if(dt.version!==yt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let ot=le.getPrimaries(le.workingColorSpace),te=x.colorSpace===Xn?null:le.getPrimaries(x.colorSpace),Nt=x.colorSpace===Xn||ot===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=M(x.image,!1,s.maxTextureSize);K=Vt(x,K);let pt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type),E=T(x.internalFormat,pt,Lt,x.normalized,x.colorSpace,x.isVideoTexture);zt(st,x);let J,at=x.mipmaps,ht=x.isVideoTexture!==!0,Mt=yt.__version===void 0||tt===!0,St=dt.dataReady,Ht=b(x,K);if(x.isDepthTexture)E=g(x.format===Ln,x.type),Mt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,E,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,pt,Lt,null));else if(x.isDataTexture)if(at.length>0){ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,E,at[0].width,at[0].height);for(let ot=0,te=at.length;ot<te;ot++)J=at[ot],ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,pt,Lt,J.data):e.texImage2D(i.TEXTURE_2D,ot,E,J.width,J.height,0,pt,Lt,J.data);x.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,E,K.width,K.height),St&&_t(x,K,pt,Lt)):e.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,pt,Lt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,E,at[0].width,at[0].height,K.depth);for(let ot=0,te=at.length;ot<te;ot++)if(J=at[ot],x.format!==xn)if(pt!==null)if(ht){if(St)if(x.layerUpdates.size>0){let Nt=Xl(J.width,J.height,x.format,x.type);for(let wt of x.layerUpdates){let ee=J.data.subarray(wt*Nt/J.data.BYTES_PER_ELEMENT,(wt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,wt,J.width,J.height,1,pt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,K.depth,pt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,E,J.width,J.height,K.depth,0,J.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,K.depth,pt,Lt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,E,J.width,J.height,K.depth,0,pt,Lt,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,E,at[0].width,at[0].height);for(let ot=0,te=at.length;ot<te;ot++)J=at[ot],x.format!==xn?pt!==null?ht?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,E,J.width,J.height,0,J.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,pt,Lt,J.data):e.texImage2D(i.TEXTURE_2D,ot,E,J.width,J.height,0,pt,Lt,J.data)}else if(x.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,E,K.width,K.height,K.depth),St)if(x.layerUpdates.size>0){let ot=Xl(K.width,K.height,x.format,x.type);for(let te of x.layerUpdates){let Nt=K.data.subarray(te*ot/K.data.BYTES_PER_ELEMENT,(te+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,K.width,K.height,1,pt,Lt,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,Lt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,K.width,K.height,K.depth,0,pt,Lt,K.data);else if(x.isData3DTexture)ht?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ht,E,K.width,K.height,K.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,Lt,K.data)):e.texImage3D(i.TEXTURE_3D,0,E,K.width,K.height,K.depth,0,pt,Lt,K.data);else if(x.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ht,E,K.width,K.height);else{let ot=K.width,te=K.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,E,ot,te,0,pt,Lt,null),ot>>=1,te>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ot){ot.appendChild(K),f.add(x),ot.onpaint=ee=>{let Re=ee.changedElements;for(let Ye of f)Re.includes(Ye.image)&&(Ye.needsUpdate=!0)},ot.requestPaint();return}let te;try{te=ot.getElementImageDefaultSize(K)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ot.requestPaint();return}let Nt=Math.ceil(te.width),wt=Math.ceil(te.height);if(Nt===0||wt===0)return;(Mt||A.__width!==Nt||A.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Nt,A.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&Mt){let ot=Jt(at[0]);e.texStorage2D(i.TEXTURE_2D,Ht,E,ot.width,ot.height)}for(let ot=0,te=at.length;ot<te;ot++)J=at[ot],ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,pt,Lt,J):e.texImage2D(i.TEXTURE_2D,ot,E,pt,Lt,J);x.generateMipmaps=!1}else if(ht){if(Mt){let ot=Jt(K);e.texStorage2D(i.TEXTURE_2D,Ht,E,ot.width,ot.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Lt,K)}else e.texImage2D(i.TEXTURE_2D,0,E,pt,Lt,K);w(x)&&x.mipmapsAutoUpdate===!0&&S(st),yt.__version=dt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Pt(A,x,B){if(x.image.length!==6)return;let st=ae(A,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let dt=n.get(tt);if(tt.version!==dt.__version||st===!0){e.activeTexture(i.TEXTURE0+B);let yt=le.getPrimaries(le.workingColorSpace),Z=x.colorSpace===Xn?null:le.getPrimaries(x.colorSpace),K=x.colorSpace===Xn||yt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=x.isCompressedTexture||x.image[0].isCompressedTexture,Lt=x.image[0]&&x.image[0].isDataTexture,E=[];for(let wt=0;wt<6;wt++)!pt&&!Lt?E[wt]=M(x.image[wt],!0,s.maxCubemapSize):E[wt]=Lt?x.image[wt].image:x.image[wt],E[wt]=Vt(x,E[wt]);let J=E[0],at=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),Mt=T(x.internalFormat,at,ht,x.normalized,x.colorSpace),St=x.isVideoTexture!==!0,Ht=dt.__version===void 0||st===!0,ot=tt.dataReady,te=b(x,J);zt(i.TEXTURE_CUBE_MAP,x);let Nt;if(x.isDepthTexture){if(Mt=g(x.format===Ln,x.type),Ht)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,J.width,J.height,0,at,ht,null)}else if(pt){St&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Mt,J.width,J.height);for(let wt=0;wt<6;wt++){Nt=E[wt].mipmaps;for(let ee=0;ee<Nt.length;ee++){let Re=Nt[ee];x.format!==xn?at!==null?St?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,0,0,Re.width,Re.height,at,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,Mt,Re.width,Re.height,0,Re.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,0,0,Re.width,Re.height,at,ht,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee,Mt,Re.width,Re.height,0,at,ht,Re.data)}}}else{if(Nt=x.mipmaps,St&&Ht){Nt.length>0&&te++;let wt=Jt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,E[wt].width,E[wt].height,at,ht,E[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,E[wt].width,E[wt].height,0,at,ht,E[wt].data);for(let ee=0;ee<Nt.length;ee++){let Ye=Nt[ee].image[wt].image;St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,0,0,Ye.width,Ye.height,at,ht,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,Mt,Ye.width,Ye.height,0,at,ht,Ye.data)}}else{St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,ht,E[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,at,ht,E[wt]);for(let ee=0;ee<Nt.length;ee++){let Re=Nt[ee];St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,0,0,at,ht,Re.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ee+1,Mt,at,ht,Re.image[wt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),dt.__version=tt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function xt(A,x,B,st,tt,dt){let yt=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),K=T(B.internalFormat,yt,Z,B.normalized,B.colorSpace),pt=n.get(x),Lt=n.get(B);if(Lt.__renderTarget=x,!pt.__hasExternalTextures){let E=Math.max(1,x.width>>dt),J=Math.max(1,x.height>>dt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,K,E,J,x.depth,0,yt,Z,null):e.texImage2D(tt,dt,K,E,J,0,yt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Lt.__webglTexture,0,fe(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Lt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let st=x.depthTexture,tt=st&&st.isDepthTexture?st.type:null,dt=g(x.stencilBuffer,tt),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),dt,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,A)}else{let st=x.textures;for(let tt=0;tt<st.length;tt++){let dt=st[tt],yt=r.convert(dt.format,dt.colorSpace),Z=r.convert(dt.type),K=T(dt.internalFormat,yt,Z,dt.normalized,dt.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),K,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,x,B){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(x.depthTexture);tt.__renderTarget=x;let dt=st?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||dt.width!==x.width||dt.height!==x.height)&&(dt.width=x.width,dt.height=x.height,x.depthTexture.needsUpdate=!0),st?bt(x.depthTexture,0):Tt(x.depthTexture,0);let yt=tt.__webglTexture,Z=fe(x),K=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,pt=x.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Rn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,yt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,yt,0);else if(x.depthTexture.format===Ln)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,K,yt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pt,K,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(A){let x=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=st}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)Dt(x.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Dt(x.__webglFramebuffer[0],A,0):Dt(x.__webglFramebuffer,A,0);else if(B){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),Zt(x.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Zt(x.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(A,x,B){let st=n.get(A);x!==void 0&&xt(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&jt(A)}function ce(A){let x=A.texture,B=n.get(A),st=n.get(x);A.addEventListener("dispose",Y),O(A);let tt=A.textures,dt=A.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),dt){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let K=0;K<x.mipmaps.length;K++)B.__webglFramebuffer[Z][K]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Z=0,K=tt.length;Z<K;Z++){let pt=n.get(tt[Z]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let K=tt[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let pt=r.convert(K.format,K.colorSpace),Lt=r.convert(K.type),E=T(K.internalFormat,pt,Lt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),J=fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,E,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),zt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(B.__webglFramebuffer[Z][K],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else xt(B.__webglFramebuffer[Z],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Z=0,K=tt.length;Z<K;Z++){let pt=tt[Z],Lt=n.get(pt),E=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(E=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,Lt.__webglTexture),zt(E,pt),xt(B.__webglFramebuffer,A,pt,i.COLOR_ATTACHMENT0+Z,E,0),w(pt)&&S(E)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),zt(Z,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xt(B.__webglFramebuffer[K],A,x,i.COLOR_ATTACHMENT0,Z,K);else xt(B.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,Z,0);w(x)?S(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&jt(A)}function P(A){let x=A.textures;for(let B=0,st=x.length;B<st;B++){let tt=x[B];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let dt=R(A),yt=n.get(tt).__webglTexture;e.bindTexture(dt,yt),S(dt),e.unbindTexture()}}}let be=[];function ne(A){if(A.samples>0){if(ft(A)===!1){let x=A.textures,B=A.width,st=A.height,tt=i.COLOR_BUFFER_BIT,dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(A),Z=x.length>1;if(Z)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);let Lt=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,B,st,0,0,B,st,tt,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&be.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);let Lt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function ft(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Vt(A,x){let B=A.colorSpace,st=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==_i&&B!==Xn&&(le.getTransfer(B)===_e?(st!==xn||tt!==en)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",B)),x}function Jt(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=et,this.getTextureUnits=gt,this.setTextureUnits=Rt,this.setTexture2D=Tt,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=bt,this.rebindTextures=se,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ft,this.dispose=X}function v0(i,t){function e(n,s=Xn){let r,a=le.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===El)return i.BYTE;if(n===Rl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===xn)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===za)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Ha||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===$a||n===or||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ro)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ao)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===_o||n===lr||n===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:y0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends Cn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,y=typeof XRWebGLBinding!="undefined",m=new ac,d={},M=e.getContextAttributes(),w=null,S=null,R=[],T=[],g=new At,b=null,O=null,C=new We;C.viewport=new ye;let F=new We;F.viewport=new ye;let Y=[C,F],D=new Da,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Tt=R[$];return Tt===void 0&&(Tt=new Zi,R[$]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function($){let Tt=R[$];return Tt===void 0&&(Tt=new Zi,R[$]=Tt),Tt.getGripSpace()},this.getHand=function($){let Tt=R[$];return Tt===void 0&&(Tt=new Zi,R[$]=Tt),Tt.getHandSpace()};function j($){let Tt=T.indexOf($.inputSource);if(Tt===-1)return;let Ct=R[Tt];Ct!==void 0&&(Ct.update($.inputSource,$.frame,c||a),Ct.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let $=0;$<R.length;$++){let Tt=T[$];Tt!==null&&(T[$]=null,R[$].disconnect(Tt))}H=null,X=null,m.reset();for(let $ in d)delete d[$];if(t.setRenderTarget(w),p=null,u=null,f=null,s=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?Ln:Rn,Ft=M.stencil?Ti:gn);let Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ke(u.textureWidth,u.textureHeight,{format:xn,type:en,depthTexture:new Hn(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ke(p.framebufferWidth,p.framebufferHeight,{format:xn,type:en,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it($){for(let Tt=0;Tt<$.removed.length;Tt++){let Ct=$.removed[Tt],Ft=T.indexOf(Ct);Ft>=0&&(T[Ft]=null,R[Ft].disconnect(Ct))}for(let Tt=0;Tt<$.added.length;Tt++){let Ct=$.added[Tt],Ft=T.indexOf(Ct);if(Ft===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=T.length){T.push(Ct),Ft=Ot;break}else if(T[Ot]===null){T[Ot]=Ct,Ft=Ot;break}if(Ft===-1)break}let bt=R[Ft];bt&&bt.connect(Ct)}}function q($,Tt){Tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Tt=$.near,Ct=$.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),D.near=F.near=C.near=Tt,D.far=F.far=C.far=Ct,(H!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,X=D.far),D.layers.mask=$.layers.mask|6,C.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Ft=$.parent,bt=D.cameras;q(D,Ft);for(let Ot=0;Ot<bt.length;Ot++)q(bt[Ot],Ft);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),et($,D,Ft)};function et($,Tt,Ct){Ct===null?$.matrix.copy(Tt.matrixWorld):($.matrix.copy(Ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(Tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Tt.projectionMatrix),$.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ra*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return d[$]};let gt=null;function Rt($,Tt){if(h=Tt.getViewerPose(c||a),_=Tt,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ft=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let kt=0;kt<Ct.length;kt++){let zt=Ct[kt],ae=null;if(p!==null)ae=p.getViewport(zt);else{let _t=f.getViewSubImage(u,zt);ae=_t.viewport,kt===0&&(t.setRenderTargetTextures(S,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(S))}let nt=Y[kt];nt===void 0&&(nt=new We,nt.layers.enable(kt),nt.viewport=new ye,Y[kt]=nt),nt.matrix.fromArray(zt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(zt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ae.x,ae.y,ae.width,ae.height),kt===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(nt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let kt=f.getDepthInformation(Ct[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Ct.length;kt++){let zt=Ct[kt].camera;if(zt){let ae=d[zt];ae||(ae=new Bs,d[zt]=ae);let nt=f.getCameraImage(zt);ae.sourceTexture=nt}}}}for(let Ct=0;Ct<R.length;Ct++){let Ft=T[Ct],bt=R[Ct];Ft!==null&&bt!==void 0&&bt.update(Ft,Tt,c||a)}gt&&gt($,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),_=null}let Qt=new nu;Qt.setAnimationLoop(Rt),this.setAnimationLoop=function($){gt=$},this.dispose=function(){}}},S0=new he,du=new Xt;du.set(-1,0,0,0,1,0,0,0,1);function b0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Gl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,w,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),w=M.envMap,S=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(du),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=w*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A0(i,t,e,n){let s={},r={};function a(M,w){let S=w.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(_(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(M,R);let T=t.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let w=i.createBuffer(),S=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],S=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,g=S.length;T<g;T++){let b=S[T];if(Array.isArray(b))for(let O=0,C=b.length;O<C;O++)h(b[O],T,O,R);else h(b,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,S,R){if(u(M,w,S,R)===!0){let T=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let O=0;O<g.length;O++){let C=g[O],F=y(C,!0);f(C,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function u(M,w,S,R){let T=M.value,g=w+"_"+S;if(Array.isArray(T)){R[g]===void 0&&(R[g]=[]);let b=R[g],O=!1;for(let C=0;C<T.length;C++)p(T[C],b,C)===!0&&(O=!0);return O}return p(T,R,g)}function p(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{let R=w[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function _(M){let w=M.uniforms,S=0,R=16;for(let g=0,b=w.length;g<b;g++){let O=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,F=O.length;C<F;C++){let Y=O[C],D=Array.isArray(Y.value)?Y.value:[Y.value],H=Array.isArray(w[g])||Array.isArray(Y.value),X=S;for(let G=0,it=D.length;G<it;G++){let q=D[G],et=y(q,H),gt=S%R,Rt=gt%et.boundary,Qt=gt+Rt;S+=Rt,Qt!==0&&R-Qt<et.storage&&(S+=R-Qt),G===0&&(X=S),S+=et.storage}let j=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new j((S-X)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=X}}let T=S%R;return T>0&&(S+=R-T),M.__size=S,M.__cache={},this}function y(M,w){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}var T0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function w0(){return Dn===null&&(Dn=new ha(T0,16,16,ai,_n),Dn.name="DFG_LUT",Dn.minFilter=Fe,Dn.magFilter=Fe,Dn.wrapS=Tn,Dn.wrapT=Tn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var To=class{constructor(t={}){let{canvas:e=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=en}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=p,m=new Set([Va,ka,za]),d=new Set([en,gn,is,Ti,Oa,Ba]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,g=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,Y=null,D=null,H=null,X=null;this._outputColorSpace=$e;let j=0,G=0,it=null,q=-1,et=null,gt=new ye,Rt=new ye,Qt=null,$=new ue(0),Tt=0,Ct=e.width,Ft=e.height,bt=1,Ot=null,xe=null,kt=new ye(0,0,Ct,Ft),zt=new ye(0,0,Ct,Ft),ae=!1,nt=new vi,_t=new ua,ut=!1,Pt=!1,xt=new he,Zt=new N,Dt=new ye,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ce(){return it===null?bt:1}let P=n;function be(v,I){return e.getContext(v,I)}let ne,fe,ft,Me,Vt,Jt,A,x,B,st,tt,dt,yt,Z,K,pt,Lt,E,J,at,ht,Mt,St;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){let I="webgl2";if(P=be(I,v),P===null)throw be(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(v){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Yt("WebGLRenderer: "+v.message),v}function Ht(){ne=new Om(P),ne.init(),ht=new v0(P,ne),fe=new wm(P,ne,t,ht),ft=new _0(P,ne),fe.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),D=P.createFramebuffer(),H=P.createFramebuffer(),X=P.createFramebuffer(),Me=new km(P),Vt=new i0,Jt=new x0(P,ne,ft,Vt,fe,ht,Me),A=new Fm(C),x=new Bd(P),Mt=new Am(P,x),B=new Bm(P,x,Me,Mt),st=new Gm(P,B,x,Mt,Me),E=new Vm(P,fe,Jt),K=new Em(Vt),tt=new n0(C,A,ne,fe,Mt,K),dt=new b0(C,Vt),yt=new r0,Z=new u0(ne),Lt=new bm(C,A,ft,st,_,l),pt=new g0(C,st,fe),St=new A0(P,Me,fe,ft),J=new Tm(P,ne,Me),at=new zm(P,ne,Me),Me.programs=tt.programs,C.capabilities=fe,C.extensions=ne,C.properties=Vt,C.renderLists=yt,C.shadowMap=pt,C.state=ft,C.info=Me}y!==en&&(O=new Wm(y,e.width,e.height,o,s,r));let ot=new oc(C,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(v){v===void 0||v===bt||(bt=v,this.setSize(Ct,Ft,!1))},this.getSize=function(v){return v.set(Ct,Ft)},this.setSize=function(v,I,W=!0){if(ot.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=v,Ft=I,e.width=Math.floor(v*bt),e.height=Math.floor(I*bt),W===!0&&(e.style.width=v+"px",e.style.height=I+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Ct*bt,Ft*bt).floor()},this.setDrawingBufferSize=function(v,I,W){Ct=v,Ft=I,bt=W,e.width=Math.floor(v*W),e.height=Math.floor(I*W),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===en){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,I,W,z){v.isVector4?kt.set(v.x,v.y,v.z,v.w):kt.set(v,I,W,z),ft.viewport(gt.copy(kt).multiplyScalar(ce()).round())},this.getScissor=function(v){return v.copy(zt)},this.setScissor=function(v,I,W,z){v.isVector4?zt.set(v.x,v.y,v.z,v.w):zt.set(v,I,W,z),ft.scissor(Rt.copy(zt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(v){ft.setScissorTest(ae=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){xe=v},this.getClearColor=function(v){return v.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,W=!0){let z=0;if(v){let k=!1;if(it!==null){let mt=it.texture.format;k=m.has(mt)}if(k){let mt=it.texture.type,L=d.has(mt),U=Lt.getClearColor(),V=Lt.getClearAlpha(),Q=U.r,rt=U.g,vt=U.b;L?(M[0]=Q,M[1]=rt,M[2]=vt,M[3]=V,P.clearBufferuiv(P.COLOR,0,M)):(w[0]=Q,w[1]=rt,w[2]=vt,w[3]=V,P.clearBufferiv(P.COLOR,0,w))}else z|=P.COLOR_BUFFER_BIT}I&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),Y=v},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),O!==null&&O.dispose(),Lt.dispose(),yt.dispose(),Z.dispose(),Jt.dispose(),Vt.dispose(),A.dispose(),st.dispose(),B.dispose(),Mt.dispose(),St.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",qn),ot.removeEventListener("sessionend",yn),Mn.stop()};function te(v){v.preventDefault(),zl("WebGLRenderer: Context Lost."),F=!0}function Nt(){zl("WebGLRenderer: Context Restored."),F=!1;let v=Me.autoReset,I=pt.enabled,W=pt.autoUpdate,z=pt.needsUpdate,k=pt.type;Ht(),Me.autoReset=v,pt.enabled=I,pt.autoUpdate=W,pt.needsUpdate=z,pt.type=k}function wt(v){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ee(v){let I=v.target;I.removeEventListener("dispose",ee),Re(I)}function Re(v){Ye(v),Vt.remove(v)}function Ye(v){let I=Vt.get(v).programs;I!==void 0&&(I.forEach(function(W){tt.releaseProgram(W)}),(v.isShaderMaterial||v.isNodeMaterial)&&tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,W,z,k,mt){I===null&&(I=jt);let L=k.isMesh&&k.matrixWorld.determinantAffine()<0,U=Ri(v,I,W,z,k);ft.setMaterial(z,L);let V=W.index,Q=1;if(z.wireframe===!0){if(V=B.getWireframeAttribute(W),V===void 0)return;Q=2}let rt=W.drawRange,vt=W.attributes.position,lt=rt.start*Q,ct=(rt.start+rt.count)*Q;mt!==null&&(lt=Math.max(lt,mt.start*Q),ct=Math.min(ct,(mt.start+mt.count)*Q)),V!==null?(lt=Math.max(lt,0),ct=Math.min(ct,V.count)):vt!=null&&(lt=Math.max(lt,0),ct=Math.min(ct,vt.count));let Ut=ct-lt;if(Ut<0||Ut===1/0)return;Mt.setup(k,z,U,W,V);let Gt,Kt=J;if(V!==null&&(Gt=x.get(V),Kt=at,Kt.setIndex(Gt)),k.isMesh)z.wireframe===!0?(ft.setLineWidth(z.wireframeLinewidth*ce()),Kt.setMode(P.LINES)):Kt.setMode(P.TRIANGLES);else if(k.isLine){let de=z.linewidth;de===void 0&&(de=1),ft.setLineWidth(de*ce()),k.isLineSegments?Kt.setMode(P.LINES):k.isLineLoop?Kt.setMode(P.LINE_LOOP):Kt.setMode(P.LINE_STRIP)}else k.isPoints?Kt.setMode(P.POINTS):k.isSprite&&Kt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Kt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let de=k._multiDrawStarts,Et=k._multiDrawCounts,pe=k._multiDrawCount,Wt=V?x.get(V).bytesPerElement:1,Be=Vt.get(z).currentProgram.getUniforms();for(let me=0;me<pe;me++)Be.setValue(P,"_gl_DrawID",me),Kt.render(de[me]/Wt,Et[me])}else if(k.isInstancedMesh)Kt.renderInstances(lt,Ut,k.count);else if(W.isInstancedBufferGeometry){let de=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,de);Kt.renderInstances(lt,Ut,Et)}else Kt.render(lt,Ut)};function fr(v,I,W,z){Y!==null&&v.isNodeMaterial&&Y.setObject(z,v),ut===!0&&K.setState(v,W,!1),v.transparent===!0&&v.side===tn&&v.forceSinglePass===!1?(v.side=Xe,v.needsUpdate=!0,Fn(v,I,z),v.side=si,v.needsUpdate=!0,Fn(v,I,z),v.side=tn):Fn(v,I,z)}this.compile=function(v,I,W=null){W===null&&(W=v),Y!==null&&Y.renderStart(v,I,W),T=Z.get(W),T.init(I),b.push(T),W.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),v!==W&&v.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),Y!==null&&Y.updateLights(T.state.lightsArray),Pt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Pt),ut===!0&&K.setGlobalState(this.clippingPlanes,I),Y!==null&&pt.render(T.state.shadowsArray,W,I);let z=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let mt=k.material;if(mt)if(Array.isArray(mt))for(let L=0;L<mt.length;L++){let U=mt[L];fr(U,W,I,k),z.add(U)}else fr(mt,W,I,k),z.add(mt)}),T=b.pop(),Y!==null&&Y.renderEnd(),z},this.compileAsync=function(v,I,W=null){let z=this.compile(v,I,W);return new Promise(k=>{function mt(){if(z.forEach(function(L){let V=Vt.get(L).currentProgram;(V===void 0||V.isReady())&&z.delete(L)}),z.size===0){k(v);return}setTimeout(mt,10)}ne.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let us=null;function pr(v){us&&us(v)}function qn(){Mn.stop()}function yn(){Mn.start()}let Mn=new nu;Mn.setAnimationLoop(pr),typeof self!="undefined"&&Mn.setContext(self),this.setAnimationLoop=function(v){us=v,ot.setAnimationLoop(v),v===null?Mn.stop():Mn.start()},ot.addEventListener("sessionstart",qn),ot.addEventListener("sessionend",yn),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Y!==null&&Y.renderStart(v,I);let W=ot.enabled===!0&&ot.isPresenting===!0,z=O!==null&&(it===null||W)&&O.begin(C,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(I),I=ot.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,it),T=Z.get(v,b.length),T.init(I),T.state.textureUnits=Jt.getTextureUnits(),b.push(T),xt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?_t.setFromArrayCamera(I):nt.setFromProjectionMatrix(xt,an,I.reversedDepth),Pt=this.localClippingEnabled,ut=K.init(this.clippingPlanes,Pt),R=yt.get(v,g.length),R.init(),g.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let L=C.xr.getDepthSensingMesh();L!==null&&ci(L,I,-1/0,C.sortObjects)}ci(v,I,0,C.sortObjects),R.finish(),Y!==null&&Y.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Ot,xe),se=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,se&&Lt.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();let k=T.state.shadowsArray;if(pt.render(k,v,I),ut===!0&&K.endShadows(),(z&&O.hasRenderPass())===!1){let L=R.opaque,U=R.transmissive;if(T.setupLights(),I.isArrayCamera){let V=I.cameras;if(U.length>0)for(let Q=0,rt=V.length;Q<rt;Q++){let vt=V[Q];Sn(L,U,v,vt)}se&&Lt.render(v);for(let Q=0,rt=V.length;Q<rt;Q++){let vt=V[Q];Ei(R,v,vt,vt.viewport)}}else U.length>0&&Sn(L,U,v,I),se&&Lt.render(v),Ei(R,v,I)}it!==null&&G===0&&(Jt.updateMultisampleRenderTarget(it),Jt.updateRenderTargetMipmap(it)),z&&O.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),Mt.resetDefaultState(),q=-1,et=null,b.pop(),b.length>0?(T=b[b.length-1],Jt.setTextureUnits(T.state.textureUnits),ut===!0&&K.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,Y!==null&&Y.renderEnd()};function ci(v,I,W,z){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let L=I.isArrayCamera?_t:nt;if(!v.frustumCulled||v.intersectsFrustum(L)){z&&Dt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(xt);let U=st.update(v),V=v.material;V.visible&&R.push(v,U,V,W,Dt.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let L=I.isArrayCamera?_t:nt;if(!v.frustumCulled||v.intersectsFrustum(L)){let U=st.update(v),V=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Dt.copy(v.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Dt.copy(U.boundingSphere.center)),Dt.applyMatrix4(v.matrixWorld).applyMatrix4(xt)),Array.isArray(V)){let Q=U.groups;for(let rt=0,vt=Q.length;rt<vt;rt++){let lt=Q[rt],ct=V[lt.materialIndex];ct&&ct.visible&&R.push(v,U,ct,W,Dt.z,lt,I)}}else V.visible&&R.push(v,U,V,W,Dt.z,null,I)}}}let mt=v.children;for(let L=0,U=mt.length;L<U;L++)ci(mt[L],I,W,z)}function Ei(v,I,W,z){let{opaque:k,transmissive:mt,transparent:L}=v;T.setupLightsView(W),ut===!0&&K.setGlobalState(C.clippingPlanes,W),z&&ft.viewport(gt.copy(z)),k.length>0&&hi(k,I,W),mt.length>0&&hi(mt,I,W),L.length>0&&hi(L,I,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Sn(v,I,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let lt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Ke(1,1,{generateMipmaps:!0,type:lt?_n:en,minFilter:Ai,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=T.state.transmissionRenderTarget[z.id],L=z.viewport||gt;mt.setSize(L.z*C.transmissionResolutionScale,L.w*C.transmissionResolutionScale);let U=C.getRenderTarget(),V=C.getActiveCubeFace(),Q=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor($),Tt=C.getClearAlpha(),Tt<1&&C.setClearColor(16777215,.5),C.clear(),se&&Lt.render(W);let rt=C.toneMapping;C.toneMapping=Pn;let vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ut===!0&&K.setGlobalState(C.clippingPlanes,z),hi(v,W,z),Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let ct=0,Ut=I.length;ct<Ut;ct++){let Gt=I[ct],{object:Kt,geometry:de,material:Et,group:pe}=Gt;if(Et.side===tn&&Kt.layers.test(z.layers)){let Wt=Et.side;Et.side=Xe,Et.needsUpdate=!0,mr(Kt,W,z,de,Et,pe),Et.side=Wt,Et.needsUpdate=!0,lt=!0}}lt===!0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt))}C.setRenderTarget(U,V,Q),C.setClearColor($,Tt),vt!==void 0&&(z.viewport=vt),C.toneMapping=rt}function hi(v,I,W){let z=I.isScene===!0?I.overrideMaterial:null;for(let k=0,mt=v.length;k<mt;k++){let L=v[k],{object:U,geometry:V,group:Q}=L,rt=L.material;rt.allowOverride===!0&&z!==null&&(rt=z),U.layers.test(W.layers)&&mr(U,I,W,V,rt,Q)}}function mr(v,I,W,z,k,mt){Y!==null&&k.isNodeMaterial&&Y.setObject(v,k),v.onBeforeRender(C,I,W,z,k,mt),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(C,I,W,z,v,mt),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=Xe,k.needsUpdate=!0,C.renderBufferDirect(W,I,z,k,v,mt),k.side=si,k.needsUpdate=!0,C.renderBufferDirect(W,I,z,k,v,mt),k.side=tn):C.renderBufferDirect(W,I,z,k,v,mt),v.onAfterRender(C,I,W,z,k,mt)}function ds(v){let I=0;for(let W of v)W.texture!==null&&I++;return I}function Fn(v,I,W){I.isScene!==!0&&(I=jt);let z=Vt.get(v),k=T.state.lights,mt=T.state.shadowsArray,L=k.state.version,U=tt.getParameters(v,k.state,mt,I,W,T.state.lightProbeGridArray),V=tt.getProgramCacheKey(U),Q=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;let rt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=A.get(v.envMap||z.environment,rt),z.envMapRotation=z.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Q===void 0&&(v.addEventListener("dispose",ee),Q=new Map,z.programs=Q,z.programVariants=new Map);let vt=Q.get(V);if(vt!==void 0){if(z.currentProgram===vt&&z.lightsStateVersion===L)return ps(v,U),vt}else U.uniforms=tt.getUniforms(v),Y!==null&&v.isNodeMaterial&&Y.build(v,W,U),v.onBeforeCompile(U,C),vt=tt.acquireProgram(U,V),Q.set(V,vt),z.uniforms=U.uniforms;let lt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(lt.clippingPlanes=K.uniform),ps(v,U),z.needsLights=gs(v),z.lightsStateVersion=L,z.needsLights&&(lt.ambientLightColor.value=k.state.ambient,lt.sunLights.value=k.state.sun,lt.sunLightShadows.value=k.state.sunShadow,lt.directionalLights.value=k.state.directional,lt.directionalLightShadows.value=k.state.directionalShadow,lt.spotLights.value=k.state.spot,lt.spotLightShadows.value=k.state.spotShadow,lt.rectAreaLights.value=k.state.rectArea,lt.ltc_1.value=k.state.rectAreaLTC1,lt.ltc_2.value=k.state.rectAreaLTC2,lt.pointLights.value=k.state.point,lt.pointLightShadows.value=k.state.pointShadow,lt.hemisphereLights.value=k.state.hemi,lt.sunShadowMatrix.value=k.state.sunShadowMatrix,lt.sunShadowCascade.value=k.state.sunShadowCascade,lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,lt.spotLightMatrix.value=k.state.spotLightMatrix,lt.spotLightMap.value=k.state.spotLightMap,lt.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=ds(T.state.lightProbeGridArray),z.currentProgram=vt,z.uniformsList=null,vt}function gr(v,I,W,z,k){let mt=Vt.get(v),L=mt.currentProgram.id+","+z+","+k,U=mt.programVariants.get(L);return U===void 0?(U=Fn(v,I,W),mt.programVariants.set(L,U)):(mt.currentProgram=U,mt.uniformsList=null,mt.outputColorSpace=z,mt.toneMapping=k),U}function fs(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=rs.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ps(v,I){let W=Vt.get(v);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Ri(v,I,W,z,k){I.isScene!==!0&&(I=jt),Jt.resetTextureUnits();let mt=I.fog,L=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,U=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,V=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Q=A.get(z.envMap||L,V),rt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),lt=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,Ut=!!W.morphAttributes.color,Gt=Pn;z.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Gt=C.toneMapping);let Kt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=Kt!==void 0?Kt.length:0,Et=Vt.get(z),pe=T.state.lights;if(ut===!0&&(Pt===!0||v!==et)){let ge=v===et&&z.id===q;K.setState(z,v,ge)}let Wt=!1,Be=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==pe.state.version||k.isBatchedMesh&&Et.batching===!1||!k.isBatchedMesh&&Et.batching===!0||k.isBatchedMesh&&Et.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Et.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Et.instancing===!1||!k.isInstancedMesh&&Et.instancing===!0||k.isSkinnedMesh&&Et.skinning===!1||!k.isSkinnedMesh&&Et.skinning===!0||k.isInstancedMesh&&Et.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Et.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Et.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Et.instancingMorph===!1&&k.morphTexture!==null||Et.envMap!==Q||z.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==rt||Et.vertexTangents!==vt||Et.morphTargets!==lt||Et.morphNormals!==ct||Et.morphColors!==Ut||Et.morphTargetsCount!==de||Et.numLightProbeGrids!==ds(T.state.lightProbeGridArray)?Wt=!0:(Et.outputColorSpace!==U||Et.toneMapping!==Gt)&&(Be=!0):(Wt=!0,Et.__version=z.version);let me=Et.currentProgram;(Wt===!0||Be===!0)&&(me=Be===!0?gr(z,I,k,U,Gt):Fn(z,I,k),Y&&z.isNodeMaterial&&Y.onUpdateProgram(z,me,Et));let qe=!1,ze=!1,oe=!1,Bt=me.getUniforms(),qt=Et.uniforms;if(ft.useProgram(me.program)&&(qe=!0,ze=!0,oe=!0),z.id!==q&&(q=z.id,ze=!0),qe||et!==v){ft.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Bt.setValue(P,"projectionMatrix",v.projectionMatrix),Bt.setValue(P,"viewMatrix",v.matrixWorldInverse);let Ce=Bt.map.cameraPosition;Ce!==void 0&&Ce.setValue(P,Zt.setFromMatrixPosition(v.matrixWorld)),fe.logarithmicDepthBuffer&&Bt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Bt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),et!==v&&(et=v,ze=!0,oe=!0)}if(Et.needsLights&&(pe.state.sunShadowMap.length>0&&Bt.setValue(P,"sunShadowMap",pe.state.sunShadowMap,Jt),pe.state.directionalShadowMap.length>0&&Bt.setValue(P,"directionalShadowMap",pe.state.directionalShadowMap,Jt),pe.state.spotShadowMap.length>0&&Bt.setValue(P,"spotShadowMap",pe.state.spotShadowMap,Jt),pe.state.pointShadowMap.length>0&&Bt.setValue(P,"pointShadowMap",pe.state.pointShadowMap,Jt)),k.isSkinnedMesh){Bt.setOptional(P,k,"bindMatrix"),Bt.setOptional(P,k,"bindMatrixInverse");let ge=k.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Bt.setValue(P,"boneTexture",ge.boneTexture,Jt))}k.isBatchedMesh&&(Bt.setOptional(P,k,"batchingTexture"),Bt.setValue(P,"batchingTexture",k._matricesTexture,Jt),Bt.setOptional(P,k,"batchingIdTexture"),Bt.setValue(P,"batchingIdTexture",k._indirectTexture,Jt),Bt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Bt.setValue(P,"batchingColorTexture",k._colorsTexture,Jt));let ve=W.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&E.update(k,W,me),(ze||Et.receiveShadow!==k.receiveShadow)&&(Et.receiveShadow=k.receiveShadow,Bt.setValue(P,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(qt.envMapIntensity.value=I.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=w0()),ze){if(Bt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&ms(qt,oe),mt&&z.fog===!0&&dt.refreshFogUniforms(qt,mt),dt.refreshMaterialUniforms(qt,z,bt,Ft,T.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ge=S,Ce=0;for(let sn of T.state.lightProbeGridArray)sn.texture!==null&&(ge.textures[Ce]=sn.texture,ge.min[Ce]=sn.boundingBox.min,ge.max[Ce]=sn.boundingBox.max,ge.resolution[Ce]=sn.resolution,ge.intensity[Ce]=sn.intensity,Ce++);for(let sn in ge)ge[sn].length=Ce;qt.probesSH.value=ge.textures,qt.probesMin.value=ge.min,qt.probesMax.value=ge.max,qt.probesResolution.value=ge.resolution,qt.probesIntensity.value=ge.intensity}rs.upload(P,fs(Et),qt,Jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(rs.upload(P,fs(Et),qt,Jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Bt.setValue(P,"center",k.center),Bt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Bt.setValue(P,"normalMatrix",k.normalMatrix),Bt.setValue(P,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let ge=z.uniformsGroups;for(let Ce=0,sn=ge.length;Ce<sn;Ce++){let hc=ge[Ce];St.update(hc,me),St.bind(hc,me)}}return me}function ms(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function gs(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,I,W){let z=Vt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Vt.get(v.texture).__webglTexture=I,Vt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let W=Vt.get(v);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,W=0){it=v,j=I,G=W;let z=null,k=!1,mt=!1;if(v){let U=Vt.get(v);if(U.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(P.FRAMEBUFFER,U.__webglFramebuffer),gt.copy(v.viewport),Rt.copy(v.scissor),Qt=v.scissorTest,ft.viewport(gt),ft.scissor(Rt),ft.setScissorTest(Qt),q=-1;return}else if(U.__webglFramebuffer===void 0)Jt.setupRenderTarget(v);else if(U.__hasExternalTextures)Jt.rebindTextures(v,Vt.get(v.texture).__webglTexture,Vt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let rt=v.depthTexture;if(U.__boundDepthTexture!==rt){if(rt!==null&&Vt.has(rt)&&(v.width!==rt.image.width||v.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(v)}}let V=v.texture;(V.isData3DTexture||V.isDataArrayTexture||V.isCompressedArrayTexture)&&(mt=!0);let Q=Vt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Q[I])?z=Q[I][W]:z=Q[I],k=!0):v.samples>0&&Jt.useMultisampledRTT(v)===!1?z=Vt.get(v).__webglMultisampledFramebuffer:Array.isArray(Q)?z=Q[W]:z=Q,gt.copy(v.viewport),Rt.copy(v.scissor),Qt=v.scissorTest}else gt.copy(kt).multiplyScalar(bt).round(),Rt.copy(zt).multiplyScalar(bt).round(),Qt=ae;if(W!==0&&(z=D),ft.bindFramebuffer(P.FRAMEBUFFER,z)&&ft.drawBuffers(v,z),ft.viewport(gt),ft.scissor(Rt),ft.setScissorTest(Qt),k){let U=Vt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,U.__webglTexture,W)}else if(mt){let U=I;for(let V=0;V<v.textures.length;V++){let Q=Vt.get(v.textures[V]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+V,Q.__webglTexture,W,U)}}else if(v!==null&&W!==0){let U=Vt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,U.__webglTexture,W)}q=-1};function Yn(v){let I=Vt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=fe.textureFormatReadable(v.format),I.__typeReadable=fe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,W,z,k,mt,L,U=0){if(!(v&&v.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let V=Vt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&L!==void 0&&(V=V[L]),Array.isArray(V)&&(V=V[0]),V){let Q=ft.getBoundFramebuffer(P.READ_FRAMEBUFFER);ft.bindFramebuffer(P.READ_FRAMEBUFFER,V);try{let rt=v.textures[U],vt=rt.format,lt=rt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+U);let ct=Yn(rt);if(ct.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-z&&W>=0&&W<=v.height-k&&P.readPixels(I,W,z,k,ht.convert(vt),ht.convert(lt),mt)}finally{ft.bindFramebuffer(P.READ_FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(v,I,W,z,k,mt,L,U=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let V=Vt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&L!==void 0&&(V=V[L]),Array.isArray(V)&&(V=V[0]),V)if(I>=0&&I<=v.width-z&&W>=0&&W<=v.height-k){let Q=ft.getBoundFramebuffer(P.READ_FRAMEBUFFER);ft.bindFramebuffer(P.READ_FRAMEBUFFER,V);let rt=v.textures[U],vt=rt.format,lt=rt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+U);let ct=Yn(rt);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(I,W,z,k,ht.convert(vt),ht.convert(lt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(P.READ_FRAMEBUFFER,Q);let Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Th(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ut),P.deleteSync(Gt),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,W=0){let z=Math.pow(2,-W),k=Math.floor(v.image.width*z),mt=Math.floor(v.image.height*z),L=I!==null?I.x:0,U=I!==null?I.y:0;Jt.setTexture2D(v,0),ft.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,L,U,k,mt),ft.unbindTexture()},this.copyTextureToTexture=function(v,I,W=null,z=null,k=0,mt=0){let L,U,V,Q,rt,vt,lt,ct,Ut,Gt=v.isCompressedTexture?v.mipmaps[mt]:v.image;if(W!==null)L=W.max.x-W.min.x,U=W.max.y-W.min.y,V=W.isBox3?W.max.z-W.min.z:1,Q=W.min.x,rt=W.min.y,vt=W.isBox3?W.min.z:0;else{let Bt=Math.pow(2,-k);L=Math.floor(v.width*Bt),U=Math.floor(v.height*Bt),v.isDataArrayTexture?V=Gt.depth:v.isData3DTexture?V=Math.floor(Gt.depth*Bt):V=1,Q=0,rt=0,vt=0}z!==null?(lt=z.x,ct=z.y,Ut=z.z):(lt=0,ct=0,Ut=0);let Kt=ht.convert(I.format),de=ht.convert(I.type),Et;I.isData3DTexture?(Jt.setTexture3D(I,0),Et=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Jt.setTexture2DArray(I,0),Et=P.TEXTURE_2D_ARRAY):(Jt.setTexture2D(I,0),Et=P.TEXTURE_2D),ft.activeTexture(P.TEXTURE0),ft.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ft.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ft.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let pe=ft.getParameter(P.UNPACK_ROW_LENGTH),Wt=ft.getParameter(P.UNPACK_IMAGE_HEIGHT),Be=ft.getParameter(P.UNPACK_SKIP_PIXELS),me=ft.getParameter(P.UNPACK_SKIP_ROWS),qe=ft.getParameter(P.UNPACK_SKIP_IMAGES);ft.pixelStorei(P.UNPACK_ROW_LENGTH,Gt.width),ft.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Gt.height),ft.pixelStorei(P.UNPACK_SKIP_PIXELS,Q),ft.pixelStorei(P.UNPACK_SKIP_ROWS,rt),ft.pixelStorei(P.UNPACK_SKIP_IMAGES,vt);let ze=v.isDataArrayTexture||v.isData3DTexture,oe=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Bt=Vt.get(v),qt=Vt.get(I),ve=Vt.get(Bt.__renderTarget),ge=Vt.get(qt.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,ve.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ce=0;Ce<V;Ce++)ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(v).__webglTexture,k,vt+Ce),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.get(I).__webglTexture,mt,Ut+Ce)),P.blitFramebuffer(Q,rt,Q+L,rt+U,lt,ct,lt+L,ct+U,P.DEPTH_BUFFER_BIT,P.NEAREST);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Vt.has(v)){let Bt=Vt.get(v),qt=Vt.get(I);ft.bindFramebuffer(P.READ_FRAMEBUFFER,H),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,X);for(let ve=0;ve<V;ve++)ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,k,vt+ve):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,k),oe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,mt,Ut+ve):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,mt),k!==0?P.blitFramebuffer(Q,rt,Q+L,rt+U,lt,ct,lt+L,ct+U,P.COLOR_BUFFER_BIT,P.NEAREST):oe?P.copyTexSubImage3D(Et,mt,lt,ct,Ut+ve,Q,rt,L,U):P.copyTexSubImage2D(Et,mt,lt,ct,Q,rt,L,U);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else oe?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Et,mt,lt,ct,Ut,L,U,V,Kt,de,Gt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,mt,lt,ct,Ut,Gt.width,Gt.height,V,Kt,Gt.data):P.texSubImage3D(Et,mt,lt,ct,Ut,L,U,V,Kt,de,Gt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,lt,ct,L,U,Kt,de,Gt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,lt,ct,Gt.width,Gt.height,Kt,Gt.data):P.texSubImage2D(P.TEXTURE_2D,mt,lt,ct,L,U,Kt,de,Gt);ft.pixelStorei(P.UNPACK_ROW_LENGTH,pe),ft.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt),ft.pixelStorei(P.UNPACK_SKIP_PIXELS,Be),ft.pixelStorei(P.UNPACK_SKIP_ROWS,me),ft.pixelStorei(P.UNPACK_SKIP_IMAGES,qe),mt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(v){Vt.get(v).__webglFramebuffer===void 0&&Jt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Jt.setTextureCube(v,0):v.isData3DTexture?Jt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Jt.setTexture2DArray(v,0):Jt.setTexture2D(v,0),ft.unbindTexture()},this.resetState=function(){j=0,G=0,it=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var lc=`
  #define PI 3.14159265
  uniform float uTime, uCurl, uG, uTh, uAmp, uDelta, uFL, uDpr, uPush, uAspect, uFocus, uAper, uMask, uInside;
  uniform vec3 uOff, uAxis; uniform vec2 uS, uMouse; uniform mat3 uRot; uniform vec4 uPulse;
  float eio(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.)/2.; }
  vec3 rotA(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v*c + cross(k, v)*s + k*dot(k, v)*(1. - c); }
  /* un point du globe, de la toile ouverte (uCurl = 0) au globe ferm\xE9 (uCurl = 1) */
  vec3 net(vec3 p, vec2 lp, out float e, out float h){
    float del = abs(lp.x)/PI; e = eio(clamp((uCurl - del*.3)/.7, 0., 1.)); h = 0.;
    vec3 g = uRot*p; if (e > .9995) return g;
    float su = lp.x*mix(uS.x, 1., e), sv = lp.y*mix(uS.y, 1., e); vec3 q;
    if (e < .002) q = vec3(su, sv, 1.);
    else { float rho = 1./e, a = su/rho, b = sv/rho; q = vec3(rho*cos(b)*sin(a), rho*sin(b), rho*cos(b)*cos(a) - rho + 1.); }
    h = sin(su*1.35 + uTime*.45)*cos(sv*1.25 + uTime*.32) + .5*sin(su*2.4 - uTime*.38 + sv*1.9) + .22*sin(su*4.6 + sv*3.4 + uTime*.7);
    q.z += uAmp*(1. - e)*h;
    if (e > 0.) q = rotA(q, uAxis, uDelta*e*e*e*e);
    q.z -= 1.; q *= uG;
    float c = cos(uTh), s = sin(uTh);
    return vec3(q.x, q.y*c - q.z*s, q.y*s + q.z*c + 1.) + uOff;
  }
  /* la souris \xE9carte la mati\xE8re, un clic envoie une onde */
  vec4 push(vec4 clip){
    if (clip.w < .02) return clip;
    vec2 n = clip.xy/clip.w, d = (n - uMouse)*vec2(uAspect, 1.); float l = length(d) + 1e-4;
    float f = exp(-l*l*14.)*uPush*.11;
    vec2 d2 = (n - uPulse.xy)*vec2(uAspect, 1.); float l2 = length(d2) + 1e-4;
    float w = exp(-pow((l2 - uPulse.z)*7., 2.))*uPulse.w*.07;
    n += (d/l*f + d2/l2*w)/vec2(uAspect, 1.);
    clip.xy = n*clip.w; return clip;
  }
  float edgeFade(vec2 lp, float e){ return mix((1. - smoothstep(1.05, 1.5, abs(lp.y)))*(1. - smoothstep(2.4, 3.1, abs(lp.x))), 1., smoothstep(.3, .95, e)); }
  float textMask(vec4 clip){ vec2 n = clip.xy/max(clip.w, .02); return mix(1., smoothstep(-.42, .12, n.y - max(0., n.x - .1)*.55*step(1., uAspect)), uMask); }
`,fu=lc+`
  attribute vec2 aLP; attribute vec4 aM, aW12, aW3R;
  uniform float uSolid, uFrom, uTo, uMix, uIntro, uWZ, uSizeW, uSize, uRingA; uniform mat3 uRM[3]; uniform vec3 uRR;
  varying vec3 vC; varying float vA, vSoft;
  vec3 ringPos(){
    int i = int(aW3R.z + .5); float a = aW3R.w + uTime*(i == 1 ? -.045 : .06), r = i == 0 ? uRR.x : i == 1 ? uRR.y : uRR.z;
    float k = aM.z - .5, j = aM.y - .5; r *= 1. + k*k*k*.9;
    vec3 p = vec3(cos(a)*r, j*j*j*.55, sin(a)*r);
    return i == 0 ? uRM[0]*p : i == 1 ? uRM[1]*p : uRM[2]*p;
  }
  vec3 ambient(){ float a = aM.y*6.2831 + uTime*.05, z = aM.z*2. - 1., r = sqrt(1. - z*z)*(.62 + .34*fract(aM.x*7.)); return vec3(cos(a)*r, z*.8, sin(a)*r); }
  void state(float s, out vec3 p, out float size, out float al, out vec3 col){
    if (s < .5) {
      /* un tissu fin : chaque point est sur un fil de cha\xEEne ou de trame, plus sombre dans les creux */
      float e, h, h2, e2; p = net(position, aLP, e, h); float hx = sin(aLP.x*uS.x*1.35 + .5 + uTime*.45)*cos(aLP.y*uS.y*1.25 + uTime*.32) + .5*sin(aLP.x*uS.x*2.4 + .9 - uTime*.38 + aLP.y*uS.y*1.9);
      float sl = clamp((h - hx)*.75 + .5, 0., 1.);
      size = uSize*(.95 + .55*(1. - sl)); al = (.30 + .66*(1. - sl))*mix(1., .55, e)*edgeFade(aLP, e);
      col = mix(vec3(.02, .17, .58), vec3(.30, .64, 1.), sl); col = mix(col, vec3(.09, .42, .92), e);
    } else if (s < 1.5) { p = ringPos(); size = uSize*(.5 + .7*aM.y); al = (.25 + .6*aM.x)*uRingA; col = mix(vec3(.12, .45, .95), vec3(.4, .7, 1.), aM.z); }
    else if (s < 4.5) {
      vec2 w = s < 2.5 ? aW12.xy : s < 3.5 ? aW12.zw : aW3R.xy;
      p = vec3(w, uWZ + (aM.y - .5)*.012 + sin(uTime*1.3 + aM.z*30.)*.0015); size = uSizeW*(.85 + .5*aM.y); al = 1. - uSolid;
      col = mix(vec3(.004, .137, .376), vec3(.09, .38, .9), smoothstep(.45, 1., aM.z));
    } else { p = ambient(); size = uSize*(.25 + .5*aM.y); al = step(.9, aM.x)*(.25 + .5*aM.y); col = vec3(.12, .47, .96); }
  }
  void main(){
    vec3 p0, p1, c0, c1; float s0, s1, a0, a1;
    state(uFrom, p0, s0, a0, c0); vec3 p = p0, col = c0; float size = s0, al = a0;
    if (uMix > 0.) {
      state(uTo, p1, s1, a1, c1);
      float u = eio(clamp((uMix - aM.y*.38)/.62, 0., 1.)), k = sin(u*PI);
      p = mix(p0, p1, u); size = mix(s0, s1, u); al = mix(a0, a1, u); col = mix(c0, c1, u);
      p += k*.13*vec3(sin(aM.z*40. + p.y*5.), cos(aM.x*50. + p.x*5.), sin(aM.y*60.));
    }
    /* ouverture : la poussi\xE8re arrive du fond en spirale et se tisse */
    if (uIntro < 1.) {
      float u = clamp((uIntro - aM.z*.45)/.55, 0., 1.), v = 1. - pow(1. - u, 4.), an = aM.x*6.2831 + (1. - v)*4., r = 1.2 + aM.y*7.;
      p = mix(vec3(cos(an)*r, sin(an)*r*.6, -26. + aM.z*30.), p, v); al *= smoothstep(0., .25, u);
    }
    vec4 mv = modelViewMatrix*vec4(p, 1.); float z = -mv.z;
    gl_Position = push(projectionMatrix*mv);
    float px = size*uFL/max(z, .02), coc = uAper*uFL*abs(1./max(z, .05) - 1./uFocus)*.01;
    float tot = min(px + coc, 26.*uDpr); vSoft = clamp(coc/(tot + .001), 0., 1.);
    vA = al*min(1., px*px/(tot*tot)*1.6 + .02)*smoothstep(.04, .22, z)*(1. - .8*smoothstep(8., 20., z))*textMask(gl_Position);
    if (px < .6*uDpr) { vA *= px/(.6*uDpr); tot = max(tot, .6*uDpr); }
    gl_PointSize = tot*2. + 1.; vC = col; if (z < .03 || vA < .004) gl_Position = vec4(2., 2., 2., 1.);
  }`,pu=`
  varying vec3 vC; varying float vA, vSoft;
  void main(){ float r = length(gl_PointCoord - .5)*2.; float a = 1. - smoothstep(mix(.55, .1, vSoft), 1., r); if (a*vA < .004) discard; gl_FragColor = vec4(vC, a*vA); }`,mu=lc+`
  attribute vec2 aLP; attribute float aR; uniform float uRev, uIntro, uNodeA; varying float vA, vM, vD, vSoft, vH;
  void main(){
    float e, h; vec3 p = net(position, aLP, e, h); vec3 g = uRot*position;
    if (uIntro < 1.) { float u = clamp((uIntro - .35 - aR*.3)/.35, 0., 1.); p.y += pow(1. - u, 3.)*2.5; vA = u; } else vA = 1.;
    p = mix(p, p*mix(1.006, .975, uInside), e);
    vec4 wp = modelMatrix*vec4(p, 1.), mv = viewMatrix*wp; float z = -mv.z;
    vec3 n = normalize(mat3(modelMatrix)*g), v = normalize(cameraPosition - wp.xyz);
    float d = (dot(n, v) + 1.)/2.; vM = uRev*(1. - uInside)*step(.9, e); vD = mix(1., d, vM); vH = clamp(h*.42 + .5, 0., 1.);
    float sc = length(modelMatrix[0].xyz);
    float px = mix(.0080, (.55 + 1.5*vD)/200., smoothstep(.5, 1., e))*sc*uFL/max(z, .02);
    float coc = uAper*uFL*abs(1./max(z, .05) - 1./uFocus)*.01*(1. - vM); float tot = min(px + coc, 34.*uDpr); vSoft = clamp(coc/(tot + .001), 0., 1.);
    gl_Position = push(projectionMatrix*mv); gl_Position.z -= .0012*gl_Position.w*vM;
    vA *= min(1., px*px/(tot*tot)*1.5 + .03)*mix(1., .12 + .88*vD*vD, vM)*smoothstep(.08, .4, z)*(1. - .8*smoothstep(8., 18., z))*textMask(gl_Position)*uNodeA*edgeFade(aLP, e);
    gl_PointSize = max(tot, .7*uDpr)*2. + 1.; if (z < .05) gl_Position = vec4(2., 2., 2., 1.);
  }`,gu=`
  varying float vA, vM, vD, vSoft, vH;
  void main(){
    vec2 q = (gl_PointCoord - .5)*2.; float r = length(q); if (r > 1.) discard;
    vec3 n = vec3(q.x, -q.y, sqrt(1. - r*r)); float l = dot(n, normalize(vec3(-.5, .65, .6)));
    vec3 net = mix(vec3(.02, .16, .52), mix(vec3(.13, .46, .98), vec3(.3, .64, 1.), vH), .5 + .5*l) + pow(max(l, 0.), 22.)*.75;
    vec3 glo = mix(vec3(.35, .66, 1.), vec3(.76, .91, 1.), vD)*(vec3(.80, .86, .97) + vec3(.26, .20, .08)*l) + pow(max(l, 0.), 18.)*.4;
    float a = 1. - smoothstep(mix(.8, .15, vSoft), 1., r);
    gl_FragColor = vec4(mix(net, glo, vM), a*vA);
  }`,_u=lc+`
  attribute vec3 aA, aB; attribute vec4 aLP; attribute vec2 aM; uniform float uIntro, uRev, uLineA; uniform vec2 uRes;
  varying float vT, vS, vA, vM, vR, vLen;
  void main(){
    float ea, eb, ha, hb; vec3 a = net(aA, aLP.xy, ea, ha), b = net(aB, aLP.zw, eb, hb); float e = max(ea, eb);
    vec4 wa = modelMatrix*vec4(a*mix(1., mix(1.004, .975, uInside), ea), 1.), wb = modelMatrix*vec4(b*mix(1., mix(1.004, .975, uInside), eb), 1.);
    vec4 ca = projectionMatrix*viewMatrix*wa, cb = projectionMatrix*viewMatrix*wb;
    vT = position.x; vS = position.y; vR = aM.x; vLen = distance(a, b); vM = uRev*(1. - uInside)*step(.9, e);
    if (ca.w < .03 || cb.w < .03) { gl_Position = vec4(2., 2., 2., 1.); return; }
    ca = push(ca); cb = push(cb);
    vec2 na = ca.xy/ca.w*uRes, nb = cb.xy/cb.w*uRes, dir = normalize(nb - na + 1e-5); vec4 c = position.x < .5 ? ca : cb;
    float w = clamp(mix(.0013, .0028, e)*length(modelMatrix[0].xyz)*uFL/c.w, .3*uDpr, 2.4*uDpr);
    c.xy += vec2(-dir.y, dir.x)*position.y*(w + .8)/uRes*2.*c.w*.5*2.; c.z -= .0006*c.w*vM; gl_Position = c;
    vec3 n = normalize(mat3(modelMatrix)*(uRot*aA)), v = normalize(cameraPosition - wa.xyz);
    vA = uLineA*mix(aM.y, 1., smoothstep(.75, .95, e))*smoothstep(.7, 1., uIntro)*smoothstep(.1, .5, c.w)*(1. - .85*smoothstep(7., 17., c.w))*textMask(c)*edgeFade(aLP.xy, e)*mix(1., smoothstep(-.1, .7, dot(n, v)), vM);
  }`,xu=`
  uniform float uTime; varying float vT, vS, vA, vM, vR, vLen;
  void main(){
    float f = fract(vT*.35 - uTime*(.12 + .1*vR) + vR*9.), p = smoothstep(.86, .98, f)*(1. - smoothstep(.98, 1., f))*step(.45, vR);
    float s = 1. - smoothstep(.35, 1., abs(vS)); vec3 net = mix(vec3(.09, .42, .92), vec3(.15, .62, 1.), p), glo = mix(vec3(.42, .72, 1.), vec3(.88, .97, 1.), p);
    float a = vA*s*mix(.17 + .7*p, .07 + .8*p, vM); if (a < .004) discard; gl_FragColor = vec4(mix(net, glo, vM), a);
  }`,vu=`
  varying vec3 vN, vV, vP, vW; varying vec4 vClip;
  void main(){ vec4 w = modelMatrix*vec4(position, 1.), mv = viewMatrix*w; vP = position; vW = w.xyz; vN = normalize(normalMatrix*normal); vV = -mv.xyz; gl_Position = projectionMatrix*mv; vClip = gl_Position; }`,yu=`
  uniform float uRev, uPortal, uTime, uAspect, uFlash, uSc; uniform vec2 uLight; varying vec3 vN, vV, vP, vW; varying vec4 vClip;
  float hash(vec3 p){ p = fract(p*.3183 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
  float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3. - 2.*f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float box(vec2 p, vec2 c, vec2 h, float s){ vec2 d = abs(p - c) - h; return (1. - smoothstep(0., s, d.x))*(1. - smoothstep(0., s, d.y)); }
  void main(){
    float nz = noise(vP*7.) *.65 + noise(vP*19.)*.35;
    vec3 rim = vec3(0.); 
    if (uPortal > 0.) { float d = distance(vW, cameraPosition)/uSc - uPortal + (nz - .5)*.16; if (d < 0.) discard; rim = vec3(.35, .68, 1.)*(1. - smoothstep(0., .05, d)) + vec3(.5, .3, .1)*(1. - smoothstep(0., .012, d)); }
    vec3 v = normalize(vV), n = normalize(vN);
    if (!gl_FrontFacing) {
      if (uRev < .5) discard;
      vec2 s = vClip.xy/vClip.w*vec2(max(uAspect, .75), 1.); float r = length(s);
      vec3 c = mix(vec3(.985, .995, 1.), vec3(.80, .895, 1.), smoothstep(.15, 1.05, r)); c = mix(c, vec3(.50, .73, 1.), smoothstep(.85, 2.1, r));
      float an = atan(s.y, s.x), ray = sin(an*9. + uTime*.12) + sin(an*17. - uTime*.17 + 1.) ; c += ray*.006*smoothstep(.2, 1.2, r);
      gl_FragColor = vec4(c, 1.); return;
    }
    vec2 q = n.xy - vec2(-.35, .4); float g = length(q)/1.05;
    float ink = g*1.05 + (nz - .5)*.35 - uRev*2.7; if (ink > 0.) discard;
    float edge = (1. - smoothstep(0., .16, -ink))*step(uRev, .999);
    vec3 c = g < .6 ? mix(vec3(.122, .388, .847), vec3(.051, .184, .471), clamp((g - .06)/.54, 0., 1.)) : mix(vec3(.051, .184, .471), vec3(.027, .102, .271), clamp((g - .6)/.4, 0., 1.));
    float nv = max(dot(n, v), 0.), fr = pow(1. - nv, 4.); vec3 R = reflect(-v, n); vec2 rp = R.xy - uLight*.10;
    /* grande fen\xEAtre en haut \xE0 gauche, bande \xE0 droite, sol clair en bas */
    vec2 w = (n.xy - uLight*.03)/max(n.z, .2) - vec2(-.60, .66); w = vec2(w.x*.94 - w.y*.34, w.x*.34 + w.y*.94);
    float b1 = box(w, vec2(0.), vec2(.17, .15), .03)*(1. - .8*(1. - smoothstep(.006, .016, abs(w.x))))*(1. - .8*(1. - smoothstep(.006, .016, abs(w.y))));
    c += vec3(.62, .82, 1.)*b1*(.26 + .9*(w.y + .15));
    c += vec3(.42, .72, 1.)*smoothstep(.45, .95, n.x*.93 + n.y*.1)*smoothstep(.62, .42, nv)*smoothstep(.12, .3, nv)*.42;
    c += vec3(.35, .62, 1.)*smoothstep(-.15, -1., R.y)*(.06 + .75*fr);
    c = mix(c, vec3(.60, .81, 1.), fr*.62);
    c += vec3(.35, .7, 1.)*edge*1.2 + vec3(.3, .55, 1.)*uFlash*.4*(1. - g*.6) + rim;
    gl_FragColor = vec4(c, 1.);
  }`,Mu=`
  attribute float aU; uniform float uGrow, uSc; varying float vU; varying vec3 vN, vV;
  void main(){ vU = aU; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position + normal*uGrow, 1.); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,Su=`
  uniform float uProg, uA, uSat, uHasSat, uH; varying float vU; varying vec3 vN, vV;
  void main(){
    if (vU > uProg) discard; vec3 n = normalize(vN), v = normalize(vV); float l = dot(n, normalize(vec3(-.4, .8, .5)));
    vec3 c = mix(vec3(.08, .36, .88), vec3(.36, .68, 1.), .5 + .5*l) + pow(max(dot(reflect(-v, n), normalize(vec3(-.4, .8, .5))), 0.), 24.)*.8;
    float t = fract(uSat - vU), tr = uHasSat*pow(max(0., 1. - t/.2), 2.); c = mix(c, vec3(.78, .92, 1.), tr*.8);
    float head = 1. - smoothstep(0., .05, uProg - vU); head *= step(uProg, .999); c = mix(c, vec3(1.), head*.7);
    gl_FragColor = vec4(c, clamp(uA + tr*.4 + uH*.4, 0., 1.));
  }`;var bu="data:image/webp;base64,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";var dr=document.documentElement,ls=document.getElementById("scene"),cc=7,Ie=dr.classList.contains("static"),li=Math.PI,cs=li*2,vn=(i,t,e)=>i<t?t:i>e?e:i,nn=(i,t,e)=>i+(t-i)*e,Ae=(i,t,e)=>(e=vn((e-i)/(t-i),0,1),e*e*(3-2*e)),Au=i=>1-Math.pow(1-i,3),Tu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,C0=i=>(i=(i+li)%cs,i<0&&(i+=cs),i-li),oi=i=>[...document.querySelectorAll(i)],hs=null,Un=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer: coarse)").matches;try{hs=new To({canvas:ls,antialias:!0,powerPreference:"high-performance"})}catch{}hs?I0():(dr.classList.remove("live"),dr.classList.add("static","nogl"));function I0(){hs.outputColorSpace=_i;let i=new Cs,t=new We(30,1,.01,80),e=new En;i.add(e);let n=1,s=1,r=1,a=Math.min(devicePixelRatio||1,Un?1.5:2),o=1,l=Un?650:1150,c=Un?15e3:58e3,h=.9,f=new he().makeRotationZ(.12).multiply(new he().makeRotationX(-.38)),u=new N(0,1,0).applyMatrix4(f),p=new Float32Array(l*3),_=new Float32Array(l*2);{let L=li*(3-Math.sqrt(5)),U=f.clone().multiply(new he().makeRotationY(h)),V=new N;for(let Q=0;Q<l;Q++){let rt=1-Q/(l-1)*2,vt=Math.sqrt(Math.max(0,1-rt*rt)),lt=L*Q;p[Q*3]=Math.cos(lt)*vt,p[Q*3+1]=-rt,p[Q*3+2]=Math.sin(lt)*vt,V.set(p[Q*3],-rt,p[Q*3+2]).applyMatrix4(U),_[Q*2]=Math.atan2(V.x,V.z),_[Q*2+1]=Math.asin(vn(V.y,-1,1))}}let y=[];{let L=new Set;for(let U=0;U<l;U++){let V=[[9,-1],[9,-1],[9,-1]];for(let Q=0;Q<l;Q++){if(Q===U)continue;let rt=(p[Q*3]-p[U*3])**2+(p[Q*3+1]-p[U*3+1])**2+(p[Q*3+2]-p[U*3+2])**2;rt<V[2][0]&&(V[2]=[rt,Q],V[2][0]<V[1][0]&&V.splice(1,2,V[2],V[1]),V[1][0]<V[0][0]&&V.splice(0,2,V[1],V[0]))}for(let[,Q]of V){let rt=Math.min(U,Q)*l+Math.max(U,Q);L.has(rt)||(L.add(rt),y.push([Math.min(U,Q),Math.max(U,Q)]))}}}let m=([L,U])=>Math.abs(_[L*2]-_[U*2])<.9?1:0,d=L=>({value:L}),M={uTime:d(0),uCurl:d(0),uG:d(1),uTh:d(0),uAmp:d(0),uDelta:d(0),uFL:d(1),uDpr:d(1),uPush:d(0),uAspect:d(1),uFocus:d(5),uAper:d(0),uMask:d(0),uInside:d(0),uOff:d(new N),uAxis:d(u),uS:d(new At(1,1)),uMouse:d(new At(9,9)),uRot:d(new Xt),uPulse:d(new ye(9,9,0,0)),uIntro:d(0),uRev:d(0),uRes:d(new At(1,1)),uFlash:d(0),uSc:d(1),uLight:d(new At)},w=(L,U,V,Q)=>new on(Object.assign({vertexShader:L,fragmentShader:U,uniforms:Object.assign({},M,V),transparent:!0,depthWrite:!1},Q)),S=(L,U,V)=>(L.frustumCulled=!1,L.renderOrder=U,(V||i).add(L),L);S(new De(new mn(2,2),w("varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",`
    varying vec2 v; uniform vec2 uLight; uniform float uAspect;
    void main(){ vec3 c = mix(vec3(.898, .935, .992), vec3(.965, .98, 1.), smoothstep(-1., .7, v.y)); float d = length((v - vec2(-.25, .45) - uLight*vec2(.12, -.08))*vec2(uAspect, 1.));
      c = mix(c, vec3(1.), .75*exp(-d*d*.9)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2)))*43758.5) - .5)/200.; gl_FragColor = vec4(c, 1.); }`,{},{depthTest:!1,transparent:!1})),0);let R=S(new De(new mn(2,2),w("varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.) + vec4(position.xy*2.35*length(modelMatrix[0].xyz), 0., 0.)); }","varying vec2 v; uniform float uA; void main(){ float r = length(v); gl_FragColor = vec4(.18, .55, 1., uA*pow(max(0., 1. - r), 1.6)); }",{uA:d(0)},{depthTest:!1})),1,e),T=d(0),g=S(new De(new Zs(1,Un?64:112,Un?48:80),w(vu,yu,{uPortal:T},{side:tn,transparent:!1,depthWrite:!0})),2,e);{let L=new js;L.setAttribute("position",new we(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),L.setIndex([0,1,2,0,2,3]);let U=[],V=[],Q=[],rt=[];for(let vt of y){let[lt,ct]=vt;U.push(p[lt*3],p[lt*3+1],p[lt*3+2]),V.push(p[ct*3],p[ct*3+1],p[ct*3+2]),Q.push(_[lt*2],_[lt*2+1],_[ct*2],_[ct*2+1]),rt.push(Math.random(),m(vt))}[["aA",U,3],["aB",V,3],["aLP",Q,4],["aM",rt,2]].forEach(([vt,lt,ct])=>L.setAttribute(vt,new Ns(new Float32Array(lt),ct))),L.instanceCount=y.length;var b=S(new De(L,w(_u,xu,{uLineA:d(1)},{side:tn})),4,e)}{let L=new Oe;L.setAttribute("position",new we(p,3)),L.setAttribute("aLP",new we(_,2)),L.setAttribute("aR",new we(new Float32Array(l).map(Math.random),1));var O=S(new yi(L,w(mu,gu,{uNodeA:d(1)})),4.5,e)}let C=[1.62,1.95,2.3],F=[[.42,-.5],[.9,.3],[-.25,.85]],Y=[.95,.75,.6],D=[new Xt,new Xt,new Xt],H=[new he,new he,new he],X=C.map((L,U)=>{let V=new Js(L,[.0072,.0058,.005][U],10,Un?180:320),Q=V.attributes.uv.count,rt=new Float32Array(Q);for(let lt=0;lt<Q;lt++)rt[lt]=V.attributes.uv.getX(lt);V.rotateX(li/2),V.setAttribute("aU",new we(rt,1));let vt=S(new De(V,w(Mu,Su,{uProg:d(0),uA:d(Y[U]),uSat:d(0),uHasSat:d(U?0:1),uH:d(0),uGrow:d(0)})),3,e);return vt.matrixAutoUpdate=!1,vt.h=0,vt}),j=d(0),G=new Oe;G.setAttribute("position",new we(new Float32Array(3),3));let it=S(new yi(G,w("uniform float uFL; void main(){ vec4 m = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp(.21*length(modelMatrix[0].xyz)*uFL/-m.z, 6., 400.); }","uniform float uSatA; void main(){ float r = length(gl_PointCoord - .5)*2.; float g = pow(max(0., 1. - r), 2.4), k = 1. - smoothstep(.15, .19, r); gl_FragColor = vec4(mix(vec3(.2, .56, 1.), vec3(1.), max(k, g*g)), max(g, k)*uSatA); }",{uSatA:j})),7,e),q={uSolid:d(0),uFrom:d(0),uTo:d(1),uMix:d(0),uWZ:d(-.8),uSizeW:d(.001),uSize:d(Un?.0052:.0042),uRingA:d(1),uRM:d(D),uRR:d(new N(...C))},et=new Oe,gt=new we(new Float32Array(c*4),4),Rt=new we(new Float32Array(c*4),4);{let L=new Float32Array(c*3),U=new Float32Array(c*2),V=new Float32Array(c*4),Q=f.clone().multiply(new he().makeRotationY(h)).invert(),rt=new N,vt=Un?74:128,lt=Math.ceil(c/vt),ct=Un?7919:22769;for(let Ut=0;Ut<c;Ut++){let Gt=Ut*ct%c,Kt=(Math.floor(Gt/lt)+.5)/vt,Et=((Gt%lt+Math.floor(Gt/lt)%2*.5)/lt-.5)*cs*.86,pe=(Kt-.5)*li*.92;rt.set(Math.cos(pe)*Math.sin(Et),Math.sin(pe),Math.cos(pe)*Math.cos(Et)).applyMatrix4(Q),rt.toArray(L,Ut*3),U.set([Et,pe],Ut*2),V.set([Math.random(),Math.random(),Math.random(),1],Ut*4);let Wt=Math.random();Rt.array[Ut*4+2]=Wt<.42?0:Wt<.74?1:2,Rt.array[Ut*4+3]=Math.random()*cs}et.setAttribute("position",new we(L,3)),et.setAttribute("aLP",new we(U,2)),et.setAttribute("aM",new we(V,4)),et.setAttribute("aW12",gt),et.setAttribute("aW3R",Rt)}let Qt=S(new yi(et,w(fu,pu,q)),5,e),$=[0,1,2].map(()=>{let L=S(new De(new mn(1,1),w("varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }","varying vec2 v; uniform sampler2D uT; uniform float uA; void main(){ float a = texture2D(uT, v).a; gl_FragColor = vec4(mix(vec3(.004, .137, .376), vec3(.03, .22, .58), v.x), a*uA); }",{uT:d(null),uA:d(0)},{depthTest:!1})),5.5);return L.visible=!1,L}),Tt=.001,Ct=new En;i.add(Ct);let Ft=d(0),bt=d(null),Ot=1,xe=.561;{let L=new Ki,U=Ot/2+.012,V=xe/2+.012,Q=.03;L.moveTo(-U+Q,-V),L.lineTo(U-Q,-V),L.quadraticCurveTo(U,-V,U,-V+Q),L.lineTo(U,V-Q),L.quadraticCurveTo(U,V,U-Q,V),L.lineTo(-U+Q,V),L.quadraticCurveTo(-U,V,-U,V-Q),L.lineTo(-U,-V+Q),L.quadraticCurveTo(-U,-V,-U+Q,-V);let rt=new Ys(L,{depth:.02,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:4,curveSegments:14});rt.translate(0,0,-.027),S(new De(new mn(1.7,1.25),w("varying vec2 v; void main(){ v = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }","varying vec2 v; uniform float uShow; void main(){ vec2 d = max(abs(v) - vec2(.42, .32), 0.); gl_FragColor = vec4(.0, .16, .5, .42*uShow*pow(max(0., 1. - length(d)*1.85), 2.2)); }",{uShow:Ft},{depthTest:!1})),8,Ct).position.set(.03,-.075,-.1),S(new De(rt,w("varying vec3 n, v; void main(){ n = normalize(normalMatrix*normal); vec4 m = modelViewMatrix*vec4(position,1.); v = -m.xyz; gl_Position = projectionMatrix*m; }","varying vec3 n, v; uniform float uShow; void main(){ vec3 N = normalize(n); float l = max(dot(N, normalize(vec3(-.5, .8, .5))), 0.), f = pow(1. - max(dot(N, normalize(v)), 0.), 3.); vec3 c = mix(vec3(.03, .1, .27), vec3(.3, .56, .95), l*l) + f*vec3(.5, .7, .9); gl_FragColor = vec4(c, uShow); }",{uShow:Ft},{depthWrite:!0})),9,Ct),S(new De(new mn(Ot,xe),w("varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }",`
      varying vec2 v; uniform sampler2D uTex; uniform float uShow; uniform vec2 uLight;
      void main(){ vec2 p = (v - .5)*vec2(1., .561), d = abs(p) - vec2(.5, .2805) + .022; float r = length(max(d, 0.)) - .022, a = 1. - smoothstep(-.001, .001, r); if (a < .01) discard;
        vec3 c = texture2D(uTex, v).rgb; float s = p.x + p.y*.6 - uLight.x*.35 - .12; c += vec3(.55, .75, 1.)*(.10*(1. - smoothstep(.0, .13, abs(s))) + .05*(1. - smoothstep(0., .03, abs(s - .2)))); gl_FragColor = vec4(c, a*uShow); }`,{uTex:bt,uShow:Ft})),10,Ct).position.z=.002}let kt=()=>new Ks().load(bu,L=>{L.minFilter=Fe,L.generateMipmaps=!1,L.anisotropy=8,L.colorSpace="",bt.value=L}),zt=[[0,[0,.5,6.4],[0,.1,0],1],[.45,[0,.42,6],[0,0,0],.98],[1.05,[.1,.1,3.9],[0,-.55,-2],.8],[1.75,[.35,-.2,1.3],[0,-.55,-5],.74],[2.4,[-.9,.7,6.6],[-.6,0,0],.95],[3,[0,0,7],[0,0,0],1],[3.55,[4.3,1.7,4.6],[0,0,0],1],[3.98,[1.95,.55,1.75],[0,0,0],.84],[4.42,[0,0,.05],[0,0,-1],.62],[5.12,[0,0,.05],[0,0,-1],.62],[5.42,[0,0,.42],[0,0,-1],.62],[5.95,[0,0,.36],[0,0,-1],.62],[6.4,[0,0,7],[0,0,0],1],[7,[0,0,7],[0,0,0],1]],ae=(L,U)=>L[0]===U[0]&&L[1]===U[1]&&L[2]===U[2],nt,_t=()=>{nt=zt.map((L,U)=>[1,2].map(V=>{let Q=zt[U-1],rt=zt[U+1];return!Q||!rt||ae(Q[V],L[V])||ae(rt[V],L[V])||L[0]===6.4||L[0]===5.95?[0,0,0]:[0,1,2].map(vt=>(rt[V][vt]-Q[V][vt])/(rt[0]-Q[0]))}))},ut=(L,U,V)=>{let Q=zt[L],rt=zt[L+1],vt=rt[0]-Q[0],lt=nt[L][V-1],ct=nt[L+1][V-1],Ut=U*U,Gt=Ut*U;return[0,1,2].map(Kt=>(2*Gt-3*Ut+1)*Q[V][Kt]+(Gt-2*Ut+U)*lt[Kt]*vt+(3*Ut-2*Gt)*rt[V][Kt]+(Gt-Ut)*ct[Kt]*vt)},Pt=new N,xt=new N,Zt=new N,Dt=new N,jt=1;function se(L,U,V,Q){let rt=0;for(;rt<zt.length-2&&L>zt[rt+1][0];)rt++;let vt=vn((L-zt[rt][0])/(zt[rt+1][0]-zt[rt][0]),0,1);t.position.fromArray(ut(rt,vt,1)),Pt.fromArray(ut(rt,vt,2)),jt=nn(zt[rt][3],zt[rt+1][3],vt*vt*(3-2*vt)),Dt.subVectors(Pt,t.position).normalize(),xt.crossVectors(Dt,Zt.set(0,1,0)).normalize(),Zt.crossVectors(xt,Dt);let lt=Ae(2.5,4.5,t.position.length())*Q;t.position.addScaledVector(xt,U*.22*lt).addScaledVector(Zt,-V*.13*lt),Dt.addScaledVector(xt,U*.03*Q).addScaledVector(Zt,-V*.02*Q),Pt.copy(t.position).add(Dt),t.up.set(0,1,0),t.lookAt(Pt),t.fov=2*Math.atan(s/(2*o*jt))*180/li,t.aspect=n/s,t.updateProjectionMatrix(),t.updateMatrixWorld()}let ce=document.querySelector(".track"),P=document.querySelector(".o-slot"),be=[0,0],ne=.3,fe=!0;function ft(){n=Math.max(2,ls.clientWidth),s=Math.max(2,ls.clientHeight),o=Math.min(s,n*1.45)/(2*Math.tan(li/12)),Me(a);let L=s>n,U=Ie?[0,0,0]:L?[0,-.95,0]:[-1.45,0,0];zt[5][2]=U,zt[6][2]=Ie?[0,0,0]:L?[0,-1,0]:[-1.03,0,.96],_t(),M.uS.value.set(L?.62:1.02,L?1.15:1),Ie||(ce.style.height=Math.round(s*(1+cc*1.15))+"px"),Jt(),fe=!0}function Me(L){r=L,hs.setPixelRatio(L),hs.setSize(n,s,!1),M.uDpr.value=L,M.uRes.value.set(n*L/2,s*L/2),M.uAspect.value=n/s}function Vt(){let L=P.getBoundingClientRect(),U=ls.getBoundingClientRect();L.width&&(be=[(L.left-U.left+L.width/2-n/2)*7/o,-(L.top-U.top+L.height/2-s/2)*7/o],ne=L.height/2*1.04*7/o,fe=!1)}function Jt(){let L=s>n,U=.85,V=o*.62,Q=document.createElement("canvas"),rt=Math.min(2,1600/n),vt=Math.round(n*rt),lt=Math.round(s*rt);Q.width=vt,Q.height=lt;let ct=Q.getContext("2d",{willReadFrequently:!0}),Ut=0;[["sur mesure"],["sans","abonnement"],["\xE0 Lyon"]].forEach((Gt,Kt)=>{L||(Gt=[Gt.join(" ")]),ct.clearRect(0,0,vt,lt);let de=200;ct.font=`700 ${de}px Inter, sans-serif`;let Et=Math.max(...Gt.map(qt=>ct.measureText(qt).width));de=Math.min(de*vt*(L?.86:.74)/Et,lt*(L?.2:.32)),ct.font=`700 ${de}px Inter, sans-serif`,ct.textAlign="center",ct.textBaseline="middle";try{ct.letterSpacing=-de*.03+"px"}catch{}Gt.forEach((qt,ve)=>ct.fillText(qt,vt/2,lt/2+(ve-(Gt.length-1)/2)*de*1.02));let pe=document.createElement("canvas");pe.width=vt,pe.height=lt,pe.getContext("2d").drawImage(Q,0,0);let Wt=$[Kt].material.uniforms.uT;Wt.value&&Wt.value.dispose(),Wt.value=new Fs(pe),Wt.value.generateMipmaps=!1,Wt.value.minFilter=Fe,Wt.value.premultiplyAlpha=!1;let Be=ct.getImageData(0,0,vt,lt).data,me=[];for(let qt=0,ve=vt*lt;qt<ve;qt++)Be[qt*4+3]>140&&me.push(qt);Ut=Math.max(Ut,me.length/rt/rt);let qe=Kt<2?gt:Rt,ze=Kt===1?2:0,oe=me.length/c,Bt=qt=>(qt*7919+Kt*131)%c;for(let qt=0;qt<c;qt++){let ve=me[Math.min(me.length-1,(Bt(qt)+Math.random())*oe|0)]||0;qe.array[qt*4+ze]=(ve%vt+Math.random()-vt/2)/rt*U/V,qe.array[qt*4+ze+1]=-((ve/vt|0)+Math.random()-lt/2)/rt*U/V}}),$.forEach(Gt=>{Gt.scale.set(n*U/V,s*U/V,1),Gt.position.set(0,0,.05-U)}),gt.needsUpdate=Rt.needsUpdate=!0,q.uWZ.value=.05-U,Tt=vn(Math.sqrt(Ut/c)*.84,.7,1.7)*U/V}let A=!1,x=0,B=0,st=h,tt=0,dt=2.25,yt=0,Z=Ie?1:0,K=0,pt=!1,Lt=0,E=0,J=0,at=0,ht=0,Mt=0,St=-1,Ht=oi(".panel[data-in]").map(L=>({el:L,a:+L.dataset.in,b:+L.dataset.out,box:L.querySelector(".box"),v:-1})),ot=oi(".tag"),te=ot.map(L=>L.querySelector("i")),Nt=oi(".leads line"),wt=oi(".leads circle");ot.forEach((L,U)=>{let V=()=>{St=U},Q=()=>{St===U&&(St=-1)};L.addEventListener("pointerenter",V),L.addEventListener("pointerleave",Q),L.addEventListener("focus",V),L.addEventListener("blur",Q)});let ee=oi(".mark .l"),Re=oi(".final-title, .final-sub, .final-cta"),Ye=document.querySelector(".op-sat"),fr=document.querySelector(".orbit-prog"),us=document.querySelector(".leads"),pr=[1,0,2],qn=[[2.92,3.3,0,1],[4.26,4.52,1,2],[4.62,4.74,2,3],[4.85,4.98,3,4],[5.1,5.3,4,5],[5.95,6.35,5,1]],yn=new N,Mn=new he,ci=new he;function Ei(L){let U=vn(L/16.667,.25,3);yt+=L/1e3,Ie&&(x=B=3.45),Z<1&&(Z=Math.min(1,Z+L/2900*(x>.05?3:1))),x+=(B-x)*(1-Math.exp(-L/150)),Math.abs(B-x)<3e-4&&(x=B);let V=1-Math.pow(.93,U);Lt+=(J-Lt)*V,E+=(at-E)*V,ht+=(Mt-ht)*V;let Q=Ae(2.74,2.98,x);Q>.5&&!pt&&(tt=2.6,K=Ie?0:1),pt=Q>.5,tt*=Math.pow(.96,U),K*=Math.pow(.95,U),x>1.9&&(st+=(.0022+tt*.02)*U),dt+=(.011+tt*.03)*U,se(x,Ie?0:Lt,Ie?0:E,1-Ae(6.2,6.5,x));let rt=1-Ae(1.72,2.6,x),vt=Ae(.2,1.1,x),lt=s>n;M.uTime.value=yt,M.uIntro.value=Z,M.uCurl.value=vn((x-1.95)/.85,0,1),M.uTh.value=-nn(lt?.95:1.02,1.42,vt)*rt,M.uG.value=1+nn(1.1,1.55,vt)*rt,M.uOff.value.set(0,nn(lt?.55:.42,-1.05,vt)*rt,nn(-.6,-1.4,vt)*rt),M.uAmp.value=nn(.3,.17,vt)*(.35+.65*rt),M.uDelta.value=C0(st-h),Mn.copy(f).multiply(ci.makeRotationY(st)),M.uRot.value.setFromMatrix4(Mn),M.uFL.value=o*jt*r,M.uMask.value=Ie?0:1-Ae(.35,.8,x),M.uMouse.value.set(Lt,-E),M.uLight.value.set(Lt,E);let ct=t.position.length(),Ut=1-Ae(1,1.25,ct);M.uInside.value=Ut,M.uRev.value=Ie?1:Ae(2.72,3.02,x),M.uFlash.value=K,M.uPush.value=ht*(x<1.9?1:x>4.25&&x<5.2?.45:0);let Gt=M.uPulse.value;Gt.w>.001&&(Gt.z+=L/1e3*1.5,Gt.w*=Math.pow(.965,U)),M.uFocus.value=x<2.6?nn(5.6,2.6,vt):x>4.25&&x<5.3?.85:x>=5.3&&x<6?.95:ct,M.uAper.value=(x<3?1.5*rt:0)+.1*Ae(4.3,4.45,x)*(1-Ae(5.95,6.1,x));let Kt=Tu(vn((x-6.44)/.4,0,1));fe&&Kt>0&&Vt();let de=nn(1,ne,Kt);e.position.set(be[0]*Kt,be[1]*Kt,0),e.scale.setScalar(de),e.updateMatrixWorld(),M.uSc.value=de;let Et=ct-1;T.value=x>3.9&&x<6.4&&Et<1.3?Math.max(0,Et)+.62*Math.pow(vn((1.3-Et)/1.2,0,1),1.3):0,g.visible=x>2.7||Ie,R.visible=Q>0&&Ut<1,R.material.uniforms.uA.value=(Ie?.3:.34*Q)*(1-Ut)*(1+1.3*K),b.material.uniforms.uLineA.value=nn(1,nn(.42,.24,Ae(5.2,5.4,x)),Ut),O.material.uniforms.uNodeA.value=nn(1,nn(.5,.26,Ae(5.2,5.4,x)),Ut);let pe=st*.35;X.forEach((oe,Bt)=>{let qt=H[Bt].makeRotationZ(-F[Bt][1]).multiply(ci.makeRotationX(-F[Bt][0])).multiply(ci.makeRotationY(pe*(Bt%2?-1:1)));D[Bt].setFromMatrix4(qt),oe.matrix.copy(qt),oe.matrixWorldNeedsUpdate=!0;let ve=oe.material.uniforms;ve.uProg.value=Ie?1:Tu(vn((x-(2.98+Bt*.09))/.4,0,1)),oe.visible=ve.uProg.value>0,oe.h+=((St>=0&&Bt===pr[St]?1:0)-oe.h)*.12*U,ve.uH.value=oe.h,ve.uGrow.value=oe.h*.009+(de<.9?(1-de)*.004:0),ve.uSat.value=1-dt/cs%1}),yn.set(Math.cos(dt)*C[0],0,Math.sin(dt)*C[0]).applyMatrix3(D[0]),G.attributes.position.setXYZ(0,yn.x,yn.y,yn.z),G.attributes.position.needsUpdate=!0,j.value=Ie?1:Ae(3.1,3.28,x);let Wt=0,Be=0,me=0;for(let oe of qn)x>=oe[0]&&(x<oe[1]?(Wt=oe[2],Be=oe[3],me=(x-oe[0])/(oe[1]-oe[0])):(Wt=oe[3],Be=Wt,me=0));Ie&&(Wt=1,me=0),q.uFrom.value=Wt,q.uTo.value=Be,q.uMix.value=me,q.uRingA.value=nn(1,.3,Kt);let qe=0;$.forEach((oe,Bt)=>{let qt=Ae(qn[Bt+1][1]-.03,qn[Bt+1][1]+.015,x)*(1-Ae(qn[Bt+2][0]-.005,qn[Bt+2][0]+.03,x));oe.visible=qt>.004,oe.material.uniforms.uA.value=qt,qe=Math.max(qe,qt)}),q.uSizeW.value=Tt,q.uSolid.value=Ae(.35,1,qe);let ze=Ae(5.18,5.26,x)*(x<6.32?1:0);if(Ct.visible=ze>.002&&!!bt.value,Ft.value=ze,Ct.visible){let qt=n/2/(o*.62)*.92,ve=s/2/(o*.62)*.92,ge=Au(vn((x-5.18)/.34,0,1)),Ce=lt?qt*1.72:Math.min(qt*.98,ve*2.1),sn=x-5.65;Ct.scale.setScalar(Ce),Ct.position.set(lt?0:qt*.36,(lt?ve*.2:0)-(1-ge)*.5,-.52-(1-ge)*.3),Ct.rotation.set(.04+E*.07+(1-ge)*.9,(lt?-.16:-.36)+Lt*.12-sn*.22+(1-ge)*-.7,.012)}hs.render(i,t),Ie||mr(de)}let Sn=new N,hi=(L,U)=>{for(let V in U)L.setAttribute(V,U[V])};function mr(){for(let ct of Ht){let Ut=Ae(ct.a,ct.a+.14,x)*(1-Ae(ct.b-.14,ct.b,x));ct.a<0&&(Ut=(1-Ae(ct.b-.2,ct.b,x))*Ae(.45,.75,Z)),!(Math.abs(Ut-ct.v)<.002)&&(ct.v=Ut,ct.el.style.opacity=Ut.toFixed(3),ct.el.style.visibility=Ut>.01?"visible":"hidden",ct.box&&(ct.box.style.transform=`translateY(${((1-Ut)*26).toFixed(1)}px)`))}for(let ct of ee){let Ut=+ct.style.getPropertyValue("--d");ct.style.setProperty("--lp",Au(Ae(6.55+Ut*.035,6.78+Ut*.035,x)).toFixed(3))}let L=Ae(6.74,6.92,x).toFixed(3);for(let ct of Re)ct.style.setProperty("--fo",L);Ye.style.transform=`rotate(${(x/cc*360).toFixed(1)}deg)`,fr.style.opacity=(1-Ae(6.45,6.65,x)).toFixed(3);let U=x>3.93&&x<4.1||x>6.07&&x<6.15;U!==A&&(A=U,dr.classList.toggle("on-dark",U));let V=s>n?0:Ht[3].v;if(us.style.opacity=Math.max(0,V).toFixed(3),V<.02)return;Sn.set(0,0,0).project(t);let Q=(Sn.x+1)*n/2,rt=(1-Sn.y)*s/2,vt=t.position.length(),lt=o*jt/Math.sqrt(vt*vt-1);for(let ct=0;ct<3;ct++){let Ut=pr[ct],Gt=te[ct].getBoundingClientRect(),Kt=Gt.left+Gt.width/2,de=Gt.top+Gt.height/2,Et=1e12,pe=0,Wt=0;for(let me=0;me<160;me++){let qe=me/160*cs;yn.set(Math.cos(qe)*C[Ut],0,Math.sin(qe)*C[Ut]).applyMatrix3(D[Ut]);let ze=yn.distanceTo(t.position)>vt;Sn.copy(yn).project(t);let oe=(Sn.x+1)*n/2,Bt=(1-Sn.y)*s/2;if(Sn.z>1||oe<8||oe>n-8||Bt<8||Bt>s-8||ze&&Math.hypot(oe-Q,Bt-rt)<lt*1.02)continue;let qt=(oe-Kt)**2+(Bt-de)**2;qt<Et&&(Et=qt,pe=oe,Wt=Bt)}if(Et>1e11){Nt[ct].style.opacity=wt[ct].style.opacity=0;continue}let Be=X[Ut].h;Nt[ct].style.opacity=.4+.5*Be,wt[ct].style.opacity=1,hi(Nt[ct],{x1:Kt+9,y1:de,x2:pe,y2:Wt}),hi(wt[ct],{cx:pe,cy:Wt,r:4+Be*2})}}let ds=()=>Math.max(1,dr.scrollHeight-innerHeight),Fn=()=>{B=vn(scrollY/ds(),0,1)*cc};addEventListener("scroll",Fn,{passive:!0}),addEventListener("pointermove",L=>{L.pointerType==="mouse"&&(J=(L.clientX/innerWidth-.5)*2,at=(L.clientY/innerHeight-.5)*2,Mt=1)},{passive:!0}),document.addEventListener("pointerleave",()=>{Mt=0}),addEventListener("click",L=>{L.target.closest("a, summary, details")||M.uPulse.value.set((L.clientX/innerWidth-.5)*2,-(L.clientY/innerHeight-.5)*2,0,1)}),oi(".js-contact").forEach(L=>L.addEventListener("click",U=>{if(U.preventDefault(),Ie){document.getElementById("contact").scrollIntoView();return}scrollTo({top:ds(),behavior:"smooth"});let V=document.querySelector(".final-cta .btn");V&&setTimeout(()=>V.focus({preventScroll:!0}),1800)})),oi(".js-top").forEach(L=>L.addEventListener("click",U=>{U.preventDefault(),scrollTo({top:0,behavior:Ie?"auto":"smooth"})}));let gr=0,fs=innerWidth,ps=innerHeight;addEventListener("resize",()=>{clearTimeout(gr),gr=setTimeout(()=>{Un&&innerWidth===fs&&Math.abs(innerHeight-ps)<130||(fs=innerWidth,ps=innerHeight,ft(),Fn(),Ie&&Ei(16))},140)});let Ri=0,ms=0,gs=0,Yn=0,v=!1;function I(L){if(L>250||(ms+=L,++gs<50))return;let U=ms/gs;ms=gs=0,U>24&&Yn<3&&Z>=1&&(Yn++,Me([a,Math.max(1,a*.75),1,.8][Yn]),Yn>1&&et.setDrawRange(0,Math.round(c*(Yn>2?.4:.65))))}function W(L){if(v)return;let U=Ri?L-Ri:16;Ri=L,I(U),Ei(Math.min(U,60)),requestAnimationFrame(W)}ls.addEventListener("webglcontextlost",L=>{L.preventDefault(),v=!0}),ls.addEventListener("webglcontextrestored",()=>{v=!1,Ri=0,requestAnimationFrame(W)});function z(){if(kt(),ft(),Fn(),x=B,Ie){Ei(16);return}scrollY>4&&(Z=1),requestAnimationFrame(W)}scrollTo(0,0);let k=!1,mt=()=>{k||(k=!0,z())};document.fonts&&document.fonts.load?(document.fonts.load("700 100px Inter").then(mt,mt),setTimeout(mt,900)):mt()}})();
