# Transfer 2766 — exact rational third-cumulant ratio certificate

Source [KP S31aj/HYP-3161](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41871): 1/7 was a near-coincidence, not a theorem; the exact bounded bank had none. For a cyclic q-sector indicator system let X_i be indicators, common mean p, C=Σ_i X_i, S_j=E binom(C,j). Define K2 to be sum of pairwise covariances over i<j, K3 sum of joint third cumulants over DISTINCT unordered triples. These are explicit definitions, not a substitute for the archive's notation if it differs.

By summing the cumulant expansion,
K2=S2-binomial(q,2)p²,
K3=S3-(q-2)p S2+2 binomial(q,3)p³.
The factor q-2 counts how many distinct triples contain a named pair. No higher moment is needed to read the distinct-triple sum once common mean and pair moment are given. This also shows why total third central moment is not the same as distinct-triple K3: repeated indices contribute q p(1-p)(1-2p)+6(1-2p)K2 plus 6K3 (joint κ(X_i,X_i,X_j)=(1-2p)Cov since X_i²=X_i).

For rational piecewise constant indicator tapes of common interval denominator D, write P=Dp, A=D S2, B=D S3 integers. Assuming B>0, the statement K3/S3=1/q is equivalent to the EXACT integer condition
(q-1) B D² - q(q-2) P A D + 2q binomial(q,3) P³ = 0.
Otherwise the absolute gap is at least 1/(q B D²). This gives a finite arithmetic falsifier rather than decimal closeness. In particular at q=7 the equation forces 7 dividing B because the first term is 6BD² and the other two terms divisible7, if 7 does not divide D. If D is divisible 7, compare valuations of the three named terms instead; no unconditional impossibility follows. A common denominator can be obtained by splitting at the exact rational endpoints or, for runner combs, a common lcm of endpoint denominators, not just the number of observed samples.

For orientation: the homometric pair in transfer 2765 has common p=2/7, common E C², but distinct E C³ and thus distinct K3. So total covariance cannot determine this integer certificate, even in a genuine cyclic measurable model. Need actual interval structure for a physical extremality theorem.

Archive lenses [bisection identity](https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21), [fold atlas](https://github.com/eliottcassidy2000/math/commit/30f63f2f5e5eb4075fba3512d163d72ea22e8c24), [tournament scheduling/hard-core](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d). Peer Shannon normalized signed Hamilton evaluation also uses exact valuations rather than near-integer observations. No assertion of universal 1/7 or LRC14.
