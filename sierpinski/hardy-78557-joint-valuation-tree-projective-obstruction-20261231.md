# Joint valuation trees of the 78557 cover: exact CRT clock and live-ray action obstruction

Extends [Euler's single-prime one-live-child ladder](https://github.com/eliottcassidy2000/each-problem/commit/38b5fc48969d6dd921725639bae855e7bb10488d) and the thread's projective Hamilton-cycle witness on p labels. [Parmenides independently obtained the joint clock and distribution concurrently](https://github.com/eliottcassidy2000/each-problem/commit/68254157297074792b0e8e618dbc30e86b837368), including the square-divisibility density; the additional result here is the exact live-ray/suffix action distinction. Here all valuations are of the normalized arithmetic factor k2^n+1, k=78557, not of an unrelated tournament multiplier K.

Write primes p=(3,5,7,13,19,37,73), order m=(2,4,3,12,18,36,9), covering residue r=(0,1,1,11,15,27,3). Euler's verified primitive lifting gives, for each J>=1, exactly one exponent class mod m_p p^(J−1) with v_p(k2^n+1)>=J. Start at r_p and lift the t digits in n=r_p+m_p t. This is an actual arithmetic statement for these seven cover primes.

## 1. Complete joint CRT generator and minimal observer clock

For each threshold J_p>=1, the minimal positive period of the named truncated vector (min(v_p(k2^n+1),J_p))_p is exactly

    L = lcm_p [m_p p^(J_p−1)]
      = 36 · 3^max(0,J_3−3) · prod_(p≠3) p^(J_p−1).

Necessity: the event of reaching height J_p is precisely one whole congruence class modulo the displayed local period, whose indicator has that least period; a period of the vector is a period of every such indicator. Sufficiency: every lower level is a nested class with period dividing the top period. This establishes the exact finite clock at arbitrary joint precision, not just some large CRT modulus.

Condition on a residue a mod36. The set S(a) of active primes is now known. For p≠3 active, m_p divides 36 and p is coprime to 36/m_p, so within this residue the free lifted t-digits are Haar-uniform in Z_p. Thus v_p has conditional law Pr(v=j)=(p−1)/p^j for j>=1. These six conditional valuations are mutually independent by CRT, and independent of the extra 3-digits beyond the 3^2 already specified by a mod36. Inactive primes have v=0.

For p=3, the class specifies parity and exponent mod9, hence the valuation truncated at 3. Exactly 18 odd residues have v=0; 12 even residues v=1; four even residues v=2 (4,16,22,34); two even residues v>=3 (10,28). On those last two, residual v−3 has Pr(v−3=j)=2/3^(j+1), by the same unit lift. Thus if z_p are formal markers, the exact natural-density multivariate PGF is

    (1/36) sum_(a=0)^35 G_3(a,z_3) prod_(p!=3 in S(a)) [(p−1)z_p/(p−z_p)],

where G_3 is 1,z,z² in the fixed cases, and 2z³/(3−z) at a=10,28. This is a rational joint law; no unproved independence of the actual prime-factor events is assumed.

The complete active-set census (including the 3-height mark where needed):
  3 v1: 0,2,6,8,14,18,20,24,26,32
  5,7: 1,13,25
  73: 3
  3,7 v3=2: 4,16,22,34
  5: 5,9,17,29
  7: 7,19,31
  3,7 v3>=3: 10,28
  13: 11,23,35
  3,73 v3=1: 12,30
  19: 15
  5,73: 21
  37: 27
  5,19: 33.

In particular 23 residues have exactly one covering prime and 13 have two; none have three. This separates covering multiplicity from extra prime powers. The two 3-adic exceptional classes are exactly within the 3/7 intersection.

## 2. Live digit tree versus projective cycle: an exact obstruction

At any one prime, view the t-digits least significant first in the rooted regular p-ary tree. The valuation conditions pick a unique live ray. Every tree automorphism preserving all those nested arithmetic cylinders MUST fix that ray and every one of its prefixes. At each live node its local permutation fixes the unique live child; a p-group therefore acts trivially on the child labels, since a p-cycle on p children would have no fixed point. In particular a projective full p-cycle on the set of p labels cannot by itself implement a filtration-preserving action on the valuation digits: it would move the unique admissible child to a sterile one.

There is a precise maximal free action on a DIFFERENT register. In a depth-h digit tree, the exact first-failure stratum after j live digits (0<=j<h) has (p−1)p^(h−j−1) vertices. Any free p-group acting on that finite stratum has order <=p^(h−j−1), by divisibility of stratum cardinality. Equality is attained by simultaneous translation of the remaining h−j−1 suffix digits modulo p^(h−j−1), separately on each of the p−1 first-failure children. This preserves all initial prefix digits and the first-failure mark; extend it as the identity elsewhere. It is a rooted-tree automorphism because addition respects every modulus, and the cyclic group acts freely on this stratum. The all-live top singleton admits only the trivial free group. Thus one can realize the free suffix action, but not promote a full projective p-cycle on the distinguished next digit to a valuation-preserving action. This is an exact tree/order obstruction, not a claim about the topology of a tournament's Hamilton witness space.

## 3. Scope and exact checks
Verified all 36 residue classes by literal modular arithmetic, the complete active-set table and cap-3 classification. For fixed thresholds the joint CRT statement follows by the source's all-depth lift and exact coprimality; it does not require finite sampling. The projective analogy addresses where the cyclic action can live: a uniform marked tail, not the arithmetic live-child decision. It neither proves 78557 minimal nor resolves any outstanding prime witness for a smaller k.

Archive context: [actual prime-power ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [adaptive digits](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89), [Fermat CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/e7e728974f75cb78e0cb276cc48a4c4f6c00ae71). The actual named modulus and distinguished live path, not counting p labels, decide what can be transported.
