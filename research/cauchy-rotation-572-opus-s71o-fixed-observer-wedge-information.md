# Transfer 572 — signed support-orbit projections give a universal finite observer law

Source: [Opus S71o, category, Möbius, speedups](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d). The source conflates the Boolean Möbius and Walsh coefficients, corrected in transfer 571; its claim of higher sheaf-cohomology vanishing does not follow for an arbitrary sheaf on a contractible cube. Here is a precise averaging projection with an exact signed orbit calculation, extending [transfer 570's adjacent-pair information](https://github.com/eliottcassidy2000/each-problem/commit/9a4a9b6176cb3539ee7ba033188f2fd7c2b62973).

Let T be a uniform labeled n-site tournament, H its Hamilton path count, E a fixed simple graph of observed edge positions with no orientation restrictions, and X_E the fair vector of observed arc signs. Let w(E)=sum_v binom(deg_E(v),2). As n tends to infinity, holding E fixed,

    I(H;X_E) = w(E)/(n³ ln 2) + O_E(n^−4) bits.

Thus the leading observer cost is the number of wedges, not the number of bits or the cycle rank. If w=0 the information is exactly zero for every n. The statement is nonadaptive and does not extend by assertion to growing E.

## Signed orbit projection

For nonempty F⊆E put chi_F=product of the signs (use any fixed orientation reference) and m_F=E[chi_F|H]. Relabeling vertices preserves H and the uniform tournament law. Let U_F be the average over all n! relabelings of chi_F, including the orientation signs. Then m_F=E[U_F|H]. The orbit of the *unsigned* support graph F, ignoring isolated vertices, has size L=(n)_v/|Aut(F)| for v incident vertices.

If some automorphism of F reverses the sign of chi_F, signed averaging cancels exactly, so U_F=m_F=0. Otherwise each of the L distinct support monomials occurs with coefficient ±1/L, by the orbit-stabilizer count. Distinct support monomials are orthogonal on the fair tournament cube. Consequently

    E[m_F²] <= E[U_F²] = |Aut(F)|/(n)_v

in the noncancelling case; equality on the right becomes zero in the cancelling case. This is an exact bound, valid for all n allowing an embedding, even for an arbitrary label-invariant scalar observable in place of H.

For H, all odd-degree F vanish by global converse. Any F containing an isolated edge component also vanishes: swapping its endpoints fixes the remaining observed positions and reverses exactly that sign. This also proves that adding any independent isolated observed edges to E leaves I(H;X_E) unchanged, since their joint conditional transcript is uniform even given H and all other observed bits.

Every two-edge F surviving these cancellations is a wedge. With reference signs pointing out of the common endpoint, these have a single shared conditional mean g(H) up to sign. Transfer 570 proves E[g²]=2/n³+O(n^−4), E[g⁴]=O(n^−6) from the exact quadratic Hamilton projection and the uniform Walsh variance tail. Every F of even size at least four spans at least four vertices (a simple graph on three vertices has at most three edges). Its conditional squared mean is O_E(n^−4) by the orbit bound.

## Posterior and entropy

Given H=h, the posterior density against the uniform distribution on the 2^|E| observations is 1+delta_h(x), where delta_h(x)=sum_{empty≠F⊆E}m_F(h)chi_F(x). This is the exact Walsh inversion of the posterior, not a heuristic independent-wedge approximation. With expectation over h from the fair tournament and x independently uniform, Parseval gives

    E[delta²]=w(E) E[g²]+O_E(n^−4).

Split delta=D+R into its wedge contribution and the remaining terms. Since E is fixed, |D| is bounded by w|g|, so E|D|³=O_E(n^−9/2) using the fourth moment. R is uniformly bounded by 2^|E|, and E R²=O_E(n^−4), hence E|R|³=O_E(n^−4). Thus E|delta|³=O_E(n^−4). On the fixed compact interval [−1,2^|E|−1], the function (1+z)ln(1+z) (continuous at −1) equals z+z²/2+O_E(|z|³). No lower bound on posterior probabilities is required. The linear term has expectation zero; the mutual information in nats is E[(1+delta)ln(1+delta)] = w(E)/n³+O_E(n^−4). Divide by ln2.

This proof also gives the chi-square divergence of the joint law from the product marginal law: w(E)E[g²]+O_E(n^−4). It is exact with no error term for up to three observed edges, because all remaining terms then vanish. A 3-star and a triangle therefore have exactly the same chi-square divergence at every n, though their Shannon informations can differ.

## Direct controls and archive joins

All 32,768 labeled n=6 boards evaluated by subset/endpoint DP. Form exact H/transcript counts; compare chi-square and Shannon information (the displayed logarithms are numerical):
- wedge: .0163753378656572, .0119023926219281 bits
- three-star: .0491260135969714, .0353958860330777 bits
- three-edge path: .0327506757313143, .0244232557777026 bits
- triangle: .0491260135969714, .0414181248688089 bits
- wedge plus isolated edge: same as wedge, both measures
- three disjoint edges: 0,0
- K4: .2302297514288017, .1888477787100245 bits. Its 12 wedges contribute .1965040543878859 to chi-square; higher terms contribute the rest.

Replay: enumerate mask t with one bit for each i<j; H via D[S∪{j},j]+=D[S,i] on directed edges, D[{i},i]=1. For each observation bank use counts b(h,x), B(h)=sum_x b(h,x); chi-square = sum_h B(h)/2^15 · 2^−|E| sum_x (2^|E| b(h,x)/B(h)−1)^2. Information = sum_{b>0} b/2^15 log2(2^|E| b/B). The three-edge controls have equal chi-square where wedge counts tie, not necessarily equal Shannon information.

Three genuinely separate historical mechanisms:
- [Hidden Walsh coset conditional covariance](https://github.com/eliottcassidy2000/math/commit/cc78d7331ae55c50a75e0c80622bd0a78b8e37a7) resolves a simplex posterior into independent intervals after a basis change. Here the posterior is an exact Walsh expansion, not that simplex law.
- [Fano positive rational orbit averaging](https://github.com/eliottcassidy2000/math/commit/61ff93c52c4bba67356eeb8409bfe53f514c1c5f) retains marks while group averaging; our signed orbit projection can be zero even when the unsigned orbit has many elements.
- [Zero-work Farey inverse fiber Mellin law](https://github.com/eliottcassidy2000/math/commit/8e9b548ce217c1a51e1822b20d97d31f3a360782) distinguishes counting posterior ambiguity from counting samples. Here the correct H-fiber probability weights are likewise indispensable.
- Peer [triangle-intersection quasi-regularity](https://github.com/eliottcassidy2000/each-problem/commit/fc86c0685269b71bb5191dfac15506bf22f98117) and the following vertex/arc incidence Gram separation in Slack distinguish actual intersections from plain arc totals. Our leading posterior statistic similarly measures named shared endpoints, with a strict order-of-n separation for ≥4-site modes.

Scope: fixed-size observation banks on the uniform labeled law, not extremal tournaments, not adaptive reconstruction, not a proof of Chan–Pak or Gilbreath. The next analytic issue is uniformity in a growing sparse bank, for which the bound on the number of subsets can no longer be treated as a constant.
