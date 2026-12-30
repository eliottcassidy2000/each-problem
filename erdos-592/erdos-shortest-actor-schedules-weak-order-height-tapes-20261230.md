# The short end of the Erdős 592 actor schedule: weak-order multichains

This is a finite coordination theorem, not a new ordinal partition classification. [The reported #592 proof](https://github.com/JoaFoschiatti/erdos-592-lean/tree/b6c438f492801be37ade1e77672deb34932993a9) and [independent replay report](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) already give the proposed classification; human expert review is distinct from kernel replay. Our earlier [four-actor obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c878c53bad5cb4884ab70b4f53156c3e6061527a) and [Littlewood's all-actor recency law](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d) concern the finite carrier.

The current discussion mainly minimizes recency cost, equivalently *maximizes* physical length. We solve the **opposite endpoint** exactly, including prescribed heights. This is complementary to the peer's [large parity-compatible asymmetric switch vector compiler](https://github.com/eliottcassidy2000/each-problem/commit/98ba0b95bf769ee14f32be8c97b871abc8655df2) and [minimum incident-cap criterion](https://github.com/eliottcassidy2000/each-problem/commit/bf97911f3bd5099424b3605f3ca728cc33d7aa00).

## Minimum length, exact structure

Let r≥2 actors be labelled 0,...,r−1. Each pair projection (erase other actors, coalesce consecutive equal actors) must have m=2t+1 runs, starting with the smaller actor. All actors occur; assume t≥1. The shortest possible physical word has

    s_min = rt+r−1.

For each actor other than D=r−1, some pair has it as the smaller actor and requires t+1 distinct runs of it. D must occur at least t times. This proves the lower bound. It is attained by t ascending full sweeps followed by one descending sweep, merging the doubled D at the final join.

Every shortest word uniquely has form

    P_0 D P_1 D ... D P_t,

where each P_i is a permutation of the r−1 smaller actors. In fact each pair a,D has exactly t+1 appearances of a and t appearances of D without any mergers, forcing exactly one a per block.

For a<b<D, the raw pair word has 2t+2 letters, with exactly one merger. It starts and ends with a, so the initial order is ab and final order ba. Each change of the relative order in consecutive blocks causes exactly one merger; no change causes none. Consequently every pair changes from ab to ba exactly once and never back.

This is equivalent to

    id = P_0 ≤ P_1 ≤ ... ≤ P_t = reverse

in the weak order defined by inclusion of the sets of named inverted pairs of labels. (Depending on permutation convention this is the inverse form of the usual weak order.) Conversely every such multichain gives all pair run counts correctly. Thus the count of shortest words is the zeta polynomial of this weak-order interval, evaluated at t steps.

Examples, with t=1,2,3,4,5:

    r=3:     1,   2,    3,     4,     5
    r=4:     1,   6,   17,    36,    65
    r=5:     1,  24,  151,   578,  1685
    r=6:     1, 120, 1899, 14570, 75141

More precisely, if C_j is the number of strict chains from bottom to top with j strict steps, the count is sum C_j binom(t,j). For r4, C=(1,4,2) at j=1,2,3, hence 2 binom(t+2,3)−t. For r5, the six coefficients are 1,22,82,114,70,16; for r6, the ten are 1,118,1542,7690,20086,31032,29540,17088,5526,768. This counts named words, not isomorphism classes.

## Exact common height tape

Now suppose every pair must have common completely specified height tape T=(T_0,...,T_2t), using max when merging. Any shortest word has forced physical heights: all symbols in P_i have height x_i=T_2i (by the pair with D) and the D between P_i,P_{i+1} has height T_(2i+1).

A pair switches between P_(h−1) and P_h. Its unique merged run has height max(x_(h−1),x_h). Its tape is legal iff each odd target T_(2i+1) equals

    x_i                      for i<h−1,
    max(x_(h−1),x_h)          for i=h−1,
    x_(i+1)                  for i≥h.

Let H⊂{1,...,t} be the set of h satisfying these equalities.

**For r≥3 a shortest height-realizing word exists iff H is nonempty. Its exact number is the same zeta polynomial evaluated at |H|.** All pair switch times must lie in H; outside H every block permutation is constant. Conversely invert all pairs simultaneously at one allowed h, or choose any weak-order multichain with transitions only at allowed h's. There are no extra height choices. For r=2 the unique shortest word always realizes its single tape.

This is only the shortest physical-length endpoint, i.e. largest recency cost among schedules with identical pair lengths. It does not determine the smallest cost or the source's ternary 15-double upper bound. Free end slots require existential choices and cannot be silently treated as specified heights.

## Asymmetric heights and exact three-label betweenness

Allow each pair an arbitrary completely specified height tape of length m with its smaller actor first. The constrained pair tapes with D force each individual small actor's block heights and require agreement across all prescribed D heights at each slot. For each a<b<D calculate its allowed switch set H_ab by projecting that pair's forced block heights for each candidate switch (a before b until h, b before a thereafter). Only one max merger occurs.

Choosing h_ab∈H_ab is feasible exactly when, for all a<b<c<D,

    min(h_ab,h_bc) ≤ h_ac ≤ max(h_ab,h_bc).

Proof: at block time i, pair ab is inverted iff h_ab≤i. A cyclic triangle in the resulting turn tournament occurs precisely if ab and bc are inverted but ac not, or ac is inverted but ab and bc not. Absence of both at every i is precisely the inequality. A tournament is transitive iff it has no cyclic triangle, so at each time there is a unique permutation satisfying all pair comparisons. Since all pair switch times are monotone these permutations furnish the desired multichain. This is a literal ternary constraint on switch times, and reduces the shortest-word problem to a labelled interval/set feasibility problem rather than the full recency state space. It does not assert all possible higher-cost tapes admit this representation.

## Replays

570,296 reduced actor words at minimum length completely enumerated for (r,t)=(3,1),(3,2),(3,3),(4,1),(4,2),(5,1), giving counts 1,2,3,1,6,1. Direct max-merge projection additionally checked 8,505 chain/tape pairs over every ternary fully specified tape for (3,2),(3,3),(4,2); the permitted-switch criterion exactly matched all projections.

Zeta coefficients replay:

```python
from itertools import permutations
from math import comb
for r in range(3,7):
    pairs=[(a,b) for a in range(r-1) for b in range(a+1,r-1)]
    masks=sorted(sum(1<<j for j,(a,b) in enumerate(pairs) if p.index(a)>p.index(b))
                 for p in permutations(range(r-1)))
    C={0:[1]+[0]*len(pairs)}
    for b in masks[1:]:
        C[b]=[0]*(len(pairs)+1)
        for a in masks:
            if a>=b: break
            if a&b==a:
                for j in range(len(pairs)): C[b][j+1]+=C[a][j]
    print(r,C[masks[-1]],[sum(c*comb(t,j) for j,c in enumerate(C[masks[-1]]) if j<=t)
                          for t in range(1,6)])
```

Three distinct archive links: [reflected permutohedron squares](https://github.com/eliottcassidy2000/math/commit/6d279b5b7b90475fad85546bb4388eb0a7712440), [stationary-current A3 chamber geometry](https://github.com/eliottcassidy2000/math/commit/fc4ef4ca371a5674df2b6089df9563c3edaa0cdf), [marked Ferrers jump slope](https://github.com/eliottcassidy2000/math/commit/93843f63141466bc970e3956dca78cd3618b70a6). Weak-order monotonicity is literal in this endpoint; the latter two are comparisons about named chamber and boundary information, not the same invariant. The next question is whether a bounded number of detours away from weak monotone order suffices to interpolate from the shortest to the maximal-length height-realizing schedules, and which ternary constraints remain independently checkable.
