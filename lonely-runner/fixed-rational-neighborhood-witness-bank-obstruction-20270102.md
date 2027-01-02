# S32: an exact obstruction to a fixed rational-neighborhood witness bank

Source [S32](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1270-from-kind-pasteur-2026-06-22-kps-s32-the-lrc14-clean-ine.md), read in full. It proposes deriving a uniform positive floor for the intersection of the wide-gap set with the outsider-safe set from neighborhoods of the rational collision points 0,1/2,1/3,2/3. The numerical floors and compactness argument are not a proof of the required uniform analytic neighborhood-width estimate.

## Valid elementary radius, but shrinking

For a finite integer offset set E translated to min E=0, width W, let G_E(t) be its largest circular phase gap. On each collision/order cell all gap slopes are differences of offsets, bounded in absolute value by W. Thus G_E is continuous and W-Lipschitz. At a rational t=a/b at most b phase values occur, hence G_E(t)≥1/b. If b<q this gives a valid strict-wide radius (1/b−1/q)/W about t. It is not a width-independent radius and need not survive the outsider constraints.

## Fixed-bank obstruction with primitive offsets

Fix any finite set Q of rational times and choose Q0 to be a positive common denominator of all of them. Let q≥2 and let R be any positive multiple of Q0 with R>2Q0. Take the primitive anchored offset set

E_R={0,R,2R,...,(q−1)R,qR+1}.

There are q+1 distinct marks and gcd(E_R)=1. At each t0∈Q all the first q marks coincide, and the last is at phase t0 mod1. Thus G_E(t0)≥1/2; for q≥3 this is strict above 1/q, and even for q=2 it is either strict or exactly boundary. At each t=t0±1/(qR), the first q marks are exactly the q uniform grid phases, so G_E(t)≤1/q, regardless of the additional mark.

Consequently every connected component of {G_E>1/q} containing any t0∈Q is trapped in its radius-1/(qR) arc. (If t0 itself is at boundary, it contributes no such component.) Now take the single outsider speed P={Q0} and safety threshold 1/(2q). Throughout these trapped arcs,

||Q0 t||≤Q0/(qR)<1/(2q).

So their intersection with the outsider-safe set is **empty**. This does not merely show that a crude guaranteed window may be too small: even the entire maximal strict-wide component containing each prescribed rational point is killed.

For the literal seven-sector bank Q={0,1/2,1/3,2/3}, take Q0=6,R=18,q=7. E={0,18,36,54,72,90,108,127} is primitive, each trapped radius is 1/126 and 6/126=1/21<1/14. P={6} kills all four components. There are arbitrarily large such primitive E with the same single outsider.

Thus a proof using only any fixed finite bank of rational resonances cannot provide the claimed positive uniform floor across unrestricted E,P. It must use further phase components or a scale relation preventing these central outsiders from killing the selected neighborhoods. This is not a counterexample to the full LRC witness-floor inequality: other components of {G_E>1/q} may intersect safety, and the actual covering-cluster hypotheses of a narrower lemma may exclude this model. The source's numerical verified cases remain finite evidence.

The related source's q-uniform LRC assertions do not follow without the additional physical coverage/scale assumptions; no full LRC14 theorem is claimed.
