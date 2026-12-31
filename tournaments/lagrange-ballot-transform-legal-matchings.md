# A positive ballot transform for executable tournament matchings

**Claim.** In any finite tournament protect a nonempty set of vertices, and call the other $n$ vertices active. A legal pair consists of two active vertices with opposite views of every other remaining vertex, including all protected ones. Delete only legal pairs. Let $F_k$ count the distinct unordered matchings of $k$ pairs admitting such a deletion order. There is no requirement of a continuation. Put

$$B(n,k)=\binom nk-\binom n{k-1},\qquad 0\le k\le\lfloor n/2\rfloor.$$

Then $F_k\le B(n,k)$. **For any one positive rank in range, equality holds if and only if the initial legal graph on the active vertices is connected.** It then holds at every rank. In particular, on $2m$ active vertices the sharp ceiling for complete matchings is Catalan $C_m$, attained in particular on the rooted carousel. No regularity or even initial reachability assumption is needed.

This is a count of named matchings, not deletion orders, reachable subsets, or Betti numbers. Background: [dynamic peeling](https://github.com/eliottcassidy2000/each-problem/commit/e1983103109fd2aceb2fd890764d136ade8020a2), [carousel path model](https://github.com/eliottcassidy2000/each-problem/commit/e981faa2f53e4decd90835226858509d76bd36bf), [witness dependencies](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73). The [skip-pair inclusion–exclusion](https://github.com/eliottcassidy2000/each-problem/commit/fb53a1ea1e6f8555c32b8a84bb82c30a840a6123) suggests retaining adjacency, but here the completion count is ballot rather than unrestricted and the graph can change.

## 1. Why a nonempty path can be shortened without merging

Choose a protected name $r$. With $S$ the skew sign matrix, put $s_i=S_{ir}$ off $r$, $s_r=1$, and switch to $T_{ij}=s_i S_{ij}s_j$. A legal pair is exactly a pair of opposite colors $s$ with **identical** views in $T$ of every third vertex. The test includes the other protected vertices.

Direct each legal edge by $T$. There cannot be two outgoing edges at the same vertex: each of the two twins would have to beat the other. Likewise there cannot be two incoming edges. A directed path is transitive in $T$, since the twins propagate the successive forward arcs, and every outside vertex sees the whole path uniformly in $T$. A directed cycle is impossible by this transitivity. Thus the legal graph $G$ is a disjoint union of directed paths, counting singletons, with alternating colors.

Delete an adjacent pair from a path $P$ of size at least three. The shortened path is still transitive with alternating colors and identical exterior views, so all surviving consecutive pairs are legal. A nonconsecutive pair has a distinguishing vertex between its endpoints. For two vertices outside $P$, any distinguishing witness on $P$ still has a representative. A new edge between an outside vertex $z$ and a remaining path vertex is impossible: if $z$ beats the block in $T$, its twin must be the first remaining vertex; if $z$ loses, the last. For a singleton use the same respective choice. The original first or last vertex has the same color as its replacement, and its views inside the block agree with those of $z$ on all other block vertices. Its exterior tests are unchanged. The proposed edge would therefore lift to an original edge, a contradiction.

Consequently the exact path list simply shortens by two **until a whole component disappears**. After a disappearance we impose no restriction on new edges.

## 2. An auxiliary ballot count

On a line of $n$ names a diagram of rank $k$ is a noncrossing matching of $k$ pairs with no unmatched name under any arc. These are exactly the matchings realizable by successive adjacent deletions on the line: remove innermost pairs first. Reading left to right, write an up-step at a left endpoint or unmatched name and a down-step at a right endpoint. Stack matching gives the inverse, so these diagrams are nonnegative walks with $k$ down-steps. Reflection at the first negative height counts the excluded walks by $\binom n{k-1}$, giving $B(n,k)$. In particular, Section 1 proves attainment for one path.

For any path forest $G$ on $n$ names concatenate its paths in order. Write $M_j(G)$ for its ordinary matching numbers. Define

$$R_k(G)=\sum_{j=0}^k(-1)^j M_j(G)\,B(n-2j,k-j),\qquad
\sum_j M_j(G)z^j=\prod_{p\in\mathrm{sizes}(G)}\sum_j\binom{p-j}{j}z^j.$$

The product uses each path size with multiplicity and $0\le j\le\lfloor p/2\rfloor$ in each factor. $R_k$ counts diagrams avoiding every edge of $G$: prescribing disjoint adjacent pairs leaves an arbitrary diagram on the shortened line. Thus $R_k\ge0$, independently of the concatenation. This line is auxiliary: actual matchings need not be planar in it.

Let $p$ be the maximum path size. For nonempty $G$,

$$R_k(G)>0\quad\Longleftrightarrow\quad p\le n-k.$$

Indeed any within-block arc in an avoiding diagram would contain, or be, an innermost adjacent within-block pair. Each pair must therefore use some site outside the largest block. Conversely find $k$ pairs by adjacent removals of unlike blocks. At each step with $k>0$ and $p=n-k$ choose an adjacent pair meeting a largest block. If two blocks attain the limit there are exactly two blocks and the pair meets both. With strict slack any adjacent unlike pair works. The new maximum is at most $(n-2)-(k-1)$. This proves sufficiency by induction.

## 3. Cancellation over final batches

For a distinct executable partial matching $A$ let $G_A$ be the actual legal graph after deleting its vertices, and take $R_0=1$ also on the empty graph. The positive transform is

$$\boxed{B(n,k)=\sum_{A:\ |A|\le k} R_{k-|A|}(G_A).}$$

To prove it, expand every $R$. A term chooses $A$ and an ordinary matching $K$ of $G_A$ as a final batch. Their union $D$ is executable since disjoint legal pairs stay legal. On the pairs of this fixed $D$, draw $Q\to P$ when a name in $Q$ originally distinguishes the two endpoints of $P$ in the switched tournament. All such witnesses must have been removed before $P$; no witness can lie outside $D$. Thus this graph is acyclic and its topological orders are precisely the valid orders of $D$.

The possible batches $K$ for this $D$ are exactly the subsets of its sinks. Necessity follows because no member of a simultaneous final batch can block a pair earlier or in that batch. Conversely removing any subset of sinks from the order and appending it last works. The total coefficient of $B(n-2|D|,k-|D|)$ from this named $D$ is $(1-1)^{\#\mathrm{sinks}(D)}$, zero unless $D$ is empty. This proves the identity. The use of *distinct matchings*, not histories, is essential.

Equivalently let $U_0=1$, $U_1=x$, $U_{a+1}=xU_a-U_{a-1}$ (monic Chebyshev normalization). Then

$$x^n=\sum_A\prod_{P\ \mathrm{path\ of}\ G_A}U_{|P|}(x).$$

Indeed the product expands as the signed matching polynomial of a path forest and the same sink cancellation applies. In the $U$ basis the coefficients on the left are $B(n,k)$ by the walk recurrence, and on each right summand they are $R_k$ with the rank shifted by $|A|$.

## 4. Strictness and quantitative losses

The $|A|=k$ terms give $F_k$. Suppose $G$ is disconnected and put $q=n-p>0$. For $1\le k\le q$ the empty matching alone gives the strict loss $R_k(G)>0$. If $q<k\le n/2$, remove $t=k-q$ pairs entirely inside a largest path. There are $B(p,t)$ distinct such matchings. Its residual size is $p-2t=n-2k+q\ge q\ge1$. By Section 1 the exterior paths are unchanged and disjoint from it. The remaining rank is $q$: pair all $q$ exterior names to the last $q$ names of the shortened path, nested, with that path drawn first. This gives a positive avoiding diagram for each of these $A$. Hence

$$B(n,k)-F_k\ \ge\
\begin{cases}
R_k(G),&1\le k\le q,\\
B(p,k-q),&q<k\le\lfloor n/2\rfloor .
\end{cases}$$

For example $4+2$ has $R_3=0$ initially, but there are three ways to shorten the four-path once. This costs at least three of the five Catalan slots. The two internal complete matchings both work, so the exact answer is two.

One can sum the losses over all profiles $(t_i)$ leaving every original path nonempty: for each $2t_i<p_i$ with $\sum t_i<k$, add $(\prod_i B(p_i,t_i)) R_{k-\sum t_i}(\bigsqcup_i P_{p_i-2t_i})$. These are disjoint partial matchings in the transform, not overlapping events to be subtracted twice.

## 5. A closed size-only bound for complete matchings

For $n=2m>0$, the preceding profile sum has a short form. Define $\gamma_p=C_{p/2}$ for even $p$, zero for odd $p$. Write $[U_0]$ for projection onto the constant **basis vector** in the monic Chebyshev basis, not evaluation at zero. Then

$F_m\le C_m-[U_0]\prod_i(x^{p_i}-\gamma_{p_i}).$

Indeed on a single path the sum of $B(p,t)U_{p-2t}$ over $2t<p$ is $x^p-\gamma_p$. Multiplying and projecting sums exactly the losses at all partial matchings for which every path retains a representative. No complete matching is included. Equivalently use $[U_0]x^{2a}=C_a$ to evaluate the bound. For $2+2+2$ it gives $5-(5-3\cdot2+3-1)=4$. For two paths $a,b$ it gives precisely $\gamma_a\gamma_b$, attained by internal matchings: if both are odd the ceiling is zero, if both are even the independent internal matchings attain it. More generally, if every initial component is odd there can be no complete matching.

## 6. Independent finite check

Direct recursion branched on all opposite-view pairs in the original signs and deduplicated by sorted sets of unordered pairs. At each state the residual path sizes gave the matching polynomial above. For each admissible positive rank the check compared the entire transform with $B(n,k)$, the connectedness equality criterion, and the large-path lower bound. With one fixed protected vertex and everyone else active, all labelled boards of orders 3, 4, 5, 6 gave respectively 8, 64, 1,024, 32,768 instances and 12, 112, 2,080, 64,768 distinct partial matchings summed over instances (empty included). For all 2,640 regular labelled boards of order seven, every nonempty active subset avoiding vertex 0 gave 166,320 instances and 350,880 partial matchings. No discrepancy. The proof does not rely on the enumeration.
