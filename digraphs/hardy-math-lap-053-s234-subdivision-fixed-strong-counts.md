# S234 continuation: 7 and 21 have unbounded STRONG cores once missing pairs are allowed

Source [S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/README.md) proves a finite strong-core grammar for every fixed positive Hamilton count in semicomplete digraphs. It explicitly leaves the unrestricted missing-pair sector outside that grammar. Here is a direct all-order negative result for extending the finite-core conclusion to arbitrary loopless digraphs.

## Exact subdivision count
Let D be any loopless simple directed graph with arc e=u→v. Replace that arc (and only that arc) by the path u→w1→...→wk→v through k≥1 new vertices, with no other arcs incident to the new vertices. Denote:
- H_e: number of original spanning Hamilton paths using e;
- S_v: number starting at v;
- E_u: number ending at u;
- P_vu: number starting at v AND ending at u.

Then the new Hamilton count is exactly H_e+S_v+E_u+(k-1)P_vu.

Proof. Apart from the start and end of a spanning path, every new vertex has its predecessor and successor forced. The new chain is either one contiguous segment, internal (corresponding to an old path through e), at the beginning (old path starting v), or at the end (old path ending u); or split between the beginning and end at one of the k-1 internal links, with the old vertices forming a path from v to u in between. These four disjoint path types are exhaustive; the specified old paths in the latter three cases cannot use e, since a path starting v or ending u would repeat a vertex. The constructions are unique and reversible, establishing the formula. In particular if e belongs to no directed spanning Hamilton cycle, P_vu=0 and the count is independent of subdivision length. Subdivision preserves strong connectivity whenever D is strong, because each old arc traversal can be replaced by the corresponding directed chain.

## Literal witnesses
Outgoing-neighbour bitmask convention, bit j denotes arc i→j.

- D7 on four vertices with rows [14,12,9,3], marked arc 0→2. It is strong, H=11, with (H_e,S_2,E_0,P_20)=(2,3,2,0). Thus after any k≥1 subdivision vertices the strong digraph has H=7; every order n≥5 is covered by this construction.
- D21 on six vertices with rows [60,53,51,16,45,3], marked arc 0→2. It is strong, H=44, with (8,10,3,0). Every subdivision, on n≥7 vertices, has H=21.

Both originals can be checked by literal permutation enumeration and reachability. The strong examples are pairwise nonisomorphic as the order increases. They acquire absent pairs, so do not contradict the semicomplete classification or the tournament omissions.

## Exact finite controls
For construction of D7, enumerated every loopless labelled digraph of orders 3..5, tested strongness and literal path lists and marked arc condition. First hit is above order4 witness; no 21-subdivision witness appears through order5 in this search (not claimed minimal over other constructions). A deterministic exploratory sample of six-vertex digraphs (LCG seed 23429, independent directed arcs with probabilities drawn uniformly from .35..65) found D21 on the third trial. Independently expanded both named witnesses by k=1,..,12 and used literal Hamilton subset DP on each of 24 graphs through order18: counts remain exactly 7 and 21. The proof of unbounded strongness and fixed counts is analytic.

## Dictionary
S232 endpoint counts reintroduce the forbidden numbers in a different quotient; S234 semicomplete finite core grammar now has a sharp qualitative contrast with missing-pair strong cores. S221 forced one-apex trajectories and S216 marked path-cover coefficients supply a clear path-concatenation analogy: a chain length is a neutral resource precisely when the cross-end bridge is absent. Peer Gauss S124's one-crossing receipt and Heraclitus's guard-token tour theorem motivate distinguishing a spanning-path projection from existence of a closed spanning cycle. A simple next question: for which h can a marked arc with no closing Hamilton cycle supply such an infinite strong family? No tournament Chan–Pak claim.

## S235 historical priority addendum
The immediately following archived [S235 PB6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md) already proves unbounded strong oriented graphs for every fixed h>=2, with a cycle-and-hub cut-vertex construction. Hence the qualitative failure of the finite strong-core grammar is historical and not new. The independent contribution here is the exact general marked-arc subdivision formula, including the endpoint slope and explicit smaller seeds for h=7,21.
