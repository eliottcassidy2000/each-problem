# Full-support triple returns do not determine the clearance product (S545o)

Transfer 1840: [Oracle S545o](https://github.com/eliottcassidy2000/math/commit/9c2efddcf8edbaa9d189bee26dac0415ec84fbd5). Independently audited by arithmetic_bridges. The archive conjecture “no 3-term return implies independent product” fails at the precise bounded full-support level it tests. This is not unrestricted LRC.

Write n≥5, m=n−1, b=2/n and μ=1−b. Let g be the safe indicator, so P=∫∏_i g(v_i t) dt.

## No bounded full-support triple resonance, but exact deficit

Fix any coefficient bound M≥1. Begin with speeds (1,n−2). The two bad intervals have simultaneous intersection of length 2/[n(n−2)]: the nearest nonzero center of the second bad set has lower endpoint (n−1)/(n(n−2))>1/n and thus lies outside the first bad interval. Only the central bad intervals overlap. Therefore the exact pair safe mass is
P_2=1−4/n+2/[n(n−2)]<μ²
because n>4. Recursively append m−2 distinct integer speeds w with n·lcm(all previous speeds)|2w and w>M times the sum of previous speeds. Such numbers exist. The [S537o synchronization gate](https://github.com/eliottcassidy2000/each-problem/commit/bc13946ba3dca1d54e3b670d2ba28d21a8e119f9) makes each new flag independent of the previous entire vector, so P=P_2 μ^(m−2)<μ^m exactly.

Every triple includes at least one appended speed. In a relation with all three coefficients nonzero and bounded by M, the largest speed's single term exceeds the absolute sum of the other two terms, impossible. Thus the exact full-support triple-return count used by the archive is zero, yet the cascade product differs from the independent product. It is essential that “triple” means full support; a two-speed relation can of course be embedded with third coefficient zero.

At n=5 the pair is (1,3), safe pair mass1/3 and full safe mass3/25 instead of81/625. This example has no bounded full-support triple return for any prescribed bound (by selecting the remaining speeds accordingly), while the correlated pair survives.

## Proper subfamilies approach independence but a four-way term remains

A stronger example uses n=5 and four speeds
v_B=(1,B,B²,1+B+B²), B≥2 integer.
For any coefficient bound R with B>2R, a relation |k_i|≤R must obey
(k_1+k_4)+(k_2+k_4)B+(k_3+k_4)B²=0.
Repeated reduction modulo B shows k_j+k_4=0 for j=1,2,3, since each such coefficient has magnitude≤2R<B. Every nonzero short relation therefore has support exactly four. In particular all proper subfamilies have no nonzero short relation (including every pair and triple).

Consider also the Haar model (x,y,z,x+y+z mod1), x,y,z independent uniform circular phases. Every proper subfamily is jointly independent, since any omitted independent variable integrates the sum coordinate uniformly. Yet the Haar full safe mass is
P_H=μ⁴+Σ_{k≠0}ĝ(k)^4.
This follows by Fourier integration of the product (first use Fejér smoothings and then pass to the limit; the fourth powers are absolutely summable). Since ĝ is real and even, all the diagonal corrections are nonnegative. More explicitly ĝ(k)=−ĥ(k) for k≠0, h the centered bad interval of length b. For b≤1/2, circular convolution h*h is exactly (b−||t||)_+. Parseval gives Σ_k ĥ(k)^4=∫(h*h)^2=2b³/3. Thus the nonzero correction is 2b³/3−b⁴. For n=5, b=2/5, μ=3/5:
P_H=81/625+32/1875=11/75.
This is a strictly positive fourth-order excess, not inferable from even all proper-subset distributions.

To transfer the Haar calculation to the integer bank, apply [S544o's positive finite-band approximation](https://github.com/eliottcassidy2000/each-problem/commit/c1ed097a9c4f55d5399a3dcbdb2ff4ffd1770bd6), of support radius R=2(L−1). If B>4(L−1), the allowable short relations coincide exactly with the Fourier relations of the Haar model. Hence the two smoothed full-product integrals are equal. All individual marginals are uniform in both models, so the sum of their two product-approximation errors is at most 3m/L (m=4). For proper subsets the same argument gives error at most 3s/L for size s, or the earlier direct independence bound in the one-dimensional model. As B→∞, choose L→∞ with B>4(L−1). Then P(v_B)→11/75, while every proper-subfamily safe mass tends exactly to μ^s. Indeed the full binary law converges to the Haar binary law by applying the same smoothing comparison to mixed bad/safe products.

Thus even tests of all proper projected flag laws at arbitrarily high accuracy cannot replace the missing fourth-order correction; and finite coefficient triple exclusion does not imply the independent product. The examples establish positive and negative corrections by named relations without claiming that either can violate closed Lonely Runner.

Connections: [S537o support versus weighted cancellation](https://github.com/eliottcassidy2000/each-problem/commit/bc13946ba3dca1d54e3b670d2ba28d21a8e119f9), [S542 channel-preserving decoupling](https://github.com/eliottcassidy2000/each-problem/commit/e287888a35fdb20da8e24bb247c75537ef32c8ea), S544o positive smoothing. The peer's [alternating fourth-order dyadic correction](https://github.com/eliottcassidy2000/each-problem/commit/e7f7885f37ea18c7dcfcc3a01462086df2306693) independently distinguishes joint fourth-order effects from pair correlation in a different phase bank. Here the fourth-order correction persists at a fixed positive limit as every proper projection converges to independence.
