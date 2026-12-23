# S437 — exactly two replacement speeds on the 13-runner leaf-inflation core

Source [opus S437](https://github.com/eliottcassidy2000/math/commit/71e813ebe1bc72b478663ad53ee2819dbe48516d). Archive claimed 24 and 36 were both extremal replacements for speed 12. The second is false. This is an exact all-integer replacement classification, not a finite-height search conjecture.

Let B={1,...,11,13}, δ=1/14 and M(S)=max_t min_{v∈S}||vt||. The times strictly safe for B are exactly four open intervals, two and their reflections:
(15/182,13/154), (29/70,41/98).
Certificate: form the sorted distinct rationals 0,1 and (14j+1)/(14v),(14j+13)/(14v) for v∈B,0≤j<v; test each midpoint by 14min(vn mod d,d−vn mod d)>d for t=n/d. This gives the displayed cells; boundary points cannot be strictly safe because at least one equality holds. The width of the second is 1/245.

An integer m not already in B can block all strict safe times iff for each of the two intervals (l,r) an integer k satisfies k−δ≤ml and mr≤k+δ. Indeed a connected open interval inside the union of disjoint closed bad bands lies in one band. Width alone forces m≤35 (m/245≤1/7). For each m=1..35 choose k=floor(ml+δ), check both endpoint inequalities by integer cross multiplication; simultaneously surviving m are exactly 12,24. Both have M=δ: t=1/14 for 12,24 individually, each runner nonzero mod14. All other possible m admit strictly safe times. Reflection supplies the remaining half. Thus the result is a complete classification for this fixed core, not a search bound on arbitrary 13-speed vectors.

For the archive's m=36, exact maximum is 3/41, attained at 17/41 and 24/41. To check max, evaluate all t=a/(u+v), u,v in B∪{36}, 0≤a<u+v; every positive maximum of the piecewise linear lower envelope is intersection of a rising and falling active linear segment (u=v covers individual peaks). Integer ratio comparisons give 3/41. In fact just t=17/41 already disproves 1/14 extremality.

S435's localized boundary receiver gives the appropriate continuous-to-finite proof direction; S402 two-sheet conflict and S399 finite-group fixed locus supply the two obstructions: a scalar mark may survive but the open chamber must be covered. Compare the current Folkman discussion: fixed local successes cannot by themselves certify a global receiver. This exact core does not prove LRC(14) for other speeds. See [Tao's original reformulation](https://arxiv.org/abs/1701.02048) for general context.
