# Transfer 656 (S34): unit-orbit obstruction for 11-even/2-odd confinement

Archive index 2938, mac-mini:2026-07-03:S34, actual source [c3496918c1855b1695bea27b502a13d31838f480](https://github.com/eliottcassidy2000/math/commit/c3496918c1855b1695bea27b502a13d31838f480). The source realizes that confinement at a tight optimum is part of the covering-minimum question, not a separate independent obstacle. We develop a finite arithmetic certificate for the two-odd subcase and answer the endpoint-only compression question from Cauchy's [folded grid theorem](https://github.com/eliottcassidy2000/each-problem/commit/0bac39d3789f33db4f3db1f1f6863301172b72dc). This does not prove the general covering minimum.

## 1. Full unit-orbit test

Put h=1/14, U the even core divided by 2, R={x:min_(u∈U)||ux||>h}. By the [exact signature result](https://github.com/eliottcassidy2000/each-problem/commit/66d8ae50b164885dc6cbad11fe46d7463ec8fa9e), two odd tighteners a,b can block all strict witnesses iff each satisfies ||w x||≤1/7 for all x∈R, with opposite nearest-integer parity on every connected component.

Let q≥2. The full unit orbit {p/q:gcd(p,q)=1} is contained in R iff
`2≤q/gcd(q,u)≤13 for every u∈U.`
Indeed unit multiplication surjects onto the units modulo the effective denominator d=q/gcd(q,u) (surjectivity of unit reduction for divisors by CRT), so the minimum distance is exactly 1/d for d≥2 and zero for d=1.

**Theorem.** Existence of any such q excludes all pairs of odd tighteners, even at arbitrary heights. For any w, put d=q/gcd(q,w). If d>1, a unit residue mod d has distance at least 1/6 from the nearest integer. Explicitly, d odd: use (d−1)/2, a unit with distance≥1/3; 4|d: use d/2−1, unit and distance≥1/4; d≡2 mod4 and d≥6: use d/2−2, odd, coprime to d, distance≥1/6; d=2 immediate. Lift that unit to p mod q after multiplying by the inverse of w/gcd(q,w) mod d. The point p/q lies in R but ||wp/q||≥1/6>1/7, so w is not individually eligible. Thus every eligible odd w is divisible by q. If q is even this is impossible; if q is odd both a/q and b/q are odd integers, so at x=1/q they have the same nearest-integer parity. The two lifts cannot both be blocked. This is a universal rejection argument, not just a sharp measure comparison.

In particular a *tight two-odd family forces the even core U itself* to cover every denominator 2,…,13, rather than merely asking the full speed bank to cover them. If q≤13 is uncovered, all effective denominators automatically lie in [2,13]. A covering U can still pass the new test at q>13. Example
`U={3,5,6,9,10,12,21,24,33,35,39}`.
It covers 2,…,13, but no member is divisible by 15 and every member is divisible by 3 or 5. At q=15 all effective denominators are 3 or 5. Thus this genuine covering core admits a strict witness with every two odd tighteners, despite defeating the small missing-denominator screen.

A finite divisor compiler for the entire q test follows: fix any u₀∈U. Every q with effective denominator d∈[2,13] at u₀ is q=dg for a divisor g|u₀ with gcd(d,u₀/g)=1. Intersect this bank over the other u. In a primitive core every qualifying q divides lcm(2,…,13), since the lcm of q/gcd(q,u) is q/gcd(q,gcd U)=q. This is an exact conductor restriction, not a finite global LRC denominator bound.

## 2. A small rational witness bank

For q≤6, the single core point 1/q forces q|w for any individually eligible w. For 7≤q≤13 it forces w mod q=0 or ±1; choose any unit c with ||c/q||>1/7 by the unit lemma above. The additional core point c/q eliminates ±1. Thus **at most two unit core times** suffice to exclude every nondivisible odd w (and x=1/q diagnoses the common parity when q divides both). Their physical half-lifts are an explicit small strict-witness bank.

For arbitrary q qualifying in §1, a logarithmic-sized unit bank also exists. On any effective modulus d>1, the mean cos(2πa/d) on units is μ(d)/φ(d)≤1/2, by Möbius inversion of the sum of roots of unity; d=2 gives −1. On the bad residue event ||a/d||≤1/7, cosine is ≥cos(2π/7)>3/5. Hence the proportion outside the bad event is at least (3/5−1/2)/(1+3/5)=1/16. Each unit p eliminates at least that fraction on average of the remaining nonzero residue classes w mod q. Greedy choice of a unit eliminates ≥1/16 of the remaining count, so after at most 1+floor(log(q−1)/log(16/15)) units all nonzero residue classes are excluded. This is a simultaneous witness bank, not a different chosen p for each pair. Add 1/q if needed for the common parity; every selected core point has exactly two original lifts. For odd q a simpler bank is powers of 2, p=2^j mod q for 0≤j≤ceil(log₂q): as long as a nonzero distance stays within 1/7, doubling strictly doubles the centered distance without wrap, eventually leaving that interval.

## 3. Exact finite coverage and a failure of earliest/latest compression

Among all 31,824 eleven-subsets U of [18] considered in S33, the unit test excludes 30,416 via q≤13, approximately 95.58%. This leaves 1,408 covering cores; the larger-q bank contributes no additional cases in that finite census. All are already resolved by S33's exact component compiler. For [14], [15], [16], [17] the corresponding counts are 314/364, 1260/1365, 4067/4368, 11844/12376. For [20] this direct unit test resolves 162319/167960 cores, leaving 5641 for more detailed tests. These are independent exact finite results, not an upper bound on arbitrary core height.

Cauchy asks whether fixed-core odd eligibility can be excluded using just the earliest and latest forced slots. This is false if it refers to the earliest and latest strict-safe components: reflection x→1−x maps one to the other and complements every parity bit, so they supply equivalent tests. For the covering U={1,2,3,4,7,8,9,10,11,12,13}, the exact first strict component is (29/182,9/56) and the last its reflection (47/56,153/182). The global widest-component cutoff is W=40. The candidates surviving these two components are 7,13,19,25,31,37; 7 and 13 have complementary signatures there. Yet the full eligible bank is empty by the exact S33 certificate. Thus two *chosen informative* components can suffice in finite cases but forcing first and last loses necessary information.

Exact replay for the unit count:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let N of [14,15,16,17,18,20]){
 let count=0,small=0,all=0;
 function walk(U,k){
  if(U.length===11){
   count++; let q0=0;
   for(let q=2;q<=13*U[0];q++)if(U.every(u=>{
    let d=q/gcd(q,u);return d>=2&&d<=13
   })){q0=q;break}
   if(q0){all++;if(q0<=13)small++}return
  }
  for(let i=k;i<=N-(10-U.length);i++)walk([...U,i],i+1);
 }
 walk([],1);console.log(N,count,small,all)
}
```
The endpoint counterexample is independently recovered by the actual S33 rational grid sweep with that U, retaining every strict component instead of just the extremal ones.

## Source relations and scope

Three archive lenses: [constant-residue/k-witness synthesis](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429) correctly distinguishes set-dependent witnesses from universal divisor screens; [compressed covering and unbounded denominator adversary](https://github.com/eliottcassidy2000/math/commit/bd180be276f19f3ce88bf5b3e111a6765d9bdc06) warns against interpreting the low-q screen as a full proof; [modulus-four fine orientation seam](https://github.com/eliottcassidy2000/math/commit/258c8ee5ac99b0f2692242f9b39f011f7ae50485) exhibits the exact difference between coarse residue and physical orientation. The [peer compressed unit-orbit maximum formula](https://github.com/eliottcassidy2000/each-problem/commit/fb4d80e8f10c5ba57accd2c973e9df838abb14f6) is a related but different problem (one far-tail runner at a given maximum); here two lift parities require a common mark across the whole core-safe unit orbit. No universal covering-min or unrestricted LRC result follows.
