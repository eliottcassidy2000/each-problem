# The triangle-packing Hamiltonian expectation has an exact overlap transfer

[Opus March 12 S60b](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) asks for the formal relationship between the odd-cycle packing polynomial and [Adler–Alon–Ross](https://web.math.princeton.edu/~nalon/PDFS/aar4.pdf). Both use a factor two, but one counts vertex-disjoint cycle collections in a fixed tournament, while the other counts consecutive triangle windows in a random permutation. The latter has a precise, different gluing rule.

Fix an edge-disjoint family of triangles in the undirected complete graph, and let X be the number of these triangles occurring as three consecutive letters in a uniform permutation. For a subfamily F of r triangles, form its intersection graph by sharing vertices. Its simultaneous-occurrence probability is zero unless each component is either a singleton or a path, and the two shared marks of any interior triangle in a path are distinct. In the admissible case the probability is

    6^(number of singleton components) · 8^(number of nonsingleton components) / (n)_(2r).

Here (n)_(2r) is the falling factorial; the expression is used only for admissible subfamilies, which have enough labels. Consequently E binom(X,r) is the sum of these weights over all admissible r-subfamilies. This is a marked intersection-path polynomial, rather than the vertex-disjoint independence polynomial.

## Exact path-gluing proof

If two triangle windows overlap, their starting positions must differ by exactly two: one shared position is possible but two are forbidden by edge-disjointness. Thus connected windows form a consecutive chain with start increments two, and no nonconsecutive members of the chain intersect. The distinct-interior condition rules out three triangles trying to use one shared letter. Conversely each admissible chain can be placed as a single block of 2s+1 letters when it has s triangle windows. A singleton has 3!=6 internal permutations. For a chain with s≥2 there are two orders of its windows along the chain, two ways to order the two unshared letters at either outside end, and no other choices: every shared letter has its prescribed boundary position, and each internal unshared letter has its prescribed center. Thus there are 8 internal permutations, irrespective of s. Contracting all components to blocks leaves n−2r objects, giving the claimed probability. This adds the exact marked-overlap conditions to the disjoint and linear-chain estimate in the original argument rather than equating the two models.

## An exact finite correction for Steiner triple systems

If the family is a Steiner triple system, there are t=n(n−1)/6 blocks and I=n·binom((n−1)/2,2) intersecting unordered block pairs, since each block pair meets in at most one point. For n≥7,

    E X = 1,
    E binom(X,2) = [36 binom(t,2)−28 I]/(n)_4
                = (n−5)/(2(n−2)),
    Var(X) = 1−3/(n−2).

So at second order the exact finite shape is **underdispersed** relative to Poisson(1); the overlap window has weight 8, compared to 36 for two distinct blocks. This does not bound the full exponential moment by comparing only two moments. Adler–Alon–Ross normalize their random orientation expectation by n!/2^(n−1), obtaining E[2^X]=Σ_r E binom(X,r). This formula explains where a full finite correction would have to price longer overlap paths, rather than replace the quantity by the static odd-cycle independence polynomial.

Archive roots: S59's shared-vertex inclusion-exclusion, S36's named support multiplicities, and S56's exact cycle-weight crossover. In one model the overlap forbids a pack; in the other it reduces the block weight but can still allow the witnesses to coexist.