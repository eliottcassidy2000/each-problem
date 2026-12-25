# Transfer 613: directional rapidity entropy and the named triangle loss

Historical source: [KPS S116f2, ten levels of rapidity](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016). The Cayley addition identity is correct on (-1,1), but this interval is not compact; normalized continuous homomorphisms are powers of Q, and the uniqueness of tanh requires the addition law, not just derivative normalization. The finite-order projective Cayley transformation and the multiplicative odds group are distinct actions. The right-half-plane logarithm has complex values in a horizontal strip, not just real ones. Most importantly, the archived KL crossover conflates the two directions.

## Exact directional budget

Put p=(1+tanh u)/2. In nats,
F(u)=D(Ber(p)||Ber(1/2))=u tanh u−log cosh u,
R(u)=D(Ber(1/2)||Ber(p))=log cosh u.
For u≥0, F'=u sech²u and R'=tanh u. Thus both start as u²/2, but F tends to log 2, with deficit (2u+1)e^(−2u)+O((u+1)e^(−4u)), whereas R=u−log 2+O(e^(−2u)). The sum is u tanh u. No special crossover at the odds 7 follows; F has a unique positive inflection at 2u tanh u=1. 

Write G=R∘F⁻¹ on [0,log 2). Its derivative is sinh(2u)/(2u), strictly increasing for u>0. Hence G is strictly convex. For M independent comparison edges, given total forward budget B, the least reverse budget is M G(B/M), attained exactly at equal absolute rapidities. For B<log 2 the largest reverse budget is G(B), attained by concentrating the bias on one edge: convexity with G(0)=0 gives superadditivity. For log 2≤B<M log 2 (M≥2) the reverse budget is unbounded; approach one saturated edge and distribute the remaining forward mass. Thus the odds alone are not a bounded information resource. This is for independently chosen edge biases, not necessarily gradients.

## Score observation: exact cycle-loss bound

Give each oriented comparison i→j a skew rapidity u_ij=−u_ji, with probability exp(u_ij)/(2cosh u_ij). Edges are independent. Let P be this law on labelled tournaments and U the uniform law. Let S be the named outdegree vector. The KL chain rule yields
L=D(P||U)−D(P_S||U_S)=E_P D(P(.|S)||U(.|S)).
Then L=0 iff there exist real a_i with u_ij=a_i−a_j. Sufficiency: the probability of T is proportional to exp(sum_i a_i(2S_i−n+1)), constant per score fiber. Necessity: a score-neutral reversal of a directed triangle changes the likelihood ratio by exp(2κ), κ=u_ij+u_jk+u_ki. Every fixed triangle has both cyclic orientations with strictly positive probability; equality forces κ=0 for all triangles. Taking a reference vertex integrates the gradient.

A quantitative improvement: for any collection C of edge-disjoint undirected triangles, let κ_C be the oriented circulation and q_C=2cosh κ_C / product_(e in C)(2cosh u_e), the probability the triangle is cyclic. Then
L ≥ sum_C q_C F(κ_C).
Proof: reveal all edges outside the collection and the three local outdegrees separately on each triangle. This refinement of S determines the global scores, so its information loss is at most L. Under each law the triangle blocks remain conditionally independent. A transitive triangle is determined by local scores, while a cyclic triangle has two orientations, fair under U and with odds exp(2κ_C) under P. The displayed loss is therefore exact for the refined observer. Disjointness is on edges, not vertices. For a single triangle the bound is exact when n=3. Consequently a non-gradient bias costs strictly positive named information even if its expected scores are all equal (e.g. equal magnitude skew circulation supported on one triangle with all other edges fair). A packing of high-weight triangles gives a certified lower bound without enumerating score fibers.

This is an exact information-theoretic obstruction to using the score quotient as a universal comparison observer, not a Hamilton extremal proof. For gradient (Bradley–Terry) bias all score fibers retain their uniform conditional law; parameters can change their masses, not the conditional Hamilton-count distribution. The peer's [critical-group score quotient and entropy barrier](https://github.com/eliottcassidy2000/each-problem/commit/23029faf20a85926792d5f3cbf352df3556a4824) studies a coarser quotient: even full support can conceal substantial entropy. Here the actual named score read has a sharp zero-loss criterion and a triangle-witness bank.

## Archive lenses and atlas
- [Relative-offset majorization](https://github.com/eliottcassidy2000/math/commit/ab4c81a0178174075030af41805f43efb68807c3): convex stop-loss ordering is the correct analogy for G, rather than conflating the two KL directions.
- [Coset tower](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36): score classes are fibers of a statistic, not automatically cosets of a fixed group of label permutations. Triangle reversal is the actual named symmetry test.
- [Everything in bits](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf): log odds are unbounded, but the entropy of a binary report is bounded; the two KL directions explain how both facts coexist.
- [Cayley coordinate change versus fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/b25efeb1c4f0c3f56d3437d5293e275e4b563820): changing coordinates cannot restore erased cycle circulation.

## Replay
Numerical sanity checks (not the analytic proof): enumerated all orientations of n=3,4,5 for 60 odds panels each, 65,760 probabilities, including 60 gradient panels and 180 single-triangle lower bounds. Maximum gradient discrepancy 2.8e−14. Reproduce odds on i<j as 2^(i−j) when t divisible by 3; otherwise choose from [1/4,1/2,1,2,4] at index (13t+k²+7kt) mod 5, k zero-based lex edge index; t=0,...,59. Group mass by named score, compute full KL and grouped KL using fair mass |fiber|/2^M. Compare loss against p log(2p/(p+q))+q log(2q/(p+q)) for the two cyclic probabilities on 0,1,2. The proof above works for arbitrary finite real rapidities and every n. 
