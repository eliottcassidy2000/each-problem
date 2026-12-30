# Golden-ratio conditioning with one live Zeckendorf seam bit

The [one-bit exact recognizer](https://github.com/eliottcassidy2000/each-problem/commit/c845c4cda9489d1169430451d2e1295a5c34bbc3) also carries a badly conditioned two-dimensional weighted transfer. This is the path analogue of the [split fallback zeta spectrum](https://github.com/eliottcassidy2000/proven-conjectures/commit/555ff060bf85c0b116e869cb58486629d32d2cf7), but its dimension stays two under composition.

For the unit-activity seam, B=[[1,1],[1,0]] has eigenvalues φ and −φ⁻¹. The m-step product therefore has singular values φ^m and φ^(-m), exactly: κ₂(B^m)=φ^(2m). Its determinant is (−1)^m and its integral Smith factors are still 1,1. Thus constant Boolean memory and perfect integral Smith data coexist with an exponentially unstable real inverse.

**Weighted cyclic extension.** Fix m>=2, positive activities z_i, and their geometric mean g. Use cyclic indexing and the split-weight transition
```
B_i = [[1,sqrt(z_(i+1))],[sqrt(z_i),0]],
P = B_1 B_2 ... B_m.
```
Then, with λ_±(g)=(1±sqrt(1+4g))/2,
```
κ₂(P) >= [λ_+(g)/|λ_-(g)|]^m.
```
Equality holds exactly for constant activities. The same lower bound applies after any cyclic invertible change of seam bases: the full return matrix changes by similarity, which preserves trace, determinant, and the spectral lower bound used below. An unconstrained open-chain endpoint renormalization is not covered by that assertion.

**Proof.** The cyclic trace is the sum over independent vertex sets S of the m-cycle of product_(i∈S) z_i: each selected site contributes its activity split across its incoming and outgoing edge. The determinant is (−1)^m product_i z_i=(−1)^m g^m. On rotating S through all m shifts, the geometric mean of its weights is g^|S|. Average each orbit of the trace and use AM–GM. Thus tr(P) is at least the trace of the constant-g transfer to the mth power. The inequality is strict if the activities are nonconstant, already on the orbit of singleton sets. With fixed determinant and positive trace, the larger real eigenvalue of a positive 2×2 matrix is strictly increasing in the trace on this range. Hence its Perron root is at least λ_+(g)^m. Finally κ₂(P)=||P||²/|det(P)|, and ||P|| is at least the spectral radius. Combine and use λ_+(g)|λ_-(g)|=g. At constant g the transfer is symmetric, so the lower bound is attained.

This is a theorem about a named weighted seam product and its real inverse. It neither reconstructs a physical tournament-wire gadget nor changes the two-state exact recognizer.
