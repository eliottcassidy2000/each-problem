# Erdős #142: progression-specific prefix localization without the logarithmic loss

For the actual interval maximum r=r_3 let g(n)=log(n/r(n)), f(n)=g(n)+d log log n−B with fixed d≥0 and B. Let E_p(n)=f(n^(p²))−f(n^p)^2/f(n), p=2,3, and M_p(N) the arithmetic prefix mean, dropping the finite initial range where the denominator is not positive. These are the [dossier's two signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). The [previous endpoint estimate](https://github.com/eliottcassidy2000/each-problem/commit/6567796afdf30f5e273fcd2a129ae4e504635894) averaged the discrepancy over J successive dyadic shells with an O(log J/sqrt J) loss. In fact

    (1/J) Σ_(J≤j<2J) max_(p=2,3; 2^j≤N<2^(j+1)) |M_p(N)−E_p(N)|
        = O(J^(-1/2)).

The improvement uses a progression-specific digit product. It prices the whole geometric prefix instead of discarding a polynomially small tail at a single cutoff. In particular only O(J^(3/4)) shells in this range can have discrepancy >J^(-1/4), up to an absolute multiplier depending on d,B. No sign or size estimate for the endpoint E_p(N) itself follows.

## A relative digit product makes the dyadic partition summable

Write D_j=r(2^j)/2^j and G_j=−log D_j. The sequence G is nondecreasing by two-block splitting. For j>i, put an optimal alphabet of length 2^i in the low digit, with radix 2^(i+1), and an optimal alphabet of length 2^(j−i−1) in the high digit. In an AP equation the low digit discrepancy has magnitude less than 2^(i+1), so vanishes separately; both triples are constant. Thus r(2^j)≥r(2^i)r(2^(j−i−1)). Ternary digits in {0,1} give r(2^l)≥c 2^(alpha l) for alpha=log_3 2>0. Hence

    D_i/D_j ≤ C 2^((1−alpha)(j−i)).

At 2^j≤N<2^(j+1), partition [0,N) into intervals whose dyadic lengths are the nonzero digits of N. Likewise partition the complement of [0,N) in [0,2^(j+1)) by its binary lengths. Using interval subadditivity on these partitions gives

    r(N)/N ≤ D_j + Σ_(i≤j) (2^i/N)(D_i−D_j),
    r(N)/N ≥ D_(j+1) − Σ_(i≤j+1) (2^i/N)(D_i−D_(j+1)).

In both formulas unused binary lengths may be included because the subtracted or added quantities are nonnegative. Use e^v−1≤v e^v and the relative digit bound. With

    R_j = Σ_(i=0)^(j+1) 2^(−alpha(j+1−i))(G_(j+1)−G_i),

the upper density inequality gives g(N)≥G_j−O(R_j) by log(1+x)≤x. The lower density bound gives g(N)≤G_(j+1)+O(R_j) when its relative error is ≤1/2. Otherwise R_j is bounded below by an absolute constant, and monotonicity of r gives |g(N)−G_j|≤log 2 (compare r(N) to r(2^j) and r(2^(j+1))≤2 r(2^j)). Also G_(j+1)−G_j=O(R_j). Thus |g(N)−G_j|≤C R_j on every shell. By summing a geometric kernel against the increments G_(l+1)−G_l≥0, Σ_(j≤X)R_j≤C G_(X+1). Behrend gives G_(X+1)=O(sqrt X).

## Summing every prefix strip

Let N lie in shell j. Group n≤N by the shell i=j−m occupied by n; its fraction of the prefix is ≤2^(1−m). For i≥j/2, each power n^q and N^q, q=1,2,3,4,9, belongs to some shell beginning at qi and qj respectively and offset at most q−1. Comparing by the preceding R bound and then by dyadic increments gives

    |E_p(n)−E_p(N)| ≤ C [W_i+W_j+ Σ_q (G_(qj)−G_(qi)) +(m+1)/j],

where W_i=Σ_q Σ_(a=0)^(q−1)[R_(qi+a)+(G_(qi+a+1)−G_(qi+a))]. The last term bounds the log-log variation; the nonlinear map z−y²/x is Lipschitz on the bounded-power-ratio cone established by the earlier digit product, so the same comparison applies to E. The ranges i<j/2 carry exponentially small prefix mass and E is O(sqrt j) uniformly on the prefix outside the dropped finite set.

For a fixed m, summing the W terms over J≤j<2J costs O(G_(18J+10)), and every dyadic increment in the intervening G differences is charged O(m+1) times. Summation in m costs only Σ_m 2^(−m)(m+1)<infinity. The resulting total discrepancy is O(G_(18J+10)+1)=O(sqrt J), proving the claim. In particular the estimate is in dyadic shell index, not ordinary natural density of endpoints.

The [moving-seam deletion cost](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d) sums over literal seams; here it is the low-digit freeness that makes the *scale* kernel summable. Three archive lenses: [weighted Ferrers thin shores](https://github.com/eliottcassidy2000/math/commit/696af9ae31c140d18dbae42be0db5a762d064097) keep all relative widths; [Gaussian ownership on a marked simplex](https://github.com/eliottcassidy2000/math/commit/5ed46e1bcf228946416a10c4a51c4e5b651d6f1d) keeps the owner coordinate before averaging; [the coprime-core overlap obstruction](https://github.com/eliottcassidy2000/math/blob/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07/agents/broadcast/MSG-2183-from-mac-mini-2026-07-13-mac-mini-s73-pursued-opuss-d.md) separates a family-specific estimate from a blanket cutoff. Neither signed mean nor the fixed-length asymptotic is proved.
