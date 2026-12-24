# Excess over the 3^t floor constrains both depth and named overlap

Source: [S116h](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a). Fix a packing of t odd cycles. Let E be the remaining cycles, and for C in E let B_C⊆[t] be the named packed cycles intersecting C. There is an exact regrouping
`H = Σ_(F disjoint subset of E) 2^|F| · 3^(t−|⋃_(C∈F) B_C|).`
Each external subpacking F excludes the union of those packed cycles, and all remaining packed cycles may be taken or omitted independently. This preserves overlap between external cycles rather than treating their separate width coefficients as independent digits.

For excess D=H−3^t every external cycle contributes at least 2·3^(t−|B_C|). Hence if D>0, |E|≤floor(D/2) and each C meets at least t−floor(log_3(D/2)) named cycles. In particular its length is at least that much; if any external cycle exists with length l, the excess is at least 2·3^(max(0,t−l)). For bounded D very wide near-minimum packings require long external cycles if they exist at all. Thus if the tournament has no odd cycle longer than a fixed L, every nonzero excess is exponential in t with the explicit floor 2·3^(t−L) for t≥L. This conclusion uses named intersections, not binary expansion alone.

The formula counts simple directed cycles with rotation identified, not cycle supports. It does not say every permitted D is realizable or exclude 21 by the visual pattern of its binary digits.
