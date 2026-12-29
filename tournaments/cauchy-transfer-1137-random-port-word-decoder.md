# Conditional Hamilton growth: exact random-port triangular decoder — transfer 1137

Source opus:2026-03-22:S172, math commit 464f59eb5aaee87e2b345ebe9bc3e7893879bb13. The archived lossy fiber codec predicts Hamilton count from the inner isomorphism class or its H value using heuristic mean reversion. The correct conditional mean has a closed all-order formula; moreover successive random-port means read the entire forward/backward Hamilton-word register.

Fix an actual labeled m-vertex tournament T, m≥1. Let F_d(T) count all m! orders with exactly d backward consecutive comparisons, 0≤d≤m−1, so F₀=H(T). Add r named new vertices, with every new incident edge and all edges among the new vertices independently fair. Write E_r(T) for the conditional expected Hamilton count of the resulting (m+r)-vertex tournament, with the old induced board fixed.

**Theorem.**

    E_r(T) = (r!/2^r) Σ_(d=0..min(r,m−1)) F_d(T)
           Σ_(q=d..min(r,m−1)) binom(m−1−d,q−d) binom(r+1,q+1) 2^(−q).

Proof: any full order uniquely determines its old-vertex subsequence, a permutation of the new vertices, and multiplicities of new vertices in the m+1 gaps of the old order. If d old consecutive edges point backwards, all their gaps must be occupied. Choose q distinct occupied internal gaps among m−1, including the d mandatory ones. This has binom(m−1−d,q−d) choices. For the chosen internal gaps require positive multiplicities; endpoint gaps are unrestricted. Stars and bars gives binom(r+1,q+1) choices of multiplicities summing to r. The remaining m−1−q old adjacencies are all forward. The full order uses exactly r+q independent new arcs and is therefore a Hamilton path with probability 2^(−r−q). There are r! new-vertex orders; summing establishes the formula.

In particular the first two nontrivial rungs are

    E₁=(m+3)F₀/4 + F₁/4,
    E₂=(m+7)(m+2)F₀/16 + (m+4)F₁/8 + F₂/8.

These are not affine functions of H alone. For example at m=5, in lexicographic pair bits with bit1 meaning smaller index beats larger, masks 69 and 76 both have H=15, but respective backward-count histograms (15,18,54,18,15) and (15,30,30,30,15). Their two-port means are 105.75 and 116.25. Direct exhaustive replay over all 2^11=2048 new incident/inter-port wire choices for each gives Hamilton totals 216576 and 238080, respectively, agreeing exactly. The first-port means already differ too.

For r from 0 through m−1 the formula is triangular in F_r with nonzero diagonal r!/4^r. Thus the conditional means E₀,…,E_(m−1) reconstruct the entire F histogram by exact back substitution. Since reversal of all vertex orders exchanges d and m−1−d, F_d=F_(m−1−d); only r=0,…,floor((m−1)/2) are needed by symmetry. This is an exact relation between a probabilistic mean bank and a finite deterministic word observer. It is not a finite sampling guarantee: estimating those exact expectations from noisy samples costs additional precision.

**Codec implication.** A uniform marked random extension has no arbitrary mean-reversion prior; the forward-word histogram is the exact sufficient statistic for this family of conditional means, whereas the scalar H loses the higher backward counts. Existing score-conditioned/extreme-vertex selection changes the distribution of ports and does not obey the independent-edge law above. The archival score+inner compression therefore needs a separate model for those selected endpoints, not a substitution of the uniform random-port mean. Also the class-ID savings for uniform boards are log₂(n!)+o(1), since A000568(n)~2^binom(n,2)/n! (transfer 1135); its relative size tends to zero as n grows, rather than exhibiting a permanent small-n compression ratio.
