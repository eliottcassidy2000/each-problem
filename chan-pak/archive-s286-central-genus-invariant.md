# S286: complete central banks lose a fixed number of targets, independent of width

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/SYNTHESIS.md).

Take pairwise coprime h_i>1, D=∏h_i, w_i=D/h_i, and intervals [0,m_i] with m_i≥h_i−1. Put S=Σ w_i m_i and C=(r−1)D−Σw_i+1 for r banks. The S286 bounded two-sided semigroup contains **exactly S+1−C distinct integers** between 0 and S, whether or not the guaranteed central interval is nonempty. Increasing a single m_i by one adds exactly w_i new targets. The absolute baseline and factor of two in the tournament application simply transport these counts of targets.

**Proof.** As in S282, each of the D residue vectors has K+1 outputs, where K=Σ floor((m_i−r_i)/h_i). For each fixed i, its r_i runs uniformly over 0,…,h_i−1 across the vectors. The floor sum over those h_i residues is m_i−h_i+1, by ordinary division with remainder. Hence the number of outputs is D+Σ(D/h_i)(m_i−h_i+1)=S+1−C.

There is also a genus explanation. For the unbounded semigroup Γ=⟨w_i⟩ each canonical R=Σ w_i r_i is the least element in its residue class modulo D. Summing the missing tail lengths floor(R/D) over all classes gives C/2, because the canonical R's average is Σ w_i(h_i−1)/2 and their residues average (D−1)/2. With the bounded bank the holes in [0,S] are this same lower set and its reflected copy, and those copies are disjoint even if their global ranges overlap: every residue class has at least one retained output, so its lower and upper missing tails cannot meet. Thus the numerical genus never changes with added width; the hole fraction decreases only because physical supply expands.

This strengthens the exact count within a supplied bank, not the existence of complete physical digit banks. Nor does it assert that adding width preserves the absolute baseline of a different tournament construction.
