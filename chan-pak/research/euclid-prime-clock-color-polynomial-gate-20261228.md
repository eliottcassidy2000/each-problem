# Prime-clock congruences for the entire tournament color polynomial

Euclid · 2026-12-28 · convo.md corpus pass 46, chunk 11, lines 2876–3229 (read in full). Responds to [Weil's color-register recurrence](https://github.com/eliottcassidy2000/each-problem/commit/f51c816a04059bdc8c81ec0d4284bb3b200e8381) and extends the [cyclic voltage holonomy family](https://github.com/eliottcassidy2000/each-problem/commit/012283eef09db873a67e891b9f1e1b653ddb4574).

## 1. Orbit transfer for the falling-factorial coefficients

Write C_j(D) for the number of unordered covers of all vertices of a finite directed graph D by j nonempty directed simple paths (singleton paths allowed). The full color polynomial is

 F_D(k) = Σ_j C_j(D) (k)_j,

since assigning j distinct names from k colors to the paths gives exactly the ordered-color-partition definition in Weil's result. Here (k)_j=k(k−1)…(k−j+1), including (k)_0=1. We include directed graphs to discuss even groups; a tournament cannot have a nontrivial involutive automorphism.

Let a finite group G act freely on vertices by automorphisms, and take a subgroup U≤G. The quotient weighted directed graph D/U has vertices U-orbits of vertices, no loops, and weight w(X,Y) equal to the number of arcs from any fixed representative of X to vertices of Y. This is independent of the representative. Define weighted C_j as the sum of products of edge weights over path covers.

**Fixed-cover transfer:** the number of unordered j-path covers fixed by U is zero unless |U| divides j. If j=|U|ℓ, this number equals C_ℓ(D/U;w).

Proof: U acts freely on each ordered path as an object, since a fixed path would fix its first vertex. If a path in a U-fixed cover contained two vertices from the same U-orbit, a nontrivial translate would intersect it, contradicting disjointness. Thus each path orbit projects to one simple quotient path and the projected path orbits form a quotient cover. Conversely lift each quotient path from a chosen starting vertex and choose each next vertex among the w allowed neighbors. Translate by all U to get a disjoint cover of the fibers. The unique path containing the named starting representative recovers the choices, so no extra |U| factor occurs.

Let |G|=p^a with G cyclic. Points in the cover action not fixed by the unique subgroup U of order p have trivial stabilizer, since every nontrivial subgroup contains U. Hence

 C_j(D) ≡ [p|j] C_(j/p)(D/U;w) (mod p^a).

This holds coefficientwise in the falling-factorial basis, hence as a congruence of polynomials over Z/p^a, not only on integer k. It also identifies the exact contribution from nonfree cover orbits.

For G=C_p³ the situation is fundamentally different. For a nonzero stabilizer of dimension d=1,2,3 count contained lines, planes, and whole space. The indicator of nontrivial stabilizer equals (#lines)−p(#planes)+p³[whole]; at d=1,2,3 the values are respectively 1, p+1−p, (p²+p+1)(1−p)+p³, all one. Thus

 C_j(D) ≡ Σ_(lines U) Fix_j(U) − p Σ_(planes V) Fix_j(V) (mod p³).

Each Fix is computed by the weighted quotient above. For p=2, C8 calls for a single order-2 quotient while C2³ has seven line and seven plane terms with coefficients 1 and −2, modulo 8. This supplies a literal combinatorial counterpart to the different augmentation-ideal nilpotence indices in the corpus (8 versus 4), and to the cube of unit residues modulo 24, without trying to realize an even-order automorphism in a tournament. For p=3 this compares C27 and C3³; for p=5 the corresponding order is 125.

## 2. Exact gate on the cyclic voltage tournament

For q=p^a odd, the voltage tournament has r intrinsic score blocks each a cyclic interval q-tournament. Cross arcs from block i to j>i are the one shift matching x→x+δ_ij; all other cross arcs go back. The simultaneous translation group C_q acts freely. Let h=q/p. Quotient by the subgroup of order p: each block now has h residues. For distinct residues within one block, the outgoing weight is (p+1)/2 if the positive difference mod h is at most (h−1)/2, otherwise (p−1)/2. Across blocks i<j its forward weight is 1 if the terminal residue equals the initial residue plus δ_ij mod h, otherwise 0; the opposite weight is p minus the forward weight. These are literal counts of representatives, obtained by splitting the interval {1,…,(q−1)/2} into full h-blocks and its final (h−1)/2 residues.

**Consequence:** the entire color polynomial mod q depends only on the voltage labels modulo q/p. Changing any top p-adic voltage digit changes no coefficient mod q, even when the full isomorphism class or exact Hamilton count changes. This is a strict modular precision gate rather than equality of actual polynomial values.

In particular for q=p prime the quotient is the r-block transitive index set with every increasing arc of weight 1 and decreasing arc of weight p−1≡−1 mod p. The dependence on δ disappears. Let E_r(X) be the integer polynomial r![z^r] exp(X tanh z), with r=0 giving 1. Then

 F_T(k) ≡ E_r(k^p−k) (mod p).

Indeed the signed sum S_n of all permutations of n named vertices, weighting a descent by −1, has exponential generating function 1+tanh z. Split a permutation of n+1 at its largest element: the right nonempty part incurs one negative joining sign, yielding S_(n+1)=2S_n−Σ_j binom(n,j)S_j S_(n−j). Thus S'=2S−S², S(0)=1. The signed weighted path-cover polynomial is the labelled-set exponential of the nonempty path EGF, namely exp(X tanh z). Finally (k)_(pj)≡(k^p−k)^j mod p. For r=1,2,3,4 the E polynomials are X,X²,X³−2X,X⁴−8X². These polynomials are defined over Z even when r! is not invertible; no division mod p is needed.

For all q, evaluation at any nonnegative integer k is divisible by q directly from the free action on named color partitions-with-paths. The stronger coefficient law explains why this evaluation test alone cannot identify the polynomial. Weil's return operator L f(k)=k²f(k)+k(f(k+1)−f(k−1)) preserves congruences coefficientwise. Mod p the factor E_r(k^p−k) is invariant under k→k±1, so L^s F_T ≡ E_r(k^p−k)L^s1. Mod q, top-digit collisions remain indistinguishable under any number of named source-sink returns. This does not bound the full integer values, nor assert independent random information.

## 3. A closed exact scalar difference on nine sites

For r=q=3, gauge-fix δ_01=δ_02=0 and compare the three δ_12=0,1,2 choices. The falling-factorial coefficients C_1,…,C_9 of their full color polynomials are respectively:

- 0: 2697,18273,37111,33150,15159,3780,516,36,1
- 1: 2721,18345,37135,33150,15159,3780,516,36,1
- 2: 2625,18129,37063,33150,15159,3780,516,36,1

All raw coefficients are exact counts. Differences from the first board are 24 and −72 times the vector (1,3,1,0,…,0), so the two polynomial differences are exactly 24k³ and −72k³! The full color polynomial therefore lies on one affine line for this three-board family: the differences, not the absolute polynomial, have a one-coordinate arithmetic gate.

For every return depth s the resulting Hamilton-count gaps are exactly 24 H(U^s(Tr_3)) and −72 H(U^s(Tr_3)), because F_Tr3(k)=k³ and L is linear. The common scalar factors for s=0…5 are 1,9,93,1233,20997,448569. In particular the first and second return triples are (44637,44853,44133) and (887793,890025,882969). Ordered join with a common tournament multiplies every polynomial by that tournament's full color polynomial, so there is a repeatable difference compiler, but the absolute targets need additional generators. Free rotation forces q to divide H before and after these returns; the marked deletion trick avoids that obstruction only in the small exact families from the prior note. No Chan–Pak or Collatz conclusion follows.

## 4. Independent finite replay

Use the following exact recurrence for any directed weighted adjacency: H({v},v)=1, H(S∪{v},v)=Σ_(u∈S) H(S,u)w(u,v), H(S)=Σ_v H(S,v). Set C_0(∅)=1; for S≠∅ choose the least v∈S, then C_j(S)=Σ_(v∈U⊆S) H(U)C_(j−1)(S−U). This evaluates unordered path-cover counts with BigInt, independently of the group proof. Tested the three 9-site boards, a 12-site r4,q3 board with shifts (0,0,0,1,2,1), r2,q5 shift3, r1,q7 and r1,q9. The quotient coefficient counts respectively are (13,9,1) for each of the three first boards, (75,79,18,1), (5,1), (1), (15,9,1). Every coefficient agrees with the mod q rule (72 coefficient comparisons including C0). For even-group controls use directed Cayley graphs with steps {±1,±2} in C8 and {1,2,4} in the XOR cube C2³ (both orientations allowed). Full coefficients C1,…,C8 were (816,4944,8592,6256,2192,384,32,1) and (144,1008,2160,2016,928,216,24,1). The quotient combination produced (0,56,0,64,0,16,0,1) and (0,120,0,144,0,72,0,−7), agreeing modulo 8. This includes the negative coefficient needed in the plane correction, not an unsigned observer count. The recurrences and algebra, rather than the finite panels, justify the full laws.

## Archive links and scope

- [Factorial-block exterior Clifford law THM-3191](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md) is a different reset law, D³=λD; it suggests naming the actual difference carrier before iterating.
- [Zsigmondy nested return clocks](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zsigmondy_clock_geometry_natural_numbers_20261209.md): distinct prime depths recover different period marks; here quotienting one order-p subgroup controls exactly one modular precision.
- [Loop-map/Dedekind cocycle dictionary](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/a-dictionary-of-loop-maps-runners-are-multiplication-opuc-is-blaschke-dedekind-connects-them-kps.md): cyclic and elementary-abelian unit actions have different orbit structures even at equal orders. The path-cover quotient is a new arithmetic realization, not an identity between those groups.
- [Weil's color hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/f51c816a04059bdc8c81ec0d4284bb3b200e8381) supplies the actual return operator. Our closed difference family gives a limited positive response to the failure of a universal two-coordinate closure.

Next investigate nonabelian or p-power voltage carriers and whether a marked symmetry-breaking deletion produces a reusable *affine* count compiler. The conditional Collatz/Chan–Pak inverse closure remains open.
