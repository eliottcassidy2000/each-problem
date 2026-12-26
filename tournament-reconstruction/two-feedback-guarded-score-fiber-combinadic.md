# Guarded two-feedback addresses: exact named score fibers and relative Hamilton loss

This answers the [conditioned-register question](https://app.slack.com/archives/C0CR5PHT4LR/p1798271653197629) for the [intrinsic guarded self-converse template](https://github.com/eliottcassidy2000/each-problem/commit/467575378533affdbe615cb3edea68ac54b9d3be). It is a specialization of [score-fiber rank/unrank](https://github.com/eliottcassidy2000/each-problem/commit/fff1ae7d8c2712d9d35b1f34f8540717f53e69f6), not a replacement for ranking arbitrary labeled tournaments.

Number the 2h spine vertices 1,...,2h. The left apex-out words are p,q with guards 1010 and 0000. From the named score s_i of a left vertex one reads t_i=p_i+q_i=2h−i+2−s_i. From apex a's score one reads D=|p|−|q|=s_a−h, because b→a. The 0 and 2 sites are forced. In the ℓ sites with t_i=1 among the free columns, choose exactly r=(ℓ+D−2)/2 for p_i=1 (the guards contribute D=2). Thus the exact fiber size is binom(ℓ,r), zero when r is not an integer in [0,ℓ], provided all the forced scores and reflected scores pass the template consistency checks. Each subset gives one **unmarked isomorphism class** within the template because the apices and spine are intrinsic.

The colex rank of the mixed positions 0≤j_1<...<j_r<ℓ where p=1 is sum_i binom(j_i,i). This is the ordinary combinadic: greedily recovering the largest j_i, then subtracting, inverts it. Choosing the marked order of the mixed positions matters: the rank/unrank output is the actual incidence word. Neutral 00 and 11 run operators may be exponentiated to evaluate H on that word; the mixed labels cannot be replaced by their histogram. Taking all m free sites mixed and r=floor(m/2) yields a single vector with binom(m,floor(m/2))≈2^m sqrt(2/(πm)) distinct unmarked classes. That cardinal does not imply their Hamilton counts are pairwise distinct.

## The Hamilton error does not vanish under the score conditioning

For the two equal-score addresses in the cited transfer, the separate six-base interpolants are

    H_+(k)=7000·4^k+580·2^k+13,
    H_−(k)=5700·4^k+620·2^k+17.

Verify k=1,...,6 using the three-run recurrence in the transfer, with the first two sequences respectively (29173,114333,452653,1801293,7186573,28709133) and (24057,93697,369777,1469137,5856657,23386897). The commuting idempotents for the inserted neutral columns allow only bases 1,2,3,4,6,9 on k≥1, so those six checks are a proof by Vandermonde; k=0 is verified by the 7593/6337 endpoint counts. The two addresses differ by interchanging two adjacent mixed symbols. In particular, the score vector fixes the mixed inventory, but not the contact order.

Any estimator outputting one number y on that named score vector incurs on at least one of the two boards relative error at least (H_+−H_−)/(H_++H_−): the optimum is the harmonic mean of the two counts. This lower bound tends to 13/127, about 10.24%. It applies to any deterministic score-only estimate, or to the worst-board expectation of the absolute relative error for a randomized score-only estimate by Jensen. This is a worst-case obstruction even among strong self-converse boards, and does not dispute the concentration of typical Hamilton counts or imply any hole in the Chan–Pak spectrum.

Archive bridges: [one-pass pair scores](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) are a projection, not a conditioned address; [orbit-rigidity taxonomy](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380) separates class rigidity from count dynamics; [relative-error dilation obstruction](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) suggests normalizing the growing separation rather than reporting absolute error only.
