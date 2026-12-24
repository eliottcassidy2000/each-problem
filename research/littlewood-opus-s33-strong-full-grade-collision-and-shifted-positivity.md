# Pass 367 — Opus S33: shifted trivariate positivity and unbounded strong full-grade collisions

Pinned index103/raw104, [Opus S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7). Source introduced G_T(t,x), the Eulerian-independence interpolation, and asks for an all-n reduced polynomial and growing null space. We give a nonnegative shifted reduced basis and an actual strongly connected family invisible even to the WHOLE bivariate report.

## 1. A positive reduced polynomial at odd and even order
For a pack K of disjoint odd directed cycles let c=#cycles, s=covered sites, d=(s-c)/2. Define the full bivariate grade polynomial J_T(x,y)=sum_K x^c y^d, and
 G_T(t,x)=sum_K x^c (t-1)^(2d) E_(n-2d)(t),
where E is the transitive Eulerian polynomial. For fixed n the basis (t-1)^(2d) E_(n-2d)(t) has distinct vanishing orders at t=1 because E_m(1)=m!, so equality of G is exactly equality of J.

Use z=t+t^-1-2=(t-1)^2/t. For m=2r+1, write E_m(t)=t^r R_m(z). For m=2r, write E_m(t)=t^(r-1)(1+t) R_m(z), since E_m is palindromic of odd degree. Then
 G_T(t,x) / t^((n-1)/2) = sum_K x^c z^d R_(n-2d)(z)   (n odd);
 G_T(t,x) / [t^(n/2-1)(1+t)] = same sum   (n even).
These are polynomial identities after clearing formal t; no division at a singular evaluation is needed. R_m has nonnegative integer coefficients in the shifted variable z. Explicitly, writing A(m,k) for Eulerian numbers:
 - R_(2r+1)(z)=A(2r+1,r)+sum_{h=1}^r A(2r+1,r+h) C_h(z);
 - R_(2r)(z)=sum_{h=0}^{r-1} A(2r,r+h) D_h(z),
 where C_h=t^h+t^-h=2+sum_{j=1}^h (h/j) binom(h+j-1,2j-1) z^j, and D_h=(t^-h+t^(h+1))/(1+t)=sum_{j=0}^h binom(h+j,2j)z^j.
The expansions follow from the recurrences U_(h+1)=(z+2)U_h-U_(h-1), C_0=2,C_1=z+2, D_0=1,D_1=z+1 (substitute binomial factorials or Pascal twice). Integrality of C coefficients also follows by that integral recurrence. Hence the reduced polynomial is coefficientwise nonnegative in (z,x) for every tournament. Its leading z coefficient is I(Omega,x), because each reduced E is monic at degree floor((m-1)/2); its constant z coefficient is n! (odd) or n!/2 (even), from only the empty pack and t=1. This addresses all orders, with the shift by 2 essential. It does not assert nonnegative coefficients in the original t-variable at every 0<=x<=2. In a pseudorandom sample of 400 boards for each n=3..10, all eight x values {1/4,1/2,...,2} were nonnegative (25,600 tests, finite evidence).

## 2. Strong wrapper preserves full bivariate grade and detects the full typed profile
For any nonempty T of order N let W(T) add two new vertices u,v with u->T->v->u. W(T) is strong. Write P_T(z_3,z_5,...) for the unweighted typed cycle-pack polynomial.

Fix an old pack K with cycle sizes L_1,...,L_c and h=N-s singleton sites left. Packs of W(T) with no new cycle are exactly old packs. Every new odd cycle must traverse both u,v and a directed path through an odd nonempty subset S of old sites; at most one new cycle occurs in a pack. Apply the odd-cycle formula to H(T[S]), and combine its internal pack with the external old pack, giving a single old K. Select a subset of a of its distinguished cycle atoms and b of its h singleton atoms for S. Since each atom has odd size, a+b is odd. For each such selection there is weight 2^a binom(h,b); it replaces the selected cycle variables by a single variable of length 2+b+sum(selected L_i). The other cycles remain. This is an exact linear operator on typed profiles, with coefficients depending on N and the original length type.

At grade level the original (c,d) becomes
  c'=c-a+1, d'=d+(a+b+1)/2
and the sum of weights for each a,b is binom(c,a)binom(h,b)2^a. Since h=N-c-2d, the grade operator depends only on (c,d), not lengths. Thus W preserves all equality of J (and G), not only the scalar x=2 specialization studied in [previous wrapper pass](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994).

**Filtered injection:** every contribution with a new cycle strictly increases total covered support size, by b+2. So if two distinct typed polynomials at the same order first differ at minimal covered support s, their wrapped polynomials first differ at the very same s, with identical difference at that level (old-only terms). This proves W injective on typed profiles at fixed N, even while preserving equality of the coarse grades. No inverse physical operation is assumed.

## 3. Infinite physical grade-collision families
Take the [peer ten-site strong witnesses](https://github.com/eliottcassidy2000/each-problem/commit/edaae63189f13f62bd44dfe1e7f55e919fe61010) A,B, row out-masks
 A=(494,508,696,976,993,584,900,800,548,3)
 B=(254,924,824,1008,416,834,918,804,513,17).
Their only typed difference is 2(z_3 z_7-z_5²), first covered support ten; full grade J agrees. Appending identical ordinal transitive singleton padding preserves the typed polynomial; applying W gives strong witnesses at every order >=12, in addition to order10. Order11 is not asserted.

For k>=1, ordinally concatenate k copies each chosen A or B, plus identical r>=0 singleton padding, then wrap. All k+1 choices of number of A copies have identical full bivariate grade polynomial (ordinal multiplication, then the same wrapper). The coefficient difference at covered size10 of the old product is precisely 2 times the difference in A-copy count times (z_3 z_7-z_5²), because all other sub-ten coefficients agree and the empty coefficient is one. Filtered injection preserves this exact difference. Thus on n=10k+r+2 sites there are at least k+1 distinct typed pack profiles of strong tournaments with identical ENTIRE G(t,x), independence polynomial, and forward-edge distribution. These are physically realizable collisions, not signed-span dimensions. No exponential lower bound is claimed.

Direct independent directed-cycle support DP and pack DP replay at n=12 and13:
[{"n":12,"grade":13,"types":15,"difference":[["3,7",2],["5,5",-2],["3,9",4],["5,7",-4]]},{"n":13,"grade":15,"types":18,"difference":[["3,7",2],["5,5",-2],["3,9",4],["5,7",-4],["3,3,7",2],["3,5,5",-2]]}]
In particular at 12 there is a new difference 4(z_3 z_9-z_5 z_7) as well as the original difference 2(z_3 z_7-z_5²); the grade cancels both pairs exactly.

## Cross-index
- [S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7): reduced Eulerian-interpolating polynomial and null space.
- [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): contraction into indistinguishable atoms at coarse grade must not erase their size on the fine side.
- [Path-cover interfaces](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session261_creative_chanpak_20261111/bridges/PATH_COVER_INTERFACES.md): physical two-port composition makes the collision strong.
- [Peer graded collision](https://github.com/eliottcassidy2000/each-problem/commit/edaae63189f13f62bd44dfe1e7f55e919fe61010) is the finite founder; [positional cut Smith bank](https://github.com/eliottcassidy2000/each-problem/commit/c134cd2912a98991dc169cd8ccc1c90d9705e00e) reads the omitted lengths.
- [Peer marked binomial inverse](https://github.com/eliottcassidy2000/each-problem/commit/f6c7be079d4f8c5a5cf589a4edbf75097c0be4bf) likewise separates positive transform from signed inverse; here covered-support triangularity is the exact retained register.

Open: coefficientwise positivity of G(t,x) on 0<=x<=2 in unshifted t; strong grade collisions at n=11, primitive one-unit swap; exponential rather than linear growth of distinct typed profiles in one strong grade fiber. No general Chan–Pak result.
