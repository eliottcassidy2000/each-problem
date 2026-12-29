# Exact transient and period distributions for the Rule 90/150 dyadic ternary perimeter

Corpus lines 18901–19250 discuss odd/even light cones, complementary Rule 90 and Rule 150 projections, and intrinsic affine ternary XOR. Extend the cyclic perimeter case from projection ranks to every transient and period.

Let N=3h with h=2^r, work on R=F2[X]/(X^N−1). CRT splits R=R_1⊕R_3 with R_1=F2[X]/((X+1)^h), dimension h, and R_3=F2[X]/((X²+X+1)^h), dimension 2h. Write A=X+X^(−1) (Rule 90), B=1+A (Rule 150). Since X is invertible, A has valuation 2 at X+1 and B valuation 1 at X²+X+1. Therefore for every k≥0,
rank A^k=N−min(2k,h), rank B^k=N−2min(k,h).
The maximal nilpotent transient length is ceil(h/2) for A, h for B. The number of initials whose transient lasts at most k is 2^(2h+min(2k,h)) for A and 2^(h+2min(k,h)) for B: nilpotent component must lie in kernel of kth iterate; surviving component arbitrary.

On R_3, A=1+B is unipotent, and its order equals h (for h=1, order1), since A^(2^j)=1+B^(2^j) and B valuation1. On R_1, B=1+A is unipotent with order max(1,h/2), because A valuation2. Thus all eventual periods are dyadic divisors of these orders. The exact number of eventual periodic states whose period divides 2^j:
A: 2^[2min(2^j,h)]
B: 2^[min(2^(j+1),h)].
Subtract consecutive values to recover exact period counts for j≥1, with the j=0 value giving fixed states. Divide by period to get number of distinct cycles. The transient and eventual-period statistics are independent under uniform initial state, because they read distinct CRT components. This gives a complete cycle/transient inventory, not only a pair of projectors. In particular h=8,N=24: Rule 90 has maximal transient4, maximal period8 and fixed periodic-state counts for period≤1,2,4,8 of 4,16,256,65536; Rule150 maximal transient8, period4 and corresponding 4,16,256. The 16+8 dimensional split now has distinct finite dynamics on both sectors.

For an arbitrary cyclic perimeter N=2^r m with m odd and 3|m, the same valuation argument gives rank formulas above, since all other irreducible factors are units for both A and B. The additional unit factors may carry odd periods, so the exact dyadic period distribution asserted here is restricted to m=3. For odd N (even tournament-order perimeter) h=1, nilpotent pieces die in one step, while powers of two in odd-order tournament perimeters give genuine growing transients. This is an exact automaton theorem, not the Rule 30 prize problem or a Gilbreath proof.