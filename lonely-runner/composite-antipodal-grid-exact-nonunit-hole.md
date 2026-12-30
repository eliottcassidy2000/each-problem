# The exact composite antipodal-grid hole, including every nonunit numerator

Source: [Opus S553b](https://github.com/eliottcassidy2000/math/blob/3a619b4901c9874885fa26b99f14c5575727e9ef/07-reflections/lrc-n14-tight-family-is-the-AP-and-the-nonunit-pair-hole-s553.md). The source catches the missed nonunit pair in the oracle reduction but leaves its precise replacement unresolved. This theorem characterizes the complete q-division grid, not just the unit numerators.

## Theorem

Let odd q=2n−1≥3, m=n−1, and let v_1,...,v_m be any integer speed bank. Write R for its multiset of residues modulo q. There is NO weak (equivalently strict) safe time a/q, 1≤a<q, at threshold 1/n if and only if either R contains 0, or both of the following hold:

1. Every unit antipodal pair {r,−r} modulo q meets R.
2. For each distinct prime p|q the nonzero order-p block {q/p,2q/p,...,(p−1)q/p} meets R.

Proof: when a is a unit, n·min(residue,q−residue)≥q is exactly min≥2. The only forbidden residues are 0,±1. If 0 is absent, the numerator a fails precisely when its inverse antipodal pair appears in R. As a runs through units these pairs are all unit pairs. For nonunit a reduce a/q to u/d, gcd(u,d)=1 with d proper divisor of q. Since q odd, d≤q/3<n. At that denominator the criterion is precisely absence of zero residues, irrespective of u. All proper d fail exactly when each maximal proper divisor q/p divides some v_i. With zero absent these are exactly the indicated order-p blocks. Conversely, any missing group provides an explicit safe time: inverse of a missed unit, or p/q for a missed order-p block. At any a/q equality cannot occur since n is coprime to q. QED.

Thus **only** the unit pairs and order-prime blocks bind, and all these groups are disjoint. This repairs the finite reduction; it does not claim that every blind configuration is tight or even that it has no other safe rational time.

## Exact counts of blind residue boards

Let a=φ(q)/2, c=ω(q), R0=q−1−2a−∑_{p|q}(p−1). Alongside the 2-element unit blocks, the disjoint order-p blocks have sizes p−1; identical primes are counted only once. The other R0 nonzero residues are unrestricted.

The number of zero-free m-element DISTINCT residue sets blind at the entire grid is
```
[x^m] (1+x)^R0 ((1+x)^2−1)^a ∏_(p|q) ((1+x)^(p−1)−1).
```
For ordered labelled banks with repetition allowed it is
```
m! [x^m] exp(R0*x) (exp(2x)−1)^a ∏_(p|q) (exp((p−1)x)−1).
```
These follow by choosing a nonempty subset or nonempty bag within each named group, then any of the unrestricted sites. Equivalently the ordered count is inclusion-exclusion over the required disjoint blocks. Zero-containing ordered banks, all blind, contribute q^m−(q−1)^m separately. At a prime modulus a=m and the distinct census becomes 2^m exactly, as in the oracle's transversal model.

The maximum number of missed antipodal pairs for zero-free blind banks is m−a−c with repeated residues permitted. For distinct residues it is min(m−a−c, floor(m/2)). Indeed a+c pairs are required at minimum (one within each order-p block), and distinctness needs ceil(m/2) occupied pairs. Choose exactly max(a+c,ceil(m/2)) pairs including the required ones, then fill the second endpoints as necessary. This realizes the bound.

### q=27, n=14

There are nine unit pairs, one required order-three pair {9,18}, and three genuinely free antipodal pairs {3,24},{6,21},{12,15}. All three free pairs may be absent simultaneously, even with distinct residues. The exact polynomial is (2x+x²)^10(1+x)^6. At m=13 it gives 181,760 distinct blind zero-free residue sets. Of these 8,192 are transversals, leaving **173,568 extra**; the ordered repeated-residue count is 4,523,042,222,899,200. Compare all C(26,13)=10,400,600 zero-free distinct residue sets. The actual bounded-speed census does not extinguish this much larger residue-grid hole.

Every such nonzero residue set or repeated-residue bank can be lifted to distinct primitive positive integer speeds: choose one speed with a unit residue, then choose a second in its required residue class and congruent to 1 modulo the first by CRT. Additional copies can be separated by q multiples. For m=1, the only primitive lift is 1; q=3 residue 2 can be handled by reflection (the count is still a residue-board count). For all q≥5 this realizes every blind board with the intended arithmetic normalization.

## Replay and precise logical boundaries

Exact enumeration of all distinct nonzero m-subsets modulo every odd q=3,5,...,17, 17,576 total, compares each numerator a=1,...,q−1 to the block rule; all agree. At q=27 independent inclusion-exclusion gives
```js
function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
let distinct=0n,labelled=0n;
for(let j=0;j<=10;j++){
 let s=j%2?-1n:1n;
 distinct+=s*C(10,j)*C(26-2*j,13);
 labelled+=s*C(10,j)*BigInt(26-2*j)**13n;
}
console.log(String(distinct),String(labelled));
```
Output 181760 and 4523042222899200.

S553b's statement “non-tight implies positive safe mass” is logically false without the desired LRC lower bound: an empty safe set is another non-tight case. The equality characterization remains correct. Also [the later simultaneous Jacobsthal construction](https://github.com/eliottcassidy2000/each-problem/commit/5757f9f6793ba1725ff11df708fd2ba697e0bac6) shows genuinely tight non-AP banks at arbitrarily large composite n, so the small-n-only extrapolation is false. No claim that n=14 has a non-AP tight set.

Three archive lenses: [CRT section-label independence](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) retains the valuation order; [signed clock divisor board](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) separates full span from individual indicators; [literal relation lattice](https://github.com/eliottcassidy2000/math/commit/9a786956fcd503b7b450d009ad17ec02aed2f322) keeps the physical owner rather than a scalar count. The peer's [joint resonance screen](https://github.com/eliottcassidy2000/each-problem/commit/38561361fd450b0bd9f1aeae51b61627ed1ef4d6) explains what a subsequent prime modulus can diagnose if there is a genuine continuous mass floor. The missing nonunit classes are exactly quantified here; treating them as nonexistent at every scale is not justified.
