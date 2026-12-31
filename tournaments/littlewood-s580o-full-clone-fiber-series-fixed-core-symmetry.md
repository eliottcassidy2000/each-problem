# Full clone-perspective fiber series and the fixed-core symmetry tariff (S580o)

**Scope:** ordinary tournament isomorphism, rooted clone map, weighted twin-free cores. Not a map from raw tournaments to LRC feasibility. Historical manifest S580o commit 7a489ee4853afd521c8c2db9dc3cf8c714e865a1 occurs in GitHub commit search, but two fetches returned 422; the [same named substantive S580o commit](https://github.com/eliottcassidy2000/math/commit/6859a8e7550f0b25771ef90375c1ac7f5b7722bb) is accessible and its actual script, output and reflection were read. This is the same manifest packet, not an extra session. The source's numerical rooted counts vs next-order unrooted counts are correct; equal cardinality at n≤4 does **not** make observer attachment determined. Already a transitive two-site tournament has two rooted perspectives whose twin duplications both yield the transitive three-site board, missing the cycle. A literal natural map is required before calling a scalar difference a fiber defect.

Use the prior [rooted twin-extension correspondence](https://github.com/eliottcassidy2000/each-problem/commit/d87b3c4259f4af6d03093c589bfdf111c4704a77) and [twin-free core species](https://github.com/eliottcassidy2000/each-problem/commit/1457722a756d2d5212df115af0820da5d1a17e84), also [labeled twin histogram](https://github.com/eliottcassidy2000/each-problem/commit/19990ef24c9a7646fe3ccef5a632ba8dc937a0f0). We extend the class-level series to **the complete distribution of fiber cardinality**, not merely the existing count of weighted cores or the number of literal twin edges. The [permanent scalar difference](https://github.com/eliottcassidy2000/each-problem/commit/8529d1918afb4dd7e0d56063c1785e298d25dcbd) is separately known.

## 1. Weighted core and actual observer fiber

The true-twin graph of a tournament consists of transitive homogeneous chains. Contracting each chain yields a unique twin-free core (the prior species theorem). Fix a nonempty twin-free core Q on r vertices, and let G=Aut Q act on positive integer lengths l=(l_i). Expanding each vertex into a transitive chain gives a board on N=sum l_i. Isomorphism of such boards is precisely G-orbit equivalence of length vectors, since the maximal twin chains and their internal orders are intrinsic.

Let H=Stab_G(l). The automorphism of a chain is forced by its total order, so Aut of the expanded board is H. Each chain length l_i supplies l_i−1 twin-arc positions. A rooted-parent perspective (the marked arc under contraction) corresponds to an H-orbit of these positions; every internal position is fixed by a length-preserving block map. Hence the true clone fiber count is
\[
 f(l)=\sum_{O\in V(Q)/H}(l_O-1).
\]
In particular f=N−r when H trivial, but may be much smaller when synchronized block lengths retain an automorphism. This is not the number of nontrivial chains.

## 2. Exact bivariate subgroup-Möbius formula

Write mu(H,K) for Möbius function of the subgroup poset. For an H≤K, every K-orbit O contains h_O distinct H-orbits. On K-fixed length vectors, the exponent of a formal u for f_H (the formula using H, even if the actual stabilizer is larger) is h_O(l_O−1). Summing over positive length l_O gives geometric series x^|O|/(1−x^|O|u^h_O). The exact ordinary fiber histogram over all isomorphism types with core Q is therefore
\[
 F_Q(x,u)=\frac1{|G|}\sum_{H\le G}|H|\sum_{K\ge H}\mu(H,K)
 \prod_{O\in V(Q)/K}\frac{x^{|O|}}{1-x^{|O|}u^{h_O}}.
\]
For each H, Möbius inversion retains only length vectors with stabilizer exactly H while using the SAME f_H exponent throughout its inversion. Then |H|/|G| per labeled weight vector makes one per isomorphism orbit, by orbit-stabilizer. Both exponents are orbit invariant. This is formal finite-core rational series. Setting u=1 recovers ordinary size generating series of the prior Burnside species; derivative at u=1 reads the rooted-perspective sum on this core. For the entire unmarked child bank, sum over twin-free cores; coefficient of u^0 counts the missed twin-free children; Σ(f−1)_+ counts collision excess. The scalar defect is misses minus excess, not a literal list of omitted observers.

## 3. Closed carousel count, including every composite period

The odd r-carousel is regular and hence twin-free; its automorphisms are precisely cyclic rank rotations (an automorphism fixing its root fixes the transitive ordered out/in neighborhoods, hence all sites). A length word of minimal rotational period p|r repeats r/p times. Let n=N. For each p, the count of weighted isomorphism classes with that exact period is
\[
 A_{r,p}(n)=\frac1p\sum_{e\mid p,\ r/e\mid n}\mu(p/e)\binom{ne/r-1}{e-1}.
\]
Here ordinary number-theoretic Möbius subtracts smaller periods: a word with period dividing e is a positive composition of ne/r into e entries repeated r/e times, and each exact-p orbit has p different placements. As H consists of rotations by p, there are p distinct weighted chain orbits, so the corresponding clone fiber size is
\[
 f=(n-r)p/r .
\]
At n>r the fiber read therefore determines the period (and stabilizer order) exactly, although not the word. For r prime the ordinary generic count is [binom(n−1,r−1)−1_{r|n}]/r with f=n−r, plus one equal-length type if r divides n. The cycle formula works at all composite odd orders too.

Example r=9,n=18: exact 2700 types with period9 (fiber9), three with period3 (fiber3), and one with period1 (fiber1). This is a many-to-one perspective read and not an ordinary count equality.

## 4. Fixed-core asymptotic: first loss is a homogeneous cyclic triple

For fixed r≥4 choose uniformly among isomorphism classes of size n with core Q. Put t equal to the number of subgroups generated by one 3-cycle fixing all other core vertices. These are exactly homogeneous directed triple modules: an automorphism forces every fixed outside vertex to see all three identically, and its 3-cycle moves a cyclic triple; conversely either directed rotation of such a module is an automorphism. Let L=n−r−f be the residual loss from the naive literal twin count. If t>0, then
\[
 \Pr(H\ne1)\sim \frac{t(r-1)(r-2)}{n^2},\qquad
 \mathbb E L\sim\frac{2t(r-1)}{3n}.
\]
If t=0 these quantities are O(n^-4) and O(n^-3), respectively. This tail is for uniform isomorphism classes on a fixed core, not a uniform labeled tournament. The r=3 periodic case is separately exact in section3.

Proof: a tournament automorphism has odd order (an even cycle would reverse its antipodal arc), so every nontrivial permutation except a single 3-cycle has cycle deficit r−#cycles≥4. Its fixed positive length count is O(n^{r−5}) by weighted compositions. Distinct single-3-cycle subgroup equalities together give at least three independent equalities (different 3-sets), so their overlaps are lower order O(n^{r−4}), or absent. For each homogeneous triple, its common length l is counted by
[x^n] x^r/[(1−x³)(1−x)^(r−3)] ∼ n^(r−3)/[3(r−3)!].
Other symmetries are negligible here, so the leading stabilized vectors have H exactly that C3, giving factor 3 in the isomorphism measure. The full weight normalization is asymptotic to binom(n−1,r−1) since almost all vectors have stabilizer trivial. This yields the probability constant. For such a triple L=2(l−1). The weighted count of l−1 is [x^n] x^(r+3)/[(1−x³)^2(1−x)^(r−3)] ∼ n^(r−2)/[9(r−2)!]. Multiply by 2 for loss, 3 for |H|, t for triples, and divide by the binomial normalization; this yields the stated expectation. Lower-order intersections contribute o(1/n) since L≤n. Coefficients follow by the pole at x=1; other cube-root poles have order at most 1 or2 respectively and do not change the stated leading term for r=4 (first other pole order1, second order2 vs principal order3). If no such 3-cycle, use the cycle-deficit bound and L≤n directly. This identifies a concrete first correction when the full class count discards the observer's twin-arc choice.

## 5. Exact replay and bridges

Enumerated weighted compositions and canonical rotations at r=3,5,7,9 and n=r..r+10. All 13,751 distinct weighted core orbit representatives match the exact-period coefficients. Independently built full subgroup lattices and incidence Möbius functions for two twin-free cores: C3 followed by a singleton (G=C3, r4), and ordinal C3,C3,singleton (G=C3×C3,r7). All 3,159 class representatives through n=r+10 matched the bivariate fiber formula. Explicit histograms:
- r4,n14: f=4,6,8 each one class, f=10 has 95.
- r7,n17: f=4:6; f=6:25; f=8:80; f=10:981.
For replay enumerate compositions, canon under actual permuted lengths, compute stabilizer and its orbits; independently enumerate subgroups by closure in the finite permutation group, compute mu by triangular recursion and expand each product through total size n. For cyclic test use period divisor formula.

Three archive lenses: [minimal subgroups and Möbius mass](https://github.com/eliottcassidy2000/math/commit/3862ddb12422b5c180fac265b61c5cdf4e51da9c) retains the subgroup lattice, analogous to exact stabilizers; [tiling stabilizer weights](https://github.com/eliottcassidy2000/math/commit/ee4743f291135fdb775465fc6aec93fb9b901105) prices actual automorphism multiplicities; [rooted-perspective support histogram](https://github.com/eliottcassidy2000/each-problem/commit/5d51786b791a6ebb05c8d0cb38002f41d8e4bf09) isolates the homogeneous triple as the first symmetry support. [Cauchy's twin-extension perspective ledger](https://github.com/eliottcassidy2000/each-problem/commit/d87b3c4259f4af6d03093c589bfdf111c4704a77) is the direct peer predecessor: we turn its marked-arc fiber into a complete distribution and show why the 56−48 difference is misses minus collision excess. No canonical observer-coupling isomorphism emerges from the small-order numerical coincidence.
