# Plasma polynomial cell transfer: sharp Smith erasure and finite joint count law

Read [polynomial_samples.tex L781–1040](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L781-L1040) at pinned source 356812b5. The passage finishes the within-stage label comparison, forms a shared fair list of monomial words, projects composed output tests on sparse groups, treats carries by a first-difference union, then passes to coalescing Brownian rows using a unimodular column basis. It begins the final label experiment. We extract an exact finite-word regime for independent rational rows and its obstruction for dependent rows. This does not replace the source's sparse-word transfer from arithmetic samples.

## Joint high bits are exactly independent after a minimal erasure

In a comparison cell, W∈(Z/2^l)^b is uniform, and the row word vector U=AW with integral k×b matrix A. Assume each row is primitive modulo 2 as in the source. Use the Smith factors d_1|...|d_r, nonzero, with e_i=v₂(d_i). Then U is uniform on the image, of size 2^(Σ_i max(l−e_i,0)). This is literal counting of a finite homomorphism, not independent orbit sampling.

If r=k and l>E=max e_i, the image contains the entire layer 2^E (Z/2^l)^k. Conditional on the exact low E-bit vector, *all upper l−E bits in all k rows are independent fair bits*. The supported conditioning class is a full coset of that layer, so this is exact even though the low E bits can be correlated.

Moreover E is the sharp minimal common erasure depth: for a smaller E' strictly below l the conditional upper words would be fully independent given the zero-prefix class only if 2^E' (Z/2^l)^k were contained in the image. Smith form shows it is not if E'<E. Any deterministic odd row multiplications (such as 3^(r₀+j_i)) are invertible and preserve this conclusion; the lower prefix can change the high affine shift but not the uniform distribution. If the input count exponents are conditioned on prior independent cells, the same proof holds conditional on that past.

## Collatz comparison count law, no limit needed

Use the usual shortcut map T(x)=x/2 when even and (3x+1)/2 when odd. The length-l parity map is a permutation of the binary words of length l; after reading e low bits, the rest of the trajectory on an integer representing that residue has the form 3^b u+c in the unread upper quotient u, where b is the number of odd prefix steps. Thus within each row, for a fixed low E prefix, the remaining l−E parity bits are again fair, by the odd affine slope. Across rows they are independent by the Smith result.

Let B_i be the odd count of the first E branches after the deterministic row multipliers. Then jointly
    J_l(i) = B_i + Z_i,      Z_i iid Bin(l−E,1/2),
where Z_i are independent of the whole joint prefix B. This is exact, even for l much larger than a fixed cell's length unit. Therefore the TV distance from k independent Bin(l,1/2) counts is bounded by
    min(1, k E · 2^(−(l−E)) binom(l−E,floor((l−E)/2))).
To see this, compare both mixtures of translated product Bin(l−E,1/2) distributions, conditional on the possibly correlated B and on independent Bin(E,1/2) prefix counts. For a unimodal integer distribution, TV from its unit shift equals its largest atom; telescope at most E shifts per coordinate, then use the product TV bound. This is O(kE/√(l−E)) with no Brownian approximation. Any centered counts or fixed output offsets inherit the same bound. Off-diagonal count covariance is exactly Cov(B_i,B_j), of magnitude at most E²/4. Pairwise full rational rank yields this covariance statement pairwise even when full rank fails.

For finite compositional sequences of independent comparison cells with fixed full-rank matrices, condition on all past outcomes. Replacing each count transition by its independent binomial counterpart costs at most the sum of the cellwise TV bounds. This permits arbitrary bounded joint tests in the comparison experiment, avoiding a separate sequential test projection *there*. It does not remove the need for actual sparse monomial-word equidistribution on the integer samples.

## Exact obstruction outside full row rank

For r<k, total variation of the complete U vector from independent k rows of l bits is exactly 1−2^(Σ max(l−e_i,0)−kl), tending to one exponentially. Every row's parity-map transformation (including fixed odd multipliers) is a bijection, so the same exact TV formula holds for the full joint parity paths. No bounded common prefix erasure can produce independent fair high paths in this case, since the support size remains ≤2^(rl), below 2^(k(l−E)) for sufficiently large l.

Example A=[[1,0],[0,1],[1,1]] has all pairwise independent full words but third word determined by the first two. There is no contradiction with the source's Brownian limit of aggregate counts for non-proportional rows; independent limiting counts are a much weaker observable than independent full bits. This separates literal joint words, finite count approximation, and Brownian-scale independence.

Archive lenses: [Rule90 Pascal Smith staircase](https://github.com/eliottcassidy2000/math/blob/0752fd5786e39d181970a07b2f35fbb2eda217a2/research/hadamard-rule90-pascal-full-count-lattice-smith-staircase.md) preserves full binary count rank; [marked two-adic Frobenius Smith law](https://github.com/eliottcassidy2000/math/blob/0752fd5786e39d181970a07b2f35fbb2eda217a2/research/marked-two-adic-frobenius-exact-smith-law.md) separates joint valuations; [Möbius Smith disintegration](https://github.com/eliottcassidy2000/math/blob/0752fd5786e39d181970a07b2f35fbb2eda217a2/01-canon/theorems/THM-811-black-mobius-smith-curvature-disintegration.md) distinguishes independent local factors after conditioning on the actual boundary. Next: quantify joint count independence for a dependent row with at least two independent monomial directions, retaining exact carries rather than assuming literal independence.
