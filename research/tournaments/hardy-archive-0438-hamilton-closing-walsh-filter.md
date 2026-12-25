# Hamilton paths versus closing paths: a literal spectral filter

Source [S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) separates H=n C+R, where C counts directed Hamilton cycles without rooting and R counts nonclosing Hamilton paths. This separation has an exact Fourier identity.

On the uniform orientation cube n>=3, set mu=n!/2^(n−1), X=H/mu, Y=2n C/mu, Z=2R/mu=2X−Y. Each has mean one; closure asks for one additional independent arc on a given ordered path. Use signed arc variables and real Walsh expansion.

For a nonempty marked edge set F with e<n edges, X and Y both have zero coefficient unless F is a disjoint union of nontrivial paths of even edge length (plus isolated vertices). For a forest of c nontrivial components with all lengths even, let s_F be the product of the traversal signs of any orientation of each, independent of reversal of an even path. Then

Xhat(F)=s_F 2^c/(n)_e,
Yhat(F)=s_F 2^c/(n−1)_e,
Zhat(F)=((n−2e)/(n−e)) Xhat(F).

Here (a)_e is a falling factorial. To prove the first two, expand each ordered path or cyclic order in arc variables and contract each marked component. The unmarked order has (n−e)! linear choices, or (n−e−1)! cyclic choices and the component orientations are independent. An odd component cancels exactly by reversal. Dividing by total linear or cyclic orders gives the formulas. A proper cycle support cannot occur inside a Hamilton cycle, and a vertex of degree above two cannot occur in either type. The fully spanning unrooted cycle supports e=n are extra Y terms, not forests: if n even each has coefficient s_F·2/(n−1)!, if n odd the two orientations cancel. There are no other terms.

Thus nonclosing paths suppress every Walsh coefficient of degree exactly n/2 when 4 divides n. On degrees e<n/2 their coefficient has the same sign as X, above n/2 the sign reverses. This is an exact signed filter, not an energy analogy or asymptotic. The missing full-cycle register has to be included for Y and Z at even n.

Exhaustive transforms for n3..6 checked 33,860 nonconstant masks. Nonzero full-cycle supports by n were 0,3,0,60 as predicted. At n=5, precisely 64 labeled boards maximize H=15: 40 have nC=15 and 24 have nC=10. Thus H alone cannot detect closure even at a maximum. This finite distinction is independent of the score-based examples.

Compare [Ramanujan's signed-support chart](https://github.com/eliottcassidy2000/math/commit/f883433f9c032531633554cd31deef9d9783a9c1), which retains traversal signs under a support tilt. The same marked forest determines a path coefficient and a cyclic coefficient but with different contraction denominators; summing only support counts would miss the exact sign reversal at the half-degree wall. This does not give a deterministic high-degree Hamilton tail estimate.
