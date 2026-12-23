# S20am revisited: exact redundant staircase adder, peak plateaus, and reflected measure

Archive lap 1/5413, reconciled index 802 (raw index 803), kind-pasteur:2026-03-22:S20am. [Pinned source](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b). The source actually prints the correct 22 at n=5 and flags its claimed formula 14 as false. The prose's perfect-channel interpretation is therefore not valid. Recover the exact channel and connect the fresh [Euclid S306 reflection measure](https://github.com/eliottcassidy2000/each-problem/commit/c4ca82a7244b137868f288cbcd2097f76ce1c8b9) with it.

Let L=n−2 and M=L(L+1)/2. The literal path-framed staircase has r=L−j bits in place j, 0≤j<L (a flipped arc spanning j+2 edges has single-flip Hamilton count increment 2^(j+1)). The additive proxy A=1+2Y has Y=Σ_j 2^j Σ_{i=1}^{L−j} b_ij. It is not the true Hamilton count H.

## Exact distribution and information

The maximum Y is 2^(L+1)−L−2 by summing the geometric staircase. In original units the total additive capacity A−1 is 2^n−2n, not 2^(n−1)−2. At n=5 this is 22, while max true H−1 is 14. All additive values on the odd ladder 1..23 are attained. The joint n=5 control below shows that true H skips 7.

The full generating function factors in two orders:
    P_L(z)=∏_{j=0}^{L−1}(1+z^(2^j))^(L−j)
          =∏_{k=1}^L (1+z+...+z^(2^k−1)).
Thus uniform tiling bits give a sum of independent U_k uniform on {0,...,2^k−1}. This is an exact regrouping of named bits (one diagonal strip of width k per factor). Support has 2^(L+1)−L−1 integers, all populated. The final U_L smooths the smaller sum with support 0..2^L−L−1. Consequently the largest atom is exactly 2^(−L), attained on precisely [2^L−L−1,2^L−1], L+1 sites. Every outer site misses at least one strictly positive endpoint atom. The min-entropy is L, and Shannon entropy is between L and log2(2^(L+1)−L−1)<L+1. Optimal single-guess recovery of the uniform M-bit word from the additive proxy has success (2^(L+1)−L−1)/2^M (one word per observed output), not one.

Mean and variance: E Y=(2^(L+1)−L−2)/2; Var Y=Σ_{k=1}^L(4^k−1)/12=((4^(L+1)−4)/3−L)/12. Therefore 2^(−L)Y converges under a coupling to X=Σ_{j≥0}2^(−j)U_j, where the new U_j are independent continuous uniforms [0,1]. Take the discrete U_k as floors of 2^k independent continuous addresses, reverse k order: total error ≤(L+2)/2^L, including the omitted geometric tail. X lies in [0,2], is symmetric, and has density f(x)=P(x−1≤X'/2≤x) by X=U_0+X'/2. In particular f(x)=F_X(2x) on [0,1], f(1)=1, and it is Lipschitz since f≤1. This proves a genuine local limit for the proxy: 2^L P(Y=s)=P(s−(2^L−1)≤Σ_{k<L} U_k≤s) differs uniformly from f(s/2^L) by O(L/2^L), via the coupling and the bounded density of X'/2. It follows by Riemann summation that H_Shannon(Y)−L→−∫_0^2 f log2 f, a constant in [0,1]. This does not count distinct true Hamilton values.

## Reflection-fixed layer and quotient observer

Reflect the path-framed tiling oppositely across the reverse-order/converse axis; each range-j row of length r is reversed. Its fixed boards have one bit for each opposite pair, and one central bit when r is odd. The additive proxy is invariant under reflection. The conditional fixed-board generating polynomial is
    Q_L(z)=∏_{j=0}^{L−1}(1+z^(2^j))^(r mod 2) (1+z^(2^(j+1)))^floor(r/2).
Let p be the ordinary uniform-board law of Y and q the uniform fixed-board law. With B=Σ_{r=1}^L floor(r/2), fixed fraction b=2^(−B), the law from a uniformly chosen reflection orbit is exactly (p+b q)/(1+b), hence its TV distance from p is b/(1+b) TV(p,q). This is a literal observer-level extension of Euclid S306: the exact quotient correction is weighted by how well this particular coarse additive observation detects the fixed register.

For even L, row j=0 is even and fixed Y is always even, whereas p has exactly fair parity; thus TV(p,q)≥1/2 and the observed quotient defect is at least b/(2(1+b)). At odd L parity itself is fair in both laws. But there is a nonvanishing normalized variance contrast in all orders. Both means agree. A pair of equal weight w contributes double the independent variance if forced equal; therefore
    Var_q(Y/2^L)−Var_p(Y/2^L)
      = (1/2) Σ_{r=1}^L floor(r/2)4^(−r) → 2/45.
The full-board limit variance is 1/9, the fixed limit 7/45. Since the common squared centered observable on the normalized support lies in [0,1], TV(p,q) is at least the displayed variance difference. Thus even when parity is blind, the additive quotient correction retains a constant fraction of the full fixed-mass scale b. No claim that the limiting TV is exactly this lower bound. Independent coefficient computations at L=1..13 give TV(p,q)=1/2 in every even test and odd values 0, 1/8, 0.1123046875, 0.1112060546875, 0.11111831665039062, 0.11111164093017578, 0.11111114919185638; the apparent odd limit 1/9 and exact even equality are separate test targets, not proved.

## True tournament count control

At n=5 label the six non-path arcs (02,03,04,13,14,24). Exact subset DP over all 64 boards recovers joint multiplicities (Y : H=count):
0:1=1; 1:3=3; 2:5=4,9=1; 3:5=4,9=2,11=1; 4:5=2,9=3,13=3; 5:9=3,11=4,15=1; 6:9=2,11=2,13=3,15=1; 7:9=2,11=1,13=4,15=1; 8:9=2,15=5; 9:11=3,13=2; 10:9=2,13=1; 11:9=1.
Thus Y has 12 outputs, H seven, their joint read has 28. Entropies respectively 3.3744996115, 2.5126205841, 4.6228286643 bits. Neither determines the other. E.g. mask 2 (flip 03) and mask 33 (flip 02,24) both have Y=2, but H=5 and9. Mask 2 and mask3 both have H=5, Y=2 and3. The perfect-channel claim conflated maximum, support and information. Even the joint read only allows best single-guess success 28/64.

Replay: for j=0..L−1 convolve the coefficient array by (1+z^(2^j)) exactly r times; for reflection convolve by the displayed Q factors. For L=1..13 compute TV by Σ|P_i Q(1)−Q_i P(1)|/(2 P(1)Q(1)), and compare P peak against 2^(M−L). DP native H counts directed paths by subset and last vertex and sums over last vertices; never substitute the additive proxy.

Other archive bridges: [strict staircase seams factorial/Catalan](https://github.com/eliottcassidy2000/math/commit/3748db87458c6cae5128798247e4ad9e3b6e8b03) distinguishes literal retained information from coarse threshold output; [cap-two Gilbreath cooling](https://github.com/eliottcassidy2000/math/commit/9e75b4a5e03bfc287ed3d6b9cf035cc4de78b7ee) likewise has distinct entrance-weighted and uniform-distinct-output clocks, not the same probability model; [March tournament compression S307](https://github.com/eliottcassidy2000/math/commit/9e960416a8ec67af01dc2cac99eae0db7b0d91db) proposed spectral information retention, which cannot follow from scalar output ranges. The exact proxy entropy here supplies a quantitative baseline, not validation of that archived spectral claim or a proof of Chan–Pak.

Next: the native H carries are not merely additive. Compare actual conditional H distribution with the physical reflection observer and prove or refute the even/odd TV pattern for the proxy first.
