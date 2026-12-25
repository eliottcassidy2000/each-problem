# Transfer 309/5047 — exact ray tents, complete pair-histogram decoder, Guy parity box law

Source: [boxeph S35, K6 bridge and T1545](https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930). The archive observes the a+b=6 mod 7 ray has zero unweighted mass, and asks for the repeated-middle Guy quadruple as speeds. THM-905 explicitly says the original propagation issue was bypassed by THM-910: this transfer establishes the pair observer and the exact Guy board, not a new K6 closure. The archive's odd/even factor computation is corrected below. [Related later THM-900](https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2) addresses the algebraic crossing formula, not the pair-histogram inverse.

## Pair masses and DFT

Reduce positive speeds a,b by gcd to A,B, so gcd(A,B)=1. For q≥2 and c,d∈Z/q, P_cd is the probability that floor(q{At})=c and floor(q{Bt})=d for uniform t∈[0,1). Define the scaled deviation D_cd=AB(P_cd−1/q²) (if scaling by original ab instead, multiply by gcd(a,b)^2). Let B2(x)={x}²−{x}+1/6 and u=(Bc−Ad)/q.

**Exact identity.**
D_cd = [B2(u)−B2(u+B/q)−B2(u−A/q)+B2(u+(B−A)/q)]/2.

The only relation modes of two speeds are (Bj,−Aj), j∈Z. The indicator of sector c has coefficient exp(−2πikc/q)(1−exp(−2πik/q))/(2πik). Multiply the two coefficients and sum j≠0, using Σ_{j≠0}exp(2πijx)/j²=2π²B2(x). Absolute convergence is immediate. This derives the signed D convention rather than inferring from a raw diagonal sum.

Use ζ=exp(2πi/q) and Dhat(x,y)=q^−2 Σ_cd D_cd ζ^(−xc−yd). Its only possibly nonzero frequencies are (x,y)=(-Bj,Aj) mod q, j=1,...,q−1, where
Dhat(-Bj,Aj) = (1−ζ^(−Bj))(1−ζ^(Aj))/(4 q² sin²(πj/q)).
The mode labels never collide because gcd(A,B)=1. Group the absolutely convergent sum over all integer frequencies in residue classes, using Σ_{t≡j mod q} 1/t²=π²/(q² sin²(πj/q)); when either jA or jB vanishes mod q the numerator is zero. This is the exact finite DFT bridge in this convention. It is not an assertion that an unspecified weighted K6 functional must equal −12.

## Exact ray mass, all q

Put h=gcd(A+B,q), b0=min(A mod h, −A mod h), dist_s=min(A(s+1) mod h, −A(s+1) mod h), reducing to 0,...,h−1. Then on all sum rays

Σ_c D_{c,s−c} = [b0² − h (b0−dist_s)_+]/q.

Proof: for d=s−c, Bc−Ad=(A+B)c−As. B2 multiplication formula groups c into h copies of the q/h grid. It yields h²/(2q) times the centered second difference of B2 about −A(s+1)/h, with both shifts congruent ±A/h. For a=min({A/h},1−{A/h}), x=distance to nearest integer, that second difference is 2a²−2(a−x)_+ by piecewise quadratics. Substitute b0=ha. Because gcd(A,h)=1, dist_s has one zero, each positive nonterminal distance twice, and the minimum of the ray mass is attained precisely for s≡−1 mod h when h>1.

Thus on the reflection ray s=q−1 the scaled deviation is −b0(h−b0)/q, strictly negative iff h>1. All rays are neutral iff h=1. For a+b≡6 mod7, the gcd divisor cannot contain 7, and h=1; the archived neutrality is exact for all such pairs, not merely the two tested families. At the other extreme h=q, the raw deficit on that reflection ray is exact. For q composite the entire ray histogram has h bins with a triangular profile and possible constant plateau, repeated q/h times. A zero raw ray does not negate nonzero signed Fourier contrasts.

## Complete reconstruction from the *whole* pair histogram

For q fixed, two **nonuniform** histograms P,P' agree iff
(1) their reduced products AB equal A'B'; and
(2) (A,B)≡±(A',B') mod q, with one common sign.
All uniform histograms form one additional class: q|A or q|B.

Proof of necessity: Fourier transform P−1/q². Unless q|A or q|B, the j=1 mode is nonzero. On all nonzero modes divide by the known endpoint factor (1−ζ^x)(1−ζ^y). The resulting real positive weight in mode (-Bj,Aj) is 1/(4 AB q² sin²(πj/q)). It attains its unique maximum up to sign precisely at j=1,q−1. These labels recover the primitive residue pair up to simultaneous reflection and this maximum recovers AB. For q=2 the two maxima are the same mode and the statement remains valid. Conversely the explicit B2 formula depends only on these residues and is unchanged under simultaneous negation; dividing by AB gives the same histogram. If either coordinate is 0 mod q every mode vanishes. This proves both directions without requiring primitive roots or q prime. For D rather than P the decoder only returns the signed residue pair, since scaling intentionally removes AB.

An exact collision at q=7: (A,B)=(1,72) and (8,9) have identical *entire* 7×7 histogram, not just their zero rays; q=5 separates them. More generally any finite set of q's has an exact collision: let M be their lcm, take P=M+1, R=M+2 (coprime), and compare the primitive ordered speed pairs (1,PR) and (P,R). They share product and residues for every q in the bank. No fixed finite-resolution family can decode the integer relation itself. An additional modulus q>2 max(A,B,A',B') would separate any distinct positive primitive pairs. This contrasts with transfer 308's approximate recovery of statistics from a bounded relation cube: exact finite cell reads go the other direction and can still lose a long relation entirely.

## Guy's two distinct speed strata

Use the actual four factors in the polynomial crossing candidate Z(n)=Π_{i=0}^3 floor((n−i)/2)/4. At odd n=2m+1 the vector is (m,m,m−1,m−1), with two duplicated pairs. At even n=2m it is (m,m−1,m−1,m−2), with a single duplication plus AP relation. Both obey k=(1,−1,−1,1) but their limiting boxes differ by a factor of two. This is a calculation for the factor sequence, not a proof of Guy's crossing-number conjecture.

Let a=m−1≥2, and q≥3. Write Q0 for probability that all four sector labels are zero. For the odd case, duplicates reduce to the pair (a+1,a):
Q0_odd=1/q²+D_{00}(a+1,a)/(a(a+1)).
For the even case, let w=1/q, ρ={(a−1)/(2q)}, σ={(a+1)/(2q)}. Then
Q0_even=1/(2q²)+[ρ(1−ρ)+σ(1−σ)−(q−1)/q²]/(a²−1).

Proof: write x={at}, y=t, so the three distinct phases are x+y,x,x−y mod 1. Since x,x±y mod 1 must all belong to [0,w) and 2w<1, their representatives satisfy the exact sum relation. Equivalently ||t||<min(x,w−x) up to zero-measure boundaries. On t near 0, for j=floor(at), the admissible interval is [j/(a−1),(j+w)/(a+1)] for j=0,...,floor((a−1)/(2q)). On t near 1, set s=1−t and l=ceil(as); the interval for s is [(l−w)/(a−1),l/(a+1)] for l=1,...,floor((a+1)/(2q)). These ranges are disjoint except boundaries. Summing widths gives the formula via the elementary sums of 0..J and 1..L. In the Haar AP chart the x,y region is a tent of area w²/2; the rational correction prices the finite periodic wall. The odd chart instead has area w². At q=7 the limits 1/49 vs 1/98 separate the two strata, even though both are in the same named four-term relation class. The initial correction to either is O(m^−2). One must not apply the isolated rank-one four-support Bernoulli coefficient to a vector with duplicated entries.

## Exact replay

Independent event sweeps using integer grid lcm(q a,q b) returned all 6,776 pair histograms for 2≤q≤15, 1≤a,b≤22. Formula checked every cell; 57,596 antidiagonal sums checked exactly; 5,436 nonuniform DFT inversions checked numerically separately. The complete collision signature was tested in both directions on 11,700 cases q=2..14, a,b≤30 (exact Fraction histograms). 4,046 Guy even/odd box sweeps, q=3..19, a=2..120, verified the two formulas exactly. These finite checks are replay evidence; the identities above are the proofs.

```python
from fractions import Fraction as F
from math import gcd,lcm
def bern(x):
    x%=1
    return x*x-x+F(1,6)
def D(A,B,q,c,d):
    u=F(B*c-A*d,q)
    return (bern(u)-bern(u+F(B,q))-bern(u-F(A,q))+bern(u+F(B-A,q)))/2
def hist(a,b,q):
    den=lcm(q*a,q*b)
    E=sorted(set(range(0,den+1,den//(q*a)))|set(range(0,den+1,den//(q*b))))
    h=[0]*(q*q)
    for x,y in zip(E,E[1:]):
        h[(q*a*x//den%q)*q+q*b*x//den%q]+=y-x
    return tuple(F(z,den) for z in h)
for q in range(2,15):
    ds={}; sg={}
    for a in range(1,31):
      for b in range(1,31):
        g=gcd(a,b); A=a//g; B=b//g
        sig=None if not A%q or not B%q else (A*B,min((A%q,B%q),((-A)%q,(-B)%q)))
        H=hist(a,b,q)
        assert ds.setdefault(H,sig)==sig and sg.setdefault(sig,H)==H
assert hist(1,72,7)==hist(8,9,7)
assert hist(1,72,5)!=hist(8,9,5)
```

## Cross-session ideas
- [Opus S17's Heegner-7 audit](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f): E[sqrt(−7)] vs full E[7] requires distinct extension clocks 3 and 21. Here a prime-modulus ray can be exactly neutral while the full pair register is nonzero. Neither is an equivalence of elliptic curves with runner dynamics.
- [Opus S543 annular braid/vineyard](https://github.com/eliottcassidy2000/math/commit/88e27d2f81facca6132c49fdaaa8570fe7ef0340): a signed crossing on a lifted circle must retain the threshold and the return route. Our reflected tent is an exact wrapped interval calculation, not justification of the archive's speculative topological LRC argument.
- [Mac-mini S7 line-graph Ising](https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4): the archive's score energy separates local signed pair registers from closed cycle data. Here division by the marked endpoint factors exposes the primitive generator exactly; unweighted averaging discards it.
- [Abstract structures A07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) separates clock and marked return cokernel: our observer retains the product/residue coset but not the integer clock. [Numerology first 42](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) records the 7 doubling clock 3 and 21's triangular/doubling clock 6; here denominator doubling between 49 and 98 comes from tent area, not those orders. [Translations' signed triangle bank](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) preserves nonprincipal signed characters rather than unsigned totals; our finite DFT division is likewise reversible with known marks, not a proof of an analytic prime bound.
- [Peer's 15-trit guard compression](https://github.com/eliottcassidy2000/math/commit/00f328c8d8b56c9cc29975bd2094d0176f75530d) packs its winning depth and cost into one byte rather than keeping the entire table at every transition. Here the maximum normalized Fourier coordinate and its value form an exact compressed pair classifier, but no bounded bank recovers the unbounded integer clock. The distinction is the future operation being certified, not a transfer of the Collatz bound.

Next test: for three distinct speeds, can a comparable endpoint-factor-normalized Fourier maximum detect the entire rank-two lattice modulo q, or do multiple relation modes on the same residue collide? In dimension two the single primitive line is essential to the decoder.
