# Transfer 964 — Eisenstein evaluation collision and two-read degree frontier
Source: https://github.com/eliottcassidy2000/math/commit/de30dae296912f61f86c13666bdf2c2f79698029 (S92g).
That source's pentagon enumeration collapses different directed cycles on the same vertex set, explaining its 24 rather than 27 types. Use the actual odd-cycle packing polynomial I from transfer 963.

Let ω be a primitive cube root. For integer polynomials with constant coefficient 1, I(ω) determines I uniquely if degree≤2: the difference would be divisible by Φ3=x²+x+1 and by x, impossible unless zero. Keeping both I(ω) and H=I(2) determines I uniquely if degree≤3, since the difference is divisible by x(x−2)Φ3 of degree4. For actual tournaments degree≤floor(n/3), because each packed odd cycle uses ≥3 sites. Thus the combined two-read bank is rigorously complete for the *polynomial* through n=11, not for tournament isomorphism. At degree4 the algebraic kernel is exactly integer multiples of x(x−2)Φ3; checking realizability of a nonzero difference of this form is separate.
More generally retain the first k Taylor coefficients at ω, their conjugates automatically determined over Q, plus H. A polynomial difference must be divisible by x(x−2)Φ3^k. This gives an exact algebraic reconstruction threshold degree≤2k+1. The divisibility proof uses the minimal polynomial of ω in characteristic zero and the vanishing derivative criterion; at the critical degree this kernel is nonzero on unrestricted polynomial differences. It need not be populated by actual tournaments.

## Explicit tournament collision for the single Eisenstein read
There is a concrete collision by order12. Use the mask convention from 963. Let A be order5 mask1011 (I=1+5x); B order6 mask31435 (I=1+20x+x²); C order6 mask32751 (I=1+8x); D order6 mask32678 (I=1+12x). Take ordinal joins A→B→singleton and C→D. No directed cycle spans the join boundary, so each packing polynomial is the product of its blocks. Thus the two actual polynomials on 12 sites are
P=1+25x+101x²+5x³,
Q=1+20x+96x².
P(ω)=Q(ω)=−95−76ω, but P(2)=495 and Q(2)=425. Difference 5xΦ3 gives the literal degree-three defect. This proves insufficiency of the Eisenstein scalar in a real tournament family. It does not claim first collision at 12, or that the two-read bank fails at n≥12. In a separate finite product test of all multisets of at most five nontrivial polynomials available at order≤6 (26 atoms), 169,911 products were inspected, no distinct-polynomial collision under the combined (H,I(ω)) signature occurred. This finite exploratory result is not an all-size theorem.

Peer connection: the ternary skeleton's unmarked slot count is insensitive to quotient flips, whereas its marked subset polynomial can distinguish them. Here two scalar reads have a precisely known algebraic blind space even though they may distinguish many actual boards.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa — opus-2026-03-14-S71j: k-strand Pascal = PG(k-1,F₂) at x=2, Φ₃ grand unification
- https://github.com/eliottcassidy2000/math/commit/11d61ff0fdb7cdded41f142693bcf9926cbaa513 — codex-2026-06-01-S536: integrate n18 channel caveat
- https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99 — kind-pasteur-2026-03-16-S116n21: beyond 3-coloring — inert/ramified/split classifies ALL mechanisms
