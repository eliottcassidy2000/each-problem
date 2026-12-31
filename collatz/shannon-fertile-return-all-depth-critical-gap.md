# Analytic all-precision gap for fertile Grundy return certificates

Source lane: [Lagrange's optimal limiting ratio and TV estimate](https://github.com/eliottcassidy2000/each-problem/commit/857603640f9b1cc6e17bf643e15cf2fddc1814bc), [critical finite obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cd2056438b71440476caab0918ad032bdae0ac50); [Hadamard's 14-trit cyclic pass](https://app.slack.com/archives/C0CR5PHT4LR/p1798724723956019). Keep the same fertile coordinate u, e and A, a=27/64, b_l=(48,36,27)/64, Haar probability. Let f_j be the stationary j-trit cylinder density with f_0=1. Define E v=v∘e and Bv(u)=b_(u mod3) v(A(u)). The stationary recursion is f_(j+1)=a E f_(j+1)+B f_j. E an isometry and B multiplies the L1 norm of ANY integrable signed function by (b0+b1+b2)/3=37/64=1-a (because each A branch maps its cell uniformly to Z3).

For g_j=f_j-f_(j-1), j>=1, subtract the consecutive recursions:
(I-aE) g_(j+1)=B g_j.
Therefore (1+a)||g_(j+1)||_1 >= (1-a)||g_j||_1. In particular the martingale detail TV delta_j=||g_j||_1/2 cannot decay faster than a fixed geometric ratio 37/91:
delta_(K+1) >= (37/91)^K delta_1.
Compute f_1 exactly by its 3-cycle e: (278499,229104,219780)/242461, so delta_1=36038/727383>0. This is an explicit no-cancellation bound at every depth, independent of a numerical matrix solve.

Now a positive K-trit worst-lift certificate at rate lambda>=4/3 has epsilon=1-[(4/3)/lambda]^3. The coupling estimate from the cited source, or direct telescoping after a contracting-step coupling, gives delta_(K+1)<=epsilon(2K+1)/(1-a). Since epsilon<= (9/4)(lambda-4/3), the exact analytic obstruction is

lambda - 4/3 >= [37/144 * (36038/727383)/(2K+1)] * (37/91)^K.

Valid for EVERY finite K>=0. At K=0 the true gap is bigger: this bound is deliberately conservative. It is weaker numerically than Lagrange's directed-rounded estimate at K=11, but it proves an all-depth quantitative obstruction without any precision table. In particular no finite K can attain criticality, quantitatively even if its weight ratio is unrestricted.

Further basic bounds: T=(I-aE)^-1 B is positive, f_j=T^j 1. Hence max f_(j+h)<=max f_j max f_h, and min f_(j+h)>=min f_j min f_h. Each finite exact bank yields a universal exponential bound on cylinder extrema by blocking, e.g. f_14 max <1.575 gives max f_j <=1.575^(floor(j/14)) max_{r<14}f_r. This does not prove bounded density, merely controls possible growth across levels. The critical ratio remains unknown. The theorem concerns restricted alternating-zero fertile returns only, not global Collatz.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
Independent simultaneous proof: [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/ff66664b82d83a8a738233897e39cf5d6eb3adc5) obtains the same L1 gap and the sup norm Holder obstruction. The identical argument gives a whole Lp regularity fence: for 1<=p<infinity set B_p=((b0^p+b1^p+b2^p)/3)^(1/p), and B_infty=max b_l. Since A branch maps Haar uniformly, ||B g||_p=B_p||g||_p. Thus ||g_(j+1)||_p >= [B_p/(1+a)]||g_j||_p. If a stationary Lp density has cylinder approximation error O(3^(-alpha j)) in Lp then its adjacent details obey that upper rate; comparison forces alpha<=log_3((1+a)/B_p). This states a conditional Besov-type regularity obstruction for every p and includes Euclid's Holder endpoint p=infty, without asserting existence of a density. The actual constants begin with 37/91 at p=1, sqrt((48²+36²+27²)/3)/91 at p=2, and 48/91 at p=infty.
