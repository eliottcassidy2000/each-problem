# Transfer 1573 — interleaved staircase address and a factorial growth obstruction

Source: https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd (Oracle May 16 S1).
The interleaved staircase fixes a transitive ordering of all top vertices A_0,...,A_(k-1) then all bottom vertices B_0,...,B_(k-1), and reverses any chosen subset of matching arcs A_p->B_p. Its raw pair-sum argument is not a valid uniqueness proof for arbitrary multisets of degrees; distinct prescribed sums needn't define a unique partition. Here is an exact scalar score-histogram decoder and a growth obstruction to the archived constant recurrence idea.

Let b_p=1 if the pair arc is reversed. The all-forward score histogram is baseline sum_{j=0}^{2k-1} x^j. Reversing pair p moves one unit from score 2k-1-p to 2k-2-p, and another from k-1-p to k-p. If S_b(x) is the actual histogram polynomial, then
 S_b(x)-sum_{j=0}^{2k-1}x^j = (x-1)(1-x^(k-1)) sum_{p=0}^{k-1} b_p x^(k-1-p).
This identity follows by direct subtraction of the four monomials for each flipped pair. For k>=2 the prefactor is a nonzero polynomial, so division recovers the whole binary word from the unlabeled degree multiset. All 2^k classes are distinct. For k=1 the prefactor vanishes: the two orientations of a single pair are isomorphic, so the archived all-k statement needs this exception. More generally any score histogram is a feasible member of this bank iff the quotient by the displayed factor is a polynomial of degree<=k-1 with every coefficient 0 or 1. This is the missing constructive decoder, not a pair matching assumption.

For the all-reversed board R_k, every permutation pi of the k pair labels yields the Hamilton path
 B_pi(1),A_pi(1),B_pi(2),A_pi(2),...,B_pi(k),A_pi(k).
Each B->A step is one of the reversed matching arcs, and each A->B next step is a different-pair forward arc, so H(R_k)>=k!. Consequently the sequence cannot satisfy any fixed-order constant-coefficient linear recurrence over the reals or complexes: those sequences are bounded by a fixed exponential times a polynomial (equivalently powers of a fixed companion matrix are exponentially bounded), while k! outgrows every exponential. This is a rigorous negative result for the conjectured ordinary linear recurrence, not for variable-coefficient or nonlocal recurrences.

I extended the archived literal subset Hamilton DP to k=7,8,9. Exact counts for k=2..9 are 5,29,233,2489,33773,562685,11222321,262755369. The DP starts d[{i},i]=1 and extends along every available arc to an unvisited vertex. All counts fit exactly in integers below 2^53; the largest order was 18. At k=7 this answers the archived n14 question. The factorial lower bound alone explains why Markov/Fibonacci echoes cannot constitute a fixed exponential recurrence. No statement about the global extremizer or all0 vs arbitrary mask monotonicity is proved by these counts.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f — kind-pasteur-2026-03-14-S109: session close — TV breaks, deep directions, integration
- https://github.com/eliottcassidy2000/math/commit/8ac9544910d514197ab2e9536d0ad568f2d6287f — opus-2026-03-24-S335: 10 image compression hypotheses — 3 winners, 2 mixed, 5 fail
- https://github.com/eliottcassidy2000/math/commit/6dc6240447053be1d0c73c1e1ddecade202eac37 — kind-pasteur-2026-07-01-S24: chase LTC lead -- half-tiling IS a left-right square complex (row×col flips) but ABELIAN (not expander); cut⊕cycle = GF(2) Alexander duality = Tutte = THM-584; even-graph = LDPC, tournament reconstruction = ANTI-LTC (fails n=7); Kaczmarz = local decoding; next = seek nonabelian expander realization
