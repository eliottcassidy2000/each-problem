# Invariant spanning-tree census for every permutation cycle type

Source: [S90 marked-tree trijection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/README.md), with the tree-edge tournament coordinate split. To price the tree mark itself, count the spanning trees fixed by a supplied permutation g of the n labels. Write m_l for its number of l-cycles and S_l=sum_{d|l,d<l} d m_d.

**Formula.** If m_1>=1, the exact number of g-invariant spanning trees is
```
m_1^(m_1-2) * product_{l>1,m_l>0} S_l (S_l+l m_l)^(m_l-1),
```
where the first factor is interpreted as one at m_1=1. If m_1=0, the count is zero unless all cycle lengths are even and m_2>=1. In that remaining case it is
```
2^(m_2-1) m_2^(m_2-1) *
product_{l>2,m_l>0} S_l (S_l+l m_l)^(m_l-1).
```
An absent length supplies no factor. These formulas include all cycle types, not just the odd types relevant to tournament Burnside.

## Proof
When g has a fixed vertex, root the tree at one specified such vertex. The parent map commutes with g. Thus each vertex orbit of length l chooses a parent orbit of length d|l, with exactly d possible parent phases for one chosen representative (all other parents are then forced). Any directed cycle of orbit-parent choices is forbidden: iterating the actual parent map would create an actual directed cycle among finitely many vertices, contradicting the rooted tree. Conversely if the orbit-parent digraph reaches the root then every literal vertex reaches it, and the parent edges define a tree.

The fixed vertices form an arbitrary labelled tree on m_1 vertices, with the specified root, counted by Cayley's formula. Other lengths can only point downward in divisibility or within the same length. For a block of m=m_l same-length orbits, lower orbit parent choices have total weight S=S_l at each orbit, and each different same-length orbit has l possible phases. These choices form directed forests terminating in lower levels. By the weighted rooted matrix-tree identity, their weighted number is det((S+lm)I_m-lJ_m)=S(S+lm)^(m-1); one may view all lower choices as one sink with edge weight S. This is independent across lengths. Multiplying proves the first formula.

If there is no fixed vertex, any invariant tree has a center edge, whose endpoints must be swapped. Hence g has a 2-cycle, and deleting that edge gives two components exchanged by g, forcing all vertex cycles even. The center edge is uniquely determined by its swapped endpoints: an automorphism that exchanges endpoints of an edge exchanges its two components, so no other edge is swapped. Conversely choose one of m_2 cycles as central edge. Every other label has a parent directed towards the nearest endpoint, yielding the same orbit-parent model with that 2-cycle as root. The remaining m_2-1 orbit nodes of length2 give a rooted labelled tree on m_2 orbit nodes, with 2 phase choices for every nonroot edge. Count m_2 choices for the root times m_2^(m_2-2) times 2^(m_2-1). This equals the first factor of the second formula, with value one at m_2=1. Other lengths contribute the same independent determinants. Every such construction gives a literal invariant tree with the marked central edge and consequently no duplicate counting.

## Burnside and the earlier trijection
For an odd cycle type, a fixed tournament forces odd-order g and there is an invariant tree only if it has a fixed vertex. If g has at least one fixed vertex, orient an invariant tree away from a specified fixed root. Its edge action is equivariantly identical to its nonroot vertex action. Thus the S90 tree-edge tournament bit trijection decomposes the fixed orientation exponent exactly into the number of edge orbits plus E(lambda with one 1 removed). This identity is direct from S89's gcd formula: removing a singleton cuts its contribution by k-1 where k is the number of vertex cycles, and the tree has exactly k-1 edge orbits. The tree mark itself is counted by the independent formula above. This gives a separate, explicit cycle-index input for counting tournament/tree pairs. It does not imply that every tournament admits an Aut-invariant spanning tree: vertex-transitive odd-order action without a fixed vertex is a direct obstruction.

Historical cross-index: S89 aligned odd self-converse vertex-pair lift, S88 root-switch block count, S81 Euler forest padding. The marked tree's actual symmetry requires the parent-orbit phases, not an unmarked graph shape. No ordinary graceful-tree conjecture or tournament reconstruction claim.

Independent finite check: for all 28 permutation cycle types on orders 2 through 6, construct a representative permutation, enumerate all Prüfer words of length n-2, reconstruct their undirected trees, and count edge-set invariance directly. Every type agrees with both branches of the formula. All-order proof above is independent of this check.
