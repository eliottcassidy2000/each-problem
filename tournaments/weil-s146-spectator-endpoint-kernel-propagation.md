# S146: disjoint-endpoint propagation of the order-ten attachment kernel

Chronological index 5163. Source [order-ten upper certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier10_upper/PROOF.md) and [pooled parity carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md). The source certifies an exact 56-dimensional invisible subspace on a block of 8 named endpoints and 2 named interiors (735 columns), and embeds this into arbitrary n on ten-element non-isolated supports. It obtains loss at least 2520 binom(n,10). This note proves a stronger all-n propagation using spectator paths, not just isolates.

## Definitions
A pooled signature has sets S of isolated vertices, E of 2r endpoints paired by a matching, and U of t interiors, plus the parity of each paired path's interior count. Thus s+2r+t=n. For r>=1 let
```
b(r,t)=sum_{0<=j<=min(r,t), j=t mod 2} binom(r,j)
M(r,t)=(2r-1)!! b(r,t).
```
Use M(0,0)=1 and M(0,t)=0 for t>0. These are exact signature counts at fixed named degree sets. Write c(n) for full carrier count and d(n) for the full fixed-attachment mean response rank.

**Theorem.** For n>=10,
```
d(n) <= c(n) - L(n),
L(n) = 56 sum_{r>=4, t>=2, 2r+t<=n}
       binom(n,2r) binom(n-2r,t) (2r-7) B(r,t),
B(r,t) = M(r-4,t-2)                 if r>=5,
         [t even]                   if r=4.
```
In particular L(10)=2520, L(11)=27720, L(12)=205128 and L(13)=1273272. The order-twelve rank upper bound improves from 10611580 to 10572772. All normalized mean-law bounds subtract one from the corresponding d(n). No claim of exact rank at n>=11 is made.

## Proof: extension by a fixed spectator signature
Fix a degree pattern E,U,S with r>=5,t>=2. Select E0 subset E of size 8 and two fixed named labels U0 subset U. The source's kernel has dimension 56 for these ten labels, with support only on the signatures having all eight endpoints and the two interiors.

Fix any pooled signature on the complement of E0 and U0, with endpoints E\E0, interior set U\U0 and isolated set S. Choose one forest representative F_B of it. For each kernel column F_A representative on E0 union U0, form the union disjoint forest F_A union F_B. The resulting pooled signature is independent of the representative choices; it is injective on the 735 A-signatures, since one recovers their matching and parities by restricting paired endpoints to E0. Let the kernel vector have unchanged coordinates on these embedded signatures.

For every full exterior coefficient context G, the normalized coefficient of F_A union F_B is the normalized coefficient of F_A in the A-only language with exterior edge set G union F_B, divided by the fixed canonical sign s(F_B). This uses exactly the source coefficient formula and s(F_A union F_B)=s(F_A)s(F_B). All edges of G union F_B are allowed relative to A (no selected edge has both ends in A). All other old labels are simply regarded as exterior vertices. The source kernel therefore annihilates this full row, including contexts that meet old internal vertices. Signed relabeling only applies fixed diagonal gauges, as in the original certificate. Consequently every such spectator signature supplies a 56-dimensional subspace. Distinct spectator signatures have disjoint column supports, determined by the complement matching and parities. This gives 56 M(r-4,t-2) independent vectors for each chosen E0 and degree pattern.

## Disjoint-support endpoint banking
Choose a common seven-element subset of E and augment it by one of the other 2r-7 endpoints. These 2r-7 choices of E0 pairwise intersect in exactly seven labels. No perfect matching on E can have both of two such E0's as unions of whole pairs, because then their intersection would also be a union of whole pairs and thus even. Therefore the entire support of the 56-dimensional extension (including ALL complement signatures) is disjoint between choices. Different degree patterns likewise have disjoint support. Summing this explicit disjoint bank gives the r>=5 part of the formula.

## The t-even r=4 extension
If r=4 and t>=2 is even, there is no nontrivial spectator path. Instead keep all eight endpoints, choose two interiors U0, and insert the remaining t-2 labels by subdividing an edge of one path of each old forest representative. Choose the path by a fixed marked endpoint; the number of inserted vertices is even, so its parity and the matching are unchanged. All images are distinct signatures. Exterior contexts meeting any of those extra internal labels give zero for all columns. Otherwise remove those labels and shorten the subdivided path in the coefficient test. The contracted incidence structure, path parities, component and nontrivial-component counts remain unchanged; the extra internal traversal signs cancel in the normalized coefficient s(F_A)^(-1) exactly as in the source pooling proof. The restricted normalized row is thus an A-only allowed row with the extra labels omitted, and the kernel persists. This yields 56 independent vectors for each such even t degree pattern. No r=4 odd-t propagation is asserted.

Summing both cases gives the stated loss. The formula contains the source's isolated-only lower bound as its r=4,t=2 contribution, and strictly strengthens it for all n>=12.

## Exact counting controls
The following values use only binomial arithmetic and the proved bound; no numerical rank extrapolation.
```
n     c(n)         L(n)       new upper
10    347626       2520       345106
11    1902231      27720      1874511
12    10777900     205128     10572772
13    63113350     1273272    61840078
14    380843828    7139496    373704332
15    2364668881   37730784   2326938097
16    15076718956  193382448  14883336508
17    98563236804  981521520  97581715284
18    659770311934 5015681496 654754630438
```
This proof transfers *linear invisibility* through a named spectator allocation. It is distinct from a proof based on the count of algebraic equalities or disjoint ten-vertex supports alone. The odd-intersection bank is the actual physical support separation; the matching-condition dependence distinguishes it from a naive binomial multiple of all overlapping kernels. Finding the full relation rank on every parity-decorated matching block, or a larger bank with controlled overlapping supports, remains open. No conclusion about conditioning, nonlinear shared-source products or exact Hamilton-height coverage follows.
