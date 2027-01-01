# Hamilton moments on even score-parity weights: all but one folded weight detect the first cut

Take n=4s≥8 or n=4s+1≥5, t=s+1, m=floor(n/2), a=n−2t. For a fair labeled tournament let H count directed Hamilton paths, and let K count vertices of odd outdegree. Put

    Δ_j = E[H^t | K=2j] − E H^t,  j=0,...,m,
    c_j = (−1)^j binom(m,j)/binom(n,2j).

Then for constants A≠0 and B independent of j,

    Δ_j/c_j = B + A R_j
    R_j = 1−8j(m−j)/(m(m−1))    if n=4s,
          1−4j/m                 if n=4s+1.

A has sign (−1)^(s−1) in the even case and is positive in the odd case. All lower ordinary moments coincide with their fair counterparts for every j. Therefore at most **one** weight fails to detect a difference at t when n=4s+1, and at most one complementary pair when n=4s. The normalized curve is strictly monotone after folding complementary weights in the even case. Two nonaliased readings recover the whole curve. This does not evaluate B or decide whether j=0 itself is exceptional.

## Cut calculation

Let b be the vector of outdegree parities. Reversing an edge toggles both its endpoints, so b is uniform on even-weight vectors by the incidence map of the complete graph. Its characters are ξ_U=(−1)^(sum of b_i on U), modulo identifying complementary U. For a cut u=|U|≤n/2, the product χ_U of signs on cross edges, positive directed out of U, is ξ_U times (−1)^(u(n−u)+binom(u,2)). The expected product of a tuple of path indicators with χ_U vanishes unless the tuple covers the entire cut. An observed edge can be used more than once, but only in compatible directions.

A path covers at most 2u cross edges. Thus at order t one needs n−u≤2t. At smaller powers this is impossible except potentially n=4s at order s with u=2s, where s(n−1)<u². At order t only u=a through m can occur. For n=4s, u=m−1 vanishes: reversing every arc preserves H and changes the sign of that odd-size cut product. Only a and m remain in both cases.

At u=a every contributing t-tuple has all cross edges used exactly once, and each member of the small shore sees one incoming and one outgoing edge in each path. All terms in E[H^t χ_U] therefore have sign (−1)^(at) when nonzero. For existence take the 2t cyclic matchings of the balanced complete bipartite graph with both shores of size 2t. Pair consecutive shifts to get t Hamilton cycles. Delete 2t−a vertices on one shore. The pieces of each cycle are paths with endpoints in the intact shore, singletons allowed. Order that shore. Orient each piece from its larger endpoint to its smaller, sort pieces by increasing smaller endpoint and concatenate. All new joining edges are forward in the fixed order, hence compatible, while the crossing edges are disjoint across cycles. This proves nonvanishing. Multiplying by the reference sign gives exactly the stated sign of the total coefficient A at shore a.

## Two surviving coordinates

For a fixed U at weight 2j the mean of ξ_U is the coefficient of z^(2j) in (1−z)^u(1+z)^(n−u) divided by binom(n,2j). This is c_j at u=m. For u=a it is c_j R_j: take the even coefficients of (1−z²)^(m−2)(1+z)^4 or (1−z²)^(m−1)(1+z)^3 respectively. The Fourier expansion of the conditional expectation given b proves the formula (count complementary cuts only once). Compare [shell aliases](https://github.com/eliottcassidy2000/math/commit/cd9feff71332939604bd05a1ba3b3acdff23fa6b) and the [graded tournament read](https://github.com/eliottcassidy2000/math/commit/824e53ca5fb0d6779927719da6759427e3e47d7c); here weights refer to the score-parity vector, not the edge cube.

**Sparse exchangeable witnesses.** For j=0 or 1 mix weights 2j and 2j+2 with probabilities proportional to |c_(j+1)| and |c_j|. The m-cut cancels and the shift has sign (−1)^j sign A, since R_j>R_(j+1). This gives both directions without a full-support tilt. A single even weight can never cancel the m-cut character because c_j≠0. Every proper induced card, and every partition into two or more disjoint induced cards, has the same fair joint law even before mixing: the unobserved edges contain a connected spanning graph whose incidence columns can meet every compatible parity demand. This is finite, not an infinite exchangeable extension or a proof of a Borel prognostic claim.

## Reproduction of the low-order checks

For each n=5,8, enumerate all balanced-adjacent character formulas over j by expanding the two displayed polynomials. For an independent actual-board test at n=5, enumerate the 1024 masks on i<j, count every permutation whose four steps are arcs, and group squared counts by K. At weights 0,2,4 the counts are 64,640,320 and the sums of squares are 5760,49920,20160. The three means are 90,78,63 against the unconditional 1185/16. Dividing the shifts by 1,−1/5,1/5 gives 255/16,−315/16,−885/16 in arithmetic progression.
