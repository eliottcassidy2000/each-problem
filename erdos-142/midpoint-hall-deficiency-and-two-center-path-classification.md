# Exact complement Hall deficiency and two-center blocked paths

Let L,R be finite integer shores, a=|L|<=b=|R|, and let T=2A, where A is a 3-AP-free old set. The blocked bipartite graph G has edge lr iff l+r lies in T. Let h be the number of represented sums in T. The complementary graph G^c contains the safe pairs. Distinguish ν(G), which determines how many endpoint candidates must be dropped to make the cross union independent, from ν(G^c), which asks for a disjoint pairing of safe endpoints.

## The sharp complement deficiency

Put δ=a−ν(G^c). Then δ≤floor(h/b), and this is sharp for every 0≤h≤ab, even with both shores AP-free. Equivalently, for prescribed δ the fewest represented old midpoints capable of causing this complement deficiency is exactly bδ.

Hall's deficiency formula gives δ=max_X (|X|−|N_(G^c)(X)|) over X⊆L. For a positive maximizing deficiency, let x=|X| and Y=R\N_(G^c)(X), of size y=b+δ−x. The full rectangle X×Y is blocked. Its sums are injective: if opposite cells share s, the other two cells give s±d with d nonzero, a 3-AP in T. Thus h≥xy. On δ≤x≤a the product x(b+δ−x) is concave; its minimum is bδ, since its other endpoint a(b−a+δ) is larger by (b−a)(a−δ).

If h=bδ>0, equality forces a minimizing endpoint by strict concavity. For a<b this entails δ completely blocked rows. For a=b it entails δ completely blocked rows or δ completely blocked columns. This need not rule out other blocked edges elsewhere; it identifies a Hall witness of the required shape. Sharpness: take two AP-free digit sets U,V of sizes a,b and form pair sums of the shores M U and V with M>2 diam(V), after translating V to start at zero. The sums are distinct and AP-free (no wrap in the 3-AP equation, then AP-freeness in each digit). Include all sums in exactly floor(h/b) rows plus h mod b sums in the next row. This produces the demanded deficiency by the bound and the completely blocked rows. If desired, translate shores far left/right, dilate both to even integers, and translate their midpoint support into a sufficiently long old interval.

If blocked row and column degrees are capped by d_L and d_R, respectively, the same proof imposes
    h ≥ min_{max(δ,b+δ−d_L)≤x≤min(a,d_R)} x(b+δ−x)
with integer endpoints; an empty interval means δ is impossible. The minimum is again at an endpoint and is sharp as the *minimum h at that δ* by taking exactly that complete rectangle with the digit construction. For balanced shores with no completely blocked row or column, this charges at least (δ+1)(b−1) centers for δ>0.

## The different question: blocked matching for one or two old centers

For one center, reflection can make G a perfect matching on arbitrary-size balanced AP-free shores, even though G^c then has a perfect matching too for a=b>=2. This shows why a small bank and the complement theorem do not force a deficiency of the actual blocker matching.

For two sums s1<s2, write d=s2−s1. Each edge color separately is a matching. In a walk alternating colors, two steps translate along one shore by +d or −d, with the sign fixed throughout the walk. Hence there are no cycles. If L,R are AP-free, any five-vertex path would place three successive points of one shore on the same d-rail, which is forbidden. The components are therefore exactly paths of one to four vertices. If c_i counts path components with i vertices,

    E=c_2+2c_3+3c_4,     ν(G)=c_2+c_3+2c_4.

For balanced shores of size m the blocked deficiency is (c_1+c_3)/2. A blocked perfect matching exists exactly when all components have even order, and is then unique. Each four-vertex component uses its two end edges (of the same color) in that matching. Also E≤floor(3m/2), since each component has at most 3/4 as many edges as vertices. This is sharp for every m: take separated copies of a single four-vertex component with L={t,t+d}, R={s1−t−d,s1−t}, and optionally one isolated-edge component when m is odd. To keep the entire shores AP-free choose the block offsets t from a dilated AP-free set with separation greater than 4d; the two inner digits give no new progression, and distinct blocks have no blocked cross edge. A single-edge component is made by keeping only a matching pair in its block.

The [harmonic-moment bound](https://github.com/eliottcassidy2000/each-problem/commit/ff8a5a837031762e1a90fc06336419398da27d95) prices high edge occupancy; the complement formula prices Hall rectangles; the two-center classification prices the matching that actually matters for combining exterior batches. None implies a cheap batch exists for actual extremizers or settles either signed mean or the fixed-length equivalent.

## Three historical connections

* [Near-transitive cycle portals](https://github.com/eliottcassidy2000/math/commit/432196fef94b195e6fd296f9d24aa8a08acbd4e4) give an example where a single shared mark determines all conflicts. Here a single midpoint can likewise leave the blocked matching saturated even at vanishing edge density.
* [Cut-cycle residual factorization](https://github.com/eliottcassidy2000/math/commit/f4f7747fa80e39e081ba11edbeccf9e9d49556e4) separates two graph registers before making a size claim. Here the safe Hall cut and the blocked alternating components are provably different observables.
* [Exact Farey radius slopes](https://github.com/eliottcassidy2000/math/commit/e9e0e6a913cad897ff04f00fe0191dfdb9b11cf1) keep the boundary pieces that determine a piecewise formula; here the Hall product is concave on a degree-truncated interval, and either physical endpoint can govern the sharp cutoff.
