# S230: exact prime-power response of the critical alternating-hub W tower

Cauchy chronological rotation 98/5413. Source [S230 prime-kernel proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/primes/REPORT.md) proves W_(2m+1) is substitution-prime and its actual directed Hamilton count is h(m)=(4^(m+1)+6m+5)/9 for m≥1. We classify every prime-power modular image and exact multiplicity of this single physical critical-family clock. Its absolute integer-height spectrum is still exponentially sparse.

## 1. Every prime p≥5: full regular residue lift

Let d=ord_p(4), so p does not divide d. For any a modulo d and any e≥1, h(a+d t) is a bijection modulo p^e as t runs over Z/p^e. Indeed the difference at a shift d p^(j−1) in m is
```
[4^(m+1)(4^(d p^(j−1))−1)+6 d p^(j−1)]/9.
```
The first term has valuation at least j by binomial lifting of 4^d≡1 modp, while the second has valuation exactly j−1. Thus on each progression the first-order digit is the same nonzero linear coefficient 6d/9 modp at every stage. For j=1, 4^m is constant modp and the linear term gives bijection; higher lifts follow inductively. The complete period d p^e consequently gives each h residue exactly d times. One may use arbitrarily large positive m in each class.

At p=2 every h is odd. For m≥e, the exponential term vanishes modulo2^e, and 9 is invertible there. The map m↦(6m+5)/9 has exact image all odd residues modulo2^e, each once in an m-period 2^(e−1).

These are individual-prime laws. Different odd clock orders d can share primes, so no simultaneous independent CRT distribution is inferred.

## 2. Prime 3: an exact nondegenerate quadratic branch

The same h extends to a 3-adic analytic function on Z_3 by 4^(m+1)=exp((m+1)log 4). The numerator is always divisible by9 (reduce 4^(m+1) modulo9). Put ell=log4. Its derivatives are
```
h'(m)=(4^(m+1)ell+6)/9,
h''(m)=4^(m+1)ell²/9.
```
Using ell≡21 mod27 gives h'(m)≡m+1 mod3 and h''(m)≡1 mod3. These derivatives and the Taylor coefficients are integral (for r≥2, v3(ell^r/(9 r!))≥0). Also h at m=0,1,2 mod3 has residues 1,0,0 respectively, as follows either by binomial expansion modulo27 or reduction of the analytic function. Hence m≡0 and m≡1 are unramified: their restrictions are bijective onto the respective cosets h≡1 and h≡0 mod3 at every precision. The derivative on the last class vanishes mod3, but its own derivative h'' is a unit. Simple-root Hensel lifting gives exactly one critical m_* in 2+3Z_3 with h'(m_*)=0.

Write c=4^(m_*+1)(ell/3)²/2, a unit with c≡2 mod3, and h_*=h(m_*). On the critical class m=m_*+3z Taylor expansion gives
```
h(m)=h_* +9 c z² (1+3 A(z)),
```
where A is an integral convergent 3-adic power series: for r≥3 the rth term after dividing by9 has valuation at least 2r−4−v3(r!)≥1. The analytic square root of 1+3A(z) exists in 1+3Z_3. The map z↦z sqrt(1+3A(z)) is a bijective isometry of Z_3 (its mod3 map is the identity and its added term is 3 times a 1-Lipschitz function). Thus the critical response is *exactly conjugate* to h_*+9 c z². This is not just the first-order Taylor approximation.

For e≥2 the number of m mod3^e with h(m)=r is
```
1_[r≡1 mod3] + 1_[r≡0 mod3]
 + 3 · 1_[r≡h_* mod9] · #{z mod3^(e−2): z²=(r−h_*)/(9c)}.
```
The extra factor3 counts the free top digit of m's critical coordinate. A square-zero target modulo3^j has 3^floor(j/2) solutions; a nonzero target of valuation2s has 2·3^s solutions exactly when its unit is1 mod3; odd valuation or unit2 gives zero. Thus the formula is explicit in the named critical center, and no residue 2 mod3 is ever attained. At e=1 the counts of r=0,1,2 are 2,1,0.

The first center residues from exact bit lifts (m_* mod3^e,h_* mod3^e) are (2,0),(2,0),(11,9),(65,9),(65,90),(65,90),(1523,1548),(3710,1548) for e=1..8. In particular h_*≡9 mod27, so its valuation is two. The root is a 3-adic element, not a claim that a positive integral W tournament lies at the exact ramified center.

## Verification and crosswalk

Independently enumerate integer m mod3^e (e=1..8), evaluate h by modular exponentiation with denominator handled at modulus9·3^e, and compare the full multiplicity histograms with the ramified formula (9,840 residue assertions). Also checked 109,123 actual indices for p=5,7,11,13,17,19 and e=1..3, giving exactly regular uniform periods. All displayed theorems follow from the lifting argument, not extrapolation.

* S223 [hidden-depth 3-adic law](https://github.com/eliottcassidy2000/each-problem/commit/5a25e186651680ccb7a04b01a5432095b951d363) concerns an ensemble with nested ideals; the single W clock instead has an explicit critical square branch.
* S228 [mod95 linked register](https://github.com/eliottcassidy2000/each-problem/commit/13db1989dd9b259f998051ac026913d87ebfc4ec) shows the danger of multiplying primewise saturation. Here good clocks can have shared period factors, separate from the singular local image.
* S226 [integral Smith lattice](https://github.com/eliottcassidy2000/each-problem/commit/900151fe97b7870a61c28b345284910a327d2e0e) gives a different exact valuation register; neither linear 2-adic inverse nor 3-adic analytic conjugacy certifies a physical predecessor outside its class.
* Peer [S5928 zero-winding singular-3 reset](https://github.com/eliottcassidy2000/each-problem/commit/45c6b94196c066b2670f1d2359820e6efa27a88b) provides a literal example of regular odd-conductor saturation plus a genuine singular shore. The exact W branch supplies a new test ensemble without asserting equivalence to Collatz.

Next: classify which simultaneous good-prime phases can be combined with the singular branch, and whether a larger prime-kernel construction uses this critical branch to cover previously inaccessible integer counts. No new statement of W-prime heights, first-creator ancestry, or Chan–Pak completeness is claimed.
