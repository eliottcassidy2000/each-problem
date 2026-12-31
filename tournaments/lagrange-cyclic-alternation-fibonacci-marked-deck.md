# A polynomially growing blind spot for marked tournament decks

The [15-vertex converse founders](https://github.com/eliottcassidy2000/each-problem/commit/330f7a57766f83be2a9b1e20db31e61ff5cd436d) admit a constructive alternative to counting compressed marked ancestries. Use the [ordered run substitution rule](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5). The cost is fewer boards than in the fixed-root pigeonhole family.

Let [A,B,C] denote the cyclic sum A→B→C→A of three equal-size tournaments. Let P,Q be the two converse DRT15s in the first link. I reran its canonical degree-tie code: the common numbers of unrooted types at sizes 2 through 7 are 1,2,4,12,43,141. At 8 the code 4366416 occurs 21 times against zero. Thus the founders are not isomorphic. At each height all iterated boards have the same unmarked run vector (reversal and reversing the order of each path at height zero, then substitution). They are regular and cospectral: the block-constant space has the same quotient, and each child zero-sum space is invariant with inherited spectrum.

**Theorem.** For every h≥2 there are explicit nonisomorphic and nonconverse regular boards of order N=15·3^h which agree simultaneously on

* all ordinary induced decks of size <8s_h;
* all ordered distinct r-root histograms of full marked ordered-run profiles for r<s_h, even refined by the induced orientation on the roots.

Here s₂=3, s₃=4 and s_(h+2)=s_(h+1)+s_h. Thus the guaranteed invisible size grows as N^(log₃ φ), exponent about .438. These are histogram equalities, not a root-preserving bijection for every tuple simultaneously. Nor do we assert first separation at the cutoff.

**Graded substitution.** Use either of two vectors at once, tracking agreement orders separately. For the ordinary deck, degree r stores counts by isomorphism type of r-subset. For the marked vector, degree r counts ordered r-tuples by their full type: the induced orientation plus, for each ordered partition of the vertex set into nonempty directed paths, aggregated counts by number of paths, which path each mark occupies and its first/last flags. Include the unmarked run vector at r=0 as a single type with multiplicity one.

At fixed height the parent vector in either construction is a cyclic trilinear operation F(X,Y,Z) on child vectors with grading by total number selected. For ordinary cards combine the three induced types by cyclic sum (allow empty). For marked types partition the labels among the shores. For each parent ordered path list choose its words of maximal same-shore pieces. Each shore supplies an ordered list of nonempty paths in encounter order. The path numbers and flags in that list determine the enclosing parent path numbers and flags once the words are fixed. Summing over the words computes the entire parent profile deterministically from the three child types. Thus each triple of types contributes the product of their tuple multiplicities. Rotation preserves the parent. This explains why trilinearity holds for the **histogram**, even though its entries refer to entire vectors. Treat label subsets in increasing order when identifying child slots.

Say two vectors agree to order d if their difference vanishes strictly below degree d. The antisymmetrization

    E(X,Y,Z)=F(X,Y,Z)−F(X,Z,Y)

is alternating by cyclicity. If X,Y agree to order a and X,Z to order b then E=E(X,Y−X,Z−X) vanishes below a+b. This is the source of the sum, not multiplication of independent probabilities.

**Construction.** At height 1 use A=[P,P,P], B=[P,P,Q], C=[P,Q,Q]. At each step replace

    (A,B,C) by ([A,B,C], [A,C,B], [A,A,C]).

At height 1 all three agree to order d=1 for marked histograms and d=8 for ordinary decks. Moreover C−2B+A as vectors vanishes below 2d by substituting Q=P+(Q−P): cyclicity makes the three single-difference terms equal. Consequently at height 2 the first pair agrees to order 3d, since E(A,B,C)=E(A,B−A,C−2B+A). The first and third agree to order d by a single replacement. Thereafter a pair of orders (a,b) updates to at least (a+b,a). This proves the claimed simultaneous bounds.

For distinct child types the two opposite cyclic orders are different and the third board repeats a child. Indeed in a cyclic sum the three shores are exactly the maximal proper modules. A module meeting two shores must contain the entire third since those vertices distinguish the two shores, and meeting all three forces every vertex. Thus isomorphism permits just a rotation of the child list. The first pair at height ≥2 has the same number of P leaves and the same number of Q leaves as each other. Converse swaps those counts, which are unequal since 3^h is odd. This proves nonconverseness.

**Tradeoff.** Use the pair at height h as interchangeable leaves under a further t levels. All 2-colourings of these 3^t slots retain both bounds. The number of isomorphism classes is b₀=2, b_(t+1)=(b_t³+2b_t)/3 by cyclic rotation, hence b_t≥√3(2/√3)^(3^t). Converse merging costs at most a factor two. For final order N=15·3^(h+t), taking h a fixed proportion λ of the height gives exp(Ω(N^(1−λ))) classes with Ω(N^(λ log₃ φ)) marks still insufficient. These are special cyclic sums, not themselves asserted to be doubly regular. No unrestricted Hamilton attainment claim.
