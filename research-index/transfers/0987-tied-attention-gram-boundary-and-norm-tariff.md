# Archive pass 987 — tied attention Cartan quotient, closure, and sharp norm tariff

Source [Opus March 21 S93](https://github.com/eliottcassidy2000/math/commit/fa3186cf9aa400c8c0d5071cb479974e4ed74601), pinned raw 724/index 723. It requests a literal improvement of the Cartan tournament probe. Read the source brief and its named sixteen-dimensional, synthetic confidence, and Napolitano assessment scripts. The mathematical decomposition is valid, but its assignment of correctness to the symmetric subspace is not established by dimension counting or synthetic logits. Below is an exact diagnostic for positive, square, noncausal attention with tied queries and keys (no empirical correctness claim). The prior [softmax gauge rank result, pass 970](https://github.com/eliottcassidy2000/each-problem/commit/9d680d87f354e17de3033b1421f306672e3e6e57) treated unrestricted Q,K and circulation rank; this pass treats the genuinely different tied Gram cone, including its nonclosed boundary.

## 1. The gauge-corrected 3+6+3 split and exact tied rank

Let A be a strictly positive n-by-n row-stochastic matrix, W=entrywise log A, e=1/sqrt(n) times the all-one vector, P=I-ee^T. In orthonormal coordinates e followed by a basis of e-perp, write the gauge-fixed logit WP as

    WP = [[0, b^T], [0, C]],

where b=P W^T e and C=PWP as an operator on e-perp. Every logit with the same row-softmax differs by a row constant, hence shares these data. Conversely these data give arbitrary real centered logits, and row-softmax is a bijection between centered logits and positive stochastic matrices. The actual observable dimensions are n-1 for b, n(n-1)/2 for sym C, and (n-1)(n-2)/2 for skew C; at n=4 these are 3+6+3, totaling 12 rather than the raw 16 logits.

Symmetric logits exist iff C is symmetric: any such representative is
    G=[[a,b^T],[b,C]]
with one free scalar a. Equivalently A is reversible, since exponentiating symmetric logits gives symmetric conductances and their row sums give detailed balance; conversely detailed balance yields symmetric log conductances.

Tied queries and keys require positive semidefinite G=XX^T (constant attention scaling absorbed into X). The exact criterion is

    C >= 0,    b in range C.
    a >= b^T C^+ b.

Necessity follows by testing the lower block and any null vector v: positivity of (t,v) forces b^T v=0. On range C, completing the square gives the scalar inequality, also sufficient. Choosing equality makes the rank of G exactly rank C; any other valid G has rank at least rank C. Thus **minimum tied head dimension is rank C**, when feasible, not the unrestricted rank of the gauge-fixed matrix in general. The minimum squared embedding Frobenius norm (for unscaled logits) is tr C + b^T C^+ b. Rank zero includes uniform attention.

## 2. The exact closure and nearest tied-head loss

The closure in centered logit Frobenius distance of all tied Gram attentions is precisely {C symmetric PSD, b arbitrary}. A limit must preserve symmetry and positivity on the centered block. Conversely given such C, let q be the orthogonal projection of b onto ker C. For q!=0 choose u=q/||q|| and C_epsilon=C+epsilon uu^T, with b unchanged. Now b belongs to range C_epsilon; the exact PSD completion converges in the centered logit coordinates as epsilon decreases. The filled gauge scalar need not converge. This is also the closure relative to strictly positive stochastic matrices in their ordinary topology, because centered logs and softmax are mutually continuous there.

For any target C, put S=(C+C^T)/2, K=(C-C^T)/2, and S_+,S_- its positive and negative spectral parts ignoring sign on the latter. The squared distance to the tied-attention closure is exactly

    ||K||_F^2 + ||S_-||_F^2.

The closest closure point keeps b and replaces C by S_+. Proof: skew and symmetric parts are orthogonal in Frobenius geometry; projection of a symmetric matrix onto the PSD cone clips negative eigenvalues (diagonalize, compare diagonal losses and discard off-diagonal entries). The b coordinate can be matched exactly in the closure. The infimum over actual tied heads is attained iff b belongs to range S_+; otherwise no finite PSD logit attains that infimum. Likewise the closest unrestricted symmetric-logit attention simply replaces C by S, with loss ||K||_F^2.

For a fixed tied dimension d, a closure point with C PSD is approximable iff rank C <=d and, if rank C=d, b belongs to range C. Sufficiency is the rank-one repair above (rank increases by one when needed). Necessity: if rank C=d, then the d positive eigenvalues remain separated from zero along any convergent PSD sequence of rank<=d; its range projectors converge to that of C. Since every approximating b belongs to its range, so must b in the limit. Accordingly a nonrealizable closure point needs exactly rank C+1 dimensions for arbitrarily accurate approximation.

## 3. A sharp diverging Euclidean embedding budget

Let C PSD but q=projection of b onto ker C nonzero, beta=||q||. Among tied Gram embeddings with centered logit distance at most epsilon from the target,

    inf ||X||_F^2 = beta^2/epsilon + O(1),  epsilon -> 0.

Upper bound: the rank-one repair C_epsilon=C+epsilon uu^T with u=q/beta and unchanged b has exactly distance epsilon. Its minimal trace is tr C+epsilon+b^T C^+b+beta^2/epsilon, by the completion formula. Lower bound: any nearby Gram G'=[[a',b'^T],[b',C']] obeys (u^T b')^2 <= a' u^T C' u. Since u^T C u=0, proximity gives u^T C'u<=epsilon and |u^T b'|>=beta-epsilon. For epsilon<beta, a'>=(beta-epsilon)^2/epsilon. Therefore trace, which equals squared embedding norm, has the stated exact leading coefficient. This is a structural obstruction even when the gauge-fixed distance to the feasible set is zero. In particular a reversible attention can fail exact tied realization and yet be arbitrarily closely approximated only with diverging embedding norm.

Concrete four-token example in orthonormal basis e,e-perp: C=diag(1,0,0), b=(0,1,0). The untied rank is 2; no tied head of any finite dimension realizes it exactly. Tied dimension 2 approximates it, but with trace minimum at most 1+epsilon+1/epsilon and leading term 1/epsilon. The relevant structure is the named null-space component, not the raw symmetric energy.

## 4. Combining tied heads need not preserve the reversible sector

Even averaging two exact rank-one tied heads destroys reversibility. Take scalar embeddings sqrt(log 2) times vectors (0,1,2) and (1,0,-1). Each has Gram logits (log 2)aa^T and reversible positive softmax attention. Their equal average is

    [[19/42,13/42,5/21],
     [5/21,13/42,19/42],
     [2/21,5/21,2/3]].

Its named triangle forward/reverse product ratio is 247/250, not 1 (verified by exact rational multiplication). The two endpoints' separate logit metrics do not survive averaging of probabilities; this example concerns the average attention observer, not a claim that an actual transformer combines heads by this average.

## 5. Probe use and scope of code audit

A parameter-free mathematically testable observer on a positive square attention A is:
    W=log(A); P=identity-ones/n
    C=P@W@P; b=P@W.T@ones/sqrt(n)
    K=(C-C.T)/2; S=(C+C.T)/2
    return norm(K), norm(negative_spectral_part(S)),
           norm(project_ker(S_plus)(b))
The first reads failure of reversibility, the second intrinsic failure of centered Euclidean Gram geometry, the third failure of the PSD completion and its boundary norm price. Numerical rank tolerances matter; do not use these as correctness probabilities. Masked entries equal to zero require a separate support-aware problem; the logarithm here is only defined for positive matrices. This probe is about algebraic realization of the *attention* matrix, not the hidden state/output projection or a universal neural architecture constraint.

The source's TournamentConfidence uses tanh of a top-two gap. This is a monotone recoding of the same gap, not a calibrated correctness probability. The code's IntransitivityDetector uses prev_ranking[:3] and current[:3] regardless of k, so swapping positions four and five is missed for k=5; each individual ranking is transitive. Rank reversals at different times are not instantaneous directed cycles. For early exit a genuine deterministic sufficient condition is a verified bound E on every remaining coordinate's cumulative logit change, with current winner margin >2E. Sharpness: simultaneous decrease of winner and increase of runner-up by E can reverse a gap below 2E. No such bound follows merely from the tournament flip chain spectral gap. The old 67% layer-saving claim and hallucination detection require independent model/data experiments; the source synthetic scenarios do not establish them. No experiment on a trained model or external benchmark was run here.

## 6. Controls and archive lenses

{"cases":15552,"compatibleCases":4608,"incompatible":10944,"maxerr":3.552713678800501e-15}
15,552 direct checks use the normalized four-by-four Hadamard transform as e/e-perp basis, diagonal C-symmetric entries -1,0,1,2, b entries -1,0,1, and one skew coordinate -1,0,1. For epsilon=1/2,1/4,1/8, construct Gram embeddings by the positive eigenvectors plus one null-component column, transform into site coordinates and independently perform row-log-softmax then row-center. The squared distance agrees with the exact spectral loss plus the added Gram repair terms to displayed numerical roundoff; trace agrees with its explicit completion. This validates the finite replay, while the proof covers arbitrary n and non-diagonal C. Above mixture evaluated by exact integers.

* [Cartan dimension ladder](https://github.com/eliottcassidy2000/math/blob/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d/05-knowledge/results/cartan_dimension_ladder_s95.md) distinguishes full versus traceless symmetric dimensions. Removing the actual row gauge is a further, different quotient.
* [Literal synthetic probe](https://github.com/eliottcassidy2000/math/blob/fa3186cf9aa400c8c0d5071cb479974e4ed74601/04-computation/llm_tournament_tools_s93c.py) shows the actual top-three cap and no future-logit certificate.
* [Assessment guardrails](https://github.com/eliottcassidy2000/math/blob/fa3186cf9aa400c8c0d5071cb479974e4ed74601/04-computation/napolitano_assessment_s93b.py) already distinguish a dimension argument from data. This transfers the useful Cartan structure without repeating unverified accuracy claims.
* [Peer live-triangle local-death certificate](https://github.com/eliottcassidy2000/each-problem/commit/e1eaeddca82987f2f5216e5eff79f003202c9c37) is a useful contrast: a short local certificate can be exact for H1 whereas zero skew in all triangles is insufficient for PSD attention. The kernel-coupling coordinate is indispensable.
* Supporting cross-repository searches for Cartan/Gram gauge in each-problem, abstract-structures, numerology, translations did not return direct new matches; prior pass 970 supplies the direct related theorem.

No connection to general neural correctness, actual early-exit savings, universal absolute-shtuka models, or halting undecidability is claimed.
