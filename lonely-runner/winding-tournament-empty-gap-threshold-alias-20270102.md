# Winding-tournament alias across the empty-arc threshold

Transfer 2492. [KPS S31i](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1293-from-kind-pasteur-2026-06-22-kps-s31i-lrc14-is-the-parit.md) and actual [winding script](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc_winding_cyclic_scar_kps.py) read in full. The script computes average number of directed triangles conditional on the physical maximum cyclic gap being above or below 1/7. That is a correlation of a gap surrogate, not equivalence to the ordinary unweighted tournament, a specific observer's LRC event, or the forbidden H=7 value. The following is an exact hostile alias.

## Seven-sector pair, same entire named orientation

Use speeds E={0,1,...,8} and t_-=21/200, t_+=11/100. No phase coincides and no two phases are antipodal at either time. All nine phases are in order 0,t,...,8t because 8t<1. For each positive difference d=1,...,8, d t<1; for both times it lies below 1/2 iff d<=4 (since 4*11/100<1/2 and 5*21/200>1/2). Thus the complete NAMED winding tournament is identical in both configurations under the source's rule i->j iff frac((e_i-e_j)t) in (0,1/2). Every tournament invariant, including scores, number of directed triangles, all oriented subgraph decks, Hamilton counts and spectrum, must coincide.

But

    maxgap(t_-) = max(21/200, 1-8*21/200) = 4/25 > 1/7,
    maxgap(t_+) = max(11/100, 1-8*11/100) = 3/25 < 1/7.

So the physical gap witness changes truth value without any arc flip. The exact common directed triangle count is 30 (direct triple count below). There can be no exact classifier of this gap event using the unweighted named winding tournament, even before reducing it to a scalar cycle count.

## All odd prime sector counts p>=5

Take r=p+1 and E={0,...,r}. At t0=(p-1)/(p r), the wrapping gap is 1/p, all others t0<1/p, and no collision/antipodal wall occurs: 2d t0 integer for 1<=d<=r would require p*r/gcd(2(p-1),p*r)<=r, or gcd(2(p-1),r)>=p. But gcd(2(p-1),p+1)=gcd(4,p+1)<=4<p. Hence a small open interval of t around t0 has exactly one fixed named winding orientation. Since the largest gap near t0 is 1-r t, it crosses 1/p strictly across t0. For explicit rational perturbation take epsilon=1/(4 p r^2), t=t0±epsilon. The minimum nonzero distance of 2d t0 from an integer is at least 1/(p r); its change is <=2r epsilon=1/(2 p r), so all orientations remain fixed. Also t>0, r t<1, the wrapping gap remains largest because 1-(r+1)t0=(r-p+1)/(p r)=2/(p r)>(r+1)epsilon. Thus the same alias holds for every prime p>=5, independently of any prime Hamilton spectrum.

More generally for any r>p-1 the sufficient condition is gcd(2(p-1),r)<p when p is prime, with a sufficiently small perturbation. This phenomenon is a genuine geometric chamber distinction, not a coincidence at the number seven.

## Exact graph meaning of an ordinary sink

Away from coincidences and antipodal pairs, an ordinary sink in the winding tournament exists iff the phases are contained in some open semicircle, equivalently maxgap>1/2. Indeed a sink has all other vertices oriented toward it, meaning their phases lie in the same forward open semicircle from its phase under the stated orientation; conversely after any gap >1/2 the first vertex of the remaining short arc is a sink. The 1/p gap is a different, metric-scale local condition, and cannot be read as a graph sink when p>2. At a fixed time the unweighted tournament compares only via the half-turn wall. Weighted distances or a marked sector chart are necessary to distinguish narrower empty arcs.

## General finite chamber rule

For fixed distinct integer speeds, orientation changes only at t=j/(2|e_i-e_j|). On each open component of the complement of these walls the winding tournament is fixed. Each circular gap between consecutive points in their fixed cyclic order is affine in t on the component (the origin can be chosen at a marked point). Hence maxgap is a convex piecewise affine function on the component and its maximum is at an endpoint, while its minimum occurs at an endpoint or an intersection of two active gap lines. Exact rational evaluation yields the metric range represented by that one orientation chamber. A threshold is decidable from the chamber alone only if the range stays on one side. Distinct chambers may also alias to the same tournament.

## Replay

Use exact rational residues to compare every directed arc and every triple for the p=7 pair. For all primes 5<=p<=101 at the explicit perturbed times above compare the entire named orientation and exact max gaps. There were 1180 positive-difference orientation comparisons in the prime bank. These checks are incidental to the all-order proof. No full LRC(14), Chan-Pak, or graph/geometry identification claimed.
