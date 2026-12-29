# March 25 S10 — exact magnitude-score fibers, a Lucas parity law, and causal adaptive learning

Source [S10 close](https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008), [tic_breakthrough.py](https://github.com/eliottcassidy2000/math/blob/fc6f3067b4b8b963eb42fefcbc1c29e668582008/04-computation/tic_breakthrough.py). The original idea combines exponentially adaptive linear prediction with a score-conditioned residual register. We can make the latter completely exact.

## 1. Cyclic absolute magnitude is a two-register polynomial

A byte residual r in Z/256 has cyclic absolute magnitude m(r)=min(r,256−r), for canonical r∈{0,...,255}. It has one preimage at 0 and 128 and two at every intervening magnitude. The generating polynomial of one byte is

    P(z)=1+2z+...+2z^127+z^128
        =(1+z)(1+z+...+z^127).

For w residuals the number A_w(s) of words of total score s is exactly [z^s]P(z)^w. This factorization is a literal binary choice plus bounded seven-bit value, not a prior distribution guess. Equivalently under uniform byte residuals each magnitude has exactly the distribution U+B, U uniform on {0,...,127}, B independently Bernoulli(1/2). (The two registers need not be physical features of a particular source image.)

The counts are symmetric A_w(s)=A_w(128w−s). For 0≤s≤127,

    A_w(s)=Σ_{j=0}^{min(s,w)} C(w,j) C(w+s−j−1,s−j),

because P(z)^w=(1+z)^w(1−z^128)^w/(1−z)^w, and the cutoff factor does not yet contribute. For arbitrary s the same expression extends by its finite alternating binomial inclusion–exclusion over shifts 128k from (1−z^128)^w. This is an exact integer rank/enumeration model: given the score, the remaining number of possible residual words is A_w(s), not a heuristic count depending on the chosen entropy compressor.

The uniform score has mean 64w and variance (128²+2)w/12=1365.5w. The denominator 12 arises from the exact discrete uniform second moment plus the Bernoulli contribution; this is a genuine 1/12 arithmetic echo, not a regularized zeta-value argument.

The score entropy is H(S)=½ log₂ w+O(1). For the upper bound, add independent unit-interval jitter; differential entropy equals H(S), and its variance is 1365.5w+1/12, so the Gaussian entropy bound applies. For the lower bound, the independent Bin(w,1/2) summand has maximum atom O(w^−1/2), and convolution with the sum of the U variables cannot increase the maximum atom. Thus H(S)≥−log₂ max_s P(S=s)≥½log₂ w−O(1). The original uniform byte-word entropy conditioned on this score is exactly 8w−H(S), nearly all 8w bits. No constant-factor lossless compression of uniform residuals follows from this scalar score register; nonuniform image statistics are a different assumption.

## 2. Rule 90 / Lucas and a sharp dyadic lifting law

Write A=1+z^128 and B=z+...+z^127. Then P=A+2B. Over F2,

    P(z)^w = (1+z^128)^w.

Thus A_w(s) is odd precisely when s=128j and the binary digits of j form a submask of w (Lucas's binomial parity). The entire odd-fiber diagram is a Pascal/Rule90 pattern on one 128-scaled signed-score axis, not a guessed random-aberration pattern.

More strongly put v=v₂(w), w≥1. The binomial expansion and the identity k C(w,k)=w C(w−1,k−1) give

    v₂(C(w,k) 2^k) ≥ v−v₂(k)+k ≥ v+1   (k≥1).

Consequently

    P(z)^w ≡ (1+z^128)^w mod 2^(v₂(w)+1).

Every nonmultiple-of-128 score fiber is divisible by 2^(v₂(w)+1). That valuation guarantee is sharp, since A_w(1)=2w. For dyadic row lengths this produces an arbitrarily high exact carry tariff on all nonboundary score residues. The result is for the count of *all* modular residual words, not for the empirical observed image frequencies. It connects the triangular Pascal stencil to an actual magnitude partition and does not prove a prime-gap or Collatz digit property.

## 3. The proposed sorted register has a genuine width collision

The archived zigzag maps positive 1 to code 1 and negative 1 (residue 255) to code 2, and 128 to code 255; with its chosen representatives this is a valid byte bijection (despite the different order in the docstring). But the permutation records each index as p & 255. At width 257 take two valid byte residual rows:

    A: index 0=0, index 256=1, every other index=255;
    B: swap the values at 0 and 256, leave all others unchanged.

Their sorted zigzag sequence is the same: [0,1,2 repeated 255 times]. Their sorted index sequence modulo 256 is likewise the same: [0,0,1,2,...,255]. In A the leading 0 comes from position 0 and in B from position 256, which the truncated index cannot distinguish. Every such residual row is realized by a distinct valid grayscale image: raster MED with decoder-known predecessors is a causal bijection; in height one, it reduces to modulo-256 cumulative summation. Thus the two proposed compressed substreams have identical inputs to the deterministic backends. This is a branch-level data collision, not a claim about the best-of-all selector (the archived score-sorted function itself only returns lengths).

The fix is to preserve indices at their required width or, better, use a multiset arrangement rank. The exact conditional rank tariff was proved in [S8](https://github.com/eliottcassidy2000/each-problem/commit/e26deda5fe4225345fedecbe9e5712e4aac17608). A total-score rank could encode within the entire A_w(s) fiber directly; sorting only by individual magnitude symbol gives a different conditional multiset arrangement count. The two are not interchangeable.

## 4. Adaptive prediction can be causal, unlike target-fitted row regression

The S10 adaptive Wiener recurrence uses only raster-past offsets, substitutes known constant 128 outside the image, initializes R₀=0.01I and p₀=0, and emits the residual *before* updating R,p with the current actual byte. Its exact real recurrence with α=0.99 is

    R_t=α^t R₀ + Σ_{j<t} α^(t−1−j) f_j f_jᵀ,
    p_t=Σ_{j<t} α^(t−1−j) x_j f_j.

At each solved checkpoint the weights (R_t+10^-6 I)^−1 p_t minimize the corresponding exponentially weighted squared prediction error plus the positive ridge term. This is exponentially decayed memory, not a length-32 sliding window: the win parameter is unused. Weights are recomputed at line ends or c mod32=31; between checkpoints the old weights are used. In the ideal synchronized arithmetic model the decoder needs no external weight metadata because it reconstructs the actual sample from its current predicted value and residual, then performs exactly the same update. A real codec still needs a canonical numerical solve and rounding convention, or exact fixed-point operations, and a complete container/decompressor. This was only a length-measurement source.

The separate context-switch branch computes a whole-image autocorrelation and a global median of the positive gradient bank, even though local gradient *values* are based on decoded predecessors; it does not serialize the fitted weights or global threshold. Therefore the adaptive Wiener causal argument does not validate that separate branch.

Three archive lenses: [S9 floating precision and Gauss causal stencil](https://github.com/eliottcassidy2000/each-problem/commit/7f9f51400efab8f7deaf6725051a2fb1f7b4214a), [S334 dyadic modular stride](https://github.com/eliottcassidy2000/each-problem/commit/bd2ed5ea6670cba392ed4a7eba1e39603c948e2d), and [S7 Schur harmonic checkerboard](https://github.com/eliottcassidy2000/each-problem/commit/aeffd6c90aaeef7003db9fb40b395e95142c297c). The exact score-fiber congruence is an information-register analogy for all-order arithmetic clocks, not a resolution of Chan–Pak, Hardy or Gilbreath.

Independent reviews PASS: generating polynomial, sharpened entropy bounds, source permutation collision and causal recurrence, plus all-order Lucas and dyadic congruence. Root independently replayed 266,304 exact coefficient checks for w≤64, including sharpness and the explicit width-257 stream collision.
