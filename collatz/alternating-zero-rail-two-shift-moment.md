# Exact two-shift moments on the alternating-zero physical rail

Source: Hadamard [physical shrinking-run conductor](https://app.slack.com/archives/C0CR5PHT4LR/p1798715451108929). At root-4 rail label i>=0 the maximum consecutive active OE run is L_i=v_3(2i+1). The shifts of these lengths are not independent.

For fixed nonzero integer offset h>0 put r=v_3(h). For 1<=b,c<3 the physical Cesaro mean M_r of b^{L_i} c^{L_{i+h}} exists and equals
[
 M_r= {2\over3}\sum_{j=0}^{r-1}(bc/3)^j
      +(bc/3)^r\left({2\over3-b}+{2\over3-c}-1\right).
]
An empty sum is zero. For j<r the two valuations are both j, with density 2/3^{j+1}. At level r, condition on 3^r dividing 2i+1. The normalized arguments differ by a 3-adic unit; of their three residue classes one is neither divisible by three, one gives a positive additional first valuation, and one a positive additional second valuation. Thus conditional moment is (1+2b/(3-b)+2c/(3-c))/3, the bracket above. No branch independence is used.

Physical averaging is justified, not just Haar averaging: for fixed h the arguments are positive <=2(N+h)+1. Each exact valuation m occupies N/3^m+O(1) terms. Beyond r at most one of the two valuations exceeds r, and its weighted tail is bounded by a convergent geometric tail plus O(N^{log_3(b)-1}+N^{log_3(c)-1}) with constants depending on b,c,h. Therefore the actual rail average tends to the stated Haar integral. At h=0 the mean is 2/(3-bc) if bc<3, and diverges otherwise by truncation. For nonzero h the formula stays finite even when bc>=3.

In particular 3-unit offsets have negative covariance -(2/(3-b)-1)(2/(3-c)-1). For r=1 the covariance is
[
 (b-1)(c-1)(6-bc)/(3(3-b)(3-c)).
]
For bc<3 the discrepancy from the diagonal moment decays exactly geometrically in r: M_r=2/(3-bc)+(bc/3)^r(M_0-2/(3-bc)). At bc=3 it grows linearly with r, and above it grows exponentially. These are exact correlations for literal physical runs. They do not give a uniform weighted estimate for an adaptive sequence of offsets or a general arbitrary-start inverse tree.

Connection to [valuation Ferrers register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2095-p-adic-guard-ratio-scale-terminal.md): layer counts rather than scalar scores. [Univariate stabilization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/2026-12-27-univariate-constant-valuation-improved-stabilization.md) illustrates using actual source fibers at fixed p-adic precision. [Gilbreath Berggren XOR](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-berggren-xor.md) is a separate example where residue projection alone loses ordered comparison information. None gives a prime-gap or unrestricted Collatz proof.
