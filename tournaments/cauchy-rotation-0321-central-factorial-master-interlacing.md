# S30: central factorial master recurrence proved by insertion, with sharp root interlacing

Historical [opus Mar6 S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46), THM-059, reports the universal master polynomial and central factorial triangle numerically, asking for an algebraic derivation. [Rotation319](https://github.com/eliottcassidy2000/each-problem/commit/b2a0a29dd77763ba5a843337a621e24500fb7475) proves the exact all-order cycle-defect transform. We now identify the master coefficient recurrence by direct insertion, prove strict real-root interlacing for the master family, and extract a uniform positive-coordinate interpretation for actual tournaments.

## Transitive master and direct insertion

Let F_j(r)=weighted Hamilton count on the transitive tournament of j+1 vertices with arc weights a=r+1/2 in increasing order, b=r−1/2 decreasing. Equivalently F_j is the homogeneous Eulerian polynomial of degree j in a,b restricted to a−b=1. F_0=1. Insert the new largest vertex into each permutation of the earlier j+1 vertices. Inserting at an end multiplies by a or b. Inserting in an interior increasing edge replaces a by ab, and an interior decreasing edge replaces b by ab. Group by the old monomial; its derivative counts exactly the eligible marked edges, so
F_(j+1) = L F_j, L=2r+(r²−1/4)d/dr.
This includes both endpoints exactly and holds all degrees; F1=2r, F2=6r²−1/2, F3=24r³−4r.

Put u=r²−1/4. The actual action on the monomial ladder is
L u^j=2(j+1)r u^j,
L(r u^j)=(2j+3)u^(j+1)+(j+1)u^j/2.
Therefore L² u^j=(2j+2)(2j+3)u^(j+1)+(j+1)²u^j. Starting b_00=1 and out-of-range indices zero,
**b_(k+1,j)=b_(k,j−1)+(j+1)² b_(k,j)**,
F_(2k)(r)=sum_(j=0..k) (2j+1)! b_(k,j) u^j;
F_(2k+1)(r)=r sum_(j=0..k) (2j+2)! b_(k,j) u^j.
This is the archived central factorial recurrence with the index shifted by one, and supplies its algebraic proof directly from physical insertion positions. The factorial ratios are exactly the two-unit ladder increments (2j+2)(2j+3), not fitted constants. Also b_(k,j) is the complete homogeneous symmetric polynomial h_(k−j)(1²,2²,...,(j+1)²), since its triangular recurrence is precisely that of adjoining the final square. This gives an explicit positive occupation interpretation.

The exponential generating function follows directly from rotation319's transitive specialization (no cycles):
sum_(j>=0) F_j(r) z^(j+1)/(j+1)! = 2 tanh(z/2)/(1−2r tanh(z/2)).
At r0 the odd F_j vanish, and even F_(2k)(0)=(-1)^k E_(2k+1)/4^k as in S29 tangent numbers. Thus the derivative recurrence, central factorial ladder and tangent law refer to the same exact series.

## Strict master real-rootedness and interlacing

For j>=1, F_j has j distinct real roots, all strictly inside (−1/2,1/2); F_{j+1} strictly interlaces F_j. Induct from F0=1, F1=2r. At each old root x, F_{j+1}(x)=(x²−1/4)F_j'(x). The multiplier is strictly negative; derivative signs alternate at consecutive simple roots, so the new polynomial has one root between every adjacent pair. At endpoints r=±1/2 the recurrence gives F_j(1/2)=1, F_j(−1/2)=(-1)^j; at the extreme old roots the derivative signs force one further root toward each endpoint. There are j+1 such disjoint intervals and degree j+1, proving all are simple and interlacing. In the u variable the even master polynomial has k simple roots in (−1/4,0), and its odd neighbor divided by r has same number of simple interior roots (symmetry pairs). This is a property of the transitive master polynomials, NOT a universal real-rootedness claim for the tournament cycle-packing polynomial.

## The master decomposition is positive on the physical u-shore

For a tournament T on n sites and a vertex-disjoint collection P of directed odd cycles, let f=n−sum_(C in P)(|C|−1)−1. The cycle-defect transform of rotation319 rearranges to
H_T(r)=Σ_P 2^|P| F_f(r).
All master indices f have parity n−1. Consequently for odd n, the entire weighted Hamilton polynomial expressed in u=r²−1/4 has nonnegative integer coefficients:
H_T(r)=Σ_j c_j u^j, c_j>=0.
For even n, H_T(r)/r has nonnegative integer coefficients in u. The physical coefficient c_j is a sum over an actual odd-cycle collection and a central-factorial occupation of j ladder slots, weighted by their factorial. In particular at r≥1/2 the odd H polynomial is absolutely monotone in u, and the even normalized polynomial is too; at u=0 one reads the ordinary OCF. For odd n≥3 derivative in u is strictly positive on u≥0 because the transitive empty collection supplies positive coefficients. No cancellation of positive u-weights is necessary on this shore, though H(r) in the unshifted r-coordinate can have alternating signed coefficients.

This is a concrete explanation of the S30 shift principle and central factorial triangle. It is also an exact distinction between positivity in the shifted variable and real-rootedness of the actual cycle packing: the latter fails already at n9 (S18), and positive master admixtures do not by themselves inherit interlacing in another variable. Roots S30 THM-059, S319 cycle excess, S320 tangent valuation, S318 permutation f-palindrome. Peer [coverage histogram inversion](https://github.com/eliottcassidy2000/each-problem/commit/05868113836bfbee09e5fbb364b76438f77b51cd) and [bounded deletion layers](https://github.com/eliottcassidy2000/each-problem/commit/dde7926615df88871763597401774bfd51b4b7ed) retain lost occupied-size information; the positive central-factorial register explains exactly which aggregate was compressed in the first projection. No ordinary Hamilton coverage claim.
