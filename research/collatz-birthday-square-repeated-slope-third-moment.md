# Repeated slopes contribute o(1) to the birthday-square third factorial moment

Use the normalized duration graph in the reverse-time form G(x+1)=9G(x)+7 mod q, with q=M²=2^(2s), M≥64. The [literal affine line arrangement at fixed low origins](https://app.slack.com/archives/C0CR5PHT4LR/p1798198133791069) turns the M×M window count into the number of lines containing a uniform high-origin point in (Z/M)^2. Slopes occupy one coset modulo eight, eight lines per slope. We use the [all-scale at-most-one-pair certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798198225344219) for the no-triple statement within a slope group (or the independent [odd/even proof](https://github.com/eliottcassidy2000/each-problem/commit/dd4bcd0e7e423b15eea6a3516b587bff6693edc3)).

The contribution to E[(N)_3] from triples with any repeated slope is at most

    66 log₂(M/8)/M.

In particular the square-limit third factorial moment can be reduced to triples of fully distinct slopes with o(1) error. This does not bound that remaining bank.

## Pair correction and normalization

The [expected 11/4 coincident pairs](https://app.slack.com/archives/C0CR5PHT4LR/p1798198286691479) is correct; the displayed relative weight for the stride M/4 in that message should be **1/2**, not 1/4. To see this, conditional on the two horizontal starts at stride a, their vertical difference is uniform on the coset with modulus h=2^(3+v₂(a)) and offset 3a for the three even exceptional jM/8. For a=M/4 this is the coset 3M/4 modulo 2M. Two M-intervals intersect in a strip of length M/4 there, so the two-hit probability is (2M)(M/4)/q²=1/(2M²). For a=M/2 the intersection is empty; at a=3M/4 the strip length is 3M/4 and the relative weight is 3/2. All odd j have h=M and relative weight one. Thus the seven relative weights are (1,1/2,1,0,1,3/2,1), and summing (1−j/8) times these weights gives 11/4. The expected number of equal-slope hit pairs is 11/(4M); a coincident line is hit with probability 1/M conditional on the low origins, giving the expected coincident-pair count.

## Bound every third line without independence

Fix the low origins. Any two distinct equal-slope lines are either disjoint or coincide. For one coincident pair of slope a, a third line of slope a′≠a can meet the common line at at most gcd(a′−a,M) high-origin points, regardless of its intercept. There are no three lines coincident within one slope group by the cited certificate. Set R=M/8. Over all third lines the probability bound for this pair is

    [8·8/M²] Σ_(d=1)^(R−1) gcd(d,R) = 4 log₂(R)/M.

Indeed R is a power of two and each possible valuation 0,…,log₂R−1 contributes exactly R/2 to the gcd sum. Each unordered triple with a repeated slope has exactly one repeated-slope pair. Sum the bound over coincident pairs, average over the low origins, and multiply by six for ordered triples. This proves the assertion. No assumption on the intercept distribution of unequal slopes enters this argument.

Archive comparisons: [raw wall count versus active sheets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10041-L10049) motivates separating parallel coincidences from distinct walls; [safe-band residue frames](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32761-L32768) retain the active modulus of a collision; [observer gluing obligations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43853-L43860) keep the distinction between local constraints and a global proof. The [exact random rectangle variance](https://github.com/eliottcassidy2000/each-problem/commit/c92fb90fa0cd0f5141e85da3cec854a878561ee4) controls the two-point normalization, not triple concurrency. No square Poisson or deterministic Collatz conclusion follows.
