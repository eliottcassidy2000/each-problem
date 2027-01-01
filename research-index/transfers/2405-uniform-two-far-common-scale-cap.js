const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(Math.abs(a),b);return a/g+"/"+b/g};
const wt=[10,0,0,1,0,0,10],pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let id=Array(7).fill(0);for(let n=0;n<=6;n++)for(let a=0;a<7;a++)for(let b=0;b<7;b++){let m=(1<<n)-1;id[n]+=wt[pop(m&~((1<<a)|(1<<b)))]}
function base(B){let D=7*B.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),h=Array(128).fill(0),rows=0,weight=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=0;for(let e of B)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));h[127^m]+=r-l;let n=pop(127^m);weight+=(n===0?0:n>=3&&n<=5?1:10);rows++}return{D,h,rows,weight}}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7]};
let H=[],stats={};for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=B.length+2;if(k<8||k>12)continue;let b=base(B);H.push({...b,B,k});}
const gcdB=(a,b)=>b?gcdB(b,a%b):a;
function fast(p,q){let b=base([0,p,q]); // anchored base mask contains 0, cannot distinguish fast sector0 presence; use direct grid.
let W=Array(128).fill(0),D=7*p*q;
for(let t=0;t<D;t++)W[(1<<(Math.floor(t/q)%7))|(1<<(Math.floor(t/p)%7))]++;
let v=Array(128).fill(0);
for(let m=0;m<128;m++)if(pop(m)<=6)for(let z=0;z<128;z++)if(W[z])v[m]+=W[z]*wt[pop(m&~z)];return {D,v};}
let best={},pairs=0,iid={},W={};for(let b of H){let s=b.h.reduce((z,v,m)=>z+(v?v*id[pop(m)]:0),0),den=b.D*49*10; if(!iid[b.k]||BigInt(s)*BigInt(iid[b.k].den)>BigInt(iid[b.k].s)*BigInt(den))iid[b.k]={s,den,B:b.B}; W[b.k]=Math.max(W[b.k]||0,b.weight);}
for(let q=1;q<=34;q++)for(let p=q+1;p*q<=34;p++)if(gcd(p,q)===1){let f=fast(p,q);pairs++;for(let b of H){let s=b.h.reduce((z,v,m)=>z+v*f.v[m],0),den=b.D*f.D*10,k=b.k;if(!best[k]||BigInt(s)*BigInt(best[k].den)>BigInt(best[k].s)*BigInt(den))best[k]={s,den,B:b.B,p,q};}}
console.log({pairs,charts:H.length,best:Object.fromEntries(Object.entries(best).map(([k,v])=>[k,{...v,mean:frac(v.s,v.den),margin:frac(caps[k][0]*v.den-v.s*caps[k][1],caps[k][1]*v.den)}]))});
let tvN=0,tvD=1;for(let q=1;q<=46;q++)for(let p=q+1;p*q<=46;p++)if(p*q>=35&&gcd(p,q)===1){let A=Math.min(p%7,7-p%7),B=Math.min(q%7,7-q%7),C=Math.min(p*q%7,7-p*q%7),n=A*B*(7-A)*(7-B)+C*(7-C),d=49*p*q;if(n*tvD>tvN*d){tvN=n;tvD=d}}
if(tvN*14!==tvD||53*14>=16*47)throw Error("TV");
let cuts={8:252,9:419,10:668,11:519,12:366};
for(let k=8;k<=12;k++){let [cn,cd]=caps[k].map(BigInt),b=iid[k],f=best[k],d=BigInt(cuts[k]),w=BigInt(W[k]);
// b.s/b.den+1/14+w/(40d) <= cn/cd, and f.s/f.den+w/(40d) <= cn/cd.
let t=BigInt(b.den),a=BigInt(b.s),u=BigInt(f.den),v=BigInt(f.s);
if((a*14n*40n*d+t*40n*d+t*14n*w)*cd>cn*t*14n*40n*d)throw Error(["large",k]);
if((v*40n*d+u*w)*cd>cn*u*40n*d)throw Error(["small",k]);}
console.log({iid:Object.fromEntries(Object.entries(iid).map(([k,b])=>[k,frac(b.s,b.den)])),W,cuts,tv:frac(tvN,tvD)});