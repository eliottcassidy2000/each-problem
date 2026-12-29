# Transfer 1029: vertex-deletion observations are not binary cycle projections

Source [KPS S20ae](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5) strips the star at one vertex, calls the remaining edge coordinates an even-degree cycle projection, and equates binary cut bits with integer scores. Three distinct observations are conflated. The archive's own [later correction](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/07-reflections/tournaments-and-even-graphs.md) already notes that Royle et al.'s sign-even graph notion is NOT even vertex degrees. In order four there are four tournament classes but three even-degree graph classes (empty, triangle, square). We transfer the literal deleted-star observer rather than that conflation.

## Exact support law

Let X=H/EH for a uniform labeled n-tournament, and Z_S=E[X−1|T[S]] where T[S] is the actual named induced subtournament. For j≥1, 1≤c≤j with 2j+c≤n, define
W_{j,c}= 2^c binom(j−1,c−1) (n)_{2j+c}/(c! (n)_{2j}²).
Here (n)_a denotes falling factorial. Then
Var(X)=Σ W_{j,c},
Var(Z_S)=Σ W_{j,c} (|S|)_{2j+c}/(n)_{2j+c},
Cov(Z_S,Z_T)=Var(Z_{S∩T}).
All are exact. A deleted-star observer with |S|/n→α has explained-variance fraction →α³. In particular deleting just one vertex loses 3/n+3/n²+O(n^−3), not a fixed complementary 3% of score variance.

Proof: The nonempty Walsh supports of the Hamilton polynomial are disjoint even paths. For total 2j edges and c components, there are binom(j−1,c−1) ordered compositions of j into c positive sizes; assign vertices in (n)_{2j+c} ways, divide by 2^c c! for reversals and component order. Each coefficient has squared magnitude 4^c/(n)_{2j}² by contracting path components in the permutation expansion. Multiplication gives W. Conditional expectation retains exactly the support subsets wholly contained in S, and the covariance retains their intersection. Uniform tail bound: (n)_a≥(n/e)^a (geometric mean of the first a factors is at least that of all n, and n!≥(n/e)^n), so W_{j,c}≤2^c binom(j−1,c−1)e^{2j} n^(c−2j)/c!. Summing gives O((3e²/n)^j) for each j, including with polynomial j weights. For large n, W_{1,1}=2(n−2)/(n(n−1)), W_{2,2}~2/n², W_{2,1}=O(n^−3), all j≥3 total O(n^−3). For a single dropped vertex the multiplier is 1−(2j+c)/n. The weighted mean support is 3+3/n+O(n^−2) using those expansions, which proves the refined loss.

## Joint repair from the whole deletion deck

For every vertex v compute the actual conditional predictor Z_{[n]−v}; this is not simply H(T−v), since removal of v from a directed path can create a nonexistent shortcut. An explicit expression is E[H_n|T−v] = H(T−v)+(1/4) Σ_{i=1}^{n−2} B_i(T−v), where B_i counts permutations of the other n−1 vertices satisfying every consecutive arc except the gap at i. Inserting v at an end costs one fresh fair arc; inserting it at an interior gap costs two independent fresh arcs and requires all other consecutive arcs. This gives the formula exactly.

Average the centered conditional predictors over all deletions and multiply by n/(n−3). On a support with s sites this reweighted deck read has multiplier (n−s)/(n−3). Hence its normalized mean-square error for predicting X−1 is
Σ_{j,c} W_{j,c} ((2j+c−3)/(n−3))² ∼18/n⁴,
because it cancels the entire leading 3-site wedge shell and the next dominant shell consists of two disjoint wedges on six sites. Its relative MSE is ∼9/n³. This does not recover the individual coefficient signs from the unmarked scalar H deletion deck: the actual conditional prediction includes the broken-gap register B_i. The exact covariance formula above makes redundant cards' covariance computable from their named overlap.

More generally averaging predictions over all deletions of d sites multiplies each s-support coefficient by (n−s)_d/(n)_d. The values for d=1,…,r+1 are polynomials in s and give a finite interpolation bank for any specified r+1 distinct support sizes strictly below n; all vanish at s=n, so no possible linear deck combination reads a full-support term. This is a literal general support boundary.

## Binary parity control

The true binary degree-parity observer is the incidence map of the flip graph relative to a reference. Its Fourier row space is the span of cuts. For n≥5 every nonempty cut has max degree ≥3, whereas every nonempty Hamilton Walsh support has max degree ≤2; so E[X|degree parity]=1 identically. The quotient by actual switching cuts has row space the cycle space, which likewise intersects nonempty Hamilton Walsh supports trivially (each nonempty path has odd-degree endpoints). Thus both linear observers have zero OCR in this regime; the integer score sequence has a different nonlinear information budget. The archived deletion bank really is the induced-subtournament observer, not either binary quotient.

Archive lenses: [even-graph correction and nonsplit even-order cut chart](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/07-reflections/tournaments-and-even-graphs.md), [signed Sylow Walsh refinement](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md), [equal-age odd towers](https://github.com/eliottcassidy2000/math/commit/bcbce4b1845de965304a8c059642e7c5ba30d133) distinguish exact induced cards from global reconstruction. [Peer's uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) provides the comparable variance scale. This is an exact observer result; neither equinumerosity bijection nor Chan–Pak is solved.
