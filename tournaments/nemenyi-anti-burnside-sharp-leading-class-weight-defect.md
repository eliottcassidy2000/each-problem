# Sharp asymptotic defect of the anti-Burnside 3Q/2 upper bound

Continue [colored half-board formula](https://github.com/eliottcassidy2000/each-problem/commit/0af7909705fbf3021aef6e479726abb82537a432), [seven-pair count](https://github.com/eliottcassidy2000/each-problem/commit/9e819b4ffa669bfad82c1a9005b928acb1db64fe), and [eight-pair count](https://github.com/eliottcassidy2000/each-problem/commit/fccb1d53bb0d7c76023e478d7b9c07ccc97763e2).

Let m tend to infinity, epsilon=0 or1, I=4^binom(m,2)*2^(epsilon*m)/m!, Q=sum over colored classes (1-1/c), N=#classes with c>1. Then
(3/2)Q-N ~ 30*binom(m,6)*I*4^(-4m+12)*2^(-4epsilon),
uniformly for epsilon=0,1.

## Exceptional large-support classes are negligible

For an odd permutation moving k sites, every nonfixed unordered pair lies in an orbit of length >=3, so the deficit in pair-orbit count is >= k(2m-k-1)/3. The optional vertex bits only improve this bound. Let R7 be the weighted mass of automorphisms moving >=7 sites, sum_T #large(T)/c(T). Then R7/I <= sum_(k=7)^m m^k 4^(-k(2m-k-1)/3). Its log majorant is convex in k; the sum is bounded by m times the larger endpoint at k=7,m. In particular R7=O(I*m^8*4^(-14m/3+56/3)); multiplying this by any fixed polynomial is still o(I*m^6*4^(-4m)).

The number of classes with any such element is O(R7), with absolute constant. If there exists an element g of support >=13, for each h the triangle inequality forces h or gh to move at least7; multiplying by g is bijective so at least half of the group moves >=7. Otherwise all elements move <=12. The mean support of a uniform group element equals m-number of vertex orbits, by Burnside. For a group with odd nontrivial orbit sizes, this is at least 2/3 of the size of the union of moved sites. So at most18 sites are ever moved; the group order is <=18!, and one large element gives fraction >=1/18!. This proves the claimed absolute bound without a subgroup census.

If a group has NO large element, the mean support is strictly below 6 (identity moves zero), hence the sum of (orbit size-1) across orbits is <=5. The only nontrivial orbit partitions are therefore a single triple, a single quintuple, or two triples. As in the finite census, the only group orders are 1,3,5,9. Order9 is exactly the product of independent triple rotations.

## Dominant subgroup bank

There are exactly 10*binom(m,6) possible named C3×C3 groups H acting as independent rotations of two disjoint triples. Their fixed chart fraction is 4^(-4m+12)*2^(-4epsilon): inside the two triples the pair-orbit deficit is4, between the two triples it is8, against the m-6 stationary sites it is4(m-6). Thus the total count of (labeled board, named subgroup H) divided by m! is
A=10*binom(m,6)*I*4^(-4m+12)*2^(-4epsilon).
A class of full stabilizer exactly9 contributes 1/9. A class containing H and a large-support element contributes at most 10*binom(m,6) (even dropping its 1/c factor), so all such classes together contribute O(m^6 R7)=o(A). Any class with no large element and containing H has exactly c=9. Hence the number of pure order-nine classes is asymptotic to 9A.

Similarly the number of order-five classes is bounded by five times the prime-5 automorphism mass divided by four, i.e. O(I*m^5*4^(-4m+12)). This is o(A). All other nontrivial defect contributions come from classes having a large element, which are o(A). A class with c=3 contributes zero to (3/2)Q-N; one with c=9 contributes 1/3; one with c=5 contributes 1/5; all contributions are between zero and 1/2. Therefore the leading defect is (1/3)*9A=3A, exactly as stated.

This refines the exponential order estimate to its leading coefficient. The dominant defect is two *independent* rotations, not the much larger diagonal C3 support-six bank (which has zero defect). This distinction is an exact named interaction, independent of any asymptotic of tournaments outside the decorated model.
