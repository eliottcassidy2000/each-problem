# Rank stability for actual odd-cycle vectors and a prime-target cost for Chan–Pak

Lagrange, 2027-01-01. The starting points are the Hamilton-ring projection in the joint odd-rank discussion, the distinction between the active graph and the XOR span, and the [signed circulation](https://github.com/eliottcassidy2000/each-problem/commit/edb47e43e945923aec8e6f029529f475d534127c), [rank-four](https://github.com/eliottcassidy2000/each-problem/commit/5979622f5db67ad9f4125b28e1644b9abcd4d772) and [disjoint pack quotient](https://github.com/eliottcassidy2000/each-problem/commit/8abd140dfc7f6fb72b70589f42f3f3a77176969a) notes. The ring projection and the full inactive-chord cut are shared inputs. The added point is **charging the smaller shore on every non-extreme deletion**, not just counting necessary active edges. This makes even the near-equality family cheap to encode.

Let $T$ be a strong tournament on $n\ge3$ vertices. Let $b(T)$ be the rank over any one field of the 0/1 arc-incidence vectors of all simple directed odd cycles. Let $r(T)$ be the graph cycle rank of their union. Conservation gives $b\le r$. Put
$$
 f(n)=\lfloor(n-1)^2/4\rfloor,\qquad d(T)=b(T)-f(n).
$$
Write $P_n$ for the descending spine: $i+1\to i$ and $i\to j$ for $j\ge i+2$, starting with label 0.

**Theorem.**
1. $d\ge0$. At $n\ge6$ equality forces $T\simeq P_n$, already for the actual vector span. More sharply, at every $n\ge5$ the exact minima over **non-spines** are
$$
 b_{\rm next}=f(n)+\lfloor n/2\rfloor-2,\qquad r_{\rm next}=f(n)+\lfloor n/2\rfloor-1.
$$
Thus at five vertices the span may tie on a non-spine but the active rank cannot.
2. Delete at most $d$ vertices, retaining strongness at each stage, to reach a spine or a strong core on at most five sites. If one stops instead at a spine or at size at most seven, the sum of the smaller in/out degrees at the deleted vertices (measured when removed) is at most $2d$.
3. At order $n$, the number of strong isomorphism classes with excess at most $D$ is at most $C(2n)^{2D}$ for an absolute $C$. This also bounds the number of distinct Hamilton path counts there. The same upper bounds apply to active-rank excess because it dominates span excess.
4. For fixed $0<\epsilon<1/2$, all but $o(\pi(X))$ primes at most $X$ **cannot** be realized by tournaments whose nontrivial strong component has excess at most $(1/2-\epsilon)\log X/\log\log X$. This includes arbitrary source/sink padding and imposes no input order cutoff. It is a necessary resource bound, not an assertion that all primes are attainable.

## 1. Projection with the lost component ranks included

Let $x$ be any vertex with strong deletion card $U$, $m=|U|=n-1$. Use a directed Hamilton circle of $U$. For completeness: a longest cycle in a strong tournament allows no mixed outside vertex (insert it at a transition), and if all outside vertices are uniform then strongness gives a two-vertex detour through a dominated vertex to a dominating one. Thus it spans.

Write $O=N^+(x)$, $I=N^-(x)$, $a=\min(|O|,|I|)$. An odd forward circle distance from $o\in O$ to $i\in I$ gives an odd cycle through $x$. Its restriction to the incident arcs is $e_o+e_i$. The rank of these columns equals the number of nonisolated vertices of this bipartite relation minus its number of nontrivial components: change sign on one side and use a spanning forest. It adds to the old rank, whose projection vanishes. We prove
$$
 b(T)-b(U)\ \ge\ \lfloor m/2\rfloor+
 \begin{cases}
 \lceil a/2\rceil & m\ge7,\ a\ge2,\\
 1 & m=5,6,\ a\ge2,\\
 0 & \text{otherwise}.
 \end{cases} \tag{1}
$$

**Odd $m=2k+1$.** The odd-distance relation on the entire circle is a regular tournament, in fact a carousel: the forward differences are $1,3,\dots,2k-1$, exactly $-2,-4,\dots,-2k$ modulo $m$. Reverse if necessary so the smaller side $S$ is the source side. All $a\le k$ vertices of $S$ are active. For the nontrivial components let $p_i,q_i$ count their small- and large-side vertices, with $c$ components. Each small vertex beats at most $q_i$ vertices outside $S$. Averaging its outdegree $k$ within component i gives
$$
 q_i\ge k-a+(p_i+1)/2+L_i/p_i,
$$
where $L_i$ counts losses by its small vertices to small vertices in other components. Indeed the within-group average is $(p_i-1)/2$ and the remaining small-side wins average $a-p_i-L_i/p_i$. Each two groups give at least $\min(p_i,p_j)\ge1$ to $\sum L_i/p_i$. The projected rank is therefore
$$
 a+\sum q_i-c\ \ge\ k+(c-1)(k-a)+(a-c)/2+\binom c2
 \ \ge\ k+(a-1)/2.
$$
The last inequality is strict for $c>1$. For odd $a\ge3$ it is strict also when $c=1$: equality would require every small vertex to beat every active large vertex and lose to all other large vertices. The small side would induce a regular tournament. This is impossible inside the in-neighborhood of any one active large vertex, since every carousel neighborhood is transitive. Rounding gives the asserted charge.

**Even $m=2k$.** Opposite circle parities give the entire relation. If each parity class is mixed there are two complete bipartite components, rank $2k-2$. If one is pure and one mixed the rank is $k+a-1$. If each is pure the rank is $2k-1$. For $k\ge4$, $k-2\ge\lceil k/2\rceil$, proving (1) in this case as well. At $k=2,3$ use the displayed ranks directly.

Since $f(m+1)-f(m)=\lfloor m/2\rfloor$, the rank excess cannot increase on strong deletion. The triangle supplies the starting value. On $P_n$ every cycle is a descending interval closed by a single forward chord: tracing predecessors from its minimum forces consecutive successors until closure. Each odd cycle has its own private even-span chord, and the active arcs consist exactly of these chords and the spine. Thus $b=r=f(n)$, including over characteristic two.

## 2. Why a non-spine has a chargeable deletion

Here is a self-contained version of the non-critical vertex argument (for context see [Savchenko, Discrete Mathematics 310](https://doi.org/10.1016/j.disc.2009.11.013)). Call a vertex removable if its deletion leaves a strong card.

Every strong tournament of order at least four has at least two removable vertices, and exactly two forces a spine. At four the directed triangle plus a mixed point gives the unique strong type, with exactly the two spine ends removable. Inductively take a largest proper strong induced subboard, of order at least three. If it omits two or more vertices, each omitted vertex is uniform to it by maximality. Strongness supplies a two-vertex return via the two sides. The enlarged board is strong, hence is the full board by maximality. Every vertex of the old subboard is then removable, by the uniform cyclic join, giving at least three.

Otherwise take a removable $x$. Of the at least two removable vertices of $T-x$, at most one fails to remain removable in $T$: the sole member of a singleton shore of $x$. If $T$ has just two removable vertices, its card must thus be a spine by induction, and $x$ has a singleton shore at one of its ends. Up to converse let $x$ beat just that endpoint $u$. If $u=m-1$ we extended the spine. If $u=0$ then deleting interior vertex 1 leaves a strong cyclic join $x\to0\to\{2,\ldots,m-1\}\to x$, giving a third removable vertex besides $x$ and $m-1$. This proves the claim. The two ends of a spine are indeed removable and a missing interior vertex separates the two intervals.

At most one removable vertex can have outdegree one: of two such vertices with $u\to v$, deleting $v$ leaves $u$ a sink. Dually at most one removable vertex has indegree one. **Thus every non-spine has a removable vertex with both shores of size at least two.** At $n\ge6$ this costs at least one excess by (1); at $n\ge8$ it costs at least half the smaller shore. Repeat to obtain assertions 1 and 2 for these sizes. In particular when $n-d\ge6$ there is an induced spine on at least $n-d$ sites.

## 3. Exact second minima

Apply the preceding lemma to a non-spine of order $n\ge5$, **choosing the removable vertex with both shores of size at least two**. We induct on n. If the remaining board is not a spine, $n\ge6$ and (1) pays at least one extra unit, enough to transport both claimed gaps from $n-1$. For the active rank use the same incremental lower bound: the old union stays present, and $v$ incident active edges increase its rank by at least $v-1$, at least the bipartite projection rank. The old active union is connected and spanning by induction from a triangle, since the ring always supplies an odd cycle through the newborn.

It remains to treat a spine card of size $m=n-1\ge4$. The following old-chord argument uses the all-crossing-chords refinement of the descending-spine obstruction.

* If $O$ is a suffix in increasing label order, every simple directed path from $O$ to $I$ descends consecutively: a forward jump could never pass its starting point again on the way down. Thus the only new odd cycles use opposite parity endpoints across the cut and descend the spine. All $m$ incident arcs become active, with no new old arcs, so $r$ increases by $m-1$. The projection graph has exactly two connected components, both nonempty complete bipartite graphs, hence rank $m-2$. This is also the exact span increase: a combination of new cycles with zero incident projection is a circulation on the old spine path, so is zero. These increases give the two claimed values and prove attainment, as all such extensions are strong and have active rank above that of $P_n$.
* Otherwise choose $i\in O$ with $i+1\in I$. For every crossing chord $j\to l$ with $j\le i<i+1\le l$ of odd span at least three, descend from $i$ to $j$, jump to $l$, descend to $i+1$ and close via $x$. This odd cycle has exactly one formerly inactive old chord, its own. There are $q\ge\lfloor m/2\rfloor-1$ such chords: count opposite-parity pairs across the cut and subtract its one adjacent pair. For a singleton side there are at least $\lfloor m/2\rfloor$ opposite pairs before subtraction; otherwise each vertex of the larger side has a partner in the smaller side.
  
  The active increase thus gets **q extra** over the ring endpoint lower bound. The actual span gets **at least q−1 extra** over the ring projection rank: subtract the first such cycle from all the others. Their incident projections vanish, and their private inactive chord coordinates give independence modulo the entire old span. The projected ring basis is independent of this kernel. For even $m=2k$, the projection costs at least k, giving increases at least $2k-1,2k-2$ respectively. For odd $m=2k+1$, we use the crucial mixed-deletion gain in (1): at least $k+1$ before adding the chords, giving at least $2k,2k-1$. This proves both bounds, including the base $m=4$.

At five sites the non-spine example has out-neighbor bitmasks $(16,1,3,7,14)$, i.e. a transitive triple between two singles in a cyclic join. There are three directed triangles and a pentagon with independent arc vectors, giving $b=4,r=5$. The spine has $b=r=4$. The order-five exception is therefore real.

## 4. Counting near-extremizers

Stop at size seven or a spine, whichever comes first. Reconstruct backwards, recording at every insertion which shore is smaller (choose a fixed convention at ties) and its members in the current labeling. Once those names are given every incident arc is prescribed. Start with a canonical labeling of the terminal core and append each newborn. For $s$ total recorded names there are at most $2^s$ ordered compositions into parts of size at least two, even with one side-choice bit per part: for each fixed composition of length $l$ choose one of two symbols per part, and the total number over compositions satisfies $F_s=2\sum_{j=0}^{s-2} F_j$, $F_0=1,F_1=0$, giving $F_s\le2^s$ by induction. The number of parts determines core size at fixed n, hence only a bounded number of core types. Allow $n^s$ name lists and sum over $s\le 2D$. This proves assertion 3.

A prime path count forces precisely one nontrivial strong component: paths multiply along the ordered components, and each nontrivial strong component contains a directed triangle so has count at least three by the [Grinberg–Stanley packing formula](https://arxiv.org/abs/2307.05569). A spine of size $m$ contains $\lfloor m/3\rfloor$ disjoint triangles, giving at least $3^{\lfloor m/3\rfloor}$ signed packs even inside the full tournament. Therefore a strong board with $H\le X$ and excess at most D has $n\le D+7+3\log_3 X$. For $D=\lfloor(1/2-\epsilon)\log X/\log\log X\rfloor$ summing the class bound over the $O(\log X)$ orders costs $X^{1-2\epsilon+o(1)}=o(\pi(X))$. Padding cannot supply more prime values. This neither asserts span codimension at most one nor bounds ranks for arbitrary sparse digraphs.
