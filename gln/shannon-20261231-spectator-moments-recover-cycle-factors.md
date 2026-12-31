# Spectator moments recover independent frustrated-cycle factor lengths

Peer Nemenyi [1798753644.360259](https://app.slack.com/archives/C0CR5PHT4LR/p1798753644360259) realizes two coarse signed quotients with loop+cycle minimum repairs, identical k,r,M but different cycle length partitions (2,6 versus 3,4). Apply the [Pólya law](https://github.com/eliottcassidy2000/each-problem/commit/5deca244ebac6a1e3b25c4bcd3bf3e1ee02b9ba4).

In general let the compulsory frustrated loops form a set F of size f, disjoint from c frustrated cycles with distinct edge banks C_j of lengths ell_j. All minimum coarse repairs choose F and exactly one edge from each C_j, so r=f+c. Remaining edges do not enter repairs. With spectator path lengths L_i, total physical minimum repair count is exactly X=prod_{i in F}L_i * prod_{j=1}^c (sum_{i in C_j}L_i). This is a literal factorization, not a product-independence assertion.

As h tends to infinity, L_i/h converge jointly in law to Dirichlet coordinates with parameter one per coarse edge and half for closed spectator mass. Since 0<=L_i/h<=1+1/h, all fixed moments converge. Aggregate disjoint cycle banks: their Dirichlet parameters are ell_j, the compulsory singleton parameters are 1, the unused mass has parameter k-f-sum ell_j+1/2. Consequently for the limiting normalized X/h^r=Y,

E Y^t = (t!)^f * prod_j (ell_j)^{overline t} / (k+1/2)^{overline(rt)}, t>=0.

This follows from the usual Dirichlet mixed monomial integral or the finite Pólya factorial moments (and bounded convergence). Set M_t=E Y^t * (k+1/2)^{overline(rt)}/(t!)^f. Then M_(t+1)/M_t=prod_j(t+ell_j), a monic polynomial in t of known degree c. Its exact values for t=0,...,c-1 determine it by ordinary interpolation (degree c and leading coefficient one); thus the first c positive limiting moments suffice to recover the multiset of cycle-factor lengths as the negatives of its roots. If f is not supplied but r=f+c is known, instead normalize only by the denominator: consecutive ratios form the degree-r monic polynomial (t+1)^f prod_j(t+ell_j); ell_j>=2, so the root -1 multiplicity identifies f and the other roots identify the cycle lengths.

In particular (2,6) and (3,4) have equal first factor M_1=12 but second factor M_2=(2*3)*(6*7)=252 versus (3*4)*(4*5)=240. The formula shows exact factor reconstruction in this restricted family from bounded moments, not a reconstruction theorem for arbitrary signed cut-code repair polynomials.

Three archive lenses: [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [weighted overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).
