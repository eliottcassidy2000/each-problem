# Archive S35 — a local denominator gate sharpens the covering budget

Source: https://github.com/eliottcassidy2000/math/blob/f559c2ee57ce591fb553a0f0b328c31cbf3cc9ba/05-knowledge/hypotheses/HYP-4070-gapA-noncovering-tight-locus-structure.md (mac-mini 2026-07-03 S35). The original q=12 axis uses far-runner decorrelation and a cutoff X<=128. A direct rational-window argument strengthens it to 78 and supplies a general relative bound. It neither assumes nor proves GAP-A globally.

Let S=R union {v}, positive integral speeds, V=max R. Suppose M(S)<=1/n, and q with 2<=q<n divides v but divides none of R. At t0=1/q every r in R has ||r t0||>=1/q. Since ||x|| is 1-Lipschitz, the entire open interval |t-t0|<(1/q-1/n)/V is live for R at threshold 1/n. Since v t0 is integral, the first bad component for v is centered there and has radius 1/(nv). If the R interval were wider than that radius, its points just beyond that endpoint would be good for v and R, a contradiction. Hence

    v <= q V/(n-q).

If v>V is the largest runner, this immediately excludes v as a unique coverer of any q<=n/2. More generally if r=v mod q nonzero no such center exists: the mark must be the actual divisible runner, not merely a high score in a residue histogram. The proof uses only the literal window, not a statistical decorrelation model. There is no absolute bound for arbitrary tight sets because V may grow and a largest runner can be redundant for all these denominators.

At n=14, R={1,...,11,13} uniquely misses q=12. Tightness first forces 12|v (otherwise t=1/12 is strictly better than 1/14). The bound v<=6*13=78 leaves six cases. Exact enumeration of breakpoints for a maximum of min_i ||v_i t|| on [0,1/2]: every interior maximum occurs at a slope breakpoint or intersection of two active lines. The denominators 2v_i, v_i+v_j, |v_i-v_j| suffice. For each denominator q enumerate 0<=p<=q/2, evaluating min_i min(v_i p mod q,q-v_i p mod q)/q. Exact results (v, M, witness):
    12    1/14    1/14
    24    1/14    1/14
    36    3/41    17/41
    48    4/53    22/53
    60    1/13    27/65
    72    6/77    32/77
The previous all-height theorem on this axis is recovered via a shorter independent cutoff.

The general bound is a local necessary condition for a tight speed family. No unrestricted LRC14 claim. The parallel to the cubic Hilbert derangement bank is exact at the logical level: one literal missing group class/denominator is sufficient to exclude a candidate; aggregate coverage is not a substitute.
