# Transfer 632 / S232 — exact fixed-packing voltage quotient and parity divisibility

**Proved.** Source session S232, chronological index 5279, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. The result is an action-aware ordinary packing-orbit count, not an assertion about the unrestricted Chan–Pak spectrum.

## Theorem

For a tournament T and g in Aut(T), let I_d be the set of vertex orbits of g having length d. All d are odd: an even-order automorphism would have a nontrivial involutory power, and any involution swapping two vertices reverses their edge. Choose one representative x_i of each orbit i in I_d and form a weighted quotient W_d with

    w_ij = #{a mod d : x_i -> g^a x_j}.

In particular w_ii=(d-1)/2 and w_ij+w_ji=d for distinct i,j. Let Z(W) be the sum over partial permutations of the quotient vertices with every permutation cycle of odd length (allow fixed points of the permutation), of 2^(number of cycles) times the product of the selected weights w_i,pi(i). The empty permutation has weight one.

If X(T) denotes the two-coloured vertex-disjoint directed odd-cycle packing set (the OCF carrier), then

    |Fix_X(g)| = product_d Z(W_d).                          (1)

Thus for any subgroup G of Aut(T),

    |X(T)/G| = (1/|G|) sum_(g in G) product_d Z(W_d(g)).     (2)

The actual shifts themselves may be forgotten for this count only; they are still needed to recover the named invariant packings.

## Proof

Encode a packing by its used subset, the successor permutation on that subset, and the colour of each permutation cycle. Being fixed by g means the used subset is a union of g-orbits, the successor permutation commutes with g, and colours are constant on g-orbits of successor cycles.

A commuting permutation sends every g-orbit onto one of equal size. On I_d it induces a partial permutation pi of the used quotient vertices. For each i, a commuting successor bijection to pi(i) is determined by a shift a in Z/d, with exactly w_i,pi(i) admissible choices from the directed edge condition. A quotient permutation cycle of length t has total shift z in Z/d. Its lift consists of gcd(d,z) physical cycles each of length td/gcd(d,z). All those cycles lie in one g-orbit: applying g adds one to the sheet and acts transitively on the residue cosets modulo gcd(d,z). Since d is odd, the physical cycles are odd iff t is odd. Their common colour has exactly two choices, **independent of the total shift**, including when z=0. Therefore the weight of any quotient partial permutation is precisely its product of w entries times two per cycle. Multiplication over d gives (1); Burnside gives (2). Changes of representatives permute the shifts, leaving the weights invariant. For d=1 the diagonal zero excludes quotient loops and Z is the ordinary OCF sum.

## Parity consequence and exact three-orbit obstruction

Absorb the option of an unused quotient site and a length-one quotient cycle into the single factor 1+2w_ii=d. For the remaining pairwise vertex-disjoint odd quotient cycles of length >=3, group the two orientations of each cycle. If its cyclic edge weights in one orientation are a_1,...,a_t, its two-orientation contribution is

    2 [product a_i + product (d-a_i)].

It is divisible by d, because t is odd. For m=|I_d|, a term with c such cycles using s sites has a factor d^(m-s+c). Hence when m>0,

    d divides Z(W_d) if m is odd,
    d^2 divides Z(W_d) if m is even.

For the second statement m-s+c can be one only if a single odd cycle uses all sites, impossible at even m. For m=1,2 the values are exactly d,d^2. These divisibilities hold for composite d as well, without field assumptions.

For m=3, let a=w_12,b=w_23,c=w_31. Exactly

    Z(W_d)=d^3+2[abc+(d-a)(d-b)(d-c)].

In particular the full modular-orbit histogram does not determine fixed packing count. For d=3 and (a,b,c)=(1,1,2), it is 39, with 3-adic valuation one; the stronger universal d^m divisibility fails. A literal nine-site example has outgoing bitmasks [138,276,97,86,165,267,179,302,93] and g=(0 1 2)(3 4 5)(6 7 8). The three orbit interiors are C3; the cross-shore forward shifts are respectively {0},{0},{0,1}. On the same orbit chart with all cross edges uniform according to a directed triangle, the value is 81. The loss is not a parity-type effect: it is a named cross-orbit incidence effect.

## Uniform modules, arbitrary diagonal powers

If the entire tournament is a substitution of m uniform d-site modules into quotient Q, and g rotates every module in one d-cycle, then w_ij is d for an arc of Q and zero otherwise, for i!=j. Each nontrivial quotient cycle of length t contributes d^t, uncovered sites contribute d, so

    |Fix_X(g)| = d^m H(Q).

More generally for T a substitution of m prime p-site cyclic tournaments into Q, take G=(C_p)^m acting independently on the modules. For an element of G whose exact nonzero-coordinate support is S, the fixed vertices constitute T[V outside S], while the length-p quotient is Q[S]. Thus

    |Fix_X(g)| = p^|S| H(Q[S]) H(T[outside S]),

and there are (p-1)^|S| group elements with this support. Consequently

    |X(T)/G| = p^(-m) sum_(S subset [m]) [(p-1)p]^|S| H(Q[S]) H(T[outside S]).

Use H(empty)=1. This is a closed subset-sum for coherent module actions, with no assumption that G is the full automorphism group. For ordinal Q the formula factors into the S232 scalar examples; for a strongly connected Q it retains the marked subquotient H values.

## Exact controls

For each of the 1,099 labelled tournaments of orders 1..5, enumerate its actual automorphisms, then independently enumerate all partial permutations of the physical vertices, require compatible arcs and commutation, and count g-orbits of their odd directed cycles. All 1,551 automorphism/board pairs agree with (1). Additional 15 cyclic rotations at orders 3,5,7 agree, with nontrivial rotations producing 3,5,7 fixed packings respectively. The nine-site hostile above was verified separately by enumerating the physical successor maps via all quotient permutations and individual shift triples; it gives 39. These are exact integer checks.

Reproduction algorithm: enumerate subset masks; for each permutation of the selected sites, discard forbidden arcs, even permutation cycles, or failure of f(g(v))=g(f(v)); count 2 to the number of g-orbits of the physical cycles. Independently construct the W_d and enumerate all subset permutations of each I_d, multiplying allowed weights and 2 per odd cycle. Compare the two counts. No large finite census or external novelty claim.

## Source and cross-links

Three archive lenses: [packing stabilizer mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/packing_mass/PROOF.md) distinguishes groupoid mass from coarse quotient; [terminal stabilizer death and prefix transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/orbit_transfer/PROOF.md) records partial-state isotropy before transporting counts; [small symmetry cost and module interactions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/subgroups/SHARP_STRATA.md) keeps uniform modules distinct from general orbits. The peer's [shared physical endpoint and merger-depth criterion](https://github.com/eliottcassidy2000/each-problem/commit/7ef4ae9589b505e982096de8965bfe39ddb906db) likewise retains a compatibility mark before joining separate histories; the packing formula shows a different situation in which total voltage disappears from a particular coarse observer but still fixes the named lift. No equivalence between these dynamical systems is asserted.
