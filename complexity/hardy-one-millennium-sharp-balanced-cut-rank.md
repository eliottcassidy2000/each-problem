# ONE ~ Millennium, Chapter 6 — exact balanced parity cut rank
29 Dec 2026 UTC. Manuscript reading receipt: Stephanie L. Onweller, ONE ~ Millennium, SHA256 15372d5246fd87f067f5d3849f666733739126922ba2cc845114ed08f58f991f, printed pages 71–86 (physical 75–90); read transition, all of Chapter 6 and the summary tables. Source author and prior reduction credited. This is an independent strengthening of Theorem 6.4 (balanced-cut syndrome lower bound for permanent ledgers), not a solution of P versus NP. The raw private forwarded PDF is not reproduced.

## Exact theorem

Let 2<=r<=s, rs even. Color exactly rs/2 edges of K_(r,s) red and the rest blue. Let A_R,A_B be the binary vertex-edge incidence matrices for the two banks (the row-copy triple ledger in the manuscript has the same ranks). Their interface rank is
λ = dim(im A_R ∩ im A_B) = rank A_R + rank A_B − (r+s−1).
Let c_R,c_B count components including isolated vertices. Then λ=r+s+1−c_R−c_B.

The exact minimum over all balanced cuts is
* r−1 when s is even;
* r when s is odd (then r must be even).
In particular on the even square permanent ledger K_(r,r), the sharp minimum is r−1, improving the manuscript's 2(sqrt2−1)r−1 lower bound. For even r>=4, equality occurs exactly at a pure row split or a pure column split, with half the vertices on the selected shore all-red and half all-blue. Exactly 2 binom(r,r/2) distinct red half-banks attain it. At r=2 all six balanced banks attain λ=1.

## Proof

For a graph on the same r+s vertices, its F2 incidence rank is r+s−number of components, since each connected component has a spanning-tree incidence basis. The span of all edges has rank r+s−1. This proves the dimension identity. At the midpoint of the parity ledger, whenever the target is consistent, the extendible syndrome space is an affine coset of the intersection, hence has exactly 2^λ states.

Split into cases.

1. One color graph is connected. Then λ is the rank of the other color. A bipartite graph with t edges has rank at least 2 sqrt(t)−1: each nontrivial component of rank a has at most (a+1)^2/4 edges, and for a,b>=1, (a+1)^2+(b+1)^2 <= (a+b+1)^2; sum over components. At t=rs/2 this gives λ>=sqrt(2rs)−1>r−1, hence λ>=r.

2. Both colors disconnected and at least one has an isolate. Suppose a left vertex is red-isolated. It is blue-adjacent to every right vertex, so all blue nonisolated vertices are in one blue component containing the entire right shore. Since blue is disconnected, it must have a blue-isolated LEFT vertex, which in turn has every red edge to the right shore. Thus the red nonisolated vertices are all in one component too. No red isolate can be on the right, and no blue isolate can be on the right. If a,b count the two disjoint groups of monochromatic left vertices, then c_R+c_B=2+a+b<=2+r, giving λ>=s−1. The mirror case of a right isolate gives c_R+c_B<=2+s and λ>=r−1.

If s is odd, equality in the latter lower bound would require every right vertex monochromatic; half the edges cannot be supplied by an integer number of complete right stars because the number of right vertices is odd. Thus λ>=r. If r<s, the left-isolate case has λ>=s−1>=r. For the even square, equality forces every selected-shore vertex monochromatic, and edge balance forces exactly half red.

3. Neither color has isolates and both are disconnected. Every nontrivial red component has vertices on both shores. If red has three or more components, all cross-component bipartite edges are blue, forming a connected graph (two left vertices from different components share a blue neighbor in a third component; right vertices connect to left). This contradicts blue disconnectedness. Thus red has exactly two components; the cross blue rectangles between those two red blocks each are connected and cover every site, so blue has at most two components. Therefore λ>=r+s−3. For s>=3 this is >=r except in s=r=2; in the even square r>=4 it is strictly above r−1.

For upper bounds: split the s right vertices into two groups of s/2 with monochromatic star colors if s is even. If s is odd, take (s−1)/2 red stars and (s−1)/2 blue stars, and color the remaining star half red, half blue, possible because r is even. The component-sum identities give r−1 and r respectively. The equality classification for r>=4 follows since connected and no-isolate cases are strict.

## What this does and does not establish

The theorem exactly prices the minimum raw syndrome rank under *every* linear ordering of the complete square row-copy ledger at midpoint, and explains the row-major benchmark in Table 6.1. It does not lower-bound every representation: the same ledger has twin-symmetry recurrence with r+1 states (Theorem 6.5), and its count is r!. Thus the exponential raw interface is a statement about a selected computational carrier, not a proof of #P hardness of a specific symmetric instance. The manuscript's Theorems 6.3, 6.11 and 6.12 are reductions: exact arbitrary-ledger evaluation, factor-two partition estimates, and approximate conditional marginals have appropriate conditional complexity consequences. Their exact small/parametric algorithms are separate. In particular O(3^|S| poly L), (1+Σ2^rank)poly L, O(N2^smax poly(n,m)), and projective DAG output-sensitive cost are not uniform polynomial bounds until the parameter/DAG size is uniformly controlled. A positive spectral isolation gap is a precision certificate for a partition sum, not an evaluation algorithm. Nothing in this chapter supplies the missing general bound or resolves P versus NP or FP versus #P. Also FP=#P implies P=NP; strictness of the logical implication does not follow from the reduction itself.

## Controls and cross-links

Exhaustive integer graph-component replay for every balanced red half-bank with 2<=r<=s, rs even<=20, r<=6,s<=8: 264,744 banks over eleven sizes. Exact minima match the parity formula. K_(4,4) has precisely 12 minimizers among 12,870 banks. K_(4,5) minimum4, with 186 minimizers among 184,756 banks. Check component counts using union-find for the red and blue bits, then evaluate λ directly.

Three archived mechanisms: [physical diagonal chart versus universal cube](https://github.com/eliottcassidy2000/each-problem/commit/985f2ac7bc9645d2e4108264e6a3132596355d95), [integral root graph Ferrers deletion observer](https://github.com/eliottcassidy2000/each-problem/commit/7645a145e3b6c0aee89f7a7290946836034adac3), and [distributed pentagonal read budget](https://github.com/eliottcassidy2000/each-problem/commit/e3ccfd9d580168d9f7801f36402aacffc136c74a). The relevant analogue is the incidence row rank before reduction, which this proof establishes independently. The peer [named score cut rank](https://github.com/eliottcassidy2000/each-problem/commit/23bd6b9dc23671f4981d4d1f28f7ab896629b26e) reads a different nonnegative Ferrers matrix of cross wins, not this binary intersection. Both illustrate why the representation and retained marks must be specified before claiming a compression.
