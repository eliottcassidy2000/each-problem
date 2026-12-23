# S249 continuation: closed algebraic tree-sector grammar of the signed three-replica kernel

**Status: proved, closes the explicitly named tree-sector grammar problem in S249.** The full connected kernel including non-tree union graphs, all-order higher moments, and Chan–Pak remain open. This is a signed formal series, not a positive probability of individual Hamilton counts.

Source [S249 heat replica compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/heat/README.md), section 3, defines C3 from three even-path linear forests on a common labelled vertex set. Every used union edge has one of the three colors 12,13,23 according to the two layers using it. Weight is product of 2 per nontrivial path component, an orientation sign, and t_i per edge in layer i. The note explicitly asks for a finite grammar for the TREE union sector. Here is that grammar, with only six planted states, and an explicit quartic specialization.

## 1. Planted tree states and signs

Root a colored union tree. An edge of color c={i,j} has weight w_c=t_i t_j. At each vertex any layer has degree at most two; because the union is a tree, that layer consists of paths. Every completed nontrivial path must have positive even length. The sign of the product over the three layer forests is independent of reference orientation (each union edge occurs in exactly two layers). Choose every reference edge oriented away from the root.

A completed even path whose highest vertex is an endpoint has sign+1. If its highest vertex joins two downward branches, their lengths must have the same parity p; traversing the path uses one branch upward and the other downward, so the sign is (−1)^p. Close that path exactly once, at its highest vertex, with factor 2(−1)^p (or +2 for a highest endpoint). Isolated vertices carry weight 1. This identifies the orientation sidecar explicitly; no absolute-value substitution is made.

For an incoming parent edge of color c, exactly its two layers have open path components below the planted root; record the parities of their lengths measured from the root down to their lower endpoints, excluding the parent edge. Zero is allowed (the planted root may itself be the endpoint). All other paths in the subtree have already closed evenly. The two residual parities must coincide: the sum of the total edge counts in the two active layers mod2 equals the inactive layer edge count mod2, because each colored edge uses two layers. The inactive layer is entirely closed and even, so the two residual parities agree. Thus instead of twelve unconstrained parity states there are exactly six potentially nonzero planted states: A_c even-even and B_c odd-odd, for c=12,13,23.

## 2. Closed polynomial system

Let A_c(u),B_c(u) be labelled EGFs of planted trees with incoming color c, excluding the parent edge from size/weight. Define X_c=w_c A_c and Y_c=w_c B_c so the edge weight to a child is included. For each of the three colors c, let d,e be the other two colors. Then
```
A_c = u [1 + Y_c + 2Y_d + 2Y_e + 2Y_d Y_e],
B_c = u [X_c − 2 X_d X_e].                         (T1)
```
Exhaustive local derivation:
- No child: both active paths end at the planted root, state A.
- One child of color c: both open parities flip through that edge, giving Y_c in A and X_c in B.
- One child of another color d: the inactive layer closes at the planted root; its branch must be even (child B_d), weight+2. The remaining active path is then even, so it gives 2Y_d in A.
- Two children: admissibility requires the two other colors d,e, distinct; a child color c would leave no room for the other child's active overlap. The inactive layer joins these two branches, requiring equal parity. Odd child residues give even branch lengths, factor+2 and open parity even; even child residues give odd branch lengths, factor−2 and open parity odd. This produces the products in T1. More children would violate a layer degree bound.

The rooted tree-sector EGF Z (no incoming edge, all paths closed) is
```
Z = u [1 + 4 sum_c Y_c
         + 2 sum_c (X_c²+Y_c²)
         + 8 sum_{c<d} Y_c Y_d
         + 8(prod_c Y_c − prod_c X_c)].               (T2)
```
At a root with one child both paths must end evenly, factor 4. For two children of the same color the two even paths close with product sign+, weight4, with unordered-child factor 1/2. For different colors the two singleton branches require even and their common layer closes, giving +8. For three children all colors occur; all branches have the same parity, so product sign+ for even branches and − for odd branches, exactly the final term. These are all possibilities. Labelled product and unordered-set factors are those of standard rooted tree enumeration; the same-color term's factor 2 already incorporates the only symmetry division. All variables have unique zero-constant-term series because every right side has an outer u.

The desired unrooted connected tree-sector contribution C3,tree satisfies
```
u d/du C3,tree = Z,  C3,tree(0)=0.
```
Rooting is a choice of one of v vertices. T1 is a proper finite algebraic system (Jacobian of left-minus-right at u=0 is the identity), so each planted series and Z is algebraic over Q(u,t1,t2,t3). It follows that the unrooted tree EGF is D-finite in u, as an integral of the algebraic series Z/u. This resolves the stated finite grammar target for arbitrary layer edge weights. The remaining union graphs with cycles require another decomposition; they are not counted by T1/T2.

## 3. Explicit quartic at t1=t2=t3=1

Color symmetry sets A_c=A, B_c=B. Then
```
A=u(1+5B+2B²), B=u(A−2A²),
Z=u[1+12B+6A²+30B²+8(B³−A³)].
```
Eliminating B gives the quartic
```
8u³ A^4−8u³ A³+(2u³−10u²) A²+(5u²−1)A+u=0,
A(0)=0.
```
Thus even the signed unweighted tree kernel is generated by one explicit algebraic coordinate, despite its alternating signs. Its first unrooted labelled weighted totals (n! times the tree EGF coefficients) at n=1,...,10 are
```
1,0,36,−192,3600,−86400,1401120,−50319360,
1439182080,−49583923200.
```
The source C3 triangle term is deliberately absent: a triangle union is not a tree. The n3 tree coefficient 36/3!=6 is the sum over the three double-replica terms each of coefficient2. The n4 tree coefficient −192/4!=−8 is exactly the cited signed three-star. Signs are therefore verified against both historical local terms.

## 4. Independent finite control

I evaluated the rooted-state recurrence to n=10 and then independently enumerated all labelled Prüfer trees through n=6, all three color choices per edge, explicitly tested layer maximum degrees and even path lengths, and multiplied the actual path orientation signs in numerical vertex order (not the outward-root sign rule). Counts agree at every n:
```json
[{"n":1,"tested":1,"valid":1,"total":1},{"n":2,"tested":3,"valid":0,"total":0},{"n":3,"tested":27,"valid":9,"total":36},{"n":4,"tested":432,"valid":24,"total":-192},{"n":5,"tested":10125,"valid":540,"total":3600},{"n":6,"tested":314928,"valid":6480,"total":-86400}]
```
This comprises 325,516 colored trees including the singleton; the finite controls substantiate the local construction, not an inference of algebraicity from coefficients. T1's proof establishes all n and formal weights.

## Structural dictionary

S248's birth oscillator supplies the support grading; S239's precision-first sequence engine shows why low connected graph sectors should be computed before guessing the full recurrence; S246's finite reset grammar retains the boundary state before quotienting. The recent peer's nested random H covariance (d6383e4cc2817e485174d1d0994fb83195f9df7c) and overlap-position pressure (cb5858e39456f5eead1c1d8427692428c04e575c) motivate retaining signs at shared vertices. Here the tree topology gives a real two-parity equality, reducing the 12 naive states to6. The signed cancellations are structural; a positive Burnside compiler cannot be imported unchanged. Extending this exact tree kernel to unicyclic or higher-excess connected unions is a new finite-state target, not a proof that the complete third moment has a rational/algebraic kernel.
