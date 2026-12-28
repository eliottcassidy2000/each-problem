# All shorter-or-equal-time smaller rivals at the cooled Mersenne endpoint

Complete restricted proof; independent review of this extension pending. No claim of Collatz convergence.

Let (j\ge5), (n=2^j), (J=j+2), (P=(3^n-1)/2^J), and (T(x)=(3x+1)/2^{v_2(3x+1)}) on positive odd integers. Exactly two positive odd seeds (x<2^n-1) reach (P) in at most (n) iterations: (2^{n-1}-1) (in (n) iterations), and (3\cdot2^{n-2}-1) (in (n-1)). The first construction is [the even-exponent Mersenne merger](https://github.com/eliottcassidy2000/each-problem/blob/8828e429d7115346ca29a7ecd9070bf75c6fd3a0/collatz/even-mersenne-exponent-two-count-exact-smaller-join.md); the second is its first iterate. The classification extends the [fixed-clock gap lemma](https://github.com/eliottcassidy2000/each-problem/commit/0e02565c59ec94dc1c429a2a6a91f104ad17c90b).

Write (g\le n) for the length and (E=g+M) for the total halving count. Since (T(x)+1\le(3/2)(x+1)) and (P+1>3^n/2^J), we have (g>n-J/\log_2(3/2)). For the word of counts (e_1,\dots,e_g), its numerator carry is (C=\sum_{i=0}^{g-1}3^{g-1-i}2^{e_1+\cdots+e_i}). As (C/2^E\le (3/2)^g-1),
[
2^M[(2/3)^g(P+1)-1]\le x<2^n.
]
The bracket exceeds (2^{n-J}-1), since (g\le n). Thus (M\ge J+1) is impossible. Put (L=J-M\ge0).

Let (m\le M) be the total excess over one before the final position. List positive pulses at `l_1 < ... < l_s < g` and let `Delta_i` be the jump at pulse (i) in 2 raised to cumulative early excess. Their sum is (2^m-1). Expanding the carry by jumps and using the endpoint congruence gives
[
3^g\mid Q=2^L\sum_i \Delta_i 2^{l_i}3^{g-l_i}-(2^{m+L}-1)2^g.
]
If (m=0), the congruence implies (L=0), since (3^g>2^J). This gives (x+1=2^g3^{n-g}\ge2^n), not a smaller rival.

If (m>0), reducing modulo (3^{g-l_s}) makes (m+L) even and bounds the final distance by (v_3(2^{m+L}-1)). If the first position or some internal gap is at least ((m+L)\log_3 2), the corresponding suffix must cancel as an integer: its absolute value, after dividing by the first power of 2 at its pulse sites, is strictly below (2^{m+L}3^{g-l_i}), whereas divisibility requires the previous power of 3 (or (3^g) at the first pulse).

For such a suffix, division by (2^g) gives a sum of jumps, each weighted by at least (3/2), equal to (2^{m+L}-1). If at least two units of early excess remain in the suffix, the sum is at least ((3/2)(1-1/4)2^{m+L}>2^{m+L}-1). So exactly one unit remains at distance (d), and (2^{m+L-1}3^d=(2^{m+L}-1)2^d). Comparing 2-adic valuations gives (d=m+L-1); then (3^d=2^{d+1}-1) forces (d=1). An internal cancellation thus has (m=2,L=0), with one earlier unit; that earlier term has 3-adic valuation (g-l_1<g), a contradiction. A full cancellation has (m=L=1), with the pulse at (g-1), and the word is (1^{g-2},2,J-1). It gives (x+1=2^{g-1}3^{n-g}), which is below (2^n) exactly for (g=n,n-1).

Without any cancellation, (g<(J+1)J\log_3 2). For (j=6) this is below the height floor, and the quadratic and linear terms together grow by a factor smaller than two at each next (j). At (j=5), (m+L\le6) is even; every first/internal gap is at most three and the final distance is at most two. Thus (g\le20), again contradicting the height floor (g\ge21). Both surviving words are legal: after (g-2) unit steps the shifted value is (2\cdot3^{n-2}), and the exact two final counts are (2,J-1).