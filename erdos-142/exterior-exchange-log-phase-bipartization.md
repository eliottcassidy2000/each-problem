# A logarithmic phase makes narrow exterior batches nearly bipartite

Let A ⊂ [0,n] and B ⊂ [x,x+H], x=min B>n, be integer 3-AP-free sets. The two-new-one-old progressions force deletion of F={2s−t in A : s<t in B}. On A'=A\F the remaining graph has a directed edge a→b iff a<b and s=2b−a∈B. The exact extra repair is its minimum vertex cover. This follows by classifying progressions by the number of new sites. For nonnegative site weights w, write τ and τ_f for the integral and fractional weighted vertex covers of the residual graph.

**Theorem.** For a vertex b put u_b=max(s−x) over its incoming labels (zero if none) and put
`Q=Σ_b w_b min(1,log₂(1+u_b/(2(x−b))))`.
There is an explicitly selectable set J of weight at most Q whose removal leaves the residual graph bipartite. In particular τ_f ≤ τ ≤ τ_f+Q. For unit weights this gives
`ν ≤ τ ≤ ν + floor(Q) ≤ ν + floor(|A'| H/(2(x−n) log 2))`,
where ν is the residual maximum matching. The forced deletion w(F) is separate. There is no condition x≥4n/3.

**Proof.** Set d_b=x−b, so an edge with offset u=s−x satisfies d_a=2d_b+u. For t∈[1,2), set L_t(d)=floor(log₂(d/t)). Flag b when [d_b,d_b+u_b/2] crosses a level boundary, i.e., when its two endpoint levels differ. An edge retained after removing the flags satisfies L_t(d_a)=1+L_t(d_b); color by level parity. Equip t with measure dt/(t log 2). The flag measure of b is the length of the projected log interval modulo 1, namely min(1,log₂(1+u_b/(2d_b))). Average the weights and choose the lightest phase. Algorithmically all breakpoints are the two interval endpoints reduced by powers of 2 to [1,2). Test one rational phase in each open cell with exact integer/rational comparisons; endpoints of cells need not be tested. Add J to a min-cut cover of the residual bipartite graph. Its cost is bounded by the restriction of an optimum fractional cover, which proves the weighted estimate. In the unit case the residual matching has size at most ν, giving the stronger matching statement. The last inequality is log(1+v)≤v.

**Odd-cycle test.** If H>0, write ε=log₂(1+H/(2(x−n))). Any odd cycle of length k satisfies (k−1)ε/2≥1. Along the cycle each logged distance step is ±(1+e), where 0≤e≤ε. Reverse the traversal to make the signed sum of the unit steps positive. This sum is odd and at least 1, and only the at most (k−1)/2 negative steps can cancel it. When H=0 the parity coloring is exact. Unlike the geometric 4n/3 threshold this test sees the batch width.

**Scale and limitation.** For x−n≫H, the matching error is o(|A|) for every A, not just typical sets. In the much narrower regime H |A'| < 2(x−n) log 2, the residual graph itself is bipartite. These are upper bounds on the rounding penalty, not on the matching size. They do not supply a positive-gain batch on actual near-extremizers, either signed mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), or the fixed-length asymptotic.

Reproducible small-instance test: 56,656 AP-free pairs, 33,940 with nonempty residual edge set. The test makes exact dyadic comparisons at rational midpoints and separately checks the log-measure identity numerically. It also covers the five-cycle from the [window proof](https://github.com/eliottcassidy2000/each-problem/commit/4955884ba3e9e7227366b5cf878733b36ae20849) and its scaling by 100.

```js
let seed=95712;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const ap=A=>{for(const a of A)for(const b of A)if(a<b&&A.includes(2*b-a))return false;return true};
function gen(l,r){const a=[];for(let i=l;i<=r;i++)if(rnd(17)<6&&ap([...a,i]))a.push(i);return a}
function mant(x){while(x>=2)x/=2;return x}
function band(x,t){let j=0;while(x>=2*t){x/=2;j++}return j-(x<t)}
function check(n,A,B){
 const x=B[0],R=A.filter(a=>!B.some(s=>B.some(t=>s<t&&2*s-t===a)));
 const E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(B.includes(2*R[j]-R[i]))E.push([i,j]);
 const w=R.map(()=>1+rnd(7)),U=R.map(()=>0);
 for(const [i,j] of E)U[j]=Math.max(U[j],2*R[j]-R[i]-x);
 const a=R.map(v=>2*(x-v)),b=a.map((v,i)=>v+U[i]);
 const cuts=[...new Set([1,2,...a.map(mant),...b.map(mant)])].sort((a,b)=>a-b);
 let min=Infinity,mean=0;
 for(let k=1;k<cuts.length;k++){
  const t=(cuts[k-1]+cuts[k])/2, J=a.map((v,i)=>band(v,t)!==band(b[i],t));
  const cost=w.reduce((s,v,i)=>s+(J[i]?v:0),0);
  min=Math.min(min,cost);mean+=cost*Math.log2(cuts[k]/cuts[k-1]);
  for(const [i,j] of E)if(!J[i]&&!J[j]&&band(a[i],t)!==1+band(a[j],t))throw Error('not bipartite');
 }
 const target=w.reduce((s,v,i)=>s+v*Math.min(1,Math.log2(b[i]/a[i])),0);
 if(Math.abs(target-mean)>1e-8|| min>target+1e-8)throw Error('phase average');
 return E.length>0
}
let trials=0,nonempty=0;for(let i=0;i<60000;i++){
 const n=5+rnd(140),x=n+1+rnd(n),A=gen(0,n),B=gen(x,x+rnd(n));
 if(!B.length)continue;
 trials++;nonempty+=check(n,A,B)
}
check(12,[0,2,8,9,12],[16,18,22]);
text({trials,nonempty,scaledWitness:check(1200,[0,200,800,900,1200],[1600,1800,2200])});
```
