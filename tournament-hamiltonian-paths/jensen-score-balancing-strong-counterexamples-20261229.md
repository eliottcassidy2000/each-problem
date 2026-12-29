# Score balancing can decrease Hamilton paths at every order ≥7, even in strong tournaments

Transfer 1174. [S209](https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4) proposed a unified Jensen explanation. The cycle identity is rigorous, but the permanent/Hamilton-path Schur argument does not follow. We give a literal score-balancing edge flip, an all-order strong padding, and the exact minimum order.

If i→j and their outdegrees are a>b+1, reversing the arc replaces (a,b) by (a−1,b+1). This strictly decreases the score-square sum by 2(a−b−1), and increases the number of directed triangles by a−b−1: every transitive triple has one source, so c3=binom(n,3)−sum_i binom(d_i,2). The score product also increases when all other scores are positive (difference in the two factors a−b−1). However H need not increase.

## Seven-site and eight-site witnesses
Use outgoing neighbor bitsets (bits 0,...,6):
A=[60,93,104,112,100,66,1],
B=[28,93,104,112,100,67,1].
Only arc 0→5 changes. Scores (4,5,3,3,3,2,1) become (3,5,3,3,3,3,1), a strict majorization improvement. Score-square decreases by 2, c3 increases by 1, product 1080 to 1215, but H decreases from 111 to 99. Both are strongly connected by reachability. The ordered two-path-cover counts R(A)=1074 and R(B)=1086 are different in the reverse direction. R counts ordered pairs of nonempty directed paths whose disjoint sites cover every vertex, and imposes no rule at the seam between them.

At eight sites attach vertex 7 with outgoing bitset 76 (beats 2,3,6). Both selected arc endpoints beat the new vertex, so the gap remains two; the strong boards have H=347 and H=311. Exact replay below.

## All orders n≥9, with a fixed loss of 24

Add one site x and a nonempty transitive block L of t=n−8 sites, with A→x→L→A; perform the same construction for B. Both are strong, and old scores all increase by one, preserving the strict balancing flip. Write H(A)=h, R(A)=r. The Hamilton path visits all three parts; the singleton x can occur only once. The possible compressed part words are xLA, LAx, AxL, AxLA, LAxL, LAxLA. The first three contribute 3h; AxLA contributes r; LAxL contributes (2^t−2)h; LAxLA contributes (2^t−2)r. Thus
H(wrap_t(A))=(2^t+1)h+(2^t−1)r.
For our pair Δh=−12 and Δr=+12. The growing terms cancel exactly, leaving ΔH=−24 for every t≥1. This is a strong family at every n≥7 (using separate founders at n=7,8). The old Jensen observation genuinely controls triangle count and score product; even strict improvement of both fails for H at every larger order. It does not decide which score class attains the global maximum.

## Exact minimality and replay
Enumerated every labeled tournament at n=3..6 and every score-balancing flip. Counts of upward H changes are 6,120,3520,175680; equal changes 0,0,0,2880; no downward changes. At n≤2 none is possible. Separately over previously certified 456 isomorphism classes at order seven, weighting each class by its labeling count gives 188160 downward flips, all at score gap 2, and 164640 equal flips at gap2, plus 3360 equal flips at gap3. That extra census relies on the project's earlier class inventory; minimality does not. [Order-seven class landscape](https://github.com/eliottcassidy2000/each-problem/commit/89853d9a962a5e74953ea804ff8f2c4e336bb800).

```python
from itertools import combinations
from collections import Counter
def paths(a):
    n=len(a); D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if D[S][i]:
                for j in range(n):
                    if a[i]>>j&1 and not S>>j&1:
                        D[S|1<<j][j]+=D[S][i]
    return [sum(r) for r in D]
def counts(a):
    h=paths(a)
    return h[-1],sum(h[s]*h[len(h)-1-s] for s in range(1,len(h)-1))
def strong(a):
    for i in range(len(a)):
        S=1<<i
        for _ in a:
            for j in range(len(a)):
                if S>>j&1:S|=a[j]
        if S!=(1<<len(a))-1:return False
    return True
A=[60,93,104,112,100,66,1]; B=[28,93,104,112,100,67,1]
assert strong(A) and strong(B)
assert counts(A)==(111,1074) and counts(B)==(99,1086)
def apex(a,m):return [r|((not (m>>i&1))<<len(a)) for i,r in enumerate(a)]+[m]
assert strong(apex(A,76)) and strong(apex(B,76))
assert counts(apex(A,76))[0]==347 and counts(apex(B,76))[0]==311
for n,up,tie in [(3,6,0),(4,120,0),(5,3520,0),(6,175680,2880)]:
    E=list(combinations(range(n),2)); rows=[]; H=[]
    for m in range(1<<len(E)):
        a=[0]*n
        for k,(i,j) in enumerate(E):
            if m>>k&1:i,j=j,i
            a[i]|=1<<j
        rows.append([r.bit_count() for r in a]); H.append(paths(a)[-1])
    got=Counter()
    for m,s in enumerate(rows):
        for k,(i,j) in enumerate(E):
            if m>>k&1:i,j=j,i
            if s[i]-s[j]>=2:
                delta=H[m^(1<<k)]-H[m]
                got[(delta>0)-(delta<0)]+=1
    assert (got[1],got[0],got[-1])==(up,tie,0)
```

## Archive and peer lenses
- [Structured AP versus general anti-concentration](https://github.com/eliottcassidy2000/math/commit/28be6888fe4d4ad0ca598d6802171583663a5fa4): the underlying move is special and cannot be inferred from the aggregate inequality. Our strict Jensen statistic and literal arc move separate.
- [Arborescence versus H crossing multiplicity](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76): the symmetric old score read omits seam crossings. Here a second ordered path-cover term is required to price one return.
- [Formal-group logarithm linearization](https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441): the correct coordinate must be justified before applying additive inequalities; the score-square coordinate is valid for triangles, not H.
- Weil's [conditioned path-cover information lower bound](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583) asks for strong contexts retaining hidden differences. The one-return construction here is strong, and keeps opposing H and R changes in an exactly computable combination; it does not yet preserve Weil's entire independent-bit family. Ramanujan's square-q quotient pair with equal even moments and different odd triangle counts offers a separate example of an observer that cannot be extrapolated to another.

No unrestricted Chan–Pak or Gilbreath theorem.
