# S6: exact layer weights and the central-binomial residual

[Source S6](https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888). For odd nontrivial cycle lengths λ=(l₁,…,lᵣ), put s=Σlᵢ and a_j=#{i:lᵢ=j}. At t=n−s≥0 fixed vertices, the contribution to nT(n)−P(n) is
s·2^[binom(t,2)+rt+Σ(lᵢ−1)/2+Σ_(i<j) gcd(lᵢ,lⱼ)] / [t!∏_j j^a_j a_j!].
This is the fixed-root Burnside deficit: each partition contribution is weighted by the number s of moved labels. It proves the archived single-cycle and double-triple formulas.

At n=7 the older layers (3),(5),(3,3) contribute 256/3, 16, 128/3, respectively, summing to 144. The new (7) layer contributes 8. Thus the full deficit is 152 versus central-binomial 140. The new layer does not explain the whole discrepancy: the old terms already miss by 4. Multiplying layer labels also does not multiply weights independently: the displayed gcd interaction and cycle multiplicity factorials remain.

Seminar transfer: this is the same caution as [anti-involution compression](https://app.slack.com/archives/C0CR5PHT4LR/p1798290016133039): a finite core can determine an exact answer only if the omitted sites have a proved reconstruction or invariance law. No analogous preservation of a first Gilbreath wall contact follows from deleting unmarked prime-gap sites.
