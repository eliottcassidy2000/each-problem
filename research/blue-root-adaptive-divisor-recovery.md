# After a blue root: divisor-box queries and an exact adaptive family

Follow-up to [optimal first-hit search for a blue root](https://github.com/eliottcassidy2000/each-problem/commit/d8399c05e0f1ef6e3c07d0f5a01feda49f8af8a6). Work first on the full arithmetic divisor grid; the physical occurrence argument below applies to the odd orders used for the new examples.

Translate the known blue root to 0. Put N=n/b with b=1 for n odd and 2 for n even. Every other root test at offset k returns blue exactly when h=N/r divides k. Factor N into prime powers. In exponent coordinates, this is a principal lower-orthant test on the possible h vectors. Conversely every such threshold vector can be tested by the offset with those exponents; the all-maximum offset is useless and all others are legal. If n is even, the restriction r odd fixes the 2-coordinate, which can be held at its maximal value in all tests; the free widths are one plus the odd-prime exponent caps of N.

## Fixed optimum on a full grid

Exactly sum_i a_i further nonadaptive reads are needed when the free prime exponent caps are a_i. For each coordinate i and adjacent values j,j+1, compare two candidates with those values and all other coordinates maximal. Only a threshold with i-coordinate j and others maximal separates them. These required thresholds are distinct and suffice by reading all the individual coordinate cuts. Coordinate binary search gives the general adaptive upper bound sum_i ceil(log2(a_i+1)); mere counting gives ceil(log2 product_i(a_i+1)) as an adaptive lower bound.

## Adaptive optimum for two widths just beyond powers of two

When the two free widths are 2^s+1 and 2^t+1 with s,t≥1 and (s,t)≠(1,1), the exact worst case is s+t+1. It is one smaller than separately optimal binary searches. For (s,t)=(1,1) the exact count is four: the information lower bound is already four, and independent search suffices.

The base 3×5 has the following depth-four tree. A string ab at an internal node tests x≤a and y≤b. Its left/right children are yes/no. At a leaf ab means the identified values x=a,y=b.
```
[13,
 [03,[01,[00,00,01],[02,02,03]],[11,[10,10,11],[12,12,13]]],
 [22,[20,20,[21,21,22]],[14,[04,04,14],[23,23,24]]]]
```
It is verified directly by routing the 15 grid points. For 5×5, split the first coordinate into 3 and 2 values and use at most four more reads in either branch (the 3×5 tree or separate searches on 2×5). This gives five. To extend a width from 2^(t−1)+1 to 2^t+1, cut off a dyadic block of width 2^(t−1) with one coordinate threshold; independent binary search on the dyadic branch uses at most s+t more, and induction handles the remaining shifted block of width 2^(t−1)+1 within the same budget. Thresholds remain legal on shifted boxes. For both exponents ≥2 start at 5×5 and extend each axis in turn; with one exponent equal to 1 start from 3×5. Counting candidates gives optimality since 2^(s+t)<(2^s+1)(2^t+1)≤2^(s+t+1) in precisely these nonexceptional cases.

For actual odd order n≥35 all stabilizer divisors occur with root0 blue. In the predecessor notation the main count for rotation order at least r is 2^((D/r+F)/2). Each strictly greater allowed rotation order is at least 3r, and its term is smaller by a factor at least 2^(D/(3r))≥2^((n−3)/6)>n. There are at most n proper divisors to subtract, so exact order r has positive count by the union bound. In particular at n=p²q⁴ for distinct odd primes the 3×5 grid is physical: six fixed further reads, five separately adaptive, and four optimally adaptive. For n with two odd-prime exponent caps 2^s,2^t this realizes the whole stated family. The result does not address identifying unmarked tournament classes, noise, or the optimal decision tree on arbitrary higher-dimensional divisor grids.

Three archive lenses: [prime-layer phase cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) separate independently charged primes from a common query; [rooted cycle contact code](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) retains the root before comparing signs; [leg/apex binomial carriers](https://github.com/eliottcassidy2000/math/commit/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5) illustrate why the physical query shape matters. The [coherence-vs-cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) explicitly distinguishes independently cheapest cuts from simultaneously compatible cuts; here the joint cut is provably one read better.
