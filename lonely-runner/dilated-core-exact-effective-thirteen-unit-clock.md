# Exact effective-thirteen unit clocks for primitive dilated cores

Source [kind-pasteur June 13 S2](https://github.com/eliottcassidy2000/math/commit/f0aa2fb613d17690a9b02d38f8d28878b6f962cd), explaining the 13|r evaders of d·{1,…,12} plus one stranger r. The prior [multi-stranger phase-bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f7d32db9659cd084c2d213aa59e16513004ad14) gives all-height strict continuous witnesses. Here require a REDUCED unit clock, and minimize its denominator within the exact effective-thirteen family; this is a different register.

Let d>1, gcd(d,r)=1, V=d·{1,…,12}∪{r}, threshold 1/14. A reduced time a/q has core effective modulus q/gcd(q,d). It equals 13 precisely when

  q=13e, e|d, 13∤d/e.

Indeed gcd(13e,d)=e gcd(13,d/e) when e|d. Conversely g=gcd(q,d) in the effective-modulus equation forces q=13g and all stated constraints. For every such denominator every reduced numerator is strictly safe for ALL twelve core speeds: multiplication by a(d/e) permutes nonzero residues mod 13, and all distances are at least 1/13.

The stranger's effective modulus is m=q/gcd(q,r), and gcd(d,r)=1 implies gcd(q,r)=1 or 13. Thus m=13e when 13∤r, and m=e when 13|r. Every unit residue modulo m occurs equally often as a ranges over units modulo q (surjectivity of the unit map for divisors; prove prime-power-wise and apply CRT). Multiplication by the reduced stranger r/gcd(q,r) permutes those residues. Therefore the number of strict reduced witness numerators is zero if m=1, and otherwise exactly

  W(q)=φ(q)/φ(m) · [φ(m)−2 Σ_{1≤j≤floor(m/14)} 1_{gcd(j,m)=1}].

For every m≥2 the bracket is positive. If m odd, (m−1)/2 is a unit with distance fraction ≥1/3. If m=2, use 1. If m=2k with k even, k−1 is a unit with fraction ≥1/4; if k odd≥3, k−2 is a unit with fraction ≥1/6 (its gcd with 2k divides 4 and it is odd). All exceed 1/14. This is a unit-clock proof, not an arbitrary nonreduced phase argument.

## Exact minimum in the effective-thirteen family

Let a=v_13(d).

* If a>0 then 13∤r by primitiveness; the smallest divisor e meeting the constraint is 13^a, hence the smallest effective-thirteen denominator is 13^(a+1).
* If a=0 and 13∤r, e=1 gives q=13, which is moreover a witness at every unit numerator.
* If a=0 and 13|r, e=1 is blocked by the stranger, and the smallest e>1 is the smallest prime divisor p of d. Therefore q=13p is exactly the first effective-thirteen witness, irrespective of the stranger's height.

For d=3 and r divisible by13 but not3, this gives q=39 with ALL φ(39)=24 unit numerators. For d=7 and r divisible by13 but not7, it gives q=91 with all φ(91)=72. For composite d coprime to13 this replaces the bound 13d by 13 times its smallest prime factor. Other effective moduli can still yield earlier witnesses: no assertion that this is the overall first reduced denominator, except when all earlier ones are independently ruled out. No unrestricted LRC14 proof.

The key distinction is the conductor of the quotient core rather than the dilation label itself; primality of the smallest usable divisor determines the cost of escaping the single stranger's 13 obstruction.

Independent literal unit enumeration checked 3,363 effective-thirteen denominator cases at 2≤d≤35, 1≤r≤50, gcd(d,r)=1, and all q≤13d. Every count and the minimum-denominator formula agreed exactly.
