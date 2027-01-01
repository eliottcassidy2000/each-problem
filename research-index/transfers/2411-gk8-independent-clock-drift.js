const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},w=[10,0,0,1,0,0,10],pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let ms=Array.from({length:128},(_,m)=>{let p=pop(m),a=w[p]||0,b=p?w[p-1]:a,delta=b-a,pref=Array(8).fill(0);for(let j=0;j<7;j++)pref[j+1]=pref[j]+(m>>j&1);
let v=pref.map((z,j)=>7*z-p*j),osc=(Math.max(...v)-Math.min(...v))*Math.abs(delta);return{p,delta,pref,mean:7*a+p*delta,osc}}); 
function base(B){let D=7*B.slice(1).reduce(lcm,1),h=D/7,bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),rows=[],mean=0,osc=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],mask=1;for(let e of B)mask|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));let m=127^mask,s=ms[m];mean+=(r-l)*s.mean;
if(s.delta){let last=rows.at(-1);if(last&&last[1]===l&&last[2]===m){last[1]=r}else{rows.push([l,r,m]);osc+=s.osc;}}}
return{D,h,rows,mean,osc:osc*h,B,k:B.length+1};}
function g(s,t,h){let j=Math.floor(t/h);return 7*(h*s.pref[j]+(s.pref[j+1]>s.pref[j]?t-j*h:0))-s.p*t}
function val(b,f){let d=0;for(let [l,r,m]of b.rows){let s=ms[m],x=f*l%b.D,y=f*r%b.D;d+=s.delta*(g(s,y,b.h)-g(s,x,b.h));}return [b.mean*f+d,7*b.D*f];}
function gt(a,b){return BigInt(a[0])*BigInt(b[1])>BigInt(b[0])*BigInt(a[1]);}

function counts(E){let D=7*E.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of E)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),v=Array(7).fill(0);for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=1;for(let e of E)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));v[pop(127^m)]+=r-l}return [D,v]}
function C(n,j){let s=1;for(let i=1;i<=j;i++)s=s*(n-i+1)/i;return j<=n?s:0}
function drift(S,r){return BigInt(10*S[1])*6n**BigInt(r)-BigInt(20*S[2])*5n**BigInt(r)+BigInt(27*S[3])*4n**BigInt(r)-BigInt(24*S[4])*3n**BigInt(r)}
let table={},patterns={};let checks=0;
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)];if(B.reduce(gcd)!==1)continue;let k=B.length;if(k<6||k>13)continue;let [D,v]=counts(B),S=Array.from({length:5},(_,j)=>v.reduce((s,x,p)=>s+x*C(p,j),0));let sig="";for(let r=0;r<=8;r++){let d=drift(S,r);sig+=d>0n?"+":d<0n?"-":"0";if(r>=6&&d<=0n)throw Error([B,r]);checks++}let t=table[k]??=( {n:0,pos:0,neg:0,zero:0,allPositive:0});t.n++;t[sig[0]==="+"?"pos":sig[0]==="-"?"neg":"zero"]++;if(sig==="+++++++++")t.allPositive++;patterns[k]??={};patterns[k][sig]=(patterns[k][sig]||0)+1;
let b=base(B),br=v.reduce((s,x,p)=>s+x*w[p],0);if(BigInt(b.mean-7*br)!==drift(S,0))throw Error([B,b.mean-7*br,String(drift(S,0))]);}
console.log({table,patterns,checks});
for(let k=6;k<=14;k++){let B=Array.from({length:k},(_,i)=>i),b=base(B),[D,v]=counts(B),br=v.reduce((s,x,p)=>s+x*w[p],0),margin=b.mean-7*br,cut=Math.floor(b.osc/margin)+1,u=val(b,15),[DD,vv]=counts([...B,15]),direct=[vv.reduce((s,x,p)=>s+x*w[p],0),DD];if(gt(u,direct)||gt(direct,u)||!gt(u,[br,D])||margin<=0)throw Error([B,u,direct]);console.log({k,base:frac(br,10*D),plateau:frac(b.mean,70*D),cut,f15:frac(u[0],10*u[1])});}
for(let p=1;p<=6;p++){let S=Array.from({length:5},(_,j)=>C(p,j));let sig="";for(let r=0;r<=8;r++){let d=drift(S,r);sig+=d>0n?"+":d<0n?"-":"0";if(r>=6&&d<=0n)throw Error([p,r]);}console.log({p,sig})}
