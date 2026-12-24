# Positive moment image of the marked quadratic pullback: reciprocal pairing and exact inverse ballot kernel

**Pass 202/5413 · S290 · 2026-12-24. Proved exact spectral measure inverse criterion and finite positive state lift.**

Source [S290 marked transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md) studies

    b_n = Σ_(j≤n) binom(n+j,n−j) q^(n−j) a_j,
    B(y)=(1−qy)^−1 A(y/(1−qy)²).

It establishes positivity for a single exponential input and warns that formal inversion need not preserve nonnegative graph states. The following gives an exact **positive Stieltjes moment image** criterion and an extension to every finite nonnegative weighted-walk realization. The moment class is deliberately specified; not every nonnegative sequence or tournament path-count sequence is a moment sequence.

## 1. Every positive input spectral measure splits into paired reciprocal atoms

Fix real q>0. Suppose a_j=∫_0^∞ t^j dμ(t) for a finite nonnegative compactly supported measure μ. For a single t≥0 its transformed generating function is

    B_t(y)=(1−qy)/(1−(2q+t)y+q²y²).

For t>0 write λ±=q+t/2±(1/2)√(t(t+4q)), so λ+λ−=q², λ+>q>λ−>0. The partial fraction expansion is

    B_t(y)=w+/(1−λ+y)+w−/(1−λ−y),
    w+=(λ+−q)/(λ+−λ−), w−=(q−λ−)/(λ+−λ−).

Both weights are positive and sum to one; w+/w−=λ+/q. At t=0 the transform is the single atom at q. Integrating the two-atom kernel against μ gives an exact nonnegative spectral measure ν for b_n, compactly supported inside (0,∞). Its defining relation under the inversion i(x)=q²/x is

    i_*ν = (q/x) ν,                                     (1)

or equivalently the weighted measure x^(−1/2)ν is inversion-invariant. This is the measure-level half-density sidecar, not an arbitrary independent choice of signs on reciprocal poles. The relation holds separately on each two-atom pair and trivially at q, hence for general μ.

## 2. Exact inverse positivity criterion (compact Stieltjes class)

Conversely suppose b_n is represented by a nonnegative finite measure ν compactly supported inside (0,∞). Then **its formal transform inverse is represented by a compact nonnegative measure on [0,∞) iff (1) holds**.

Necessity: if a_j has such a measure μ, §1 gives the transformed measure. Compactly supported measures are determined by their polynomial moments: on any common compact interval, polynomial approximation gives agreement on every continuous function. Thus the received ν must satisfy (1).

Sufficiency: define t(x)=x+q²/x−2q≥0 and μ=t_*ν. Each t>0 has exactly the two inverse points λ±, with the relative weights prescribed by (1), and at t=0 there is only q. More explicitly restrict ν to x>q and use (1) to identify the measure on x<q by inversion; their total pushes to μ away from zero with conditional weight x/(x+q) on the larger root, q/(x+q) on the smaller root. Those equal the w± formulas above. Hence applying §1 to μ recovers the original ν. Uniqueness of triangular inversion proves the claim.

This precisely distinguishes legal positive inverse spectral data from mere nonnegative b_n. For example b_n=c^n, c>0, is itself a positive Stieltjes moment sequence, yet its transform inverse is positive Stieltjes **only if c=q**, since a single atom must be its own reciprocal. More generally a missing reciprocal partner or wrong half-density weight makes positivity impossible even when every observed b_n is positive. This is stronger than detecting a negative low coefficient in some special cases; it is a full criterion within the compact moment class.

For q=0 the transform is identity and the reciprocal criterion is unnecessary.

### Exact finite Hankel-rank doubling

For a nonzero measure supported on r distinct points t≥0, let z∈{0,1} record an atom at zero. The transformed measure has exactly 2r−z distinct positive atoms: λ ranges for distinct t do not collide because t=x+q²/x−2q. All weights are strictly positive. Its infinite Hankel moment matrix has exact rank 2r−z: the Vandermonde Gram representation gives rank at most that count, and the square truncation to that size is positive definite. Therefore no linear homogeneous finite-state moment generator of smaller dimension can realize b, even by arbitrary signed weights. This is a spectral lower bound, not a proof that tournament constructions supply these weights.

## 3. Physical weighted-walk lift for arbitrary finite nonnegative matrix A

The source's 2×2 realization extends to a 2d×2d block realization for EVERY nonnegative d×d matrix K and nonnegative vectors u,v with a_j=u^T K^j v:

    M = [[qI+K, qK],
         [ I, qI ]],        b_n=(u,0)^T M^n(v,0).

Indeed the upper-left resolvent block of I−yM is the inverse Schur complement:

    [(1−qy)I−yK−q y² K/(1−qy)]^−1
      = (1−qy)^−1 [ I− y K/(1−qy)² ]^−1.

All calculations are formal since constant matrices inverted are identities. For integer q,K,u,v≥0 this is a literal finite nonnegative integer weighted-walk realization (mark initial and final states), no diagonalizability assumed. It transforms the entire marked state, whereas the scalar recurrence alone loses the relevant border interface. No claim that a general such graph is a tournament Hamiltonian path compiler.

## 4. Signed ballot inverse, all integer q

Lagrange inversion for y=x(1−qy)² gives, for n≥1,

    [x^n] (1−qy)y^j
       = (1/n)[t^(n−1)] [j t^(j−1)−q(j+1)t^j](1−qt)^(2n)
       = (−q)^(n−j) (2j+1)/(n+j+1) binom(2n,n−j).

For j=0 the derivative expression is interpreted as −q, and the formula also holds at n=j=0 directly. Thus the exact inverse is

    a_n=Σ_(j≤n) (−q)^(n−j) [binom(2n,n−j)−binom(2n,n−j−1)] b_j.

The bracket is the nonnegative integer ballot number: paths of length2n with n−j downsteps and n+j upsteps that never go negative (reflection principle). The forward unsigned binomial coefficient and the inverse signed ballot coefficient have a precise lattice-path dictionary. A negative inverse coefficient is not converted into a positive move by reinterpretation as an unrestricted path.

Exact replay for q=−3,…,5 and 0≤j≤n≤16: **1,377 matrix product entries** (inverse×forward) computed with BigInt, every one equal to the Kronecker delta. The Lagrange proof, not this bounded test, gives the all-order identity.

## 5. Cross-archive dictionary and remaining constraint

S290's half-density Ramanujan operator is now an exact positive spectral weight relation, not just form equality. S279's finite Pisot cone switching distinguishes positive modes from arbitrary integer combination; S286's bounded Apéry inverse keeps admissible integer digits rather than a formal group span; S285's coherence stability shows that invertibility and physical perturbation are different constraints. S284's exact Newton profile and KP S28 factor monoid are further examples of losing a needed sidecar if only a scalar output is retained. Noether's KP S29/S30 adjacent-core analysis distinguishes a literal energy barrier from endpoint equality, the same conceptual issue as positive inverse spectral pairing. This proof gives a whole positive graph-state bridge and a sharp inverse spectral criterion, but neither the weighted walks nor the compact moment measures automatically satisfy tournament arc constraints. The core-changing target descent, unpaid lower heads, and Chan–Pak remain open.
