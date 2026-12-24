# The marked endpoint deletion deck of the full tiling

Source [Opus S4c Claim B](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122). Its general signed endpoint reciprocity is already proved (including complement-converse weighted version in [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/461ec89ea2e5f34a437e972b902e12ccf1bbdee5)). Here we make both endpoint boundary conditions explicit in a solvable family; this gives a new tool for the single-nonseam flip question.

Use H_j for full-tiling Hamilton counts, H_0=H_1=H_2=1 and Tribonacci thereafter; H(z)=(1−z²)/(1−z−z²−z³). Define Q_0=1,Q_1=0,Q_t=Σ_{j=0}^{t−2}H_j for t≥2; Q(z)=1+z²H(z)/(1−z). Q_t counts admissible descending interval compositions of t sites with first run length at least two, allowing empty composition. By reflection the same holds for final run. Indeed select first run length≥2 and freely complete the remaining sites. In a contiguous block with t+1 vertices, paths starting at its highest vertex number Q_t: first run is singleton, so subsequent first run may not also be singleton. If starting at vertex a below the maximum, its first run must be [a, top] of length≥2, and the count is H_a. For end counts reflect the same rule. In a deletion card the occupied runs are visited in decreasing order.

Fix a retained root v with ℓ sites to its left and r to its right. Let B_{ℓ,r}(y) sum, over retained cards containing v, the number of paths starting at v times y to the number of deletions. The deletion polynomial of an unmarked run is D_j(y), with D(z)=H(z)/(1−yzH(z)) from [S11](https://github.com/eliottcassidy2000/each-problem/commit/a4722b6b7204e582d3f8cbc6c7283086ee1ebeca). Then

    B_{ℓ,r}(y)=D_ℓ(y) Σ_{j=1}^r y^(r−j)
       + y^r [Q_ℓ + y Σ_{k=0}^{ℓ−1} Q_k D_{ℓ−k−1}(y)].

If an above-root vertex is retained, the upper kept sites must be exactly v+1,...,v+j, else a disconnected higher run would precede v. The first run has length≥2 so remaining below-root card contributes its unrestricted count. If no above site is retained, right side contributes y^r, and highest occupied left run of length k constrains the next run to have length≥2. When k<ℓ the separator is a deleted point and the earlier card is unrestricted; k=ℓ gives Q_ℓ. Thus the named two-sided GF is

    Σ_{ℓ,r≥0} B_{ℓ,r}(y) z^ℓ w^r
      = D(z) w/[(1−w)(1−yw)] + Q(z)/[(1−yzH(z))(1−yw)].

The end-root version swaps z,w. Evaluated at y=0, leftmost root start is 1, highest root start is Q_{n−1}; every other position v has H_v. No endpoint profile is inferred from total H alone.

Exact independent replay: all root-containing cards for n=1..11. Compute starting path counts with first-vertex subset DP, aggregate by deletion cardinality, compare exact polynomial coefficients. All 20,481 root/card contributions matched. This named boundary law in particular retains information a scalar deletion deck discards.

Three crossroots: [signed endpoint recurrence](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5), [named-child carry](https://github.com/eliottcassidy2000/math/commit/454498189624750d8e460ecbb63428e88a3e8651), [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Peer [one-exit classification](https://github.com/eliottcassidy2000/each-problem/commit/7189116766f62f92af6b89ca1eaccc3b4612b824) also keeps actual root contacts. Next: splice two such contacts across a single nonseam arc.
