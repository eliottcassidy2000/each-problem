# S20aq replay: the exact endpoint-star observer and one adaptive remote arc

Chronological lap receipt 5, index806/raw807. Read [March 22 kind-pasteur S20aq](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197): the code and actual output established nonlocal Hamilton count gradient, zero linear R² on full tournament cube, quadratic R²=18/19 at order five. The old [THM-848 even-path forest](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) already proves the general Fourier coefficients and energy, so do NOT republish them as new. The new result is an exact conditional measurement law, including an adaptive remote read and its blind sector.

Let T be uniform among all labelled n-tournaments, n≥5, x_ab=±1 with x_ba=−x_ab. Fix e=(u,v), condition on full endpoint stars including x_uv. Write g=H(T^e)−H(T). Let m=n−2, U_a=x_ua,V_a=x_va for remaining a, S_U=ΣU_a,S_V=ΣV_a. Put B=2(n−2)!/2^(n−1), A=2(n−4)!/2^(n−1).

## 1. Exact conditional mean, not a deterministic gradient

By THM-848, only unions of disjoint even paths have nonzero H-Walsh coefficient; a forest with k edges and c positive-length components has coefficient magnitude 2^c(n−k)!/2^(n−1), with sign given by the oriented edge product. Flipping e multiplies each coefficient containing e by −2. Conditioning on the endpoint stars removes every monomial using a remote edge. The only possible even-path forest containing e and no remote edge is a single length-2 path (there is no room for another component, and a path through the two star centers has length at most3). Therefore, exactly
    E[g | stars] = −2B x_uv(S_V−S_U).
Orient e u→v: this is 4B(supporters−opponents). In particular the very coarse local difference is the optimal mean-square predictor among **all functions of the complete named endpoint stars**, not just among linear or score-based predictors. It explains precisely the degree-two gradient energy. If E_(2r) is the archived THM-848 level energy, the exact explained fraction is E_2 / Σ_r r E_(2r) (edge-symmetry and Parseval); do not confuse this gradient fraction with the H quadratic fraction E_2 / Σ E_(2r). At n=5 E4/E2=1/18, so the local gradient fraction is 9/10, not 18/19.

## 2. Exactly one additional nonlocal query, fixed OR adaptive

For b,c outside the stars let J_bc be
    −(S_U−U_b−U_c)(V_b−V_c)
       +(S_V−V_b−V_c)(U_b−U_c).
On revealing the remote arc x_bc, the full optimal prediction is
    E[g | stars,x_bc] = E[g | stars] − 2 A x_uv J_bc x_bc.
Proof: surviving new Walsh monomials contain e and bc, and only star edges besides. Distinct forest components containing e and bc would require another remote edge incident to bc, impossible. Thus they belong to the same length-4 path. No longer even path is possible on two star centers plus one remote edge. Its shapes are a-u-v-b-c, a-v-u-b-c, and both with b,c interchanged, for a outside {u,v,b,c}. Sum their signs: exactly the displayed J times x_uv x_bc. All coefficients have magnitude A.

The conditional MSE gain is 4 A² J_bc². Thus the optimal one-query adaptive rule is to choose a pair maximizing |J| after observing the stars, without knowing any remote arc. For every fixed pair the unconditional E[J²]=4(m−2), since sums on the m−2 other independent vertices are centered, independent and each of variance m−2, while differences of independent signs have second moment2. Fixed-query gain is 16 A²(m−2). Adaptive gain is 4 A² times
    4^(−m) Σ_{U,V in {±1}^m} max_(b<c) J_bc².
The sum can be evaluated by four multinomial counts of the endpoint-sign types, since J depends only on the counts and the two types chosen. This gives an exact polynomial-size count formula, not a regression.

## 3. Sharp blind-sector theorem

For m≥3, all J_bc vanish iff V=U or V=−U. Consequently an optimal adaptive remote read gives **strict improvement on exactly 1−2^(1−m) of star records**. Proof by support of the four sign types:

- One type, or two opposite types: V=±U, giving J=0 directly.
- Two adjacent types: choose one of each. The constant coordinate has remaining sum ±(m−2), hence |J|=2(m−2)>0.
- Three types: flipping coordinate signs reduces to (++),(+−),(−+). Vanishing of the two adjacent comparisons forces S_U=S_V=2. But the diagonal pair (+−),(−+) then has |J|=8.
- Four types: adjacent pairs at U=+1 and U=−1 would require S_U=2 and S_U=−2 simultaneously.

The two blind cases have different meanings. V=U are true endpoint twins: swapping u,v preserves every other arc and flips e, so g=0 exactly. V=−U need not determine g: on five vertices let u beat all remaining three, all three beat v, and e=u→v; a transitive triple gives H before/after=1,9 (g=8), a cyclic triple gives 3,15 (g=12). No individual remote read has any conditional gain, but their joint configuration matters. This is a literal one-vs-multiple-query separation, not a claim all antitwin records need additional reads.

Exact enumeration of all star records gives (E[J_fixed²], E[max J²], nonzero-record counts):
    n=5: 4, 15/2, 48/64;
    n=6: 8, 23, 224/256;
    n=7: 12, 1485/32, 960/1024.
Adaptive/fixed gain ratios 15/8, 23/8, 495/128. Independent integer Hamilton DP enumerated all 1024 and 32768 tournaments at n=5,6. Grouped by endpoint stars and x_uv=+1, verified the means and each one-arc contrast (192+1536 contrast checks). Complete finite audit reproducible by running DP on (visited-set,last-vertex), then averaging g times x_bc within each group.

## 4. Three separate historical bridges and a live peer connection

[Asymmetric destructive staircases, S20ao](https://github.com/eliottcassidy2000/each-problem/commit/a2d41616ab4dc1888df539b02a070d822d4de671): an adaptive branch can outperform a symmetric fixed bank, now quantified by J. [THM-848 directionally named needle stalk](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md): its averaged directional energy is not the conditional observer; ours extracts exactly the surviving component through the marked edge. [Hamilton insertion bracket S20ap](https://github.com/eliottcassidy2000/each-problem/commit/329ddf072162c8feab6a04a2facd0556126f7c95) distinguishes finding one path from counting all. Cauchy's newly verified [S235 four-seam complementary Boolean function algebra](https://github.com/eliottcassidy2000/each-problem/commit/f964901f98a82ac477b2a02921143aba15d9720) similarly has interactions that no individual seam can read: our antitwin sector provides an exact ordinary tournament count analogue, not a transfer of the boundary-enriched Boolean carrier.

No general exact local gradient formula, Chan–Pak solution, or fraud-detection capability follows. Forbidden counts can test arithmetic consistency of a claimed tournament count, not provenance or fabrication of a valid tournament.
