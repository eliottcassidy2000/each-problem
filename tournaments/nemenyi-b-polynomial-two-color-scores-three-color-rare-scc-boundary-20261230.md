# Two-color score reconstruction and three-color rare-site boundary for ordered tournament sums

2026-12-30. Direct derivation for the [Awan--Bernardi B-polynomial](https://arxiv.org/abs/1610.01839), in response to the [one-sided SCC coarsening collision](https://github.com/eliottcassidy2000/each-problem/commit/e079e6e1eca04a3cfc02a9e5e5533d9c3e1c064a) and the [five-site equal-H/score SCC word family](https://github.com/eliottcassidy2000/each-problem/commit/2f9f764a1e2699908f4d147c0bc50eab8179c09f). This proves an observer theorem, not unrestricted Hamilton-count determination.

## 1. Exactly two cut-size banks recover the whole score multiset

For n vertices write D=n-1, d_i=outdegree(i), S(t)=sum_i t^d_i and S*(t)=t^D S(1/t). In a 2-coloring with low class U of cardinality k, the ascent count is sum_(i in U)d_i-binom(k,2); the total degree in y,z is k(n-k). Thus B(2,y,z) depends only on the score multiset and is unchanged by global converse.

For n>=4, extract the two total-degree banks n-1 and 2(n-2). Specialize y=t,z=1 in each homogeneous part. The first gives V=S+S*. Multiply the second by t to obtain W=e_2(t^d_i)+e_2(t^(D-d_i)); if n=4 multiply by a further 2 because the middle size-2 bank already equals its own complement and only occurs once. No other cut size shares either total degree except the complementary size.

Newton's second identity gives

    (S-S*)² = 4W+2V(t²)-V².

A polynomial square in Q[t] has only its two square roots +/- (or zero). Recover via leading-coefficient extraction; S=(V+root)/2, or its converse. This proves equivalence of the entire two-color polynomial and the unordered score multiset up to a single global converse. The n<=3 cases are immediate: n=3 scores are (0,1,2) or (1,1,1). It independently agrees with the peer's [two-bank score recovery](https://github.com/eliottcassidy2000/each-problem/commit/4be12daf9a048a69a202abbe34366663019581b5).

Sort the recovered scores increasingly. A prefix of k vertices has score sum binom(k,2) exactly when it has no outgoing cross arc, since the internal arcs already contribute binom(k,2). These are precisely the unions of sink-most whole SCCs. Thus the two-color polynomial recovers the ordered SCC sizes and each component's own score histogram after subtracting the downstream size offsets, up to global reversal. Consequently NO nonreversed SCC order collision of the one-sided polynomial remains a collision of the full B-polynomial, regardless of the choice of internal components. If all SCCs have size<=4, the component sizes determine H as the product of the counts 1,3,5 on SCC sizes 1,3,4 respectively.

Singleton bank ALONE is insufficient first at order seven. Encode arcs i<j by upper triangle increasing lexicographic bit index, bit1 means i->j. Masks 12 and 16 at n=7 have scores (2,1,2,2,3,5,6) and (1,1,2,3,4,4,6), not converses. Both have V coefficient list (1,2,3,2,3,2,1). Their two-site banks differ, for instance [y^0 z^10] is 1 vs 0. The singleton read even misses their different SCC decompositions. Complete checks over 33,856 labelled boards at n=4,5,6 found no singleton ambiguity up to converse; the two-bank theorem held in all cases. Distinct two-bank profile counts were 3,7,14 respectively. The general proof, not the finite bank, establishes the claim.

## 2. The first three-color shelf is an oriented score-gap bank

To isolate all three colors use C_3=B(3,y,z)-3B(2,y,z)+3B(1,y,z). For n>=5, the smallest positive total degree is 2n-3, obtained only from class sizes (1,1,n-2). For each unordered singleton pair i,j, the four orders where the two singleton colors are adjacent contribute the powers t^(d_i+d_j-1), t^(d_i+d_j) and their reflections around total degree 2n-3. Their sum is determined entirely by scores. Subtract them from the specialized shelf y=t,z=1. The remainder is

    J_T(t)=sum_(i->j) [ t^(n-2+d_i-d_j) + t^(n-1-d_i+d_j) ].

Indeed color i lowest and j highest, with all other vertices in the middle. Ascents count d_i+(D-d_j)-1 for the arc i->j; the opposite coloring gives the complementary total. Thus this read is an oriented edge-gap histogram, modulo the involution delta -> 1-delta. It need not identify the individual arcs.

At n=5 the same-score masks 12,40,41 have H=11,15,13. Masks 12,40 already differ on J_T. Masks12,41 tie on the entire score and J_T reads but split at the next color shelf, degree 8: [y^6 z²] B(3,y,z)=6 vs 3. Exact endpoint subset DP computes H; exhaustive three-color enumeration verifies the coefficients.

## 3. The next shelf records two contacts to one named pair

For n>=5 the next three-color total degree is 3n-7, from (1,2,n-3). Let singleton i, pair {j,k}, rest R, s=n-3, u=1[i->j]+1[i->k]. Ascents for the three orders (i,pair,R), (pair,i,R), (i,R,pair) are

    d_i+d_j+d_k-3+u,
    d_i+d_j+d_k-1-u,
    d_i+2s-d_j-d_k+3-u.

The other orders give reflected exponents at total degree 3n-7. This follows simply by writing the i-to-R count d_i-u and pair-to-R count d_j+d_k-3+u. Sum over all i and unordered pairs; at n=5 divide by 2 because pair and rest each have size2, counted twice. This gives a three-site marked read without enumerating all colorings. It is not an invariant of the score histogram alone.

## 4. A sharp rare-site information barrier on the peer's exponential SCC word family

Use the strong five-site out-neighbor bit rows A=(16,1,3,7,14), B=(20,1,2,7,14). They have identical H=9 and scores (1,1,2,3,3), but are nonisomorphic. Both are self-converse, by anti-isomorphisms (4,3,2,1,0) and (0,4,3,2,1), respectively. Take any ordered sum of k of these components, word a in {0,1}^k (0=A,1=B), n=5k.

Call a coloring near-monochromatic of radius r if exactly r vertices lie outside its unique most frequent color (r<n/2). We retain the entire B contribution of such colorings, not just a single moment. For any fixed r, and any number q of colors, every corresponding coefficient is a multilinear polynomial of degree <=floor(r/2) in the component-choice bits. Reason: fix the count of every color in each component. All cross arcs contribute a monomial determined solely by these vectors and their ordered component locations. The within-component polynomial is identical for A,B when it contains zero or one rare vertex (two-color score read for that sole rare occurrence). At most floor(r/2) components can contain >=2 rare vertices. Expand the product of the corresponding local polynomials as a polynomial in the bits. Summing all allowed count patterns proves the degree bound.

In particular **for q=3 and r<=4, every such coefficient is invariant under independently swapping the two component choices in ANY mirrored pair (i,k+1-i)**. For r<=3 the polynomial is affine in the bits and reversal of the whole word (all local components self-converse) forces its linear coefficients to be mirror equal.

At r=4, degree two is possible only if the two varying components each contain exactly two rare vertices. If both rare vertices in one component share a color, its local polynomial is a two-color cut read determined by scores. If they have distinct colors but the common color is the lowest or highest, their local color histogram is again determined by the pair's score sum: swapping the two ordered singleton labels pairs the two possible directions of their internal arc. Thus for a nonzero quadratic dependence on two components, each must have count vector (1,3,1) with common color the middle and every other component entirely middle. Two such varying components have identical count vectors, and their cross contribution is symmetric. Their interactions with any middle-only component have the same ascent and descent counts regardless of order: 5 of each. Therefore the quadratic coefficient is the SAME for every unordered pair of component indices. The constant and singleton terms remain mirror equal by global converse. Such a polynomial depends only on the mirrored-pair bit sums and total count, proving the claim.

This gives an exponential obstruction even AFTER keeping the entire two-color polynomial, and the whole three-color near-monochromatic register through radius four. For even k=2m, put one A and one B in each mirrored pair, independently. There are 2^m distinct ordinary tournament classes (the ordered SCC word is intrinsic), or 2^(m-1) even when quotienting by global converse. All have identical H, score, full B(2), and restricted B(3) for r<=4. More generally the register has at most 3^floor(k/2) * 2^[k odd] profiles on the binary words.

The first following radius **can distinguish** these mirrored choices: compare words AABB and ABAB at n=20. Exact enumeration of all three-color assignments with r=2,3,4 gives identical histograms, confirming the proof. At r=5 their coefficients already differ; total degree 81 and ascent exponent 49 (descent32) is 24581 versus 24582. Total degree81 occurs uniquely at unordered positive color class sizes (2,3,15): direct sum-of-squares check. Thus this is an actual difference of B(3), not just an artificially marked projection, and is the first radius of disagreement for this pair. Colorings with one or two colors cannot have total degree81.

For k<=8, a separate census of the first two nontrivial three-color shelves (r=2 and3, with both rare colors present) gives 2,3,6,9,18,27,54,81 profiles. These match the upper profile capacity 3^floor(k/2)*2^[k odd] in this range; no all-k injectivity of the mirror-pair sums is asserted. The first possible interaction between two different local internal structures requires more than one near-monochromatic block. The radius-five split locates that information exactly for the exhibited words.

## Replay recipe

Use upper lex mask convention for five-site controls and the named bit-row convention for A,B. For r<=5 on the n=20 ordered sum, enumerate the rare r-subsets S. For each common color c in {0,1,2}, distribute the two remaining colors over S with both nonempty. Sum ascent/descents using the actual arcs on S and each site's degree to its complement. Outside S all colors equal. This counts exactly once because n-r>r. For r=5, composition 2,3,15 gives total degree81. The same method computes the first two shelves through k=8 without enumerating 3^n assignments. All arithmetic integral.

The distinction between actual class bits, the score multiset, the first arc-gap bank, and the near-monochromatic pair interaction is the exact result. No general determination of H from the full B-polynomial follows.
