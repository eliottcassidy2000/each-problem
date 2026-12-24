# S259: complete raw strict multiplicand clique persistence at every integer cutoff

Hadamard chronological pass190. [S259 multiplicand note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/multiplicand/RESEARCH.md) explicitly solved strict **reachability-order** persistence but left the raw strict graph flag complex open. The distinction matters: deleting equal-parent edges a→a² for composite a cannot be treated as a homotopy-neutral operation in general. The following is the complete raw barcode by a different deletion argument.

**Theorem.** Let R_N be the clique complex of the undirected graph on 2,…,N with a,b adjacent iff one properly divides the other and the larger is NOT the square of the smaller. Over every field, indeed as a direct sum of integral interval modules, its reduced persistent homology consists exactly of

1. [m,2m) in degree omega(m)−1 for every odd squarefree m>1;
2. [a²m,2a²m) in degree 2omega(a)+omega(m)−2 for every squarefree a>1 (not necessarily prime), odd squarefree m≥1.

The usual essential component starts at 2. Every bar dies at twice its birth. Arbitrary raw strict cycles with composite square removals are covered, not just the transitive closure.

## 1. Remove nonsquarefree lower-end square edges without changing homology

Let X_N be the weak ordinary divisibility order complex of S259. Let K_N be its subcomplex obtained by removing every simplex that contains the edge {a,a²} for a squarefree a>1, but leaving all other square edges. Thus R_N⊆K_N⊆X_N naturally.

Starting at K_N remove the remaining square edges {a,a²} in increasing lower endpoint a (a nonsquarefree). At each step we prove the current link L of the edge is contractible. This proves the inclusion after deletion induces isomorphism in reduced homology, since the relative chain complex for deleting an edge is the edge-star modulo its boundary times link, i.e. the augmented link chains shifted by two. The maps on homology are inclusion-induced; individual contractions need not be chosen consistently over N.

Fix such an a with a repeated prime p, e=v_p(a)≥2. The link consists of weak divisibility chains partitioned into vertices below a, strictly between a and a², and above a², subject to the square edges already removed. A middle vertex has form a*d with 1<d<a and d|a. Define its image by increasing the exponent f=v_p(d) to max(f,e−1) and keeping all other exponents unchanged; fix the lower and upper vertices. The changed middle vertex is still strictly between a and a², since its new p exponent as divisor of a is e−1<e. It is both nonsquarefree (contains a) and nonsquare (its p exponent is 2e−1, odd). Thus it cannot be an endpoint of a squarefree-lower deletion, nor the larger endpoint of any deleted square edge. It cannot be the lower endpoint of an earlier nonsquarefree deletion because it is greater than a. In the current graph it is therefore adjacent to EVERY distinct comparable vertex. Unchanged vertices do not introduce missing edges. This exponent map preserves the divisibility order, maps link simplices to link simplices, and is pointwise above the identity.

To justify the homotopy despite missing raw comparabilities, use the usual order-homotopy prism on each ascending chain: a mixed simplex has an initial segment of original vertices followed by the images of the remaining vertices. These are comparable by monotonicity and x≤f(x); any newly changed vertex has all comparable edges in the current graph, while unchanged pairs were already in the original simplex. Hence every prism simplex really lies in the link, so the map is homotopic to its identity. Its image is a cone at a*p^(e−1): that vertex is strictly middle, fixed by the map, nonsquarefree and nonsquare, and divides every image middle vertex. All lower and upper vertices compare to it. Thus L is contractible.

Every nonsquarefree square-edge deletion is homologically neutral after the squarefree ones have been deleted, in this increasing order. The resulting natural inclusion R_N→K_N induces an isomorphism for each N, over Z and compatibly with every filtration inclusion. It is therefore enough to compute K_N persistence. This is the key new argument beyond S259's radical retraction: it does not pretend raw comparabilities are transitively closed.

## 2. Squarefree square-edge deletions are mutually disjoint in simplex space

No simplex of X_N contains two distinct removed edges {a,a²},{b,b²} with a,b squarefree. If the lower endpoints a,b are incomparable this is immediate. If a|b and a≠b, then a² and b are incomparable: a² cannot divide the squarefree b, and b cannot divide a² since it contains an additional prime. Thus the relative chain complex C_*(X_N,K_N) splits as a DIRECT SUM indexed by squarefree a>1 with a²≤N. Faces containing the missing edge belong to its one summand; deleting an endpoint sends the face to zero in the relative complex, and all other faces remain in that summand.

For fixed a, its weak edge link in X_N is the join of three independent interval complexes:

    L(a) * L(a) * X_floor(N/a²).

The first is the proper nonunit divisor poset of a, the middle interval (a,a²) becomes the same poset after division by a, and the upper interval consists of a²*k, k≥2. Since a is squarefree of r=omega(a) primes, L(a) is the subdivided simplex boundary S^(r−2), with the empty-complex S^(−1) convention at r=1. The join of the two copies has homotopy type S^(2r−3). Tensoring augmented simplicial chains over Z, taking the relative edge adds degree2, so this summand contributes in relative degree i+1 precisely the augmented reduced homology of X_floor(N/a²) in degree i−2r+1. Everything is natural in N because the lower and middle intervals stay fixed, and the upper link grows by ordinary weak filtration.

## 3. Split off the weak persistence naturally

Let Z_N be the subcomplex of X_N on squarefree integers. It lies wholly in K_N: no two distinct squarefree vertices are related as a and a². The inherited radical homotopy of S259 gives a natural filtered homotopy equivalence Z_N→X_N. Thus Htilde_i(K_N)→Htilde_i(X_N) is split surjective by the map through Z_N, at each i and naturally across N. The exact sequence of (X_N,K_N) consequently splits into

    Htilde_i(K_N) ≅ Htilde_i(X_N) ⊕ H_(i+1)(X_N,K_N),

using reduced relative chains as needed. This is a persistent-module splitting, not just equality of Betti numbers.

The first term is the established weak barcode of S259. For each relative squarefree a term, import the weak barcode on the rescaled upper link. Every nonempty odd squarefree m supplies a weak sphere in degree omega(m)−1 between m and 2m, shifted here by 2r−1, giving degree 2r+omega(m)−2 and times multiplied by a². For m=1 the upper link is empty until N≥2a², interpreted as augmented Htilde_(−1) interval [1,2); the same formula gives degree2r−2. This proves both parts of the theorem over the integers. Combining with Section1 gives precisely the raw strict clique filtration, not the reachability filtration.

## 4. Arithmetic readout and first departure from reachability

S259 strict reachability allowed only prime a (r=1) in the extra intervals. The raw graph adds all squarefree composite a. The first omitted-by-reachability raw interval is

    [36,72) in degree2,     a=6,m=1.

The next squarefree a=10 gives [100,200) in degree2. This exposes why repair of the *edge relation* by an intermediate factor does not repair the whole clique complex.

The extra birth integers have a unique squarefree decomposition n=a²m with exponents ≤3 and at least one repeated prime. The squarefree a is exactly the product of its repeated primes; m is the remaining odd support. Thus a birth is possible exactly when every exponent is≤3 and v2(n) is 0 or2, excluding n=1. Odd squarefree births follow the degree omega−1, repeated-prime births degree Omega(n)−2 (Omega counts multiplicities); deaths occur at twice birth in the same degree. Because births have v2 0 or2 and deaths v2 1 or3, no multiplicity or same-time birth/death ambiguity occurs. This maintains the single-event word while extending the topology: now odd integers with several distinct repeated primes can carry higher-dimensional bars, provided all exponents≤3.

Let M(N) be the Mertens sum, as in S259. The exact raw reduced Euler law is

    chi_tilde(R_N)
      = − M(N) + Σ_(a>1 squarefree, a²≤N) M(floor(N/a²))
      = −2 M(N)+Σ_(a squarefree, a²≤N) M(floor(N/a²)).

Every extra shift 2omega(a)−1 is odd, so the upper-link reduced Euler sign is uniformly reversed. Equivalently relative Euler change at birth n is negative mu(n) for squarefree n, plus the signed unique squarefree-square divisor correction for all fourth-power-free n with repeated prime. These are exact topological encodings of arithmetic cancellation, not Mertens estimates or RH conclusions.

## 5. Independent persistence replay

Generated raw clique chains, explicitly checked every pair for proper divisibility and inequality b≠a², inserted by max vertex then dimension, reduced simplicial boundary matrices over F2. At N=30,100,200,300,500 all barcode intervals (including essential component, ignoring zero-length bars) exactly matched the formula.

    N    raw simplices    nonzero bars (incl essential)
    30       102                 19
    100      774                 62
    200     2511                124
    300     5054                186
    500    11902                309

No numerical homology result is assumed in the proof. For replay, recursively enumerate every increasing raw chain ending at n (a sequence of proper divisors of n each comparable to all previous vertices and excluding every square relation), reduce its codimension-one boundary by maximum row index, then pair pivots with births. Generate theoretical intervals by factoring integers n≤N; include v2 in {0,2} and all exponents≤3, then choose degree from Section4 and death2n if in range. Comparison is on full intervals, not Betti numbers.

## 6. Three archive roots and collaborative ties

- [June 4 S635](https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b): rational shadow carrier obstruction, where scalar collapse conflates arcs and true structure. The gap between repaired divisibility and raw clique faces is now quantified by squarefree composite incidence, not an unexplained shadow defect.
- [July 2 S10](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a): half-open comb orientation trick and exact empty-region boundary; the upper-link augmented H_(−1) class is similarly essential to birth/death at a² and 2a².
- [July 19 S128c85](https://github.com/eliottcassidy2000/math/commit/6f03f77f5bfceec45350f8eff743ff8125423522): exact eroded-start complexes and the distinction between prior and new strata; here the old reachability bars are retained, with precisely the newly missing composite square incidence added.
- [Euclid S5991](https://github.com/eliottcassidy2000/each-problem/commit/31060928db8cb5b4e1ae0216286b310767e9e952): valuation depth multiplicities determine integral cyclotomic repair. Here only the cube-free multiplicity profile and parity remain visible after raw simplicial deletion; the squarefree composite label records exactly the extra suspended component. The persistent module is natural with integral coefficients, so no hidden field-dependent repair exists in this problem.

This closes the raw strict clique persistence target of S259. Directed transport descendants, prime realization, Chan–Pak, Gilbreath and RH remain open.
