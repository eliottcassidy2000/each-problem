# Transfer 1866 — the first 7-gon wall has an exact owner register

Source: https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c (S552o/HYP-2057). Extends the failed narrow-window route by moving to the first actual wall of the blocked prime-divisible speeds. This does not assert the new wall always works.

Let p>=3 be odd prime, target θ=1/(2p), and let a speed bank with at least one multiple of p have smallest such speed P=pw. Assume every other p-multiple speed u satisfies P<=u<=(2p−1)P. Then at each of the p candidate times
`t_j=j/p+1/(2pP), j=0,...,p−1,`
all multiples are safe, because their phase after dropping an integer is u/(2pP) in [θ,1−θ].

For every nonmultiple speed v, put h(v)=floor((v+P)/(2P)), and let the **owner** j(v)=-h(v)v^(−1) mod p. Then precisely that one candidate time fails the nonmultiple's threshold. Indeed p*v*t_j=vj+v/(2P); distance of that expression to pZ is <1/2 precisely if the nearest integer h(v)+vj lies in pZ. There is no half-integer tie, since v=(2k+1)P would be divisible by p. Hence the complete surviving first-wall time set is the complement of the owner labels in F_p. Reflection gives the identical condition for negative displacement. This is a genuine marked register (CRT plus the integer nearest-quotient digit), not just the quotient mod p.

**Sharp easy dispatch.** Every v<P has owner zero. Thus if at most p−2 nonmultiple speeds exceed P, some nonzero j survives. More generally all that is needed is that the high-speed owner labels fail to occupy every nonzero residue. The threshold is sharp *for this observer*: for each p,w, the 2p−1 distinct bank {1,...,p−1,P,P+1,...,P+p−1} occupies all owners. The low speeds own zero; P+r has h=1 and residue r, so the high owners run over F_p^*. For w=1 this is the AP, for w>1 it is not. None of them has a first-wall witness, even though the latter may have witnesses elsewhere. The original tiny Lipschitz window cannot reach this wall if max v>P.

Exact replay over prime p=3,5,7,11,13,17,19, w=1..5, positive nonmultiple v<=4P and every j: 56,880 named checks of the rational clearance against the owner formula. The one-wall owner can be used for a branch-specific finite sieve even with multiple p-divisible speeds in the displayed ratio band. Further walls and the full LRC(14) remain open.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928 — opus-2026-03-07-S41: session close — exhaustive n=8, Key Lemma, cycle-rich min-H
- https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f — kind-pasteur-2026-03-14-S109: session close — TV breaks, deep directions, integration
- https://github.com/eliottcassidy2000/math/commit/6db93ef922dbb4f1a31d5dc6fb7173fb24bbcbb7 — kind-pasteur-2026-03-23-S20dd: FIXED blue/black to match explorer EXACTLY — n=4: 1 pure-blue 2 pure-black 1 mixed. n=5: 3 pure-blue. Tile ordering bug resolved.
The cycle-rich Key Lemma finds the absence of a return by a physical local restriction; the run-decomposition TV break reminds us a single quotient can cease to be sufficient; the blue/black ordering correction demonstrates why exact labels matter. Here a p-adic class alone cannot substitute for the nearest-quotient owner.
