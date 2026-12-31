# Transfer 565/5399 S101 — exact signed branch proof of the final two N1 finite windows

The [actual S101 letter](https://github.com/eliottcassidy2000/math/commit/a202b6d4ffdc231a41d57da777443cc0996c3ef1) explicitly says k=8/9 were authored but compiling, not verified at that checkpoint. The [actual Lean source](https://github.com/eliottcassidy2000/math/blob/a202b6d4ffdc231a41d57da777443cc0996c3ef1/04-computation/lean/TournamentH7/TournamentH7/LyWindowEnum.lean) defines the constraints 1979/4004 and 2243/5880, respectively. Here is an independent exact proof of both finite inequalities. It needs neither rational interval sorting per shape nor a new Lean build.

Use the [S100 signed branch identity](https://github.com/eliottcassidy2000/each-problem/commit/59317cc8851e27482d48f2241f838b15e8893c06). First compile the signed coefficients over a *single* grid of phase boundaries j/(7e), all positive rates e in 1,...,B. For the degree-three dual the numerator weights per avoidance subset size are (−65,40,−15) on denominator 90Q. For degree four use (−90,90,−81,54). Q=7 lcm(1,...,B). Then fix the omitted-set cardinality d=B−k+1. Each decision on a named bit produces the original retained slice or the sum of the two slices. At every leaf, a bound for the entire subcube of remaining d-sets is sum_j binom(d,j) max_{|R|=j} w'_R. Choose the splitting bit minimizing the greater of the two child bounds. This is the same general proof rule, now applied to the narrower k=9 cap and the higher-degree k=8 row.

|row|B|d|phase cells|cards|nodes|leaves|singleton leaves|max certified numerator|denominator|cap|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|9|15|7|504|6435|789|395|94|112099845|227026800|1979/4004|
|8|16|9|560|11440|3017|1509|589|172970055|454053600|2243/5880|

These bounds are rigorous even though the actual exact maxima are smaller. The 1904 leaves cover all 17875 shapes and only 683 leaves require singleton cards. Both rows use one shared physical grid each, not the approximate billions of interval sorts mentioned in the archived build report. The bound on the number of leaves is a certificate, not a lower bound on optimal proof size.

## Reproducible arithmetic

The following is the S100 algorithm with the two actual source caps and weights substituted; all integer arithmetic lies below 2^53. At every terminal node compare the rational cap by cross multiplication. 
```js
function calc(k,B,Q,cap,capden,co){const den=90*Q,d=B-k+1;const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S=new Set([0,Q]);for(let e=1;e<=B;e++)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));const G=[...S].sort((a,b)=>a-b),w=new Float64Array(1<<B);w[0]=den;for(let i=0;i<G.length-1;i++){const a=G[i],b=G[i+1],R=Array(7).fill(0);for(let e=1;e<=B;e++)R[Math.floor(7*(e*(a+b)%(2*Q))/(2*Q))]|=1<<(e-1);for(let j=1;j<64;j++){const r=pop(j);if(r>=co.length)continue;let m=0;for(let q=0;q<6;q++)if(j>>q&1)m|=R[q+1];if(pop(m)<=d)w[m]+=co[r]*(b-a);}}
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
const upper=(w,d)=>{let a=Array(d+1).fill(-Infinity);for(let i=0;i<w.length;i++){let j=pop(i);if(j<=d)a[j]=Math.max(a[j],w[i]);}return a.reduce((s,v,j)=>s+choose(d,j)*v,0)};
const split=(w,j,bit)=>{let a=new Float64Array(w.length/2),mask=(1<<j)-1;for(let i=0;i<a.length;i++){let k=(i&mask)|((i&~mask)<<1);a[i]=w[k]+(bit?w[k|(1<<j)]:0)}return a};
let stats={k,B,Q,den,d,cap,capden,cells:G.length-1,nodes:0,leaves:0,one:0,cards:0,max:-Infinity,depth:0};function go(w,d,n,depth){stats.nodes++;if(d<0||d>n)return;let u=upper(w,d);if(d===n)u=w.reduce((a,b)=>a+b,0);if(BigInt(u)*BigInt(capden)<=BigInt(den)*BigInt(cap)){stats.leaves++;stats.cards+=choose(n,d);if(choose(n,d)==1)stats.one++;stats.max=Math.max(stats.max,u);stats.depth=Math.max(stats.depth,depth);return;}if(!n||d===0||d===n)throw Error("failure "+u);let j=0,best=Infinity;for(let q=0;q<n;q++){let z=upper(split(w,q,0),d),o=upper(split(w,q,1),d-1);let v=Math.max(z,o);if(v<best){j=q;best=v}}go(split(w,j,0),d,n-1,depth+1);go(split(w,j,1),d-1,n-1,depth+1)}go(w,d,B,0);return stats}
const a=calc(9,15,2522520,1979,4004,[0,-65,40,-15]);
const b=calc(8,16,5045040,2243,5880,[0,-90,90,-81,54]);
if(a.nodes!==789||a.leaves!==395||a.cards!==6435||a.max!==112099845||
   b.nodes!==3017||b.leaves!==1509||b.cards!==11440||b.max!==172970055)throw Error("replay");
console.log(a,b);
```

Justification of exactness: all grid endpoints are integer multiples of 1/Q, interior sector floor has numerator and denominator integers and a gap at least 1/(2Q) from any unequal integer. The absolute sum of coefficient magnitudes is at most Q times 90 plus the absolute weighted sum over at most 56 sector subsets, even before discarding large supports; conditionals sum disjoint portions of that bank. Multiplication by binomial coefficients ≤12870 stays far below 2^53. The proof is only finite windows, not the remainder of the lonely-runner argument.

## Three alternate proof lenses

* [Solver-free modulus-four certificates](https://github.com/eliottcassidy2000/math/commit/c7dcb8275ebd0ec9e9df238652a2daae57da70ca): the terminal nodes possess exact integral comparisons rather than trust in a numerical optimizer.
* [Complete low-gap palindrome prefix](https://github.com/eliottcassidy2000/math/commit/c58205bcb79c055af06f18a131b1badca888d28b): the scalar cap is charged after restricting a named partial word, never extrapolating the gap from the full unconditioned bank.
* [Memoized color Ferrers ropes](https://github.com/eliottcassidy2000/math/commit/1b0bc7d3eb31c88b5849fda76dc26339f7c4d596): reused blocks are actual shared data, not merely equal counts; here all shapes share the same compiled carrier measure.
* Cauchy's [score-four Zeckendorf twin filter](https://github.com/eliottcassidy2000/each-problem/commit/581cfdc6d351c56ab5407a97038eef40664c156b) uses a small actual defect support to avoid enumerating whole integers. The support-preserving grid compile is a parallel finite-proof strategy, not an inference about prime pairs.

The Lean implementation of this certificate would need the grid identity plus integer checker. The original native_decide proof is not thereby independently kernel-replayed. No claim of unrestricted LRC.
