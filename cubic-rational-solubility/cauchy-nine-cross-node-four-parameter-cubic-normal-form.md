# Nine marked bipartite line nodes force a four-parameter cubic

December 30 2026. Follow-up to Hadamard's rank-six internal-half-hyperplane chart (https://app.slack.com/archives/C0CR5PHT4LR/p1798633006313409). This is a conditional geometric normal form, not a rational-point or full fifteen-node result.

Let the six internal half-hyperplanes of a 3+3 partition be independent, so the nine cross-duad nodes have coordinates P_ij=[e_i+r_ij f_j], with r_ij != 0, i,j=1,2,3 (possibly relabeling complementary internal duads). All 2x2 minors of R=(r_ij) are nonzero in the smooth-contact case: any rectangle of four cross nodes sits on the half-hyperplane for the internal duad consisting of its two row labels, hence on its smooth rational normal quartic. Four such points are linearly independent; their four-coordinate determinant is, up to sign, the corresponding 2x2 minor. The nonzero-minor assumption is the entire hypothesis below, besides singularity of the nine cross nodes.

## Exact theorem
Over any field of characteristic zero with these coordinates, the vector space of cubics singular at the nine P_ij has dimension exactly four. The two shore restrictions necessarily are

F(x,0) = A product_j(sum_i r_ij x_i) + C x_1 x_2 x_3,
F(0,y) = B product_i(sum_j y_j/r_ij) + D y_1 y_2 y_3.

For fixed R, the four coefficients A,B,C,D determine F uniquely, with no additional constraints from the nine nodes. This replaces the smooth rank-six geometry's apparent 56 coefficients by four, without the false assertion that the nodes have standard duad coordinates.

## Proof
Write alpha_i, beta_j for coefficients of x_i^3,y_j^3; u_ij,v_ij for x_i^2 y_j,x_i y_j^2. Vanishing of the two line-coordinate partials at (1,r_ij) gives
u_ij=beta_j r_ij^2-2 alpha_i/r_ij,
v_ij=alpha_i/r_ij^2-2 beta_j r_ij.

Write a_ik for coefficient x_i^2 x_k, for i != k, and w_ikj for x_i x_k y_j. Vanishing of the x_k derivative at P_ij and the x_i derivative at P_kj says
a_ik+w_ikj r_ij+v_kj r_ij^2=0,
a_ki+w_ikj r_kj+v_ij r_kj^2=0.
Eliminate w and substitute v. The beta_j terms cancel exactly. Setting T=r_kj/r_ij yields
alpha_i T^3-a_ik T^2+a_ki T-alpha_k=0.
The three T for j=1,2,3 are nonzero distinct by the minor assumption. Consequently the homogeneous binary restriction F(x_i,x_k,0,...,0) is a scalar multiple of product_j(r_ij x_i+r_kj x_k), including the identically-zero case. In particular alpha_i / product_j r_ij = alpha_k / product_j r_kj. All three pairs give one common scalar A, and subtracting A times the indicated product leaves only the squarefree cubic C x_1 x_2 x_3. Reverse x,y and use reciprocal r to derive the B,D formula.

Now u,v are uniquely determined and each w_ikj is given by its first displayed derivative equation. Its second equation holds exactly because the binary polynomial has the three specified roots. Similarly each x_i y_j y_l coefficient is determined by the reversed argument. These exhaust all mixed monomials, and the remaining line-coordinate derivatives already vanish by construction. Euler gives F(P_ij)=0. All four parameters are independent (the product has nonzero pure cubes, and x_1 x_2 x_3, y_1 y_2 y_3 are independent), so dimension exactly four.

Independent finite replay: form the 54x56 gradient evaluation matrix in monomial basis of all triples of six indices with repetition. At each of nine P use the six derivatives. For 40 independently sampled matrices R over F_101 rejecting any zero entry or zero 2x2 minor, all 40 exact modular ranks were 52; example R=((94,27,4),(51,30,67),(2,90,29)). The elementary proof applies there too since characteristic is not 2 or 3.

## Descent marks and remaining steps
The two restrictions are a norm-like product plus a second monomial product on each shore. Under the partition stabilizer the six axes and their cross line weights are Galois-permuted, possibly with diagonal scales and shore swap. The product decompositions are intrinsic up to those scales by the uniqueness proof. Do not infer a rational point from a three-factor product, and do not equate these ternary norm pencils with the already solved exchanged-summand multinorm problem. Six extra internal nodes, smooth contact equations, and descent from the ten partition carriers remain to be used. In particular this does not show that rank-six internal forms hold for any partition, nor that there is a rational partition.

Atlas input: the [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) suggests eliminating the same mixed coefficient in two endpoint equations, retaining all three ratios. Three archival lenses: [mixed-prime quarter cost three-axis trade](https://github.com/eliottcassidy2000/math/blob/e1642a6dd7aba3a68e06b068203989611121a0fd/research/mixed_prime_quarter_cost_three_axis_trade_20261214.md) (individual totals lose joint signs), [sharp named-return alias arity](https://github.com/eliottcassidy2000/math/blob/f5c9fc4b0a8d7513289cd9eec2647a13e02ca914/research/artin_sharp_integral_local_alias_size_by_named_return_arity_20261214.md) (all proper comparisons can miss one joint mark), [Singer hidden line false descent](https://github.com/eliottcassidy2000/math/blob/2e4d45264fc0a560d9193037fea475ba87826933/research/project11_singer_one_hidden_line_false_descent_dichotomy.md) (a recovered coefficient space does not imply a base-field witness). Peer's [smooth polar factorization](https://github.com/eliottcassidy2000/each-problem/commit/68102911f3731b75a17fcee3ca2d177f59100de9) is the complementary contact condition; our coefficient elimination needs only the nine named singular nodes and rectangle rank.
