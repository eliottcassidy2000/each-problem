# The all-coset height budget and the Mordell–Weil regulator

For a Euclidean lattice Λ of rank r>0 define R_q=max_{c in Λ/qΛ} min_{x in c} ||x|| for integer q≥2. The norm is the square root of the canonical height when Λ is the torsion-free Mordell–Weil lattice. Torsion can be supplied separately as a fixed-height finite bank. Neither rank computation nor a saturated basis is used below.

**Exact comparisons.** Let μ(Λ) be the covering radius and λ_i the successive minima. Then
```
(q−1) μ(Λ) ≤ R_q ≤ q μ(Λ),
λ_r ≤ R_q ≤ (q/2) (Σ_i λ_i²)^(1/2).
```
The covering-radius upper bound is the inequality dist(x,qΛ)≤μ(qΛ)=qμ(Λ) for every x in Λ. For the lower bound, choose a farthest point y for qΛ and round it to a lattice point x within μ(Λ); the distance to qΛ is 1-Lipschitz. For the independent-vector lower bound choose a prime p|q. The chosen representatives map onto Λ/pΛ and hence include r vectors independent modulo p, therefore independent over Q. For the upper bound choose independent v_i with ||v_i||≤λ_i, and reduce against qv_i in reverse Gram–Schmidt order. The orthogonal-coordinate remainder in each v_i* direction is at most q/2, preserving the true class modulo qΛ even if the v_i generate a proper sublattice. Use ||v_i*||≤||v_i||. Both covering comparisons are sharp on rank-one lattices across q (odd q attains the lower bound; even q attains the upper bound).

Let Reg=det(Λ)^2. Hadamard applied to the independent representatives gives Reg≤R_q^(2r), since the determinant of an independent sublattice is an integer multiple of det(Λ). Conversely Minkowski's second theorem gives
```
λ_r ≤ (2^r/vol(B_r)) sqrt(Reg) / λ_1^(r−1).
```
Thus with a primitive-recursive rank cap and a positive primitive-recursive lower bound for λ_1, a uniform primitive-recursive upper bound for the regulator is **equivalent**, at the level of bounding functions, to a primitive-recursive height cap for a full genuine mod-q bank. Do not confuse this with equivalence to a bound for a single rational point on a given cubic. A small individual witness does not have to fill the bank.

There is also a shape-sensitive alternative to multiplying a regulator bound by a shortest-vector penalty: any upper bound for μ directly gives the bank, with at most the factor q. It is the natural lattice invariant up to the displayed q versus q−1 constants. Rectangular lattices can have identical determinant and very different R_q, so replacing the global arithmetic problem by just estimating volume without aspect control loses necessary information.

Application: this gives a reverse bound to the [conditional BSD height compiler](https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d) at the full-bank interface used there. Taking q=3 matches the [marked covering-fiber argument](https://github.com/eliottcassidy2000/each-problem/commit/dc526aa214e213f74dd49ab67308cb41be7f8823). It does not provide an unconditional regulator bound, a Selmer saturation theorem or a PR decision on the general smooth locally soluble branch.
