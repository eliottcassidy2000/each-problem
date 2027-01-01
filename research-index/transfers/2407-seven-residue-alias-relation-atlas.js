const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(Math.abs(a),b);return a/g+"/"+b/g};
const wt=[10,0,0,1,0,0,10],pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let id=Array(7).fill(0);for(let n=0;n<=6;n++)for(let a=0;a<7;a++)for(let b=0;b<7;b++){let m=(1<<n)-1;id[n]+=wt[pop(m&~((1<<a)|(1<<b)))]}
function base(B){let D=7*B.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),h=Array(128).fill(0),rows=0,weight=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=0;for(let e of B)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));h[127^m]+=r-l;let n=pop(127^m);weight+=(n===0?0:n>=3&&n<=5?1:10);rows++}return{D,h,rows,weight}}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7]};
let maxR=0,M=0,charts=0;for(let m=0;m<1<<14;m++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>m>>(e-1)&1)],k=B.length+2;if(k<8||k>12)continue;let b=base(B),s=b.h.reduce((z,v,j)=>z+v*(pop(j)===0?0:pop(j)>=3&&pop(j)<=5?1:10),0);if(BigInt(s)*1000n>842n*BigInt(10*b.D)||b.weight>3402)throw Error("range");if(s/(10*b.D)>maxR)maxR=s/(10*b.D);M=Math.max(M,b.weight);charts++}
console.log({charts,maxR,maxWeight:M});
{
const gcd=(a,b)=>b?gcd(b,a%b):a, F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);return[a/g,b/g]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,F(-b[0],b[1])),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),lt=(a,b)=>a[0]*b[1]<a[1]*b[0],fmt=a=>a[0]+"/"+a[1];
for(let [n,H,U,CAP] of [[16,24000,13229,825],[20,15200,10568,968]]){
let N=2*(n-1),C=[];for(let j=0;j<=N;j++){let z=0;for(let i=-(n-1);i<n;i++)z+=Math.max(0,n-Math.abs(i))*Math.max(0,n-Math.abs(j-i));C.push(BigInt(z))}
let Q=10n**15n,S=0n;for(let j=1;j<=N;j+=2)S+=Q*C[j]/(C[0]*BigInt(j*j));
let mu=sub(F(1,4),mul(F(2n*113n*113n,355n*355n),F(S,Q)));if(!lt(mu,F(U,1000000)))throw Error("mu");
let Z=10n**9n,A=Array(7).fill(0n);for(let a=-N;a<=N;a++){
if(a!==0&&a%7===0)continue;let u=F(C[Math.abs(a)],C[0]),v=a===0?F(1):F(700000,314159*Math.abs(a));if(lt(v,F(1)))u=mul(u,v);A[(a%7+7)%7]+=(Z*u[0]+u[1]-1n)/u[1];}
let sum=F(A.reduce((s,a)=>s+a*a,0n),Z*Z),rhs=add(F(1),mul(F(4),mul(F(CAP,100),F(CAP,100))));
if(!lt(mul(sum,sum),rhs))throw Error("fourier");
let range=F(842,1000),W=F(3402,10),E=add(mul(F(U,1000000),add(mul(F(14),range),div(mul(F(2),W),F(H)))),div(mul(W,F(CAP,100)),mul(F(314159,100000),F(H))));
if(!lt(E,F(456164,2340975)))throw Error("margin");
let dirs=0;for(let a=1;a<=N;a++)for(let b=1;b<=N;b++)if(gcd(BigInt(a),BigInt(b))===1n)dirs++;
console.log({n,H,N,dirs,S:S+"",A:A.map(v=>v+""),muUpper:fmt(mu),E:fmt(E),Eapprox:Number(E[0])/Number(E[1])});
}
}