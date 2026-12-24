// Literal mixed-residue control replay for S265. Run node FILE.
let checks=0;
for(let k=1;k<=5;k++)for(let m of [3,5,7,9,11,15]){
 let d=2**k,n=d*m;if(n>120)continue;
 const mod=(x,a)=>(x%a+a)%a;
 const step=(x,a,n)=>{let [s,M,q,E]=x;return [s^1,mod(-(a*a+1)*M-a*q+E,n),mod(-(2*a-2)*M,n),mod(-a*M+q-2,n)]};
 let chart=new Map(),x=[0,mod(-3,d),0,mod(-1,d)];
 for(let i=0;i<2*Math.ceil(k/6);i++)x=step(x,5,d);
 for(let i=0;i<d;i++){chart.set(x.join(","),0);x=step(x,5,d)}
 if(chart.size!==d)throw Error("chart period "+k);
 let n3=n*n*n,N=2*n3,seen=new Uint8Array(N),Q=new Int32Array(N);
 let enc=([s,M,q,E])=>s*n3+M*n*n+q*n+E;
 let seed=enc([0,mod(-3,n),0,mod(-1,n)]);seen[seed]=1;Q[0]=seed;let tail=1;
 for(let h=0;h<tail;h++){let z=Q[h],s=z>=n3?1:0,r=z%n3,M=Math.floor(r/(n*n)),q=Math.floor(r/n)%n,E=r%n;let key=[s,M%d,q%d,E%d].join(",");if(chart.has(key))chart.set(key,chart.get(key)+1);
 for(let a of [3,5]){let j=enc(step([s,M,q,E],a,n));if(!seen[j]){seen[j]=1;Q[tail++]=j}checks++}}
 let min=Math.min(...chart.values()),max=Math.max(...chart.values());if(min!==m**3||max!==m**3)throw Error("missing "+k+" "+m);
 console.log({k,m,n,chart:chart.size,perChart:min,visited:tail});
}
console.log({checks});if(checks!==1214032)throw Error("receipt");
