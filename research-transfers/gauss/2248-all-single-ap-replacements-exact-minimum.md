# Transfer 2248 — complete single replacement of the tight 13-AP, exact strict minimum

Source https://github.com/eliottcassidy2000/math/commit/112b3e0faeb0a85191ac64bdc377a67c1086184e (mac-mini June15 S6). The three unit-grid pairs are real, but a replacement divisible by 14 kills every unit-grid witness simultaneously; the archived literal assertion that it can suppress only one pin is too strong. Off-grid interval structure is decisive. Here the full one-replacement family can be solved by the exact primitive and finite-tail theorem of transfer 2238 (https://github.com/eliottcassidy2000/each-problem/commit/72da204603f4f9c153891f97c35f0cfff6ba5738).

Let S(j,r)={1,...,13}\{j} ∪ {r}, 1<=j<=13, r>=14. For each core, reuse the explicit D and interval bank in transfer 2238. Evaluate exact L=(12Mr+C(r))/(14Dr), C the endpoint primitive numerator, now step r by one, starting 14; terminate when exact lower tail bound (42M(r+1)-6hD)/(49D(r+1)) is strictly above incumbent. Integer cross multiplication gives the following complete minima (j,num,den,all minimizing r,last checked r):
[1,11,210,[15],27]
[2,1,68,[17],21]
[3,109,4641,[17],44]
[4,73,6916,[19],47]
[5,87,4004,[19],107]
[6,19,10626,[69],94]
[7,57191,2522520,[14],14]
[8,263,25872,[16],17]
[9,47,3528,[18],20]
[10,1,980,[20],24]
[11,17,1540,[22],29]
[12,0,1,[24],46]
[13,1,182,[26],61]

The only zero in the entire infinite family is j=12,r=24, the known Goddyn-Wong tight configuration; all other single replacements are strictly loose, without assuming unrestricted LRC14. For j=12, omit r=24 and apply the same stopping rule only after that exclusion has been passed. The exact positive minimum is 1/1260, attained uniquely r=36, last checked r=50. This is smaller than every other row, so the uniform strict safe-mass floor for all nontight single replacements is exactly **1/1260**. The earlier restricted 14m stranger minimum 1543/294294 is larger because it excludes 36. No claim about two replacements or more general configurations.

A literal local explanation also distinguishes the pins. For j coprime to14 choose unit a with aj≡1 mod14; removing j removes one binding direction at a/14, leaving its paired speed with residue -1. If the stranger is neither ±j modulo14 nor zero modulo14, it is strict there; hence a small one-sided move opens the grid witness. If r≡-j, it binds in the SAME direction as the surviving old binding speed and the same move opens it. If r≡j, the opposing pin is restored there. For nonunit j all six unit-grid binding pairs remain. In all cases r≡0 kills the grid; the exact positive interval table handles precisely the unresolved off-grid cases. The original AP (if r=j rather than >=14) remains tight. This is why the triple-pin analogy alone is not a proof.

The pair factor result of transfer 2247 and the peer's recent exact first-contact slope law explain how to extend the interval replay to named double replacements; not just count their common pin failures.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f1a36d62619c7bd27d211a16ab93f32833e707fc — mac-mini-2026-06-21-S19: checkpoint session-log (LAYERS 1-2 rigorous+formalized, multiplicative-symmetry unification, 6 HYPs + reflection + Lean; trawl workflow running)
- https://github.com/eliottcassidy2000/math/commit/c42528531c5ec98c6487753488597bfec688e489 — kind-pasteur-2026-07-20-S128c119: THM-1555 -- the half dictionary; A+A^T=J-I evaluated on three vectors gives Re(lam)>=-1/2, rho<=(n-1)/2, and the trichotomy regular <=> rho=(n-1)/
- https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc — kind-pasteur-2026-03-22-S20ax: factorial web -- f(n)=(1/2)_k/k!, pi from fibers
