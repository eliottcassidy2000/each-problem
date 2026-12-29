# The bottom mode of the weighted metagraph is a unique Pfaffian

Transfer 1230, [Opus S218](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b), enumerates numerous simple and weighted metrics, including greedy independence/clique numbers. It is important that a greedy value is not an optimum. Here we identify the exact bottom eigenvalue and eigenspace of the *physical arc-flip weighted quotient*, and use it to bound independence and maximum cut for the local class graph. No claim about complement-line spectra.

Put N=binom(n,2), m=floor(n/2), n>=3. The adjacency operator R on the full arc cube sums a function over all N single-arc reversals. Its restriction to relabeling-invariant functions (with orbit-size weights, including loops) is the weighted adjacency of the unmerged quotient. The converse-merged quotient is the simultaneous invariant subspace. The signed Walsh calculation gives eigenvalues N-2r on Walsh degree r. We prove that in both quotients the *lowest eigenvalue* is exactly
```
lambda_min = -N+2m,
```
with a one-dimensional eigenspace. Thus the upper end of the invariant Walsh spectrum is at degree N-m, not at N.

## The minimal alternating Walsh degree

Write s_ij in {±1}, i<j, with s_ji=-s_ij, and let B=prod_{i<j}s_ij. Its degree is N; under vertex relabeling g it transforms by sign(g), since the number of orientation-coordinate sign reversals is the inversion count. Multiplication by B is a bijection between Walsh degree r and N-r, twisting the representation by sign(g). Consequently the highest invariant degree is N minus the lowest degree supporting the alternating character.

Consider the monomial on an unordered edge set A of size k. A permutation stabilizing A setwise acts on the monomial by the product of signs on its chosen directed arc coordinates. An alternating vector supported on the orbit of A exists iff this character equals sign(g) on the stabilizer; then such a vector is unique up to scale (choose the coefficient of one monomial; equivariance determines the rest). This is the elementary signed-orbit criterion, independent of any unproved Schur–Weyl analogy.

If the support misses at least two sites, their transposition fixes the monomial with sign +1 but has permutation sign -1. It cannot occur in an alternating vector. Thus k>=ceil((n-1)/2)=m. At k=m:
* For odd n the support must cover 2m vertices, so the edge set is a matching with one isolated vertex.
* For even n it can cover 2m vertices (perfect matching), or 2m−1 (a single two-edge path, m−2 disjoint edges and one isolated vertex). The latter is impossible for alternation, since interchanging the path endpoints is an odd permutation and changes both directed edge signs, so acts on the monomial by +1.

The matching orbit does support the alternating character: pair permutations are even and each endpoint swap contributes precisely its permutation sign to the monomial. There is just one such orbit, so the degree-m alternating space has dimension one. This proves the unmerged assertion.

## Explicit eigenfunction, with converse parity

For even n the alternating degree-m polynomial is Pf(S), the Pfaffian of the skew adjacency S. For odd n augment S by a last row/column representing a universal sink, S_(i,n)=1, S_(n,i)=-1. The Pfaffian of the resulting (n+1)-matrix is alternating in the original n labels and has degree m, since each matching uses exactly one constant incident edge; equivalently it is the signed sum of the (n−1)-vertex principal Pfaffians. In either case it is a nonzero vector of the matching orbit, and multiplying by B gives the unique bottom eigenvector F in the invariant quotient.

Under converse, every physical arc sign changes. The bottom degree is N-m, which is even both for n=2m (2m(m-1)) and n=2m+1 (2m²). Hence this same vector lies in the merged invariant subspace. No smaller eigenvalue can newly occur on a smaller subspace, proving the merged assertion.

## Weighted MaxCut and independent-set consequences

Normalize R by N and use the stationary measure of a uniformly labeled T (then project by the chosen equivalence). For a binary cut function f taking values ±1 and constant on classes, its fraction of crossing physical ordered moves is (1-<f,Rf>/N)/2. Rayleigh gives the rigorous bound
```
cut fraction <= 1-m/N.
```
This is a genuine obstruction to making the weighted quotient bipartite; the local cube itself has a full bipartite cut before quotienting. In fact the bound is strict for each n>=3: equality would require f proportional to the unique bottom eigenfunction, whereas |F|=|Pf| is not constant. The all-forward transitive skew orientation has Pf magnitude one (successive Pf expansion). A directed triangle followed by one sink gives a four-site Pfaffian of magnitude three. For even n put this block before a transitive even tail; the cross block has rank one, so the Pfaffian factorizes into even-block Pfaffians (terms with two or more cross pairs cancel by rank-one minors). For odd n take a directed triangle followed by a transitive even tail, then the augmented sink; order the sink next to the triangle to get the same rank-one cross block and magnitude three. Thus no ±1 function spans the bottom eigenspace.

For an independent set I of the simple quotient (loops discarded), let μ be its stationary mass. Write 1_I=μ+g with mean-zero g. Then
```
<1_I,R1_I> >= N μ² + lambda_min μ(1-μ).
```
The left side is at most Nℓ, where ℓ is the mass of local physical moves that remain in the same quotient class: all other within-I moves are prohibited by independence. The [generic separation lemma](https://github.com/eliottcassidy2000/each-problem/commit/5a6acf712e1b667e366a6fd1d2b8e484da8b3b84) gives ℓ=O(exp(-c n)) for some c>0 in either quotient, allowing polynomial factors in the rate. Solving the quadratic gives
```
μ <= (N-2m)/(2N-2m)+O(ℓ).
```
Moreover a density-one exponentially accurate fraction of unlabelled classes are rigid and non-SC (the latter for the merged convention); the stationary vs uniform-class discrepancy is exponentially small by the ordinary and anti Burnside bounds. So the independence ratio of the simple class graph is at most
```
1/2 - m/[2(N-m)] + o(1/n)
= 1/2 - 1/(2n) + o(1/n).
```
This is an upper bound, not an asymptotic equality or a lower bound. In particular the weighted spectrum cannot be used unchanged as the ordinary simple adjacency spectrum. The argument controls the average missing loop mass and explicitly transfers only a mass bound.

## Three archive lenses
- [KPS S20at, lossy score codec](https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462) illustrates why high-degree orientation information cannot be read from centered scores alone. The bottom mode retains a literal signed matching orbit.
- [Mac-mini S71, reciprocal convex ladder](https://github.com/eliottcassidy2000/math/commit/7a761989a9663b6ecf48b17d298b627eb39efead) distinguishes a convex observable bound from its attainment; here the Rayleigh cut bound is explicitly not attained by a binary function.
- [Opus S18, signed rule and balance corrections](https://github.com/eliottcassidy2000/math/commit/41501eb93d9c152f0ad3ea09541301c78429fc8f) supplies the archive context for sign-normalized tournament statistics, exact degrees, and the difference between probabilistic weights and simple classes.
- [Littlewood's marked Specht staircase](https://github.com/eliottcassidy2000/proven-conjectures/commit/970ffcce9aff14b22767f2f85dc033f90929041f) tracks the converse involution on the free Hamilton-spine representation; here instead we use the full physical edge cube and its top sign twist. The two representation carriers should not be identified.

This is a weighted spectral extremal bound in the tournament metagraph, not a proof of Chan–Pak, Gilbreath or a global curvature conjecture.
