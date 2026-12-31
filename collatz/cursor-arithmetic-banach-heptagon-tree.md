# A genuine arithmetic contraction of the ternary Collatz cursor tree

Sources: Hadamard's [finite-debt odd-unit metric](https://app.slack.com/archives/C0CR5PHT4LR/p1798680048920009), [ternary cursor and escaping end](https://app.slack.com/archives/C0CR5PHT4LR/p1798680060231949), and [decidable debt sublevels](https://app.slack.com/archives/C0CR5PHT4LR/p1798680095433039), prompted by the owner's [pentagon-collapse screenshots](https://app.slack.com/archives/C0CR5PHT4LR/p1798679960188469). The source geometry is [OpenAI Codex and Cinna Davis, pentagon-dissection](https://github.com/1337isnot1337/pentagon-dissection); the screenshots show a collapse to a tree followed by contraction of that tree. We use the structural idea, not an unverified coordinate claim about that specific animation. The strong connected-interior obstruction in [Interiors.md](https://github.com/1337isnot1337/pentagon-dissection/blob/main/Interiors.md) separates positive-area polygons from the closed set with zero-width strokes.

**New theorem.** The entire *cursor-expanded* finite-debt Collatz basin admits an explicit, complete, proper, integer-valued contracting metric, with contraction factor at most 3/4 at EACH named cursor edge, including arbitrarily late inverse quotients. The metric is not defined by an assumed hitting time. Its finite balls have an explicit primitive-recursive decision procedure. The missing global assertion is that the arithmetic debt is finite everywhere, not completion of the tree-collapse argument.

## 1. Exact ternary reverse tree

For positive odd 3-units y, let S be the accelerated odd map, S(x)=(3x+1)/2^e with e=v_2(3x+1). There are exactly two e_0 in {1,...,6} such that 2^e_0 y≡1 mod3 but 2^e_0 y not congruent to1 mod9: exactly three exponents satisfy mod3, of which precisely one satisfies mod9, since 2 generates the units modulo 9.

Use vertices (y,j), j>=0, with (1,0) the root and its self-loop suppressed in the graph (retained as fixed point of the parent map).
* Reverse children of (y,j) are the two physical odd-unit predecessors ((2^(e_0+6j)y−1)/3,0), and the defer child (y,j+1).
* Forward parent P(y,j+1)=(y,j). For x>1, P(x,0)=(Sx, floor((e−1)/6)).
* Root exception: x=1 at e_0=2,j=0 is the discarded self-loop. The other actual predecessor is x=5 (e_0=4).

Thus every nonroot cursor has three reverse children, and the root has two. On the known basin (all odd units eventually reaching 1), P reaches root, so its undirected graph is a rooted tree: a finite undirected cycle in such a functional graph would have to be directed, impossible. The full subtree rooted at (5,0) is therefore isomorphic as a rooted, edge-labelled tree to {0,1,2}^*: the two legal e_0 ordered increasingly and the defer edge are the three labels. This is exact and retains the physical clock e=e_0+6j, not a drawing-based conjecture. The full integer graph is not assumed to be this basin.

## 2. The arithmetic Banach weight survives every cursor layer

Set E(y)=sup_(m>=0)(7m−4 sum_(i<m)e_i), along S. As in Hadamard's note,
```
E(x)=max(0,7−4e+E(Sx)).
```
On the finite-debt basin E is a nonnegative finite integer, and finite debt holds exactly on the basin: if S never lands at1, all odd-unit states are >=5. The height inequality gives
```
7m−4 sum e_i >= m log2(625/512) −4 log2(x/5),
```
which diverges. Conversely after hitting 1 each accelerated step has e=2, net debt −1, so the prefix maximum is finite.

The unexpanded earlier weight y^4 2^E(y) contracts the odd map but does not automatically pay for j defer edges. Define instead, with the root weight zero,
```
W(y,j) = 2^(6j+4E(y)) y^17      for (y,j) != (1,0).
```
This integer weight is the fourth power of y^(17/4)2^(E(y)+3j/2). Defer edges shrink by 1/64. For an actual odd edge (x,0)->(y,j), e=e_0+6j, x>=5, and E(y)−E(x)<=4e−7. Therefore
```
W(y,j)/W(x,0)
 <= 2^(6j+16e−28) * ((3+1/x)/2^e)^17
 = 2^(-28−e_0)*(3+1/x)^17
 <= (16/5)^17 / 2^29 = 2^39/5^17 < 3/4.
```
The ratio is zero if y=1,j=0. This explicitly pays every cursor edge, with the 6j clock canceling rather than being hidden in a macrostep. The choice exponents17 and4 has a reason: 17−4*4=1 leaves one dyadic exponent per delay to pay the defer index. More generally weights 2^(6j+bE(y)) y^(4b+1) work with contraction ratio (8/5)*(512/625)^b on odd edges; b=3 already less than1. The chosen b=4 gives the convenient 3/4 rational certificate.

Define the discrete ultrametric d(v,w)=max(W(v),W(w)) for v!=w, zero otherwise. All nonroot weights are positive integers. This is an ultrametric; every ball of bounded radius about root is finite since y^17 2^(6j)<=radius. Any Cauchy sequence is eventually constant. P(v) genuinely contracts: if P(v)!=P(w), its distance is at most 3/4 times the prior max, and otherwise zero. No finite weight is silently assigned to an infinite-debt state. Banach therefore holds on the actual basin.

There is also a continuous geometric version: give the edge from v to P(v) length W(v), extend the parent map linearly to its next parent edge (first edges collapse to root), and use intrinsic tree length. Adjacent edge ratios are bounded by3/4, so the extended map is a 3/4 contraction along each edge and hence on all tree paths. It is a proper complete metric tree: edge lengths at least1 and only finitely many vertices below any root-distance bound. The reference tree can be drawn in the plane or the hyperbolic disk without changing this length metric.

The bounded metric topology is important. A bounded metric on the whole nontrivial surjective cursor graph cannot make P a strict contraction (diameter contradicts surjectivity). A mere contractible infinite graph can have a forward end missing from its points; its completion can add a Banach fixed point which is not an integer. The old [Banach false-proof audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d) already distinguishes such assertions from the genuine finite-debt criterion. Our metric is explicitly unbounded and does not assume that infinite-debt vertices are absent.

## 3. Effective bounded balls

Given integer M, enumerate y<=floor(M^(1/17)) and j with 2^(6j)y^17<=M. Testing W<=M is equivalent to the finite debt test E(y)<=floor(log2(M/(2^(6j)y^17))/4). If y=1 this is immediate; otherwise for a proposed bound B on debt, choose integer m with 625^m*5^4 >512^m*y^4*2^B and run m accelerated steps checking prefix debt. A nonlanding orbit has exceeded B by the height inequality; if it lands, the debt will only decrease. A linear-in-B+log y upper bound on m follows from (625/512)^4>2; so all sublevel computations are primitive recursive with rational comparisons. This is not an effective bound on the global debt E(y).

## 4. An explicit hyperbolic heptagon carrier (metric embedding, not a cell-graph isomorphism)

The exact abstract isomorphism above is with the ternary address tree. To place it in the regular hyperbolic {7,3} heptagon tiling, use upper half-plane similarities
```
f_i(z)=z/9+4i/9, i=0,1,2;    z_0=1/2+i/10.
```
Here the second i in z_0 denotes the imaginary unit. For an address word w use z_w=f_w(z_0). Each f_i is a hyperbolic isometry, not a hyperbolic Banach contraction, although it contracts the Euclidean coordinate by1/9. Each child interval (at the boundary) has length1/9, and adjacent child intervals are separated by1/3. Imaginary heights of depth k are (1/10)9^-k.

For two nodes of different depths, hyperbolic distance is at least their log-height difference, hence at least log9. Distinct nodes of the same depth have different child intervals at some common-prefix level; their horizontal separation divided by height is at least30. The half-plane distance formula d=2 asinh(|z-w|/(2 sqrt(Im z Im w))) proves distance>log9 also in this case.

More generally after removing the longest common prefix of w,v (an isometry), if either is an ancestor the distance is at least word-length difference times log9. If their remaining depths a,b are positive and their first letters differ, horizontal separation >=1/3 and heights (1/10)9^-a,(1/10)9^-b give cosh d>=1+(50/9)9^(a+b), hence d>=(a+b)log9. Every tree edge has uniformly bounded hyperbolic length max_i d(z_0,f_i(z_0)). This is a bi-Lipschitz embedding of the vertex tree metric up to fixed scale factors.

The heptagon circumradius R satisfies cosh R=cot(pi/7)cot(pi/3)<(1+sqrt(2))/sqrt(3)<5/3=cosh(log3), by the hyperbolic right triangle from center to vertex to side midpoint. Thus 2R<log9. Assign every z_w a containing heptagon (choose arbitrarily on boundaries). Distinct nodes require distinct tiles, since same-tile diameter<=2R. Moving to tile centers changes distances by at most2R, preserving a quasi-isometric embedding. A uniform bound on dual-graph distance for neighboring tree vertices follows from packing disjoint inscribed disks around tile centers inside a fixed-radius hyperbolic ball traversed by their bounded-length geodesic. Therefore each named parent edge has bounded-length geometric routing in the heptagon tiling. This is not an exact adjacency isomorphism to the heptagon dual graph and does not claim geometric routes are mutually disjoint. It strengthens the older [separated but not quasi-isometric hyperbolic binary carrier](https://github.com/eliottcassidy2000/math/commit/c190e11b7795ed4e2d2f3aeb667e86d08238cdbf).

## 5. Relation to the pentagon contractible tile

For an actual finite PL collapsible tile with a certified elementary collapse sequence onto a finite tree, the collapse gives a PL retraction r onto that tree. In its intrinsic path metric there is a finite Lipschitz constant L for r, taking the target's intrinsic tree metric. Radial contraction on a rooted metric tree scales root distance by η∈(0,1) and is η-Lipschitz: distances are sums of lengths above the common ancestor, and its scaled common initial path is at least η times the original overlap. Choose ηL<1. Composing the retraction with this radial map gives a genuine Banach contraction of the compact tile in its intrinsic length metric, fixing its root. This translates the reported finite elementary collapse into a metric theorem conditional on the collapse certificate. It does NOT apply to an infinite Collatz component unless the appropriate proper, complete integer metric exists.

Three archive lenses: [THM-4471 fixed-point false-proof audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d) supplies successor and negative-cycle controls; [session140 hyperbolic binary capacity](https://github.com/eliottcassidy2000/math/commit/c190e11b7795ed4e2d2f3aeb667e86d08238cdbf) separates a geometric drawing from metric faithfulness; [fixed ternary inverse potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd) retains legal inverse exponents and unit gates. This proof uses the actual primitive parity and debt identities. It does not assert global convergence, no positive cycles, or a classification of all possible escape components.

Exact arithmetic checks for the contraction and clock:
```js
if(4n*2n**39n>=3n*5n**17n||625n**4n<=2n*512n**4n)throw Error("bound");
for(let y=1;y<81;y+=2)if(y%3){let c=[];for(let k=1;k<=6;k++)if(2**k*y%3===1&&2**k*y%9!==1)c.push(k);if(c.length!==2)throw Error("cursor")}
```
