# Klein S10: the level-14 cusp form cannot be an unmarked one-cusp obstruction

Source index 2554: [klein:2026-06-29:S10](https://github.com/eliottcassidy2000/math/commit/97efbd9d93a09eb5c173203bb1d0cc0b118840c5). The proposed geometric dictionary treated the level-14 weight-2 cusp form as an LRC obstruction concentrated at denominator 7. The archive has since explicitly retracted the unbuilt map in [MISTAKE-233 / S220](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-lrc14-obstruction-is-the-first-cusp-form-scaled-cores-clocks-are-cusps-boxeph-S220.md). The following classical modular deductions give a further exact test of any proposed repaired map.

## 1. Label correction and genus
For squarefree N the cusp of denominator c|N has width N/c. In this convention c=1 represents 0, and c=N represents infinity (the matrix [[1,0],[N,1]] sends infinity to 1/N). The source reversed these two endpoint names. The Atkin–Lehner toggles on divisor labels are correct, but the physical orbit of infinity at level 14 is:
| operator from infinity | denominator c | width | sign on f14 |
|---|---:|---:|---:|
| 1 | 14 | 1 | + |
| W2 | 7 | 2 | + |
| W7 | 2 | 7 | − |
| W14 | 1 | 14 | − |

For example W2 can be represented by [[2,1],[14,8]] (det 2); W7 by [[7,3],[14,7]] (det 7); W14 by [[0,−1],[14,0]]. This also shows the width-two cusp is the W2-image of infinity, not the W7-image. The regular V4 action is a torsor action, not a vertexwise identification with tournament converse; the latter fixes two classes at order four whereas every nonidentity translation of the torsor fixes none.

For any odd prime p, the standard genus calculation has index 3(p+1), four cusps, no order-three elliptic points (x²+x+1 has no zero mod 2), and ν₂=0 or 2 according as p≡3 or 1 mod4. Thus g(X₀(2p))=floor((p−3)/4). These are arithmetic-geometric data, not a measure of LRC complexity unless an independent map is supplied.

## 2. Exact cusp character
The normalized f=η(z)η(2z)η(7z)η(14z) is in S₂(Γ₀(14)). Newman's eta criterion applies: both divisor sums are 24 and the character is trivial because 1·2·7·14=196 is a square; the Ligozat order formula gives order one at all four cusps (for denominator c, 14/(24c) times sum over d of gcd(c,d)²/d equals 1). See [Savitt's proof of Newman's criterion](https://math.jhu.edu/~savitt/papers/pdfs/newman.pdf) for the modularity statement. The genus is one and the lower divisor levels have no cusp form, so this normalized form is new. Its q-product starts q−q²−2q³+q⁴+2q⁶+q⁷−q⁸+q⁹−2q¹²−4q¹³−q¹⁴. Exact coefficient convolution through q³⁰ was independently checked. By [Atkin–Lehner's newform theorem](https://doi.org/10.1007/BF01359701), at the two primes dividing level once the weight-two sign is −a_p. Hence χ(W2)=+1, χ(W7)=−1, χ(W14)=−1. As an independent check η(−1/z)=sqrt(−iz)η(z) gives f(−1/(14z))=−14z² f(z) and W14 sign −1.

Let σ_c be determinant-normalized Atkin–Lehner scaling taking infinity to cusp c in the table. Then the ENTIRE normalized Fourier expansion at c is f|₂σ_c=χ(σ_c)f, not just the order of vanishing. Thus the normalized cusp-tail Petersson mass for Y sufficiently large is identical at all four cusps:
    ∫_(Y)^∞∫_0^1 |f(x+iy)|² dx dy
      = (1/(4π)) sum_(n≥1) |a_n|² exp(−4πnY)/n.
This uses the hyperbolic Petersson measure y² dxdy/y² and Fourier orthogonality. The leading asymptotic is exp(−4πY)/(4π), the same at all cusps. The holomorphic differential f(z)dz is nonzero at each cusp in the local q-coordinate, since f=q+O(q²) and dz=dq/(2πi q). Distinguish the order-one cusp form from the order-zero differential. A cusp-specific test must break the normalized AL symmetry or supply actual different geometric test functions; f alone does not concentrate at the width-two cusp.

## 3. The full weight-two character ledger
View M₂(Γ₀(14)) as differentials with at most simple poles at the four cusps, and S₂ as holomorphic differentials. The residue map fits in
    0 → S₂ → M₂ → {r∈C^4: sum r_c=0} → 0.
Residue theorem gives the constraint, and Riemann–Roch with the effective degree-four cusp divisor gives dimensions 4 and 1, hence surjectivity. Local residues are intrinsic, equivalently cusp-width times the unnormalized constant term. AL acts by the regular V4 permutation on the four residues. Its zero-sum representation contains each of the three nontrivial characters exactly once, and no trivial character. Semisimplicity over C then gives exact simultaneous eigenspace dimensions for (W2,W7):
    (++):0, (+−):2, (−+):1, (−−):1.
The cusp line sign (+−) occurs also in the residue quotient, so the AL sign alone cannot separate the cusp term from an Eisenstein direction. A fully invariant *holomorphic weight-two form* on this level must vanish. For any linear functional L on the cusp line, summing the four transported values with weights t_1,t_2,t_7,t_14 gives exactly (t_1+t_2−t_7−t_14)L(f). The uniform sum is identically zero, not a positive cusp obstruction. By contrast the quadratic norm is invariant and has the same local mass at each cusp.

No claim is made that a particular LRC second moment is such a modular differential (or even a modular function). The negative result concerns that proposed representation **if** it were constructed with these equivariances. Nonholomorphic Eisenstein/Maass spectra are not covered by this weight-two dimension argument. The already retracted modular identification remains retracted.

## Archive and peer bridges
* [S220 retraction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-lrc14-obstruction-is-the-first-cusp-form-scaled-cores-clocks-are-cusps-boxeph-S220.md) separates classical modular facts from a missing predicate-preserving map. The equal cusp mass gives a further test, not a replacement unproved map.
* [S91 AL non-descent](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-atkin-lehner-v4-does-not-descend-to-the-tournament-metagraph-macmini-S91.md) already records the fixed-point mismatch; here the correct base cusp and the character dimensions are explicit.
* [Level-11 fifty-five tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md) retains actual induced tournament lifts and separates Frobenius coefficients from path-count gaps. The level-14 signs likewise have no direct path-count meaning.
* [Peer literal outer S6 twist](https://github.com/eliottcassidy2000/each-problem/commit/d96138bb59442e1ec15b72e0a3167e86fbc0201d) distinguishes faithful induced permutation actions from marked neighbor/port equivalence. Here same V4 order is not the same action on cusps and tournament classes.

The next useful proof obligation for a modular route is an explicit equivariant map at the level of physical test functions, including weight, cusp normalization, and which character survives; if the target is a scalar invariant positive floor, the fully invariant weight-two chart is provably the wrong space. This is a scoped modular theorem, not a newly discovered LRC obstruction or proof.
