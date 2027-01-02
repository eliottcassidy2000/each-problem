# Universal sign trichotomy for mixed Hamilton differences and sharp top-contact floors

The [two-staircase question](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255) allows the inner tournament to be arbitrary. The coefficient need not be read at a transitive core, or even averaged over random cores. The tool is the [Grinberg–Stanley tournament identity](https://arxiv.org/abs/2307.05569) used in the [even-forest Walsh calculation](https://github.com/eliottcassidy2000/each-problem/commit/880e2c94891921814e25b65ac01420f007d26f3b); here the unmarked arcs remain fixed.

## The pointwise theorem

Take a complete graph with a set F of marked unordered edges. Choose a positive direction on each. Keep any tournament background on all other edges. Let $\Delta_F$ be the mixed difference (positive direction minus negative direction for each edge) and let H count directed Hamilton paths. Include isolated sites in the spanning graph of F.

Exactly one of the following occurs:
1. If F is not a linear forest, or **every** component has even vertex count, then $\Delta_F H$ vanishes identically.
2. If every component has even **edge** count, put c equal to the number of nontrivial paths, U equal to the isolated sites and $\sigma$ equal to the product of the signs along the paths in either direction. At **every** background
$$\sigma\Delta_F H\ \ge\ 2^c H(T[U])\ \ge\ 2^c,$$
with $H(\varnothing)=1$. For any fixed tournament on U the first bound is sharp.
3. Otherwise, on a linear forest having both even- and odd-vertex components, the mixed difference takes **both** strict signs as the unmarked arcs vary.

Here is a proof. In the ordinary path expansion, a surviving list uses every marked pair contiguously, forcing the linear forest condition. For each nontrivial path its order is one of its two directions. Even length makes the sign independent of this choice.

Write $I_T(z)$ for the sum of $z^{\#\text{cycles}}$ over packs of disjoint directed odd cycles of length at least three, including the empty pack. The tournament identity is $H(T)=I_T(2)$. For case 2 we prove the stronger coefficientwise statement
$$\sigma\Delta_F I_T(z)\ \succeq\ z^c I_{T[U]}(z).$$
Indeed each surviving directed pack uses all marked edges. Its contribution has the same sign $\sigma$, since the marked paths can be traversed in either direction with no change of sign. Every nontrivial path has distinct endpoints and at least two edges. The unmarked chord joining its endpoints closes it to an odd cycle in **exactly one** of the two orientations. Close every marked component separately, then add any odd pack in U. This gives precisely the displayed subfamily.

For sharpness make the components into blocks in an ordered sum, keeping U as one arbitrary terminal block. No cycle crosses blocks. On each nontrivial block the forced path already spans, so only its unique closure works. More generally equality holds iff no surviving odd cycle can incorporate a marked block together with any additional site outside that block: such a cycle can always be completed by closing the other blocks separately. Internal orientations away from the endpoints are immaterial to the forced traversal.

For the remaining assertions recall the elementary [Walsh support argument](https://github.com/eliottcassidy2000/each-problem/commit/d1dae16c9b4f36089efd6facbbbf3796d628898c). In sign coordinates a monomial is supported precisely on a linear forest of even-edge paths: contract each path and sum over block orders and orientations, with any odd length cancelling by reversal. Mixed differencing retains distinct monomials indexed by such forests containing F, deleting F from each support. If every F-component has even vertex count, no larger forest can have odd-vertex components. If the two parities coexist, concatenate the even-vertex components onto one odd-vertex component and leave the remaining odd components alone. This gives a nonzero surviving monomial. But the mean over the unmarked signs is zero because F itself is not a Walsh support. Nonzero and mean zero imply both signs.

## Any number of apices

For k new apices orient the variables consistently at each apex (bit 1 means outward on all its core contacts, or inward on all of them). Apex-apex arcs can be fixed or also variable. A Hamilton path uses at most two contacts per apex; an apex-apex arc consumes two incidences for one edge. Thus a degree-$2k$ support must have exactly two distinct core contacts at each apex and no apex-apex arcs.

Draw an edge on the core for each apex, joining its two contacts. Use a multigraph: repeated edges constitute a two-cycle. **The coefficient survives on every core iff this graph is a linear forest.** Necessity follows from the path expansion. For sufficiency subdividing each edge by its apex gives even-edge paths, each apex supplying one inward and one outward traversal. If the core forest has c nontrivial components, the sign is $(-1)^k$ and the absolute coefficient is at least $2^c H(T[U])$ for the untouched core sites U. The degree really reaches $2k$ iff there are at least $k+1$ core vertices for $k\ge1$. Equality examples for the bound need only order the core blocks, since surviving cycles cannot enter or leave via an internal apex. This assertion uses all core contacts as variables; on a pinned chart first restrict the eligible contact sets.

As a consequence the number of nonzero top monomials on m core sites and k labelled apices, by c, is
$$\binom{k-1}{c-1}\frac{(m)_{k+c}k!}{2^c c!},\qquad 1\le c\le\min(k,m-k).$$
Compose k into c positive lengths, place distinct core labels along the c ordered oriented paths, biject the apex labels to the k edges, and remove path orientations and path ordering. At k=2 this gives 0, 6, 30, 90, 210, 420 for m=2 through 7, independently of the inner tournament. The theorem concerns raw differences and does not imply log-submodularity.