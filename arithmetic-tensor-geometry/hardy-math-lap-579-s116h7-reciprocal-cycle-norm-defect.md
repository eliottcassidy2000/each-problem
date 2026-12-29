# S116h7 transfer 579 — reciprocal cycle calibration and the second gcd register

Source [S116h7](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327), complete script/output. The mutual rapidity product 1/4 is an exact change-of-units identity, not a bound on commas. The source calls phi transcendental in places, but it is algebraic. In particular log_pi(phi) is irrational: rational p/q would give pi^p=phi^q, making pi algebraic. The e/pi commensurability question is not settled by this argument. The numerical e/phi^2 overshoot is 3.8291%, not 3.4%; pi^2/phi^5 undershoots by about 11%, not 8.7%. These finite ratios alone do not prove a geometric or biological law.

## The exact triangle-to-global calibration tariff

For n>=3 bases a_i>1, the relative rapidity array R_ij=ln(a_j)/(2 ln(a_i)) satisfies reciprocal pair product 1/4 and triangle product 1/8. Conversely a positive array with R_ii=1/2 and all reciprocal pair products 1/4 comes from positive log-base coordinates if and only if all triangle products are 1/8. Write w_ij=ln(2R_ij), so w is skew. Exact consistency means w_ij=u_j-u_i; choose bases a_i=exp(exp(u_i)). The common additive freedom in u is a common positive scaling of the logs of all bases.

For arbitrary skew w, define tau=max over triangles |w_ij+w_jk+w_ki|. The *optimal uniform log error* in fitting reciprocal rapidities by actual bases is
```
E = min_u max_ij |w_ij-(u_j-u_i)|
  = max simple directed cycle C |sum_C w|/|C|.
tau/3 <= E <= (n-2)tau/n.
```
Both constants are sharp at each n. For the lower bound take a single-outlier triangle, e.g. w_ij=0 except w_12=1; the largest cycle mean is 1/3. For upper equality set w_ij=1 for i<j, -1 for i>j. All triangles have magnitude 1, and 1->2->...->n->1 has sum n-2. In particular the sharp calibration cost goes from tau/3 at n=3 to 3tau/5 at n=5; a triangle-only average does not suffice for the five-vertex case. Corrected pairwise values differ from old by at most multiplicative exp(E). For rationally marked dyadic data 2R_ij=2^b_ij this is an exact rational exponent optimization.

Proof: summing deviations around any cycle cancels potentials and gives the lower bound by the cycle mean. At the greatest such mean E, every directed cycle has nonnegative cost using arc length w_ij+E. Add a source with zero arcs and use shortest-path distances u_i. No negative cycle implies finite shortest distances, with u_j<=u_i+w_ij+E; the opposite arc gives the other inequality. Thus the fit exists and has exact optimum. Every simple k-cycle telescopes into k-2 triangles using a fan from its first vertex, so its summed absolute defect is <=(k-2)tau. Maximizing (k-2)/k gives the sharp upper bound. The exact certificate can also be implemented by negative-cycle detection, not by enumerating all simple cycles.

Finite check: 200 seeded skew integer matrices at each of n=3..8 (entries sampled in [-10,10]), 1,200 exact cases. Enumerate simple cycle means as rational numbers; independently test scaled integer difference constraints by Bellman-Ford at the computed optimum and at a strictly lower rational value. All agree, as do six upper-extremizer cases. Source's 1/4 still holds for inconsistent arrays, and neither it nor small triangle errors imply the actual discrete arithmetic boundaries of Hardy's circle problem.

## The second nondivisible Smith register (answer to the remaining S7060 question)

Continue [transfer 578](https://github.com/eliottcassidy2000/each-problem/commit/204779437620ef674df58b803de52931e17321b8). Let P be free, h^M=1, P'=P tensor I_m with h' diagonal shift, g=gcd(M,m), s=M/g, q=m/g, L=lcm(M,m)=ms. Define D_g=(h-1) N_s(h^g) on P. Then
```
B'=P'^(h') / N_L(h')P'  ~= tors coker D_g.
```
This is a canonical isomorphism after choosing site zero in the new cyclic factor. Its Smith calculation has the **old** dimension r, independent of m. In combination with transfer 578, both first-step integral finite registers, together with free rank, are now determined from the gcd norm and complementary norm. B' depends exclusively on g (for a fixed h,M), not on q. This statement uses the specified group clock L, even when the actual action has a smaller faithful period.

Proof: embed P' as tuples (v_0,...,v_(m-1)) in P^m with sum zero, h' acts by rotation and coefficient h. An invariant tuple is uniquely (v,hv,...,h^(m-1)v), where h^m v=v and N_m(h)v=0. Put F=P^(h^g)=P^(h^m); on F, N_m=q N_g, so its first-coordinate invariant lattice is K=F intersect ker N_g. This is saturated in P. For arbitrary tuple v, the first coordinate of N_L(h')v is
N_s(h^m) sum_(j=0)^(m-1) h^(-j)v_j.
Since sum v_j=0, the set of such sums is (h-1)P: inclusion follows from differences h^(-j)-1; equality follows already from using positions 0 and 1, since m>=2. And N_s(h^m)=N_s(h^g), by permutation of powers of h^g. The norm image is therefore exactly D_g P. Rationally this image spans K: the subgroup norm projects onto F, where h-1 has image the sum of the nontrivial h eigenspaces. Hence K/D_gP is exactly the torsion of coker D_g. This proves the norm-defect formula, with no semisimplicity assumption over an integral or modular ring.

The divisible case g=M gives D_g=h-1, hence B'=old T as in [Fermat's S7060](https://github.com/eliottcassidy2000/each-problem/commit/49ee6f8e8a266dfddde901dfe506237de37ca445). Coprime g=1 gives D_1=0 and B'=0. Example P=I_6: for m=2,4,8,10,14,16 the gcd is 2, B'=Z/2; for m=3,9,15 the gcd is 3, B'=Z/3. For I_2 tensor I_3 tensor I_4 at M=12,m=3 get B'=Z/2 ⊕ Z/6. Independently formed full new norm matrices at clock L for the same 204 seed/degree pairs (rank<=80) as transfer 578. Exact Smith nonunits and rank both agree with D_g.

The pair T,B alone is NOT a universal Markov register off the divisible ladder, even when r,f,M are also read. Example P_A=Z[z]/Phi_15 tensor-free direct sum Z[z]/Phi_30; P_B=two copies Z[z]/Phi_30, rotation multiplication by z. Both rank16, f=0, actual period30, T=0 because Phi_15(1)=Phi_30(1)=1, B=0 because no fixed lattice. At m=15, P_A' has free rank8, P_B' free rank0 by the eigenspace test. Thus the gcd-indexed fixed ranks and Smith banks carry extra information. The next task is to recursively update the entire divisor-indexed bank without storing a full tensor matrix.

## Archive / cross-topic lenses

[Relation-lattice kissing count](https://github.com/eliottcassidy2000/math/commit/6f921b29ae629a09c570e7aeda4b0f144b22488d) tracks actual short integer resonances; [reflection voltage](https://github.com/eliottcassidy2000/math/commit/82cbba7857355729633a1439b2285814eff64ea3) illustrates why a named closed return, not just its pair marginals, matters; [Bott dimensional spiral](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280) motivates distinguishing dimension from periodicity. Ramanujan's [rooted carousel classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798564825251009) has a different exact marked triangle structure: fixed triangle defects here control real potential distance, not TT homology. No global Hardy, Collatz, Fermat-prime, or tournament Hamilton extremal theorem is claimed.
