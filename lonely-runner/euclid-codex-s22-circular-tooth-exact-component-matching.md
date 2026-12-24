# Codex July16 S22 backfill: exact circular component atlas and matched two-owner credit

Archive pass 140, final-index3849. Source [S22 concrete tooth topology closure](https://github.com/eliottcassidy2000/math/commit/3b984b288f1f6e211a357ae3f659cb58673e5f8d) and [THM-932 recurrence integration](https://github.com/eliottcassidy2000/math/commit/026555ca6427fbea4a3b7f8fb45b0d5440078bb7). S22 leaves a normalized rotation atlas preserving actual circular component count, beyond the Lean anchored rational deletion rung. We prove the mathematical atlas and exact component-change law, and sharpen the BG-K component debt by an explicit maximum matching of speed pairs. This is a paper proof, not a new Lean compilation or LRC proof.

## 1. One permanent cut and the exact change law

On the circle delete open danger teeth (proper open arcs) one by one. Once the first nonempty tooth is deleted, choose a point strictly inside it as origin; rational endpoint data permit a rational interior choice. The same origin remains deleted at every later stage. The surviving closed set U is thus carried by the interval chart (0,1), compact away from the cut. Its unique decomposition is into disjoint closed intervals, allowing degenerate one-point intervals. This is a rotation atlas preserving the *actual* number of connected components, with no need to rotate at each later step. The empty survivor has zero components; the pre-deletion circle has one. This handles closed-safe contacts separately from half-open measure models.

For a nonwrapping new open tooth T=(l,r), l<r, the exact count change is
```
K(U\T)-K(U) = 1[there exists a component C containing [l,r]]
                         - #{components C entirely contained in T}.
```
Proof: a component wholly in T is killed; it splits into two iff both tooth endpoints belong to it (the resulting endpoints may be isolated points); otherwise it contributes precisely one surviving interval. At most one component contains [l,r]. For a tooth wrapping through the fixed cut, its chart is the two outward tails, so no component can split: the exact change is minus the number of entirely killed components. A tooth with a cut endpoint likewise deletes only a one-sided tail of the compact-away-from-cut set. Thus each deletion raises K by at most one, including all contacts. This supplies the mathematical atlas and explicit point convention, leaving the archive's formalization work distinct.

## 2. Component count is graphic rank, unless fully covered

Let D be the union of N nonempty proper open teeth, U its complement, and G the intersection graph of the N teeth (edge iff their open sets overlap, not merely touch). If U is nonempty, use any cut in U. Then every tooth is an open interval in the cut-open circle (endpoints at the cut allowed), and connected components of D correspond exactly to graph components. A finite nonempty proper open subset of the circle and its closed complement have the same number of components, even if complement components are isolated endpoints. Consequently
```
K(U)=N-rank_graphic(G)  (U nonempty);
K(U)=0                  (U empty).
```
It is not enough to check that the measure of D equals one: isolated contacts can remain. The empty test must retain endpoints. This is a natural exact component-count ledger for BG-K / THM-933. It costs less than a full overlap histogram if a spanning forest certificate is already available.

## 3. Explicit pair credit all heights

Let radius 0<rho<=1/3, two distinct positive speeds x,y, g=gcd(x,y), A=x/g,B=y/g. There is always a nonempty common closed safe set: choose the phase u/(A+B) with A u congruent to floor((A+B)/2) modulo A+B (coprime), and the two distances equal floor((A+B)/2)/(A+B)>=1/3. Lift by g. Their danger graph is an interval graph, bipartite (same-owner teeth are disjoint), hence a forest. For completeness: any interval graph with a cycle has a triangle by choosing the interval with minimal right endpoint along a shortest cycle; its two neighboring intervals overlap, giving a chord or triangle. Thus a triangle-free interval graph has no cycles.

A tooth centered at j/x intersects one centered at k/y iff their center distance is strictly less than rho(1/x+1/y). The map (j,k) -> (jy-kx) mod xy has image multiples of g and each image has g preimages. Its normalized modular distance condition is dist_int(d,0)<rho(A+B), on the group of order xy/g=gAB. In the specified radius range rho(A+B)<=gAB/2 (since A,B distinct, positive, A+B<=3AB/2 for the smallest pair 1,2, and no worse later). The number of permitted residues is 2 ceil(rho(A+B))-1, even at equality with half the period because the endpoint is excluded. Therefore
```
E(x,y)=g[2 ceil(rho(A+B))-1]  exact overlapping pairs,
K({x,y})=x+y-E(x,y).
```
Here K({x,y}) counts actual components of the common safe set, not the number of nondegenerate intervals. Example x=1,y=2,rho=1/3: E=1, K=2, both isolated contacts. Formula also shows K=(1-2rho)(x+y)+g[1-2 frac(rho(A+B))] at noninteger rho(A+B), whereas at integer it is (1-2rho)(x+y)+g. (The noninteger correction uses ceil L-L=1-frac L.) Thus O(g) deviation is exact, with correct endpoint jump.

## 4. Improved multi-speed gluing cap by a matching

For any finite speed set V and 0<rho<=1/3, let M be a matching on the speed labels; each matched pair costs x+y−E(x,y) circular danger components by the pair theorem, unmatched speed v costs v. Taking a union of those open danger sets never increases the sum of their component counts. If the final safe set is proper nonempty, its component count equals that union's count; otherwise it is zero. Hence
```
K(V) <= sum_{v in V} v - max_{matchings M} sum_{xy in M} E(x,y).
```
This is a polynomially computable positive overlap credit with no common owner charged twice; it strengthens the old universal tooth sum and subsumes the best single-pair credit. In general one must NOT sum all pair credits because cycles and shared teeth can duplicate rank. Direct graph-forest credit remains stronger and exact when the full graph is available. For a block-gluing order, replace the prefix speed sum cap in the S21 subset DP by this matching cap (depends only on prefix set); each step remains a rigorous lower bound. This composes the new topology with the existing suffix-debt recurrence rather than assuming any order independence.

Exact controls: all 4,900 distinct pairs 1<=x<y<=50 at rho=1/n, n=3,4,5,14, checked by literal rational endpoint-and-open-cell circle decomposition, counting isolated points. 737 six-speed matching-bound controls (same four radii). No discrepancy. The pair proof and matching bound are all-height; controls are regressions.

## 5. Cross-thread dictionary

S22 anchored deletion makes the rotation coordinate explicit; S17 missing-one Farey contacts explain why zero-length components must survive; S21 order-sensitive debt admits the new prefix matching tariff. Peer S235 reciprocal clique matching loss and S176 exterior-hole factorial tariff likewise require a named disjoint resource bank rather than adding overlapping pair gains, while S191 twelve-defect result uses literal gap phases. Our graph vertices are individual open teeth (not runners); switching to owner-pair matching deliberately relaxes the exact graphic rank. No implication for unrestricted LRC or Chan–Pak.
