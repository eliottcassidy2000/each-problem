const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
const cap={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
let stats=Array.from({length:14},()=>Array.from({length:13},()=>({count:0,max:-1,viol:0,E:[]})));
for(let B=0;B<1<<14;B++){let n=pc(B)+1;if(n>12)continue;let q=Array(7).fill(0);for(let {a,b,m}of cells){let miss=0;for(let j=1;j<=6;j++)if(!(m[j]&B))miss++;q[miss]+=b-a}
 for(let k=Math.max(8,n+1);k<=13;k++){let r=k-n;let v=420*q[0];for(let m=1;m<=Math.min(6,r);m++)v+=(r>=7?420:60*(r-m+1))*q[m];let s=stats[k][r];s.count++;if(v>s.max){s.max=v;s.E=[0,...positive.filter(e=>B&(1<<(e-1)))];s.q=q}if(v*cap[k][1]>=420*D*cap[k][0])s.viol++}
}
let result=stats.slice(8).map((arr,i)=>({k:i+8,rows:arr.map((s,r)=>({r,count:s.count,max:s.max<0?null:strB(BigInt(s.max),BigInt(420*D)),E:s.E,viol:s.viol})).filter(x=>x.count)}));let count=0;for(let row of result)for(let x of row.rows)if(x.r<=6){if(x.viol)throw Error("cap violation");count+=x.count}if(count!==70864)throw Error("count"); console.log(JSON.stringify(result));
let checks=0;for(let M=1;M<128;M++)for(let H=0;H<127;H++){let m=pc(M),r=pc(H);if(r>6)continue;let hits=0;for(let s=0;s<7;s++){let shift=(H<<s|H>>>(7-s))&127;if((M&shift)===M)hits++}if(hits>Math.max(0,r-m+1))throw Error("mask bound");checks++}console.log(JSON.stringify({checks}));