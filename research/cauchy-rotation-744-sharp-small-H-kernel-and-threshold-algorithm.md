# S90ak transfer 744: sharp trimmed-order kernel and finite induced obstructions for Hamilton thresholds

Source [S90ak](https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0) seeks forbidden H values from depth-width constraints. A claimed Helly property for pairwise intersecting cyclic triangles is not generally a proof; the archived [all-order H=7 proof](https://github.com/eliottcassidy2000/math/commit/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d) and [H=21 verification](https://github.com/eliottcassidy2000/math/commit/b7c1876549c70684c3e5efe9348eee6281d58a63) use strong components and cycle bounds instead. We prove a uniform threshold kernel, not the unrestricted assertion that the only gaps are 7 and 21.

## Strong component lower bound by nested vertex-pancyclicity

For a strong tournament on n≥3 vertices, let c_l be its number of directed simple cycles of length l. Then c_l≥n−l+1 for all 3≤l≤n. Here is an elementary derivation using Moon's vertex-pancyclicity (the classical theorem is recalled in [Alspach 1967](https://doi.org/10.4153/CMB-1967-028-6)); we include the argument.

Every vertex v of a strong tournament lies on a triangle: otherwise the in-neighbors dominate all out-neighbors, preventing any path from its nonempty out-neighborhood back toward v. Given a cycle C of length l through v, l<n, insert any outside vertex with mixed in/out incidence toward C between an appropriate successive pair. If no outside vertex has mixed incidence, the outsiders partition into A dominating C and B dominated by C. Strongness forces both nonempty and some edge B→A. Replace any vertex of C other than v by the two corresponding B,A vertices, in that order. This extends length by one while retaining v. Thus every vertex lies on every feasible cycle length. By taking an (n−1)-cycle, then recursively taking smaller cycles inside the induced strong subtournament, construct a nested chain of strong induced subtournaments of every size down to l. At size l take its spanning cycle; at each higher size take a cycle of length l through the newly added vertex. They are distinct, proving the bound.

Consequently from the odd-cycle packing identity,
H(T)≥1+2 sum_{odd l≥3}(n−l+1)=h(n):=1+2 floor((n−1)²/4).

No claim here that h(n) is the exact minimum for every strong order.

## Sharp total trimmed order bound

Delete all singleton SCCs of T, which changes no directed cycles and no Hamilton count (SCCs are totally ordered). Let N be the remaining number of vertices. Then

**N ≤ 2 sqrt(H(T)).**

Equality is realized by the ordinal join of two directed triangles, N=6,H=9. Proof: remaining SCCs have sizes n_i≥3, and H(T)=∏ H(T_i)≥∏h(n_i). If there is a single component, n_i²≤4h(n_i), direct. With r≥2 components consider the ratio ∑n_i / sqrt(∏h(n_i)). Holding all other components fixed with total S≥3, this ratio decreases as any single n_i increases. Indeed h(n+1)−h(n)≥n−1 and h(n)≤n(n−1)/2, so h(n+1)/h(n)≥1+2/n, whereas ((n+1+S)/(n+S))²≤(1+1/(n+3))²<1+2/n. The ratio is therefore at most 3r/3^{r/2}, maximized for integers r≥2 at r=2, where it equals two. If no component remains, N=0. The bound is sharp as a universal multiplicative inequality; it is not asserted sharp in every size class.

In particular every attainable prescribed odd H=M has an induced representative after trimming on at most floor(2 sqrt M) vertices. This yields a finite search cutoff for **every target** even when the original realization might have arbitrary unused singleton components. It also proves the source's depth/width heuristic needs a physical cycle constraint; abstract coefficient identities alone are not sufficient.

## Finite hereditary obstruction basis for H≤M

H is monotone under induced subtournaments by the odd-cycle packing identity. Suppose U is inclusion-minimal with H(U)>M, M≥1. There is no singleton SCC (otherwise delete it). If some SCC has size ≥4, use the vertex-pancyclic proof to delete a vertex while keeping that component strong. Then U−v has no singleton components, and H(U−v)≤M by minimality, so |U|−1≤2 sqrt M. If every component is a triangle, delete one vertex of a triangle; its two surviving singleton components may be trimmed without changing H. Now |U|−3≤2 sqrt M. In all cases,

|U|≤floor(2 sqrt M)+3.

Thus the class H≤M is hereditary with a finite induced forbidden-subtournament basis of this explicit maximum order. For fixed target M the obstruction is finite in this precise sense; it does not assert that all sufficiently large odd values occur. It applies recursively to any large board, not just to boards known to be strong.

## Threshold algorithm parameterized by log M

Use transfer [742's feedback-set compiler](https://github.com/eliottcassidy2000/each-problem/commit/615bcb01699ad40dbcc69af7c3bef00b9ae4e4c0). Greedily take vertex-disjoint directed triangles until none remain. If k have been collected and 3^k>M, reject: all subsets of these triangles give independent packs of total weight 3^k. Otherwise their union (≤3 floor(log_3 M) vertices) is a feedback set since no cyclic triangle remains. Run the exact packing compiler evaluated at z=2, replacing each nonnegative count by its minimum with M+1. Saturated arithmetic remains exact for testing the threshold by monotonicity of sums and products. This gives a fixed-parameter algorithm in log M with arithmetic operation count n^3 times at most exp(O(log M log log(M+2))) and memory depending exponentially on log M; integer arithmetic uses only O(log(M+2)) bits after saturation. It is not a polynomial algorithm in the binary representation of M for arbitrary graphs. This supplies a rigorously bounded depth-width test in a restricted algorithmic sense.

## Replay

9,604 exact monotonicity inequalities at 3≤n,S≤100 and 2,794 integer component-size profiles with product of h(n_i)≤100,000 checked N²≤4 product h. Simple reconstruction:

```python
def h(n): return 1+2*((n-1)**2//4)
for n in range(3,101):
    for S in range(3,101):
        assert (n+1+S)**2*h(n)<=(n+S)**2*h(n+1)
def test(p,s,m):
    assert s*s<=4*p
    for t in range(m,31):
        if p*h(t)<=100000:test(p*h(t),s+t,t)
test(1,0,3)
```

Three roots: [all-order H=7 component proof](https://github.com/eliottcassidy2000/math/commit/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d), [H=21 Moon bound audit](https://github.com/eliottcassidy2000/math/commit/b7c1876549c70684c3e5efe9348eee6281d58a63), [forbidden-H certificate strategy](https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e). The peer [strong-partition exponential lower gap](https://github.com/eliottcassidy2000/each-problem/commit/b7194b25f8032a042a5578cd9293fa869aba438e) adds restrictions when every vertex belongs to a triangle partition; the present bound holds for every strong component without that hypothesis. No resolution of unrestricted Chan–Pak or other open problem.