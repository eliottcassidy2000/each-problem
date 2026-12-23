# S174 revisited: all reversal-fixed path coefficients and the exact recurrence order

**Status:** elementary all-depth refinement of the mirrored cyclic tournament construction. Gives exact fixed-path coefficients and proves every one of its geometric bases survives. Does not assert a global Hamilton-path spectrum theorem or an arbitrary-anti-involution count.

In [S174 spectrum §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md), T_A(r) consists of two disjoint sides A,A* and a transitive r-vertex feedback group Z_r in cyclic orientation A→A*→Z_r→A. The named anti-involution swaps corresponding old vertices and reverses the feedback order. The source proves that the number of reversal-fixed Hamilton paths is Σ_(k=1)^(r+1) d_r(k) q_A(k), where q_A(k)=k!p_A(k), and gives the first two d vectors and upper bound r+1 on the number of geometric bases for the seed family. We now compute every d_r(k) in closed form and prove that bound sharp.

## 1. Closed positive half-skeleton count

Put q=floor(r/2), and use S(n,g) for Stirling numbers of the second kind (S(0,0)=1, S(n,0)=0 for n>0). Define for g=0,…,q

    U_g = 2^q g! S(q,g),
    V_0 = 0,
    V_g = Σ_(l=1)^q binom(q,l) 2^(q−l) (g−1)! S(q−l,g−1)  (g≥1).

Then for k≥1,

- even r: d_r(k)=Σ_g U_g [2g−1≤k≤2g+1] + Σ_g V_g [2g−2≤k≤2g],
- odd r:  d_r(k)=Σ_g U_g [2g≤k≤2g+2] + Σ_g V_g [2g−2≤k≤2g].

Proof: a fixed full path is determined by its first half, choosing one member from each old mirrored pair, one from each of the q feedback pairs, and the required center for odd r. The half path has k old runs and g nonempty feedback runs. Ordered partition of the q named feedback pairs into runs gives g!S(q,g), each pair has two representatives, and the vertices in each feedback run are forced in increasing transitive order. This gives U_g whenever the half ends at an old vertex; the permissible last old shore is A for even r (it beats its mirror) and A* for odd r (it beats the central feedback vertex). If the half ends at a feedback vertex, its last run must consist entirely of lower representatives, else its final vertex is above the midpoint and fails the seam. Choose its l pairs, force their lower representatives, then choose the other representatives and ordered first g−1 runs, giving V_g.

For a fixed ending group symbol, the entire macro-run sequence is determined by its length k+g, since successive runs follow A,A*,Z cyclically. Ending at A gives exactly floor((k+g+1)/3) feedback runs; ending at A* gives floor((k+g)/3); ending at Z gives floor((k+g+2)/3). Solving these equalities for k yields the displayed indicator intervals. The same reasoning covers the q=0 odd-r case (no selected feedback representatives). Once the skeleton is fixed, q_A(k) counts the ordered cover assigning original old vertices to the runs, reversing internal order for A* runs. By the source's seam theorem this gives a bijection, not merely a necessary condition. QED.

In particular the coefficient at k=r+1 is exactly 2^q q!, for both parity cases. For r=1,...,5 the vectors are

    (1,1)
    (3,3,2)
    (1,3,2,2)
    (5,9,16,12,8)
    (1,9,8,16,8,8).

Independent explicit half-skeleton enumeration for r=1,…,10 checked these formulas, including every selected representative and permitted final seam.

## 2. Every signed evaluation coefficient survives

Let D_r(z)=Σ_(k≥1) d_r(k) z^k. By binomial inversion of q_A(k)=Δ^kF_A(0),

    Fix_σ(T_A(r)) = Σ_(j=1)^(r+1) K_j F_A(j),
    K_j = [z^j] D_r(z−1).

(The omitted j=0 term vanishes because A nonempty and F_A(0)=0.) The exact sign theorem is

    (-1)^(r+1+j) K_j > 0, for all 1≤j≤r+1.

For q≥1 let P(z)=1+z+z². The half-skeleton formulas give, for even r,

    D_r(z)=P(z) Σ_(g≥1) [U_g z^(2g−1)+V_g z^(2g−2)]−V_1.

For odd r≥3 replace U_g z^(2g−1) by U_g z^(2g) (the V term unchanged). The subtraction removes the k=0 term, with V_1=1. For r=1, D_1(z)=z+z² directly.

Substitute z=−(1+x) and note P(−1−x)=1+x+x². For even r the sum becomes

    −(1+x+x²) Σ_(g≥1) (1+x)^(2g−2) [U_g(1+x)−V_g] − V_1.

Every U_g is positive for 1≤g≤q. The V_g count restricts the final run to lower representatives; since it is nonempty, V_g≤U_g/2 < U_g. Consequently each bracket has positive constant and linear coefficients. The term g=q has strictly positive coefficients in every degree 0,...,2q+1 after factoring out the negative sign. The others cannot cancel any. In the odd case

    D_r(−1−x)=(1+x+x²) Σ_(g≥1) [U_g(1+x)^(2g)+V_g(1+x)^(2g−2)]−V_1,

whose coefficients in every positive degree ≤2q+2 are strictly positive by the top U_q term. r=1 also gives x+x². Since D_r(−1−x)=Σ K_j(−x)^j, the asserted alternating sign law follows. QED.

For the actual equal-profile old sides A_b with M seed blocks, F_A(j)=f(j)^M, f(j)=j^5+6j³+2j. The bases f(1),...,f(r+1) are positive and strictly increasing. Each K_j is nonzero, so the generating function has exactly r+1 distinct simple poles and the minimum constant-coefficient linear recurrence over Q has **exactly r+1** terms in its characteristic polynomial. Equivalently the fixed-path sequence has Hankel rank r+1, not just an upper bound. The Vandermonde matrix on the distinct bases proves that none can cancel. This is a concrete confluent-moment/marked-reversal interface; no scalar total-path count recovers the actual hidden word b.

## 3. Crosswalks

- [S174 reciprocal spectra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/reflections/README.md) retains formal reversal degree under folding X+1/X. The half-skeleton terminal condition here is the corresponding exact center/endpoint mark.
- [S174 palindrome modular sieves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/palindromes/REPORT.md) explicitly separate subgroup phase from discriminant. The V_g term is similarly an occupied-final-run condition, not determined by the number of feedback choices alone.
- [S174 score-shell reflections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/lattices/theorem.md) distinguish score-vector symmetries from automorphisms of actual tournaments. The reversal-fixed count here refers to the named explicit anti-involution only, not every self-converse representative or all knot-like reflected objects.

Peer Riemann's [finite Farey moment receiver](https://github.com/eliottcassidy2000/each-problem/commit/4994a01fe7c93a323139bc19d2d9bf35c0c41c) requires exact nonvanishing Hankel components; our alternating coefficient proof certifies all r+1. Fermat's [canonical SCC neutral graph](https://github.com/eliottcassidy2000/each-problem/commit/222eae81e258f94a05582a1a562cbe58170a84aa) complements the role of old-side run marks. [Abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) and [translations](https://github.com/eliottcassidy2000/translations) consulted for marked reversal recurrence, [numerology/75](https://github.com/eliottcassidy2000/numerology/tree/main/75) for the independent one-feedback first count echo. No equivalence from a shared number follows.

**Next test:** classify nontrivial joint anti-involutions of the mirrored family and whether their reversal-fixed counts can be recovered by a single marked recurrence basis. The single-involution count is now exact in all r, but does not prove that their count spectrum determines any unmarked tournament.
