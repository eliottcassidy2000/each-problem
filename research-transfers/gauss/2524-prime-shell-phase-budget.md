# Transfer 2524 — prime-shell peel with an exact finite phase budget

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48695 (S119). The corrected local shell divisibility and missing global forcing step are accepted. Extend the special seven-sector peel from Transfer 2500 to every prime clock and locate the precise small-prime exceptions to its crude phase budget.

Write S=pC∪A with p prime and p∤s for s∈A, a=|A|. At t=(γ+j)/p the divisible runners have distances ||cγ|| independent of j. For an outsider multiplication by s permutes the p phase positions; an open bad interval of length 2h occupies at most ceil(2hp) labels. Hence for any C-safe γ at h, at least p−a ceil(2hp) of the p labels remain safe. In particular
μ_h(S)≥max(0,1−a ceil(2hp)/p) μ_h(C).
Strict positivity implies M(S)>h as only finitely many phases are equality endpoints. The bound uses no independent phase assumption. For h=1/14, six outsiders are allowed precisely by this sufficient budget when 6 ceil(p/7)<p. Among primes p≤43 it holds for 7,13,19,31,37,41,43; misses 2,3,5,11,17,23,29; all primes >43 pass since ceil(p/7)≤(p+6)/7. For those prime clocks and ≥7 divisible speeds but at least one outsider, a strict smaller-core clearance excludes a tight or sub-tight row outright. This is a conditional smaller-order reduction, not proof that the smaller-core strict clearance always holds. (If all runners divisible, first divide out common gcd.)

More precise exact two-sided finite budget works for any composite p replaced by d: an outsider with g=gcd(s,d) occupies at most g ceil(2hd/g) labels, preserving the literal gcd of its phase progression. The sum of these charges gives the same measure bound. Repeated prime-power splitting may improve a bad scalar bound if actual marks collide; at the critical budget one needs named exclusion patterns, not just totals. The prime threshold identifies substantial new admissible shell branches of the earlier gcd-local test without falsely forcing primitive denominator q or eliminating shells supported by just two active speeds.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/56298a5cc399ab50f4fbf6f1b412d772013170cd — pair-sum ledger: keep the named residual branch, not a scalar cap
- https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de — congruence averaging: residue clocks are literal only after identifying orbit multiplicities
- https://github.com/eliottcassidy2000/math/commit/c9d5330a8941904c73cd122f3a57b621bee6eb58 — extremal majorant wall: exact phase counts avoid assuming a continuous surrogate transfers to all heights
