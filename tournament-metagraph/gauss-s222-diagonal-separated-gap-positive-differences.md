# S222 transfer: diagonal growth after the first separated gap has positive differences of every order

Status: proved all-order finite-difference positivity for separated-shore grammar; applies to sufficiently grown diagonal tilings. The original strict increase from an arbitrary overlapping initial diagonal is still open.

Sources:
- [S222 shells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md) proves the geometry and single-defect law, leaves arbitrary diagonal monotonicity open.
- [Crossing-gap matching growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos-chan-pak-gap-growth-is-crossing-matching.md) gives the exact run-assignment decomposition and leading matching exponent. We inherit it, not claim it new.
- [S221 physical tape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/physical/PROOF.md) distinguishes legitimate increments from absolute counts.
- [Signed Rule-90 Green energy](https://github.com/eliottcassidy2000/each-problem/commit/a8997b6ee8f57809794adc4d04615e4f3f082beb) is a separate named difference identity. The present positive array is not the absolute-difference array on consecutive primes.

## The positive finite-difference run compiler

Consider increasing transitive shores L,R separated by g transitive vertices. Reverse any fixed nonempty set E of arcs between L and R, and no other arcs. Let H(g) be the count. In the inherited decomposition, fix an ordered matching of k returns, and a permissible assignment of the unused shore vertices to increasing runs. There are K=k+1 runs and a set B of r blocked runs (those needing a gap vertex to connect their adjacent shore vertices). Gap assignments contribute

 f(g)=sum_{J subset B} (-1)^|J| (K-|J|)^g.

All such shore assignments form a finite bank independent of g. The term f(g) counts labeled gap vertices assigned to K runs, with every blocked run occupied. All resulting within-run orders are forced.

For g>=1 and m>=0, the m-th ordinary forward difference is

 Δ^m f(g) = sum_{J subset B} (-1)^|J| (K-|J|)^g (K-|J|-1)^m.

**Positive interpretation:** allocate the g existing gap vertices to runs; mark the run containing the FIRST existing gap vertex. Allocate m named extra vertices to runs different from that marked run. Demand that every blocked run is occupied by at least one of the g+m vertices. Indeed for a set J of excluded blocked runs, the first old vertex chooses K-|J| runs, the others also have K-|J| choices, and every new vertex has K-|J|-1 choices. Inclusion-exclusion gives the identity. When no run remains, the zero term from g>=1 makes the negative formal base harmless.

Summing over the inherited finite bank proves Δ^m H(g)>=0 for all g>=1 and m>=0. For E nonempty, every m>=1 has a strictly positive witness: select any one return edge, put all unused left vertices into the initial run (unrestricted), all unused right vertices into the final run (unrestricted). There are two runs, possibly both blocked. Assign the first old gap vertex to one run and the first new one to the other, with any remaining vertices assigned to their permissible run. Both occupied, so no blockage survives. Hence

 **Δ^m H(g)>0 for every g>=1,m>=1, E nonempty.**

This is stronger than monotonicity or log-convexity assertions in a particular one-edge family. It supplies a nonnegative Newton expansion H(g)=sum_{m=0}^{g-1} binom(g-1,m) Δ^m H(1). For g=0 and k>=1, even without a marked vertex, every difference of this nonzero-return summand remains nonnegative: if r<K reserve an unblocked distinguished run and avoid it on all m vertices. If r=K, the inclusion-exclusion is the K-th forward difference of t^m at t=-1. For m<K it is zero; otherwise the integral representation is m!/(m-K)! times the integral of (sum_i s_i-1)^(m-K) over [0,1]^K. For K>=2 that distribution is symmetric around K/2-1>=0, making every integral nonnegative (pair opposite centered values). If K=1 and r=1 at a zero-return assignment, the term would be indicator g>=1 and alternating higher differences at 0. Thus the stated nonnegativity at g=0 holds termwise for the nonzero-return bank; the k=0 contribution must be retained separately and is not asserted positive in general. For a single adjacent flipped edge on two shore vertices, H(0)=1, H(g)=1+2^g for g>=1, so even positive-order differences at 0 can vanish. The strict theorem intentionally begins at g=1.

The largest exponential base of Δ^m H(g) as a function of m is ν, the maximum crossing matching size, with positive coefficient C(ν+1)^g inherited from H. For ν>=1 and g>=1 this gives lim_(m→∞)(Δ^m H(g))^(1/m)=ν. The term ν=1 is constant in m>=1 because all lower bases vanish. This makes a finite-difference growth detector for the marked matching capacity, not a global reconstruction of E.

## Application to diagonal tilings

A framed old order n has reversed arcs y→x for x-y>=2 with baseline descending. After s nonnegative zero diagonal layers, each old bit moves to (x+s,y) in order n+s. All low endpoints are in {1,...,n-2}; all high endpoints in {s+3,...,s+n}. Once s>=n-3 these shores are disjoint with intervening g=s-n+4>=1. Reverse the ambient labels to use the increasing convention, and hold the two shore coordinates fixed while increasing g. The preceding theorem proves every iterated forward difference is strictly positive from layer s>=n-3 whenever the old tiling has a nonzero bit. In particular zero two-diagonal growth is strictly monotone once this separation threshold is reached. It does NOT prove monotonicity for the initial layers s<n-3 with overlapping endpoint shores. This is the genuinely missing regime in S222; no vertex-incidence injection is assumed there.

## Independent literal replay
```js
function H(a,b,g,mask){
 let n=a+b+g,N=1<<n,A=new Int32Array(n),d=new Float64Array(N*n);
 for(let i=0;i<n;i++)A[i]=(N-1)^((1<<(i+1))-1);
 for(let i=0;i<a;i++)for(let j=0;j<b;j++)if(mask>>(i*b+j)&1){let k=a+g+j;A[i]^=1<<k;A[k]^=1<<i;}
 for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let z=s;z;z&=z-1){
  let i=31-Math.clz32(z&-z),f=d[s*n+i];
  if(f)for(let v=A[i]&~s;v;v&=v-1){
   let bit=v&-v,j=31-Math.clz32(bit);d[(s|bit)*n+j]+=f;
  }
 }
 return d.slice((N-1)*n).reduce((a,b)=>a+b);
}
let checks=0;
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let mask=1;mask<1<<(a*b);mask++){
 let row=Array.from({length:6},(_,g)=>H(a,b,g,mask));
 for(let m=1;m<=5;m++){
  row=row.slice(1).map((x,j)=>x-row[j]);
  for(let g=1;g<row.length;g++){if(row[g]<=0)throw "nonpositive";checks++;}
 }
}
console.log(checks); // 6730
```
All counts here have n<=11, so even n! and the differences are below exact integer precision of Float64. Proof is combinatorial and not bounded by this replay.

Next: an actual overlapping-shore reduction is needed to remove s>=n-3. The first-vertex mark is indispensable for the positive interpretation, contrasting with scalar difference counts that forget which run owns the gap.
