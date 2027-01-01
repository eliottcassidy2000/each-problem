# Transfer 2330 — exact insertion-schedule optimum for the LRC sector-state DP

## Source and scope

Read [codex June20 S58](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53107-L53148), [state-transfer script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_state_transfer_dp_codex_s58.py), its [exact strategy output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_state_transfer_dp_codex_s58.out), [residual budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_transfer_residual_budget_codex_s58.out), and [AP template](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_ap_prefix_transfer_template_codex_s58.out). Source compares seven heuristic schedules. We replace those heuristics by the exact global optimum of their first three cost criteria, while keeping the atom-level dynamics independent of schedule. This is a finite exact proof-state optimization, not an improvement to the actual LRC cap or general one-far inequality.

## 1. Complete common wall compiler

For a row with anchor0 and positive distinct speeds E, write n=|E|, D=7 lcm(E). Partition [0,1] at all sector walls j/(7e), e∈E. On every open atom the nonzero inner hit bits of each e (sector floor(7et) mod7, sectors1,...,6) are constant. Ignore zero-measure endpoints as in the source. Let U(P,t) be the union of hit bits for P⊆E; taking its six-bit complement gives the source missed-sector mask. Define S(P) to be the number of attained masks, and for e∉P let T(P,e) be the number of distinct attained pairs (U(P,t),U(P∪{e},t)). The common full-row refinement computes both exactly for every subset: additional walls only subdivide atoms at which the restricted masks or transition pair are already constant. Thus the values depend on the literal prefix set, not its past order or gcd normalization.

On each atom, U(∅)=0 and U(P)=U(P\{e}) OR H_e for any e∈P. Store a 64-bit presence bank for each subset and a presence bank of before/after pairs for each Boolean-lattice edge. This computes the complete costs in O(w n 2^n) simple operations for w full-row open atoms; the optimization below takes O(n2^n) more. This counts actual six-sector states, not a hypothetical independent mask distribution.

## 2. Optimize the lexicographic resource vector in three stages

For a permutation π let P_i be its first i positive speeds. The exact objective in the archive is to minimize

(max_i S(P_i), Σ_i S(P_i), max_i T(P_(i−1),π_i))

lexicographically; final entropy is independent of permutation. The empty prefix is excluded from the first two costs, as in source.

Stage 1: B(∅)=0; for nonempty P,
B(P)=max(S(P), min_(e∈P) B(P\{e})).
Set B*=B(E). This recurrence is exact by removing the final insertion, and every optimum schedule lies entirely in the induced subset DAG S≤B*.

Stage 2: in that induced DAG let A(∅)=0 and A(P)=S(P)+min_(e∈P) A(P\{e}), with excluded or unreachable vertices at +∞. Set A*=A(E). Every minimum-area schedule under B* uses only edges Q→P=Q∪{e} satisfying A(P)=A(Q)+S(P): a cheaper eligible prefix could be substituted without changing any subsequent prefix set, contradicting optimal area.

Stage 3: on precisely these area-optimal edges let C(∅)=0, C(P)=min_e max(C(Q),T(Q,e)). Set C*=C(E). On the same area-optimal DAG with edges further restricted by T(Q,e)≤C*, count paths from ∅ to E additively, retaining predecessors for actual witnesses. This final counting stage is essential: a later bottleneck can mask a larger earlier maximum. Counting only prefixes with lexicographically optimal individual maxima can undercount the global optimum.

This staged proof is valid for arbitrary finite literal sector rows. A single naive lexicographic tuple per subset is in general NOT Bellman-valid for lex(max,sum,max): two equal-length prefixes of costs (3,3,3) vs (1,1,4) have the former better local maximum and the latter better sum; a future vertex with value5 makes the latter globally preferable. Fixing the global bottleneck first avoids that loss.

## 3. Exact eight-row census

The source contains seven 8-speed rows and one 9-speed row (anchors excluded). Exact optima and counts of distinct permutations under the three criteria:

| row | open atoms | max support | area | max transitions | optimal orders | one witness |
|---|---:|---:|---:|---:|---:|---|
| AP9 | 154 | 32 | 192 | 52 | 4 | 4,2,1,3,6,8,5,7 |
| one-gap-top9 | 168 | 32 | 191 | 59 | 4 | 4,2,1,3,6,5,7,9 |
| direct-risk-leader | 364 | 55 | 239 | 88 | 4 | 16,8,4,12,6,10,14,15 |
| boundary-leader | 308 | 51 | 212 | 81 | 4 | 8,4,2,6,12,10,14,15 |
| dyadic-block | 336 | 39 | 206 | 77 | 4 | 16,8,4,12,24,20,2,1 |
| doubled-odd-tail | 784 | 44 | 238 | 110 | 8 | 8,4,2,1,14,26,38,34 |
| three-cluster-wide | 1456 | 53 | 318 | 115 | 16 | 60,30,2,1,62,31,61,32 |
| AP-triple-phase | 672 | 58 | 400 | 143 | 4 | 12,9,11,10,17,15,13,14,16 |

Independently built atom bank and brute-forced all permutations, 7·8!+9!=645,120 schedules. All optima and multiplicities match. The archive's best three-cluster schedule had (55,330,151); true optimum is (53,318,115), attaining the final support 53 with no intermediate support overhead. AP9 preserves the optimum area192 while improving transition peak58→52; dyadic block improves area218→206 at support39; AP-triple phase improves area407→400 at support58. Mean optimum over all eight rows is (45.5,249.5,90.625). This compares actual lex optima, not separately minimizing the secondary metrics at an inferior primary value. Four rows already had a globally optimal heuristic.

## 4. Literal replay

```python
from fractions import Fraction
from itertools import permutations
from math import inf
rows=[
[1,2,3,4,5,6,7,8],[1,2,3,4,5,6,7,9],
[4,6,8,10,12,14,15,16],[2,4,6,8,10,12,14,15],
[1,2,4,8,12,16,20,24],[1,2,4,8,14,26,34,38],
[1,2,30,31,32,60,61,62],[9,10,11,12,13,14,15,16,17]]
def compile(E):
    n=len(E); N=1<<n
    wall=sorted({Fraction(j,7*e) for e in E for j in range(7*e+1)})
    S=[set() for _ in range(N)]
    T={(p,i):set() for p in range(N) for i in range(n) if p>>i&1}
    for a,b in zip(wall,wall[1:]):
        t=(a+b)/2
        H=[(1<<s)>>1 for e in E for s in [int(7*e*t)%7]]
        u=[0]*N
        for p in range(N):
            if p:
                z=p&-p; i=z.bit_length()-1
                u[p]=u[p^z]|H[i]
            S[p].add(u[p])
            for i in range(n):
                if p>>i&1: T[p,i].add((u[p^(1<<i)],u[p]))
    return list(map(len,S)),{p:len(v) for p,v in T.items()}
def solve(E):
    n=len(E); N=1<<n; S,T=compile(E)
    B=[0]+[inf]*(N-1)
    A=[0]+[inf]*(N-1); C=[0]+[inf]*(N-1)
    for p in range(1,N):
        B[p]=max(S[p],min(B[p^(1<<i)] for i in range(n) if p>>i&1))
    for p in range(1,N):
        if S[p]>B[-1]: continue
        edges=[(p^(1<<i),i) for i in range(n) if p>>i&1]
        A[p]=min(A[q]+S[p] for q,i in edges)
        C[p]=min(max(C[q],T[p,i]) for q,i in edges if A[q]+S[p]==A[p])
    count=[1]+[0]*(N-1)
    for p in range(1,N):
        if S[p]>B[-1]:continue
        count[p]=sum(count[p^(1<<i)] for i in range(n)
          if p>>i&1 and A[p^(1<<i)]+S[p]==A[p] and T[p,i]<=C[-1])
    return B[-1],A[-1],C[-1],count[-1]
for E in rows: print(solve(E))
```

## 5. Transfer lenses

[Native receiver bottleneck routing](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session49_relational_hole_repairs_20261024/receiver-thresholds/THEOREM.md) distinguishes a maximum per event from a total path cost. [Weighted trusted-prime DAG](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/riemann-gilbreath-prime-cap-weighted-trust-state-dag.md) proves why exact DAG routing can beat local greedy without solving the actual infinite-prime question. [Ferrers determinant order](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/littlewood-ferrers-determinant-optimal-multiplicity-order.md) optimizes a cut observable via subset choices before choosing a schedule. Here we preserve simultaneous prefix compatibility explicitly, rather than optimizing each layer independently.

For the original proof target it remains to include the *signed/weighted* one-missed landing tariff (the source AP6 pressure peak27/65) as a further physical edge read. Exact optimization of support alone supplies neither a uniform pressure bound nor the LRC14 proof. The same DAG can optimize a fixed-row weighted tariff, but cannot bypass the need to prove an actual uniform infinite-row bound.
