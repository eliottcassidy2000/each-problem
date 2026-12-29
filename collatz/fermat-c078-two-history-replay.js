// Independent dynamic replay of all unit endpoint classes through depth 11.
// Normalized + chart; sign reversal permutes endpoint classes.
let M=new Int32Array(3), lo=new Int32Array(3), hi=new Int32Array(3);
M[1]=M[2]=1;let checked=0;
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
function P(j,b){let p=new Map();for(let mask=0;mask<2**j;mask++){let cost=0,a=b;for(let l=0;l<j;l++){let c=(mask>>l)&1;cost+=1+c+2*a;a=c;}add(p,cost);}return p;}
for(let r=1;r<=11;r++){let n=M.length*3,N=new Int32Array(n),L=new Int32Array(n),H=new Int32Array(n),hist=new Map(),expected=new Map();let singles=0;
 for(let y=1;y<n;y++)if(y%3){let a=1000,b=-1;for(let k=1;k<=4;k++){let x=2**k*y-1;if(x%3)continue;x=(x/3)%M.length;if(!M[x])continue;N[y]+=M[x];a=Math.min(a,lo[x]+k);b=Math.max(b,hi[x]+k);}L[y]=a;H[y]=b;if(N[y]===1)singles++;if(N[y]===2)add(hist,a+":"+ (b-a));checked++;}
 for(let i=1;i<=r;i++)for(let k=1;k<=2;k++){let s=r-i;for(let [a,q] of P(i-1,k-1))add(expected,(a+k+(s?s+1:0))+":"+(s?1:2),q);}
 if(singles!==2**(r+1)||[...hist.values()].reduce((a,b)=>a+b,0)!==2**(r+1)-2||hist.size!==expected.size||[...hist].some(([k,v])=>expected.get(k)!==v))throw Error("r="+r);
 M=N;lo=L;hi=H;
}
console.log(checked,"unit classes; counts and joint cost histograms agree");
