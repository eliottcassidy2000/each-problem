# S98: order four is the only binary-field projective plane whose size is triangular

Source [S98](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28) notes 7 and 21 equal |PG(2,F₂)| and |PG(2,F₄)|, and 21 is also binom(7,2), the number of independent tournament arc coordinates at order seven. One overlap is actually unique at all binary extension degrees.

**Theorem.** For k≥1, q=2^k, n a positive integer,
  q²+q+1=binom(n,2)
if and only if k=2, n=7.

Put x=2n−1>0 odd. The equation is x²=8q²+8q+9, so
  (x−3)(x+3)=2^(k+3)(q+1).
Both factors are even and differ by 6; their lesser 2-adic valuation is exactly one. Since q+1 is odd, the greater valuation is k+2, so x≡±3 (mod 4q). But 3<x<4q for q≥2 by the displayed square identity. Therefore x=4q−3. Substitution reduces the equation to 8q(q−4)=0. Thus q=4, x=13, n=7; direct substitution proves the converse. This is a literal dyadic height obstruction on the otherwise infinite Pell curve x²−2(2q+1)²=7. Neither the projective plane size nor the triangular coordinate count provides an explanation of the conjectural missing Hamilton counts.

## A ternary analogue of the Fermat-prime gate
Let P_k=|PG(2,F_(2^k))|=2^(2k)+2^k+1. Write k=3^a b with (b,3)=1. Cyclotomic decomposition of (2^(3k)−1)/(2^k−1) gives
  P_k=∏_(d|b) Φ_(3^(a+1)d)(2).
Every factor is greater than one (pair the complex conjugate primitive roots: |2−ζ|>1 individually). Thus if P_k is prime then k is a power of 3. For the candidate ladder Q_a=P_(3^a), the product Q_0⋯Q_a=2^(3^(a+1))−1 telescopes. The Q_a are pairwise coprime: modulo Q_a, 2^(3^(a+1))=1, hence Q_b≡3 for b>a; Q_a≡1 mod3 since 2^(3^a)≡−1 mod3. This is the ternary analogue of the Euclidean Fermat-product identity, not an assertion of finite or infinite primes. First two members are 7 and 73; 21=P_2 is necessarily composite. The binary-projective coincidence and the actual Hamilton realizability tests are separate.

This both explains why the projective-triangular coincidence stops and supplies a different exact prime-gate ladder. No all-order Chan–Pak or Fermat-prime count proof follows.
