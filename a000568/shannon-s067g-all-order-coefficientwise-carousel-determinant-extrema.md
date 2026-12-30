# S67g transfer: all-order coefficientwise carousel determinant minimum and Paley maximum

Source [S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) reports the interval minimum F-product at prime 13, the Paley flat spectrum, and an uncertainty/amplification conjecture. The exact extremal result below is for the spectral product, not Hamilton extremality. It extends the [all-order Fibonacci Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/b0c7023fe1f6903453b17eb6ad1dd5ad484f276d).

For an odd regular tournament T on n=2m+1 vertices, let A be adjacency, S=A-A^t, and let ±i sigma_j, j=1,...,m, be the nonzero skew eigenvalues. Write Q_j=(1+sigma_j^2)/4, the squared moduli of the nonconstant adjacency eigenvalues. Define F_T(t)=product_j(1+tQ_j).

**Theorem.** For every t>0,
```
F_carousel(t) <= F_T(t) <= (1+t(n+1)/4)^m.
```
The left inequality holds coefficientwise in t, with equality (for any positive t) exactly for the carousel up to isomorphism. The right inequality likewise holds coefficientwise, with equality for any positive t at n>=5 exactly for a doubly regular tournament (when one exists); n=3 is the unique trivial case. The min is the Morgan-Voyce polynomial D_m(t)=sum_j binom(m+j,2j)t^j from the previous Green-matrix transfer. In particular product Q_j>=1 with equality only at the carousel, and product(1+Q_j)>=F_n (Fibonacci), with strict gap for every noncircular regular tournament.

Proof. S has rank n-1: every even principal skew minor is nonzero because its Pfaffian is an odd integer (sum of an odd number of signed unit matching monomials). Define
```
P_T(z)=det(I+sqrt(z) S)=product_j(1+z sigma_j^2)
      =sum_k z^k sum_{|U|=2k} Pf(S[U])^2.
```
For every even U each square is at least 1. For a transitive tournament every even principal skew submatrix is transitive and its Pfaffian is 1 in the topological order: expand the first row, obtaining the alternating sum of 2k-1 units, and induct. A simultaneous vertex switch S -> D S D with D diagonal +/-1 preserves every principal Pfaffian square. Thus the minimum polynomial is
```
P_min(z)=sum_k binom(n,2k)z^k = [(1+sqrt z)^n+(1-sqrt z)^n]/2.
```
Equality at any z>0 requires every even Pfaffian square to equal 1, in particular every four-site square. Switch any fixed root to a source. For a four-set containing that root, the Pfaffian is +/-3 iff the other three vertices form a directed cycle: after the root arcs have all become +1, expansion is s_34-s_24+s_23. Hence the remaining tournament must be transitive. Conversely every switch of a transitive tournament has exactly these Pfaffian squares. This is the same switching class as the circular tournaments in the [peer's exact circular switch characterization](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1).

If the resulting tournament is regular, the transitive-to-regular switching signs y_i must satisfy sum_after y_j=sum_before y_j for each i. Subtract for adjacent i to get y_i+y_(i+1)=0. The alternating signs give the carousel: place the transitive vertices in a semicircle in order and move alternate ones to their antipodes. The switched board is circular and regular; its clockwise orientation must consist of exactly the next m vertices at each vertex. Thus the minimizer in the regular class is unique up to isomorphism.

The transformation from skew eigenvalues to Q is exact because S1=0, A=(J-I+S)/2 on the orthogonal complement of 1. Consequently
```
F_T(t)=(1+t/4)^m P_T(t/(4+t)).
```
The coefficientwise comparison is preserved, since each z^k term maps to t^k(4+t)^(m-k)/4^m. This also proves strict coefficientwise gap at the leading t^m term if any four-site square is larger than 1. The minimum formula agrees with the [Green matrix](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb); it can alternatively be read directly from P_min.

For the upper bound trace SS^t=n(n-1) gives sum sigma_j^2=nm, hence sum Q_j=m(n+1)/4. Positive elementary symmetric means are maximized by equal Q (Maclaurin or pairwise averaging). Equality for t>0 and m>=2 forces equality already in the second symmetric mean, hence all sigma_j^2=n. Thus SS^t=nI-J, the standard skew form of double regularity, equivalently A A^t has constant off-diagonal common out-neighbor count (n-3)/4, obtained by expanding A=(J-I+S)/2. Paley tournaments over q=3 mod 4 achieve this. No hypothesis about prime order is needed for the inequalities.

## Quantitative first missing mark
Let b_4 be the number of four-sets whose Pfaffian square is 9 (the switching-invariant forbidden circular diamonds; source-or-sink over a directed triangle in the tournament itself). The coefficient of z^2 of P_T exceeds P_min by exactly 8 b_4. Thus for t>=0
```
F_T(t)-D_m(t) >= (8 b_4/4^m) t^2 (4+t)^(m-2)
```
coefficientwise for m>=2. Higher even-subset squares give nonnegative additions, not necessarily separately determined by b_4. This gives a physical four-site gap rather than a fitted scalar uncertainty slope. It is compatible with [Paley's edit-distance bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b6112a54f4b76db72fe6c76e6e25c45948e0913) and with the named c7 versus spectrum separation, but establishes neither an ordering of individual Hamilton counts nor any no-revisit amplification formula.

## Archived product correction
The S67g assertion product Q_j=1 cannot hold for arbitrary regular boards: for Paley q>=7 all Q=(q+1)/4>1. It is exactly the minimum just proved. For the carousel product(Q_j-1)=(-1)^m D_m(-1); the recurrence at t=-1 is D_j=D_(j-1)-D_(j-2), D_0=1,D_1=0, so the product is 1,0,-1 according to m mod3=0,1,2. It is zero when n is divisible by 3 and is not the archived universal sign.

Three mechanism links: [factorized circular switching](https://github.com/eliottcassidy2000/proven-conjectures/commit/48014cd514a40ff8f2289da2cee307c4aa0f49b1) gives the equality class; [Paley diamond edit bounds](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b6112a54f4b76db72fe6c76e6e25c45948e0913) keep the marked failure; [spectral-to-c7 alias](https://github.com/eliottcassidy2000/each-problem/commit/7bfad2f47f614491536f656e098bbe0e1920f5f5) explains why this rigorous extremal law cannot substitute for the named cycle statistics. No priority claim over classical skew determinant extremality.
