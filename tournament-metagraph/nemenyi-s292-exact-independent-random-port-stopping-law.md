# Exact independent stopping law for random boundary ports

Pass 310, Session292 (2026-11-13). Source [coloured modular fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/triples/COLORED_FIBERS.md). Its exact fibre formula and engineered one-port solution are inherited. We replace the random-port union bound by the exact all-order probability and an independent waiting-time representation.

Let T have its canonical strong modular tree, with prime quotient nodes and linear quotient nodes. We use the source's established relative boundary equality theorem: after assigning each vertex its port-incidence color, the fibre is 2^(#monochromatic prime nodes) times the factorials of the maximal consecutive monochromatic pure-child runs at linear nodes. Color each labelled leaf independently uniformly in q colors; physical k independent random ports gives q=2^k.

Call a prime node terminal when all its children are singletons. Let d_1,...,d_s be their degrees (numbers of leaves). Let A be the number of adjacent singleton-child pairs at all linear nodes, counting every adjacent pair in every maximal consecutive run of singleton children. Then the exact probability of a singleton relative fibre is
             (1−1/q)^A product_{j=1}^s (1−q^(1−d_j)).
This works for q≥2, also q=1 under the natural empty-product convention.

## Why no nonterminal event is needed

Every nontrivial monochromatic subtree already carries at least one allowed operation: its own prime reversal or a linear permutation. Consequently in a singleton-fibre coloring every nontrivial subtree is mixed. Conversely, demand only that every terminal prime node be mixed, and that the leaf colors at every adjacent singleton-child pair of a linear node differ. Induct up the tree. Every nontrivial child is mixed by induction; the only pure children are singletons, and any adjacent pure pair cannot share color. At a prime node with a nontrivial child the whole node is mixed automatically; at a terminal prime the condition was imposed. A linear node is mixed from a mixed child or an unequal adjacent singleton pair. All allowed operations are therefore killed globally.

The elementary supports now separate: terminal prime leaf sets are mutually disjoint and disjoint from singleton-child runs at linear nodes; the runs themselves are disjoint across nodes, because a leaf has a unique parent. On a run of L leaves the adjacent equality indicators for uniform independent colors are themselves independent Bernoulli(1/q): specify the equality/inequality pattern, count q choices initially and either 1 or q−1 choices at each next step. A terminal prime of degree d is monochromatic with probability q^(1−d). This proves the product, not merely a favorable dependence estimate.

## Exact prefix stopping time

Give each vertex an independent infinite sequence of fair binary bits, revealing one actual port per layer. Each adjacency constraint survives k layers with probability 2^(-k); each terminal prime degree d survives k with probability 2^(-(d−1)k). At each layer all the elementary tests are independent by the preceding count and disjointness, and layers are independent. Their first breakup times are independent geometric random variables on positive integers with parameters 1/2 for adjacent pairs and 1−2^(1−d) for terminal primes. The least k making the whole boundary fibre singleton is their maximum; if there are no constraints the stopping time is zero. In particular
Pr(K>k)=1−(1−2^(−k))^A product_j(1−2^(-(d_j−1)k)),
E K=sum_{k≥0}Pr(K>k).
No high-level marking event or mixed child adds a separate independent cost.

Since A+sum_j(d_j−1)≤n−1, the probability dominates (1−1/q)^(n−1): use 1−x^r≥(1−x)^r for 0≤x≤1. Equality for n≥2, q>1 requires the transitive tree (all leaves in one linear quotient); if any terminal prime exists its inequality is strict; if no prime exists, a nontrivial tree without prime nodes canonically collapses to one linear node. Thus the transitive family is exact worst case at every number of ports, not only at leading logarithmic scale. For all-singleton ternary towers with nonterminal prime parents, only the terminal C3s pay, giving q of order sqrt(n) (k≈(1/2)log2 n), rather than order n. In general counts of elementary support sizes yield the exact mixed-scale transition.

## Independent finite test

Enumerate all 1,099 labelled tournaments through five vertices. Compute modules by checking all subsets for uniform outside incidence, and strong modules by rejecting overlaps; children are inclusion-maximal proper strong submodules. Quotient degree multiset all distinct identifies ordered linear nodes. For each q=2,3 enumerate every q-coloring, test the original source's entire list of prime-node or adjacent-child-union monochromatic events, then compare exact product counts. 2,198 tournament/palette cases, 288,119 colorings; no failures. Proof is independent of finite range.

Connections: S284 random ternary rotation stabilizer (true fibre versus original group order); S286 Ferrers consecutive-gap ownership (mixed barriers); S274 named seam-sector reads (port bits must separate actual leaves); S291 fixed scalar read tariff (random relative reads differ sharply from designed rows). No claim of target selection, automatic Chan–Pak descent, or unmarked tournament primality.