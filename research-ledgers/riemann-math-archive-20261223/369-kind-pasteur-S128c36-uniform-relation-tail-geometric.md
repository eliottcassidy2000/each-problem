# Transfer 369 — S128c36: uniform relation tails and the complete rational-geometric BONF5 classification

Source: [kind-pasteur S128c36 / THM-935](https://github.com/eliottcassidy2000/math/commit/56b6416b2da1507f237ccc967597e4368baccf3c), chronological index3933, 369/5047. This proves the named missing uniform absolute tail lemma for s=3,4,5, strengthens the small-height witness floor, and solves the pure fifth-Bonferroni sign problem for thirteen-term rational-geometric packets. The original 30/8/3 horizon exhaustion for arbitrary packets remains open. Finding a relation is not automatically an LRC certificate.

## 1. Uniform absolute tail lemma, all support sizes

For nonzero positive speeds v_i and s≥2 define c(h)=sin(πh/7)/(πh) for h≠0, c(0)=1/7. Given integer k≥1, let U_s(k) bound the absolute sum of products ∏|c(h_i)| over exact-support-s integer resonances Σv_i h_i=0 with max |h_i|≥2^k. Split into dyadic shells 2^(k+j)≤max |h|<2^(k+j+1). Choose an index attaining the maximum (overcounting ties is safe); once the other s−1 nonzero coefficients are fixed the largest is uniquely determined. Its weight is at most 1/(π 2^(k+j)). Summing each remaining coefficient absolutely, with |h_i|<2^(k+j+1), gives at most 2 H_(2^(k+j+1))/π. Therefore
```
U_s(k) ≤ (s 2^(s−1))/(π^s 2^k) Σ_{j≥0} 2^(−j) [1+log(2^(k+j+1))]^(s−1)
       ≤ (s 2^(s−1))/(3^s 2^k) Σ_{r=0}^{s−1} C(s−1,r)(k+2)^(s−1−r) J_r,
J_r = Σ_{j≥0} j^r/2^j, (J_0,…,J_4)=(2,2,6,26,150).
```
The bound is uniform in all speeds, including very unbalanced ones; it does not require a covolume or reduced basis estimate. It proves absolute convergence for each exact support and an O_s(log^(s−1)H/H) tail. Fejér regularization followed by dominated convergence gives the claimed relation-mass expansion rigorously, with signs (−1)^s and archive constants E_s=(24/343,24/49,−2/7,1).

Summing weighted tails across C(13,s) subsets at k=34 gives
```
Σ C(13,s)|E_s|U_s(34) ≤ 1398932623777/14915884548096
≈ .09378811 < b=2052/16807.
```
Hence if B5≤0 some relation with support≤5 and max coefficient <2^34 must exist. This loose explicit absolute-tail cutoff closes the named existence lemma in THM-935. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/5804b4830e3516a4e4a365885e1c62b322e24611) has a stronger, smaller Fejér-based rank-three necessary condition (at 2^24); the present result specifically controls the *absolute* singular-series tails. It does not prove that the archive's particular small 30/8/3 bank exhausts failures.

The factor-of-two correction at support two: full exact support includes m and −m. For reduced positive pair (a,b),
```
Σ_{m≠0}|c(ma)c(mb)| ≤ sqrt({a/7}(1−{a/7}){b/7}(1−{b/7}))/(ab)
                         ≤12/(49ab).
```
Cauchy–Schwarz and the Fourier identity Σ_{m≥1}sin²(π m x)/m²=π²{x}(1−{x})/2 prove it. This is sharp at (3,4), since the absolute sine factors agree there, and exceeds the archive's 1/(6ab) (which used a one-sided sum). For a ratio bank with max reduced ratio >H, the corrected full pair budget is ≤(24/343)·78·12/[49(H+1)], not the half-count. Literal signed covariance may of course cancel further.

## 2. Small-height pigeonhole upgrade and full-depth counterexample

Take all nonnegative coefficient vectors on 13 slots with support≤2 and coefficients≤8. There are 1+13·8+C(13,2)·8²=5097. Their scalar sums range from 0 to 8(v_max+v_second)≤16M−8. If M≤318 a collision is forced. At M=319 the only way to fit is v_max=319, v_second=318 and all 5097 integers 0..5096 hit; but 5095 cannot occur (any lowering of either coefficient or changing one of the top two sites loses at least 8). Thus M≤319 forces a nonzero relation with support≤4 and coefficients≤8. It is a witness in the actual archive 8-box. Contrast the archive floor M<40. No need to assume a primitive tuple.

The corrected source also calls μ_13>b/792 alone sufficient to kill the certificate. In fact the comparison is against actual μ_0, not b. A literal counterexample:
```
V={511,557,586,599,631,642,659,694,759,863,870,914,922}
B5=69625290615124156961061682919121/14403665938086804432244107420801682
   ≈ .00483385902689 >0
μ_0≈ .13697818658971847
μ_13=1/6454 > b/792=57/369754 (ratio 1.0050995…).
```
Located by a seeded exact endpoint ledger on [500,925], and the winning packet independently verified by rational depth histogram. The origin alone crosses the asserted equid threshold while actual B5 is positive. This keeps the leverage criterion valid but removes its erroneous scalar substitution.

## 3. All rational geometric packets: only ratio 2 fails the fifth-order test

For coprime integers a>b≥1, take V_i=a^i b^(12−i), i=0,…,12. Common scaling is immaterial. Let Y_i be fractional parts V_i t for uniform t. Then aY_i=bY_(i+1) mod1. **The exact backward process** is: start Y_12 uniform; conditional on the entire future, the next predecessor is uniform over the a roots (bY_(i+1)+j)/a mod1, j=0,…,a−1. Indeed conditional on terminal Y_12=x, t=(x+J)/a^12 for a uniform residue J mod a^12; its base-a digits reveal successive lifts bijectively because gcd(a,b)=1. Thus the actual 13 phases have this Markov law. In reverse order the same statement holds interchanging a,b. The bad interval is a circle arc of length p=1/7.

At each step the conditional bad probability is bounded above by q_a=ceil(a/7)/a. The total bad count is stochastically dominated by Bern(p)+Bin(12,q_a) (fresh independent uniforms realize Bernoulli coupling, or use conditional monotone expectation). The pointwise Bonf5 payoff g(d)=1(d=0)−1(d≥6)C(d−1,5) is nonincreasing, so this dominating count supplies a lower bound. If a≥16 then q_a≤3/16 (check the first block 16..21 and the decreasing maxima 4/22,5/29,…), and the lower bound is already 13989/917504>0. Also a=6,7,11,12,13,14 yield positive single-step bounds, regardless of b. If a or b is divisible by 7, the corresponding conditional bad probability is identically p, so iid in that direction and B5=b exactly.

For remaining numerators a∈{2,3,4,5,8,9,10,15}, a finite refinement suffices. Given terminal phase x and ℓ backward steps, the phase of each depth r is (b^r x+J)/a^r mod1 for integer J; boundaries for any bad-read change are b^r x mod1=±a^r/14 mod1, r≤ℓ. Split [0,1] at exactly these points. For each cell enumerate a^ℓ branches, count bad depths, and take the maximum of each tail Pr(C_block≥j | x) over the cells. These decreasing maxima define a single stochastically dominating block law. Sum it independently for floor(12/ℓ) blocks plus the leftover block (envelope of that length) and terminal Bern(p). Conditional dominance at each boundary proves this global bound; independence is used *only for the dominating variables*, not for actual blocks. For integer ratio a, there is also a literal 14-cell exact transfer: uniform within a cell, multiplying by a has transition weights number of integers k∈[ai,a(i+1)−1] congruent to j mod14, divided by a. Counting bad cells 0,13 gives the complete exact law.

The remaining finite cases are as follows. All entries are positive certified lower bounds except ratio 2. Eℓ denotes ℓ-step block envelope, I exact integer 14-cell transfer, S forward single-step lower bound, R exact physical endpoint sweep.

| a | b | method | B5 lower bound (decimals only display; exact replay below) |
|--:|--|--|--:|
|2|1|I/R|−1921/7168 (exact negative)|
|3|1|I|.095089174|
|3|2|R|494340991/5079158784 = .0973273355|
|4|1|I|.117400340|
|4|3|R|1232324219815/10402117189632 = .1184685961|
|5|1|I|.120218728|
|5|2,3,4|E2|272706/9765625|
|8|1|I|.118962154|
|8|3,5|E3|491833929/15032385536|
|8|7|S|2052/16807|
|9|1|I|.115736404|
|9|2,4,5|E2|1013062/33480783|
|9|7|S|2052/16807|
|9|8|E2|129910/33480783|
|10|1|I|.117140570|
|10|3|E2|590433/11200000|
|10|7|S|2052/16807|
|10|9|E2|451953/11200000|
|15|1|I|.125437662|
|15|2,4,7,8|E2|92977412/1845703125|
|15|11,13,14|S|.030033077, .096471366, .122091985|

Thus on **all rational ratios a/b>1 except a/b=2**, B5≥129910/33480783>0; ratio 2 itself has negative B5 (this is not a failure of LRC). In particular no monotone pure-BONF5 boundary in the ratio exists: 4/3 and 3/2 certify while 2 does not. It is the coprime denominator/numerator and conditional branch partition that matter, not just real spacing. This does not extend to arbitrary non-geometric lacunary packets.

### Exact replay: tails and rational-geometric envelope

```python
from fractions import Fraction as Q
from math import comb,gcd
J=[2,2,6,26,150]
E={2:Q(24,343),3:Q(24,49),4:Q(2,7),5:Q(1)}
def U(k,s):
    return Q(s*2**(s-1),3**s*2**k)*sum(comb(s-1,r)*(k+2)**(s-1-r)*J[r] for r in range(s))
assert sum(comb(13,s)*E[s]*U(34,s) for s in range(2,6))==Q(1398932623777,14915884548096)
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
def B(h): return h[0]-sum(comb(i-1,5)*h[i] for i in range(6,len(h)))
def single(a):
    q=Q((a+6)//7,a); h=[Q(6,7),Q(1,7)]
    for _ in range(12): h=mul(h,[1-q,q])
    return B(h)
assert single(16)==Q(13989,917504)
def intgeom(a):
    dp=[[0]*14 for _ in range(14)]
    for i in range(14): dp[i][int(i in (0,13))]=1
    for k in range(12):
        g=[[0]*14 for _ in range(14)]
        for i in range(14):
            for j in range(14):
                w=sum(x%14==j for x in range(a*i,a*(i+1)))
                for d in range(k+2): g[j][d+int(j in (0,13))]+=w*dp[i][d]
        dp=g
    return B([Q(sum(dp[i][k] for i in range(14)),14*a**12) for k in range(14)])
def envelope(a,b,l):
    D=14*b**l; breaks={0,D}
    for r in range(1,l+1):
        for sign in [-1,1]:
            rem=(sign*a**r)%14
            for j in range(b**r):
                z=(14*j+rem)*b**(l-r)
                if 0<z<D: breaks.add(z)
    tails=[0]*(l+1)
    Bk=sorted(breaks)
    for lo,hi in zip(Bk,Bk[1:]):
        states=[(lo+hi,0)]; d0=2*D
        for r in range(1,l+1):
            den=d0*a**r; old=d0*a**(r-1); new=[]
            for x,d in states:
                for j in range(a):
                    y=(b*x+j*old)%den
                    new.append((y,d+(14*min(y,den-y)<den)))
            states=new
        hist=[0]*(l+1)
        for x,d in states: hist[d]+=1
        for j in range(l+1): tails[j]=max(tails[j],sum(hist[j:]))
    return [Q(tails[j]-(tails[j+1] if j<l else 0),a**l) for j in range(l+1)]
def lower(a,b,l):
    h=[Q(6,7),Q(1,7)]
    for _ in range(12//l): h=mul(h,envelope(a,b,l))
    if 12%l: h=mul(h,envelope(a,b,12%l))
    return B(h)
R={(3,2):Q(494340991,5079158784),(4,3):Q(1232324219815,10402117189632)}
for a in range(2,16):
    for b in range(1,a):
        if gcd(a,b)!=1: continue
        if (a,b)==(2,1): assert intgeom(a)==-Q(1921,7168);continue
        if single(a)>0: z=single(a)
        elif single(b)>0: z=single(b)
        elif b==1: z=intgeom(a)
        elif (a,b) in R: z=R[a,b]
        else: z=max(lower(a,b,2),lower(a,b,3))
        assert z>=Q(129910,33480783),(a,b,z)
```
The two R entries were computed by exact streaming merge of ordered bad-arc endpoints: for each speed v start with num=1, δ=−1, then alternate +12 for the next +1 endpoint and +2 for the next −1 endpoint, stop at num≥14v. Store only 13 heap entries ordered by cross-products num·v'. Initialize depth 13, integrate payoff by integer coefficient W_v += num·[g(depth)−g(depth+δ)] at each endpoint. Advance depth; final exact value g(depth)+ΣW_v/(14v). For 3/2 this merged 3,172,262 events; for 4/3 131,029,082 events, without storing a full speed-sized grid. The same replay at 2/1 agrees with the 14-cell result, and at 5/2 independently yields 125700303059/10^12. The explicit R counts and the small envelope table are independently reproducible, not symbolic assertions that arbitrary geometric ratios give identical distributions.

## Cross-archive lenses
- [Coprime-radix divider reward lattice](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/heraclitus-coprime-radix-divider-exact-reward-lattice.md): carries condition the output digits. Our actual backward branching is Markov before taking a stochastic envelope; could a similar envelope preserve named residue carries?
- [Four-probe tetrahedron radix lift](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/four_probe_tetrahedron_absorption_radix_carry_20261208.md): changing the physical carrier changes what the projection preserves. The rational ratio alone is not a continuous guide to the certificate; integer branch counts matter.
- [Rational-borderline detuned cutoff](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/riemann_dirichlet_rational_borderline_resonant_detuned_cutoff_20261211.md): both use absolute tails after a named resonance split, but the angular support optimization has different coefficients. Can the largest-coordinate shell estimate improve its uniform tail accounting?
- Peer [coprime-radix fringe law](https://github.com/eliottcassidy2000/each-problem/commit/786e9dd178328640303e2d1b511cbdd114a994d5) supplies named integer lift geometry; our coprime branch Markov law is a separate exact model with a uniform tail envelope. Oscillations in fifth-order sign are arithmetic, not a coincidence of magnitudes.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The branch-histogram→certificate transformation is one-sided stochastic dominance, not reversible. The support≤5 witness is exact and does not identify all phases.

No unrestricted LRC(14), Collatz, or 30/8/3 universal exhaustion claim.
