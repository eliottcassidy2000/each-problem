# Mac-mini S75f: finite arithmetic bulk/core separation and the exact higher-denominator witness filter

[Archived S75f](https://github.com/eliottcassidy2000/math/commit/5e0417912f708be1c3138f1c4f8beeb477f60cf0) distinguishes positive-measure safety from isolated AP maxima and suggests a topological cyclotomic core. We derive an exact finite arithmetic separation for all bounded integer tuples and a necessary denominator condition for tight covering instances. This extends the [AP marked Farey layer](https://github.com/eliottcassidy2000/each-problem/commit/69152f722999951e2d15ce38f1346f0d25693f73) beyond consecutive speeds.

Let S be any nonempty finite set of positive integer speeds, H=max S, f(t)=min_{s∈S}||st||, M=max f. Partition the circle at all zeros of the individual combs, i.e. t=k/s. In a consecutive open zero-free gap (l,r), for each s let L_s=floor(sl), R_s=ceil(sr). Then
```
f(t)=min_s {s t−L_s, R_s−s t}.
```
The minimum of all increasing lines increases strictly, that of all decreasing lines decreases strictly; their crossing is the unique local maximum. The gap is feasible at height λ≥0 exactly when max_s((L_s+λ)/s)≤min_v((R_v−λ)/v), so the exact peak and a marked binding time are
```
M_gap=min_{s,v} (s R_v−v L_s)/(s+v),
t_gap=(L_s+R_v)/(s+v) for a minimizing pair (s,v).
```
This performs a finite rational zero-gap sweep, rather than invoking Brouwer or identifying all gaps with ordinary Farey neighbors. It takes O(|S|² sum_s s) rational pair operations after sorting the zeros.

## Arithmetic separation at 1/n

Every local peak value is rational with reduced denominator ≤2H. Therefore any peak different from δ=1/n (n≥3) differs by at least 1/(2nH). This also bounds all other positive breakpoints of f: they come from intersections of two integer-intercept affine lines with slopes of magnitude ≤H (or peak of a single tent), so their values have denominator at most 2H. Set η=1/(4nH). Write A(λ)=meas{t:f(t)>λ}. Then
- if M<δ, A(δ−η)=0;
- if M=δ, A(δ)=0 but A(δ−η)>0;
- if M>δ, A(δ)≥1/(nH²).

The last inequality follows from the H-Lipschitz property and the arithmetic gap M−δ≥1/(2nH); the open safety interval around a maximizer has length at least 2(M−δ)/H. At M≥δ the η-slack safety set contains an interval of length at least 2η/H=1/(2nH²). Thus sampling the equally spaced grid of denominator 4nH²+1 at the strict relaxed threshold δ−η detects **M≥δ** exactly, even when all true witnesses have measure zero. No false positive can bridge the arithmetic gap. This is a finite certificate for any given integer tuple, not a uniform proof that the grid contains a relaxed witness for every tuple.

When M=δ, each true witness has at least one positive-slope and one negative-slope active runner, since δ<1/2 and an isolated global maximum cannot have only one sign. Let left and right maximal binding speeds at each witness t be L(t),R(t). There are no other breakpoint heights in (δ−η,δ), so
```
A(δ−epsilon) = epsilon * sum_{t:f(t)=δ} (1/L(t)+1/R(t)),   0<epsilon≤eta.
```
The two-sided near-top mass is therefore an exact finite weighted count of the isolated core. This generalizes the AP harmonic law, but the slopes depend on the actual tuple; no universal count from a field degree follows.

## Exact denominator and covering obstruction

If t=a/q (lowest terms) is a tight witness at height 1/n, let s,v be opposing binding speeds. Their congruences are
```
s a ≡ +q/n (mod q),    v a ≡ −q/n (mod q).
```
In particular q=n d for a positive integer d, and d divides both s and v (because gcd(a,q)=1). Therefore every tight witness has a denominator in the finite bank
```
q=n d,  d|gcd(s,v),  s≠v in S.
```
The opposing slopes are distinct speeds because a single speed's two slope signs can coincide only at height1/2, not 1/n. In particular if the speeds are pairwise coprime, all tight witnesses must occur at primitive n-grid times. If S has an n-divisible speed, that entire grid is blocked, so a pairwise-coprime covering tuple **cannot be tight**: M≠1/n. More generally if for each pair s,v an n-divisible member nk of S has gcd(s,v)|k, every candidate q=nd from that pair is blocked by nk, hence tightness is impossible. These conclusions exclude equality, not M<δ in a general unproved case. For a noncovering tuple of n−1 speeds, all primitive n-grid times already yield f≥δ; if this tuple is tight, every one is a maximum with both residue signs present. This forces every unit residue mod n to occur among the speeds, as in the earlier [S255 sign-pair test](https://github.com/eliottcassidy2000/each-problem/commit/4a7b54a70b9c01e09b9235bf725f1da07a65b695). Scaled AP examples show why one cannot discard higher q without hypothesis: d{1,...,n−1} has the same M yet many witnesses of denominator >n.

## Exact controls

An independent sweep checked 206,425 actual zero gaps in 3,003 speed tuples: 500 deterministic tuples per n=3,...,8 with max speed35, and three dilated 13-speed APs. Evaluating f at the predicted crossing agrees with every rational minimum formula; all tight witnesses satisfy the opposing-sign denominator filter. Among these were 135 pairwise-coprime covering tuples, none tight. A separate bounded exact closed-interval census through speed14 on 9,761 primitive tuples with 2–7 speeds found tight counts 1,1,2,2,1,3 respectively and no higher-denominator tight witness; this is a finite census, not a general assertion.

Replay for the zero-gap formula (exact Python arithmetic):
```python
from fractions import Fraction as F
from math import floor,ceil,gcd
def peaks(S):
    Z=sorted({F(j,s) for s in S for j in range(s+1)})
    for l,r in zip(Z,Z[1:]):
        L={s:floor(s*l) for s in S};R={s:ceil(s*r) for s in S}
        h,s,v=min((F(s*R[v]-v*L[s],s+v),s,v) for s in S for v in S)
        t=F(L[s]+R[v],s+v)
        vals=[min((u*t)%1,(-u*t)%1) for u in S]
        assert min(vals)==h
        yield h,t
```

The measure-zero wall is finite and quantitatively separated once H is fixed. The unresolved analytic task is to certify at least one relaxed witness independently of the magnitude of the speeds, not to infer existence merely by counting a topological degree or cyclotomic factors. No unrestricted LRC proof.