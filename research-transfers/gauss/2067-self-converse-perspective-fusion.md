# Transfer 2067 — self-converse perspective fusion under an odd group
Source: https://github.com/eliottcassidy2000/math/commit/524dbae62cd67a33b53287c06609dfc346459289 S629, THM-409. The archived anti-coset knows the rooted orbit involution, but it does not read its fixed types.

## Theorem: fixed-orbit fusion
Let a finite odd-order group G act on X, and let an involution τ on X normalize that action (equivalently an action of G⋊C2). Then τ-stable G-orbits are canonically in bijection with C_G(τ)-orbits in X^τ. Proof: every G-orbit has odd size, so if τ-stable it contains a fixed point; for two fixed x,y in the same G-orbit, the transporter {g:gx=y} is an odd-size coset of G_x, stable under g→τgτ. Hence at least one transporter commutes with τ. This proves injectivity as well as surjectivity. The same argument works for any action on marked configurations, not simply names.

For a self-converse tournament T, G=Aut(T) has odd order (no nontrivial involution can preserve the arc between a swapped pair; Cauchy). All anti-automorphisms form the other coset in a group of order 2|G|. A Sylow-2 subgroup gives an anti-involution τ. All such involutions are conjugate, and each has exactly f=n mod2 fixed vertices: two fixed vertices would contradict reversal of their arc, while parity supplies one when odd. Therefore:
- the canonical converse involution on rooted vertex perspectives fixes precisely f orbits, not an arbitrary number;
- on perspectives with an ordered injective k-tuple for k≥2 there are NO fixed orbits;
- on unordered k-marked perspectives, fixed ones are precisely the centralizer orbits on unions of transposition pairs and (if present) the single fixed vertex. At even n no odd-sized subset can be fixed. At odd n adjoining the fixed vertex gives a canonical paired bijection size 2k ↔ 2k+1.

This result applies separately to each T and doesn't require enumeration of anti-permutations. In particular a 6-cycle anti-automorphism isn't itself an involution but its cube is; the correct fixed orbit count is still zero. Select the involution only after checking the literal transport symmetry. The named sample-cycle contraction in https://app.slack.com/archives/C0CR5PHT4LR/p1798371288196499 has a similar distinction between actual common labels and aggregate traces, rather than assuming independent modes.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498 — opus-2026-03-07-S39: THM-079 H=21 component reduction, session close-out
- https://github.com/eliottcassidy2000/math/commit/cb3466455de36f74532a02678b8da389253670aa — opus-2026-07-17-S358: close-out -- THM-1026 five-slot ledger (pairs insufficient at 13; S2 slot supplied to 99.9%; S3/S4/S5 open; explicit non-claim) + HYP-7410 + session log
- https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf — opus-2026-07-02-S40: HYP-3909 LRCLadderPerLevel.lean SORRY-FREE first build (cert_ladder' per-level budgets = THM-606 sharp form; 0<=delta relaxation realizes mu_d=0 no-accumulation; S36 regression row certified that uniform-mu rejects) + logs
