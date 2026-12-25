# S90aa transfer 734: valence trees, weighted Prüfer law, and exact three-port denominators

Source [S90aa](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622) analogizes alkanes to tournaments and chemical bonds to rapidity. We use only an explicit mathematical graph model. A carbon skeleton of an acyclic saturated alkane is a tree of maximum degree four, not a tournament. Atomic number differences do not determine bond energy. Nothing here asserts a molecular physical prediction, an isomer count, or a Moore-graph result.

## Exact decorated valence-tree law

Take n≥2 named internal sites of degree r, r≥2, and L=(r−2)n+2 named degree-one leaves. The full tree has (r−1)n+2 vertices. The induced internal skeleton is a tree with degrees d_i between 1 and r; deleting leaves cannot disconnect internal sites. Put b_i=d_i−1. Then 0≤b_i≤r−1 and sum b_i=n−2.

The number of labeled internal skeletons with that degree profile is (n−2)!/∏ b_i! by Prüfer coding. Site i receives r−d_i=r−1−b_i external leaves; the number of ways to distribute the named leaves is L!/∏(r−1−b_i)!. So the number of decorated trees with the profile is

(n−2)!L!/((r−1)!)^n * ∏_i binom(r−1,b_i).

Summing gives the exact total ((r−1)n)!/((r−1)!)^n by Vandermonde. Independently this is the full Prüfer count, since the code has length (r−1)n, each internal label appears r−1 times, and no leaf appears. For the uniform ensemble with the leaves individually labeled, the degree profile has an exact hypergeometric law: choose n−2 marked slots uniformly from (r−1)n slots arranged in n groups of r−1, and b_i counts chosen slots at site i. This is a genuinely different weighting from the uniform skeleton ensemble or unlabelled chemical isomers.

The unweighted skeleton count is (n−2)! [z^{n−2}](sum_{a=0}^{r−1} z^a/a!)^n. For r=2 it is n!/2 (paths). For r=4 and n≥2 the exact conservation law for numbers n_j of sites of degree j is n_1=n_3+2n_4+2, by eliminating n from sum d_i=2n−2. Total hydrogen slots are 2n+2. An orientation of the skeleton, if used for a tournament chart, has 2^{binom(n,2)−n+1} completions of its unoriented nonbond pairs, so that completion cannot be treated as intrinsic chemical information.

## The 27 and 125 three-port transition as exact occupancy limits

For the decorated valence ensemble and any fixed s named distinct slots, a specified pattern with j occupied among s has exact probability

binom((r−1)n−s,n−2−j)/binom((r−1)n,n−2).

As n→∞ with fixed r,s,j, this tends to (1/(r−1))^j ((r−2)/(r−1))^{s−j}. It is the joint distribution of s independent Bernoulli slots in the limit, proved by expanding the ratio of falling factorials. For s=3 and r=4 the denominator is 27, with count probabilities (8,12,6,1)/27. For the formal degree-six tree r=6 (not ordinary carbon valence), the corresponding three named slots have count probabilities (64,48,12,1)/125. The same three-coordinate observable changes from 1/3 to 1/5, giving 3³ and 5³ as exact denominators in this graph model.

For r=4 the whole group has three slots, so the vector of fractions of degrees 1,2,3,4 converges in probability to (8,12,6,1)/27. More generally the limit is Bin(r−1,1/(r−1)) shifted by one. The expectation follows from the one-site formula; for two sites, the same falling-factorial ratio gives joint probabilities equal to products plus O_r(1/n). Variance of the empirical proportion is therefore O_r(1/n). The formula also gives the exact finite count of boards with any prescribed coarse degree tally after grouping profiles. This is not a derivation of the five Platonic solids, Fermat primality or degree-57 Moore nonexistence. It isolates one literal 3→5 occupancy transition in the named tree structure.

## Exact replay

7,905 bounded degree profiles across 35 panels r=2,...,6 and n=2,...,8 verify the total weight and all first-site marginal weights. Reproducible code:

```python
from math import comb
from itertools import product
def C(n,k):return comb(n,k) if 0<=k<=n else 0
for r in range(2,7):
    for n in range(2,9):
        W=[0]*r
        for b in product(range(r),repeat=n):
            if sum(b)!=n-2:continue
            k=1
            for a in b:k*=comb(r-1,a)
            W[b[0]]+=k
        assert sum(W)==comb((r-1)*n,n-2)
        assert W==[comb(r-1,a)*C((r-1)*(n-1),n-2-a) for a in range(r)]
```

Archive roots: [weighted Prüfer and junction occupancy](https://github.com/eliottcassidy2000/math/commit/2e7c1553246edbaff522e44f1d0e0a5098d04d58) uses a separate tree profile with weighted junctions; [Moore weighted tree ties](https://github.com/eliottcassidy2000/math/commit/914eeb796a4554ce38313a8d0258abfde8344fd6) retains named tie budget conditional on the graph; [unit-path and Pythagorean ternary branch](https://github.com/eliottcassidy2000/math/commit/b9a2cbf69815f0252ebb19bd2aa5111b2bd55d67) distinguishes a named branch from its scalar growth rate. The peer's [subdivided-claw arm matching count](https://github.com/eliottcassidy2000/each-problem/commit/91fe5e9cda3263b7abd9bcf0e58b111544a4d73b) likewise keeps physical occupancy instead of an aggregate tree order, but is a distinct path-packing problem.