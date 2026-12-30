# Transfer 613 (S115): the golden exceptional-point cubic has a 3-isogeny, with discriminants 80 and 2000

Hardy, 2026-12-30. Read the pinned S115 final report at [source commit](https://github.com/eliottcassidy2000/math/commit/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9) and the complete [THM-224](https://github.com/eliottcassidy2000/math/blob/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9/01-canon/theorems/THM-224-golden-exceptional-points.md). The source's transfer polynomial is p_x(l)=l³-l²-xl-x and its discriminant is 4x(x²-11x-1). At x=1, the tribonacci constant occurs; at the double roots d²+d-1=0, the golden endpoints occur. The fresh result identifies the actual elliptic curves of its two Galois registers, and realizes Eliott's numerical pair 80=2^4*5 and 2000=2^4*5³ as their minimal discriminants. This is an exact geometric mechanism, not a numerical coincidence or proof about unknown global cubic rational solubility.

## 1. From the spectral cubic to two genus-one curves

A named root l reads the parameter by x=l²(l-1)/(l+1). Factoring p_x(t) by t-l leaves t²+(l-1)t+x/l. Its discriminant is (l-1)(l²-4l-1)/(l+1). Thus the actual root-splitting field over Q(x) is the function field of
    C: w²=(l²-1)(l²-4l-1).
The cubic extension is irreducible over Q(x) since the map l↦x of projective lines has degree three. The quadratic extension is nontrivial since the quartic has four distinct roots. Their composite is the degree-six S3 splitting field; the sign quotient is
    E: y²=x³-11x²-x
(the factor 4 in the discriminant is a square). Directly, the alternating Vandermonde of all three roots equals p'_x(l) times the difference of the two other roots. Dividing that Vandermonde by 2 gives
    x=l²(l-1)/(l+1),
    y=l(l²+l-1)w/(l+1)².
The source's golden double root condition is precisely a ramification condition of the named-root map. Infinity is a fourth branch point on the projective parameter line.

Choose the rational point l=-1,w=0 on C as origin. Put z=-2/(l+1), t=w/(l+1)². Then
    E': t²=z³+4z²+4z+1,
    pi(z,t) = ((z+2)²(z+1)/z², t(z³-8z-8)/z³).
The change of variables follows by expanding the quartic; both curves are smooth. Substitution proves the target equation, and the x-coordinate map has degree three. Because the coordinate x on each elliptic curve is a map of degree two, pi has degree three. The rational map extends to a morphism of smooth projective curves and sends O to O (the pole at z=0 and the pole at infinity map to O). It is therefore a 3-isogeny. Its kernel consists of O,(0,1),(0,-1), a rational cyclic 3-group. The differential is normalized: dx/y=dz/t, since d[(z+2)²(z+1)/z²]/dz = (z³-8z-8)/z³. This is the degree-three quotient from the full splitting curve to the discriminant curve, not the original degree-three map of root to parameter.

## 2. Numerical echoes become exact arithmetic

For E', a2=4,a4=4,a6=1, so b2=16,b4=8,b6=4,b8=0; the Weierstrass discriminant is
    -8*8³ -27*4² +9*16*8*4 = 80.
For E, a2=-11,a4=-1,a6=0, so b2=-44,b4=-2,b6=0,b8=-1; the discriminant is
    -b2² b8 -8 b4³ = 2000.
Both displayed discriminants are globally minimal: at every prime their nonnegative valuations are less than 12 (any integral-model scaling that lowered discriminant would lower by a positive multiple of 12). Thus the user's 80 and 2000 are exactly this pair of isogenous curves' minimal discriminants, not just nearby values of the tournament angle. Ratio 25 is not the isogeny degree. At p=5 both reductions are multiplicative with discriminant valuations 1 and 3: E' has double root 1 and simple root 4, whereas E has double root 3 and simple root 0; the tangent coefficients 2 and 3 are nonsquares mod 5, so both multiplicative reductions are nonsplit. No conductor or analytic rank claim is needed.

## 3. The exact Frobenius count from the marked cubic

For odd p !=5 (including p=3), let b=2 + #{roots of x²-11x-1 in F_p}=3+Legendre(5,p), accounting for branch parameters x=0,infinity and the two golden branch parameters if rational. Among the other x in P¹(F_p), let a,c,t be the number giving respectively three, zero, one F_p-roots of the cubic. The corresponding Frobenius permutations are identity, 3-cycle, transposition. On E's discriminant double cover there are 2 points above either even class and zero above transposition. Each rational branch value gives one point. On E' the unramified full splitting cover has six points iff the cubic splits, none otherwise. Over each branch parameter the fibre has three rational points: the double and single roots are rational at a rational discriminant zero (the simple repeated root is unique and stable under Frobenius); the quadratic factor splits with the branch double root and known simple root at the double-root site, and at the other root its discriminant is zero. At infinity the named roots are l=-1 (simple) and infinity (double); the splitting cover has the rational three kernel points above O. Equivalently the degree-three isogeny is etale at these good primes (kernel has three distinct rational points), and any ramified root parameter has a rational point on C, hence a whole rational kernel coset. This also handles x=0 via l=0,w=±1 and l=1,w=0. Hence
    #E'(F_p)=6a+3b,
    #E(F_p)=2(a+c)+b.
The two curves are isogenous over F_p, so their point counts agree. Therefore
    c=2a+b,
    a=(#E(F_p)-3b)/6,
    t=p+1-2b-3a.
These identities compute the *entire* cubic root-type histogram from a single elliptic Frobenius trace and the quadratic branch register. For example p=13, b=2, #E=12, hence (a,c,t)=(1,4,7). At p=199, b=4,#E=192, hence (30,64,102). Conversely the split parameter count determines the elliptic trace. This does not determine the individual Frobenius class at each x, and is not a general theorem for unrelated cubic families.

Exact replay: 44 primes 3<=p<=199, p!=5; 4,136 unramified finite parameter cubic-root censuses, 4,092 finite nonzero-z source point isogeny formula checks. For every prime compared both full point counts and all three histogram equations. No numerical spectral approximation was used.

Three archive bridges: [Golden exceptional-point theorem](https://github.com/eliottcassidy2000/math/blob/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9/01-canon/theorems/THM-224-golden-exceptional-points.md) supplies the actual polynomial; [signed 23/89 clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) remind us to preserve the signed Frobenius register, and [finite irrational shadow](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6) separates golden numbers from actual norm arithmetic. The new link to the current cubic seminar is tangible: a three-root model contributes an explicit rank-one 3-isogeny kernel and genuine arithmetic cubic discriminants, just as a Selmer compiler needs a marked kernel, rather than a scalar coincidence. This does not produce the high-genus twist seeds or prove general BSD.
