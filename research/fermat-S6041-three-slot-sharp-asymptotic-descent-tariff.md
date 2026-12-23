# S6041 — sharp asymptotic descent tariff for the arbitrary-source three-slot compiler

Source: [induced gap / three-slot descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_induced_gap_three_slot_descent_20261118/README.md). Work on its second, arbitrary-source gluing, not the next archival logarithmic induced-gap result.

Write h=H(B), n=|B|≥1, P_j(B)=ordered optional j-slot path-cover count. For any j each Hamilton path with j−1 ordered weak cuts gives binom(n+j−1,j−1) distinct covers; concatenation recovers the path and cuts. Hence P_j≥h binom(n+j−1,j−1). In particular P3/h≥(n+1)(n+2)/2.

For all three literal source maps in the archive, m≥3, the upper count N satisfies

N/h ≥ 144 binom(n+2,2) − 25.

For PLUS the factor is ≥1+216 binom(n+2,2). For MINUS it is ≥144 binom(n+2,2)+96(n+1)−25. MINUS17 is much larger. This bound is uniform over arbitrary original tournament sources, not just transitive chains.

As h≤n!, when h tends to infinity we have n≥(1−o(1))log h/log log h. If h≤√N it already obeys the bound below; otherwise log h≥½ log N and log log h≤log log N. Combining the cases and substituting back gives for every sufficiently large N in the three languages

h=O(N (log log N/log N)^2),

and indeed limsup of h/N times (log N/log log N)^2 ≤1/72. For the latter, if h/N is below that scale there is nothing to prove; along any subsequence with scaled h/N bounded away from zero, log h/log N→1, so the bound on n gives the constant 1/72. The archive's fixed fraction 1/649 is therefore replaceable by a vanishing fraction, though this is still a finite inverse search over eligible profiles rather than a universal covering proof.

## The logarithmic-square scale is optimal (not the stated constant)

Consider a uniformly oriented labeled n-tournament. For a specified permutation, its chance of being a Hamilton path is 2^{−(n−1)}, giving E h=n!/2^{n−1}. For a specified ordered nonempty s-cover of the n labels, there are n−s required independent arcs, giving mean n! binom(n−1,s−1)2^{−(n−s)}. Consequently

E P_j / E h = Σ_{s=1}^{min(j,n)} binom(j,s) binom(n−1,s−1)2^{s−1}.

For j=3 this is exactly 2n²+1. Now sample by size-biased measure μ(B)=h(B)/(2^binom(n,2) E h). Under μ, E(P3/h)=2n²+1. The event h<(E h)/4 has μ probability at most 1/4, since each such h has at most one-quarter the mean. Markov gives μ(P3/h>4(2n²+1))≤1/4. Therefore for each n some *actual* source has both h≥n!/(4·2^{n−1}) and P3/h≤4(2n²+1). Use PLUS at m=3 on it. Then N/h=Θ(n²) and log N=n log n−O(n), yielding h/N=Θ((log log N/log N)^2) along an unbounded sequence. This does not establish a match for every target, but improves and sharply characterizes the descendant ratio scale independently of a finite alphabet.

More generally every fixed j≥2 has cost Θ(n^{j−1}) in this size-biased existence sense: the lower bound is the weak-cut count, the upper by the same Markov argument and the explicit leading term 2^{j−1}n^{j−1}/(j−1)! in the expectation. One may enforce finitely many j simultaneously by union bound. The distinction between count-weighted and uniform is essential: neither result is an enumeration of isomorphism classes or a claim about distinct H.

Archive roots: induced-gap pancyclic deletion, return-gate three-run skeleton, the order15 P4 collision. The new tariff is a scalar growth bound, not a decoder for the hidden fourth slot. Littlewood's [S211 gate-score fiber](https://github.com/eliottcassidy2000/each-problem/commit/543b38ad75db983b46232040f022081d8c65015a) and [S213 endpoint defect](https://github.com/eliottcassidy2000/each-problem/commit/7d11b9c5f3dcaaeca6604a56054b885698bfbc99) similarly price literal marked path fibers rather than unweighted quotient classes.
