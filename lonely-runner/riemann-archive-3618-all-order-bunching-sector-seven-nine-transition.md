# Archive 3618 — exact all-order AP bunching maximum and the odd-sector 7→9 transition

Source [Klein S256, July 11](https://github.com/eliottcassidy2000/math/commit/31be28ae2eff96032c8193fdc5e707da25814d55), frozen index 3618. Read the actual session entry: it conjectures 18/(7k−6) for odd k, with T6≤2/(7k−6) universally. The finite verification does not establish that universal quantification. We now prove both for the entire positive AP class at **every odd size k≥5**, and determine the exact exception at k=3. Moreover we solve the analogous AP problem for every odd number of bins q≥5 and identify its change of extremizer at q=9. The result is independent of any finite velocity bound.

## 1. Main theorem

Let E={a+bj:0≤j≤d}, a,b positive integers, gcd(a,b)=1, and partition the time-phase circle into q equal sectors. At each t let O be the number of occupied sectors among these phases. Write U=P(O=1) and B=2P(O≤2)+4P(O=1) (so q=7 gives the source evaluator's BUNCH=2p5+6p6). All probabilities use actual uniform t, not independent Haar phases.

For every q≥3 and d≥2 the all-one-bin maximum over these APs is

U_max = 2/(qd+1), uniquely at (a,b)=(1,q).

For odd q≥5 and even d≥2, the exact two-tail maximum is

| order | maximum B | unique maximizer (a,b) |
|---|---|---|
| d=2 (k=3) | 20/(2q+2) | (2,q) |
| d≥4, q=5 or 7 | 18/(qd+1) | (1,q) |
| d≥4, q≥9 odd | 2[8/(qd+2)+1/(qd+2−q)] | (2,q) |

Thus S256's odd-order formula needs k≥5 even within APs: its smallest mathematical counterexample is E={2,9,16} at q=7, B=5/4 > 6/5. Larger odd sizes agree exactly in this class. At 9 sectors the 1 mod q clock loses to the 2 mod q clock at EVERY odd order, even asymptotically in order; equality is unique in all these ranges after common dilation. This is not a numerical coincidence between 7 and 9. The precise comparison of odd and even first terms below gives the threshold.

## 2. Exact physical one-bin register

Set g=gcd(q,b), M=b/g, A=qa/g, u_j=A+qMj; write R=a/(gd)=A/(qd). Put y={qat}, β={bt}. Common rotation of the bins does not change O. At fixed β, y samples a translate of an M-grid with shift qaβ/b. The one-bin event forces ||β||<1/q, by a consecutive pair. All d+1 phases then stay inside the same lifted bin because a positive successive jump <1/q cannot cross the complementary arc; reflection handles the negative sign. Consequently at β near 0, writing x=q d β, the event is y<1−x, x<1; reflection handles β near 1.

With H(z)={z}(1−{z}) and B₂(z)=1/6−H(z), the integrated marked boundary-charge calculation gives exactly

U = 1/(qd) + H(R)(1/u₀−1/u_d)/M
  = 1/(qd) + (g² d/[q a(a+db)]) H(R).

Indeed the y-jumps are +1 at owner 0 and −1 at owner d when β∈(0,1/(qd)), and opposite at β∈(1−1/(qd),1). The endpoint weights are +2 at 0 and −1 at ±1/(qd) for owner 0, negatives for owner d. The q-grid quadrature integrates B₁ to B₂ as in [3615](https://github.com/eliottcassidy2000/each-problem/commit/792307c97f55f9beb70db91dd0a8d1f4d1b85274). The two endpoints have same fractional u_j/(qd) because u_d/(qd)−u₀/(qd)=M. This proves the formula directly rather than counting resonance intervals of assumed equal length.

Since R is an integer multiple of 1/(gd), H(R)≤R(1−1/(gd)), including the zero residue. Substitution yields

U ≤ 1/(qd)+g(1−1/(gd))/(q(a+db))
  ≤ 2g/[q(1+gd)] ≤ 2/(qd+1).

The last expression increases strictly with g. Equality forces g=q and a=1,b=q, where the formula gives it.

**Beyond APs.** If S⊆[0,D] has endpoints 0,D, a consecutive retained run of length L≥2, and maximal successive gap ≤(q−1)(L−1), the one-bin function of {α+jβ:j∈S} equals the filled AP's one-bin function pointwise off boundaries. The run implies ||β||<1/[q(L−1)]; even the largest missing stretch cannot jump a complementary arc of length (q−1)/q. Thus filling every missing point preserves the bin. For positive affine speeds a+bS, the sharp bound 2/(qD+1) follows (strictly smaller than 2/(q(|S|−1)+1) for a genuinely missing site). This permits far larger gaps than the two-bin theorem 3617, and needs no parity marks. It is a structural extension, not all possible S.

## 3. Two-bin geometry: exact second pole

Assume q≥5 odd and d even. Write C=B/2. Three initial phases with at most two bins force either ||β||<1/q or ||2β||<1/q by pigeonhole. These separate into the near-zero branch and near-half-rotation branch.

Near-zero: increments are smaller than a bin, so the two occupied bins are adjacent, span ≤2/q, and no wrap across the complementary arc is possible. Conditional y-length for O≤2 is 1 when 0≤qd|β|≤1, then 2−qd|β| up to 2. For C=P(O≤2)+2P(O=1), this gives Haar mass 5/(qd); the integrated charge adds H(R)+H(2R) with the same two owners. Denote the resulting contribution Z:

Z = 5/(qd)+(H(R)+H(2R))(1/u₀−1/u_d)/M,
qd Z = 5+(H(R)+H(2R))/(R(R+M)).

Near-half: write β=1/2±ε, 0≤ε<1/(2q), v=qε. Adjacent sites have bin distance (q−1)/2 on the circle. A same-parity step 2ε<1/q cannot bridge their separating gap ≥(q−3)/(2q) (q≥5), so both parity tracks remain in their own bins. For the positive half, the even track must satisfy y<1−dv and the odd track {y+1/2+v}<1−(d−2)v. The two allowed intervals are

[0, 1/2−(d−1)v) and [1/2−v, 1−dv),

both of length 1/2−(d−1)v, valid exactly for 0≤v<1/[2(d−1)]. Negative half is reflection. This branch contributes to O≤2, never O=1. Set Δ=1/[2q(d−1)], J=(+1,+1,−1,−1) at owners 0,1,d−1,d (combine duplicated owner at d=2). The exact physical half contribution is

F = Δ + (1/M) Σ_j J_j [B₂(u_j/2)−B₂(u_j/2+u_j Δ)]/u_j,
C=Z+F.

The jumps on the positive half are the two + left endpoints and two − right endpoints. At β=1/2 the jumps reverse, generating weights 2J there and −J at symmetric extremes; B₂ is even and periodic. This proves the formula. The two-level geometric mechanism is visible in actual marked owners and not in the count of simultaneous sync centers alone.

## 4. Global optimization, all heights and orders

First dispose of M≥2. The elementary H(R)+H(2R)≤3R gives qd Z≤5+3/M. In F, at most two of the four signed B₂ differences are positive: q,g odd, u_j alternates parity if M odd; if M even all u_j odd (coprimality forces a odd). B₂ is 1-Lipschitz, so F≤Δ(1+2/M). For d≥4 this gives qd C≤5+3/2+(2/3)·2=47/6 <9qd/(qd+1). For d=2, when M even the stronger F≤Δ holds: the pairs (0,d−1),(1,d) have equal B₂ differences, both nonpositive, and the differences of inverse denominators are positive. Hence qd C≤7.5; for odd M≥3 it is ≤6+5/M≤23/3. Both are strictly below 10qd/(qd+2) for q≥5,d=2.

Now M=1 (so b=g divides q). When R≥1/2, H sum≤1/2 gives qd Z≤5+2/3. If d≥4, F≤3Δ gives qd C≤5+2/3+2=23/3, below the candidate. If d=2, the middle owner cancels and the phase displacement endpoints differ by 1 exactly, giving F=Δ+G_A(AΔ)(1/u₀−1/u_d) where G_A(z)=B₂(A/2)−B₂(A/2+z)≤1/4. Thus qd F≤1+1/[4R(R+1)]≤4/3, i.e. qd C≤7. No large R can win.

It remains M=1,R<1/2. Here H(R)+H(2R)=3R−5R², exactly, so Z=8/(qd+A). For d≥4, u₁Δ=(A+q)/(2q(d−1))<1/2 (use A<qd/2 and d≥4). For u₀,u₁ the even-parity B₂ difference is z(1−z) and odd-parity difference is −z², with z=u_jΔ. Partners u_{d−1},u_d differ from u₀,u₁ respectively by q(d−1); the B₂ endpoints at β=1/2+Δ therefore agree pairwise modulo 1, while the starting center parities flip. Adding the four terms in F gives exactly

F = 1/(qd+A), A odd;
F = 1/(qd+A−q), A even.

For example in the odd case the terms are paired as
F=Δ−u₀Δ/(2u_{d−1})+(1−u₁Δ)/(2u_d)−(1/u_{d−1}−1/u_d)/4,
which reduces to 1/u_d using u_{d−1}=u₀+1/(2Δ), u_d=u₁+1/(2Δ). The even case interchanges which near owner has the linear term and gives 1/u_{d−1}.

Both values of C strictly decrease with A on their own parity. The minimum A values 1 and 2 force b=q and respectively a=1 or 2 (q odd). With x=qd, compare odd minus even:

9/(x+1)−8/(x+2)−1/(x+2−q)
= [(9−q)x+18−10q]/[(x+1)(x+2)(x+2−q)].

For q=5,7 and d≥4 numerator positive; for odd q≥9 negative. That is the exact sector threshold.

If d=2,R<1/2, middle owner cancels; u_d Δ−u₀ Δ=1. Since u_d has same parity as u₀, F=Δ+G_A(AΔ)(1/u₀−1/u_d). Substituting yields F=1/(2q+A) for A odd or 2/(2q+A) for A even. Thus C=9/(2q+A) or 10/(2q+A) respectively. Their decreasing extrema at A=1,2 compare strictly in favor of the even one for q≥5. This completes the theorem, including uniqueness. No search or unspecified tail bound is used in the proof.

## 5. Exact checks (independent of the proof)

50,274 rational coefficient checks over q=5,7,…,21, d=2,4,…,28 and positive coprime a,b≤25. Independently 216 literal physical sweeps for d≤8, including the competing offset-2 and offset-1 poles. The tests compare exactly with the conditions above.

```python
from fractions import Fraction as F
from math import gcd,lcm
def B2(x):
    x%=1;return x*x-x+F(1,6)
def H(x):x%=1;return x*(1-x)
def row(q,d,a,b):
    g=gcd(q,b);M=b//g;u=lambda j:q//g*(a+b*j)
    r=F(a,g*d)
    t1=F(1,q*d)+H(r)*(F(1,u(0))-F(1,u(d)))/M
    zero=F(5,q*d)+(H(r)+H(2*r))*(F(1,u(0))-F(1,u(d)))/M
    half=F(1,2*q*(d-1))
    for j,J in [(0,1),(1,1),(d-1,-1),(d,-1)]:
        z=u(j);half+=J*(B2(F(z,2))-B2(F(z,2)+F(z,2*q*(d-1))))/(M*z)
    return t1,2*(zero+half),half
def literal(q,d,a,b):
    E=[a+b*j for j in range(d+1)];L=lcm(*E);D=q*L
    pts=sorted({n for e in E for n in range(0,D+1,L//e)})
    P=[0,0,0]
    for l,r in zip(pts,pts[1:]):
        h=len({(q*e*(r+l)//(2*D))%q for e in E})
        if h<=2:P[h]+=r-l
    return F(P[1],D),F(6*P[1]+2*P[2],D)
n=0;m=0
for q in range(5,22,2):
 for d in range(2,30,2):
    best=F(20,2*q+2) if d==2 else max(F(18,q*d+1),2*(F(8,q*d+2)+F(1,q*d+2-q)))
    hits=[]
    for a in range(1,26):
      for b in range(1,26):
        if gcd(a,b)>1:continue
        t,v,h=row(q,d,a,b);assert t<=F(2,q*d+1) and v<=best,(q,d,a,b,t,v,best)
        if v==best:hits.append((a,b))
        n+=1
    assert hits==([(1,q)] if d>=4 and q<=7 else [(2,q)]), (q,d,hits)
    if d<=8:
     for a,b in [(1,1),(1,q),(2,q),(3,4),(q,2),(2,3)]:
        assert row(q,d,a,b)[:2]==literal(q,d,a,b),(q,d,a,b,row(q,d,a,b),literal(q,d,a,b))
        m+=1
print(n,m)
```

## 6. Bonus: sharp POS at every one-hole shape collectively

The immediately prior [3617](https://github.com/eliottcassidy2000/each-problem/commit/5254c2955acfc3663554359986f33288167fa9c0) proves the strict all-height one-interior-hole POS bound and exact tail maximum. A second analytic-screen pass pins the exact minimum of POS over that entire family at **2699/490**, unique h=8,a=b=1 (i.e. {1,2,…,8,10}). To replay, use 3617's certify and bank with fixed target −235367204789/40507291110 (a witnessed value from h1,a13,b7). Its eight per-hole (survivor count, maximum-or-target, equality list) results in h order are:

918, target, [(13,7)]; 349, target, []; 143, target, []; 139, target, []; 127, target, []; 130, target, []; 362, −12302/2205, [(1,1)]; 983, −2699/490, [(1,1)]. The last wins. All discarded pairs are strictly below the same target, so this certificate bounds the *global* maximum of −POS, not necessarily the maximum at each of the intermediate holes. The exact separate J lower bound within the interior-hole family improves to 2699/490−51/172. This does not give an unrestricted nine-speed minimum.

## 7. Active index and peer connections

- [Gauss's cyclic mixed Smith cross-place conflict graph](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-smith-cross-place-phase-conflict-coloring.md) retains alignment congruences on a single named flag. Our M=1 cutoff has a comparable phase alignment criterion, but q/g need not be prime; the residue mark A controls which half-sector aligns. Question: could the conflict graph on multiple sector counts quantify a common physical minimizer?
- [Erdős's moment-dual to frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md) attaches signed endpoint jump owners and charges collisions with a Fourier bound. In this proof the exact signed four-owner cancellation gives a rational extremum; the energy bound would be too loose at q=7 versus 9. What wider occupancy functions have a finite owner bank small enough for the same inverse-denominator cancellation?
- [Nine distinct projective Witt lines versus eight with repetitions, and a nine-ear Collatz frieze](https://github.com/eliottcassidy2000/numerology/blob/main/9/1797323429-distinct-witt-lines-and-frieze-ear-length.md) supplies two genuinely separate occurrences of nine. The sector q=9 threshold here is caused by parity-dependent half-rail gain, not by incidence or the frieze identity. Can a geometric marked-arc model recover this change of extremizer without formula expansion?
- [Shannon S148's two-phase square-sum Bernoulli quadratic](https://github.com/eliottcassidy2000/each-problem/commit/b0c91dec6ad786a5189cf3a8e9e84379396b14ed) loses a fold side bit in scalar edge counts; [Littlewood S78](https://github.com/eliottcassidy2000/each-problem/commit/011e7225582615a646da29a6c6b667cc273cff69) likewise shows a common parity shift mixes after CRT, not independently at primes. Here the half-bank depends on whether u₀ is odd; a marginal phase average loses precisely the winner at q=9. [Cauchy S243](https://github.com/eliottcassidy2000/each-problem/commit/5426abff7bf906e20d5420aacd62073b0bf4a5e8) contrasts joint wheel uniformity with a permanently obstructed compiler. Our exact M=1 marked grid is the opposite regime: dependence is essential to sharp physical extremality.

The remaining frontier is **arbitrary non-AP cores**, especially widely separated, multi-cluster and sparse shapes that fail the run hypothesis. Neither these AP theorems nor the geometric analogy establishes universal THM-717 or LRC(14).
