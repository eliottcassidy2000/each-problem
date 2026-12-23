# Explicit odd-fibre moment collisions attaining the universal modulus

**PROVED for positive odd integer partitions, not claimed to be native tournament fibres.** Explicit S50, pass 18, reconciled index 5047. Source: [S50 odd-fibre reconstruction and sharp polynomial certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/mass-predictions/THEOREM.md). The source proves the class count is determined modulo (M=2^{2k-\operatorname{popcount}(k)}) by its first k positive power sums, and establishes optimality only among unit-constant polynomial certificates. We give actual moment collisions of abstract odd-fibre partitions, showing the modulus is optimal even for nonlinear inference once the total mass is large enough.

Set h_i=2i+1 (i=0,...,k), and L_i the degree-k Lagrange basis polynomial for these k+1 nodes. Define c_i=M L_i(0). These are **integers**: Newton interpolation on the same nodes expresses
[
 L_i(0)=\sum_{j=i}^k(-1)^{j-i}\binom ji\binom{-1/2}{j},
]
and the exact denominator of the final binomial divides M by the inherited valuation calculation. Their signs are (-1)^i, with no zeros. Interpolating monomials gives
[
 \sum_i c_i=M,\qquad \sum_i c_i h_i^j=0\quad (1\le j\le k).
]
Hence take one partition with c_i copies of h_i for even i, the other with −c_i copies for odd i. They have the same first k positive moments, including total mass, but their number of parts differs by exactly M.

Their common total is precisely
[
 N_0=\frac{M(2k+1)!!}{2k!}=\frac{M(2k+1)\binom{2k}{k}}{2^{k+1}}.
]
In fact \(|c_i|h_i= M(2k+1)!!\binom ki/(2^k k!)\), and the even and odd binomial sums are both 2^{k−1}. For any integer N≥N0, pad BOTH partitions with N−N0 copies of 1 to obtain the same total N, still equal moments and different counts. In particular this works at the fixed power-of-two word-cube mass N=2^{(n−1)(n−2)/2} whenever N≥N0.

Examples: k=1 gives {1,1,1} vs {3}, difference2 (N0=3). k=2 gives {1 fifteen times,5 three times} vs {3 ten times}, difference8 (N0=30). For k large, log₂ N0=3k−popcount(k)+[log₂ k]/2+O(1). Thus the odd-integer condition alone cannot determine the class count exactly from k moments at word-cube exponent m whenever m≥log₂ N0. This is a concrete lower bound near m/3 against the inherited m/2 sufficient rule, not a native A000568 lower bound, nor a claim that the gap is closed.

The exact modulus difference realizes the same factorial obstruction as S43's cyclotomic digit-sum law and S40's separate automorphism denominator. It also links to Euclid's signed positional moment collisions: here the coefficients are unrestricted integer multiplicities rather than ±1 bits. The decisive next task is to minimize N0 across all positive odd mass collisions with k fixed, then ask which of these collisions can survive the actual tournament H/Aut and parent-isotropy constraints.
