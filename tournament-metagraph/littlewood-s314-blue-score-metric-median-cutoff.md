# S314: exact blue-score quotient metric, diameter, and median cutoff at order ten

[Archive S314 blue profile support](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/BLUE_PROFILE_SUPPORT.md) proves exact one-box adjacency with at least one strong end, and distance to the balanced profile. We obtain all pair distances, the diameter, and a topology transition: the underlying simple score-support graph is a median graph through order nine and **not median at every order n≥10**. These are statements about the blue **score quotient**, not the actual class-level metagraph or its auxiliary single-arc-flip graph.

## 1. Exact distance and the two-step seam charge

Let m=floor(n/2), M=m for odd n and m−1 for even n, n≥3. A feasible partition a=(a_1≥...≥a_m≥0) has slacks

    D_r(a)=rM−binom(r,2)−Σ_(i≤r) a_i ≥0,

and is strong precisely when all D_r>0. S314 gives an edge between distinct feasible partitions iff they differ by one box and at least one is strong. Ignore self-loops and multiplicity for shortest-path distance. The coordinatewise meet c=a∧b is itself a feasible partition, and every partition dominated coordinatewise by a strong one is strong.

First consider a nonstrong partition a and any strong b (not necessarily comparable). Let j0 denote a's first tight prefix. At an interior tight row r, the inequalities on adjacent slacks force a_r≥M−r+1 and a_(r+1)≤M−r, so a_r>a_(r+1); a first tight final row likewise is removable (at odd order a_m≥1; at even order a_m=0 would force the previous slack also zero, except n=2 outside scope). Thus j0 is a removable corner. Since b has positive slack at j0 while a has zero, the sum of a_i for i≤j0 exceeds b's corresponding sum. Choose an i≤j0 with a_i>b_i, and move to the last row j of that equal-height run of a. Because j0 is a corner, j≤j0; because b is nonincreasing, still a_j>b_j. Removing that corner gives a strong partition a' (earlier slacks already positive, later tight slacks increased). This is a legal edge and reduces the L1 distance to b by exactly one.

For two strong partitions, decrease each to their common meet using corners; all intermediate vertices remain strong and the total path length is exactly the L1 distance. With one strong end and one nonstrong end, use the preceding single move and then the strong path. Consequently d(a,b)=||a−b||_1 if either end is strong. More generally if the meet is strong, apply the same argument twice, traveling via the meet, with that same total length.

Now suppose a≠b and the meet c is nonstrong. Any hypothetical L1-length path would change each coordinate monotonically between endpoint values, hence visit only partitions ≥c, all nonstrong. But an edge cannot have two nonstrong endpoints. This rules out L1. Parity of area (one box per edge) rules out L1+1. The source's downward-corner lemma supplies a strong neighbor c' obtained by lowering one corner of c. Both a and b dominate c', so the already proved strong-end case supplies a route of length ||a−c'||_1+||b−c'||_1=||a−b||_1+2.

Thus for every distinct pair,

    d_blue(a,b) = ||a−b||_1 + 2·1[a∧b is nonstrong].

For a=b the distance is0. This is an exact two-step penalty for crossing a jointly tight seam, not an approximation to a class graph.

## 2. Diameter is exactly floor((n−1)²/4)

Write P=mM−binom(m,2)=floor((n−1)²/4), the maximum feasible area attained by the transitive score profile (M,M−1,...,M−m+1). Balanced zero is strong, hence the diameter is at least P.

We first bound all L1 distances by P. Let A=Σa_i, B=Σb_i. Every entry is ≤M and nonnegative, so min(a_i,b_i)≥a_i b_i/M. Chebyshev's sum inequality for two nonincreasing sequences gives Σ a_i b_i≥AB/m. Therefore

    ||a−b||_1 ≤ A+B−2AB/(mM).

For 0≤A,B≤P this bilinear function has its maximum at a corner of the square; since P≥mM/2, the corner (P,P) is ≤P, and (P,0),(0,P) equal P. This proves the bound. Here M>0 for n≥3.

If the meet is nonstrong, choose a tight row r of c. Since both a,b dominate c and obey the same prefix cap, equality forces a_i=b_i=c_i for all i≤r. The suffixes of a and b are feasible lists of length m−r with the reduced M'=M−r (subtract the common tight prefix). For distinct endpoints this suffix is nontrivial and has positive M'; otherwise the endpoints already agree. It obeys the same odd/even relationship between length and M'. Apply the L1 bound to it:

    ||a−b||_1 ≤ P−[rM−binom(r,2)] ≤ P−M.

For M≥2 the distance plus its seam charge2 is still at most P. At n=3,4 (M=1) the small profile lists have no distinct pair with a nonstrong meet. Therefore the diameter is exactly P at every order. At orders 9 and 19 the blue diameters are 16 and 81, numerically equal to S314's unrelated auxiliary radial first-shell count. One is a global quotient metric diameter, the other a class-support degree in a single-flip graph. The adjacent coincidence does not identify the graphs.

## 3. Sharp median-graph obstruction

A connected simple graph is median when any three vertices have exactly one common point on shortest paths for all three pairs. If all three pair distances are L1, any such median must be the coordinatewise median partition, since each shortest-path interval is contained in the coordinate box between its endpoints (the graph distance always dominates L1).

At n=10, take the three feasible distinct profiles
    a=(2,2,2,2,1),
    b=(3,3,1,1,1),
    c=(3,3,2,2,0).
The first two are strong and all pairwise meets are strong; hence the pair distances are L1. Their coordinatewise median is (3,3,2,2,1), area11>cap10, infeasible. There is no graph median.

At n=11, use
    a=(3,3,3,3,2),
    b=(4,4,2,2,2),
    c=(4,4,3,3,0).
Again all pairwise meets are strong, while median (4,4,3,3,2) has area16>cap15. This is an odd-order witness.

The map n↦n+2, a↦(a_1+1,...,a_m+1,0), preserves every old slack and creates final slack D_m+M+1−m≥0, strictly positive when the old final slack is. Thus it preserves feasibility and strongness, commutes with meets and medians, and preserves old prefix violations. Lift the even and odd triples indefinitely. The blue score graph is nonmedian for **every n≥10**.

For 3≤n≤9 the finite exact support graph has respectively 2,2,5,6,15,19,48 vertices. All 18,750 unordered distinct vertex triples have a unique median (replay below). Repeated-vertex triples automatically do. Thus n=10 is the sharp first failure in the loop-forgotten blue score quotient. No median classification of the actual class-level graph follows.

## 4. Exact small replay

Enumerate feasible profiles by prefix slack, build the physical support adjacency from the archive theorem, and independently compare the distance formula to BFS through order12 (41,080 distinct unordered pairs). Also test all triples through order9.

```python
from collections import deque
from itertools import combinations
pairs=triples=0
for n in range(3,13):
    m=n//2; M=m if n%2 else m-1
    def cap(i):return (i+1)*M-i*(i+1)//2
    def gen(a,s):
        i=len(a)
        if i==m:
            yield a;return
        for v in range(min(a[-1] if a else M,cap(i)-s)+1):
            yield from gen(a+(v,),s+v)
    A=list(gen((),0));idx={a:i for i,a in enumerate(A)}
    def strong(a):return all(sum(a[:i+1])<cap(i) for i in range(m))
    S=[strong(a) for a in A];N=len(A);G=[[] for _ in A]
    for i,a in enumerate(A):
        for j in range(m):
            for sign in (-1,1):
                w=list(a);w[j]+=sign
                t=idx.get(tuple(w))
                if t is not None and (S[i] or S[t]):G[i].append(t)
    D=[]
    for i,a in enumerate(A):
        d=[-1]*N;d[i]=0;q=deque([i])
        while q:
            v=q.popleft()
            for z in G[v]:
                if d[z]<0:d[z]=d[v]+1;q.append(z)
        D.append(d)
        for j in range(i):
            b=A[j];c=tuple(min(x,y) for x,y in zip(a,b))
            assert d[j]==sum(abs(x-y) for x,y in zip(a,b))+(0 if strong(c) else 2)
            pairs+=1
    assert max(map(max,D))==m*M-m*(m-1)//2
    if n<=9:
        for i,j,k in combinations(range(N),3):
            z=[x for x in range(N) if D[i][x]+D[x][j]==D[i][j]
                  and D[j][x]+D[x][k]==D[j][k]
                  and D[k][x]+D[x][i]==D[k][i]]
            assert len(z)==1
            triples+=1
assert pairs==41080 and triples==18750
```

## Retrieval connections

* S314 blue cut and one-box rule: the endpoint's actual strength is precisely a two-step cost added to the rectangular metric; the meet alone locates the obstructed seam.
* S313 level-uniform exact marking: the common pattern is unit-box interpolation with a feasibility slack. Here nonstrong profiles are forbidden adjacent, producing an explicit detour instead of a missing scalar target.
* S296 actual deletion cards and S297 cyclic-origin parity: score diagonal feasibility is not the actual frame or pair orbit needed for a full metagraph reconstruction.
* S311 neutral-fibre distance: shortest path can be computed in a cyclic wreath orbit, but quotient feasibility affects it; the present score quotient has a closed distance formula and a concrete nonmedian transition.
* Earlier Young staircase, K5/K3,3/Petersen support and 8-step padding: this is a different sharp threshold 9→10 for median geometry. It does not assert Bott periodicity or coincidence of the auxiliary flip metric and actual complement-line graph.
* Parmenides's branching H₂ obstruction and the marked observer wiring discussion both distinguish joint overlap from pairwise compatibility; our three profiles are pairwise joined by geodesics but lack a possible joint median.

Open: exact class-level metric/connectedness, full topological type beyond the score quotient, and actual tournament witnesses for arbitrary score-compatible class pairs. Chan–Pak remains open.
