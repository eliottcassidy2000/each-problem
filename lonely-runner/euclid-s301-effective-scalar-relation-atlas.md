# S301 — an effective finite scalar atlas, with explicit representative height

Archive record 3774. [Opus S301](https://github.com/eliottcassidy2000/math/blob/080188e6cddcf8a193b49e965f7d0e449125e791/agents/broadcast/MSG-2259-from-opus-2026-07-14-opus-2026-07-14-s301-signal-f.md) finds 7/858 on the finite bounded 12-core census and proposes a uniform floor. Later [THM-780](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-780-haar-compactness-safe-measure-floor.md) already proves a positive uniform floor 182^(-12), not sharpness. We combine the archive's later [positive Jackson smoothing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2145-two-block-spectral-crossing-and-6-plus-7-carry.md) with an explicit bounded integer representative construction. The result is an effective approximation to the global scalar infimum, not a finite exact event atlas.

## 1. Uniform scalar relation read
For sorted positive distinct d-speed vector P, put μ_α(P)=Leb{t: ||P_i t||>=α all i}. For any m>=2 define R=2(m−1). Let f be the indicator of the safe arc [α,1−α]. Write F_m for the Fejér kernel and J_m=F_m²/Z, Z=(2m²+1)/(3m). Then f*J_m takes values in [0,1], has degree R, and
```
||f*J_m−f||_1 ≤ 3/(2m).
```
For completeness, F_m(t)≤min(m,1/(4m t²)) for 0<|t|≤1/2 using sin(πt)>=2t. Splitting the first absolute moment of F_m² at |t|=1/(2m) gives at most 1/2−1/(4m²); division by Z gives ≤3/(4m). Translation of one arc of length 1−2α changes its indicator in L1 by at most 2||t||, proving the bound. Degree and Z follow by the ordinary triangular Fejér coefficient sum.

Product telescoping, with every coordinate map P_i t uniformly distributed, now gives
```
|μ_α(P)−∫ Π_i (f*J_m)(P_i t) dt| ≤ 3d/(2m).
```
The smoothed integral depends ONLY on the finite relation signature: which a∈[-R,R]^d∩Z^d satisfy a·P=0. Expand the finite trigonometric polynomial and use character orthogonality. For any two vectors sharing this signature,
```
|μ_α(P)−μ_α(Q)| ≤ 3d/m,
```
uniformly in α, regardless of speeds. If there is no nonzero relation in the box, the smoothed integral is exactly (1−2α)^d, and the error bound is halved. For d=12, α=1/14, m=128, zero short relations in [-254,254]^12 guarantee μ>= (6/7)^12−18/128 >0.01664, already excluding the proposed extremal 7/858≈0.00816. At m=256, no relation in [-510,510]^12 guarantees >0.08695.

## 2. Every signature has a bounded primitive representative
For every d>=1 and integer R>=1, every sorted positive distinct integer speed vector P has a sorted positive distinct primitive representative Q with exactly the same SIGN of a·P for every integer a in [-R,R]^d, and
```
max Q ≤ ceil(d^(d/2) R^(d−1)).
```
Proof. In R^d impose x_1>=1 and x_(i+1)−x_i>=1. For each row a of the finite box, require a·x=0 if the original relation is zero, or sign(a·P) a·x>=1 otherwise. The original P is feasible. Minimizing Σ x_i gives a nonempty compact minimizing face (positive coordinates and bounded sum), which has a vertex. At such a vertex choose d linearly independent active constraint rows, including any equality basis; the square integer matrix A has entries bounded by R and right side entries 0 or 1. Cramer's rule x_i=det A_i/det A, where A_i replaces one column by the right side. Hadamard's inequality bounds |det A_i| by (sqrt(d))^d R^(d−1). Multiply x by |det A|, then divide by its positive integer gcd. Homogeneous sign relations and strict order survive both operations. The resulting Q is positive, integral, primitive, and has the asserted height. This is a finite rational construction, not a claim that the original speeds satisfy a bounded-height condition.

## 3. Effective approximate global infimum
For B=ceil(d^(d/2)[2(m−1)]^(d−1)), let M_B be the minimum exact safe measure among sorted positive distinct primitive d-speed vectors of height<=B. Each finite safe-set measure is rational and computed by merging the endpoints of its intervals. Combining the representative and smoothing theorems gives
```
M_B − 3d/m ≤ inf_P μ_α(P) ≤ M_B.
```
So the scalar infimum is a computable real in the precise sense of certified interval approximations (for rational α), without needing to classify all limiting subtori or assume any positive gap between distinct scalar values. This is not a practical enumeration at current parameters, and it does not imply that the infimum is attained or that a finite bounded atlas preserves exact event ownership, residues or joint sheets. In particular it cannot establish equality to 7/858 by a single finite pass simply because the finite census matches that value.

## Finite controls and roots
Exhaustive bounded sign-signature counts for (d,R)=(2,1),(2,2),(2,3),(3,1),(3,2),(3,3) are respectively 1,3,7,3,73,707 at heights 2,4,6,6,21,47. In each group 3,000 deterministic large-vector controls tested exact sign signatures against the full bounded catalog; all 18,000 succeeded. The representative theorem, not sampling, covers every signature.

Three earlier lenses: S13 finite moment detector, S303 saturated residue shortcut failure, S292 exact periodic divisor covariance. Peer S424's finite Laurent carry state and peer S51's sparse reroot observation illustrate why a finite approximate scalar atlas is not a globally faithful reconstruction. THM-780 proves the strict-margin floor, THM-2145 supplies the smoothing mechanism; the added finite-height sign chamber compression is the important new distinction for S301. No proof of general LRC14, sharp 7/858, or a global absolute-shtuka construction.
