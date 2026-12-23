# S444 — arbitrary irregular and unequal substitution admits an exact two-register law

Source [opus S444 THM-1960](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). Regular equal seeds permit spectral splitting, irregular ones do not. Nevertheless every tournament substitution has a finite exact characteristic receiver using one marked scalar alongside the spectrum (cf. generalized skew spectrum in [Spectral characterizations of tournaments](https://www.sciencedirect.com/science/article/pii/S0012365X22001248)).

Let quotient T have k vertices, signed skew matrix S_T, blocks S_i of arbitrary sizes. Define p_i=det(xI−S_i), q_i=1ᵀadj(xI−S_i)1. Use N×k block-indicator matrix U, so S_total=diag(S_i)+U S_T Uᵀ. Determinant lemma over Q(x) gives
p_total=(∏p_i) det(I−S_T diag(q_i/p_i)).
Equivalently exact polynomial
p_total=Σ_{J⊆[k]} det(−S_T[J]) ∏_{i∈J} q_i ∏_{i∉J} p_i.
Empty determinant is 1, odd J vanish, even determinants positive odd squares. For the second register add t J_N to xI−S_total, which replaces −S_T by −S_T+t J_k. Differentiate at t=0:
q_total=Σ_J 1ᵀ adj(−S_T[J])1 ∏_{i∈J}q_i ∏_{i∉J}p_i,
with empty coefficient 0. This is polynomial and valid at singular x also. Recursively propagates on any modular decomposition tree, even unequal irregular seeds. Two-register equality is preserved under substitution into any quotient at any depth, so marked spectra are sufficient local interfaces. No assertion of minimality or reconstruction.

For C3 quotient, p_total=p1p2p3+q1q2p3+q1p2q3+p1q2q3, q_total=q1p2p3+p1q2p3+p1p2q3+9q1q2q3. The triple coefficient 9 replaces 1 for linear quotient; this is the first cyclic-vs-linear interface in q (p unchanged on identical blocks). For any regular unequal blocks q_i=m_i p_i/x, so p_total splits into block nonconstant eigenvalues and the k×k skew quotient weighted by sqrt(m_i m_j). Equal regular case recovers S444. Irregular case uses both registers, not imaginary eigenspace decoupling. S442 masks41,69 have same p but different q (append source and constant terms differ 49 vs81), giving an explicit reason not to retain p alone.

1200 exact random substitutions with quotient sizes 2..6, arbitrary blocks 1..5 and x mod1009; independently compare full determinant and q=det(xI−S+J)−det(xI−S) to subset expansions. Both identities passed, including 12 samples with some singular p_i. Proof is rational identity then polynomial clearing, not probabilistic. S440 split-complex join is k=2, S442 next-minor escape, S439 marked odd-cycle insertion. Peer S175 library cutoff and Parmenides S81 blind root weighting illustrate why a compressed substitute receiver must carry enough information. This spectral compiler does not supply exact H substitution, Chan–Pak, or absolute shtuka.
