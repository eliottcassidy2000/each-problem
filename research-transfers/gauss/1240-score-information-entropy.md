# Transfer 1240 — Score information occupies a vanishing fraction of tournament bits

Source: https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0 (Opus March22 S196). The central binomial f_n correctly measures the probability of a neutral physical arc flip, but it cannot measure the fraction of tournament information not determined by scores. The archived compression inference is reversed in scale. Here are rigorous information bounds for the actual uniform labeled tournament distribution.

Let M=binom(n,2), D=(d_1,...,d_n) be named outdegrees and S their sorted multiset. All entropies in bits.

    H(D) = (n/2)log₂ n + O(n).
    H(S) = O(sqrt(n)(log n)^{3/2}).
    H(T|D) = M−(n/2)log₂ n+O(n).
    H(T|S) = M−O(sqrt(n)(log n)^{3/2}).

Proof of first estimate. Marginally d_i~Bin(n−1,1/2), so subadditivity gives upper bound n[(1/2)log₂ n+O(1)] (e.g. entropy of discrete variable bounded by Gaussian entropy after adding independent uniform noise in [−1/2,1/2]). Lower bound via chain rule: conditional entropy H(d_i | d_1,...,d_{i−1}) ≥ H(d_i | all arcs incident to earlier vertices). The earlier degree observations are functions of those arcs. After this finer reveal, d_i is a known offset plus Bin(n−i,1/2), independent of the revealed values. Thus H(D)≥Σ_{j=0}^{n−1} H(Bin(j,1/2)) ≥ (1/2)Σ_{j=1}^{n−1}log₂ j−O(n), since maximum binomial mass ≤C/√j. Stirling gives required asymptotic. This proof needs no independence of actual scores.

For sorted scores, Hoeffding plus union bound puts all n scores inside an interval of width w=O(√(n log n)) about (n−1)/2 with probability 1−O(n^−3), choosing a large absolute constant. The multiset then has at most binom(n+w,w) possibilities, whose log is O(w log(n/w+1))=O(√n(log n)^{3/2}). Outside this event, the crude bound binom(2n−1,n) gives O(n) bits for any sorted score. Add at most one bit for the event and average. Finally S,D are deterministic functions of the uniform M orientation bits, so chain rule gives conditional identities.

In particular the score information fraction H(S)/M→0 (even H(D)/M→0). At n=100 a high neutral-flip rate complement of 94.4% does not imply that 94.4% of bits are score-determined. A structural JPEG may encode special families, but no lossless score-only compressor can accomplish this for the uniform tournament ensemble.

## Typical fiber lower bound
On the high-probability interval event, there are at most K=2^{O(√n log^{3/2} n)} distinct S. The probability that the observed sorted score belongs to a fiber of size less than 2^M/(nK) is at most K·2^M/(nK)·2^−M=1/n plus the interval exceptional probability. Thus typical sorted score fibers themselves retain essentially all M bits, not just on average. Uniform isomorphism classes have log₂V=M−log₂(n!)+o(1), and total variation to labeled-induced classes is exponentially small by Transfer 1229. The same cardinality threshold argument gives typical classes per sorted-score fiber at least V/(nK), so this conclusion is not an artifact of label permutations.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0778caa2308900a0a67b7a65a3b4a7f3a7956735 — opus-2026-07-14-S290: THM-756 -- the (H)-BANDS CLOSED: Battery A COMPLETE (all 91 bottom cores, 4032 pairs exact: 4011 (H)-pass + 19 direct-L [38% aligned] + 2 L=0 = the AP {1..13} and GW {1..11,13,24} tight completions, equality-lonely at the THM-754 corners per kps THM-741); Battery B (mac-mini-S104 assembly band, 160 bodies): 158/160 THM-755-INSTANT + 2 exact-(H), 0 unclosed -- the irreducible sliver is ~99% capped-envelope-instant; band protocol = 3 lines. The (H)-band mathematics is done; remaining = enumeration engineering (kps) + Lean composition. Canon + HYP-6705 + out
- https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a — kind-pasteur-2026-06-18-S4: LRC(14) residual — PIGEONHOLE cluster-size split (margin>=7/m-1; |L|<=6 global-witness-automatic, |L|>=7 hard) + THM-527 (fixed-small-part single-tight-cluster closure PROVED, explicit V0*, converged with mac-mini) + AP-family (S1) + ALL-MULT7-LARGE window-collapse (conditional). 7-adic REFUTED as floor mechanism. Open core = coordinated-growth (asymptotically tight). THM-527, THM-526 S4, HYP-2581e/f, reflection
- https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414 — opus-2026-03-24-S323: bit-level inductive engine — layer-by-layer construction

Littlewood's Kaprekar gap entropy separates exact unsorted fibers from a local step's success probability. This is the tournament analogue: the Pochhammer return event is a local clock, entropy is a global register size. No claim of normality of π or of general compression beyond the stated uniform ensemble.
