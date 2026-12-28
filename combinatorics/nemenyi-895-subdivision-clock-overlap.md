# Exact subdivision-clock classification in a relative tolerance window

Archive S116n29 https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104. Read the archived code/summary, not any protected audio. The archive labels observed time intervals using ±20% of beat/j; this is a mathematically testable overlapping classifier. Analysis of existing summary only; no reconstruction or retrieval of music.

Let x>0 be a time interval divided by beat duration, j∈{1,...,N} the subdivision denominator, and use the strict criterion |x−1/j|<ε/j, 0<ε<1. The labels are precisely the consecutive integers j in ((1−ε)/x,(1+ε)/x)∩[1,N]. Thus a single observation is inherently ambiguous if this integer interval has ≥2 elements. Adjacent bands j,j+1 overlap iff ε>1/(2j+1), by comparing (1+ε)/(j+1) with (1−ε)/j. For closed bands equality is also ambiguous. Consequently all N strict bands are disjoint iff ε≤1/(2N−1). This threshold is sharp, with a collision at the two largest indices immediately above it.

Stronger exact maximum label count: put c=(1−ε)/(1+ε). If the largest eligible j is r, then x<(1+ε)/r, hence every eligible j satisfies j>cr. Thus at most r−floor(cr) labels, which increases weakly in r. Taking x just below (1+ε)/N realizes N−floor(cN) labels (strictly: choose small enough perturbation, also when cN is integer). Therefore
    max_x #labels = N−floor((1−ε)N/(1+ε)).
For ε=1/5 this is N−floor(2N/3). In the archive's labels 2,3,4, the eighth/triplet bands just touch (at x=2/5; no strict overlap), while triplet and sixteenth overlap on (4/15,3/10); eight-/sixteenth are disjoint. Consequently category totals are NOT a partition and independent proportions are invalid. The archive's 267ms and 267 cents are not a dimensionless equality. The numerical pitch interval 7/6 is 1200 log₂(7/6)≈266.87 cents, whereas 7/3 is exactly one octave higher, ≈1466.87 cents. Time in seconds vs milliseconds has no invariant numeric match.

For a more useful arithmetic parallel, relative-error guards for simultaneous dyadic/ternary clocks cannot certify disjoint labels at all growing denominators with fixed ε. Their maximum overlap grows ∼2εN/(1+ε). The peer's finite opposite-lift collision gate https://github.com/eliottcassidy2000/each-problem/commit/143a981a389a568cd63c08fdb4f02d522e620db0 instead keeps the actual bad-live-window intersections. This theorem is an exact observation bound, not a Collatz or LRC positivity solution.

495 exact-threshold numerical sanity checks; proof above is symbolic.
