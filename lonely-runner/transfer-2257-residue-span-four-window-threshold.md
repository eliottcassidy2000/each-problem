# Transfer 2257: the residue-span tariff sharpens all four windows

Source: [mac-mini June18 S2b, THM-528](https://github.com/eliottcassidy2000/math/blob/6bbb2afa8b866d0d5635bf6b0cdf6e2265bb6ab5/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md). Its four conservative windows use two endpoint errors of M times displacement, M=max E, and needed four exceptional cards to close consecutive shapes. We sharpen the windows by measuring the hull of each actual residue class. The later [THM-530](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-530-lrc-gp-intersection-global-witness-floor.md) correctly refutes general strong-gap anti-correlation exclusion; we do not claim that this correction to THM-528 gives an unbounded strong gap floor.

## Residue-span theorem

Take a finite E⊆{0,...,M} and any reduced a/q. Let r be the number of occupied residues of E mod q. For occupied c define span d_c=max(E∩(c+qZ))−min(E∩(c+qZ)). At t=a/q+δ, the phases in that class lie in the image on the circle of a real interval of length |δ|d_c, translated by ac/q. If an interval wraps, use its circular image. Provided the lower bound is positive, none can cover the whole circle. Their union has length at most |δ|Σd_c and its complement has at most r circular components. Thus some empty arc has length at least
maxgap ≥ (1−|δ|Σd_c)/r
(the claim is trivial if the RHS is nonpositive). No order-preservation or gap-endpoint matching is assumed. In particular all displacement is charged once, and same-residue diameter, not absolute offset, is the correct register.

Distinct residues have distinct minima and distinct maxima, so the sum of minima ≥r(r−1)/2 and the sum of maxima ≤rM−r(r−1)/2. Hence Σd_c≤r(M−r+1). The universal lower envelope is
maxgap≥1/r−(M−r+1)|δ|.
If rθ<1 and Σd_c>0, the safe half-width at threshold θ is (1−rθ)/Σd_c. If Σd_c=0 and 1/r>θ the entire circle is safe. These statements apply at *any* rational center for which the actual residue support has small enough r.

At θ=2/7 and M≥3, q=1,2,3 yields these worst-case half-widths (taking the minimum across all 1≤r≤q):
q=1: 5/(7M)
q=2: 3/(14(M−1))
q=3: 1/(21(M−2)).
Compare the archived widths respectively 5/(7M),3/(28M),1/(42M). The r=1,2,3 candidates are in decreasing order for M≥3 by cross multiplication. The four new windows at 0,1/2,1/3,2/3, interpreted on the circle, are disjoint for M≥3 (check at M=3; widths decrease). Strict interior gives strict gap >2/7.

## Sharp cutoff for the *new window bound*

Let P⊆[13], |P|=13−k. G_P={t:||pt||≥1/14 all p∈P}. Let d_q(P) be distance from a rational center a/q to the closure of the union of positive-length G_P cells. At center 0 take circular distance; all other centers use circular distance as well (ordinary absolute distance suffices when symmetric reflected safe cells are considered). The window has positive intersection iff d_q(P)<c_q/(M−q+1) with c_1=5/7,c_2=3/14,c_3=1/21. A zero distance gives +infinity threshold. Hence define T(P)=max_{centers} [(q−1)+c_q/d_q(P)] and T_k=min_{|P|=13−k}T(P). Every shape of size k and spread M<T_k has positive joint strong-gap mass from this window bound alone. Conversely if M≥T_k and T_k finite, some P has zero intersection with this union of windows, *not necessarily with the actual good set*. Exact enumeration gives:

|k|T_k exact|largest integer M certified for all P|one P attaining cutoff|min window mass at that largest integer M|
|---|---|---|---|---|
|4|16/3|5|1,2,3,8,9,10,11,12,13|4/1001|
|5|6/1|5|1,2,3,9,10,11,12,13|20/1287|
|6|20/3|6|1,2,3,10,11,12,13|4/1001|
|7|22/3|7|1,2,3,11,12,13|4/1001|
|8|8/1|7|1,2,3,12,13|93/7007|
|9|26/3|8|1,2,3,13|1/126|
|10|10/1|9|1,2,3|3/196|
|11|19/1|18|1,6|1/714|
|12|60/1|59|6|1/2478|
|13|inf|inf|∅|positive for any finite M|

Here k=3 is trivial since 1/3>2/7. For k=13 P is empty, so no cutoff from positive window intersection; the measure itself still depends on M, while the pure uniform floor is separately proved in [transfer 2255](https://github.com/eliottcassidy2000/each-problem/commit/70d9d7987056189c76ad66c85dc97d4c8e204a40). In particular at M=k−1 all consecutive cases now follow from the same universal windows with **no exceptions**. The previous four exceptions are absorbed; k=9,M=8, P={1,2,12,13} now has window mass exactly 1/126. This is a quantitative uniform lower bound on every shape at each listed bounded spread, not on unbounded shapes.

### Exact replay

Take L=14·lcm(1,...,13)=5,045,040. Endpoints (14j+1)L/(14p),(14j+13)L/(14p), 1≤p≤13,0≤j<p, plus 0,L, create 177 open positive-length cells. At midpoint (u+v)/(2L) compute safe mask (14·min((p(u+v)) mod (2L),2L−that residue)≥2L). Enumerate every P of size 0..9 by submask test. For each center in {0,L/2,L/3,2L/3}, take minimum distance to admissible closed cells (at 0 use min(u,L−v), otherwise distance to [u,v]); reflection means any closer wrapped cell has an equally close reflected ordinary cell. Compare exact rational cutoffs by cross-products. To compute masses at largest integer M, use scaled denominator L M(M−1)(M−2) so every window endpoint integral, and sum intersections with each admissible cell. The independent audit used a different common denominator 5,045,040 and simultaneous consecutive phase breakpoints (312 cells), and reproduced every cutoff with BigInt rational cross-multiplication and every listed minimum mass. The four window intervals are disjoint, so no double-counting. Isolated safe endpoints cannot create positive measure, and equality at a threshold is excluded by strict inequality.

## Limits and connections

The joint max-gap>2/7 zero cards in THM-530 remain (e.g. k=7 spread 8, just above the new universal cutoff 7). The stronger pure window proof does not cure the global projection-versus-via-max threshold distinction. Compare [actual independent insertion law and false iid ceiling](https://github.com/eliottcassidy2000/each-problem/commit/0835fd565c519c31eb4bdd92fb859fbebc77c7aa), [named phase-collision torus proof](https://github.com/eliottcassidy2000/each-problem/commit/a04df77fe2692a55db10c1c582c38698a59ca754), and [joint torus mass](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf). The residue-span tariff gives a finite certificate for any further rational center once its literal occupied residue classes are known. A uniform all-spread joint floor would need a different argument, and at the strong threshold is false.
