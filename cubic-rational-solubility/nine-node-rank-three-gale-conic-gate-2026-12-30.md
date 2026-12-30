# Nine singular sites in P^5: simple Gale plane, conic criterion, rational residual

Work over a characteristic-zero field k, with finite ambient geometric singular locus. Let a Galois-transitive nine-site orbit Z span a rational P^5 in a cubic X.

**Theorem.** The rank-three dual matroid of Z is simple; no Gale line contains four or more sites. If the nine Gale points lie on a conic, X has a k-point by a bounded construction. The conic condition is testable by six-column quadratic evaluation rank. This is a sufficient sector, not a classification of all nine-node fourfolds.

## The two finite-incidence constraints

After a splitting field, write V for a six-by-nine matrix of nonzero lifts v_i of the sites, and let W=ker V be the three-dimensional relation space. Gale columns are the coordinate functionals W→kbar indexed by i. Their projective span has rank three. Transitivity and rank three exclude loops, and every class of proportional columns has size b dividing 9. The only possibilities are 1 or 3 (rank excludes 9).

If b=3, write the three class functionals as l_j, and the row at index i in class j as a_i l_j. The three l_j are independent. Choose w∈W with l_1(w)=1 and l_2(w)=l_3(w)=0. Then Σ_(i in class 1) a_i v_i=0. The three distinct singular sites in that class would be collinear. This is impossible: along their line every partial quadratic of the actual cubic would vanish identically, contradicting isolation. Hence b=1.

Suppose a Gale line has s≥4 sites. Let T be the maximum such size. The complement dual rank formula r_V(A)=|A|−3+r_G(E\A) shows that a six-site Gale line would force the complementary three original sites to have rank at most two. (The same logic applies if the line has more than six sites.) Thus T≤5. Distinct maximal T-site Gale lines share at most one marked site. By Galois transitivity every site belongs to the same number of such lines, so their number B is a positive multiple of 9/gcd(9,T)=9 for T=4 or 5. But B*binom(T,2)≤binom(9,2)=36, giving B≤6 or 3 respectively. Contradiction.

Consequently every five original columns are independent; a six-column dependence occurs exactly when its complementary three dual points are collinear. This follows directly from the rank formula. The rank-three plane register thus reduces every nongeneral-position defect to actual named triples.

## Conic case: recover the quintic without a guessed parametrization

If a nonzero conic contains the nine Gale sites, it cannot be degenerate because a union of two lines contains at most six of them. It is smooth. Over an algebraic closure change the Gale basis and choose a conic parameter so the nine columns are λ_i(1,t_i,t_i²) with pairwise distinct finite t_i and nonzero λ_i. Put P(T)=Π_i(T−t_i). The rows of the matrix
    M_(j,i)=t_i^j/(λ_i P'(t_i)),     j=0,...,5
annihilate the three rows of the Gale relation chart. Indeed Σ_i t_i^r/P'(t_i)=0 for 0≤r≤7, by extracting the top coefficient of the Lagrange interpolation formula for T^r. The six rows have rank six by Vandermonde. Hence their row space equals the row space of V, and the original nine sites lie on a rational normal quintic C.

The curve is unique because every eight are in linear general position (a smooth conic has no three collinear, so the dual rank test gives the assertion), and eight in P^5 determine a unique rational normal quintic. Thus C is Galois invariant, even if the Gale conic initially has no marked rational parameter. By degree, C⊂X: nine double contacts exceed 15. Choose a rational quadric through all nine but not containing C. Its existence follows from dim I_Z(2)≥21−9=12>10=dim I_C(2). Its intersection divisor with C has degree ten; subtract the nine named reduced sites, leaving exactly one rational point. In particular the descent does not require splitting the Gale conic in advance.

For Q and isolated singular scheme all arithmetic is PR: bounded elimination, fixed-degree splitting and linear coordinate descent as in the [eight-orbit compiler](https://github.com/eliottcassidy2000/each-problem/commit/7308b7331eed75345cf2a3a0c4061732c12ffffe), followed by marked Artin-length subtraction. The finite evaluation test for the conic is invariant under rescaling columns or changing relation basis.

## Scope and connections

This closes a nine-orbit subcase only. If the dual points are not conconic the residual argument is absent; the dual collinear-triple hyperedges are the correct obstruction register for the next test.

Three archive lenses: [five-site rank and simplex incidence](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [single-seam cyclic pivot](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Here the Vandermonde rows directly reconstruct the original projective chart; the transitive degree constraint excludes large dual lines before any polynomial computation. It extends the peer's rank-two Gale register to rank three and retains the named complementary triples.
