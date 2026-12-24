# Rotation 485 — S81: exact lexicographic equality criterion and cyclic blowup growth

Historical [S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2) correctly computes C3[TT2] at H=45 rather than the product prediction 3, but leaves the precise condition unresolved and assumes regular tournaments are vertex-transitive. This follows the [complete S80 contextual observer](https://github.com/eliottcassidy2000/each-problem/commit/de73d7aff57051e46a64e08d4d7f114b7c847332).

## Sharp equality, even for nonuniform fibers

Let T be a tournament template, A_i a nonempty tournament at each vertex. Then

    H(T[A_i]) >= H(T) product_i H(A_i),

with equality **iff every template vertex in a nonsingleton strong component has a singleton fiber**. In particular for a uniform lexicographic product with |A|>=2, equality holds iff T is transitive.

Proof: Hamilton paths whose quotient word uses each template vertex exactly once are counted by the right side. Other directed run words have positive weight whenever each run count is <= its actual fiber order, since any tournament admits a directed Hamilton path and it can be cut into the requested number of nonempty paths. The strong components of a tournament form a totally ordered condensation. A run word cannot return to a component after leaving it, so if every nonsingleton strong component has singleton fibers then all run counts are one (singleton outer components cannot repeat consecutively either).

Conversely choose an expandable vertex i in a nonsingleton strong component U. Every strong tournament has a directed spanning cycle: choose a longest directed cycle; any outside vertex seeing both directions into it can be inserted at a direction change. Otherwise outside vertices partition into those dominated by the cycle and those dominating it. Strong connectivity requires an edge from the first set to the second (follow a path from the cycle to a dominator); both vertices can be inserted in place of a cycle edge, contradiction. A cycle through every vertex of U, started at i and closed back at i, is a legal quotient word with i repeated twice. Append ordinary Hamilton paths through earlier and later strong components in order. Since |A_i|>=2 and all other fibers nonempty, this yields a genuine additional class of paths. Therefore strictness.

A quantitative version for strong outer T with k>=3 and c directed spanning cycles, counted up to rotation: on uniform A of order m,

    H(T[A]) >= H(T) H(A)^k + k c sum_(r=2)^m P_r(A)^k.

Indeed take r full laps of any spanning cycle starting at any named vertex, without repeating the endpoint after its last lap. These are distinct words, with exactly r runs per fiber. This gives a real exponential surcharge from the r=m term, even before other nonperiodic words. The first repeat alone gives another independent lower bound from words of length k+1, namely k c P_2(A) H(A)^(k-1), for m>=2.

## Two exact cyclic identities

For identical fibers in the three-cycle, each legal quotient word rotates ABCABC... until it stops. Its multiplicities differ by at most one. Thus

    H(C3[A])=3 sum_(r=1)^m P_r^3 + 3 sum_(r=1)^(m-1)(P_r² P_(r+1) + P_r P_(r+1)²).

This counts each of the three initial letters; the three possibilities correspond to lengths 3r,3r+1,3r+2. For transitive A=TT_m, P_r=r! S(m,r) (partition into ordered nonempty subsets, each path forced), giving the exact sequence m=1..8:

    3,45,2721,421425,132518793,73948095585,66842623654761,91570855089348225.

Moreover with a=ln 2,

    lim_(m->infty) (H(C3[TT_m])/(m!)³)^(1/m) = a^(-3).

Proof: F_m=sum P_r is the ordered Bell number, F_m=1/2 sum_(j>=0) j^m 2^(-j), by expanding its exponential generating function 1/(2-e^z). Comparing each unit interval against x^m e^(-ax) gives F_m=Theta(m!/a^(m+1)) with absolute constants. By Hölder, sum P_r³>=F_m³/m². Both neighboring terms are bounded by F_m³ (or by sum P_r³ using AM-GM and shift), so 3F_m³/m²<=H<=9F_m³. Taking mth roots proves the limit. This proves the exponential scale, not a local-limit prefactor. Unlike a fixed-H capacity-two template, this family allows packing capacity to grow.

## Correcting the regular-deletion inference

Regular does not imply vertex-transitive. In lexicographic unordered edge ordering for n=7, bit 1 means i→j for i<j. Word 22066 has all outdegrees 3, H=171, and vertex-deleted Hamilton counts (43,43,45,43,43,43,43). This disproves the S81 assertion of constant deletion delta in regular tournaments. At orders 1,3,5 the regular types are vertex-transitive; no claim about higher orders follows.

Replay:
```python
from itertools import combinations
from math import factorial
def table(m):
    S=[[0]*(m+1) for _ in range(m+1)];S[0][0]=1
    for i in range(1,m+1):
        for r in range(1,i+1):
            S[i][r]=S[i-1][r-1]+r*S[i-1][r]
    P=[0]+[factorial(r)*S[m][r] for r in range(1,m+1)]
    return 3*sum(x**3 for x in P)+3*sum(P[r]*P[r+1]*(P[r]+P[r+1]) for r in range(1,m))
assert [table(m) for m in range(1,9)]==[3,45,2721,421425,132518793,73948095585,66842623654761,91570855089348225]
n=7;k=22066
A=[[0]*n for _ in range(n)]
for j,(a,b) in enumerate(combinations(range(n),2)):
    if k>>j&1:A[a][b]=1
    else:A[b][a]=1
assert list(map(sum,A))==[3]*n
D=[[0]*n for _ in range(1<<n)]
for v in range(n):D[1<<v][v]=1
for M in range(1,1<<n):
    for v in range(n):
        R=M^(1<<v)
        if M>>v&1 and R:D[M][v]=sum(D[R][u]*A[u][v] for u in range(n) if R>>u&1)
assert sum(D[-1])==171
assert [sum(D[((1<<n)-1)^(1<<v)]) for v in range(n)]==[43,43,45,43,43,43,43]
```

Independent exact JS replay of both identities. Cross-links: [size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes nonempty modules from actual runs; [S159 positive path-cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md) preserves ordered covers; [S265 strong component reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md) supplies the ordinal decomposition. The [peer mod-81 symmetric module](https://github.com/eliottcassidy2000/each-problem/commit/37c461c429c258751dbbba15dcd8b67e477154cf) similarly relies on actual substitution behavior, not multiplying a scalar H. The [capacity-two scope obstruction](https://github.com/eliottcassidy2000/each-problem/commit/83d5aea25eea0c3a6ec197a011c067cf15e6e2d6) does not apply with a growing packing capacity. No unrestricted Hamilton spectrum result.
