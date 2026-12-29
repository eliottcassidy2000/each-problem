# Waggly projection defects: sharp all-layer synchronization and exact order seven

Source: [kind-pasteur 2026-05-29 S1](https://github.com/eliottcassidy2000/math/commit/2118a7a61959643d46c4fee9b11f6e527ea6cc97). On the fixed-path tiling cube Q_m (m=binom(n-1,2)), let T(x) be the tournament isomorphism class with converse merged, E(x) the unlabeled even-degree graph class using the path fundamental cycle basis. For unordered distinct charts at Hamming distance d, call a pair joint if both quotient classes change. A tournament-only change keeps E fixed; an even-only change keeps T fixed. These are fixed-spine coordinates, not arbitrary adjacency matrix flips.

## The exact seven-site table

There are 2^15=32,768 charts, 272 converse-merged tournament classes and 54 even-degree graph classes. Count the full 536,854,528 unordered pairs without scanning the entire square: enumerate within each T and E fiber, accumulate Hamming distances, and use intersection fiber labels for the simultaneous silent counts. Here is the exact replay, independently audited:

| d | all pairs | silent both | tournament-only | even-only | joint |
|---:|---:|---:|---:|---:|---:|
| 1 | 245760 | 446 | 13538 | 5058 | 226718 |
| 2 | 1720320 | 3626 | 107722 | 30220 | 1578752 |
| 3 | 7454720 | 2618 | 417922 | 37878 | 6996302 |
| 4 | 22364160 | 15194 | 994632 | 148078 | 21206256 |
| 5 | 49201152 | 10404 | 1958812 | 198382 | 47033554 |
| 6 | 82001920 | 30774 | 3053382 | 434962 | 78482802 |
| 7 | 105431040 | 20210 | 3719574 | 442302 | 101248954 |
| 8 | 105431040 | 29900 | 3508972 | 530354 | 101361814 |
| 9 | 82001920 | 15144 | 2657512 | 363908 | 78965356 |
| 10 | 49201152 | 13092 | 1569344 | 253312 | 47365404 |
| 11 | 22364160 | 4170 | 673714 | 107530 | 21578746 |
| 12 | 7454720 | 1970 | 195116 | 45082 | 7212552 |
| 13 | 1720320 | 328 | 43912 | 10296 | 1665784 |
| 14 | 245760 | 76 | 7008 | 1808 | 236868 |
| 15 | 16384 | 0 | 0 | 114 | 16270 |
| all | 536854528 | 147952 | 18921160 | 2609284 | 515176132 |

The all-layer joint fraction is 515176132/536854528 = 95.96196085...%; tournament-only 3.52445...%, even-only 0.48603...%, silent both 0.02756...%. The top d=15 shell is 99.3042% joint and has no even-silent pair, whereas d=2 is 91.7708% joint. Thus the archived middle-layer trend persists broadly, but the maximum is at the top, not the middle.

### Efficient exact orbit replay

The following Python-style implementation describes the entire census using only permutation orbit expansion and within-fiber distance histograms. Orientation convention exactly matches the source: path n-1 -> ... -> 0, tile order by ascending lo then descending hi, bit 1 means lo->hi. For even graphs toggle the full fundamental cycle for bit 1; extracting its nonpath chords is the inverse of this bijection.

```python
from itertools import permutations
from collections import defaultdict
from math import comb
n=7
tiles=[(i,j) for i in range(n-2) for j in range(n-1,i+1,-1)]
m=len(tiles); N=1<<m; P=list(permutations(range(n)))
T=[-1]*N; E=[-1]*N; TF=[]; EF=[]
def assign(ids,fibers,b,orb):
    f=sorted(set(orb))
    assert b in f and all(ids[x]<0 for x in f)
    for x in f: ids[x]=len(fibers)
    fibers.append(f)
def tournament(b):
    A=[[False]*n for _ in range(n)]
    for i in range(n-1): A[i+1][i]=True
    for h,(i,j) in enumerate(tiles):
        if (b>>h)&1: A[i][j]=True
        else: A[j][i]=True
    return A
def torbit(b):
    A=tournament(b)
    for rev in (0,1):
        def arc(i,j): return A[j][i] if rev else A[i][j]
        for p in P:
            if all(arc(p[i+1],p[i]) for i in range(n-1)):
                yield sum(1<<k for k,(i,j) in enumerate(tiles)
                          if arc(p[i],p[j]))
def egraph(b):
    A=[[0]*n for _ in range(n)]
    def flip(i,j): A[i][j]^=1; A[j][i]^=1
    for h,(i,j) in enumerate(tiles):
        if (b>>h)&1:
            flip(i,j)
            for v in range(i,j): flip(v,v+1)
    return A
def eorbit(b):
    A=egraph(b)
    for p in P:
        yield sum(1<<k for k,(i,j) in enumerate(tiles) if A[p[i]][p[j]])
for b in range(N):
    if T[b]<0: assign(T,TF,b,torbit(b))
    if E[b]<0: assign(E,EF,b,eorbit(b))
t=[0]*(m+1); e=[0]*(m+1); h=[0]*(m+1)
for f in TF:
    for i,x in enumerate(f):
        for y in f[:i]:
            d=(x^y).bit_count(); t[d]+=1
            if E[x]==E[y]: h[d]+=1
for f in EF:
    for i,x in enumerate(f):
        for y in f[:i]: e[(x^y).bit_count()]+=1
for d in range(1,m+1):
    L=N//2*comb(m,d)
    print(d,L,h[d],e[d]-h[d],t[d]-h[d],L-t[d]-e[d]+h[d])
```

Each orbit expansion exactly fills a fiber: for a tournament every chart in a class is a relabeling on a directed Hamilton spine, and reversing all arcs includes the converse; for an even graph every permutation gives the unique chart from its nonpath chords. Distances within fibers count each unordered pair once. The JS execution and an independent implementation agreed on the class counts and marked layer checks.

## The uniform middle-layer theorem

For every fixed chart, at most 2n!−1 different charts are T-equivalent to it (all relabelings and converse) and at most n!−1 are E-equivalent. There are precisely C(m,d) charts at distance d. Hence for every d,

  Pr(joint | d) ≥ max(0, 1 − (3n!−2)/C(m,d)).

For n≥10 and n≤d≤m−n we have C(m,d)≥C(m,n)≥(m−n+1)^n/n!, and m−n+1≥n²/4. From Stirling's upper bound n!≤e√n(n/e)^n, the nonjoint probability is at most 3e² n (4/e²)^n, uniformly over this whole growing interval. No independence assumption on the two quotient maps is used. This supplies a rigorous radius range for synchronization, not a fixed small-radius estimate.

## Sharp all-layer asymptotic: which quotient controls the remaining defects?

In fact when sampling distinct charts uniformly over the entire cube,

  Pr(nonjoint) ~ n!/2^m,
  Pr(tournament-only) ~ n!/2^m,
  Pr(even-only or silent-both) = o(n!/2^m).

### Why a uniform Eulerian graph has no nonidentity automorphism with probability 1-o(1)

A uniform even-degree graph is uniform in the binary cycle space (dimension m). Deleting any chosen root r identifies it bijectively with an unrestricted uniformly random graph on the other n−1 labeled vertices: restore each link to r to repair the parity of that vertex; the root's parity is then automatically even. This map commutes with permutations fixing r.

For a permutation π of support size s≥2 with at least one fixed root, use that bijection. If 2≤s≤n/2, every other fixed vertex has equal contacts to all vertices in any moved cycle. There are at most s/2 moved cycles, giving ≥s(n−s−1)/2 independent equality constraints on disjoint sets of ordinary independent edge bits. At most n^s permutations have support size s; summing n^s 2^{−s(n−s−1)/2} in this range tends to zero (use n−s−1≥n/2−1 and a geometric sum). If n/2<s<n, within the moved support each unordered edge is nonfixed except possibly one per transposition; at most s/2 fixed edges. Every remaining pair orbit has ≥2 members, so the codimension of the invariant assignments is ≥(C(s,2)−s/2)/2=s(s−2)/4, dominating the log of n! possible permutations. If π has no fixed root, in an unrestricted graph on n the same argument gives codimension at least n(n−2)/4. Conditioning on even degrees costs exactly 2^{n−1} (the probability of the parity event is 2^{−(n−1)} by the deletion bijection), still negligible after multiplying by n!. The union bound proves the assertion.

For a uniform chart, E(x) therefore has labeled orbit size n! with probability 1−o(1), so the expected E-fiber size is (1−o(1))n!. The probability that a uniformly random distinct other chart is E-equivalent equals (expected fiber size−1)/(2^m−1), asymptotic to n!/2^m.

On the tournament side, partition all n! orders into families of size 2^{floor(n/2)} by independently swapping disjoint neighboring position pairs (0,1),(2,3),... . In each family at most one order can be a directed Hamilton path, since each pair's arc forces its order. Hence H(T)≤n!/2^{floor(n/2)} for every tournament; the fixed-spine fiber equals H(T)/|Aut(T)| by freeness of the action on labeled Hamilton spines. The converse-merged size is at most twice this value. Thus Pr(T-equivalent)≤2n!2^{−floor(n/2)}/(2^m−1), negligible compared with E-equivalence. The three sharp asymptotics follow by union and difference, without a tournament quasirandomness hypothesis.

## Exact top-layer obstruction

At odd n the complete graph K_n has even degrees and all its nonpath chord bits equal one, so the full tile flip maps E(x) to its ordinary graph complement. When n≡3 mod 4 the number C(n,2) of possible edges is odd. A graph and its complement then have unequal edge counts, so no pair is E-silent. This explains the zero E-silent top shell at order seven and holds at every order n≡3 mod 4. It should not be confused with complementing a tournament under the fixed-spine chart.

## Cross connections

Three archive roots: [full signed displacement cycle index](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [waggly saturation failure](https://github.com/eliottcassidy2000/math/blob/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c/01-canon/theorems/THM-1390-waggly-filtration-is-a-map-graph-hierarchy.md), and [fixed/moving endpoint correction](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). The [previous dyadic Sylow decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/f2e936d955f44c9589734cfa1fe15e5bfa217ba6) concerns the exceptional odd-orbit classes; the new theorem concerns the typical asymmetry of the full even-degree cycle space. The [peer's literal orbit-norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) likewise distinguishes orbit magnitude from the normalized information lost under a quotient. No claim about fixed radius d=1 asymptotics or the unresolved Chan–Pak prime families follows.
