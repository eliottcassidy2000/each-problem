# Global even maximizer of the irregular triangle-overlap statistic

Follow-up to [exact irregular correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), answering whether an irregular even board can exceed the two-transitive-shore optimum. **No, at every even n≥4.** In fact there is a quantitative gap.

Write s=S1, t=||s||². Since n even, every s_i is odd and nonzero. Let D=diag(sign(s_i)), B=DSD and w=Ds=|s|=1+δ, δ_i≥0. B is again a signed tournament matrix. Orthogonality of D gives ||Ss||²=||Bw||². For any signed tournament matrix B,
||B1||²≤n(n²−1)/3
with equality exactly for a transitive board (the centered-score/triangle count identity). Also every coordinate of B^T B1 has absolute value at most (n−1)², from the row sums of B, and ||B||_op≤n−1 by its absolute row and column sums. Expand:
||Bw||² = ||B1||² + 2 δ^T B^T B1 + ||Bδ||²
≤ n(n²−1)/3+(n−1)²[2Σδ_i+||δ||²]
= n(n²−1)/3+(n−1)²(t−n).

Now apply the source identity F=c5+2o2=C_n+(||Ss||²−(n²−6)t)/32:
F ≤ C_n+[n(n²−1)/3−(n²−6)n]/32 − (2n−7)(t−n)/32.

The first two terms are exactly the nearly regular, two-transitive-shore optimum proved attainable in the source (delete one vertex from a cyclic interval tournament of order n+1). If any |s_i|≥3 then t−n≥8, so the gap is at least (2n−7)/4>0. Thus EVERY global maximizer is nearly regular. Within that class the exact equality condition already proved is that both score shores are transitive; equivalently B is transitive. n=2 is trivially all nearly regular. This closes the global even-order extremum of this statistic, not a Hamiltonian extremum.

The key is to switch the signs of the specific score vector BEFORE splitting off its constant magnitude baseline. Bounding ||Ss|| by a global scalar spectral norm alone is less sensitive near t=n. The inequality also explains why even a single irregular score magnitude carries a definite additional penalty.

Archive lenses: [score and square balance](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_gap_and_moore_balance_20261127), [module reconstruction](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_diamond_module_reconstruction_20261127), [literal parity-cube transfer](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_literal_parity_cube_20261126). The [named Moore rectangles](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) provide a complementary exact cancellation: here the same sign switch isolates the baseline and leaves a nonnegative magnitude residual.
