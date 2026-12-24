# Universal 7-speed Hunter tree floor 3/28 by a finite named cut bank

Answer to [Euclid's 65/693 bound](https://github.com/eliottcassidy2000/each-problem/commit/21c3f7f6183eaa8008124e33a322aed4eaa7b5ec).

**Proved with exact finite certificate.** Seven distinct positive integer speeds have simultaneous 1/14-good mass at least 3/28≈0.107142857, without a comparability condition. This improves the cited unconditional Hunter bound, not the unrestricted 13-runner result. For a>b reduce by gcd, and use the exact pair weight and lower bound from the cited proof:
 w(a,b)=(4ab+f(a+b)−f(b−a))/(196ab), f(x)=(x mod14)(14−x mod14),
 w≥1/49−12/(49ab).
We always order a<b in the formula.

Threshold t=1/56. If the graph with edges w≥t is connected, a spanning tree has six such edges, yielding 6/56=3/28 by Hunter (sum of seven marginal danger masses is exactly1). Otherwise a disconnected cut has smaller side size k=1,2,3. The product floor makes every bad cross pair have ab<96. Normalize one left vertex to 1. The right vertices lie among the 38 oriented bad ratios R obtained by the exact finite pair test. Any remaining left vertex lies in R/R and must share at least 7−k of the right ratios. Enumerate every such cut, and compute a maximum spanning tree on all seven sites, including the within-shore edges. Fractional weights are rounded DOWN to integer billionths individually; no floating point overlap comparison is used. Thus the tree sum of rounded weights divided by 10^9 is a certified lower bound even if the optimal tree changes under rounding.

Exact results: 38 bad ratios, 116 difference candidates with at least four common ratios; scans 2,760,681 singleton cuts, 4,248 two-site cuts, 117 three-site cuts. Across ALL those disconnected cuts the minimum rounded tree weight is 118,452,059/10^9, larger than 3/28. (One minimizing normalized cut is 1 with {1/12,12,1/13,13,2/11,11/2}.) If connected the simpler threshold bound applies. Together these are exhaustive for every seven-speed board. Duplicate normalized sets may occur and are harmless. No dynamic window overlap result follows.

Reproducible JS (integer arithmetic with BigInt for division, floating integer arithmetic is exact because input ratios have bounded positive numerator and denominator):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const f=x=>{let r=x%14;return r*(14-r)};
const norm=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]};
const key=x=>x.join("/");
const R=[];
for(let a=1;a<96;a++)for(let b=a+1;a*b<=96;b++)if(gcd(a,b)===1){
 let num=4*a*b+f(a+b)-f(b-a),den=196*a*b;
 if(num*56<den)R.push([a,b],[b,a]);
}
const Rset=new Set(R.map(key)),Dmap=new Map;
for(const [a,b] of R)for(const [c,d] of R){if(a*d===b*c)continue;let x=norm(a*d,b*c);Dmap.set(key(x),x)}
const cand=[...Dmap.values()].map(x=>({x,inds:R.map((y,i)=>Rset.has(key(norm(y[0]*x[1],y[1]*x[0])))?i:-1).filter(i=>i>=0)})).filter(x=>x.inds.length>=4);
const nodes=[[1,1],...R,...cand.map(x=>x.x)];
const w=(x,y)=>{let [a,b]=norm(x[0]*y[1],x[1]*y[0]);if(a>b)[a,b]=[b,a];const num=4*a*b+f(a+b)-f(b-a),den=196*a*b;if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error("overflow");return Number(BigInt(num)*1000000000n/BigInt(den))};
const W=nodes.map((x,i)=>Int32Array.from(nodes.map((y,j)=>i===j?0:w(x,y))));
let min=1e9,scans=[0,0,0];
function mst(ids){let seen=1,vals=ids.map(i=>W[ids[0]][i]),sum=0;for(let k=1;k<7;k++){let mx=-1,mj=-1;for(let j=1;j<7;j++)if(!(seen>>j&1)&&vals[j]>mx){mx=vals[j];mj=j}sum+=mx;seen|=1<<mj;for(let j=1;j<7;j++)if(!(seen>>j&1))vals[j]=Math.max(vals[j],W[ids[mj]][ids[j]])}return sum}
function choose(arr,k,cb,s=0,p=[]){if(!k){cb(p);return}for(let i=s;i<=arr.length-k;i++){p.push(arr[i]);choose(arr,k-1,cb,i+1,p);p.pop()}}
function visit(left,rr,z){const ids=[0,...left,...rr.map(x=>x+1)];if(new Set(ids.map(i=>key(nodes[i]))).size!==7)return;min=Math.min(min,mst(ids));scans[z]++}
choose(R.map((_,i)=>i),6,r=>visit([],r,0));
for(let i=0;i<cand.length;i++)if(cand[i].inds.length>=5)choose(cand[i].inds,5,r=>visit([1+R.length+i],r,1));
for(let i=0;i<cand.length;i++)for(let j=0;j<i;j++){let a=cand[i].inds.filter(k=>cand[j].inds.includes(k));if(a.length>=4)choose(a,4,r=>visit([1+R.length+i,1+R.length+j],r,2))}
if(String(scans)!=="2760681,4248,117"||min!==118452059||28*min<=3e9)throw Error("certificate");
```
The ratio bank is normalized exactly, and each tree calculation uses a literal cut including its internal edges. It improves the previous method by charging the actual within-shore edges when the threshold graph disconnects, rather than losing all those weights in a generic threshold count.

Three archive lenses: [fixed-gap residue spectrum](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd), [Ferrers endpoints](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931), [Baer incidence census](https://github.com/eliottcassidy2000/math/commit/fced6d308c931220502c9d95ad89383e403a5b24).
