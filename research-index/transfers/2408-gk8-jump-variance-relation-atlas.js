const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(Math.abs(a),b);return a/g+"/"+b/g};
const wt=[10,0,0,1,0,0,10],pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let id=Array(7).fill(0);for(let n=0;n<=6;n++)for(let a=0;a<7;a++)for(let b=0;b<7;b++){let m=(1<<n)-1;id[n]+=wt[pop(m&~((1<<a)|(1<<b)))]}
function base(B){let D=7*B.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),h=Array(128).fill(0),rows=0,weight=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=0;for(let e of B)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));h[127^m]+=r-l;let n=pop(127^m);weight+=(n===0?0:n>=3&&n<=5?1:10);rows++}return{D,h,rows,weight}}
const caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7]};

let mstats=[];for(let m=0;m<128;m++){let f=Array.from({length:7},(_,a)=>Array.from({length:7},(_,b)=>wt[pop(m&~((1<<a)|(1<<b)))]??0)),sum=f.flat().reduce((a,b)=>a+b,0),sq=f.flat().reduce((a,b)=>a+b*b,0),v=49*sq-sum*sum;let sv=Math.ceil(Math.sqrt(v));while((sv-1)**2>=v&&sv>0)sv--;while(sv*sv<v)sv++;
let j=0;for(let a=0;a<7;a++)j+=Math.max(...Array.from({length:7},(_,b)=>Math.abs(f[a][b]-f[(a+1)%7][b])));mstats.push({sv,j,sum});}
let maxs={};
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=B.length+2;if(k<8||k>12)continue;let D=7*B.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),jump=0,cost=0,variance=0,mean=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=0;for(let e of B)m|=1<<Math.floor(7*(e*(l+r)%(2*D))/(2*D));let a=mstats[127^m];jump+=(r-l)*a.j;cost+=a.j;variance+=a.sv;mean+=(r-l)*a.sum;}
let s=maxs[k]??={J:[0,1],cost:0,S:0,margin:[1,1]};if(jump*s.J[1]>10*D*s.J[0])s.J=[jump,10*D];s.cost=Math.max(s.cost,cost);s.S=Math.max(s.S,variance);let cn=caps[k][0]*490*D-mean*caps[k][1],cd=caps[k][1]*490*D;if(BigInt(cn)*BigInt(s.margin[1])<BigInt(cd)*BigInt(s.margin[0]))s.margin=[cn,cd];}
console.log(Object.fromEntries(Object.entries(maxs).map(([k,s])=>[k,{J:frac(...s.J),Jv:s.J[0]/s.J[1],cost:s.cost/10,S:s.S/490,margin:s.margin[0]/s.margin[1]}])));
let U=[[2392,766,56476,281967],[2693,922,82360,234974],[2588,995,102515,194860],[2381,959,116905,235474],[1990,833,117743,290343]];
for(let k=8;k<=12;k++){let s=maxs[k],[j,t,v,m]=U[k-8];if(BigInt(s.J[0])*1000n>BigInt(j)*BigInt(s.J[1])||s.cost>10*t||s.S*1000>490*v||BigInt(s.margin[0])*1000000n<BigInt(m)*BigInt(s.margin[1]))throw Error(["stats",k])}
{
const gcd=(a,b)=>b?gcd(b,a%b):a, F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);return[a/g,b/g]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,F(-b[0],b[1])),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),lt=(a,b)=>a[0]*b[1]<a[1]*b[0],fmt=a=>a[0]+"/"+a[1];
for(let [n,H,U,CAP] of [[7,7800,306351,6584],[16,3450,132286,12272]]){
let N=2*(n-1),C=[];for(let j=0;j<=N;j++){let z=0;for(let i=-(n-1);i<n;i++)z+=Math.max(0,n-Math.abs(i))*Math.max(0,n-Math.abs(j-i));C.push(BigInt(z))}
let Q=10n**15n,S=0n;for(let j=1;j<=N;j+=2)S+=Q*C[j]/(C[0]*BigInt(j*j));
let mu=sub(F(1,4),mul(F(2n*113n*113n,355n*355n),F(S,Q)));if(!lt(mu,F(U,10000000)))throw Error("mu");
let Z=10n**9n,A=Array(7).fill(0n);for(let a=-N;a<=N;a++){
if(a!==0&&a%7===0)continue;let u=F(C[Math.abs(a)],C[0]),r=(a%7+7)%7,v=a===0?F(1):F(700000*[0,434,782,975][Math.min(r,7-r)],314159*Math.abs(a)*1000);if(lt(v,F(1)))u=mul(u,v);A[(a%7+7)%7]+=(Z*u[0]+u[1]-1n)/u[1];}
let sum=F(A.reduce((s,a)=>s+a*a,0n),Z*Z),rhs=add(F(1),mul(F(CAP,1000),F(CAP,1000)));
if(!lt(mul(sum,sum),rhs))throw Error("fourier");
let stats=[[2392,766,56476,281967],[2693,922,82360,234974],[2588,995,102515,194860],[2381,959,116905,235474],[1990,833,117743,290343]],errors=[];
for(let [j,t,s,m] of stats){let E=add(mul(F(U,10000000),add(F(2*j,1000),F(2*t,H))),div(mul(F(s,1000),F(CAP,1000)),mul(F(314159,100000),F(H))));if(!lt(E,F(m,1000000)))throw Error("margin");errors.push(Number(E[0])/Number(E[1]));}
let dirs=0;for(let a=1;a<=N;a++)for(let b=1;b<=N;b++)if(gcd(BigInt(a),BigInt(b))===1n)dirs++;
console.log({n,H,N,dirs,S:S+"",A:A.map(v=>v+""),muUpper:fmt(mu),errors});
}
}