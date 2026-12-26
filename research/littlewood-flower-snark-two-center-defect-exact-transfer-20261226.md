# Two imperfect centers in an odd flower snark: exact distance-independent fault law

Archive pass 745/5413, index 481/raw 482: [Kind-Pasteur S116n18](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b). The source analogizes snark generation with prime factors and posits four irreducible levels. This does not define a factorization theory. The [existing correction](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/07-reflections/snark-generation.md) distinguishes ordered boundary support from arithmetic factors; the [flower strip theorem](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/boundary_support_20261020_snarks.md) gives the full 27-state proper-color transfer. Here we calculate its nearest nonzero *defect* sector, with both actual center names and their local types.

## Exact count

Take the standard flower J_k, k odd≥3, with k claw centers and three ordered strand leaves per center, two strands interchanged at the closure. J_k for k≥5 is the usual flower snark; J3 is the small triangle-bearing precursor. Color every edge with one of three named colors. At **every leaf** require the three incident colors distinct, but at a center permit repeated colors, recording:
- P: all three different (proper),
- A: all three equal,
- B: exactly two equal.

Fix **any two distinct marked centers** i,j. Require all others proper. Then the exact counts according to the types of the two centers are
```
               j:A          j:B
i:A              0          3·2^(k−1)
i:B          3·2^(k−1)      3·2^(k+1).
```
In particular they do not depend on cyclic separation or on whether the marked centers are adjacent. The number of named colorings with exactly these two improper centers is 9·2^k. Summing over pairs gives 9 binom(k,2)2^k. Under the uniform distribution in the two-fault sector: the two centers are a uniform unordered pair; conditional on their positions, the two orderings of mixed type have probabilities 1/6 each, and double-B has probability 2/3. Double-A is impossible.

The minimum number of improper vertices in an arbitrary edge coloring of J_k is precisely two. Indeed identify the three colors with the three nonzero elements of F₂². At each proper cubic vertex the incident sum is zero; at any improper vertex it is nonzero. The sum of vertex charges across a closed graph is zero because each edge is counted twice. An exactly one-fault color assignment is therefore impossible. No zero-fault assignment exists on odd twisted flowers, by the ordinary transfer; the positive table exhibits two faults even restricted to centers. This statement concerns number of improper vertices, not an asserted equivalence of all definitions of snark resistance or graph irreducibility.

## All-length proof from a six-case transfer certificate

Use words x,y in {0,1,2}³ of incoming/outgoing strand colors. Let T,A,B be the 27×27 zero-one matrices: all coordinates must satisfy x_l≠y_l, and the number of distinct omitted colors 3−x_l−y_l is respectively 3,1,2. Every choice of x,y forces every spoke color, so no additional multiplicity is needed. T is the previous proper transfer, A and B new defect transfer types. Let R exchange the last two coordinates. Each matrix is symmetric and commutes with R (simultaneously permute both words).

If r and s are the numbers of proper modules on the two open arcs between marked centers, r+s=k−2 is odd. By the trace of a twisted product, the required number for U,V∈{A,B} is
```
F_(U,V)(r,s)=tr(R U T^r V T^s).
```
This is symmetric under interchanging U,V and r,s by cyclic trace and commutation with R. For the prior T graph 2K3 disjoint_union 3C6 disjoint_union 3 isolated, eigenvalues lie in {0,±1,±2}. Hence the exact matrix identity T^5=5T^3−4T holds, and for h≥1,
```
T^(h+4)=5T^(h+2)−4T^h.
```
Thus any of the four trace functions obeys the same 2-step recurrence in either positive argument. The candidate formula is
```
(F_AA,F_AB,F_BA,F_BB) = 2^(r+s) (0,6,6,24).
```
It obeys the recurrence, since the factor of four per two steps is a root of z²−5z+4=0. It suffices to test r even with initial cases 0,2,4 and s odd with initial cases 1,3. We retain r=0 separately: T⁰ contains the constant-word states that vanish in positive powers. The literal integer table is
```
r,s     AA      AB      BA      BB
0,1      0      12      12      48
0,3      0      48      48     192
2,1      0      48      48     192
2,3      0     192     192     768
4,1      0     192     192     768
4,3      0     768     768    3072
```
Generate each row directly from the word predicates above. Recurrence induction in each positive argument, with 0 separate and the transpose/cyclic symmetry for odd r, proves the formula for all r+s odd. This is an exact small-matrix certificate, not an asymptotic fit.

The global generating polynomial for the number of bad centers is
```
Z_k(t) = tr(R (T+t(A+B))^k).
```
Its constant and linear coefficients vanish, coefficient of t² is 9 binom(k,2)2^k. As additional diagnostics, the start of Z_5 and Z_7 is
```
Z_5(t) = 2880t² + 5760t³ + 12840t⁴ + 9300t⁵,
Z_7(t) = 24192t² + 77280t³ + 308448t⁴ + 564144t⁵
             + 702072t⁶ + 388500t⁷.
```
All coefficients are counts of named edge colors with every leaf proper. The min two-fault term is quadratic in k although the fixed obstruction is local; its positional independence is not implied by the zero Tait count alone.

## Reproducible integer replay

Enumerate all 27 triple words in base 3. For c=1,2,3 set M_c(x,y)=1 iff x and y differ at every coordinate and |{3−x_l−y_l}|=c; zero otherwise. Take A=M_1,B=M_2,T=M_3. Multiply integer matrices by ordinary sums of products. Twisted trace of X is Σ_x X[x,swap_last_two(x)]. For every odd k=3,5,...,31 and every r=0,...,k−2, compare the four twisted traces to the formula. 960 exact comparisons pass. The six seed rows above suffice for the theorem independent of the larger replay. Compute polynomial counts by recurrence X_(m+1,j)=X_(m,j)T+X_(m,j−1)(A+B), X_(0,0)=I, assigning nonexistent coefficients zero.

Three historical lenses:
* [Flower strips and exact rooted reductions](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/boundary_support_20261020_snarks.md) supplies the proper transfer and distinguishes Boolean support from extension multiplicity. The extra two matrices reveal multiplicities immediately beyond its zero sector.
* [Kempe-certified seven-pole and Petersen reductions](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/blue_quotient_20261020b/snarks.md) retains explicit color charges on the boundary rather than assigning arithmetic primes to graphs.
* [Pythagorean polarization and the geometric snark audit](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/graph_pythagorean_20261018_graph_audit.md) warns that equal zero overlap is not equal length, angle or nonzero multiplicity. Here pair defects have an exact count and two distinct local types.

Peer bridge: the [octagon pentagon register following our heptagon theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798283105685609) also keeps a local constraint violation with a global boundary-zero law; the present F₂² vertex-charge sum is a different, literal coloring condition. Can the three-defect sector retain distances (or another joint color-charge correlation), where all two-center counts have lost them? No inference about prime gaps or a general snark-factorization law.
