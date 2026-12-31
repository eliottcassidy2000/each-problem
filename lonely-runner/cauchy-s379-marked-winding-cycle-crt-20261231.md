# S379 transfer: minimum circular cover is a marked winding-one cycle with a global CRT gate

2026-12-31 Cauchy. Archive source [S379](https://github.com/eliottcassidy2000/math/commit/3c49d52fccd892bccd49c50c0c283e8a4c43e5f9), [HYP-1836](https://github.com/eliottcassidy2000/math/blob/3c49d52fccd892bccd49c50c0c283e8a4c43e5f9/05-knowledge/hypotheses/HYP-1836-lrc-endpoint-incidence-is-fundamental.md). Strengthens the later [THM-365 cycle necessity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-365-lrc-endpoint-protection-cycle-necessity.md) to exact named realization and an all-order false-cycle family; not a general LRC proof.

Let V be k=n-1 distinct positive integer speeds, n>=3. Unsafe open arcs have centers a/v (a integer) and radius ε/v, ε=1/n. Work on R/Z.

## Exact center-cycle compiler

Choose a cyclic speed word (v_0,...,v_(r-1)) from V with repetitions allowed, and positive integers d_i. Indices cyclic. Define L=lcm(v_i), S_0=0, S_(i+1)=S_i + L*d_i/(v_i*v_(i+1)). The following are necessary and sufficient for a winding-one cyclic chain of distinct actual centers with consecutive unsafe arcs strictly overlapping:

1. gcd(v_i,v_(i+1)) divides d_i, and n*d_i < v_i+v_(i+1) for every i.
2. S_r=L (total winding one).
3. For every pair i,j,
  
       S_i-S_j = 0 (mod L/lcm(v_i,v_j)).

These are integer tests. Proof: the positive clockwise center difference is d_i/(v_i*v_(i+1)), with local realizability expressed by gcd divisibility (Bézout) and strict overlap by comparing the gap to ε*(1/v_i+1/v_(i+1)). If phases are actual, a starting center c_0=h/L gives c_i=(h+S_i)/L. Their being actual centers is exactly

       h = -S_i (mod L/v_i).

General CRT gives compatibility iff condition 3 holds. If compatible there are precisely gcd(v_i) choices for h mod L, related by translations of 1/gcd(v_i). As all increments are positive and sum 1, centers are distinct around the circle. Every gap lies in the union of its two adjacent unsafe arcs, so this chain covers the circle.

Conversely if the union is the full circle, choose a smallest subcover. No arc contains another and no two selected centers coincide. Lift their cyclic centers to the real line; both left and right endpoints must be strictly increasing in the same cyclic order (otherwise an arc is contained). Thus consecutive arcs strictly overlap; a failure would leave a point uncovered. Their positive center differences have the specified determinant form d_i/(v_i*v_(i+1)). This gives the compiler. In particular the **minimum cover size is exactly the minimum length of a compatible marked winding-one cycle**, unlike an unmarked protection-cycle existence condition. The same proof works at any radius ε in (0,1/2), with d_i < ε(v_i+v_(i+1)). Hence the critical covering threshold is the minimum, over globally compatible winding-one words, of max_i d_i/(v_i+v_(i+1)), with strict cover only above that value.

## A phantom winding-one cycle at every order n>=3

Choose p the smallest even integer >= n. Include speeds 1 and p, and pad the speed set to n-1 distinct positive speeds if needed. Take the alternating word 1,p,1,p,... of length p with all d_i=1. Every local arc is arithmetic-realizable (gcd=1) and strictly overlapping at ε=1/n, because n<p+1. The total gap is p*(1/p)=1: perfect winding. Yet the two successive occurrences of speed 1 are separated by 2/p, not an integer (p>=4). Their pairwise CRT constraints fail. No actual chain exists; even knowing local determinants, overlap margins and exact winding is insufficient without the retained non-neighbor marks.

At even n, p=n, this phantom also satisfies the stronger right-endpoint advance inequality v_(i+1)-v_i < n*d_i < v_i+v_(i+1), so merely adding direction to the protection cycle does not repair the lost phase. This is a counterexample to a compressed proof certificate, not an LRC counterexample.

## Cross-links and interpretation

The seam repair fails unless named incidences are coherent, not just local contacts. Similarly the [square-sum Farey hexagon tessellation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hexagonal-farey-square-sum-hexagon-cycle-law.md) distinguishes primitive rays from norm labels; [Euler's ternary integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md) has one shared divisibility constraint connecting several independently plausible contrasts; [modulus covariance breaking at the cap apex](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/interlocking-recursions-the-cap-kernel-is-modulus-covariant-down-to-the-apex-where-it-breaks.md) warns against treating scale transfer as phase compatibility. Compare [the heptagonal Collatz density result](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4) and Gauss's [fixed-depth obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4c7f3398e9155538b56221cecb93e7b7e2e011be): having each cylinder separately does not imply a shared physical path with fixed clock or compatible phase.

Exact replay: 2400 deterministic mixed path/word congruence tests comparing the pairwise CRT with enumeration of all starts mod L, 68 phantom winding cycles n=3..70. JS:
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function check(V,d){
 let L=V.reduce(lcm,1),S=[0];for(let i=0;i<d.length;i++){let u=V[i],v=V[(i+1)%V.length];if(d[i]%gcd(u,v))throw Error("local");S.push(S.at(-1)+d[i]*L/(u*v))}
 let compatible=V.every((u,i)=>V.every((v,j)=>(S[i]-S[j])%(L/lcm(u,v))==0));
 let direct=0;for(let r=0;r<L;r++)if(V.every((u,i)=>(r+S[i])%(L/u)==0))direct++;
 if(direct!=(compatible?V.reduce(gcd):0))throw Error("CRT mismatch");
 return {compatible,direct,S,L};
}
let exact=0,phantoms=0,seed=379;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let n=3;n<=70;n++){let p=n+(n%2),V=Array.from({length:p},(_,i)=>i%2?p:1),d=V.map(()=>1),t=check(V,d);if(t.compatible||t.S.at(-1)!=t.L||!d.every((a,i)=>n*a<V[i]+V[(i+1)%V.length]))throw Error("phantom");phantoms++}
for(let i=0;i<2400;i++){
 let V=Array.from({length:3+rng(4)},()=>1+rng(10)),d=V.map((v,j)=>gcd(v,V[(j+1)%V.length])*(1+rng(5)));
 check(V,d);exact++;
}
console.log({exact,phantoms});
```
