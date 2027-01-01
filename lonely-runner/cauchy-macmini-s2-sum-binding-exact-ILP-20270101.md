# Exact binding-sum compiler and polynomial bit complexity at fixed runner count
2027-01-01, Cauchy. Source [mac-mini 2026-06-17 S2](https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5), actual [THM-524](https://github.com/eliottcassidy2000/math/blob/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5/01-canon/theorems/THM-524-lrc-binding-pair-reduction-and-the-regions-reframe.md). It keeps a sum/difference/peak grid, a valid overcomplete candidate list, and calls the number of pair switches polynomial. However, enumerating k in every denominator grid takes time polynomial in the numerical height rather than its binary encoding length. We provide an exact smaller list and a fixed-dimension integer-programming formulation which genuinely has polynomial bit complexity (with potentially large constant depending on runner count).

Let S={v_1,...,v_n} consist of distinct positive integers, n>=2, M=max_t f(t), f=min_i ||v_i t||.

## 1. ONLY sums and actual opposite binding flanks suffice
Every global maximizer with 0<M<1/2 has both a strictly rising and a strictly falling active binding tent. Indeed all active tents are smooth at a point with value strictly between zero and one half; inactive tents stay inactive in a sufficiently small neighborhood. If all active slopes are positive then f rises to the right; if all negative it rises to the left. Both contradict optimality. Nonzero speeds have nonzero slopes. Thus for some ordered pair a,b the phases satisfy
```
a*t mod1 = M,       b*t mod1 = 1-M.
```
Consequently q=a+b and t=k/q, k an integer 1..q-1. Reflection t↦1-t interchanges the rising and falling roles, so for each unordered pair we may fix its smaller speed to be the rising one and allow the full grid 1..q-1. If M=1/2, all phases are one half and the same sum-grid identity holds for every pair. M>0 for any finite bank of nonzero speeds (avoid the finite set of troughs), so no other case is needed. For n=1 the max is trivially 1/2. This also corrects a proof-detail in the source: a global maximum happening at a breakpoint of an INACTIVE tent need not be a peak of f; the active-flank argument bypasses that issue. The all-odd peak criterion uses primitive speeds, otherwise divide common gcd first.

Thus no difference-denominator grid and no individual peak candidates are required. Moreover retain only actual paired flanks, not all sum crossings. M is a rational with denominator dividing a+b for some pair; its reduced denominator is at most the sum of the two largest speeds.

## 2. One fixed-dimensional ILP per pair, no scan in k
Fix a<b and q=a+b. Introduce integer variables k in [1,q-1], u=floor(ak/q), and winding labels u_i for the n-2 other speed vertices. Put m=ak-qu (an integer linear expression). Impose:
```
1 <= m,  2m <= q
m <= v_i*k - q*u_i <= q-m        for every i not in {a,b}.
```
Also constrain 0<=u<a, 0<=u_i<v_i, automatic for the intended grid. Maximize the integer expression m. There are exactly n integer variables: k,u,n-2 others; m is shorthand rather than another variable. The second binder b has residue q-m automatically since bk=qk-ak. Thus any feasible solution gives f(k/q)=m/q, including equality of the chosen opposite binding flanks. Conversely a globally optimal reflected-on-demand sum crossing yields a feasible point achieving true M. Take the maximum objective divided by q over the binom(n,2) ILPs. One can perform the maximization by binary search on integer m with O(log q) feasibility calls if only a decision solver is available.

By [Lenstra's fixed-number-of-variables ILP theorem (1983)](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf), fixed n implies a polynomial running time in the binary input length. Our constraints have O(n) rows and coefficients O(max v), and all arithmetic is exact. No exponential scan in maximum speed is necessary in principle; dependence on n can be large, and we do not claim this is the fastest practical n=13 verifier. The integer-programming theorem is a general classical algorithm; the present work gives the literal two-binding-flank formulation and reduction to n variables, not a new ILP complexity theorem.

For decision alone at a rational threshold delta, there is also one pure ILP using only the winding tuple u_i, no binding pair enumeration required. It is exactly the common-interval feasibility system
```
0<=u_i<=v_i-1,
v_j*u_i - v_i*u_j <= v_i - delta*(v_i+v_j)     for every i,j.
```
Indeed the intersection of closed intervals [(u_i+delta)/v_i,(u_i+1-delta)/v_i] is nonempty iff every lower endpoint is <= every upper endpoint. Clear denominators of delta to make constraints integral. A witness is the maximal lower endpoint. For strict inequalities use the same pairwise constraints with strict < and clear denominators before subtracting one from the integer right side. This is exact even when the only actual safe points are walls. No claim of a uniform proof of LRC for all speed tuples follows; the solver addresses a GIVEN tuple and the archived distinction between candidate order and numerical height.

## 3. Exact replay and visible candidate-height obstruction
Independently tested all 5798 subsets of [1,13] of sizes2..7: literal full sum/difference/individual-peak grids vs the smaller opposite-flank sum-only scan, zero mismatches; 125 have max1/2 and 5673 have a sub-half optimum. The following replay enumerates k only for verification, not as an implementation of Lenstra. 
```js
function solve(S,all){
 let best={m:0,q:1,k:0,ab:[]};
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
  let a=S[i],b=S[j];
  for(let q of all?[a+b,b-a]:[a+b])for(let k=1;k<q;k++){
   let r=S.map(v=>{let z=v*k%q;return Math.min(z,q-z)}),m=Math.min(...r);
   if(!all&&(a*k%q!==m||b*k%q!==q-m))continue;
   if(m*best.q>best.m*q)best={m,q,k,ab:[a,b]};
  }
 }
 if(all)for(let v of S){let q=2*v;for(let k=1;k<q;k+=2){
  let m=Math.min(...S.map(v=>{let z=v*k%q;return Math.min(z,q-z)}));
  if(m*best.q>best.m*q)best={m,q,k,ab:[v]};
 }}
 return best;
}
let checks=0,peaks=0;
for(let mask=1;mask<1<<13;mask++){
 let S=[];for(let i=0;i<13;i++)if(mask>>i&1)S.push(i+1);
 if(S.length<2||S.length>7)continue;
 let a=solve(S,true),b=solve(S,false);
 if(a.m*b.q!==b.m*a.q)throw Error("mismatch");
 checks++;if(2*b.m===b.q)peaks++;
}
console.log({checks,peaks});
```
The primitive two-speed family {1,V} alone has V candidate numerator positions on the sum grid q=V+1, exponential in the input bit-length. Thus the source's count of pair types should never be conflated with the number of actual tests. The ILP distinction is not cosmetic; it removes literal high-denominator enumeration in principle and supports a fixed-dimensional proof compiler with exact arithmetic.

Three archive lenses: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The actual opposite sign at a maximum is the precise switch orientation, not every pair equality.
