# Isolated reservoirs cut the exact-score clique reduction to k+2 sizes

Use the [one-register-per-color equations](https://github.com/eliottcassidy2000/math/blob/c680a864f15a73c479705b9ddebb78a2d426115a/research/erdos600_exact_score_alphabet_one_register_per_color_20261214.md): d=k (or d=ceil(k/L) for fixed L) equations Σ_j a_ij x_j=T_i with nonnegative coefficients. Their ternary solutions correspond to cliques and all have known sign sum Q=M−k−binom(k,2). If Q<0, there cannot be a clique, since one needs at least k+binom(k,2) candidates. Let A=Σ_i,j a_ij.

Keep the candidate centers of size B^(d+1), with a_ij ordinary leaves of size B^i−1 at center j and a size-one page completing each center–leaf edge. Instead of the two extra reservoir sizes, add exactly A+Q **isolated** eligible fibers of size B^(d+1). Prescribe the gain

    A + Σ_i T_i + Σ_i B^i T_i + A B^(d+1).

For ordinary leaf signs y_l, the actual high digit is Σ_l y_l, the middle digits are the required signed equations, and the low term is Σ_l y_l+Σ_(center j–leaf l) x_j y_l. The reservoir has zero objective contribution. Choose B greater than 100(1+A+M+Q+Σ_i|T_i|). Every signed coefficient discrepancy has magnitude strictly less than B, so reduction and division isolate every digit. The highest digit forces all ordinary leaves to +1. The middle digits enforce the equations, after which the low digit is automatic. In particular centers and leaves have total sign A+Q. Balance forces the A+Q isolated reservoir signs all to −1, so the completion is unique. Conversely a clique supplies that completion. This preserves physical page legality, because no eligible fiber is emptied and each lifted edge reads its own unique base page.

The only sizes are one for pages, the d ordinary leaf sizes, and the common center/reservoir size. This gives a parsimonious reduction with **k+2** sizes (or ceil(k/L)+2 with grouping), with unchanged polynomial exponent and eligible star forest. It uses the conserved total—not extra score digits—to force a saturated reservoir. No unrestricted Erdős #600 conclusion follows.
