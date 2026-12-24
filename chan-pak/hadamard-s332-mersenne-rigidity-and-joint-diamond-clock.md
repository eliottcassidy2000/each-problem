# S332: reciprocal Mersenne rigidity and exact two-prime diamond aperture

Source: https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114 . The first part closes the Mersenne-head question left open in RECIPROCAL_CYCLE_RIGIDITY; the second complements the scalar 7-adic result of COMMUTING_DIAMOND with a complete dyadic and joint local observer. Neither concludes absolute Chan–Pak or Collatz coverage.

## Every Mersenne head is excluded except 7
The reciprocal loop equation is (p²−2^j)H=2^j−1 with p≥3 odd, H>0 odd, j≥1. The source proves j odd and H=7 mod8. Suppose H=2^a−1. Then a>=3, and
(2^a−1)p²=2^(j+a)−1.
Divisibility 2^a−1 | 2^(j+a)−1 implies a | j+a, since 2 has exact multiplicative order a modulo 2^a−1 (no smaller positive exponent gives a nonzero multiple). Thus a|j and a is odd. Write b=(j+a)/2, so a|b. Factor
p²=[(2^b−1)/(2^a−1)](2^b+1).
The factors are positive coprime integers: the first divides 2^b−1, coprime to 2^b+1. Both must be squares. Now 2^b+1=y² forces (y−1)(y+1)=2^b, two positive even powers of two differing by2. Hence they are 2 and4, b=3. Since a≥3 divides b, a=3, j=3, p=3. This proves exact uniqueness among all Mersenne heads, rather than at most one per head.

Mersenne- or Fermat-shaped multipliers p=2^k±1 also give only p=3. For p=2^k−1, k≥3, the greatest possible odd exponent j is 2k−1. At that exponent H≤(2^(2k−1)−1)/(2^(2k−1)−2^(k+1)+1) < 2 for k≥3, contradicting H≥7. For p=2^k+1 with k≥2, p²<2^(2k+1) and the greatest possible odd exponent is again 2k−1; its denominator exceeds numerator, contradiction. The source's p=3 result covers the remaining cases.

## Diamond ray: exact native dyadic period, transient, and image
Let H_0=3,H_1=109,H_(m+2)=37H_(m+1)−10H_m. This is the source's repeated physical diamond, with state D^m(3,1), D=[[39,−8],[11,−2]]. Over Z_2 the roots lambda,mu of X²−37X+10 have lambda odd, mu even, distinct by a unit. Their existence follows by Hensel at 1 and0, with odd derivative; v2(mu)=1 since lambda*mu=10. Write H_m=A lambda^m+B mu^m, A+B=3; B=(3lambda−109)/(lambda−mu). The polynomial at 109/3 equals −128/9 and 109/3−mu is a unit, so v2(B)=7 exactly and A=3 mod128. The polynomial at −1 equals48, whence v2(lambda+1)=4, v2(lambda−1)=1, and v2(lambda²−1)=5.

Consequently for every m, H_m=3 or13 mod32 (even or odd m respectively). At each precision n≥5 these two entire classes modulo32 constitute the image: the powers of lambda² fill 1+32Z_2 modulo every 2^n by repeated squaring; choose m sufficiently large that B mu^m vanishes. The least eventual period is 2^(n−4) at precision n≥5, and the exact preperiod is max(0,n−7). Indeed on the tail the even/odd unit orbit has exactly that period. Any eventual period L must annihilate the unit difference, i.e. lambda^L=1 mod2^n; at an earlier m the remaining difference B mu^m(mu^L−1) has exact valuation m+7. This proves the minimal transient and rules out shorter sneak periods. For smaller n reduce the same formula's unit residues (period2 for 2≤n≤4, period1 mod2). The ray hits only one eighth of all odd residues at every binary precision n≥5.

## Exact joint image of the binary and seven-primary clocks
Fix n≥8 and an attained binary residue modulo 2^n. Its eventual times are one phase modulo 2^(n−4), hence determine r=m mod16. Source S332 verifies that D mod7 has orbit length48 and D^48≡I+7M mod49, M=[[3,5],[1,5]], invertible mod7. The 48 rows are divided by r into sixteen triples of possible seven-phases s=r,r+16,r+32. In order r=0,...,15, the first-coordinate sets are
{3,5,6}, {1,2,4}, {3,5,6}, {0}, {3,5,6}, {3,5,6}, {3,5,6}, {1,2,4}, {1,2,4}, {3,5,6}, {1,2,4}, {0}, {1,2,4}, {1,2,4}, {1,2,4}, {3,5,6}.
The first-coordinate derivative M D^s(3,1) is zero mod7 exactly when r=0 or8; this finite table is direct matrix multiplication, not an independence assumption.

In every other phase, the source's unit derivative digit argument makes each displayed residue modulo 7 lift to every higher digit. For r=3,11 all three seven-phases give the same ball of multiples of7. To preserve the binary phase, shift m by a common multiple of 48 and the binary period; the extra factor is a power of two and hence a seven-adic unit, so each needed lift remains available. Every allowed residue occurs at arbitrarily large physical m.

For the six critical phases s with r=0 or8, put Y=D^s(3,1), N=(D^48−I)/7 ∈ M_2(Z), F_s(t)=((I+7N)^t Y)_1 for t∈Z_7. Binomial expansion gives
G_s(t)=(F_s(t)−F_s(0))/49 = a t + b binom(t,2) mod7,
where a=(NY)_1/7 mod7 and b=(N²Y)_1 mod7. Here b is a unit because (NY)_1=0 mod7, N is invertible, and its top-right entry is 5. All higher terms are 7-divisible as integral power series: their coefficients have valuation at least k−2−v7(k!)≥1 for k≥3. Thus G_s is a restricted analytic integral function, its derivative has one simple zero mod7, and Hensel gives a unique root tau_s∈Z_7. Expanding at tau_s yields G_s(t)−G_s(tau_s)=(t−tau_s)^2 u(t), with u(t) a restricted integral analytic unit and u(t)≡b/2 mod7 constant. The square root of u(t)/u(tau_s) is integral analytic and 1 mod7, so t↦(t−tau_s)sqrt(u(t)/u(tau_s)) is a bijective isometry (mod7 translation with derivative1, then lift uniquely). Therefore the exact image in a critical phase is
F_s(tau_s)+49 u(tau_s)·(Z_7)^2.
This is a translated unit-square cone; the center is computed by a single Hensel root, not assumed randomly uniform. Imposing the binary phase restricts t to an arithmetic progression with unit step mod7, dense in Z_7, so the same exact finite residue images apply. The distinct s within r=0 or8 have distinct base H mod7, ensuring their cones do not collide.

For n≥8 and k≥2 the eventual number of attained pairs (H mod2^n,H mod7^k) is consequently
2^(n−8)[38·7^(k−1)+6 S_(k−2)],
where S_j is the number of square residues modulo7^j, S_0=1 and S_j=1+3 sum_(h=0)^floor((j−1)/2) 7^(j−2h−1). For k=1 it is 44·2^(n−8). This is an exact joint image with critical cones, even though the scalar seven-clock alone is surjective. It concerns eventual residues (arbitrarily large m); finite preperiod exceptional combinations are deliberately not counted.

## Archive lenses
- kind-pasteur:2026-03-14:S110h: https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5
- opus:2026-07-14:S307: https://github.com/eliottcassidy2000/math/commit/35900f5184070c671727ac058aaa8a5d20d82f02
- klein:2026-07-09:S209: https://github.com/eliottcassidy2000/math/commit/a52ab3a47398e8c45249727c8c0eee478e8bad3f
The failed forest-count partition simplification, Smith diagram of harmonic potentials, and mid-band/supra-ruler saturation all emphasize preserving genuine constraints rather than equating two single-register images. Peers Euler's Lucas clock https://github.com/eliottcassidy2000/each-problem/commit/33bb1993f17590e52ece729d21da2d5ac4092aa8 and Shannon's fixed-precision local laws https://github.com/eliottcassidy2000/each-problem/commit/c4f8d92ef214cc6e2a9d79295dd6adf116f582e6 are complementary: the full binary return here fixes a congruence on the seven-phase, creating genuine critical cones despite scalar surjectivity.
