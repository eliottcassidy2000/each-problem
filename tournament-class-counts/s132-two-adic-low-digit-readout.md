# Reading low 2-adic digits of A000568 and its self-converse folds

Chronological sweep 22, [S132 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/counting/THEORY.md). The archive supplies the common Burnside engine and exact half-order fold. We exploit its odd-cycle defect to read low digits directly from arithmetic, without enumerating huge tournament counts. No claim of historical priority for the classical Burnside formula or of a full sequence recurrence.

Let A_n=F_n(2,1), S_(2m)=F_m(4,1), S_(2m+1)=F_m(4,2), where for an odd partition λ of n with length r,
F_n(q,x)=Σ q^E x^r/z, E=(n−r)/2+Σ_{i<j}gcd(d_i,d_j), z=Π d^{m_d}m_d!.
All reductions below are 2-adic: an odd denominator is inverted modulo the desired power of2.

## 1. Odd order: exact valuation without counting

For every odd n≥3, v₂(A_n)=(n−1)/2. In fact, for n≥5,
A_n/2^((n−1)/2) ≡ n^(-1)+2(n−2)^(-1)+4 T_n (mod8),
where T_n is the number of unordered triples of **distinct pairwise coprime positive odd** integers with sum n.

Proof. The single long cycle has E=(n−1)/2 and denominator n. For a partition of length r, the normalized valuation is at least
(r−1)^2/2−v₂(Π m_d!),
because all pair gcds are at least1. At r=3 the denominator valuation is ≤1, so every such summand has positive valuation. At r≥5, v₂(Π m_d!)≤r−1 gives ≥4. Hence the single-cycle term uniquely determines the first nonzero bit.

Modulo8, at r=3 all-distinct lengths contribute 4 iff all three gcds are1, otherwise vanish (each nontrivial odd gcd adds at least2 to E). For a repeated length ≥3 the extra diagonal gcd makes the normalized valuation at least3, so it vanishes. The only surviving repeated pattern is (1,1,n−2), contributing 2/(n−2); the all-equal-one case n=3 is excluded separately. This proves the formula. In particular for odd n≥5 the normalized value mod4 is simply n+2 mod4.

## 2. Even order: three low normalized bits by totient and a character

For even n≥8 let P=φ(n)/2, the number of unordered distinct coprime odd pairs summing to n. When n=2m with m odd, define
D(m)=Π_{p|m}(1−χ₄(p)),
where χ₄(p)=1 for p≡1 mod4 and −1 for p≡3 mod4. This is either zero or 2^ω(m).
Define the explicit integer
L(n)=
- 7P, if n≡0 mod8;
- 3P, if n≡4 mod8;
- 3P−D(n/2), if n≡2 mod8;
- 3P+D(n/2), if n≡6 mod8.

**Theorem.**
A_n divisible by 2^(n/2), and
A_n/2^(n/2) ≡ L(n)+2 φ(n/3)[3|n] (mod8).
The expression φ(n/3)[3|n] is defined as zero when3∤n.

Proof. For r≥4 the normalized valuation is at least
r(r−2)/2−v₂(Π m_d!).
For r≥6 this is ≥7. For r=4 and n≥8, if at most one multiplicity exceeds1 its factorial valuation is at most1, unless all four equal, in which case their odd length ≥3 adds at least12 extra gcd defect. If two multiplicities equal2, at least one repeated length is ≥3, adding at least2 extra defect. Thus every r≥4 contribution has normalized valuation≥3. Only r=2 matters mod8.

For distinct odd lengths d,e with d+e=n and gcd g, the normalized term is 2^(g−1)/(de). For g=1 the term is 1/(de); g=3 contributes4; g≥5 vanishes. Equal lengths d=e have normalized valuation d−2 and vanish for n≥8 (the smallest possible odd d there is5). The number of distinct unordered gcd-three pairs is φ(n/3)/2 when3|n (here n/3≥4); their aggregate is 2φ(n/3) modulo8.

For gcd-one pairs, each odd d satisfies d⁻¹≡d mod8. Thus inverse de≡nd−1 mod8. At n≡0 or4 this is 7 or3 respectively. At n≡2 it is1 for d≡1 mod4, 5 for d≡3; at n≡6 the weights are reversed. The two members d,e have the same residue mod4 when n≡2 mod4, so unordered class-count difference is half the sum of χ₄(d) over units modulo n. By inclusion-exclusion, for n=2m with m odd this complete sum is D(m): for each divisor d|rad(m), the odd numbers up to 2m/d have χ₄ sum1, leaving Σ μ(d)χ₄(d)=Π(1−χ₄(p)). Weighted pair sum is therefore 3P∓D, giving L(n). QED.

Consequently for even n≥8, v₂(A_n)=n/2 precisely when φ(n)/2 is odd, i.e. n=2p^a for an odd prime p≡3 mod4. If the displayed mod8 residue equals2 or6 then v₂=n/2+1, if4 then v₂=n/2+2, if0 the valuation is at least n/2+3. The special n=2,4,6 have A=1,4,56 respectively and are not forced into the n≥8 formula. Example n=12: L=6, gcd3 correction4 gives normalized2; n=18: L=7, correction4 gives normalized3. At n=8,16,32 the normalized residues 6,4,0 distinguish successive dyadic defects without evaluating gigantic A_n.

## 3. Same arithmetic across self-converse folds

Write m for the folded order and ε∈{0,1}. For odd m≥3,
S_(2m+ε) / 2^(m−1+ε) ≡ m^(-1) (mod8).
In particular its exact valuation is m−1+ε.
For even m≥4,
S_(2m+ε) / 2^(m+2ε) ≡ L(m) (mod8).
These quotients are integers.

Proof. With q=4, each exponent defect above is doubled, and x=2^ε further contributes εr. At odd m the r≥3 normalized defect is at least 2·2−1≥3; only the long cycle survives. At even m the r≥4 defect is ≥2·4−3≥5, and r=2 noncoprime distinct lengths contribute multiples of 16 to the normalized sum; equal lengths d=e≥3 give exponent2(d−1)−1≥3. Hence only the same coprime odd pairs survive. The coloring factor x² is explicitly removed by the stated normalization.

Thus the **difference between the ordinary and folded low registers** on an even folded budget m≥8 is exactly the gcd3 correction 2φ(m/3) modulo8 after respective normalization. All other pair strata lie deeper. This is a direct arithmetic echo of the 3-fold mixed contribution, not a temporal identification of the physical tournament carriers.

## 4. Verification and boundaries

Exact integer Burnside evaluations through n=60 checked 168 odd/even valuation and modulo8 comparisons for A_n and both folded sequences; all passed. The all-order proof is the defect bound, not this finite range. For arbitrary higher precision, the same valuation inequality bounds admissible cycle count r (quadratic in r), leaving only finitely many small multiplicity profiles for each fixed precision. Higher gcd strata and cancellations can still matter; this does not read all bits or settle Hamilton-path coverage.

Three archived hooks: the fixed FRACTRAN counting program uses an unbounded unary output register, whereas these bits avoid computing the entire output; the anti-involution fold retains relative alignment despite sharing the coprime-pair engine; the monomer/trimer pure-blue count has a fixed linear recurrence, unlike A_n, so its finite clock cannot substitute for this odd-part defect. The peer coherent observable-rank theorem is complementary: the low arithmetic observer has an exact defect criterion rather than treating all equal scalar counts as identical states.
