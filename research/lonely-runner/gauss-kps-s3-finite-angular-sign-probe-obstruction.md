# Finite angular-tournament probes cannot identify the tight LRC double

Archive transfer kps:2026-07-04:S3, pinned e9c4fbf8b242f97c19373a8f0c14d81b983710c7. The [archived reflection](https://github.com/eliottcassidy2000/math/blob/e9c4fbf8b242f97c19373a8f0c14d81b983710c7/07-reflections/two-exceptional-pairs-12-24-and-7-21-forcing-proved-vs-open.md) compares the exceptional pairs {12,24} in a single-replacement runner family and the missing Hamilton counts {7,21}. It found the angular tournament at 1/14 ambiguous when phases collide. Here we resolve the collision with both actual one-sided germs, and prove a stronger observer obstruction even for arbitrary finite real probe times.

## Exact germ observer

Use distinctly labeled speeds V(k)=(1,...,11,13,12k), k>=1. At any t, orient i->j iff 0 < frac((v_j-v_i)t) < 1/2. At boundary (equal or antipodal positions) keep the zero sign at t and BOTH actual one-sided orientations t- and t+. These are determined by the sign of sin(2π(v_j-v_i)t) and, at zero, its derivative 2π(v_j-v_i)cos(2π(v_j-v_i)t). Do not choose arbitrary ties. In particular the direction at a rational boundary depends on the difference residue and the sign of the speed difference, but not its magnitude.

At t=1/14, the difference residues repeat under k->k+7. For k>=2 the exceptional speed is larger than every core speed, so all derivative signs repeat too. At k=1 the sole comparison with changed speed order is with speed 13; its phase difference at t=1/14 is not on a zero or an antipodal boundary. Thus **both labeled germs** are period seven for all k>=1. The zero masks and circular-order germs also repeat (with zero/one boundary for circular order). We obtain the following exact subset-DP census:
```
 k    H(left)    H(right)
 1    2641713    3711175
 2    1780425    3351471
 3    1236275    2941087
 4    1293831    2772327
 5    1545521    2641713
 6    2325573    2941087
 7    2941087    3351471
 8    2641713    3711175
 9    1780425    3351471
```
Both complete labeled matrices, not just their H, match at (1,8) and (2,9). We use exact t=(100000±1)/1400000; all nine probes lie sufficiently close to the center for the true germ, because the greatest speed difference <=107 and a nonboundary distance from an orientation threshold is at least 1/14. At a boundary the perturbation is nonzero and much less than 1/2. The first H(left) reproduces the archive tie convention at k=1; the other side is different.

## All finite probes, even irrational and adaptive

Fix any finite list t_1,...,t_s of real times. Look at all three discrete signs (center and both one-sided germs) of every labeled arc and, if desired, the order and equalities of the labeled phases together with the fixed origin. There are arbitrarily large k>2 having exactly the same observations as k=2. Proof:

1. For the rational times, take L a common multiple of their denominators. Replace k=2 by 2+Lj. All residues of all speeds remain equal at those times; the derivatives at boundary arcs have the same sign since the distinguished speed remains largest. Point-order germs at coincident phases are also determined by the relative speeds and unchanged.
2. Irrational times have no arc degeneracy or phase equality between distinct integer speeds (or the origin), so each original sign and ordering holds on an open neighborhood of the phase of the distinguished speed. By simultaneous torus recurrence there are arbitrarily large j with all ||12Lj t_i|| as small as desired. Elementary proof: partition the unit cube into Q^s equal boxes and pigeonhole the first Q^s+1 multiples of the vector; take the positive difference. If these differences stay bounded as Q grows, a positive difference occurs infinitely often and is an exact period, whose multiples suffice. Otherwise the differences are unbounded. Choose one common tolerance inside all the open neighborhoods.

This preserves every requested *discrete* probe, including all centered coincidences and their two germs at rational times. It preserves every derived labeled tournament invariant, even if the entire tournament is read instead of one H value. A deterministic adaptive procedure that selects its next t using only the previous discrete responses and terminates after finitely many probes on k=2 also cannot distinguish these alternatives: fix the finite transcript of its execution on k=2, find a common recurrence shift for that list, and induct on the transcript. This does not prohibit a probe returning exact real distances, local derivatives' magnitudes, or the endpoint measure.

By the [all-height family maximum](https://github.com/eliottcassidy2000/each-problem/commit/d0d736c9317f65d762538d1132570b0d4e61bea4), M(V(2))=1/14, while M(V(k))=max(1/14,k/(12k+5))>1/14 for k>=3 (indeed the term 1/14 is also the first term 1/(q+2)). Therefore no finite angular sign/tournament probe bank recognizes tightness in this family, even with arbitrary real query points and resolving both infinitesimal sides. The first genuine scale mark is numerical, not merely orientation. At 1/14 the two tight words are aliased by infinitely many loose words on classes 1,2 mod7. In particular the old 84 resonance is an exact period of the distinguished *speed* (not a Hamilton exclusion). This is an obstruction to a proposed representation of the rigidity problem, not a counterexample to LRC or Chan–Pak.

The same argument holds for any fixed distinct integral core E and a distinguished W in an unbounded arithmetic progression with initial W>max E. It also holds for the all-q residue family at t=1/(q+2) with k-period (q+2)/gcd(q,2); exceptional k=1 has no changed-order tie with q+1 at that probe.

## Exact replay

```python
def h(v, direction):
    D=1400000
    P=100000+direction
    n=len(v)
    a=[[0 < ((y-x)*P)%D < D//2 for y in v] for x in v]
    assert all(a[i][j]!=a[j][i] for i in range(n) for j in range(i+1,n))
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for m in range(1,1<<n):
        for i in range(n):
            if dp[m][i]:
                for j in range(n):
                    if not (m>>j&1) and a[i][j]: dp[m|1<<j][j]+=dp[m][i]
    return a,sum(dp[-1])
E=list(range(1,12))+[13]
out=[(h(E+[12*k],-1),h(E+[12*k],1)) for k in range(1,10)]
assert out[0]==out[7] and out[1]==out[8]
print([(a[1],b[1]) for a,b in out])
```

## Sources and structural connections

[THM-4057 rational-edge tournament gauge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4057-stern-brocot-depth-pullback-and-rational-edge-tournament-gauge.md) retains a scale-decorated reciprocal selector and prevents mistaking a reduced ratio for an edge. [Mixed-phase dark-pole compression](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament-clock-mixed-phase-dark-pole-compression.md) shows exact arithmetic compression of periodic observations for a different invariant. [THM-2174 endpoint-scale obstruction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2174-endpoint-phase-scale-obstruction.md) separates finite residue words from the actual 1/W endpoint current; the present no-finite-probe result concerns even irrational angular signs and one-sided germs, not that endpoint current. [Peer's arbitrary AP deletion patterns](https://github.com/eliottcassidy2000/proven-conjectures/commit/263bc38a6d58febcc2f279f328858a4dff3f9068) retain actual affine lines on missing-speed cylinders, supplying the sort of scale-sensitive information the angular quotient loses.