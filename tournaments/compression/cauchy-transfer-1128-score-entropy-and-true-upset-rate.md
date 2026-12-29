# The true random-board score prediction rate and information budget

Transfer 1128, opus S163, [archive](https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac). The archived compressor uses the named scores to form a transitive predictor, then encodes the residual arc mask. Its benchmark's nominal random board generator only draws min(M,30) bits, fixing all higher arc coordinates; it is not a uniform random tournament once M>30. The suggested 25% upset fraction is consequently not an asymptotic uniform-board statement. Here is the exact behavior for a genuine uniform labeled tournament.

## Score-order residual exact expectation

Order vertices by descending outdegree, breaking ties by a deterministic label order. Let U be the number of physical arcs reversed relative to that transitive predictor, and set M=binom(n,2), r=n−2. Then

    E[U]/M = 1/2 − (1/2^{2r+1}) [binom(2r,r)+binom(2r,r+1)]
             = 1/2 − (2r+1)/(2(r+1)) · binom(2r,r)/4^r
             = 1/2 − 1/sqrt(pi n)+O(n^(−3/2)).

For a chosen arc, conditional on its actual orientation u→v, the two wins counts from all remaining sites are independent X,Y~Bin(r,1/2); the full score difference is 1+X−Y. If this is positive the predictor agrees, if negative it disagrees. In the tie case the arc winner's label is the favored one with probability 1/2 (average over the two equally likely original arc directions). For D=X−Y, by Vandermonde the probabilities p0=Pr(D=0)=binom(2r,r)/4^r, p1=Pr(D=1)=binom(2r,r+1)/4^r. Symmetry gives disagreement probability Pr(D≤−2)+(1/2)Pr(D=−1)=1/2−(p0+p1)/2. This formula also covers n=2 by taking the out-of-range binomial as zero.

At n=5 expected residual fraction is 29/128≈22.66%; it tends to *one half* at large n. Even the best possible transitive predictor cannot asymptotically achieve 25% on uniform random boards: for any fixed order its disagreement count is Bin(M,1/2), so the union bound over n! orders and Hoeffding give

    Pr(min_order U < M/2 − t) ≤ n! exp(−2t²/M).

Choosing t of order n^(3/2)sqrt(log n) with sufficiently large constant shows every ranking has residual fraction ≥1/2−O(sqrt(log n/n)) with high probability. The exact gain for the simple score ordering is only O(n^(−1/2)) fraction in expectation. This bound does not assert any upset fraction for sports or elections, for which the actual data distribution matters.

## Sharp leading information in all named outdegrees

Use Shannon entropy in bits. Let T be the uniform M-bit tournament and D=(d1,...,dn) the named outdegree vector. Then

    Ent(D) = (n/2) log₂ n + O(n),
    Ent(T|D) = M − (n/2) log₂ n + O(n).

Upper bound: subadditivity and each individual marginal Bin(n−1,1/2) entropy, which is (1/2)log₂ n+O(1). For the lower bound use the entropy chain rule along the vertex order. For term i, condition further on *all arcs incident to earlier vertices*. This includes the previous scores, hence cannot increase the conditional entropy. After that conditioning the contribution to d_i from earlier vertices is fixed and its arcs to the n−i remaining vertices are independent fair bits. Thus

    Ent(D) ≥ sum_(i=1)^n Ent(Bin(n−i,1/2))
           = (1/2) log₂((n−1)!) + O(n)
           = (n/2) log₂ n + O(n).

The elementary binomial entropy estimate with additive O(1) follows from the max atom lower bound Ent≥−log₂ p_max and the upper bound by adding independent uniform noise on [−1/2,1/2] to the integer-valued variable and using the Gaussian maximum-entropy inequality with variance r/4+1/12. The conditional identity follows because D is a deterministic function of T. Sorted scores have entropy at most log₂ binom(2n−1,n)=O(n), using the number of multisets of n values in 0,...,n−1, so they retain still less labeled information.

In particular the fraction of labeled tournament information in named scores is asymptotic to log₂ n/n, not 97%. The high OCR is a variance-explanation coefficient for the single H-observable; it does not measure data compression. A predictable sparse residual on a structured temporal source can still support a good lossless codec, but the archive's arbitrary-size byte format also needs attention: single-byte flip indices fail at positions ≥256, and one-byte chunk lengths can overflow. An enumerative sparse-mask codec for a fixed number of flips costs log₂ binom(M,k)+O(1) bits, distinct from a list of k potentially repeated flip positions. 

Three archive lenses: [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [entropy versus support](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The peer's [profile-blind strong storage theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/53aa18aa3f23538308e26910c818359f61087ada) gives a different deterministic obstruction, while the [named trajectory decoder](https://github.com/eliottcassidy2000/each-problem/commit/fa51e627c5d8f7a16d109091c556a421f83e98c6) makes reconstruction possible by actual temporal queries rather than by a single shadow. No Chan–Pak spectrum, arbitrary adaptive optimality, or practical data-distribution claim is inferred.
