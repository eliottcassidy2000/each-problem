# Transfer 1778 — PROOF of the sharp n=4 safe-measure gap, with a small exact finite certificate

Source: https://github.com/eliottcassidy2000/math/commit/1d0aa9cc319043377013ea2536896c34c9d3e234 (S520 creative spectral reframe). This closes the precise archive HYP-2040 measure problem started in Monad S1. It is not a claim to solve a previously open general Lonely Runner conjecture.

**Theorem.** For every distinct positive integer triple V with primitive representative (gcd divided out), at threshold 1/4 the safe measure is zero exactly for {1,2,3}; otherwise it is >=1/28, with equality exactly for {1,6,7}. The zero triple has compact witnesses at t=1/4 and 3/4. Thus this also gives an independent proof of the already-known four-total-runner case.

The reductions below use our previous proved transfers 1772–1774 (https://github.com/eliottcassidy2000/each-problem/commit/49a07d65001feaf1a65df6f25a78ad1aa76595c2, https://github.com/eliottcassidy2000/each-problem/commit/18f9e9d1fe7588a640888356fed6f3e0ac767e25, https://github.com/eliottcassidy2000/each-problem/commit/1ab8d3c3baa7878382e1fcc382d1ab569998aec5) and sharpen 1776's 70,688 cutoff.

1. Divide by common gcd, which preserves measure by the integer circle map. If all three speeds are odd, X Fourier/Walsh parity kills the third moment; at most two pair corrections are negative, each >=-1/3, so safe mass >=1/24. With exactly one odd speed, its sign is independent of the other two by half-turn, giving >=1/12. If a pair has gcd d>1, condition on x=dt mod1. The third speed is coprime to d. The conditional safe fraction is 1/2 for even d, at least (d-1)/(2d) for odd d; the pair safe mass >=1/6. Thus >=1/18 whenever a pair gcd>1. These bounds are all strictly larger than 1/28.
2. Remain with pairwise coprime two odds a<b and one even e. The additive cases e=a+b or e=b-a are fully classified in 1773. The odd pair ratio3 is fully covered in 1774 (at least1/24 except AP). For all remaining pairs, the sole nonzero pair correction C=chi4(a)chi4(b)/(ab) is >=-1/7: only odd product 3 can give a larger negative value, while product5 gives positive sign. Let T=E[X_a X_b X_e]. Safe mass=(1+C+T)/8. It suffices that T>-4/7.
3. Smooth X=2g-1 with K=F_7²/integral F_7². Its convolution P has |P|<=1, only odd Fourier frequencies |k|<=11, and ||X-P||_1<=4 E_K||x|| (half-circle difference length 2||x||, sign jump 2). The error on the triple moment is at most 12 E_K||x||, using uniform marginals and telescoping. Unlike 1776, here the pair terms are exact and we need control only the full-support moment.
4. If the short *all-odd* integer relations ax+by+ez=0 with max(|x|,|y|,|z|)<=11 span rank zero, the smoothed triple moment is zero. If rank one, choose its primitive generator; all three coefficients are odd and nonzero. Since no additive relation remains, their absolute product is >=3. K's Fourier coefficients have absolute value <=1. X's kth complex coefficient for odd k is -2 chi4(k)/(pi k), so the *absolute sum* along this line is at most (16/(3 pi³)) sum_{j>=1 odd} j^-3. The decreasing-function integral gives sum <=1+1/27+1/36. (Write odd j=2i+1, bound i>=1 by first term plus integral from1.) This bound applies to the finite smoothed sum without comparing any second approximation.
5. Exact rational estimate: as in 1776, let a_i=7-|i-6|, C0=sum a_i², Ck=sum a_i a_(i+k). Set S=sum_{k odd<=12} floor(10^12 Ck/(C0 k²))=1082523067418. Then E_K||x||<= (10^12*355²-8*S*113²)/(4*10^12*355²)=15443103617116464/504100000000000000. Use pi>157/50 (Machin: 16(1/5-1/(3*5³))-4/239>157/50) and pi<355/113 as in 1776. The bound 12E+16*(1+1/27+1/36)/(3*(157/50)^3) is strictly below 4/7, by exact rational comparison (about 0.551056, decimal only illustration). Hence rank<=1 is strictly above 1/28.
6. If two short all-odd relations are independent, their nonzero cross product has every coordinate even and absolute value <=2*11². The primitive speed vector is the primitive integer vector parallel to it, so max(V)<=121. This is the decisive finite cutoff, almost six hundred times smaller than 1776. No Fourier or integer-rounding heuristic is used.
7. Exact exhaustive finite certificate: every two-odd/one-even pairwise coprime triple with max<=121 was independently checked, including the previously analytic cases. Enumerate each safe interval endpoint and use exact integer midpoint membership. There are 64,354 triples; only {1,2,3} has zero measure, only {1,6,7} has 1/28, no positive value below 1/28. A second independently filtered version checked the rank-2 subset after excluding the additive and ratio3 cases: 3,916 cards, no equality or smaller; all others in rank0 or rank1 analytically. Exact output:
{"count":64354,"bad":[],"eq":[[1,7,6]],"zero":[[1,3,2]]}
{"total":64354,"rank0":23297,"rank1":34856,"rank2":3916,"other":2285,"checks":3916,"bad":[],"equal":[],"min":[1,11,2,8,88]}

Self-contained executable finite arithmetic verification (Python standard library; no floating point):
```python
from fractions import Fraction as F
from math import gcd,lcm
m=7
A=[m-abs(i-m+1) for i in range(2*m-1)]
C0=sum(x*x for x in A)
S=sum(10**12*sum(A[i]*A[i+k] for i in range(len(A)-k))//(C0*k*k)
      for k in range(1,2*m-1,2))
assert S==1082523067418
T=10**12
E=F(T*355**2-8*S*113**2,4*T*355**2)
assert 16*(F(1,5)-F(1,3*5**3))-F(4,239)>F(157,50)
upper=16*sum((F((-1)**i,(2*i+1)*5**(2*i+1)) for i in range(7)), F(0))-4*(F(1,239)-F(1,3*239**3))
assert upper<F(355,113)
assert 12*E+F(16,3)*(1+F(1,27)+F(1,36))/F(157,50)**3<F(4,7)
def measure(V):
    D=4*lcm(*V)
    events={0,D}
    for v in V:
        u=D//(4*v)
        for j in range(v):
            events.add((4*j+1)*u); events.add((4*j+3)*u)
    E=sorted(events); S=0
    for l,r in zip(E,E[1:]):
        t=l+r # denominator 2D
        if all(2*min((v*t)%(2*D),2*D-(v*t)%(2*D))>=D for v in V):
            S+=r-l
    return S,D
count=0; zero=[]; equal=[]
for a in range(1,122,2):
    for b in range(a+2,122,2):
        if gcd(a,b)!=1: continue
        for e in range(2,122,2):
            if gcd(a,e)!=1 or gcd(b,e)!=1: continue
            S,D=measure((a,b,e)); count+=1
            if S==0: zero.append((a,b,e))
            else:
                assert 28*S>=D
                if 28*S==D: equal.append((a,b,e))
assert count==64354 and zero==[(1,3,2)] and equal==[(1,7,6)]
```
It is ranked a theorem with a finite computer certificate (64,354 exact cards). The JS integer replay used identical midpoint membership with maximum denominators <=4*121^3, and products far inside exact 53-bit integer range. The Python listing is provided for independent replay, not claimed separately executed here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9 — kind-pasteur-2026-03-16-S116n8: simplex-in-cube = the geometry of H(T), corners = cycles, OCF = activation
- https://github.com/eliottcassidy2000/math/commit/c435063c4a02e644b6e8894a3ff0bab6685cd4eb — klein-2026-07-01-S67: HYP-3789 -- multi-far correction is SELF-SIMILAR over the 13-lattice (13=n-1=dropped speed=1/first-CF-convergent of t*). RESONANCE=>REDUNDANCY (13-spaced dangers LOCK, cover same part of L_C; spreading correlations weak) => no multi-far beater (recursive extension of S66). 13-resonance PERSISTS to all scales (corr2(W,W+13)~0.1, OPEN-Q-108 residual pinned). Prime lens (2 first): 2=sign/antipode, 7=n/2 gating (8x supp at k=14), 3*61*13=resonance denoms; primes=GRADINGS (L=singular integral not Euler product, THM-503). Refuted (-1)^r survival parity. Converges mac-mini-S75 + kind-pasteur-S5. Resolved HYP-3787 collision: klein-S66 -> HYP-3790 (mac-mini committed 3787 6min earlier). +reflection +script
- https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077 — opus-2026-03-05-S12: Knuth connections research — 7 channels to OCF
Riemann's bounded-degree function-field reduction https://github.com/eliottcassidy2000/each-problem/commit/d00d89d78ab011b029889fe7905e6b6b24f10e69 uses full relations; our actual all-odd support plus a certified kernel error compresses the real search. This closes the repo's precise n=4 sharp measure-gap conjecture. The n>=5 analog and general LRC are not implied.
