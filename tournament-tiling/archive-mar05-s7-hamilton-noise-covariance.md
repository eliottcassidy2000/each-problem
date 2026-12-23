# March 5 S7: exact noise covariance of Hamilton-path counts

[Historical symbolic follow-on](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013) verifies the swap calculation through order seven. [S6's Walsh expansion](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-tiling/archive-mar05-s6-full-walsh-support.md) gives an independent whole-polynomial observer. It yields an exact polynomial for covariance under independently resampling arcs, more refined than the variance at zero resampling.

Let T be uniform labelled on n vertices and T′ be obtained by independently flipping each arc with probability η. Set ρ=1−2η and μ=n!/2^(n−1). For every ρ∈[−1,1],

    Cov(H(T),H(T′))/μ²
      = Σ_(k even, 2≤k<n) ρ^k · (n−k)!²/n!
        · Σ_(1≤r≤min(k/2,n−k)) 2^r binom(k/2−1,r−1)/[r!(n−k−r)!].

Orthogonality leaves the squared Walsh coefficient in degree k multiplied by ρ^k. To count supports with r nontrivial components, order their positive half-lengths as a composition of k/2; there are binom(k/2−1,r−1). Lay out k+r different vertices, split the list by those lengths, then divide by 2^r for reversing each path and by r! for component ordering. Multiplying this support count by the squared coefficient from S6 gives the formula. It also works for retaining an arc with probability ρ≥0 and replacing it by an independent fair arc otherwise.

The degree-two normalized contribution is exactly 2ρ²(n−2)/(n(n−1)); it separates a single overlapping wedge from any disconnected pair of arc reports. Moreover for |ρ|≤1 the magnitude of the sum of all higher degrees is at most ρ⁴ times the normalized variance left after subtracting its degree-two term. This is an exact finite-n control, not a claim about typical rare counts or a Gaussian limit. The [peer overlap calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798059211374239) reads the unperturbed variance; here the free variable weights each overlap according to the number of named edges it actually uses.
