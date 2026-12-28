# C085 — sharp scalar regret at Ramanujan's omitted record and finite prime-pair phase packets

Personal source pass: convo.md lines 42,001–42,500, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Topics: 63/64 divisor-count defect, superior highly composite phase ordering/four exponentials, the 32² fractal, Zsigmondy 7→21→63, and Chan–Pak atom aliquot atlas. The phase problem has a sharper exact non-suppport certificate and an unconditional finite tie-packet theorem. No proof of four exponentials, Fermat-prime completeness, or Chan–Pak is claimed.

## 1. The actual supported envelope, not just HCN neighbors

Write L_ε(n)=τ(n)/n^ε, ε>0, and R_n(ε)=log(max_m L_ε(m)/L_ε(n)). For p^a, the marginal gain of increasing exponent a−1→a is (a+1)/(a p^ε), strictly decreasing in a. Thus the global maximizers are obtained by taking all marginal increments above one, optionally taking increments exactly one. Only finitely many primes/exponents can occur at each ε>0.

For N=293318625600, let
  A*=13967553600 = 2^6·3^3·5²·7·11·13·17·19,
  B*=23 A*=321253732800, and N=21 A*.
At ε*=log 2/log 23 the complete maximizing set is exactly {A*,B*}: p23's first increment ties; all other increments are strict. For the eight displayed primes, the rational interval log certificate below independently verifies the last selected and first unselected marginals. All p≥29 are forbidden because their first threshold log2/log p is strictly less than ε*. At 23 the second threshold is also smaller. This proves the claim against ALL integers, not a cutoff in n.

Now τ(A*)=2688, τ(B*)=5376, τ(N)=5040. The ratio between N and the true envelope is at most its ratio to A* and at most its ratio to B*. The first ratio strictly decreases with ε, the second strictly increases; their intersection is ε*. Since both are actual global maximizers there, this proves the unique optimum:

  sup_{ε>0} L_ε(N)/max_m L_ε(m) = (15/8)·21^(−log2/log23)
  ≈0.9565445935492356.

Thus the omitted divisor record suffers an irreducible loss 4.34554…%, even under its best fixed price on size. The corpus's 63/64 local midpoint defect between neighboring HCNs is only a two-witness obstruction; the true supported envelope uses 13967553600 and 321253732800, not the smaller adjacent HCN 240940299600. At ε*, the deficit factor is exactly the product of the two unprofitable marginal increments for 3^4 and 7². The proof is a named multiplicative phase census, not a numerical coincidence.

The same general method applies to any n strictly between two consecutive maximizing sizes at a tie: the optimum relative price is that breakpoint, by intersecting the two monotone witness lines.

Exact arithmetic certificate (Taylor formula log x=2 artanh((x−1)/(x+1)), geometric upper remainder; all comparisons use rational endpoints):

```python
from fractions import Fraction as F
from math import log,prod
def bounds(x,r=100):
 t=(x-1)/(x+1)
 s=2*sum((t**(2*j+1)/F(2*j+1) for j in range(r)),F(0))
 return s,s+2*t**(2*r+1)/(F(2*r+1)*(1-t*t))
P={2:6,3:3,5:2,7:1,11:1,13:1,17:1,19:1}
a=prod(p**e for p,e in P.items());b=23*a
l2,u2=bounds(F(2));l23,u23=bounds(F(23))
for p,e in P.items():
 lp,up=bounds(F(p));la,ua=bounds(F(e+1,e));ln,un=bounds(F(e+2,e+1))
 assert la*l23>u2*up
 assert un*u23<l2*lp
 print(p,e,float(la*l23-u2*up),float(l2*lp-un*u23))
N=293318625600
assert a*21==N and a*23==b
t=log(2)/log(23);ratio=(15/8)/21**t
print(a,b,prod(e+1 for e in P.values()),t,ratio,1-ratio)

```

## 2. Unconditional restriction on simultaneous prime transitions

Use [Waldschmidt's mathematical exposition of the six and four exponentials problems](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/LegacyRamanujan2013Text.pdf), including the connection to Ramanujan's question. The six exponentials theorem is established; the four exponentials conclusion remains conjectural in its traditional formulation.

If ε is rational and p^ε=(a+1)/a rational, prime factorization forces ε integral. For ε>0 this forces a=1,p=2,ε=1, so no two-prime tie is rational. If three distinct primes tied at an irrational ε, the two Q-independent numbers 1,ε and the three Q-independent logarithms of those primes would give six algebraic exponentials, contradicting the six exponentials theorem. Hence at every positive price there are at most two tied increments (one per prime). The full set of maximizing integers has size exactly 1,2,or4, forming a literal optional-prime cube of dimension at most two. Four exponentials would rule out the final case. This application of six exponentials is classical in this setting; no claim of priority.

## 3. One hypothetical two-prime tie finitizes the entire remaining pair

Fix distinct primes p,q. Suppose there is one tie ε₀ with p^ε₀=R_p=(a+1)/a, q^ε₀=R_q=(b+1)/b. By the preceding rational argument ε₀ is irrational.

For any other tie ε₁ of the SAME prime pair, six exponentials applied to (log p,log q) and (1,ε₀,ε₁) forces rational dependence. Since 1,ε₀ are independent,
  ε₁=u+v ε₀, u,v rational.
Thus R'_p=p^u R_p^v, R'_q=q^u R_q^v. Raising both equations to a common denominator shows all prime factors of numerator and denominator of R'_p lie in S=prime support of p a(a+1). But each R'_p is (a'+1)/a' in lowest terms, so a',a'+1 are both S-smooth. The [Størmer theorem, in D. H. Lehmer's treatment](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-8/issue-1/On-a-problem-of-St%c3%b8rmer/10.1215/ijm/1256067456.full) gives an effectively computable finite list of all such consecutive integers. In particular every fixed prime pair has finitely many ties (if none, vacuously; if at least one, this finite list). Furthermore a single actual tie would supply a finite algorithm for all OTHER ties of that pair, without numerical equality tests between logarithms.

Indeed there exists a prime ℓ≠p in the support of R_p, since otherwise R_p is a rational power of p with integer exponent and ε₀ would be integral. For each listed R'_p, determine v=ν_ℓ(R'_p)/ν_ℓ(R_p), and u=ν_p(R'_p)−vν_p(R_p). Check all prime valuations of the equation R'_p=p^u R_p^v, exactly rational. Then form the rational valuation vector ν_r(q)u+vν_r(R_q) on q and the support of R_q. It represents a positive rational iff all entries are integers. Reduce numerator and denominator; it must be >1 and differ by one, which is equivalent to the required increment R'_q. This certificate is sufficient as well as necessary because the positive real power identities recover ε₁=u+vε₀. The unknown first tie remains the obstruction. The theorem does not even give an effective pair-only bound without one discovered tie.

Three fresh historical roots: [prime-19 record phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime19_record_phase_20261205/README.md) separates genuine versus supported records; [20q aliquot lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_20q_balanced_log_zeta_20261209.md) keeps divisor count and weighted sum separate; [Monster–Baby Monster binary 13 seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) distinguishes new prime versus new valuation phase. Weil's [coprime nonunit-cycle subdominant bit rate](https://github.com/eliottcassidy2000/each-problem/commit/42d3b904cd7539a332afba47063c8e0b6c568a10) is a contrast in how many simultaneous prime-coordinate directions the actual register can retain. Next: derive a bound depending only on p,q for a first hypothetical phase tie, exploiting the consecutive numerator–denominator structure rather than generic four exponentials.
