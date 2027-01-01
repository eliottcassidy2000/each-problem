# Transfer 2299 — exact continuous phase-shift maximization of the apex packet

## Source and new question
[S41 / HYP-2667](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53928) exposes medium-size endpoint packet stacks in the two largest B13 taxes, and identifies exactly 17 physical rows above 1/3 in the near-apex bank. [Transfer 2298](https://github.com/eliottcassidy2000/each-problem/commit/afd8fec8a67c7ef7b65ae4d66131fd6551068fa0) proves these same physical threshold counts for arbitrary apex height with bounded core. Here we let the apex have a freely chosen common additive phase and solve that continuous optimization exactly. This is a deliberate relaxation of the physical problem: phase zero is the actual integer-speed apex, and arbitrary phase is not an allowed move in the original Lonely Runner setup.

## Exact shifted profile
For primitive core E'={0} union S, |S|=7, let A_s be the union of all cells in [0,1] whose unique missed inner sector is s=1,...,6. Let p1=sum_s meas(A_s) and D=7*lcm(S). On each A_s interval [a,b]/D, the shifted apex w hits s when frac(wx+theta) lies in [s/7,(s+1)/7). Define M_theta as the total hit mass across all the mutually disjoint A_s. Then the shifted tax is Delta_theta=M_theta-p1/7. The actual physical tax is theta=0.

Write t=D*theta, h=D/7; for any real z define an integer-grid primitive

    P_s(z) = floor(z/D)*h + clamp((z mod D)-s*h,0,h).

Then U(t)=sum_{cells}(P_s(w*b+t)-P_s(w*a+t)) is continuous, piecewise affine, D-periodic, and M_theta=U(t)/(wD). Even though P_s itself is not periodic, P_s(z+D)=P_s(z)+h and the interval difference is periodic. If M_1=Dp1, the signed normalized tax is (7U(t)-w*M_1)/(7w*M_1).

Every signed endpoint x with coefficient epsilon=+1 for b or -1 for a produces two slope jumps: +epsilon at t=(s*h-w*x) mod D, -epsilon at t=((s+1)*h-w*x) mod D. Thus the entire profile is recovered by sorting at most four events per merged A_s interval, starting at U(0) and the right derivative there, accumulating slope times interval length, and updating slope by the summed jumps. This retains coincident signed events, rather than separately pricing each interval. At the last event the return U(D)=U(0) is an exact checksum. The maximum and minimum are attained at knots (flat segments interpolate equal values). All knots are integer ticks, yielding a finite exact optimizer over *every real theta*. In particular right derivative at zero is obtained from the right-continuous indicator of sector membership at the endpoint w*x modD; do not reapply jumps at t=0.

The shifted all-height cutoff is unchanged: each interval integral of the centered shifted sector indicator has absolute value <=6/(49w), independent of theta, from the primitive oscillation. Hence if the optimized tax is >p1/3 we must have w<=floor(18cD/(49M_1)), c the number of merged cells. The phase search therefore certifies maxima over all integer w>max S and all real theta for the specified bounded cores.

## Complete B13 result
Over all 1,716 distinct seven-subsets of [1,13], no additional gcd exclusions are needed. The compiler tests 73,685 unbounded-apex candidate rows. The number of rows whose normalized tax exceeds a threshold:
| threshold | actual phase zero | optimized common phase |
|---|---:|---:|
|1/3|17|18|
|3/8|2|2|
|2/5|0|0|

All 18 optimized exceptions to 1/3 are already in the source's eight-apex window w<=max S+8. The unique maximizing row remains S={1,2,4,6,7,8,10}, w=12 with ratio 997/2562, and its unique optimal phase modulo one is theta=0 (left/right derivatives of U in grid tick coordinates are 7,-16). Second is S={2,4,6,7,8,9,10}, w=12, ratio 5347/14070, again uniquely phase 0 (slopes 6,-15). Thus the two strong source resonances are already the continuous phase optima, not lucky choices within a more dangerous shifted profile. Third shifted row is S={2,4,6,7,8,10,12}, w=14, max 165/448 at theta=34/35, versus physical ratio 11/32.

There is exactly one newly qualifying row above 1/3 under common phase shifting:
S={4,5,6,8,10,11,12}, w=16. Physical ratio 6941/22316<1/3, optimized ratio 15751/44632>1/3. Its full maximizing phase set is [20/21,74/77] (unique plateau; left/inside/right U slopes 7,0,-2). The original physical tax is not a phase envelope. This is a counterexample to treating the two tests as equivalent, not a counterexample to the original physical conjecture. Restricting to shell-full S containing {1,2,4,8} gives 84 cores and 2,505 candidate rows; only the common leader exceeds 1/3 or 3/8, and all remain below 2/5 even with the phase shift.

## Exact phase sweep pseudocode
```python
def optimize(D, intervals, w):
    h=D//7
    P=lambda z,s: z//D*h+max(0,min(h,z%D-s*h))
    U=0; slope=0; events={}
    for a,b,s in intervals:
        for x,e in [(a,-1),(b,1)]:
            z=w*x; r=z%D
            U+=e*P(z,s)
            slope+=e*int(s*h<=r<(s+1)*h)
            for t,jump in [((s*h-r)%D,e),(((s+1)*h-r)%D,-e)]:
                if t: events[t]=events.get(t,0)+jump
    initial=U; best=U; where=[0]; prev=0
    for t,jump in sorted(events.items()):
        U+=slope*(t-prev)
        if U>best: best=U; where=[t]
        elif U==best: where.append(t)
        slope+=jump; prev=t
    assert U+slope*(D-prev)==initial
    return initial,best,where
```
Build labelled intervals and exact core p1 using the integer wall grid of Transfer 2298. Iterate the uniform apex cutoff and compare integers; for the maximizing set, join any two consecutive optimal knots with a flat segment. The exact sweep in all 73,685 rows was checked independently with matching thresholds, ranking and phases. This is a precise alternative to the interval-specific envelope of S40: it optimizes one common phase on the complete signed packet, not separate phases per cell.

## Stronger bounded-core stress test with the freely shifted apex
The same reasoning with threshold 3/8 reduces the candidate height to floor(16cD/(49M_1)). For the other nested banks in Transfer 2298, the entire continuous shift optimization gives:

| core bank | cores | scanned apex rows | shifted >3/8 | shifted >2/5 |
|---|---:|---:|---:|---:|
| all primitive B14 |3431|137572|5|1|
| all primitive B16 |11432|520417|7|1|
| shell-full B24 |1140|43359|1|0|
| shell-full B40 |7140|399759|1|0|

In both all B14 and B16 the unique maximizing row remains the physical shell-damaged leader S={1,4,6,8,10,12,14}, w=16, ratio 7071/17584, with unique optimizing phase theta=0. In both shell-full banks the unique maximizing row remains S={1,2,4,6,7,8,10}, w=12, ratio 997/2562, also uniquely phase zero. Since each of these extrema exceeds 3/8, the scan proves the exact maximum without an apex or shift restriction. Even the continuous shift relaxation does not add any new counterexamples to 3/8 or 2/5 in these bounded-core banks (compare the physical counts). This gives a stronger scoped shell-full inequality through B40, but it still does not settle arbitrary unbounded core height.

Independent exact sweep replay also confirms the four supplementary banks' candidate totals, exception counts, and unique maximizing rows. Every claim uses the freely shifted common apex only as a relaxation, not a modification of the original problem.
