# Named score entropy through the constant term

Let S be the **named** outdegree vector of the uniform labelled n-tournament, H₂ denote Shannon entropy in bits, and c=πe/2. Then
```
H₂(S) = (n−1)/2 · log₂(c n) − (1/2) log₂ n + Oε(n^(−1/4+ε))
      = (n/2)log₂ n + (n/2)log₂ c − log₂ n − (1/2)log₂ c
        + Oε(n^(−1/4+ε)).
```
This answers the constant-term question from the [named-score shadow calculation](https://github.com/eliottcassidy2000/each-problem/commit/23c42e1a54e536065efb36468d480783073e0c05). It does not concern sorted scores, tournament isomorphism, or worst-case fiber size.

**External input.** Use McKay–Wang, [Asymptotic Enumeration of Tournaments with a Given Score Sequence](https://www.sciencedirect.com/science/article/pii/S0097316596900035), Theorem 4.4 ([author text](https://www.academia.edu/37792725/Asymptotic_Enumeration_of_Tournaments_with_a_Given_Score_Sequence)). Put δ_i=2S_i−(n−1), A_j=Σδ_i^j, D=max|δ_i|. The theorem applies uniformly on D≤√n log n, since D=o(n^(3/4)). In natural logs its normalized probability satisfies
```
log P(S) = (1/2)log n + ((n−1)/2)log(2/(πn)) − A₂/(2n)
            − 1/2 + A₂/n² − A₄/(12n³) − A₂²/(4n⁴)
            + Oε(n^(−1/4+ε) + log(n)^6/n).
```
Indeed the three explicit sixth-degree terms have magnitude O(log(n)^6/n) there, and the other error D⁴/n³ is smaller. The front factor accounts for the covolume √n of the integer sum-zero score lattice. A union bound on the n binomial score marginals shows D>√n log n has probability O(n^−A) for every fixed A. On realized scores −log P(S) ≤ binom(n,2) log 2, and every polynomial term above is polynomially bounded globally. Thus the discarded event contributes less than any inverse power after taking expectation.

**Moment audit.** Each δ_i is the sum of n−1 independent fair signs, hence E A₂=n(n−1) and E A₄=n[3(n−1)²−2(n−1)]. For distinct i,j, condition on their shared arc: the two residual sign sums are independent, and the conditional expected square at either vertex is n−1 regardless of the shared sign. Thus Cov(δ_i²,δ_j²)=0, so Var A₂=2n(n−1)(n−2). In particular E A₂²/n⁴=1+O(1/n). The finite-order correction in log likelihood therefore has mean
```
−1/2 + E A₂/n² − E A₄/(12n³) − E A₂²/(4n⁴)
   = −1/2 + 1 − 1/4 − 1/4 + O(1/n)
   = O(1/n).
```
The main quadratic term contributes (n−1)/2 to the entropy in nats. Divide by log 2 to obtain the formula. The cancellation is under the actual tournament measure, without treating the outdegrees as independent or replacing pointwise probability by total variation. It also gives E[log(P(S)/g(S))]=Oε(n^(−1/4+ε)) for the unnormalized lattice Gaussian mass g(S)=√n(2/(πn))^((n−1)/2) exp(−A₂/(2n)); no Gaussian normalizer is needed for the entropy calculation.

Three archive lenses: [measure invariance versus window distortion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22317-L22325) suggests not replacing pointwise mass by a typical-window count; [phantom cycle-class template](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45133-L45141) suggests keeping the exact missing rank (one sum constraint) in the lattice; [the signed H²−Pf² residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64875-L64883) is a separate case where the named second-moment correction is more revealing than the leading scale.
