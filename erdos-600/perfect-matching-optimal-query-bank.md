# The full Smith law gives a smallest fixed bank of physical matching queries

For every k, precisely N=binom(2k−1,k−1) fixed perfect-matching queries are necessary and sufficient to recover the parities of arbitrary signed weights on the balanced splits of 2k labels. This holds at the sharp k binary digits per query. In particular one can drop all but 35 of the 105 full matching queries at eight marks. This budget is for recovering the entire signed-weight vector modulo two, not for recovering a single named bit or for binary-only histograms.

## Greedy selection uses only a binary incidence rule

Fix the orientation mark r. On the remaining n=2k−1 labels use the ballot monomials from the [full Smith filtration](https://github.com/eliottcassidy2000/math/blob/7118ac759ca964eedf2ed4fa53c55ada4cc4d8f3/research/balanced_split_matching_full_smith_and_slice_degree.md): index columns by sets B={b₁<⋯<bⱼ} with bᵢ≥2i and j≤k−1. For a matching M and column B, place a binary 1 precisely when all labels of B lie in distinct matching edges and none lies in the edge through r. Greedily retain the first matching whose binary row increases rank. Stop at N.

To prove the rule, let U be the integer evaluation matrix of the monomial columns on oriented splits. By the ballot argument U has odd determinant. The entry of R U counts transversals containing the marked r and every element of B. It is zero if the conditions conflict, otherwise a power of two, and is divisible by D_B=2^(k−1−|B|). After dividing that column by D_B, the new entry is odd exactly by the stated binary rule. In Smith terms the full row lattice of R has index ∏_B D_B, by the full filtration and ballot counts. Multiplying by U does not change its 2-adic index; dividing the columns by D_B cancels that index completely. Thus the greedy binary test finds N pivot rows. Their normalized square matrix has odd determinant.

From the retained queries modulo 2^k, invert that normalized square matrix modulo 2^k, divide the resulting coordinates by the corresponding D_B, and apply U to recover the histogram modulo two. No additional physical queries or extra input precision are needed. For target precision 2^t, use the same bank and k+t−1 digits.

## Lower bound

With fewer than N queries, the integer query matrix has a nontrivial rational kernel. Clear denominators and divide by the gcd of the coordinates, giving a kernel vector with at least one odd coordinate. The zero histogram and this signed histogram produce identical exact readings and different parities. Thus fewer fixed reads cannot work even at infinite precision. The same argument defeats a deterministic adaptive strategy with fewer queries in the worst case: follow its all-zero transcript and construct the kernel vector for that particular branch.
