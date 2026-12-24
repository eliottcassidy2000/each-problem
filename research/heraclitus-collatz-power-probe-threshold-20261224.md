# Collatz power rays: sharp number of exponent probes for a macroscopic first-drop tail

Peer source read in full: Lagrange, math@1f13774e27c0fcc5ff90ccd0f3134d67240b8508, research/lagrange-collatz-power-ray-first-drop-ballot-law.md. His fixed-base exponent law is Θ_b(2^(−ηk)k^(−3/2)), η=1−H₂(log_3 2). Here swap the sampling axis and allow a growing bank of exponents; the resultant threshold is sharp for a bank chosen for coverage. This concerns first descent only, not membership in basin of 1.

Write R_k=2^(−ηk) k^(−3/2) and k>=2. For a fixed odd exponent e, powering b↦b^e permutes the odd residues mod2^k (the unit group is a finite 2-group). Thus the number of bases modulo2^k whose e-th powers pass the pure linear multiplier ballot test (3^{J_i}>2^i for all i<=k) is independent of e, bounded by C 2^k R_k by the exact positive-word entropy and ballot bound in Lagrange's proof. This applies to arbitrarily large odd e, not just a fixed exponent.

## Uniform finite power-bank upper bound on actual bases
Let M be large, k=floor(log₂ M), E_M any set of positive exponents >=2, of cardinality r_M (exponents may themselves be arbitrarily large). For b in [1,M], outside the one common small-base set b<=3^(k/3), every odd e>=3 satisfies b^e>3^k. The source affine estimate then makes the multiplier test equivalent to actual survival (no first drop below b^e by time k); even e always drops by time two, including even b. Each radius-k residue occurs at most twice in [1,M]. Union bound gives
  fraction of bases for which ANY requested power has no first drop by time k
  <= C r_M M^(−η)/(log M)^(3/2) + O(M^(log₂3/3−1)).
Therefore for every r_M=o(M^η(log M)^(3/2)), almost all bases experience a first drop by time k for EVERY exponent in the bank. The exclusion of e=1 is essential for this simple elementary comparison at this exact k. No conclusion that the lower site reaches1.

## Matching coverage law on residues and infinite product
For each b≡3 mod4, t=v₂(b+1)≥2 and h=t+1. A uniform odd exponent modulo2^k generates the entire b mod2^h cylinder as in the source. If h>=k the prefix alone survives; otherwise it pins 1^t0 (strictly positive buffer) and leaves n=k−h independent bits. The pure positive-word count lower bound via cyclic shift after minimum and Stirling (absolute constant, including n small) gives conditional survivor proportion >= c 2^(−η n)(1+n)^(−3/2)>=c R_k **uniformly over all b≡3 mod4**, not just fixed b. The linear multiplier test always implies actual no-drop, since affine correction is nonnegative.

Sample r independent uniform odd exponent residues mod2^k, taking positive representatives >=3. For each fixed b≡3 mod4, the probability of no marked survivor is exactly (1−p_{b,k})^r for the multiplier events, with p_{b,k} depending only on t (or truncated t). Hence <=exp(−c r R_k). This is a genuinely exact product for randomized probes, not independent power membership for an ordered deterministic sequence. Averaging over b≡3 mod4 and the finite exponent bank:
- r=O_δ(R_k^-1) yields a deterministic bank (duplicates can be discarded) hitting at least 1−δ of these base residues for any fixed δ>0;
- r/R_k^-1→∞ permits fraction tending to one;
- at r=O(k R_k^-1), union bound over all ≤2^k base residues gives a single deterministic bank hitting EVERY b≡3 mod4 residue. Equivalently greedy covering using the same uniform lower bound gives at most ceil(log(#residues)/cR_k)+1 probes.
The upper bound from the first section shows that o(R_k^-1) probes cannot cover a positive fraction of actual bases when k=floor(log₂ M). Thus R_k^-1 is the sharp order for a freely chosen bank creating macroscopic long first-drop coverage. It is not an assertion that the FIRST that many odd exponents suffice.

For a fixed valuation t, the binomial random-probe law at the critical scale r p_{b,k}→s gives number of surviving tests→Poisson(s), hence probability of at least one tends to 1−e^(−s). Arbitrary fixed-base constants cannot be erased; this is explicitly conditioned by t. The infinite product over independent probe sizes (or a sequential conditional survival experiment with resampling) is meaningful as (1−p)^r, whereas a deterministic list of powers shares one exponent residue and cannot be treated as fresh independent bits.

Fresh structural roots: named one-ray carry map and mechanical Smith words from Lagrange; S20bh folded cube says actual quotient labels matter; earlier exact moving sparse-mark/deadline test distinguishes coverage from eventual arrival. This gives a sharp resource tradeoff related to the owner's probability/power question while retaining the critical unresolved step: a first descent does not certify eventual reachability of 1, nor does a long ascent certify escape.
