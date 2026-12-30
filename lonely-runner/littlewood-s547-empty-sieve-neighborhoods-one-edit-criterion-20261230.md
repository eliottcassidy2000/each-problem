# Transfer 1748 (S547): disjoint safe neighborhoods at empty sieve branches and exact one-edit AP criterion

Source [THM-390/S547](https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762) proves the denominator-sieve witness and unique AP maximal carrier cover. We give a quantitative additive length certificate for every missing denominator, with no overlap charge, and a complete one-edit replacement criterion.

Let n≥3 and V be n−1 distinct positive integer speeds, maximum v_max=M≥n−1. Put

`Q_empty={q:2≤q≤n−1, q divides no speed}.`

For any q in this set and gcd(u,q)=1, the exact witness t_0=u/q has min_v ||v t_0||≥1/q. The map ||v t|| is v-Lipschitz on the time circle, hence the open symmetric interval of radius

`ρ_q=(1/q−1/n)/M=(n−q)/(n q M)`

around t_0 consists of **strictly** safe times. Its endpoints are closed-safe. At q=n an empty branch gives a closed point but this general radius is zero.

## 1. All certified neighborhoods are disjoint, even across coprime denominators

For two different reduced fractions u/q,w/r (q,r possibly equal), their circle distance is at least 1/(qr), because either oriented difference has an integral nonzero numerator over qr. Their radii sum to

`ρ_q+ρ_r=(q+r−2qr/n)/(M q r).`

On 1≤q,r≤n−1 the bilinear expression q+r−2qr/n is maximized at a corner, and is ≤n−2+2/n (the corners (1,n−1) and reflected). This is strictly smaller than n−1≤M when n>2. Hence the radii sum is strictly smaller than the distance between any two distinct centers. There is no overlap, including across the clasp.

It follows that the total measure of genuinely lonely **open** times obeys the exact lower bound

`μ_lonely ≥ (2/(n M)) Σ_{q∈Q_empty} φ(q)(n−q)/q.`

This counts every named unit witness and its common safe radius; it is not a union bound that could double-count. It quantifies the missing-divisor branch pressure independently of how the non-sieve witnesses behave. One may identify additional margins for particular u, but enlarged intervals then require actual overlap tests. The [centered zero-branch Farey union theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6b2c47a0052eda148ea09d462986dbdff89dc8d) is the complementary *danger* statement; here the safe radii are smaller than the Farey gaps for all q<n and are entirely disjoint.

## 2. Exact one-edit AP classification

Start from the initial row A_n={1,…,n−1} and replace one speed u by b∉A_n, b positive. Write U={ceil(n/2),…,n−1}, the maximal open-denominator obligations from THM-390.

If u∉U, deleting it does not change any of the maximal obligations, so the new row has no open denominator-sieve witness. If u∈U, its own q=u obligation had exactly one carrier; all other maximal obligations retain their original carriers. Thus the new row survives the entire open sieve iff

`u∉U or u|b.`

This is an iff, not a sampled pattern. A compactified missing-denominator test adds q=n, which is covered iff n|b; thus survival of both tests means

`(u∉U or u|b) and n|b.`

If u∈U and u∤b, the open denominator u guaranteed to be missing gives φ(u) disjoint safe intervals with total length at least 2 φ(u)(n−u)/(n u max(n−1,b)). If there are further missing nonmaximal nodes, each supplies more safe measure additively by §1.

For example n=14, replacing 7 by14 preserves both sieve covers, whereas replacing8 by14 leaves denominator8 uncovered, giving four certified neighborhoods and total length at least 2·4·6/(14·8·14)=3/98. This is an explicit lower-bound certificate, not a statement about the full set's exact gap width.

The multiple-edit version is still an exact hypergraph problem on removed maximal carriers: every q∈U that was deleted must be hit by an inserted speed from its multiples. The [first shared-owner seam](https://github.com/eliottcassidy2000/each-problem/commit/c23f09197e5767a3570e5975a2d83ab0a71bfd78) prices the first bound where these obligations can couple. Nothing here rules out the existence of a fully covered bad clock.

Connections: [THM-390 AP singleton cover](https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The local zero branch now has a literal additive safe-mass budget rather than solely its occupied/unoccupied bit. This is paper mathematics extending the machine-checked denominator witness; no new Lean verification or full LRC proof is asserted.
