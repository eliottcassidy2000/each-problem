# Transfer 3405 — codimension safe-torus theorem, seven independent short resonances necessary

Archive source: actual [kind-pasteur:2026-07-05:S1, SESSION-LOG lines28210 onward](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28210-L28229). Its reciprocal spread witness and peeled-base bound give partial constraints on the tight 12-speed locus, but not rigidity. This session adds a relation-rank necessary condition, answering [Erdos's rank-two question / S28 proof](https://github.com/eliottcassidy2000/each-problem/commit/1c6cf82df81aa856e9205a2f0cc7fc528ffd556f) much beyond rank two.

## 1. Conditional Haar projection lemma

Let H be a connected subtorus of T^r, codimension k, dimension d=r-k>=1, and no coordinate character identically zero on H. For 0<h<1/2 put b=2h, L=1-b, I=[h,1-h]. Choose d coordinate characters whose restrictions are Q-linearly independent; they give a finite covering pi:H->T^d. Denote their values x. The projected Haar is Lebesgue, and the conditional measure on each fiber is the uniform measure on a finite kernel coset.

Every remaining coordinate y has, conditional on x, q equally spaced possible values of equal weight, for some positive q (the order of its character on ker pi). There is a nonzero integer vector ell in Z^d with

    q y = ell dot x (mod 1).

Indeed q times the coordinate character vanishes on the kernel so descends to a character of T^d. The descended character is nonzero: otherwise connectedness would force y identically zero. Let g_q(z) be the fraction of the q solutions of q y=z that have ||y||<h; it is 1-periodic, between zero and one, and has mean b.

Condition on all free x in I. For each remaining coordinate choose any i with ell_i !=0. For any fixed other x, averaging g_q(ell dot x) over the WHOLE x_i circle gives b by the integer covering map. Restricting to I of length L costs at most 1/L by nonnegativity. Thus

    Pr(||y||<h | x in I^d) <= b/L.

Union bounding only the k dependent coordinates gives the unconditional uniform lower bound

    Haar_H(all r safe) >= L^(d-1)(1-(k+1)b).

Each individual coordinate is Haar-uniform, so replacing weak by strict inequalities has no effect on this measure. In particular codimension two always clears 1/6 by compactness, not merely 1/14. The bound is positive whenever h<1/[2(k+1)].

## 2. Strict endpoint extension, uniformly over all relation heights

For fixed r and h<=1/4, the conditional upper b/L can in fact be improved by some uniform eta(r,h)>0 for every nonzero dependent coordinate. Proof:

* Large q: any fiber has at most bq+1 bad roots, so its fraction <=b+1/q. This is separated from b/L as q tends to infinity.
* Large max|ell_i|=m: choose such an i, integrate over its permitted interval after changing variables by multiplying m. Full periods give b, and the one partial period is bounded by one, whence the conditional bad probability is <=b+1/(mL). Again this is separated from b/L for large m.
* Only finitely many (d,q,ell) remain because d<=r, q and all coefficients are bounded. For each, the inequality is STRICT, as follows. In the proof of b/L, the discarded region x_i outside I, all other x in I, has a positive integral of g_q. It suffices to find an open set there with ||ell dot x||<qh, since then one of the q roots is bad. If the other coefficients are zero, take x_i near zero. If their total absolute value is >=2 and h<1/4, the linear image of their open I-box has length >=2L>1, so contains an integer in its interior: take x_i near zero. At h=1/4 length may equal one, in which case choose their sum sufficiently close to an integer and make a small opposite-signed x_i displacement. Finally if exactly one other coefficient is +1 or -1, choose that coordinate just above h (or reflected), and choose x_i of the opposite sign with |ell_i x_i| near h/2. Then the total phase lies strictly within (-h,h), with x_i outside I and the other coordinate inside. All cases have a positive-volume open neighborhood. Hence the omitted integral is positive. Taking the minimum of the finitely many positive improvements and the large-q/large-m improvements gives eta>0.

Therefore for any fixed K>=1 and r>K, at h0=1/[2(K+1)] every connected H of codimension k<=K with all coordinates nonzero has uniformly positive Haar mass of strict h0-safe points. For k=K the preceding union bound gains k eta, and lower k already had positive slack. The full torus k=0 is immediate. Since each coordinate individually has uniform Haar, increasing h0 by delta loses at most 2r delta of total Haar mass. Consequently there is delta(r,K)>0 such that ALL these H have positive Haar mass of h0+delta-safe points. This resolves the strict endpoint issue as well as all interior values, independent of the sizes of the relation coefficients. Constants are effective (one can integrate finitely many piecewise-linear clipped rational charts), though no efficient numerical delta is claimed here.

## 3. Seven short relations required at 1/14

At r=13, K=6 gives h0=1/14. Pick a fixed h1>h0 using the uniform step above. Choose a continuous nonnegative test f on T^r supported in the strict h0-safe region, equal to one on the h1-safe region and <=1 everywhere. For example take a product of piecewise-linear one-coordinate cutoffs. The Haar integral of f over every eligible H is uniformly >=c>0. By trigonometric approximation take a real trigonometric polynomial F with uniform error <c/4 and finite max frequency D=D(r,K,h0). This approximation is independent of H (or the explicit earlier powered Fejer kernel can be used with a uniform witness margin). 

For large prime p and zero-free v in (F_p^*)^r, let L0 be the Q-span of all integer m with ||m||_infty<=D and m dot v=0 mod p. If rank k<=K, choose independent short generators m1,...,mk. A nonzero k-by-k minor Delta has |Delta|<=k!D^k. For every integer m in L0, Cramer's rule gives Delta*m in the integer span of the chosen generators. For p>|Delta|, every such m is also a modular relation, including primitive saturation; conversely every short modular relation lies in L0 by definition. If e_i belonged to L0 then v_i would vanish mod p, impossible.

Let H be the annihilator of L0 intersect Z^r, a connected codimension-k torus, with no zero coordinate. The additive cyclic grid {a v/p:0<=a<p} and H have exactly the same integrals of EVERY Fourier character in the bank [-D,D]^r: integral equals one for vanishing characters and zero otherwise. Hence their F averages agree. The grid average of f is >=int_H f-c/2>0. Some actual numerator a/p is strictly h0-safe (nonzero a because f(0)=0).

Contrapositive: for all sufficiently large primes, every zero-free bad 13-tuple at h=1/14 has at least SEVEN independent bounded short relations. A fixed independent seven-vector bank has rank seven mod p once p>7!D^7. Finite choices of such banks give the unconditional estimate

    #zero-free bad tuples <= C p^(13-7).

Thus full bad fraction = 1-(1-1/p)^13+O(p^-7), and zero-free fraction O(p^-7). In complete CRT boxes this improves the exponent on the product of the named bad primes to 7 (up to the same subpolynomial constant-factor overhead as Erdos's proof). This is a density statement, not a lower bound on the minimal height of an exceptional individual tuple. For exact integer speeds, if the span of actual relations in this finite bank has rank<=K, the identical Fourier comparison on the actual one-parameter subgroup gives a strict witness too. In the source's r=12 tight/gap problem, take K=5, h=2/25<1/12 =1/[2(K+1)]. Every tuple without a strict 2/25 witness therefore has SIX independent bounded short EXACT relations. This supplements the source's height/spread constraints, but does not dispose of the high-relation-rank structured cases.

## 4. Scope and roots

The argument uses independent coordinate characters and uniform finite fibers, not independent runners. It neither invokes LRC for another dimension nor assumes a high-dimensional torus is independent. A physically short coefficient bank can be full rank even when no Schur relation is present. The connectedness hypothesis is important: on a finite subgroup a nonzero coordinate can have small finite order, and the continuous projection argument would not apply. 

Three roots: [primitive overlap-mass lattices](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098), [proper Fourier projection veto](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The independent-base projection is the higher-rank analogue of the recovered S1 reciprocal window and [uniform-margin prime transfer](https://github.com/eliottcassidy2000/each-problem/commit/250d39840bc29d5b5da62c06ba3ad6fe755d995f). No unrestricted LRC, prime-adjacency or rigidity assertion.
