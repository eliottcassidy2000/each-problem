# All-depth ramified dyadic unit local-sum compiler (Q₂(√2))

This answers the request for finite precision before division and extends the r≤2 evaluator in [Barton XLVII §5](https://hexagonmath.org/2612.12071v1). The actual TeX and `DyadicOverorderDichotomy` Lean definitions and their finite table checks were read in [ProjectDXAI/math ffa0e30](https://github.com/ProjectDXAI/math/commit/ffa0e30b8039d1ef2cdd4113ac0d46188e5cb514). The Lean evaluator explicitly returns 0 outside r≤2; here we extend its **mathematical summand**, not that bounded implementation. The result is a local unit-parameter identity in Q₂(√2), not a global beyond-endoscopy or automorphy assertion.

Let O=Z₂[π], π=√2, residue field F₂. Normalize additive Haar mass to one. Let c∈O×, Δ=μ²−4c. For nonnegative integers r,ν define

* κ=0 if Δ is not divisible by π^{2r}, or β=Δ/π^{2r} is not a square modulo 4;
* otherwise κ=1 if ν=0;
* if ν>0 it vanishes on nonunits β, is 1 for unit β when ν is even, and for odd ν is +1 if β is a unit square and −1 otherwise.

The final clause is exactly the source's restricted Hilbert decoder on the accepted square-mod-4 unit classes: its explicit mod-π^5 conic tables coincide there with the square test for both named uniformizers. Define S(r,ν;c) as the sum over O/π^{4+ν+2r} (equivalently 2^{4+ν+2r} times the Haar expectation).

## 1. Sharp pre-division precision and a 32-cell square map

In coordinates β=a+bπ, O/π^m has a mod 2^{ceil(m/2)}, b mod 2^{floor(m/2)}. Modulo 4, squaring the four classes modulo π² gives (0,0),(1,0),(2,0),(3,2). Modulo π⁵, the unit squares are precisely (1,0),(3,2), with a mod8,b mod4. To see sufficiency in O, if β≡s² mod π⁵ for a unit s, write β/s²=1+4πt. The equation y²+y=πt has a root in O by Hensel at y=0 (derivative 2y+1 a unit); then (1+2y)²=β/s². The converse is the finite square table. Thus the eight unit squareclasses are represented by (a,b)=(1,0),(3,0),(5,0),(7,0),(1,1),(3,1),(1,3),(3,3).

To read κ with ν=0 or positive even ν, it suffices to know Δ mod π^{2r+4}; for odd ν the exact general register is Δ mod π^{2r+5}. Both are sharp for an arbitrary divisible Δ: β=1 and 1+π³ agree mod π³ but differ in square-mod-4 eligibility; β=1 and 5 agree mod π⁴ but give opposite odd signs. For square c and r≥5 these contrasts occur on actual μ by the full square-image argument below, so they also prove a sharp physical depth requirement. At r=2, odd ν requires π⁹, i.e. a mod32,b mod16; source mod64=π¹² is sufficient but three ideal bits larger. For general uniformizers πu the same decoder is unchanged by multiplying β by u^{-2r}, a unit square. μ's required input modulus is at most π^{max(5,2r+3)}: if μ changes by π^k, the square changes by an element of π^{min(k+2,2k)} for k≥2. For k=max(5,2r+3), this is enough for the full register. When the sum has smaller modulus (r=ν=0) it is nevertheless well-defined, since κ=1 at every μ. At r=0,ν=1 the modulus is already π⁵.

## 2. All depths from a uniform square-image law

For r=0,1,2, the divisibility cut forces μ=π^r y (all y allowed), since 4c has valuation4 and a μ of smaller valuation cannot cancel it. Then β=y²−2^{2-r}c. The square y² modπ⁵ depends only on y modπ³, eight classes. Let A_r count these eight β that are squares mod4, B_r count the accepted units, and C_r sum their square signs (+1 for unit squares, −1 for nonsquares). The exact formula is

    S(r,ν;c) = 2^{1+ν+r} × (A_r if ν=0; B_r if ν>0 even; C_r if ν odd).

For r≥3, divisibility instead forces μ=π²y with y unit; write h=2r−4≥2. Then y²=c+π^hβ. On the compact group O×, the square map is a continuous homomorphism pushing normalized Haar onto normalized Haar on its image. At modulus π^{h+5}, its image consists exactly of the two unit-square residues modπ⁵ and all their higher lifts, thus has size 2^{h+1}. Consequently each β modπ⁵ with c+π^hβ a square unit modπ⁵ has exactly the same conditional probability 2^{−(h+1)}; otherwise probability zero. The μ=π² y, y unit gate costs mass 1/8, so every such β residue has μ mass exactly 2^{−2r}. Therefore the all-depth formula needs just the same 32-cell decoder:

    S(r,ν;c)= 2^{4+ν} × (A_r if ν=0; B_r if ν>0 even; C_r if ν odd),

where now A_r counts β square mod4 with c+π^hβ a unit square modπ⁵, B_r counts the accepted units among them, C_r sums their square signs.

For r≥5, π^h≡0 modπ⁵. The count is (8,4,0) if c is square, and (0,0,0) otherwise. This proves an all-r tail, not a finite extrapolation. It also establishes full β congruence coverage at r≥5 and square c, used for sharpness in §1.

The finite remaining table is:

| c squareclass representative | r0 | r1 | r2 | r3 | r4 | r≥5 |
|---|---|---|---|---|---|---|
| 1 | 8,4,−4 | 4,0,0 | 4,2,0 | 2,0,0 | 4,0,0 | 8,4,0 |
| 3 or 7 | 8,4,−4 | 4,0,0 | 4,2,0 | 2,2,0 | 0,0,0 | 0,0,0 |
| 5 | 8,4,−4 | 4,0,0 | 4,2,0 | 2,0,0 | 4,4,0 | 0,0,0 |
| 1+π,3+π,1+3π,3+3π | 8,4,−4 | 4,4,0 | 0,0,0 | 0,0,0 | 0,0,0 | 0,0,0 |

Each entry (A,B,C) follows directly from the eight or thirty-two residue tests above. Replacing c by c times a unit square changes μ by an invertible scaling and leaves κ invariant, so these eight representatives exhaust every unit c.

## 3. Diagonal identity for every m, all units

For the source's scaled diagonal define E_m(c)=Σ_{ν+2r=m} 2^r S(r,ν;c). The table gives the exact all-m identity

    E_m(c) = 2^{m+4}   (m even)
           = −2^{m+3}  (m odd).

Odd m: every r≥1 odd sign sum is zero, leaving r0. For even m=0,2,4 direct substitution suffices. For m=2s≥6, r0 contributes 2^{m+3}. If c has a representative with odd π coefficient, r1 contributes another 2^{m+3}. If c has representative 3 or 7, r2 and r3 each contribute 2^{m+2}. If c is represented by 5, r2 contributes 2^{m+2}; at m=6 r3's terminal ν=0 contributes 2^{m+2}, and for m≥8 the r4 term does. For c square, r2 contributes 2^{m+2}; at m=6 or8 the terminal r3 or4 contributes 2^{m+2}. For m≥10 the remaining contribution from r≥5 is Σ_{r=5}^{s−1} 2^{m+6−r} + 2^{s+7}=2^{m+2}. This proves the diagonal is unit-independent at every depth even where the off-diagonal reads diverge (for r≥5 only the square unit class survives). The proof only invokes ordinary local Haar algebra and the small decoder, not the paper's global analytic arguments.

## 4. Connections to prior archive

* [Square-product branch two-extra-bit unit gate](https://github.com/eliottcassidy2000/math/commit/d36947cbdbce67dba1615be917a7ab8712d3c0ef) distinguishes 1,5 mod8 from 3 mod4 after dividing by the valuation. Here the ramified analogue has a π⁵ rather than 2³ square register, and a second physical sharpness witness.
* [Power-of-four grouped-center budgets](https://github.com/eliottcassidy2000/math/commit/9a8c89279ccfd645ff309718a51ae05a6e6af5c9) uses genuine finite residue representatives plus a recurrence rather than search at every width. The all-r Haar pushforward supplies the explicit recurrence here; no Collatz implication.
* [Dyadic floor defects and square successors](https://github.com/eliottcassidy2000/math/commit/831726560a34587ce82859b7f522481de0d031d8) has a distinct 32-boundary and 128-period Pell read. Here the 32-cell square register, not a numerical echo, determines the entire diagonal across all depths.

Exact replay: 13,304 independent asserted summand/diagonal checks, full direct integer sums at r≤6 across all eight unit classes and both named uniformizers for ν=0..3, diagonal m≤30. The all-depth identity and sharp register follow from the proof; the replay is not a new Lean build.
