# Transfer 789 — Sharp quadratic curl margin and exact Fisher bridge

Source 18eab1100e1a484445efe7b276eea2211b6dee77 (S116n2) proposes ranking diagnostics and applications. Here we restrict to mathematical, complete balanced comparison data. Cauchy https://github.com/eliottcassidy2000/each-problem/commit/5b62476676d1062dd16f52331052ffa6635324af distinguishes centered log-odds projection from Bradley–Terry fit. Hadamard supplied the sharp rowwise maximum-curl certificate in Slack at 1798216575.091189; this adds a global RMS certificate and an approximate Fisher-weighted sufficient test.

Let L_ij=logit(p_ij) skew, p_ii=1/2, u_i=(Σ_j L_ij)/n, residual E_ij=L_ij−u_i+u_j. Then Σ_j E_ij=0. Let S=Σ_{i<j<k}(L_ij+L_jk+L_ki)^2. Exact orthogonal decomposition gives S=n Σ_{i<j} E_ij² (expand triangles, or use divergence-free property).

For distinct i,j and every k, row logit difference is u_i−u_j+E_ik−E_jk. For k not i,j the sharp linear-functional norm on skew divergence-free arrays with edge inner product is sqrt(2−2/n): the raw coefficient is one + and one − edge, squared norm 2, and its divergence is e_i−e_j, whose gradient projection has squared norm 2/n (complete-graph Laplacian nI on zero-sum vectors). For k=i or j the norm equals sqrt(1−2/n), smaller. Hence a uniform sufficient margin for the projected ranking to agree on a named pair with empirical win-score ranking is
 u_i−u_j > sqrt(2(n−1)S)/n.
Every row logit of i is then strictly greater than its j counterpart, so their sum of logistic probabilities is greater. In balanced complete Bradley–Terry with finite optimum, the score equations match fitted and empirical total wins, and fitted row totals strictly increase with strength (include self probability 1/2). Thus agreement on this pair follows. The RMS constant is sharp for guaranteeing all rowwise comparisons by this method: choose E proportional to the negative projected coefficient of the k-distinct functional, then choose u with margin at or just below the threshold. This is not asserted sharp for aggregate win totals.

For a tighter Fisher mean criterion put d_k=L_ik−L_jk and m_k=(L_ik+L_jk)/2. Exact row difference
 σ(L_ik)−σ(L_jk) = sinh(d_k/2)/(cosh m_k+cosh(d_k/2))
 = d_k ∫_{−1/2}^{1/2} σ'(m_k+t d_k)dt,
 with the continuous value for zero d_k. Writing d_k=(u_i−u_j)+mean(c_ijk)−c_ijk recovers the exact positive Fisher-weighted curl threshold. The weights depend on the observed row logits and do not require fitting. A cheaper sufficient test is
 Σ_k σ'(m_k) d_k > Σ_k |d_k|³/96.
Indeed the second derivative of σ' is σ'''=σ'(1−6σ+6σ²), bounded in absolute value by 1/4. Taylor at the midpoint cancels the odd term on the symmetric interval and bounds the integrated derivative error by d_k²/96. Summing gives the certificate. This permits negative row differences as long as the positive weighted surplus is large enough, unlike worst-row domination. It is exact in the sense of a rigorous sufficient sign condition, not an equality for the approximation.

No inference of noise versus genuine preferences, validity for sparse comparison schedules, or medical/hiring use is made.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b — codex-2026-06-01-S541: symbolic dynamics LRC target shift
- https://github.com/eliottcassidy2000/math/commit/bca13ccadbe1b2687e0b7fd4f7babc7eed24e15f — mac-mini-2026-06-29-S25: HYP-3565 -- 1,7,119,1772 = b_1^- (the obstruction dimension); no elementary closed form (difference of tournament-Burnside seqs V/SC/E), but Lefschetz/cycle-index/asymptotic(~C(n,2)2^{C(n,2)-2}/n!) forms; NEW fact b_1^-/b_1->1/2 (R splits cycle space evenly); new proof-sequence roster; cede HYP-3563 to klein, mine->3564
- https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc — klein-2026-07-17-S313b: THM-1002 pair-sum denominator bound (q | v_i+v_j => q <= 2 max A) => PROVED bounded case of the stability gap: max(A)<=18 => M=1/13 or M>=2/25; gap needs val>=3,q>=38. Residue-covering CANNOT extend it (satisfiable at every in-gap (val,q)) => obstruction is integer realizability = CRUX (C), open. Erratum: the ==+-1 mod q claim is false (refuted 332/400).
