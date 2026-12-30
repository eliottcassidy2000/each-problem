# Read the critical Green correction directly from the signed defects

This extends the square-orbit critical correction in [09ae569](https://github.com/eliottcassidy2000/each-problem/commit/09ae569df76043e797701e05fefe779a390320d2). It is an orbit calculation, not an estimate for the interval maximum. The [dossier's two signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remain open.

**Input.** A positive sequence with g_j/A^j → c > 0, A > 1, and E_j = g_(j+2) − g_(j+1)^2/g_j = O(A^(j/2)). Set q=A^(−1/2), u_j=g_j/A^j, e_j=q^j E_j. The observable e stays bounded. Write S_j = Σ_(s≥0) q^s e_(j+s).

**Two-term inversion.** Uniformly along the tail,
```
g_j − c A^j
 = A^(−2) Σ_(r≥0) (r+1) A^(−r) E_(j+r)
 + (c A^4)^(−1) Σ_(r≥0) (r+1) A^(−r) S_(j+r)^2
 + O(q^j).
```
In the quadratic term one can replace c by the current u_j with the same error. Thus no extra slope register is needed once the critical-size defect bank is known. If e_j approaches a periodic tape on each residue class, the quadratic correction has the explicitly filtered phase limit obtained by substituting that tape. This follows by dominated convergence in both summations.

**Proof.** The ratio R_j=g_(j+1)/g_j tends to A and R_(j+1)−R_j=E_j/g_(j+1)=O(q^j). Summing backward gives R_j=A+O(q^j), hence Δu_j=O(q^j) and u_j=c+O(q^j). The exact identity is Δ²u_j=A^(−j−2)E_j+(Δu_j)^2/u_j. Summing once gives Δu_l=−A^(−2)q^l S_l+O(q^(2l)); hence (Δu_l)^2/u_l=(c A^4)^(−1) q^(2l) S_l²+O(q^(3l)). Backward summation twice is legitimate by absolute convergence and yields u_j−c=Σ_(r≥0)(r+1)Δ²u_(j+r). Multiply by A^j and sum the remainders to get O(q^j).

**Alternating stress test.** Let g_j=cA^j+b(−√A)^j on a sufficiently large tail and b ≠ 0. Then e_j=A²b(1+q)²(−1)^j+O(q^j), so the critical *normalized* defects have signed Cesàro mean zero, but the quadratic correction tends to b²/[c(1−q)²]. In particular even bounded partial sums of these normalized defects do not give additive linear recovery. This is not a counterexample to the dossier's different, unnormalized mean over all integers.

The archive's [moment-tail split](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15), and [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) are useful parallels: form the local weighted sum before squaring, and bound the actual tail before reading an additive constant.
