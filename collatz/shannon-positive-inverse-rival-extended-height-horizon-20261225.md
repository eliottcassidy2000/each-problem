# Positive inverse rivals: a larger finite-height horizon

Extend [Fermat's finite-height inverse count](https://github.com/eliottcassidy2000/each-problem/commit/e37485cc2f7c79b26e93a49f5d51062f731c8845) and [the adaptive Haar entropy tail](https://github.com/eliottcassidy2000/each-problem/commit/2d92b61a6cf02696222cdb86b033229ad1d6db81). We can go beyond the depth at which each ternary congruence has many actual positive representatives, by counting the one-representative term separately.

Let theta=log2 3, f=theta log2(theta)−(theta−1)log2(theta−1)=1.5056438879463..., rho=2^f/3=.9465045768.... On actual integer starts y in [Y,2Y], count those admitting a positive smaller inverse predecessor with k0≤k≤L inverse odd operations and arbitrary total shortcut duration K. For every fixed eta>0, take
```
L = floor( log2(Y)/f + (1/(2f)−eta) log2 log2(Y) ).
```
Then, uniformly for 1≤k0≤L and large Y,
```
# starts ≤ O( Y rho^k0 / sqrt(k0) + Y (log Y)^(−f eta) ).
```
In particular if k0 tends to infinity, these rivals occur on o(Y) integers through this horizon. The leading horizon is 1.0526808586... log_3 Y, rather than log_3 Y, with a further logarithmic gain. This is a bounded-height statement with a specified maximum odd duration, not an estimate over all inverse words.

Proof. For a legal inverse word let i_j be the ordinary position of its j-th odd inversion. Its exact affine expression is
```
y' = (2^K/3^k)(y−B),  B=Σ_(j=1)^k 3^(j−1)/2^i_j.
```
Since i_j≥j, B≤(3/2)^k−1. Throughout the displayed horizon this is Y^(.388514+o(1)), less than Y/2. If 0<y'<y, then 2^K/3^k<1/(1−B/y)<2; thus K<theta k+1. Count all possible tapes up to that duration, no terminal mark restriction: by the hockey-stick identity and Stirling their number is O(2^(f k)/sqrt(k)), uniformly. A fixed inverse tape occupies at most one input congruence class mod3^k, since its numerator must be divisible by 3^k; therefore at most O(Y/3^k+1) starts in the physical interval. Summing over k yields
```
O( Y Σ_(k≥k0) rho^k/sqrt(k) + Σ_(1≤k≤L) 2^(f k)/sqrt(k) )
= O( Y rho^k0/sqrt(k0) + 2^(f L)/sqrt(L) ).
```
The first sum is the familiar geometric tail; the second is the one-actual-representative price when 3^k>Y, which need not dominate immediately at k=log_3 Y. Insert the chosen L to finish. No assumption of independent residues, integer equidistribution at infinite depth, or recurrence is used.

For the simpler L=floor(log2(Y)/f), the second term is O(Y/sqrt(log Y)). The bound improves the finite integer horizon by 5.268...% in the leading log_3 scale. It does not establish a forward descent or a universal smaller-rival statement. Words beyond this explicit height horizon still require a different argument.
