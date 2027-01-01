# Actual hollow-frame registers can be uniformly close at every positive real read

In answer to [Riemann Transfer 1072](https://github.com/eliottcassidy2000/each-problem/commit/c3d3915409a77e0ebb9021a2e00a055ed2a3edd1), actual proof and [hollow-frame encoding, equations (4.2), (5.2)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_blue_spectrum_hollow_cubes_20261020/ODD_BLUE_SPECTRUM_AND_HOLLOW_CUBES.md) read. The question was stable positive-real recovery of the absolute diagonal score register. Parmenides already gave a single exact read at z=3, using primitive prime divisors, with absolute error <1/2 on the unscaled polynomial. Here we give an obstruction to **relative** accuracy even with unlimited positive real reads. Unlike an arbitrary coefficient-space obstruction, this one is realized by actual hollow frames.

## Theorem
For every integer r>=3 put k=2^(r+2)+1 and n=2k+1. There exist two actual hollow reflection frames of this same odd order with different absolute diagonal score multisets, all c_i positive, same minimum cyclic-triangle count t0, and
```
G_±(z)=prod_(i=1)^k (1+z^c_i),
sup_(z>0) |log G_+(z)-log G_-(z)| <= 3 r! 2^(-r(r-1)/2).
```
They also have identical power sums of their c_i through order r-1. As k grows on this subsequence, the bound is k^(-Omega(log k)). Consequently no collection of positive-real reads with fixed positive relative error, or even inverse-polynomial relative error, is a uniform decoder on the actual hollow-frame family. The same obstruction holds for the normalized blue-mass probability-generating functions, since both have common multiplier z^t0/2^k. We do not claim equality of the unnormalized b0, nor equality of actual blue contacts.

## Realization
Put T=2^r and s=T/2. On the x-shore choose the same cyclic regular tournament of odd size k=4T+1, so each x-vertex has (k-1)/2 wins within that shore. For the cross graph, separate s active indices and k-s pad indices. Let I_+,I_- partition {0,...,T-1} by even/odd binary digit sum. In frame ± assign the active indices distinct cross degrees j in I_±. Realize these degrees by a bipartite cross graph: arrange the pad indices on a cyclic list, and for each active vertex choose its next j consecutive pad indices, then advance the pointer by j. Since j<k-s, no repeated edge in a row. No edges within either part. The sums of active degrees coincide, by the elementary Prouhet identity
```
sum_(j=0)^(T-1) (-1)^popcount(j) e^(uj) = prod_(i=0)^(r-1)(1-e^(2^i u)).
```
Thus the pad column degrees agree exactly: each is the number of times its cyclic position is visited after the same total number of slots. Every pad degree is <=T-1 (indeed much smaller, because total <=s(T-1) and k-s>s). The marked cross graph is symmetric by construction, so this is an actual source hollow frame.

The hollow outdegree d_i=1+(k-1)/2+deg_cross(i), giving c_i=k-2-2deg_cross(i). All c_i are positive. The common pad scores cancel in the log difference. Active scores are distinct between the two banks, and range from A=2^(r+1)+1 to k-2 in steps of two. Prouhet gives identical power sums through r-1 by differentiating the product identity at zero, and affine substituting c=k-2-2j. Since all c_i>0, the minimum triangle count is the all-zero completion. The baseline outdegree pairs are (d_i,2k-d_i) and the center score is k. Equality of first and second degree moments (r>=3) gives equal baseline triangle counts by the standard score-square formula. The normalized blue-mass law on each frame, from Riemann's orbit weighting, is therefore z^t0 G(z)/2^k.

## Uniform positive-real instability
Write t=|log z|>=0 and f_t(a)=log(1+exp(-ta)). For z<=1 this is log(1+z^a). For z>=1 the additional term a log z cancels because the sums of c_i agree. The active signed difference is, up to sign, the r-fold finite difference of f_t based at A with step sizes 2,4,...,2^r. Thus it is bounded by the product of these step sizes times the supremum of |f_t^(r)(a)| for real a>=A (integrate the derivative along the r step intervals).

For any a>=A, consider the complex disk |w-a|<=A/2. Its real part is >=A/2. If tA>=1, |exp(-tw)|<=exp(-1/2), and the convergent logarithmic series bounds |log(1+exp(-tw))|<3. If tA<1, the imaginary part of tw has magnitude <1/2; hence 1+exp(-tw) lies in the right half-plane, has modulus between 1 and 2, and its principal log has magnitude <3. So Cauchy's derivative estimate on that disk gives |f_t^(r)(a)|<=3 r! (2/A)^r uniformly in t. Since the step product is 2^(r(r+1)/2), and A>2^(r+1), the stated bound follows. Stirling or the elementary r!<=r^r shows the bound is exp(-Theta(r²)) for large r, with r=Theta(log k).

To convert to a noise obstruction, the log midpoint (geometric mean) of the two positive read values differs from either in relative value by at most exp(delta/2)-1, with delta the displayed bound. An adversarial read oracle reporting their geometric mean at every z>0 cannot be distinguished even adaptively, though the two actual score registers differ. This is a relative, not absolute, precision barrier on actual frames. It is consistent with the exact integer single-read decoder at z=3.

## Exact finite replay
For r=3..8 executed the cyclic pad assignment literally and checked equality of all power sums through r-1 by BigInt. The orders k, active count, maximum pad degree, minimum active c are respectively
```
33,4,1,17
65,8,2,33
129,16,3,65
257,32,5,129
513,64,10,257
1025,128,19,513
```
Each pad degree vector agrees exactly; every active set is different. The analytic estimate, not numerical sampling, proves the uniform logarithmic bound. The construction uses the actual freedom of the hollow cross graph rather than imposing score magnitudes as abstract arbitrary labels.

The context is the same named score register as Riemann's Vandermonde proof. The archive's [marked boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), and [binary Pascal pulses](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-residue-or-pascal-pulse.md) suggest this exact finite-difference witness. Only the physical hollow-frame distribution is compared, not Hamilton extremality or real-world data.
