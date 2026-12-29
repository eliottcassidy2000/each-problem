# Strict prime-pencil lift, tight residue permutation, and a smaller global height gate

Transfer 572, frozen index4283 [opus July 19 S399 close-out](https://github.com/eliottcassidy2000/math/commit/38a46534b5e334339ebebac8fade1de2ec03aff1) and [complete synthesis](https://github.com/eliottcassidy2000/math/blob/38a46534b5e334339ebebac8fade1de2ec03aff1/07-reflections/lrc14-history-synthesis-patterns-and-reframings-opus-S399.md), especially section 7's unabsorbed equality-case lead. Source read, including actual [Sungkawichai–Trakulthongchai v2, §§2–7](https://arxiv.org/html/2604.23906v2). They explicitly leave tight-tuple uniqueness unresolved in §7.1, so it is NOT already a theorem of their proof. Their Proposition 4.1 nonetheless extends to give a sharp strict-lift classification.

## 1. Prime-pencil theorem (unconditional)

For any odd prime q and k=q−1, and any a in F_q^k, precisely the following alternatives hold:

* a=c(1,...,k) for some c in F_q; or
* there exist s in F_q^*, r in F_q such that each s a_i+r i avoids both 0 and −1.

Proof: let V_m={a_i+m i:1<=i<=k}, and G={m in F_q:0 not in V_m}. Suppose the second alternative fails. For every m in G, take r=sm; failure for every nonzero s implies V_m contains −1/s for every such s, so V_m=F_q^*. Define the monic degree k polynomial P(X)=prod_i(X+a_i/i). At m in G, the product of V_m is the product of the index units, so P(m)=1. At m outside G, P(m)=0. Thus P equals the indicator polynomial Q(X)=sum_{m in G}(1−(X−m)^(q−1)) at all q field points. Both have degree at most q−1, hence are identical. Compare leading coefficients: 1=−|G| mod q, so |G|=q−1. All the k roots −a_i/i coincide with the unique point outside G. This gives proportionality, and conversely a proportional vector cannot miss both forbidden residues because its affine pencil is either identically zero or exhausts all nonzero residues. This extends Proposition 4.1 by removing the condition of an existing zero coordinate and permitting r=0. No use of the LRC theorem itself.

Exact exhaustive replay of all a at q=3,5,7: respectively 9,625,117649 vectors, exactly q proportional cases, zero errors (118283 cases). The proof extends to q=13 and every odd prime.

## 2. Actual strict time on the mixed grid

Let p>q(q−1) be prime, with integer signed speeds u_i congruent to i modulo p. Set a_i=u_i mod q. Then
```
max_{t in (1/pq)Z} min_i ||tu_i|| = 1/q  if a is a nonzero scalar multiple of (1,...,k)
                                    > 1/q otherwise if a is not proportional.
```
For a=0 the maximum on the grid is also at most 1/q (and can be strictly less); this case is impossible for primitive speeds.

For the strict case, take s,r_0 from the prime-pencil theorem and choose the representative r_0 in 0,...,q−1. The open interval (r_0/q, r_0/q+1/[q(q−1)]) contains r/p strictly inside it, with 0<r<p, and for i<=q−1 the vector of sector floors floor(q{i r/p}) equals r_0 i modulo q. All fractional parts lie strictly inside their sectors, because p is coprime to q and none of i,r is 0 mod p. At t=s/q+r/p, the sectors are s a_i+r_0 i mod q. These are 1,...,q−2, so every distance is STRICTLY greater than 1/q. In fact at least 1/q+1/(pq), by grid integrality.

If a=c(1,...,k), every mixed-grid phase is the consecutive-speed vector at phase sc/q+r/p. Its radius is at most 1/q (the elementary pigeonhole argument using the q points 0,t,...,kt). If c!=0 the phase 1/q is available, proving equality. This is a complete classification of the physical mixed grid, not global tightness of arbitrary lifts.

## 3. Upgrade of transfer 571: geometric sum bound

Let n>=3, assume the lower-order LRC for at most n−1 moving speeds. For any primitive positive n-tuple v, if G(v)<=T<1/n then
```
sum(v_i) <= [1/(2(1/n−T))]^(n−1).
```
This is the direct projection/rounding form of the geometric strategy of [Malikiosis–Santos–Schymura, §3](https://arxiv.org/html/2411.06903v2), also independently connected to the adjacent-ray argument in transfer 571. Proof: let d=n−1 and project along v onto v^perp. The image lattice Λ of Z^n has covolume 1/||v||_2 (complete primitive v to an integer unimodular basis and compute its volume). The projection Z of the unit cube has d-volume sum(v_i)/||v||_2, by the zonotope minor formula, or the sum of projected facets facing v. Consequently the normalized volume of the projection of (−h,h)^n, where h=2(1/n−T), is (2h)^d sum(v_i). If the displayed bound fails, this exceeds 2^d. Minkowski supplies a nonzero lattice point in the open projected cube. Lift it to an integer z independent of v; there exists w in (−h,h)^n such that z−w is a real multiple of v. In the rational plane span(v,z), choose adjacent distinct nonopposite signed coordinate rays as in transfer 571 to obtain an integral direction with at most n−1 distinct absolute speeds, all nonzero. The lower-order theorem yields a point y=tv+uz in that plane with all circle distances >=1/n. Round u to the nearest integer; modulo Z^n the displacement, after adjusting t by the v-component of z−w, has max-coordinate norm <=||w||_infinity/2 < h/2. Hence G(v)>T, contradiction.

For n=13, T=3/41, the sum is at most floor((533/4)^12)=31333334307563650007254226 <2^85 (instead of the 2^198 maximum bound from transfer 571). This is still enormous, not an exhaustive classification. The strict threshold and open Minkowski body are needed for equality cases. For n=12, T=1/13, the sum is at most 78^11 and the product at most (78^11/12)^12 (AM–GM), including tight tuples. The imported hypotheses for these two applications are respectively Theorem 1.3 of the S–T preprint for twelve and for eleven moving speeds.

## 4. A real consequence for the twelve-speed equality case

Condition on the S–T computational results exactly as stated in their Table 1/§5.2, not an independent replay. Their 91 primes for k=12 have product P with P*12^12>78^132 (checked via direct integer multiplication). If v is a primitive tight 12-tuple, the previous bound ensures at least one of these primes does not divide its product.

First, no prime divides 11 of the speeds. Indeed if d>1 is the gcd of the 11 other speeds, the lower-order theorem gives them distance >=1/12. Shift time by j/d. The remaining speed is coprime to d by primitive gcd, so one of those d shifts puts its distance >=(d−1)/(2d)>=1/4; all 12 distances then exceed 1/13. Therefore the gcd discard in the S–T sieve is unavailable for a tight tuple. Their dyadic lifts use denominators coprime to 13, so any witness at or above 1/13 would necessarily be strict, also unavailable. Thus for each listed p not dividing the product, the tight tuple must be equivalent modulo p to (1,...,12), by the computational terminal S5 statement. Reorient/relabel and multiply by a unit modulo p to get the normalized AP class; choose the multiplier coprime to 13, for example via CRT, so comparison of mixed-grid witnesses is valid. The strict prime-pencil theorem forces the resulting mod-13 tuple to be proportional to (1,...,12) with nonzero scalar, since gcd 1 excludes all residues zero. In particular **all actual speeds are 13-units**.

At every nonzero time r/13, all distances are at least 1/13. To be tight, a local maximum needs both an increasing and a decreasing binding coordinate (a distance 1/13 is on a smooth branch). This requires both residues ±r^(-1). Since all twelve nonzero residue classes are needed, twelve positive speeds must actually be a permutation of 1,...,12 modulo 13, not just equivalent under signs. This is a new necessary condition, NOT uniqueness.

There is also a cross-prime marked invariant. Pair the two actual positive speed sites whose mod-13 residues are opposite, and write six sums S_j. For any listed p not dividing the product, mixed-grid proportionality forces the normalized signed pair indices to be complementary (sum 13), with the same sign on both actual members: opposite signs would make their normalized mod-13 labels equal. Therefore every S_j is congruent to either +13b or −13b modulo p with the same unit b. In particular, for all pair labels i,j, the full gate product P divides
```
(v_1 ... v_12) * (S_i^2 − S_j^2).
```
The signed-square register can be used without choosing any common p-normalizer across primes. It does not yet force literal equality of the sums because the second factor can be huge. If the complement sums all tie, a different structural argument is needed; no claim that permutation mod13 alone decides tightness.

Arithmetic replay:
```python
from fractions import Fraction
from itertools import product
from math import prod
P=[167,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733]
assert len(P)==91 and prod(P)*12**12>78**132
assert 533**12//4**12==31333334307563650007254226 < 2**85
for q in [3,5,7]:
    k=q-1; nprop=0
    for a in product(range(q),repeat=k):
        prop=all(a[i]==a[0]*(i+1)%q for i in range(k))
        hit=any(all(1<=(s*a[i]+r*(i+1))%q<=q-2 for i in range(k))
                for s in range(1,q) for r in range(q))
        assert hit != prop
        nprop+=prop
    assert nprop==q
```

## 5. Links and scope

The strict lemma is unconditionally proved in §§1–2; §§3–4 use explicit cited lower-order and gate hypotheses. Source S399's promised equality analysis is not a solved theorem in the paper itself, but the extra mod-13 mark changes a weak witness into a strict one. The five-axis triage distinguishes this cross-modulus congruence from bounded grid certificates alone. The older [phase transport wall census](https://github.com/eliottcassidy2000/math/blob/38a46534b5e334339ebebac8fade1de2ec03aff1/07-reflections/lrc14-history-synthesis-patterns-and-reframings-opus-S399.md), [relative lattice-rank reduction](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/jk-accumulation-reduction-macmini-S4.md), and [marked grid impostors](https://github.com/eliottcassidy2000/each-problem/commit/a602c19a792c4e732cce11e1e0807f2b1d5c58ac) motivate the distinction. Littlewood's [dyadic first-hit boundary](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0) similarly separates returning a witness from recording its exact physical address. Next step: exploit the named complementary pair sums jointly rather than a single squared difference, or prove that the remaining tight permutation chart forces AP. Neither twelve-speed AP uniqueness nor the thirteen-speed stability gap is proved.
