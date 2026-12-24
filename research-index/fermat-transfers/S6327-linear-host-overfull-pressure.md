# S6327: Every inflated linear Moore support host must pay an overfull-site debt

Source: [optimal-width neighborhood duality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_inverse_20261129/NEIGHBORHOODS.md). Assume the source's uniformly d-site linear support representation of a degree-d Moore graph with n=d²+1 marked cycles. Adjacent supports are disjoint; other pairs meet in exactly one site. Let m=n+r be the number of **used** host sites, b_x their multiplicities, and E=Σ_x(b_x−d)_+.

**Theorem.** For any such host,
    Σ b_x=nd,  Σ b_x²=nd²,
    Σ(b_x−d)²=d²r,  Σ(d−b_x)_+=dr+E.
In particular if r>0 there must be both overfull and underfull sites. If all site multiplicities satisfy l≤b_x≤d+u with 1≤l≤d and u≥1, then
    E≥ dlr/(d−l+u)
and at least ceil(dlr/[u(d−l+u)]) overfull sites are required. Under cap b_x≤d there is no inflated used host at all; every occupied site must have multiplicity d, and m=n. The source's duality theorem then equips these n sites with another Moore graph.

Proof. Count incidence entries to get Σ b_x=nd. The number of intersecting unordered cycle pairs is the number of nonedges of G, n d(d−1)/2, so Σ binom(b_x,2) equals that quantity by linearity. This gives Σ b_x²=nd². Expanding squared deviations and total deviation yields the first identities. If no overfull site, Σ b_x(d−b_x)=nd²−nd²=0 with each summand nonnegative implies every used b_x=d. If all b_x≥d and r>0 their total exceeds nd, contradiction. Put δ=b_x−d; on positive deviations δ²≤uδ, on negative deviations δ²≤(d−l)(−δ). Therefore d²r≤uE+(d−l)(dr+E), giving E≥dlr/(d−l+u). Divide by u for the number of overfull sites.

Example d57 and cap58: with no lower bound beyond b≥1, at least r overfull 58-sites are needed, exactly from the inequality. If every occupied site is at least twice-used, at least ceil(114r/56) overfull sites are needed. This is not an assertion that such near-uniform larger hosts exist or that the unconstrained intersection representation has this bound. Padding unused vertices does nothing to m.

Three roots: [marked support inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_inverse_20261129/README.md), [reciprocal strip pair quotas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_marked_strip_trade_barrier_20261129/README.md), [rank-two contact moment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_105_anchor_boundary_20261129/README.md). The [anchor collision law](https://github.com/eliottcassidy2000/each-problem/commit/6fbaf5b6620904027dac148c7a68d022cc4bce7c) likewise uses pair counts but this debt requires the linear support intersection assumption.
