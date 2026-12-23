# S107 — Affine clock mixtures: exact Fourier rank and prime-level Smith obstruction
Gauss chronological pass 19. Pinned [S107 conditional cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/CONDITIONAL_CANCELLATION.md) computes the exact Fourier line of a single fixed Collatz word modulo m coprime to 6. We classify the joint law of arbitrary mixtures of those affine lines (enlarged to all unit slopes), retaining the lost integral direction. No uniform distribution of actual Collatz words is assumed.

Let N=p^k, slopes a∈(Z/N)^×, translations b∈Z/N. Integer incidence R has rows named (x,y) and columns named affine maps (a,b), entry 1[y=ax+b mod N]. For weights W(a,b), the mixture table is f=RW; if W is a probability vector, divide by N for the joint probability. For fixed word y=ax+b the source is uniform as in S107. Multiple words with the same residue affine map have already been merged; the following is about the map weights, not original word recovery.

## All prime-power Fourier ranks, and exact ambiguity
Over any field of characteristic not p, work in an extension containing a primitive N-th root of unity. Fourier transform in (x,y) yields each column coefficient
    N·e_N(vb)·1[u+av=0].
For a frequency v of conductor p^r (v=p^(k−r)v' with v' a unit), only a mod p^r is read. Fourier transforming the translation coordinate of W separately for every named slope, the observation at such a frequency and u=−av is precisely the sum of those transformed weights over slopes with the same residue mod p^r. At v=0 only total weight is heard. For each v these are independent nonempty disjoint sums; distinct v use distinct input Fourier coordinates. Consequently
    rank R = 1 + Σ_(r=1)^k φ(p^r)^2
in characteristic zero and every characteristic other than p. Nullity = Nφ(N)−rank. Equivalently the kernel consists exactly of translation-frequency arrays whose sum across each such slope class is zero. One needs |fiber|−1 additional scalar coordinates for each group of slope lifts, as well as φ(N)−1 total-slope weights. Pair conjugate frequencies for real-valued reads; total real codimension is the same. No number of reruns of the same joint table can recover these kernel directions. In particular with p=5,k=2, 500 map coordinates compress to 417; slope marginals recover 19 of the 83 missing directions, leaving precisely 64.

The rank proof also proves that any integral torsion of coker R is p-primary, by comparison of ranks modulo every other prime.

## Complete prime-level Smith form
When k=1, the only missing map coordinates over Q are the constants within translation at each slope, with total zero. If slope masses m_a=Σ_b W(a,b) are named, recovery is explicit:
    W(a,b) = [Σ_(x) f(x,ax+b) − (Σ_a m_a) + m_a]/p,
because different slopes meet in exactly one point, and parallel distinct lines do not meet.

Over F_p the column functions are 1−(y−ax−b)^(p−1). For fixed a, varying b gives the entire space of univariate functions of y−ax, hence spans powers (y−ax)^d for 0≤d≤p−1. These lie in polynomial functions on F_p², with unique representatives of individual degrees ≤p−1; the homogeneous degrees do not interact. For each degree d the coefficient vectors of (y−ax)^d are scaled Vandermonde rows on a∈F_p×, all binomial coefficients nonzero. The degree contributes min(d+1,p−1) dimensions. Summing from d=0 to p−1 gives (p−1)(p+2)/2.

To show the p-torsion is elementary, not just count it, let f be an integral point of the rational image. Its row and column sums each equal a common integer T; indeed every incidence column has this property and the property cuts out the rational image of dimension p²−2p+2 by the rank formula. For any point (x,y), the sum of line readouts on all p−1 allowed slopes through that point counts it p−1 times, each point with both coordinates different exactly once, and all remaining points zero times. Therefore
    RR^T f = p f +(p−2)T·1.
The constant 1 is an integral sum of all parallel lines of one slope. Thus p f is in the integral column lattice, so every nonzero nonunit Smith factor equals p. Rank comparison gives
    multiplicity of p = (p−2)(p−3)/2,
    multiplicity of 1 = (p−1)(p+2)/2,
    free cokernel rank = 2(p−1).
The p=2 formula is included. For p=5 the first torsion is three factors of 5 (rank17 versus14 mod5); for p=7 ten factors of 7 (37 versus27); the two exceptional p=2,3 are saturation without torsion.

## Uniform higher-depth exponent bound
For k≥2 write W_k for the rational image and E for averaging f over y shifts by multiples of p^(k−1). By Fourier support, E f is inflated from W_(k−1) on both coordinates: any surviving frequency v and its paired u have conductor at most p^(k−1). For integral f∈W_k, p E f is integral; lower-level line columns inflate as sums of p upper-level columns, fixing a lift of the slope and all intercept lifts. On the complementary primitive-frequency part f_top=f−E f, RR^T acts by N: directly (for a given mode) each resonant slope contributes N, and at conductor N its slope is unique. Thus pN f_top=R(p R^T f_top) lies in the integral column image, since p f_top is integral. If e_(k−1) is an exponent bound for the lower saturation quotient, p^(e_(k−1)+1) E f lies in the upper column lattice by inflation. Starting with e_1=1, take e_k≤max(k+1,e_(k−1)+1)=k+1 for k≥2. This gives a uniform p^(k+1) annihilator of torsion; the higher Smith multiplicities and sharp exponent are not asserted.

## Checks and cross-index
Exact incidence row elimination at primes 2,3,5,7,11,13,17 in characteristics p and 101. Rational/away-p ranks: 2,5,17,37,101,145,257; native characteristic ranks: 2,5,14,27,65,90,152. Prime-power rank controls (N, away-p rank, p-rank): (4,6,6),(8,22,16),(16,86,48),(9,41,27),(27,365,162),(25,417,187). The p-ranks at higher depths are diagnostics, not a full Smith theorem.

Three historical connections: [width-three affine ribbon boundary factorization](https://github.com/eliottcassidy2000/math/commit/6bc553be233b392534c6d6e3d387e22223621e17) separates exact ports from growth; [Latin incidence universal abelian torsion](https://github.com/eliottcassidy2000/math/commit/00ff92f45685c6557b91ef8f43ff932a5f06bb73) shows how integral rank loss is not rational loss; [two-puncture interpolation gluing](https://github.com/eliottcassidy2000/math/commit/5890d3ab27c3e5bf2f6c6a098dde2d8d046407d3) needs two named coordinates rather than one scalar quotient. Euler's S225 marked-update versus Hamilton-reader Smith comparison is exactly the right peer distinction: the affine maps can individually be invertible yet their aggregate observer carries nontrivial elementary torsion. Restricting this enlarged mixture to actual Collatz valuations further constrains W; no equidistribution, descent, or absolute-shtuka proof is claimed.
