# Next two twisted Burnside terms at the same exponential scale

Source: [converse sheets 127/163](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_converse_sheets_127_163_20261202/README.md). Transfer 662/7425, base1895.

Write L=2^(k²+epsilon*k)/(2^k k!) for the reversing-involution contribution to the number of self-converse classes as in the source. For n=2k+epsilon, epsilon=0,1, the next two partition types after one 6-cycle contribute exactly
 S_n/L = 1 + (4/3)(k)_3*2^(-4k+6−2epsilon)
 + (16/5)(k)_5*2^(-8k+20−4epsilon)
 + (8/9)(k)_6*2^(-8k+24−4epsilon)
 + O(k^10*2^(-10k)).
Here (k)_j falling factorial, with nonexistent types zero. The two new terms correspond to one 10-cycle or two 6-cycles. In the source twisted Burnside formula, for one nonunit odd half-length r and k−r unit parts, the loss in free arc orbits is (2r−2)k−r²+r+epsilon(r−1), and the centralizer ratio is 2^(r−1)(k)_r/r. Substitute r=5. For two half-length 3 parts the exponent loss is 8k−24+4epsilon, ratio 16(k)_6/(3²*2!)=(8/9)(k)_6. These exact components have the same exponential scale but different powers of k.

For the remainder, partitions with total nonunit sum q=7,8,9 have bounded finitely many patterns; each has linear loss at least 12k−O(1) (sum(r−1)>=6). Thus their contribution is O(k^9 2^-12k). For 10<=q<=k/2 the source's bound loss>=kq and coefficient ratio times number of patterns <=(4k)^q makes the tail O(k^10 2^-10k). For q>k/2 the quadratic loss dominates exp(O(k log k)). This proves the displayed refinement. At small k only present types count, so for k=5,6 this is exact. This asymptotic is for self-converse class count, not the full A000568 or count of Hamilton heights; it provides a new precise symmetry ladder.
