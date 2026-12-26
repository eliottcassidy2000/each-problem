# The DRT conference apex gives positional repair tariffs

The [constant-mode estimate](https://github.com/eliottcassidy2000/each-problem/commit/eb86a4fdd1c50578b9774a758060208e60a0ff5e) can be strengthened by absorbing the missing mode at one new vertex. Let S be the real skew adjacency of a doubly regular n-tournament, with row sum zero and S* S=nI−J. After prescribed arc reversals let an induced transitive remainder have R≥1 vertices. Such a remainder includes the leftover set of any maximal disjoint directed triangle packing. Index its order by 0,…,R−1 and write L=R+1. Let F contain only the reversed pairs internal to the remainder, written a<b in this order, and put x_ab=π(b−a)/L. Then, for 1≤k≤floor(L/2),

    Σ_{j=0}^{k−1} cot((2j+1)π/(2L)) − k√n
      ≤ (4/L) Σ_{ab∈F} sin²(k x_ab)/sin(x_ab).

The individual j inequality replaces the summed left side by cot((2j+1)π/(2L))−√n and the right side by (4/L) Σ sin((2j+1)x_ab), which is allowed to be negative.

**Proof.** Border S by a terminal vertex, so C=[S,1;−1ᵀ,0]. Matrix multiplication gives C*C=nI, the standard skew-conference form of a DRT. The apex is terminal even after the reversals, so the enlarged repaired remainder is transitive on L ordered sites. On this order let v_j(a)=exp(i(2j+1)πa/L)/√L. Geometric summation, using w^L=−1, gives eigenvalue cot((2j+1)π/(2L)) for −i times the repaired skew matrix of the induced board. Extend v_j by zero outside this board. Its original −iC Rayleigh quotient is at most √n. A repaired internal pair changes its quotient by precisely (4/L) sin((2j+1)x_ab), because the upper entry changes from −1 to +1. No crossing or external flip enters the quotient. Summing over j and using Σ_{j<k} sin((2j+1)x)=sin²(kx)/sin x proves the displayed result.

## Consequences

- No flips: R≤π/[2 arctan(1/√n)]−1=(π/2)√n−1+O(n^(−1/2)). Thus the conference-apex estimate saves another asymptotic half-site versus the constant-mode squared norm. [Momihara–Suda, Corollary 4.6](https://arxiv.org/pdf/1605.02469#page=5) use the characteristic-vector bound with leading coefficient √3 and give separate finite block-intersection refinements. This note does not claim a new optimum for DRTs or that the apex estimate beats every finite refinement.
- For k=1 the internal flip count must be at least (L/4)[cot(π/(2L))−√n]_+. For maximum flip degree Δ, one can alternatively use |F|≤RΔ/2, giving correction at most 2RΔ/L. If all flipped distances are at most d≤L/2, multiply either count bound's correction by sin(πd/L).
- The named register is genuinely stronger in structured repair. Flips at exact half-distance give zero budget in the k=2 test. And if all flipped distances lie in [L/3,2L/3], their j=1 contributions are nonpositive. For L≥4 this yields cot(3π/(2L))≤√n regardless of how many such flips occur. These are necessary conditions on the *resulting transitive order*, not on an arbitrary ordering of a nontransitive candidate.
- One can turn the single-mode bound into a positivity obstruction for a weighted mark bank: any nonnegative linear combination of mode inequalities is valid, with the actual signed sine coefficient retained at every pair. The first-k sum has nonnegative coefficients but is only one possible dual choice.

## Checks and source connections

The code checks the exact conference identity and 3,327 floating-point instances of the multi-mode inequality on fixed pseudorandom ordered Paley subsets. The symbolic proof does not depend on the replay.

```js
function replay(){
let checks=0,seed=11235813;
for(const n of [3,7,11,19,23,31]){
 const res=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n));
 const C=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===j?0:i===n?-1:j===n?1:res.has((j-i+n)%n)?1:-1));
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){let s=0;for(let k=0;k<=n;k++)s+=C[k][i]*C[k][j];if(s!==n*(i===j))throw Error("conference")}
 for(let trial=0;trial<128;trial++){
  const A=Array.from({length:n},(_,i)=>i);
  for(let i=n-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[A[i],A[j]]=[A[j],A[i]];}
  A.length=1+trial%n;A.push(n);const L=A.length;
  for(let k=1;k<=Math.floor(L/2);k++){
    let lhs=-k*Math.sqrt(n),rhs=0,m=0;
    for(let j=0;j<k;j++)lhs+=1/Math.tan((2*j+1)*Math.PI/(2*L));
    for(let a=0;a<L;a++)for(let b=a+1;b<L;b++)if(C[A[a]][A[b]]<0){
      let x=Math.PI*(b-a)/L;rhs+=4*Math.sin(k*x)**2/(L*Math.sin(x));m++;
    }
    if(lhs>rhs+1e-9||m>A.length*(A.length-1)/2)throw Error("weighted bound");
    checks++;
  }
 }
}return checks;
}
if(replay()!==3327)throw Error("check count");
```

- [Gilbreath staircase sine transfer](https://github.com/eliottcassidy2000/math/commit/c1cdb70a8b81cabc0b00c335b57b3b12399ffe02) uses named separations and an operator comparison rather than just entry counts; here the sine weights are an exact perturbation ledger.
- [Separated Erdős forty witness matching](https://github.com/eliottcassidy2000/math/commit/9fa423234effc85e61ee8a99eea06cd4c0de4764) keeps a literal bottleneck edge set; the parallel is that only pairs internal to the chosen remainder pay this tariff.
- [Paley pencil rectangle gluing](https://github.com/eliottcassidy2000/math/commit/718b5d1cc25de553bcec0a1f88d5feac45167f2f) retains marked rows and columns after restrictions, whereas switching to a max-degree scalar here loses the flip offsets.

No unrestricted five-pack bound or estimate for the number of maximal triangle packings is asserted.
