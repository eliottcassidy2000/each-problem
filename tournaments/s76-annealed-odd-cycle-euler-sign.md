# S76 full-source transfer: annealed odd-cycle Euler sign alternation

Source: pinned archival session https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f . All eight associated scripts read in full (sierpinski_tournament.py, correct_ocf_verify.py, full_cg_iminus1.py, full_cg_allcycles.py, hilbert3_at_nine.py, n9_transition_deep.py, n9_fiveycle_extension.py, n9_threebythree_creative.py), plus session log/broadcast/inbox. This is source reading and a new mathematical deduction, not a replay of each expensive historic loop.

## Exact annealed polynomial, and eventual unbounded Euler sign

For a uniform labeled tournament T on n sites let I_T(z)=sum z^r over all packs of r vertex-disjoint named directed odd simple cycles of lengths >=3, including the empty pack. The source sometimes conflates this with one vertex per support or with just triangles; here actual cycles are counted. Then

 E I_T(z) = n! [x^n] exp((1−z/2)x) ((1+x/2)/(1−x/2))^(z/2).

Proof: a named directed cyclic ordering of length l has probability 2^(-l) of realizing all its l prescribed arcs. A pack specifies disjoint arc sets, so probability is the product. A cycle on l labels has (l−1)! possible cyclic orders and each unused site has weight one. The labeled-set exponential formula follows directly by multinomial counting, giving exp(x+z sum_{l>=3 odd}(x/2)^l/l). Summing the odd powers proves the identity. At z=2 it reduces to (1+x/2)/(1−x/2), giving E I_T(2)=n!2^(1−n) for n>=1, in agreement with the Hamilton-path expectation and the actual-cycle identity.

At z=−1, substitute x=2u; 
 E I_T(−1) = n!2^(−n)[u^n] e^(3u) sqrt((1−u)/(1+u)).
In fact
 E I_T(−1) ~ (−1)^n e^(−3) sqrt(2/π) n! 2^(−n) / sqrt(n)
(where the ratio of the two signed expressions tends to 1).
An elementary coefficient proof: replace u by −v. Write g(v)=e^(−3v)sqrt(1+v), b_j=binom(2j,j)/4^j. Coefficients a_j of g are O((j+1)^(-3/2)): the square-root binomial coefficients have this bound by the central-binomial estimate, and convolution with the exponentially summable e^(−3v) coefficients preserves it by splitting at j/2. Therefore sum |a_j|<∞ and sum a_j=g(1)=e^(−3)sqrt(2). The coefficient in question after the sign flip is sum_{j=0}^n a_j b_(n−j). For j<=n/2, divide by b_n and use dominated convergence (central-binomial bounds give a bounded ratio, which tends to one for fixed j). The remaining tail is O(n^(−3/2) sum_{k<=n/2}b_k)=O(n^(-1)), negligible versus b_n~1/sqrt(πn). This proves the asymptotic.

Importantly the effect is not due to nonstrong tournaments. For a specified one-way cut S→S^c, |S|=k, probability 2^(−k(n−k)), all cycles lie in a shore and I_T=I_(T[S]) I_(T[S^c]). Also |I_T(−1)|<=I_T(2). Conditional on the cut the two internal tournaments are independent uniform. Sum over all nonempty proper S, which covers every nonstrong tournament via a terminal or initial SCC:
 E(|I_T(−1)| 1_nonstrong) <= n!2^(2−n) sum_{k=1}^{n−1}2^(−k(n−k)).
The sum is O(2^(-n)): endpoints give 2*2^(−(n−1)); interior k are bounded by (n−3)2^(−2(n−2)). This is negligible compared with n!2^(−n)/sqrt(n). Consequently strong tournaments with I_T(−1)>1 exist at every sufficiently large even order, and strong tournaments with I_T(−1)<−1 exist at every sufficiently large odd order. Both extrema are unbounded along their respective parities. This is an existence theorem, not a pointwise or high-probability sign law.

Recall I_T(−1)=1−χ(K)=−reduced χ(K), for the odd-cycle disjointness complex K. Thus the archive's universal I(−1)<=1 cannot be restored merely by restricting to strong boards, even at asymptotically large orders.

## Exact small grid correction

The eight tic-tac-toe lines share at most one physical site between any two, hence their three arc sets are pairwise disjoint. Each line is cyclic in exactly two of the eight orientations. The number of labeled nine-site tournaments with all eight lines cyclic is EXACTLY 2^8 * 2^(36−24)=2^20, probability 4^(−8), not (3/4)^8. For the 280 unordered partitions into three triples, the exact expected number of cyclic partitions is 280/64=35/8; not 280*(3/4)^3.

## Scope and archive corrections

- The incidence Cauchy–Schwarz sum counts overlap multiplicity, not distinct conflict edges. The missing correction cannot be discarded, so the n<=9 bound and the proposed 5-cycle-density rescue do not follow. Already S75 produced a genuine actual-cycle counterexample to I(−1)<=1. The three-term inequality α1−α2+α3>=0 is weaker than α1>=α2, not stronger.
- In a tournament an induced chordless directed cycle of length >=4 does not exist (every pair has an arc); the scripts' specific prohibition on forward two-step chords is another property, not the actual-cycle convention. Support masks also forget multiplicities. For random tournaments the exact expected actual l-cycle count is binom(n,l)(l−1)!2^(−l). Transitive tournaments disprove the claimed universal existence of a triangle. Padding a single C3 with transitive SCCs disproves a positive universal lower 5-cycle/3-cycle ratio. At n=12 the fourth packing term can appear; truncating at three is not an Euler-characteristic test.
- Independent random choices for both directions of each interblock arc in n9_transition_deep.py do not produce tournaments. QR9 is a graph; QR5 likewise. A common numeral is not an algebraic or combinatorial equivalence.
- Source-specific extensions completed in this session: [all-r path-cover recurrence and C3 lex limit](https://github.com/eliottcassidy2000/each-problem/commit/6bbd0a243abac78448dd05c158e3af689190ea59), [strict carousel founder spectral ladder](https://github.com/eliottcassidy2000/each-problem/commit/0ed57b44233a8ac9828fbe8a353cb6878db1a16d), [integral support multiplicity decomposition](https://github.com/eliottcassidy2000/each-problem/commit/3d4c68ac6dcdfe651136054f1837c2a4fecc7ead), [top incidence for 3r+1 and two order-ten torus generators](https://github.com/eliottcassidy2000/each-problem/commit/f1da5af0a860e6c6e1b46ac7cefdf63a6b958f5f).
- None of these determines Chan–Pak, Hamilton extremality, or Sierpinski minimality. The source's Sierpinski construction is an analogy of integer weights, not a prime witness. 
