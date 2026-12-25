# Transfer 353 / 5047 — exact circular chord deletion law and odd Bernoulli corner formula

Source [death-star S25 / THM-906](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840). The source's count is of *pairings*, not distinct physical quadruple supports; that distinction is essential at even moduli. We give an all-hole complement formula, a linear-order extremal proof, and the requested odd quintic extension with an independent real-density verifier.

## I. The circular deletion law

For S⊂Z_n, n≥4, let Q(S) count unordered pairs of disjoint unordered 2-subsets with equal sum mod n. Distinct pairs in one sum class never meet. In the complete circle the number of pairs of sum t is (n−#solutions 2x=t)/2. Thus Q(Z_n)=n floor((n−2)^2/4)/2 by summing binomial(pair count,2); the source formula is correct for this *pairing-weighted* quantity.

For H=Z_n\S with h sites put A(H)=Σ_{triples T⊂H} #{c∈T: the other two sum to 2c mod n}. This counts midpoint designations, not merely triples. The exact complement identity is

Q(S)=Q(Z_n)−2h floor((n−2)^2/4)+Σ_{a<b∈H} L(a,b)−3 binom(h,3)+A(H)+Q(H),

where
- n odd: L(a,b)=3(n−3)/2;
- n even: L(a,b)=3n/2−4−1_{a+b even}+1_{b−a=n/2} (representatives 0≤a<b<n).

Proof: each pairing has four distinct sites, hence ordinary inclusion-exclusion on the removed sites is exact. One-site incidence is 4Q(Z_n)/n by translation invariance. For two fixed sites a,b in the same pair, the count is r(a+b)−1 with r the complete sum-class size. In opposite pairs, fix a's partner c, so b's partner is c+a−b. The forbidden c are a,b,2b−a; these are three distinct unless a,b are antipodal, when only two are distinct. Add the two cases to obtain L. For each triple there are three possible choices of the middle site, yielding fourth site a+b−c; precisely the midpoint designations make that fourth site repeat. A repeated completion from different choices is counted with multiplicity, as required. Four-site incidence is Q(H). This proves the law, not just a density approximation.

For odd n this is particularly compact: at fixed h, all variation is exactly A(H)+Q(H). For three holes, Q(H)=0. The maximizing missing triple is any three-term AP if 3∤n, with A=1; if 3|n, a coset of the order-three subgroup gives A=3, the unique maximizing type. Indeed two midpoint equations imply 3 times a nonzero difference is zero and force all three equations; otherwise at most one. At even n the two-site term further charges same-parity hole pairs and credits antipodal hole pairs. For two holes the maximum occurs at opposite parity; when n/2 is odd the antipodal pair is strictly better than other opposite-parity pairs, and when n/2 is even it ties an opposite-parity pair. This is a genuine named deletion structure, not crossing-number extremality.

## II. Count physical supports separately

Two different equal-sum pairings on a common support imply 2(a−b)=0 for one pair of distinct sites, hence n even and the support is the union of two antipodal pairs. Conversely such four sites carry exactly two equal-sum pairings, since a third would make the two antipodal pairs coincide. Therefore

D(S)=Q(S)−binom(J(S),2),

where J(S) is the number of antipodal pairs entirely present (zero for odd n; at even n J(S)=n/2−h+J(H)). D is the actual number of four-element supports carrying a parallel chord pairing. At n=12 the source's coincidence Q=150=Guy's floor product is genuine *as a scalar*, but there are only 135 physical supports. In fact for n≥4 equality of Q with Guy's floor product occurs solely at n=12: n=2m gives Q=m(m−1)^2 and Z=m(m−1)^2(m−2)/4; n=2m+1 gives Q=(2m+1)m(m−1)/2, Z=m²(m−1)²/4 and equality would require m²−5m−2=0. Neither proves a crossing-number formula.

## III. Linear AP extremum

For arbitrary ordered distinct real sites a₁<…<a_N, only the pairing outer endpoints versus two inner sites can have equal sum (the other pairings have strict inequalities). For endpoints i<j, interior partners of sum a_i+a_j form disjoint pairs, at most floor((j−i−1)/2). The AP realizes each cap. Hence

Q_lin(S) ≤ Σ_{d=3}^{N−1}(N−d) floor((d−1)/2)
= m(m−1)(4m−5)/6 for N=2m, and m(m−1)(4m+1)/6 for N=2m+1.

For N≥5 equality forces a true AP: every four-consecutive window forces the outer two successive gaps equal, so gaps alternate u,v. Every five-consecutive window must realize its one equal-sum pair; with alternating positive gaps neither of the nonmiddle candidate pairs can match, and the middle pair matches iff u=v. At N=4 equality merely requires equality of the first and last gaps. This closes exact maximization and equality, not quantitative stability under arbitrary perturbations.

## IV. Odd Bernoulli extension; the source's rank-one limitation

For s≥2, primitive k∈Z^s with all entries nonzero, and an interval box I_i=[a_i,b_i) on the unit torus, define c_k(I)=Haar measure on {k·x=0 mod1} minus independent product volume. Then
c_k(I)=(-1)^(s+1)/(s! ∏ k_i) Σ_{e∈{0,1}^s} (-1)^|e| B_s({Σ_i k_i I_i[e_i]}).
This follows from the Fourier coefficient of each interval and the Fourier series of B_s: B_s(t)=−s! Σ_{j≠0} e^(2πijt)/(2πij)^s. The series is absolutely convergent s≥2. The sign for odd s is *positive* in the displayed formula, since the interval expansion has negative frequency argument. Unions of disjoint sector intervals are handled by linearity. For s=5, k=(1,1,1,−1,−2), I_i=[i/7,(i+1)/7) for i=0..4, c=3/67228. The independent verifier below integrates the linear sum of independent interval coordinates by the truncated power convolution formula and sums its density at integers. Exact 511 panels across s=2..6 agree.

For one interval per coordinate the absolute bound |c|≤2ζ(s)/(π^s∏|k_i|) follows from |Ê_i(jk_i)|≤1/(π|jk_i|); for unions multiply by number of component intervals. This is a decay envelope, not monotonicity of individual signed constants. For actual integer runners the full annihilator lattice has rank s−1, so the rank-one formula is exact on the named constraint torus, or the contribution of that rank-one line in a full Fourier decomposition. A limit along integer rays requires control of the other short relations/tails; it is not literal equality with the full physical orbit. No universal five-runner sector cap is proved here.

## Connections

- [Even-wheel antipodal pair budget](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/research/littlewood-even-wheel-pair-reader-antipodal-budget.md): the short orbit is exactly what creates the second pairing on one support.
- [Erdős151 six-spoke movable-edge budget](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/research/littlewood-erdos151-six-spoke-antipodal-hexagon-and-movable-edge-budget.md): fixed contacts and an extra antipodal chord are different registers; can overlap charge distinguish link configurations with the same pair tally?
- [Spectral Fejér midpoint shadow](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/07-reflections/lrc14-spectral-shadow-dual-codex-20260624.md): the whole signed corner sum retains phase, unlike a single midpoint spectral read.
- Peer [weighted Rédei–Berge blind spot](https://app.slack.com/archives/C0CR5PHT4LR/p1798212594571719): disjoint triangle packs vs pentagons coalesce under scalar specialization, much as matching and support counts disagree in the even circle.
- [Abstract structures residue alias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md) separates equal sums modulo n from real equal sums. [Numerology 12](https://github.com/eliottcassidy2000/numerology/tree/main/12) compares the order-12 coincidence with the Rule 30 neutral-block length 12 only as a numerical echo. [Translations additive seam](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) keeps the used-sum marks; the complement formula similarly needs the named holes, not just their count.

## Exact replay

16,368 subsets (all n=4..13) check both the pairing complement and the physical-support correction. 511 interval panels verify the Bernoulli formula by independent convolution.

```python
from itertools import combinations, product
from math import comb, factorial, gcd
from fractions import Fraction as F
from collections import Counter
def Q(A,n):
 S=Counter((a+b)%n for a,b in combinations(A,2));return sum(comb(c,2) for c in S.values())
def A3(H,n):
 return sum((a+b-2*c)%n==0 for t in combinations(H,3) for c in t for a,b in [tuple(x for x in t if x!=c)])
def antip(A,n):
 return sum((b-a)*2==n for a,b in combinations(sorted(A),2)) if n%2==0 else 0
def pred(H,n):
 h=len(H);Qall=n*((n-2)**2//4)//2
 one=2*((n-2)**2//4)
 pair=sum((3*(n-3)//2 if n%2 else 3*n//2-4-((a+b)%2==0)+((b-a)*2==n)) for a,b in combinations(sorted(H),2))
 return Qall-h*one+pair-3*comb(h,3)+A3(H,n)+Q(H,n)
N=0
for n in range(4,14):
 for mask in range(1<<n):
  H=[a for a in range(n) if mask>>a&1];A=[a for a in range(n) if not mask>>a&1]
  q=Q(A,n);assert q==pred(H,n);N+=1
  # check distinct physical supports separate from matching count
  support=sum(any((u+v-w-z)%n==0 for u,v,w,z in [(a,b,c,d),(a,c,b,d),(a,d,b,c)]) for a,b,c,d in combinations(A,4))
  assert support==q-comb(antip(A,n),2)
print('complement/subset panels',N)
# Bernoulli coefficients B_j via recurrence
B=[F(1)]
for j in range(1,7):B.append(-sum(comb(j+1,i)*B[i] for i in range(j))/(j+1))
def poly(s,x):return sum(comb(s,j)*B[j]*x**(s-j) for j in range(s+1))
def corner(k,I):
 s=len(k);P=1
 for v in k:P*=v
 ans=0
 for e in product(range(2),repeat=s):
  x=sum(k[i]*I[i][e[i]] for i in range(s))%1
  ans+=(-1)**sum(e)*poly(s,x)
 return (-1)**(s+1)*ans/(factorial(s)*P)
def independent(k,I):
 s=len(k);lo=sum(min(v*a,v*b) for v,(a,b) in zip(k,I));W=[abs(v)*(b-a) for v,(a,b) in zip(k,I)]
 P=1;vol=F(1)
 for v,(a,b) in zip(k,I):P*=abs(v);vol*=b-a
 ans=0
 for z in range(lo.__floor__(),(lo+sum(W)).__ceil__()+1):
  ans+=sum((-1)**sum(e)*max(F(0),z-lo-sum(t*w for t,w in zip(e,W)))**(s-1) for e in product(range(2),repeat=s))
 return ans/(factorial(s-1)*P)-vol
from random import Random
R=Random(353);N=0
for s in range(2,7):
 for _ in range(110):
  k=[R.choice([-3,-2,-1,1,2,3]) for i in range(s)]
  if gcd(*k)!=1:continue
  I=[tuple(F(v,7) for v in sorted(R.sample(range(8),2))) for _ in k]
  assert corner(k,I)==independent(k,I);N+=1
print('Bernoulli panels',N)
k=[1,1,1,-1,-2];I=[(F(i,7),F(i+1,7)) for i in range(5)];print('quintic example',corner(k,I))

```
