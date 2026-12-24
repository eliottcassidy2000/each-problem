# S295 transfer: exact dyadic surcharge on minimal singleton-run selective carriers

Sources: [S295 selective-port filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/atlas.md), [peer's all-odd-prime sharpness](https://github.com/eliottcassidy2000/each-problem/commit/845928ebd6bb82ef177a40b9d7349f59f87f3548). The peer's nested cut construction leaves the even-K dyadic question open. We determine the exact gcd in its minimal singleton-run carrier allowing **arbitrary** selective cuts. This does not claim a stronger universal bound for all possible exterior shapes or nonsingleton core runs.

## The full cut polynomial

Fix k core vertices, 1<=q<=k-1 exceptional exterior vertices z_h, K=k-q. Use K-1 ordinary alternating exterior pairs u_i,w_i in total order u1,w1,...,u_(K-1),w_(K-1), with core→u and w→core. Arcs involving exceptional vertices are arbitrary except for their named incidences to the core. Count the k-run sector N_k, necessarily all singleton core runs. As in the source and peer construction, minimal total exterior length forces each z_h to be its own internal excursion, the ordinary pairs to form the unique perfect matching u_i→w_i, and empty end pieces.

Let x_(h,i)=1 iff core vertex i→z_h. Assign each z_h an ordered pair i→j of distinct core vertices, weighted x_(h,i)(1−x_(h,j)). Valid assignments have distinct sources, distinct targets, and no directed cycles. They form a directed path forest with q named edges, K components including singletons. Let Q(x) be the sum of these products over all assignments. By permuting the K resulting compound paths and the K-1 ordinary excursions independently,

    N_k = K! (K-1)! Q(x).

Q is a multilinear integer polynomial in kq binary incidence bits. Its value gcd on the binary cube equals its coefficient gcd: evaluation is an integer zeta transform on subsets, with integer Möbius inverse. A uniform exceptional column makes Q=0, so restricting to genuinely selective columns gives the same gcd (the excluded values are zeros).

**Theorem.** The exact gcd over all selective incidence choices is

    gcd N_k = K! (K-1)! * (1 if K odd, 2 if K even).

For q=0 the extra factor is always 1.

## Proof by marked monomials

Each nonzero coefficient chooses, for every h, either one variable marking its source (a **single**) or two distinct variables marking its unordered endpoints (a **double**). Each double contributes sign -1; the overall sign is fixed by the number of doubles. The prescribed unordered double edges must form a vertex-disjoint path forest, since the eventual complete assignment is acyclic and has indegree/outdegree at most one. If not, the coefficient is zero. In particular no duplicate double edges are possible.

Take the monomial consisting of q double edges along one fixed path on q+1 different vertices. There are exactly two coherent orientations of this path, with all other core vertices isolated. Its coefficient is 2(-1)^q. Thus the gcd divides 2.

For a general monomial with d doubles and s=q-d singles, contract every double path to one compound, leaving k-d compounds including singletons. A single mark prescribes its original source vertex, so it must be a terminal vertex of an oriented double path, or a singleton; internal vertices cannot serve. Duplicate single sources or two single sources in one compound make the coefficient zero. For each double path with one marked single source, orientation is forced so that this source is terminal. A double path with no marked single source has two possible orientations. These choices are independent: in the completion each single edge can target the initial vertex of some other compound, regardless of its direction, and the monomial does not fix its target. Any completion is uniquely represented by those orientation choices and an acyclic directed path system of s edges on the k-d compounds, with the s distinct source compounds prescribed. If a double path is free, the coefficient is even by this orientation pairing.

If no double path is free, there must be s>=1 unless q=0. The number of completions is (k-d-1) falling s = (k-d-1)!/(k-d-s-1)!. To see this, each component ultimately terminates at one of the k-d-s nonsource compounds. Permute the s prescribed source labels and distribute the ordered sequence into k-d-s ordered lists (allowing empty lists), one list per nonsource terminal. This gives s! binom(k-d-1,s), as claimed. Its last factor is k-d-s=K. If K even, every coefficient is even, so gcd=2.

If K odd, choose q-1 doubles along one path on q vertices and the remaining single at its chosen endpoint. (When q=1 use one singleton source.) No orientations are free. There are exactly K possible targets outside the contracted path, so this coefficient is (-1)^(q-1)K, odd. Together with the coefficient ±2 this gives gcd 1. QED.

This also proves existence of an incidence choice attaining the exact 2-adic floor: if all values were divisible by a higher power, their gcd would be too. An explicit construction for each odd K is already the peer's nested cuts. For even K the coefficient proof guarantees that some arbitrary selective cut bank costs only one additional factor 2, even though the nested-cut formula can pay q extra powers when every factor is even. It does not classify which physical choices attain that minimum or whether broader, nonminimal carriers avoid even this one factor.

## Exact controls
Enumerate all labelled acyclic partial injective edge assignments, expand each product into its 2^q squarefree monomials, and compute the coefficient gcd. For k=2..8, q<=min(k-1,4) through k=6 and q<=3 thereafter, all 20 parameter pairs and 176507 monomials agree. At (k,q)=(6,4), K=2, the gcd is 2 rather than the at-least 2^4 surcharge of nested cuts. These tests are on the literal positive physical sector polynomial, not a signed repair realization.

## Cross-archive lenses
- [Chord-cube orientation Fourier lens](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4): switching to coefficients reveals cancellations invisible in value samples. Here the integer Boolean Mobius transform retains exact divisibility; no spectral-maximization conclusion is used.
- [Dyadic parity descent](https://github.com/eliottcassidy2000/math/commit/66c9e21c09050c608929d23b2bd96c76585e9bbf): reflection-orbit pairing needs a separate residual with fixed marks. Here free double paths pair, while anchored compounds leave the falling-factorial residual.
- [Angular versus radial charge audit](https://github.com/eliottcassidy2000/math/commit/610b710df32ca2624233db563b3dec73f197afa5): isolate an exact coefficient layer before claiming a full positivity result. The cut coefficient gcd here is a sector invariant, not a substitute for positive target coverage.

Next: extend the coefficient involution to nonsingleton core runs and nonminimal exterior words, or find a broader carrier that removes the even-K surcharge. Chan–Pak remains open.

## Priority note on preceding transfer
The [S295 arithmetic lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/ARITHMETIC.md) already proves the finite lower-envelope theorem by a different Pareto recursion. The immediately preceding [S294 transfer](https://github.com/eliottcassidy2000/each-problem/commit/8aa6918c1c1a5121202fa67c1468d534abaac3fa) should therefore be read as an independent compact-cover proof plus the new explicit joint 5-adic seven-founder calculation, not priority for the general envelope.
