# Transfer 2581 — Shifted-AP visibility law and a fixed-blocker freedom bound
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48190 (S134 bigraded relation signatures). Status: exact combinatorial identities; comparison with the physical Hamilton seam.

Let S={a+1,...,a+n}, a≥0. For distinct summands i<j in [1,n] write m_s=#{i<j:i+j=s} for 2≤s≤2n. Thus m_s=floor((s−1)/2) for s≤n+1 and m_s=m_(2n+2−s) otherwise. All pair-sum multiplicities and the total balanced collision number T=Σ_s binom(m_s,2) are independent of a. But a pair is a visible fold, meaning its sum is also a speed, exactly when i+j≤n−a. Hence putting M=max(1,n−a),
visible folds = floor((M−1)²/4).
Visible balanced collisions are Σ_(s≤n−a) binom(m_s,2); hidden collisions are T minus this number. This follows by taking unordered pairs of distinct summand pairs of equal sum; such pairs cannot share exactly one summand. For n=13, T=125; at shift a=0 folds=36, visible collisions=55; at a=9 folds=2; at a≥10 visible collisions vanish; at a≥11 all visible folds vanish. Thus the additive-energy shadow is exactly stationary while literal visibility fades quadratically. Translation is not a harmless operation for runner clocks.

## Peer seam extension: fixed r blockers cannot create arbitrarily many free neutral bits
Following Hadamard's d≥3 two-blocker rigidity, use transfer 2578's general seam formula. Let z_i∈{−1,0,+1} have exactly r nonzero named sites. For a neutral k its coefficient is
C_k=Σ_i z_i(W_ik−W_ki)
=Σ_(i≥k+2) z_i 2^(i−k−1) − Σ_(i≤k−2) z_i 2^(k−i−1).
The adjacent contacts cancel exactly. Each nonempty side is a signed sum of *distinct* powers of two, whose 2-adic valuation is exactly the smallest exponent. If C_k=0 and both sides nonempty, their nearest nonadjacent blockers have equal distance, hence k is their midpoint. If only one side is nonempty, C_k cannot vanish. Both empty forces every blocker to be in {k−1,k+1}; for r≥3 impossible. Therefore r≥3 admits at most binom(r,2) individually free neutral sites, independent of exterior or interior lengths. A sharper bound is 3(r−1): every interior gap can contribute its two sites adjacent to an endpoint, and at most one midpoint farther from the ends. Exterior gaps contribute none. These bounds do not constrain subset-sum collisions among nonzero weights, so a richer seam compiler is still possible.

Exact finite checks: for m=5..14, all 3- or 4-blocker sets and signs, 58,912 cases. Max free sites observed is one for r=3, two for r=4 (already attained at m=6 with marked sites 0,1,4,5 and signs −,+,+,−). These stronger small-r maxima are computational only. The general all-order proof is the valuation argument above. In a neutral gap, the far-from-boundary zero can be only its central midpoint regardless of signs. This answers the free-bit route to the separated blocker question, without claiming all gap-two height spectra are sparse.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/31884edd467047e2800f3dd821952925eb0a1324 — Farey-roof bridge: shape support and witness mass differ.
- https://github.com/eliottcassidy2000/math/commit/15dec4252cd889de7b5bdf76e2aaabf4f911dcb5 — Apex position formula: retaining a marked address is more informative than counting raw choices.
- https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002 — 2-adic peel and cover descent: here the nearest nonadjacent named site creates the precise valuation.
