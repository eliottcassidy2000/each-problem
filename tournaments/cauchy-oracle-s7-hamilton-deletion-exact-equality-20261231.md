# Constructive Hamilton-path monotonicity and exact named deletion equality

Source [oracle S7 IsoCharacterizations](https://github.com/eliottcassidy2000/math/commit/02ca1849abf00813db1319e132a54c83a6ee09a6) derives H=1 iff transitive from three imported axioms (including OCF). Here is a direct ordinary-tournament proof requiring none of those three assumptions as black boxes, together with a sharper equality theorem.

## Exact insertion increment
Let P=(p1,...,pm) be a directed Hamilton path of T-v, and set b_i=1 if v->p_i, zero otherwise. Valid insertion positions are before p1 if b1=1, after pm if b_m=0, and between consecutive p_i,p_(i+1) if the bit pair is 01. Their number is
```
b1 + (1-b_m) + #01 = 1 + #10.
```
Every resulting path is distinct and deleting v recovers its underlying P. These are precisely the Hamilton paths for which deleting v leaves a Hamilton path. There are also paths whose shortcut over an internal v is forbidden. Let B_v count the latter (a->v->b appears consecutively but b->a). Then exactly
```
H(T)-H(T-v) =
 sum_{P Hamilton path of T-v} # adjacent directed triangles v->p_i->p_(i+1)->v + B_v.
```
The omitted-shortcut term is nonnegative and vanishes when v is on no directed triangle. It can be nonzero: in C3 all three paths are Hamilton, two are insertions into the remaining directed edge, and one has a forbidden shortcut. In particular every path has at least one extension, and H is monotone under induced-subtournament inclusion (the empty path has one extension).

## Equality holds exactly at singleton SCCs
If v lies in no directed triangle both terms are zero. Conversely if v->a->b->v is a directed triangle, extend the directed path (a,b) to a Hamilton path in T-v by repeated insertion of all other vertices, always retaining the relative order of existing vertices. The sign at a is 1 and the sign at b is 0, so along the intervening path at least one adjacent 10 occurs; the exact increment is positive.

Every vertex of a nontrivial strong component lies in a directed triangle: otherwise its in-shore dominates its out-shore and no path can get from it to its in-shore. Thus
```
H(T)=H(T-v) iff v is a singleton SCC.
```
More generally H(T[S])=H(T) iff S contains the union C(T) of all nontrivial SCCs. For necessity, if v in C(T) is omitted, remove it first; strict loss followed by monotonicity proves strict final loss. For sufficiency, singleton SCCs have uniform arcs to all other SCCs and no Hamilton paths can visit SCCs out of their linear order. Removing any singleton leaves the remaining SCCs unchanged and the Hamilton count unchanged.

Hence C(T) is the UNIQUE smallest induced vertex support on which full H is retained. In particular the cardinalities of all equality deletion sets are encoded by (1+z)^(n-|C(T)|); the support itself is the set of marks with positive one-deletion deficit.

## The source's two classical structural facts, constructively
A tournament with no triangle is transitive: for every pair of arcs x->y->z, the third must point x->z. A transitive tournament has exactly one Hamilton path (its unique total order). If a directed triangle exists, its three paths extend injectively by successive vertex insertion preserving all existing relative orders, so H>=3. Therefore H=1 iff transitive, independently of OCF.

Also H=3 iff the only nontrivial SCC is a directed triangle. A triangle supplies H>=3; equality on that induced three-vertex subset forces all other vertices to be singleton SCCs by the general equality theorem. Conversely such a component plus singleton padding has three paths. In particular the full all-order H=3 count of isomorphism classes is n-2, from the possible number of singleton SCCs before the triangle.

An additional product inequality: partition the vertex set into disjoint named subsets S_i. Any two directed paths can be merged preserving both internal orders: choose the head which beats the other current head; both possible next heads are then beaten by the chosen head. Repeatedly merge pairs of paths. Restriction recovers all inputs, so H(T)>=product H(T[S_i]) even without a uniform join. The corresponding SCC product is equality because of the fixed linear component order.

## Replay
For all labeled tournaments of order 2..6, compute Hamilton path counts for every subset by terminal-vertex DP. For each vertex compare the full count to its deletion and independently check whether any directed triangle contains it. All 202,012 named deletion checks agree, with 19,262 equalities. This checks the deletion equality criterion in a finite bank; the proof is all-order.

## Crosswalk
- [Previous S1 physical overlap SCC theorem](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711) reconstructs cyclic SCCs from actual odd-cycle overlap components; here the marked H-drop recovers their vertex union directly.
- [Archive first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) distinguish a named first event from its aggregate. The insertion increment sums literal adjacent directed-triangle events.
- [Named path contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) retains an integral H3 class under fiber contraction; preserving Hamilton count instead has the exact singleton-support condition above.
- [Weil's deletion-run polynomial](https://github.com/eliottcassidy2000/each-problem/commit/d65efe2f1336c619ef8a20ebfab0a04a1ed3f8cb) reconstructs a run multiset in its family. [Erdos's H25 full-polynomial collision](https://github.com/eliottcassidy2000/each-problem/commit/9810030f89575d3b3df420bb3ff7e03aac08aae9) cautions that the unmarked count alone does not reconstruct the nontrivial cores.

Status: elementary actual Hamilton path theorem, no claim to have replaced the old Lean axioms in their module; no Chan-Pak result.
