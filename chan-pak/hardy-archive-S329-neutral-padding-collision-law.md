# S329: every collision and every first differing bit of a fixed-size neutral transfer

Archive index 5387. Source: [two-sided activation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/TWO_SIDED_ACTIVATION.md). The physical triangle quotient U→W→x→U with singleton x has count (q_U-h_U)(q_W-h_W)+2h_Uh_W. Both split visits are allowed, and all neutral pads below are literal ordinal singleton SCCs in the reservoirs.

Fix nonempty U and W. Put A=q_U h_W, B=q_W h_U, C=q_Uq_W, D=h_Uh_W. For exactly t neutral singletons, k in U and t-k in W,

N_k=C2^t+3D-A2^k-B2^(t-k), 0<=k<=t.

## All-order allocation theorem

The sequence is strictly concave; its adjacent increment is B2^(t-k-1)-A2^k. Thus the maximum is attained at the nearest integer to (t+log2(B/A))/2, clipped to [0,t], with both adjacent integers attaining it in the exact half-integer case. Its minimum is at an endpoint: N_t−N_0=(B-A)(2^t−1). It is not always the symmetric allocation that is best.

For k<l,
N_l−N_k=(2^(l-k)−1)(B2^(t-l)−A2^k).
Consequently two distinct allocations collide iff
B/A=2^(k+l-t).
If B/A is not an integral power of two, all t+1 output counts are distinct. If B/A=2^d, every collision is the single reflection k↔t+d−k restricted to the interval [0,t]. In particular there are no fibres of size more than two. Put s=t+d. The number of doubletons is exactly
max(0,floor((s−1)/2)−max(0,s−t)+1),
where the upper limit floor((s−1)/2) may equivalently be clipped to t (the formula is already zero when s>2t). The number of distinct target integers is t+1 minus that count. This includes A=B (usual reflection) and the case where one partner lies outside the allowed pad interval.

## Exact dyadic separation for every noncollision

Write A=2^a A0, B=2^b B0 with A0,B0 odd. Since 2^(l-k)−1 is odd,
v2(N_l−N_k) = min(a+k,b+t-l) if a+k != b+t-l;
otherwise it is a+k+v2(B0−A0), with infinity for exact equality.
Thus the same split diagonal that supports the reflection is the unique location of the extra carry. When odd parts are unequal it is a *finite* extra valuation, not a physical coincidence. This gives an exact first-differing-bit witness for every unordered pair of allocations. It is not a claim that a particular low-bit residue of a target always appears.

The formula also identifies the no-cost matching obstruction: a desired pair of equal allocations requires the ratio of the two normalized clocks q/h to be a power of two. For example the strong four-core (H,Q)=(5,32) opposite the five-core minimum (9,84) has B/A=420/288=35/24, not dyadic, so every allocation is a distinct output at every t. With identical cores the factor ratio is one and the collision reflection is exact, irrespective of the chosen physical orbit representatives.

## Finite replay

{
  "checks": 98560,
  "rows": [
    {
      "h": "3",
      "g": "3",
      "values": [
        "27639",
        "32211",
        "34443",
        "35451",
        "35739",
        "35451",
        "34443",
        "32211",
        "27639"
      ]
    },
    {
      "h": "5",
      "g": "5",
      "values": [
        "221099",
        "241419",
        "251339",
        "255819",
        "257099",
        "255819",
        "251339",
        "241419",
        "221099"
      ]
    },
    {
      "h": "5",
      "g": "9",
      "values": [
        "580455",
        "633927",
        "660231",
        "672519",
        "676935",
        "675687",
        "668151",
        "650559",
        "614115"
      ]
    }
  ]
}

98,560 comparisons: eight literal or source-certified reservoir profiles, all ordered pairs, t=0..20 and every pair of allocations. Checked strict discrete concavity and collision iff A2^(k+l)=B2^t. The two seven-core profiles from the source were independently evaluated by subset path DP and subset convolution. The algebra proves the general identities; the finite cases just check the actual formulas.

Three fresh archive lenses: [bounded grade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/BOUNDED_GRADE.md), [square reflection height](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_REFLECTION_HEIGHT.md), [coset holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md). The current [mixed-apex quadratic gap](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) similarly distinguishes reversing a gap from closing it; here the reflection equation exactly decides closure. The two-sided pad orbit is finite at fixed t and sparse in absolute size, not Chan–Pak.
