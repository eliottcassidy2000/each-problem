# Two return clocks: rational phase grids, an eight-integer separation, and an ordinary divergent-roof constraint

2026-12-26. Independent extension of Plasma [L232 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g0_cycles/L232_corner_harmonic_mean_pin/_proof.md), [L236–239 catalogue](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/lemmas.md#L241-L244), and the team's [convergent-mantissa argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798301214915569) and [base-3 phase law](https://app.slack.com/archives/C0CR5PHT4LR/p1798301236967879). Scope: necessary conditions, not a proof of ordinary Collatz.

## 1. Exact rank grid on any hypothetical positive shortcut cycle

Let A count all shortcut steps, K odd steps, g=gcd(A,K), Lambda=A ln 2-K ln 3. Multiplying step ratios gives Lambda=sum over odd sites of ln(1+1/(3n))>0 (L232). Let S_t be that positive correction up to time t, with S_0=0 and S_A=Lambda. Thus
ln n_t=ln n_0+a_t ln 3-t ln 2+S_t.
Modulo 1, log_3 n_t is the ideal rational phase log_3 n_0-t K/A plus error (S_t-t Lambda/A)/ln 3. For any s<t, S_t-S_s and (t-s)Lambda/A lie in [0,Lambda]. Hence the entire error register has range width at most Lambda/ln 3, not twice that. The ideal phases are a grid of A/g equally spaced points each repeated g times. Centering the error range gives a uniformly shifted ideal grid with displacement <=Lambda/(2 ln 3). Any circular interval I therefore has its native visit count within g+A Lambda/ln 3 of A|I| (enlarge/shrink its endpoints, use the exact uniform-grid discrepancy <=g; if the enlargement covers the circle or shrinkage empty the same inequality holds). 

On the successive odd visits x_j, starting at an odd site, the same argument modulo ln 2 gives ideal log_2 x_0+j A/K and error (S_{t_j}-j Lambda/K)/ln 2. Their error width is <=Lambda/ln 2, and the odd-phase count discrepancy is <=g+K Lambda/ln 2. These are simultaneous constraints, not independence. If g=1 and A Lambda<ln 3 and K Lambda<ln 2, both cyclic phase orders are exactly their rational-grid orders: along every neighboring ideal grid gap the error difference has magnitude less than the ideal gap. For any two distinct native sites, their log ratio modulo ln 3 has circular distance >=ln 3/A-Lambda; for distinct odd sites, the analogous base-2 distance is >=ln 2/K-Lambda. More generally the statement holds between distinct ideal grid sites with g in the two numerators. Same ideal-grid fibers are not separated by this argument.

## 2. The L238 seven candidate cells and a physical integer gap

L238 lists seven conditional exponent cells at m=92. Exact rational log bounds by the code below give the following data (decimals are displays; only rational bounds certify the inequalities).
|K|A|g|A Lambda/ln3 (approx)| (ln3*g/A-Lambda)*2^71 (approx)|
|---:|---:|---:|---:|---:|
|205632218873398596256|325919355854421968365|1|0.0264053883|7.74893741|
|210272501132695522712|333274029228169241398|2|8.2081379989|-48.32079098|
|233076352079809768209|369417277851379941798|3|3.4343106404|-3.04970204|
|237716634339106694665|376771951225127214831|1|12.7515978812|-80.90819317|
|260520485286220940162|412915199848337915231|1|7.6439299093|-41.73864220|
|283324336233335185659|449058448471548615631|1|1.4279484663|-2.47208129|
|287964618492632112115|456413121845295888664|1|12.6552631950|-66.24271255|

The corner alone passes the strict rank-order criterion among these seven. At K=205632218873398596256, A=325919355854421968365, g=1, the certified floor assumption n>=2^71 gives both scaled gaps >7.74. Thus **there cannot be distinct native sites n_i,n_j whose values after multiplication of either by a nonnegative power of 3 differ by at most 7**. Indeed their log ratio differs from every integer multiple of ln3 by >=ln3/A-Lambda; the log distance of the two compared integers is at least that, and their minimum is >=2^71, so absolute difference >7.74. Similarly no two distinct odd sites have values within 7 after multiplying either by a power of 2. In particular ordinary distinct cycle vertices cannot differ by 1,...,7; two odd vertices compared with a strictly positive dyadic scaling differ by an odd integer and hence at least 9. Exact equal ratios are impossible as well. This is a physical restriction on integer cycle candidates; no wedge cell has been excluded. All comparisons with g>1 refer to distinct ideal-grid fibers only.

Reproducible exact log enclosures, no external numerical library:
```python
from math import gcd
S=10**75
N=150
def log_scaled(b):
    x,y=b-1,b+1
    lo=sum(2*S*x**(2*j+1)//((2*j+1)*y**(2*j+1)) for j in range(N))
    k=2*N+1
    a=2*S*x**k*y*y
    d=k*y**k*(y*y-x*x)
    return lo, lo+N+(a+d-1)//d
l2,u2=log_scaled(2); l3,u3=log_scaled(3)
pairs=[
 (205632218873398596256,325919355854421968365),
 (210272501132695522712,333274029228169241398),
 (233076352079809768209,369417277851379941798),
 (237716634339106694665,376771951225127214831),
 (260520485286220940162,412915199848337915231),
 (283324336233335185659,449058448471548615631),
 (287964618492632112115,456413121845295888664),
]
for i,(K,A) in enumerate(pairs):
    g=gcd(K,A)
    lo=A*l2-K*u3
    hi=A*u2-K*l3
    assert lo>0
    b3=g*l3//A-hi
    b2=g*l2//K-hi
    if i==0:
        assert g==1 and A*hi<l3 and K*hi<l2
        assert 100*(2**71)*min(b3,b2)>774*S
    else:
        assert A*lo>g*u3
```
The tail bound is the first omitted term in the positive atanh series times 1/(1-(x/y)^2). Floor error is at most N at scale S. The floor assumption and seven candidate cells are Plasma's scoped premises, not independently certified global restrictions.

## 3. A different clock for a hypothetical divergent integer trajectory

Let alpha=log_3 2. Use the independently proved forward-union occupancy bound B(X)=O_a(X^a log^C X), h<a<1, for one orbit ([union and least-source work](https://github.com/eliottcassidy2000/each-problem/commit/a4d91f8a4384e22885a8966809b967aba4b48135)). Distinct integer sites yield sum reciprocal finite by dyadic summation. Thus S_t converges; the native base-3 phase is an irrational rotation with o(1) error. **Native base-2 phase need not be uniform merely from that argument.** Let a_T count odd states in the first T steps. The log identity and n_T>=1 give liminf a_T/T>=alpha. Along the successive odd visits the base-2 phase is log_2 n_0+j log_2 3+S_{t_j}/ln2 modulo1, uniformly distributed by the irrational rotation and convergent correction. Every subsequential weak limit nu of the full native base-2 phase empirical measure consequently dominates alpha times normalized Lebesgue measure: for every nonnegative continuous f the native sum dominates its odd-site subsum, whose normalized limit along a subsubsequence with a_T/T->q is q integral f, q>=alpha. In fact the joint phase/parity limit has odd component exactly q Haar, and even component a nonnegative measure of mass 1-q. Equivalently the return roof e_j=v_2(3x_j+1) repeats the *next* odd phase e_j times across the intermediate even sites and its arrival; the phase changes at the odd event, not at a halving. For equal q_0-bin phase partitions limiting bin weights satisfy p_i>=alpha/q_0; their Shannon entropy is at least
- (1-alpha+alpha/q_0) log_2(1-alpha+alpha/q_0) -(q_0-1)(alpha/q_0) log_2(alpha/q_0).
This is minimized at the indicated one-heavy-bin corner of the constrained simplex, because entropy is concave. In particular phase entropy grows at least alpha log_2 q_0+O(1) across fine equal partitions of any weak limit. This is a separate native-time constraint from the base-3 Benford theorem and bounds all possible concentration of the hidden valuation roof. It neither proves divergence nor proves the reverse direction (arbitrary roof weights need not be realized by positive integers).

## 4. Archive bridges

- [Mersenne padding's Benford precision](https://github.com/eliottcassidy2000/math/commit/76d8dadd3d108f644a3b290bc2edb1de66f42e0a): preserve a literal phase-width error rather than a qualitative density statement.
- [Named rotation-run strip entropy](https://github.com/eliottcassidy2000/math/commit/879180792ab66870f141cb40ff537ea045121731): separate the count of clock events from the duration of a run; the latter is the roof weight.
- [Marked logarithmic energy circle](https://github.com/eliottcassidy2000/math/commit/5368dca2a249a9646e91e98dad417a809db550a4): retain the named circular coordinate rather than the scalar energy or total multiplier alone. These are method connections, not proofs of those older conjectures.

Next: the corner's grid orders are a pair of near-perfect rational rank charts; seek a contradiction using the exact integer lift/valuation and the named phase separation, not a generic ensemble of marginally uniform samples.
