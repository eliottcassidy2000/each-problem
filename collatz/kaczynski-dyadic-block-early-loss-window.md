# A dyadic-block improvement to the early loss window

Source: Hadamard's January 2 early-loss estimate (https://app.slack.com/archives/C0CR5PHT4LR/p1798866535435729); use its shortcut parity clock and correction increment, not any claim of convergence.

For a positive start n, write k_j(n) for its first j odd letters. The nonnegative increment is Δ_j(n)=2^j 3^{-k_j(n)-1} if letter j+1 is odd, and zero otherwise. The endpoint decrement is at most Δ_j(n)/n². For a dyadic block I_b=[2^b,2^{b+1}) of integers, its first b parity words occur exactly once each: the shortcut map's parity prefix is bijective modulo 2^b, by the usual affine difference formula, or induction adding one binary digit.

If j<b, every j+1 parity word occurs 2^{b-j-1} times, giving
Σ_{I_b} Δ_j/n² ≤ (4/3)^j/(6·2^b).
If j≥b, simply retain the actual first b letters, k_j≥k_b. Then
Σ_{I_b} Δ_j/n² ≤ (2^j/3)·(1+1/3)^b/4^b = 2^j/(3^{b+1}).

For X=2^B, sum b≥B. The j<b contribution for j<B is ≤(4/3)^j/(3·2^B); summing j=0,...,B−1 gives ≤(2/3)^B. For j≥B the j<b contribution is ≤(2/3)^j/6, summing to ≤(2/3)^B/2. The j≥b contribution summed in b=B,...,j is ≤2^j/(2·3^B); summing j≤J gives <2^J/3^B. Consequently the total decrement from all n≥2^B through clock J is bounded by

   (3/2)(2/3)^B + 2^J/3^B.

For B=floor(m/8), the whole high-start early-loss sum is o(1) for J≤(log₂(3)/8−ε)m ≈ (.1981203−ε)m, improving .176674. This uses the exact dyadic physical prefix instead of assigning each residue a worst-case first lattice point. There is no late-time estimate here, no assertion about an unrestricted sum or individual positive-integer descent.
