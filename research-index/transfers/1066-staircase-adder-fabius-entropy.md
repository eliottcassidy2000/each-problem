# Transfer 1066 — the redundant staircase adder has a literal Fabius carry channel

Pinned [Kind-Pasteur March 22 S20am](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b), index 802/raw803. The source compares independent staircase range digits with the actual Hamilton count. Its output itself contradicts its asserted sum, perfect channel, and linear-circuit narrative. Here solve the additive channel exactly at every order, including its asymptotic entropy and marked carry distribution. The difference from the genuine H channel is explicit.

## Audit: capacity is not a range, nor entropy, nor H

Set m=n-2. There are m(m+1)/2 independent fair tile bits, with n-1-d=m+1-d bits at range d=1,...,m. Define the additive proxy

    A = sum_d 2^d * sum of bits in row d,
    S=A/2.

The exact maximum A is 2^n-2n, NOT 2^(n-1)-2; equivalently S_max=2^(m+1)-m-2. For n5 this gives A_max=22, matching the run but not the prose. Every integer 0,...,S_max occurs: as weights are added in nondecreasing order, when adding a new weight 2^j the previously available sum interval already covers 0,...,2^j-1 (there is at least one smaller weight of each power). Thus the intervals meet or overlap, and induction gives the whole support. This is a property of the additive proxy only.

The actual Hamilton count H at n5 on the fixed-path input has distribution {1:1,3:3,5:10,9:18,11:11,13:13,15:8}; entropy ≈2.5126 bits and H=7 absent. Even at n4, two overlapping tile flips may have nonzero mixed derivative. Adding a constant to an observable does not change information, and the DC Walsh energy is not explained variance or neural depth. The exact output entropy is mutual information only for the stated uniform input and deterministic read, while noiseless scalar channel capacity over arbitrary input distributions is log2(number of attained outputs).

## 1. Exact redundant adder decomposition

Index rows in reverse r=m+1-d so X_m=S/2^m=sum_{r=1}^m 2^(-r) Bin(r,1/2). Represent the independent bits as epsilon_(r,j), 1<=j<=r. Column j=1 gives one token of each binary weight, hence

    S=U+V, U uniform on {0,...,2^m-1}, V independent.

The other columns contain all remaining bits. Set N=2^m. V_max=N-m-1 (<N). Thus the exact residue S mod N is uniform, for every fixed value of V. The entire additional information in S over its m uniform low bits is **one binary carry** C=floor(S/N)∈{0,1}. If the low residue is a, then

    Pr(C=0 | S mod N=a)=Pr(V<=a),
    Pr(C=1 | S mod N=a)=Pr(V>a).

Proof: p(S=a)=Pr(V<=a)/N and p(S=a+N)=Pr(V>a)/N; for each V exactly one U produces a given residue. At high residues V_max<=a<N the carry is certainly zero. The maximal point probability is exactly 1/N and attained at precisely m+1 sites a=V_max,...,N-1 (V has positive mass at both extreme values and full consecutive support by the same binary argument). For m=1 this includes the entire two-point output. Thus min-entropy is **exactly m**, and the whole scalar Shannon entropy is

    H_2(S)=m + N^(-1) sum_{a=0}^{N-1} h_2(Pr(V<=a)),

where h_2 is binary entropy. This identity keeps the named binary overflow rather than attributing actual Hamilton interactions to integer carrying.

## 2. Exact Fabius limit and monotone entropy offset

Couple all row lengths with the same infinite bank of independent bits. Then

    X_m -> X=sum_{r>=1}2^(-r)sum_{j<=r}epsilon_(r,j)
          = sum_{j>=1} 2^(1-j) U_j,

where each U_j is independent uniform on [0,1], since the j-th column is its ordinary binary expansion. This is the classical dyadic uniform-sum distribution. In particular V/N tends to Y=X'/2, an independent half-copy supported on [0,1]. Let F be the CDF of Y. It is the Fabius CDF (see Billey–Swanson [Generalized uniform sum distributions](https://escholarship.org/content/qt7p7557d3/qt7p7557d3.pdf?t=re6gr1#page=27) for the classical identification). The limiting density of X is f(x)=F(x) on [0,1], f(x)=1-F(x-1) on [1,2], and zero outside: convolve Y with U_1. In particular 0<=f<=1, symmetric in x about 1, with f(1)=1. The variance limit is sum_{r>=1} r*4^(-r)/4=1/9.

The exact finite carry formula gives

    H_2(S)=m + c_F + o(1),
    c_F=integral_0^1 h_2(F(t))dt
       = - integral_0^2 f(x)log2 f(x)dx.

To see convergence directly, V_m/N differs from the infinite Y by at most (m+1)2^-m (sum of the omitted row contributions). The first surviving uniform summand of Y has width 1/2, so its density is bounded by 2 by convolution. This shows uniform convergence of the finite CDF to F. Uniform continuity of binary entropy and ordinary Riemann sums prove the limit. In particular no asymptotic entropy approximation for the hard integer H is being assumed.

In fact the offset H_2(S)-m is **monotonically nondecreasing**. Let Z_m=X_m+2^-m U_ind where U_ind is independent continuous uniform on [0,1]. Its density f_m is piecewise constant, and h_2(Z_m)=H_2(S)-m exactly by the disjoint cells. Now X_(m+1)=X_m+2^(-(m+1)) Bin(m+1,1/2). Split off one fair bit from this last binomial; adding it to the new independent uniform dither gives a uniform on [0,2] times 2^(-(m+1)), which is precisely the old dither law. Thus Z_(m+1) equals in law Z_m plus an independent 2^(-(m+1)) Bin(m,1/2). By conditioning on the added noise, differential entropy cannot decrease. This uses only finite convolutions with bounded densities, not an unproved smoothness assumption.

Uniform-input entropy efficiency of the additive proxy is thus

    (m+c_F+o(1))/(m(m+1)/2) ~ 2/n,

and its uniform-input gap from capacity tends to 1-c_F bits, since its support has 2^(m+1)-m-1 values. The leading loss is order n² input bits; by contrast the structured carry contributes fewer than one bit.

## 3. Independent exact-convolution replay

Multiply the probability polynomials product over r=1..m of ((1+z^(2^(m-r)))/2)^r by repeated shifts/adds. This is an exact dyadic polynomial recursion (double arithmetic for the numerical logs below). Values:

| n | additive entropy H_2(S) | offset H_2(S)-(n-2) |
|---:|---:|---:|
|3|1|0|
|4|2.25|0.25|
|5|3.3744996115|0.3744996115|
|6|4.4131238203|0.4131238203|
|7|5.4240994577|0.4240994577|
|8|6.4272640419|0.4272640419|
|12|10.4285303420|0.4285303420|
|16|14.4285379687|0.4285379687|
|19|17.4285380084|0.4285380084|

Through n19 the peak mass was exactly 2^-(n-2), as proved. Numerical approximation suggests c_F≈0.42853801 bits (not asserted as certified eight-decimal rounding; the exact integral and convergence proof are the mathematical result).

## 4. Distinguish genuine Hamilton information

A uniform fixed-path tiling has the same H distribution as a random labeled tournament size-biased by H. Indeed condition the labeled tournament on a prescribed ordered Hamilton path. For any relabeling-invariant observable, averaging the conditioning over the n! orders counts exactly H(T) successful orders of board T. If p_h is the fair distribution, the tiling law is q_h=h p_h/E_fair H, with E_fair H=n!/2^(n-1). Thus the true tiling-channel input/output statistic is an **H-size-biased discrete law**, not the Fabius proxy. For n5 the source's true entropy 2.5126 is substantially less than the additive 3.3745, but the entropy order at arbitrary n is not established. In every case H<=n!, so its entropy divided by m(m+1)/2 tends to zero (at most O(log n/n)) even if the proxy and actual H entropies have different growth. This does not prove close approximability of H by range digits.

## Three archive lenses and supporting searches

* [Staircase tomography and entropy](https://github.com/eliottcassidy2000/math/blob/a91c26f4dd480ec308c29c3e9290513410cf89a7/05-knowledge/results/littlewood_archive_staircase_tomography_and_entropy_20261211.md) retains the full vector of range and row sums, with a different information budget. The present positional encoding discards that vector.
* [Witt carry pools and digit lower thresholds](https://github.com/eliottcassidy2000/math/blob/a91c26f4dd480ec308c29c3e9290513410cf89a7/research/witt_carry_pools_digit_lower_all_weight_thresholds_20261215.md) distinguishes actual carry thresholds from an independence assumption; here independence is explicitly on separate tile variables.
* [Coefficient tiling prime bridge](https://github.com/eliottcassidy2000/math/blob/a91c26f4dd480ec308c29c3e9290513410cf89a7/05-knowledge/hypotheses/HYP-2450-coefficient-tiling-prime-bridge.md) tracks fiber entropy rather than collapsing to an output count.
* Peer [fixed path endpoint Walsh signal](https://github.com/eliottcassidy2000/each-problem/commit/9114f3e8999986900350a33789320c9786603021) shows the actual triangle statistic on a planted path does not follow the scalar positional capacity. Searches for Fabius in math, abstract-structures, numerology, translations and each-problem found no earlier same adder connection.

Next: estimate the information carried by the actual size-biased H beyond the positional-proxy scale, for example by a named digit/carry conditional variance or a rigorous anti-concentration theorem. The present calculation is not an attainable-H theorem, and the Fabius density is a classical function, not a new special function.
