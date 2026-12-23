# Run-budget sparsity extends to a positive fraction of log height

Source: [math Session 245, fixed-apex run budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/forest/RUN_BUDGET.md). Its count-preserving deletion kernel bounds the reduced chain length by L≤3 log_5 X, while deleting letters never creates runs. Its sublogarithmic obstruction can be made quantitative for a linear run budget.

Use log base 2 and set β=3/log₂5. With q fixed letters, at most ρlog₂X runs give
    # count values ≤ X^(β[H₂(θ)+θlog₂(q−1)]+o(1)),
where θ=min(ρ/β,(q−1)/q), and H₂ is binary entropy. Indeed replace L by floor(βlog₂X). For j runs the archived word count is q(q−1)^(j−1) binom(L,j); maximizing the entropy exponent over j≤ρlog₂X gives θ, since its derivative is log₂((q−1)(1−θ)/θ). Polynomially many terms in log X do not affect the exponent. The case ρ=0 gives only the empty word. Thus the first positive θ at which H₂(θ)+θlog₂(q−1)=1/β is a necessary run-fraction threshold for positive density by this count. The relation concerns available words; satisfying the threshold does not eliminate collisions or prove density.

For an elementary concrete q=3 bound, take ρ=1/8. Since β<3/2 and H₂(t)≤t log₂(e/t), the exponent is at most (1/8)log₂(24e)< 7/8<1. Here t=ρ/β and the maximum is at the permitted endpoint. Thus even one run per eight binary digits gives zero-density output in the three-letter family. This is separate from physical continuation, which the finished-word deletion kernel need not preserve.
