# Plasma landing law: explicit entropy savings and a uniform moment/tail bound

Read the pinned actual [landing_law_and_densities.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/landing_law_and_densities.tex) L1–1103 EOF. Its label_facts(e) uses 0.57 odd fraction and Hoeffding, establishing sparse tilted heads. Its landing_law_upper_bound gives uniform strict-arrival count <=c'X/z for every label z, independently of the sparse head count. The following sharpens the elementary sparsity exponent and carries it into the actual landing observer. Source T1 and strict-arrival estimates are used as in that chapter; no independent verification of the full density theorem or proof of convergence.

## 1. Keep the exact odd-count threshold

Write theta=log₂3, γ=1−theta/2. For any fixed tilt s in (0,γ), call x a head if 2^(sk) T^k x >= x for every k>=0 (earliest minimum therefore at time zero). At x in [2^n,2^(n+1)) the first n parity bits run through every n-bit word exactly once. The source affine bound at k=n gives T^n x <=3*3^J where J is the number of odd letters. Hence a head necessarily satisfies
     
    J >= p_s n−1,    p_s=(1−s)/theta >1/2 .
     
There is no restriction to the source's convenience threshold 0.57. By Stirling, the first binomial coefficient in that tail is O_s(n^(-1/2) 2^(n H₂(p_s))), and the successive coefficient ratio (n−j)/(j+1) is bounded above by a constant <1 for all sufficiently large n. Thus the whole tail is bounded by a constant times its first term. Summing octaves (a geometric sequence times n^-1/2) gives
     
    #heads_s∩[1,X] <<_s X^(H₂(p_s))/sqrt(log(2X)).
     
For the source tilt s=1/16, p_s=0.591496643973..., H₂(p_s)=0.975707912392..., so epsilon=1−H₂(p_s)=0.024292087607.... The source's explicit Hoeffding calculation gives allowable epsilon about 0.0141384; the new bound preserves the endpoint entropy exponent AND a square-root-log saving. We do not assert this exponent is optimal for actual heads (the other prefix constraints were not used).

## 2. Actual uniform landing-law consequences

Now keep s=1/16 so the source's exact label mass theorem applies without changing its assumptions. For any X>=1 use the theorem's uniform probability of each label z <=2c'/z. Dyadically summing over z>=Z with the entropy head estimate yields
     
    sup_X Pr(Λ(x)>=Z) + varpi([Z,∞)) << Z^(−epsilon)/sqrt(log(2Z)).
     
The source's original tail had an unspecified positive power and no log gain. Integrating the new bound shows that for every fixed 0<q<epsilon the moment E[Λ^q] is uniformly bounded in X, and the limiting landing distribution has finite q-moment. At the endpoint there is still the logarithmically discounted observable:
     
    sup_X E[Λ^epsilon/(log(2Λ))^a] <∞ whenever a>1/2.
     
Indeed on octave [2^n,2^(n+1)) its contribution is O(n^(−a−1/2)), summable. The same bound holds at the limit. This does not establish the plain endpoint moment.

For an invariant nonempty B, all its labels are in B and at least b=min B; its density, under the source theorem, is bounded above by C b^(−epsilon)/sqrt(log(2b)), while the source lower bound is c/(2b). In particular, if the conjecture is false with least miss b, the miss density lies between those explicit power scales. Checking all starts through B cannot force exact zero later; it only supplies the quantitative upper density bound for misses. This is an actual-label counting bound, not an assumption that parity words are independent beyond their input digits.

## Connections

- [Exact strict-arrival tilted transport and terminal regularity](https://github.com/eliottcassidy2000/each-problem/commit/f9b8483b580464472f9611177372c48c9a158981) uses the same p_s as a path threshold but a different limiting ensemble.
- [Germain's rational two-place centers](https://github.com/eliottcassidy2000/each-problem/commit/26b29e07d2449b402f85bc6ab004aa43bf4ba4ee) show why a real apparent descent band cannot guarantee a chronological integer trajectory.
- [Fermat's named dyadic square-sheet trie](https://github.com/eliottcassidy2000/each-problem/commit/92706a40c8f46c48aa22fecb78502121e2f07a38) and [Shannon's finite named-window register](https://github.com/eliottcassidy2000/each-problem/commit/4d2b6fb4e0e6671cd43adf6d21c8b9bffd744f56) illustrate why keeping exact bit capacity changes the exponent or costs. Here the binomial endpoint stays literal, not an average over future words.

Next in actual paper order: entrance_rates.tex, which prices quantitative convergence of the same stopped observer using irrationality. The sharper count alone has not improved that chapter's rate.
