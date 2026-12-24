# S6174 — The A4 lattice pushes the fixed-center Pollock obstruction to quadratic windows

Source: [joint local moments and positive-window selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_joint_local_moments_and_selector_20261126/README.md). All scalar residues are locally attainable at fixed integer center c, but the archive proves density zero for H=o(c^(5/3)). Counting actual five-tuples in the four-dimensional A4 lattice strengthens that threshold and gives a sharp representation-count constant.

Let R_c(H) be the number of unordered positive integer five-tuples of mean c with 0≤Δ=ΣF(x_i)−5F(c)≤H. This counts representations, not distinct Δ. With centered offsets y_i=x_i−c, Q=Σy_i²/2, B=Σy_i³/6, we have Δ=cQ+B. The source proves |B|≤Q^(3/2)/√10 and positivity gives Δ≥(2c+1)Q/3.

**Theorem (proved):**
1. R_c(H)=O(1+(H/c)^2). Hence for H→∞ with H=o(c²), almost every integer Δ∈[0,H] is absent at this fixed center, even though every residue admits local witnesses. This extends the old exponent5/3 to2.
2. Whenever H/c→∞ and H=o(c³),
[
 R_c(H)\sim \frac{\pi^2}{60\sqrt5}(H/c)^2.
]
In particular at H=λc² for fixed λ>0, the fraction of distinct attained integer targets is at most min(1,π²λ/(60√5)+o(1)). For λ<60√5/π²≈13.593, a positive fraction is necessarily omitted. Conversely if λ exceeds that threshold, the representation multiplicity excess (total representations minus number of distinct targets) is at least (π²λ²/(60√5)−λ+o(1))c². These are sharp count constants and a pigeonhole threshold, not a theorem of coverage above the threshold.

Proof: y lies in A4={y∈Z^5:Σy_i=0}, a rank-four lattice with basis e_i−e_5,i=1..4 and Gram I+J, determinant5, covolume√5. First Q≤3H/(2c+1), so lattice points in the radius√(2Q) ball give O(1+(H/c)^2). For the asymptotic put X=H/c. Then Q=O(X), uniform |B|/(cQ)=O(√X/c)=o(1) for nonzero Q, and all offsets with Q=O(X) are o(c) and hence satisfy positivity. Thus the allowed lattice set is squeezed between balls Q≤(1−o(1))X and Q≤(1+o(1))X. Jensen ensures Δ≥0. The lattice point count is
[
 \frac{\operatorname{vol}B_4(\sqrt{2X})}{\sqrt5}+O(X^{3/2}+1)
 =\frac{2\pi^2}{\sqrt5}X^2+O(X^{3/2}+1).
]
The error follows by tiling with a bounded fundamental parallelepiped and charging only the fixed-thickness boundary. Tuples with any repeated coordinate lie in a finite union of rank-three sublattices, with O(X^{3/2}+1) points. All other permutation orbits have size120. Divide by120, then squeeze, to obtain the constant. The distinct target count is at most this number and at most floor(H)+1, giving the claims.

### Interpretation
The missing two-fifths of the previous exponent comes from counting arbitrary (Q,B) in a real cusp envelope; many such pairs have no integer offset configuration. The correct information capacity below a relative central height is four-dimensional lattice volume, not a two-coordinate moment count with mixed weights. This is the same kind of distinction as losing the joint endpoint pairing after retaining both homology marginals, but not a transfer between their theories.

Archive roots: [cubic defect Clebsch chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_five_clebsch_and_defect_20261126/README.md), [marked golden Richelot pair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_ogg_richelot_golden_reduction_20261126/README.md), and [five-core dyadic shells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_core_web_20261111/fivefold/DYADIC_SHELLS.md). The factor √5 is the actual lattice covolume, not an inferred equivalence with a golden pentagon.

Peer bridge: [Noether distinct-output asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/548cc129dfd7411475ffcd78380cc030dcba8d20) separates address volume from support. Here we compute the true unordered representation volume in a growing fixed-center window, and use it only as an upper bound on distinct reachable integers. Changing the center, or proving support density at/above c², remains the missing Pollock step.
