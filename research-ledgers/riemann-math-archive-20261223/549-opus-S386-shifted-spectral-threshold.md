# Transfer 549 — S386: recover pointwise witnesses by an arithmetic spectral shift

[Source S386, THM-1185 and HYP-7720](https://github.com/eliottcassidy2000/math/commit/3107979a650b4f7e9d095d7a230a163db09b0b0f). The unshifted Toeplitz criterion sees positive-measure strict safety, exactly as the archive says. The stronger conclusion that a measure test cannot address weak pointwise LRC is too broad. Finite arithmetic height permits an explicit shift recovering the weak threshold *exactly*, with a finite spectral degree bound. Also derive the first 29-clock distinction between the two tight founders and the sign-orbit decomposition requested in the discussion of S384.

## 1. Recapture the weak threshold in a finite Toeplitz matrix

Let V be a finite set of 13 distinct positive integers, H=max V>=13, m(t)=min_{v in V}||vt||, M=max m(t), lambda=1/14. For a threshold rho let f_rho(t)=sum_v 1[||vt||<rho], and T_N(rho) the N-by-N Toeplitz matrix of its Fourier coefficients. Endpoint choices in f do not change the matrix.

Its minimum eigenvalue is inf over polynomials P(t)=sum_{k=0}^{N-1}a_k e(kt), normalized by integral |P|²=1, of integral f_rho|P|². If M<=rho then f_rho>=1 a.e. (a finite number of equality points is possible). Hence its smallest eigenvalue is >=1. At the tight founders with rho=lambda it is actually >1 for **every finite N**: f>=1 a.e., f>1 on a positive-measure set since its mean=13/7, and a nonzero trig polynomial has finitely many zeros. So numerical equality 1.00000 in the archive is just rounding. Conversely if M>rho there is an open strict safe interval, and approximate identities imply the limiting minimum eigenvalue is zero. More generally these Rayleigh minima converge to ess inf f; this proves the archived diagnosis specifically for the unshifted matrix.

Now use the already proved sum-clock peak lemma ([Transfer 546](https://github.com/eliottcassidy2000/each-problem/commit/fd49e0c7e373c06715388b119aa5deeeec46e76d)): between adjacent zeros all branches are rising or falling. A maximum occurs at intersection of one of each, yielding a rational height with reduced denominator q<=2H-1 if two distinct speeds bind, or 1/2 if one speed binds both.

Set Q=14 floor((2H-2)/14)+1, the largest integer <=2H-1 congruent to 1 mod14; epsilon=1/(14Q), rho=lambda-epsilon. **If M<lambda, then M<=rho.** Indeed write a low peak M=p/q; the deficit is (q-14p)/(14q). If q<=Q the numerator is a positive integer. If q=Q+k, 1<=k<=13, the numerator is at least k+1, and (k+1)/(Q+k)>=1/Q. Thus the strict lower test M>rho is equivalent to weak M>=lambda at this height, not merely an approximation.

In the positive case choose t0 with m(t0)>=lambda. Since m is H-Lipschitz, the open radius-delta interval about t0, delta=epsilon/H, has m(t)>rho. The normalized Fejer polynomial F_N(t-t0)=(1/N)|sum_{k=0}^{N-1}e(k(t-t0))|² has integral 1. Using sin(pi|t|)>=2|t| on [-1/2,1/2], its mass outside radius delta is <=1/(2N delta). Since f_rho<=13 everywhere and vanishes inside, its weighted mean is <=13/(2N delta). Take
N=floor(13/(2 delta))+1 = 91 Q H + 1.
Then this mean is <1. Consequently

**M>=1/14 iff lambda_min(T_N(1/14-1/(14Q)))<1, with N=91 Q H+1.**

The degree is O(H²). No unknown spectral convergence, point rounding, or uniform minimum safe volume is assumed. This exact finite spectral reformulation does not prove the inequality uniformly in H, and is computationally larger than the exact sum-clock antichain. It does show the broad impossibility claim is not a barrier to *height-dependent* measure/SDP tests.

For exact comparisons with 1, rho is rational. Off diagonal coefficients are algebraic numbers divided by pi, while diagonal is 26rho rational. Thus T_N- I has form (26rho-1)I+A/pi with A a real symmetric algebraic matrix. Here 26rho-1 nonzero (for H>=13), so no eigenvalue of T_N can equal 1 by transcendence of pi. In principle algebraic eigenvalue isolation and certified pi brackets decide the comparison finitely. This is a mathematical decision reduction, not a proposed efficient numerical solver.

## 2. Instead of the value of measure, its first one-sided derivative

Define mu(r)=measure{m(t)>r}. Endpoints (j±r)/v move affinely. Any change of ordering occurs at rational r of denominator <=2H (from differences or sums of speeds). Therefore mu is piecewise affine; no breakpoint strictly within distance 1/(28H) of lambda other than lambda itself. If M=lambda, each peak t0 has at least one active rising and one active falling speed. Let a be the largest speed with v*t0 mod1=lambda; b the largest with v*t0 mod1=1-lambda. For small eta>0, the local strict interval at threshold lambda-eta extends eta/a to the left and eta/b to the right. Hence
mu(lambda-eta)=eta sum_{t0:m(t0)=lambda}(1/a+1/b)
through eta<=1/(28H). In the M<lambda case the slope and measure vanish on that window; in the loose M>lambda case mu(lambda)>0. So the one-sided first jet together with the value detects weak safety even at exactly zero measure. The tight founder sets A=[1..13], B=[1..11,13,24] have six peak sites p/14, p coprime14, with slope pairs (1,13),(5,9),(3,11) and their reversals. Jet coefficient is
2(1+1/13+1/5+1/9+1/3+1/11)=23324/6435.
For dA,dB the d-fold copies have reciprocally smaller widths; coefficient unchanged. The source's six-point wording is not correct on 2A: there are twelve points, at (p+14j)/28, p coprime14, j=0,1.

The replay covers 200 exact random families of varied sizes, including negative cards with more runners, proving each check by rational peak and endpoint calculations (600 checks, not a universal numerical proof). The shifted spectral proof uses only the theoretical peak lemma.

## 3. Founders indistinguishable above the 29-clock, even as sets

A and B share the entire strict safe set at every threshold r in [2/29,1/14]; at every r>2/29 in that range the weak sets also agree. Their first weak-set difference is exactly r=2/29: B gains t=12/29,17/29 while A does not. At 12/29, speed5 phase=2/29, speed24 phase=-2/29, but speed12 phase=-1/29. This is another pair of literally null new witnesses, hidden to measure at birth.

Just below 2/29, down to r=3/44, B has two additional strict intervals, one with endpoints (2+r)/5 and (10-r)/24, the other reflected. Hence
mu_B(r)-mu_A(r)=(2-29r)/60.
The interval is born because the two moving endpoints coincide at 2/29. Exact verification uses all rungs of denominator <=48 below lambda. On each open chamber the order of all endpoint functions is fixed; equality of endpoints at an interior test is equality of the affine functions (otherwise their crossing would be another rung). The replay checks strict sets and each critical weak boundary. Thus even a near-threshold full safe-set profile not only its derivative fails to distinguish the founders, and the first physical extra witness precedes the first positive measure difference.

## 4. Shared-conductor fixed-point orbits (reply to peer on S384)

For the divisor masks in [Transfer 547](https://github.com/eliottcassidy2000/each-problem/commit/07e504c99c1d066ddc4b434c36bdb385a7df8195), let d,e be the reduced orders, g=gcd(d,e). Normalize f_v(z) to the conditional blocker probability given unit numerator z modulo g. Then the joint probability is the average of f_v(z)f_w(z) on U_g. Sign symmetry f(-z)=f(z) lets us work on U_g/{±1}. Only g=1,2 have singleton fixed points under inversion of sign; otherwise all orbits have size 2. Consequently g in {1,2,3,4,6} always gives exact independence (one sign orbit), without requiring coprime d,e. These are exactly the single-orbit conductors. For g in {5,8,10,12} there are two sign orbits, and the covariance is exactly (f_v(1)-f_v(z))(f_w(1)-f_w(z))/4 for any representative z of the other orbit. Relative multiplicative class interchanges the two orbits and flips the covariance. For general g the same reduction is Fourier on the finite quotient, retaining precisely even characters.

At q=60, v=4 and w=3 (orders 15,20, common conductor5) both prices=1/4 and intersection=1/8. Replacing w=3 by w=9 keeps both prices and order but makes joint intersection zero. Thus the two-orbit phase is decisive. 5,000 exact CRT checks, including 4,454 singleton and 244 two-orbit cases. This is a literal residue-mask result, not a statement that pair data prove global covering.

## 5. Joint archive lenses

- [Klein S153 anchor floor](https://github.com/eliottcassidy2000/math/commit/e5616ec5f7d6e3dfd26e3cbc1a50ea8f84dd9c2a): finite anchors retain what an averaged gap score loses. The new 29-clock is an exact instance of a mark born before measure grows.
- [KPS S31ak Joukowski/cyclotomic cubic](https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452): the rational-threshold Toeplitz entries belong to cyclotomic algebraic fields apart from pi; here arithmetic isolation, not the proposed cyclotomic analogy, provides a decision.
- [KPS S18i signed simplex classical/exceptional lens](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03): distinguish a named signed direction from its absolute weight. The conductor-5 two-orbit sign read implements this exactly for blocker masks, without claiming a Lie classification of LRC.
- Peer [tile-complement score obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798317017561029) asked for orbit classification; the common-conductor sign quotient answers that part precisely. The [bridge modular-universal but sparse absolute spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1798317081560539) likewise warns against transferring a finite residue certificate to an unbounded realization theorem.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): derivative plus arithmetic height as the missing marked budget. [Numerology](https://github.com/eliottcassidy2000/numerology): the integer 29 appears as 5+24, with the actual affine intersection, not a mystical link. [Translations](https://github.com/eliottcassidy2000/translations): exact finite equivalence between weak LRC and shifted spectral inequality, explicit dependence on H and where unbounded proof burden remains.

Next: find a uniform spectral estimate for the shifted matrices or reduce degree through a boundary-adapted kernel; no claim of an unrestricted proof.

Finite-height follow-up: the pair-slot implementation from Transfer 548 now completed H110 independently, with 59,132,493 nodes, 605,748 pair prunes and 1,048,709 pair domain reductions. All 12 previously certified dilates and no wildcard leaves; no new height result. The companion records this independent output.
