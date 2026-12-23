# Plasma introduction: sharp error bounds from its half-bit variance law

Read the pinned paper `paper/parts/front_matter/introduction.tex` lines 1–360 consecutively at [356812b5f350b4c518d42897b2b8d17495ff7754](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L1-L360). It distinguishes high and low binary half observations of the mark Y=1[orbit visits 5]. The claimed limiting explained variance fraction is 1/2 for high half, 0 for low half; visitation has mean p∈(0,1) according to the source density theorem, since 5 and 32 have disjoint predecessor sets and both positive density. We derive decision-theoretic bounds from these source premises, NOT an independent proof of the large paper theorem.

## Sharp Bayes envelope

For any observation O and Bernoulli label Y with mean p, put Q=Pr(Y=1|O), e=min(Q,1−Q), E=E[e], and let R=E[Q(1−Q)] be residual variance. Bayes-optimal misclassification is E. Total variance gives R=p(1−p)−Var Q. Since Q(1−Q)=e(1−e), Jensen and 0≤e≤1/2 imply
    (1−sqrt(1−4R))/2 ≤ E ≤ min(p,1−p,2R).
The lower inequality is sharp for each p,R in [0,p(1−p)]: choose Q∈{e0,1−e0}, e0 the lower root, mix to mean p. The upper bound 2R is sharp when 2R≤min(p,1−p): take Q=1/2 with mass 4R, Q=1 with mass p−2R, Q=0 with mass 1−p−2R. Both are physically realizable abstract posterior laws by first drawing Q then drawing Y with that conditional probability.

Apply the source's high-half variance fraction 1/2. Then R→p(1−p)/2 and every limiting high-half error lies in the SHARP interval
    (1−sqrt(1−2p(1−p)))/2  ≤ E_high ≤ p(1−p).
At balanced p=1/2 this gives error 0.1464466... to 0.25, equivalently optimal prediction success between 0.75 and 0.853553... . These are universal consequences of variance only; two explicit posterior laws attain these distinct values at the same mean and variance. Thus the arcsine fraction does not itself determine the actual classification success or conditional entropy.

For low half Var Q→0, hence E|Q−p|≤sqrt(Var Q)→0 and Bayes error→min(p,1−p): the label becomes asymptotically independent of this binary observer in total variation (the joint TV distance from the product with the same p equals E|Q−p|). Once both halves are known, the integer itself is known, so Bayes error is exactly zero, irrespective of whether an algorithm can determine its eventual orbit. The low bits may therefore have a large conditional value after high bits fixed, despite their vanishing marginal information.

At the high half p=1/2 controls the lower endpoint posterior Q in {1/2±sqrt(1/8)} with equal probability; upper endpoint Q in {0,1/2,1} with weights {1/4,1/2,1/4}. Each has Var Q=1/8 exactly.

## Link to the power mark project

[Our preceding product](https://github.com/eliottcassidy2000/each-problem/commit/25b62664afde0bce4105fb869d733d6244d6a5f8) uses the fixed-degree polynomial source theorem for simultaneous power marks and sublogarithmic observations. This single-start half-bit theorem operates with a positive fraction of all bits, a materially different regime. One useful missing theorem is the high-half posterior law for joint marks of n, n², …, n^r, not just their unconditional product law. Do not substitute the single-start arcsine variance curve into higher powers without proving the joint observer model.

Archive mechanisms: [S20as exact Bayes score reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/4b497c60049de1f12e48236ae7d8cb17f65aedbb) distinguishes Hamming posterior optimum from score-realization constraints; [S20av marked missing-comparison cycle energy](https://github.com/eliottcassidy2000/each-problem/commit/1ff07f573ec7b83fe27416d49ecf10eb1a486599) gives exact explained variance but not full distribution; [S20aw new score-multiset variance](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f) shows shared endpoints dominate the second moment, so an independence assumption at the wrong sampling level fails. Peer Lagrange's two-port conditioning law is another example of sharp Jensen/chord bounds without a full posterior law. A concrete next test is whether a higher binary moment or conditional histogram sharpens the half-bit envelope, rather than trying to read full Collatz convergence from variance alone.
