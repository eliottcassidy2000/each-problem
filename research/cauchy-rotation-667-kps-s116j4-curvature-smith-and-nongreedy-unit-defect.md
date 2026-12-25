# S116j4 transfer 667: curvature defect has a Smith register and a non-greedy prime branch

Source: [S116j4](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) tabulates f(a,b,c)=1/(1−1/a−1/b−1/c), noting f=abc at (2,3,7). The source's unique triple is correct; its numerical ranking text interchanges 18 and 20 in one place. The following extends the equality and shows what the scalar curvature misses.

## Integral lift

For k≥2 denominators a_i≥2 put P=∏a_i, D=P−Σ_i P/a_i and M=diag(a_i)−11ᵀ. The determinant lemma gives det M=D. Congruence by diag(a_i^(−1/2)) gives I−vvᵀ, v_i=1/√a_i. Thus the inertia has k−1 positive directions and the remaining sign is sign D, exactly the spherical/flat/hyperbolic distinction for k=3. For D≠0 the marked inverse is
M⁻¹_ij=δ_ij/a_i + P/(D a_i a_j).
It induces the perfect discriminant pairing on Z^k/M Z^k via xᵀ M⁻¹y mod Z, not just a scalar reciprocal.

Write G_s for gcd of products of s distinct denominators, G_0=1. For 1≤r<k the r-th determinantal divisor is **G_(r−1)**. Indeed any minor with row/column sets differing in at least two indices has two identical rows of −1; if they differ by one index its determinant is plus or minus the product over their common r−1 indices (subtract the unmatched row from matched rows). A principal minor is product of its r denominators minus the sum of r products of r−1. All are divisible by G_(r−1). Conversely every r−1 subset can be augmented by two distinct indices outside it, giving precisely its product as a minor. The last divisor is |D|. Therefore at p, if the sorted denominator valuations are b_1≤...≤b_k, the Smith valuations are
0, b_1,...,b_(k−2), v_p(D)−Σ_(i=1)^(k−2)b_i
when D≠0, and the final factor is zero in the flat case. In particular D=1 implies unimodularity. It also forces pairwise coprimality directly: any common prime dividing two denominators divides P and every P/a_i.

For k=3 the full Smith type is (1,g,|D|/g), g=gcd(a,b,c). Even knowing BOTH f and P does not recover this. The two infinite families (2t,9t,9t) and (3t,3t,18t) have equal P=162t³ and D=t²(162t−117), but g=t versus 3t. At t=1, both have f=18/5 and D=45, yet cokernels Z/45 and Z/3⊕Z/15. This is a literal curvature-to-lattice translation, not a recognition of a particular tournament or a geometric proof of Pollock.

## Complete bounded-defect enumeration

For fixed positive integer D, the sorted length-k denominator tuples can be enumerated without an arbitrary search cap. A prefix has product Q and defect E=Q(1−Σprefix 1/a_i)>0 (necessary because all not-yet-added reciprocals are positive). Initially Q=E=1. Appending x changes (Q,E) to (Qx,Ex−Q); reject Ex≤Q. If t denominators remain including x, all of them ≥x, then
D= (product of remaining denominators)(E−Q Σremaining 1/a_i) ≥ x^(t−1)(Ex−tQ)
whenever Ex>tQ. Once the last expression exceeds D, it increases strictly for larger x, hence the loop can stop. With one remaining denominator the only choice is x=(Q+D)/E, if integral and ≥ the previous denominator. This proves completeness, not just a finite experiment.

Exact D=1 results (lexicographically sorted), k=2,3,4,5,6:
- k=2: 1 tuples, 2 prefix visits: (2,3).
- k=3: 1 tuples, 6 prefix visits: (2,3,7).
- k=4: 1 tuples, 29 prefix visits: (2,3,7,43).
- k=5: 3 tuples, 397 prefix visits: (2,3,7,43,1807); (2,3,7,47,395); (2,3,11,23,31).
- k=6: 8 tuples, 29041 prefix visits: (2,3,7,43,1807,3263443); (2,3,7,43,1823,193667); (2,3,7,47,395,779731); (2,3,7,47,403,19403); (2,3,7,47,415,8111); (2,3,7,47,583,1223); (2,3,7,55,179,24323); (2,3,11,23,31,47059).

The greedy Sylvester chain is unique through four denominators, but is NOT the whole unit-defect locus. At five the all-prime tuple (2,3,11,23,31) has product 47058 and D=1. Its next greedy extension 47059 is prime (trial division through sqrt(47059), and likewise for the five smaller primes), hence we have a six-prime unit-defect tuple despite the first greedy Sylvester chain's composite 1807. This is a precise distinction from the [Sylvester apex map](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09), not a new prime-infinitude theorem. Furthermore retaining the original (2,3,7) as a prefix and appending two denominators x≤y forces (x−42)(y−42)=1765=5·353, so only (43,1807) and (47,395) are possible. No all-prime continuation of *that* triple to length five exists. To retain primes one must move the original third denominator.

## Exact replay (JavaScript; arbitrary-size integer census)
```js
function census(k,D) {
 D=BigInt(D); let out=[], nodes=0;
 function rec(a,Q,E) {
  nodes++; let t=k-a.length, lo=a.at(-1)||2n;
  if(t===1){if((Q+D)%E===0n){let x=(Q+D)/E;if(x>=lo)out.push([...a,x].map(String))}return}
  for(let x=lo;;x++){
   if(E*x>BigInt(t)*Q && x**BigInt(t-1)*(E*x-BigInt(t)*Q)>D)break;
   if(E*x>Q)rec([...a,x],Q*x,E*x-Q);
  }
 }
 rec([],1n,1n);return {out,nodes};
}
for(let k=2;k<=6;k++)console.log(census(k,1));
```
Independently checked all minors of orders <k on 246 sorted boards with entries 2..6 and 2≤k≤5 (799 determinantal divisor comparisons), including singular examples. Determinants computed by signed Laplace expansion, gcd over every pair of row/column subsets.

## Historical and peer bridges

- [Seifert/orbifold chamber atlas](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7): stabilizer-weighted scalar totals do not name the singularity. The discriminant group provides an extra integral register here; no identification with tournament space or Seifert fibration is assumed.
- [Complete pencil star saturation](https://github.com/eliottcassidy2000/math/commit/320d536d54dd51adc8c137cfd581ba10e3d82d88): a deeper isotropic relation can change saturation without increasing the number of Smith depths; here all lower divisors are literally products of named diagonal entries.
- [Sylvester apex](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09): distinguish greedy dynamics from the full equality locus as above.
- [Peer marked two-line Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): explicit pairing recovers information a score/spectrum loses; the present rank-one form provides a separate exact example.
- [Curvature/duality card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md), [translation index](https://github.com/eliottcassidy2000/translations/blob/main/README.md). Distinguish the scalar from the lattice and from the physical geometry. No claim of an exhaustive finite solid model for arbitrary k.
