# Complete OCF width and H values for α1≤6 (transfer 790)

Source [Kind-Pasteur March 15 S116h2](https://github.com/eliottcassidy2000/math/commit/f5e8ccd04864c784eb0b283dfb32e67f5332baab), the claimed three-overlap cascade for H=7. That argument incorrectly treats distinct cycles as having distinct incidences at the same vertex, and pairwise intersection without a common vertex does not imply a disjoint pair. Instead extend the rigorous SCC mass argument from our [small-rung classification](https://github.com/eliottcassidy2000/each-problem/commit/f0c857b0b3af8c36f162c40c853315f23a48b1d4).

Let α1 be the number of named directed odd simple cycles. Every directed cycle lies in an SCC, and the SCC quotient is transitive, so α1 is additive and I_T(x) multiplicative across SCCs. The established strong tournament cycle lower bound c_ℓ≥n−ℓ+1 for 3≤ℓ≤n gives α1≥floor((n−1)²/4) on strong order n (see linked proof). Thus α1≤6 permits only nonsingleton SCCs of orders 3,...,6. A strong triple has I=1+x, strong four-site board I=1+2x. For order five, any two odd cycles overlap, so I=1+α1 x. The minimum is 4; exact census of all strong five-site tournaments gives c3,c5 pairs (3,1):240, (4,1):120, (4,2):120, (4,3):40, (5,2):24. Up to α1=6 this yields factors 1+4x,1+5x,1+6x. For order six the minimum is α1≥6. The complete exact census on 2^15=32768 labeled orientations gives 720 strongly connected boards at α1=6, **all** with α2=1, so I=1+6x+x². No higher α2 or α3 can occur there by the site budget.

Hence all OCF polynomials with α1≤6 are exactly products of the block factors above with the sum of their linear coefficients ≤6 (and arbitrary singleton padding). Every product is realized by ordinal sum of its witnesses. The corresponding exact possible H-values for each mass are:
0: 1;
1: 3;
2: 5,9;
3: 15,27;
4: 9,25,45,81;
5: 11,27,75,135,243;
6: 13,17,33,45,81,125,225,405,729.
For example the same H=9 can come from mass two (two disjoint triples) or mass four (a five-site strong component). At mass 6 the minimal H is 13 on a five-site strong component; the six-site strong component at the same mass has H17. Thus a true depth-width sidecar differentiates carrier sizes. In particular the proof of the H=7 gap reduces to the exact mass table at α1≤3, without the erroneous incidence assumptions; H=21 would require more mass than this table controls and is covered separately by our [earlier global H7/21 result](https://github.com/eliottcassidy2000/each-problem/commit/42edd378a967817c564861a3b5851d7af9bfedaa).

Replay for strong order 5 or 6: enumerate lexicographic edge masks, test each vertex's directed reachability. For each odd support S of size≥3 count cycles anchored at its least label by Hamilton endpoint DP on S, closing the last edge to the root. Sum C(S) for α1; on six sites α2=Σ_(|S|=3, S<complement S) C(S)C(complement S). This retains distinct cycles on the same set. Example strong order-five masks with minimal α1=4 have two isomorphism classes, canonical mask integers 8 and 10 (bit1 means forward arc). Enumeration and the SCC factorization prove the full small-mass table.
