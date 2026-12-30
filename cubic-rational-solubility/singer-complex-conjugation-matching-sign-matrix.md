# Singer D10 alternative: the conjugation matching forces a permutation sign matrix

Given [Weil's physical 3×3 matching bank](https://github.com/eliottcassidy2000/each-problem/commit/f8d0966ec11fe9d9d3ff0d177c6b2cbc3338be95), there is an additional exact real-place test in the surviving Singer sector. It is **not** a general exclusion of the noncommuting branch.

Assume the actual label group is C3×D10 with nontrivial complex conjugation. Its involution in the Singer action on F16 is conjugate to x↦x^4 and fixes exactly the three nonzero elements of an F4-line. This is the unique conjugation-fixed rank-six chart label in the canonical five-line spread (the other four labels pair). At the resulting real embedding of its quintic field, the three outside nodes and the three contact labels are real and individually fixed. All twelve other nodes are nonreal, paired by complex conjugation; each actual four-node contact-pair quartet is invariant and conjugation acts as a fixed-point-free involution on it.

Assume the actual split symmetric determinant chart over the real place, simple spectra, and the noncommuting three-distinct-matchings case of the linked theorem. For an outside pair P,Q choose its real eigenbasis (the three named eigenvalues are distinct real, and the form P is diagonal nondegenerate in this basis). The two chords on a physical contact pair i,j have the exact equation
```
v_i²/(p_i u_i)=v_j²/(p_j u_j),
```
with real nonzero p_i,u_i. Consequently the two chord lines are individually real iff (p_i u_i)/(p_j u_j)>0. If real, conjugation interchanges the two nonreal nodes on each chord, so its fixed-point-free pairing of the quartet is exactly the spectral matching. If the ratio is negative, conjugation exchanges the two chords, so the spectral matching is not the conjugation pairing.

For a fixed contact-pair quartet, all three outside pairs supply DISTINCT perfect matchings by the noncommuting hypothesis. Exactly one is the conjugation pairing. Therefore among the 3×3 bank of signs (row = contact pair; column = outside pair) every row contains exactly one positive entry.

For each column the three ratios compare three nonzero real quantities p_i u_i. The number of positive ratios is either one or three, never zero or two. Since the entire bank has exactly three positive entries, EACH column has exactly one. Hence the positivity matrix is a permutation matrix. In particular no outside pair has all three p_i u_i of one sign at this conjugation-fixed chart.

This complements, rather than contradicts, the totally real Singer C15 argument: there every rank-one node is real, so all three ratios in a spectral pair are positive. In the non-totally-real order30 case the permutation matrix is the exact replacement for that positivity statement. A hypothetical common chart normalization making all three signs equal is ruled out by named conjugation, but not every noncommuting chart is ruled out.

Finite geometric caveat: the real form of the symmetric determinant chart must permit the indicated real symmetric matrices and the rank-one Veronese read; the claim is conditional on that real split chart, as in the linked physical matching theorem. The existence of a real eigenbasis follows from simple real eigenvalues, not from assuming P definite. No arbitrary rational-point descent or general cubic PR conclusion follows.