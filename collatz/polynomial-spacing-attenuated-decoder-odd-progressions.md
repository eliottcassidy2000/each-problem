# Attenuated root-spacing decoder on arbitrary polynomial degrees and thin odd progressions

This is a transfer of the seminar's checked [weighted inverse bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798458961950239) and [later-cut correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798459062762039), together with the [physical paying pivot](https://github.com/eliottcassidy2000/each-problem/commit/6783ddaeb9edf7f46c27a05d338716a4a5398e64). The transfer applies to any two fixed polynomials of unequal positive degrees, not only the square/linear pair. It does not independently certify the peer's numerical pressure constant; the statement is formulated in terms of any certified uniform inverse pressure.

Assume a uniform inverse-word counting bound: for any fixed positive endpoint and length s the number of valid shortcut inverse words of that length is O((s+1)^C Lambda^s), with Lambda>1 (the peer's weighted bound at x=3/4, G<=Lambda=1.335203 gives this by summing over the odd count if the full certificate for that G applies; alternatively the directly proved mod-9 scalar pressure gives a weaker explicit Lambda without numerical input).

Let P,Q be fixed positive-leading integer polynomials with D=deg P>m=deg Q>=1. Put c=log_2(3)/2. For each fixed epsilon>0, on a density-one set of n in [M,2M], no same-time join occurs by

(D-1+c+1/log_2 Lambda-epsilon) log_2 M.

The same holds for any fixed bounded unequal-time lag, with maximum time used. More generally if n is sampled in a single odd-step progression q within the whole dyadic shell [M,2M), let N be its number of samples, assume N>=M^rho for some fixed rho>0, and allow q and residue to vary with M. No join occurs for a density-one fraction of these samples by

(D-1)log_2 M + log_2 q + (c+1/log_2 Lambda-epsilon)log_2 N.

This is a decoder theorem in terms of root spacing, not a parity prediction beyond the first approximately log_2 N free-input bits. The progression itself need not have positive natural density.

## 1. Good physical samples and the earliest paying pivot

For fixed lag cap, exclude ratio windows where a power 2^j3^h (bounded j, integer h) is within relative log^-A M of P(n)/Q(n), as in the mixed-degree proof. The ratio is monotone and varies by a bounded factor on the dyadic shell, so only O(1) such powers occur near it; preimage length O(M log^-A M) per window. Any odd-step progression spanning the shell has relative excluded count O(log^-A M+1/N). Away from them, equal endpoints force at least one arm's normalized intercept to be >= its starting value/polylog M. This follows by taking the sign of the exact affine equality after normalizing the slopes (the bounded lag factors are already included in the excluded powers). The sign forces the lower scaled initial arm to pay the discrepancy. The maximum individual odd-site normalized intercept term then gives a physical pivot of height O(polylog M) on that arm: if I is the total intercept, one term q>=I/k and q times its physical site value is (start+I_before)/3. Since the other stages cannot enlarge I_before beyond I, that height is <=k(1+start/I)/3=O(polylog M) at any O(log M) horizon.

On the odd progression n=a+qj the Haar law of n is exactly uniform modulo 2^v because q is odd. The derivative-cylinder polynomial concentration theorem thus gives k_0=(1/2+o(1))L odd letters on P in the first L=floor(log_2 N-C log_2 log N) steps, outside an o(1) proportion uniform in q and a. The event of atypical count depends on n mod 2^L; counting along j pays <=2^L/N. No assertion about parities after L is made.

## 2. Attenuated cut and the spacing decoder

Consecutive P-values on the progression are separated by Omega(q M^(D-1)). Let S=(D-1)log_2 M+log_2 q. Choose a later fixed cut R=floor(S+(c-epsilon/3)log_2 N) (assuming epsilon small; larger positive epsilon follows from a smaller one).

For any actual cut time v<=R with v>=L, the normalized intercept of P is bounded by

I_v <= 2^(L-k_0) + 2^v/3^k_0.

The first term is N^(1/2+o(1))=o(q M^(D-1)) since D>=2 and N<=M; the second is <=2^S N^(-epsilon/3+o(1))=o(q M^(D-1)). For v<L, the crude total intercept bound <=2^v is enough if v is well before L; for any v<=L one can simply use monotonicity I_v<=I_L<=2^(L-k_0), because normalized intercept sums are nondecreasing along the physical word. Thus every prefix of length v<=R has intercept smaller than the spacing. Given its endpoint U and its exact odd count k, the receipt 2^v U/3^k=P(n)+I_v determines at most one sampled root n. This is a counting decoder of actual roots; no need to enumerate the prefix word.

## 3. Count on either paying side

The proposed join horizon T is O(log M). If the paying pivot is on Q, from its O(polylog M) possible physical heights and O(log M) remaining durations one can replay the deterministic forward map to produce the common endpoint z. If the paying pivot is on P, use its physical height directly as z and its own time u as the horizon for decoding P. Thus in either case we have only polylog M possibilities for an actual P endpoint z and its elapsed time v<=T (fixed lag can add a fixed number of steps to the horizon, absorbed in constants).

If v<=R, the spacing decoder directly counts at most one root per k and z,v. If v>R, enumerate the inverse suffix of length v-R from z. The uniform inverse bank gives at most O(polylog M Lambda^max(0,T-R)) candidate values U at R. Each U and k identifies at most one root. Hence the number of good roots joining is at most

polylog(M) Lambda^max(0,T-R).

For T<=S+(c+1/log_2 Lambda-epsilon)log_2 N, we have T-R <=(1/log_2 Lambda-2epsilon/3)log_2 N+O(1), so this count is O(N^(1-2epsilon log_2 Lambda/3) polylog M)=o(N), because N>=M^rho. Add the discarded o(N) roots. This proves the theorem and handles both signs without a distinct late odds-cap formula.

For a full dyadic interval q=1 and N=M, this reduces to the asserted degree-dependent delay above. For sample count N~M^(1-theta) with odd progression step q~M^theta, the proved coefficient in log_2 M is D-1+theta+(1-theta)(c+1/log_2 Lambda-epsilon). The explicit spacing gain theta is distinct from the shortened early parity-information bank (1-theta); simply replacing M by N in the ordinary theorem loses the root scale.

The square/linear case is consistent with the peer's more finely optimized 4.192 constant; this theorem trades that specialized last margin for generality. It gives no information about eventual joining or individual integer convergence.

Three archive lenses: [Golay/Dynkin tripling tower](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584) separates dyadic input from ternary chart; [polarized band-gap reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1009-from-opus-2026-06-06-opus-s699jk-polarization-ope.md) motivates separating two sign branches; [half-grid ring/class audit](https://github.com/eliottcassidy2000/math/commit/fbc89240231927f0eb6d1039d4006fd60d8b08d6) illustrates why an affine lattice chart should preserve its actual spacing. These are conceptual connections; the decoder and sample count are proved directly.
