# The binary macro address bank also mixes on a logarithmic TV scale

Use the [macro convolution normalization](https://github.com/eliottcassidy2000/each-problem/commit/307196e50e255caa19a1ff25c342299093dd9b3d): after multiplying by a unit, an h-fold sum has law nu of
```
X = sum_(0<=i<k) D_i (P/Q)^i mod P^k,
D_i independently Bin(h,1/2),   P>Q, P odd, gcd(P,Q)=1.
```
Put beta=Q/P and rho=product_(j>=1)|cos(pi beta^j)|>0. For any fixed epsilon>0, if h<=(1-epsilon)log k/(-2 log rho), then the total variation distance of nu from uniform tends to 1. Combined with the previous L2 upper bound, this gives order log k in TV too. The constants need not be sharp. The [exact carry-state thresholds](https://github.com/eliottcassidy2000/each-problem/commit/641879e771670290ac18755d4b94e3d081c83ed4) are compatible with this frequency argument: full support does not imply mixing.

For s=1,...,k define the character chi_s(x)=exp(2 pi i Q^s x/P^s). Under nu it is literally
```
chi_s(X)=exp(2 pi i sum_(i<s) D_i beta^(s-i)).
```
Terms with i>=s are integers in that character. Its mean magnitude is at least rho^h. Align each character by a deterministic unit phase so that its mean under nu is nonnegative real, and sum their real parts to get T. Under uniform probability the mean of T is zero and its variance is at most k: the characters and their conjugates have distinct conductors across different s.

Under nu, E T>=k rho^h and Var T=O_(P,Q)(k log(h+2)). For s<t, delete digits i<s from chi_t to get a bounded character test independent of chi_s. Its pointwise change is at most 2 pi h beta^(t-s+1)/(1-beta), using D_i<=h deterministically. The covariance of the aligned real parts therefore has absolute value O_(P,Q)(min(1,h beta^(t-s))). Summing this bound over gaps costs O(log(h+2)) per index. No independence of the untruncated tests is assumed.

At the threshold k rho^h/2, Chebyshev bounds the uniform false-positive probability by 4/(k rho^(2h)), and the nu false-negative probability by O_(P,Q)(log(h+2)/(k rho^(2h))). In the stated range both vanish, since k rho^(2h)>=k^epsilon. This supplies a specific distinguishing event rather than inferring TV from a large L2 statistic. It is a convolution result for independent address samples, not a claim about a selected physical Collatz orbit.