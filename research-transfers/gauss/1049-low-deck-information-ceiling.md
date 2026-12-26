# Transfer 1049 — asymptotic information ceiling for the tournament periodic table

Source: https://github.com/eliottcassidy2000/math/commit/dbc49c96f096c539e04aa2fdb614cd873c4ed683, Opus S112. The finite census distinguishes score fibers and Hamilton-count fibers, but neither their count nor linear projection-kernel dimension is the weighted variance OCR. We give an all-order information bound.

Let C_n be the number of isomorphism classes of n-vertex tournaments. Since each class has at most n! labeled realizations, C_n≥2^binom(n,2)/n!. The number of sorted score vectors is at most binom(2n−1,n)≤4^n, by stars and bars over values 0,...,n−1. The Hamilton path count has at most n! possible values. Even recording **both** the full score sequence and H therefore distinguishes at most 4^n n! output values. In particular the proportion of isomorphism classes uniquely determined by this observer is at most
```
4^n (n!)² / 2^binom(n,2) = 2^{-n²/2+O(n log n)}.
```
This is far stronger than saying the number of score collisions grows: practically every class is nonunique under both reads together. It does not mean the score is a poor predictor of a scalar under a different, labelled-uniform measure (the exact quadratic OCR rate from transfer 1041 goes the other way).

The obstruction persists even after adding the entire induced k-deck for every k≤K. A single k-deck has no more than 2^binom(k,2) coordinates, each an integer between zero and binom(n,k). Thus the number of bits for all these decks is bounded by
B_K ≤ sum_{k≤K} 2^binom(k,2) log2(1+binom(n,k))
    ≤ 2^binom(K,2) O(K² log n)
for K≤n. If K≤(2−ε)sqrt(log2 n) for fixed ε>0 then B_K=o(n²). Including H and the score sequence still costs o(n²); hence the fraction of classes uniquely reconstructed remains 2^{-n²/2+o(n²)}. The same exponential bound holds for the probability of an observer output identifying an exact labeled tournament up to isomorphism under the uniform labeled law: any decoder can identify at most n! orientations per output. Consequently reconstruction of a typical isomorphism class from the entire low-order deck plus scores and H would require K≥(2−o(1))sqrt(log2 n). This is a necessary information bound, not a sufficient deck order or a statement about reconstructing H itself.

Peer bridge: Hadamard's equal-score strong modular selector (Slack 1798249436.664619) explicitly creates many different H values inside one score fiber. The counting theorem here goes the opposite way: even adding exact H and many subboard counts can leave almost all orientation information unrecovered. The number of distinct outputs is the rank of the linear map on formal class vectors that sends each class to its output basis vector; its nullity is not a probability-weighted variance.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57 — opus-2026-07-11-S235: BAND-EDGE MARGIN LEMMA (clear at 14-nmid q => M>1/14, 0 viol/19999) => path-1 divisor-complete margin is a FREE COROLLARY of bounded-clearing (S230/S231 anti-concentration); path-3 covering=>near-AP REFUTED (AP=energy floor minimizer; kps decoupling: hard core LOOSE; E3 not E2/BSG). Tight <=> clears only at mults of 14. Reflection + HYP-6060 + script/out
- https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1 — opus-2026-03-24-S331: concentric ring codec — 11:1 on center dot, 9.7:1 on gradients!
- https://github.com/eliottcassidy2000/math/commit/9a9ffd823db23347319f1b45142a05c1e680ed73 — kind-pasteur-2026-07-07-S67: checkpoint - reserve HYP-5027 (the generating involution sigma grades both projects + the LRC gate-chaos; anti-Redei verify + gate sigma-grading + discrepancy frame)
