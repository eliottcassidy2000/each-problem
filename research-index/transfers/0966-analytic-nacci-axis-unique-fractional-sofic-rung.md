# Pass 966 — An exact rational nacci-axis classification for finite-state entropy

Source [Kind-Pasteur March 21 S18q](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5), pinned raw 703/index 702. The source introduced a *piecewise-linear* coordinate on successive nacci roots. Its assertion that noninteger positions must be transcendental is false: each rational interpolation of algebraic endpoints is algebraic. Even sqrt(3) is algebraic. We introduce a different, analytic coordinate that retains the integer thresholds, and prove a literal finite-state classification.

## Analytic continuation of the ladder

For 1<x<2 put
```
s(x) = -log(2-x)/log(x), D(x)=s(x)-1.
```
Then s is strictly increasing from 1 to infinity. Its derivative is positive because its sign is that of x log x+(2-x)log(2-x)>0 by strict convexity. The integer s=p occurs exactly at the positive p-nacci root rho_p satisfying x^p(2-x)=1. This is not the source's linear interpolation, nor a Schläfli curvature nor a Hausdorff dimension. For example, its value on sqrt(3) is approximately 1.397493475 (D).

If x is rational in (1,2), then D cannot be rational: writing x=m/n in lowest terms, s=a/b in lowest terms with a>b>=1 gives m^a(2n-m)^b=n^(a+b), forcing n=1. More generally rational D implies x algebraic. For algebraic x, Gelfond–Schneider forces s to be either rational or transcendental, because x^s=1/(2-x) is algebraic. Hence every algebraic irrational s>1 corresponds to transcendental x. This is a precise alternative to the archive's mistaken assertion about fractional positions.

## Main theorem

If x in (1,2) is the exponential growth rate of a nonempty regular language (limsup of length-n word counts to the power 1/n), or the growth of a finite sofic shift, and D(x) is rational, then

**D(x) is a positive integer OR D(x)=3/2.**

Every such value is realized by a binary shift of finite type. The unique nonintegral rational rung is the square of the plastic constant, approximately 1.754877666246693, realized by binary words avoiding 010. Its actual binary Cantor dimension is log_2(x)=0.8113704627516493, not 3/2.

### Proof of necessity

A finite deterministic automaton trimmed to accessible/coaccessible states has a nonnegative integer adjacency (parallel edges count distinct letters). The limsup growth is the largest Perron spectral radius of its trim strongly connected blocks, even with periodic blocks. Thus its positive growth root is algebraic and every conjugate has modulus at most that root. The same holds for a finite right-resolving sofic presentation, since path and word counts differ by at most a fixed factor. Therefore it suffices to exclude rational rungs having a larger conjugate.

Write s=a/b in lowest terms, a>b>=1, and eta=x^(1/b). Then eta^b=x, eta^(-a)=2-x, hence eta is the positive root >1 of
```
F(Y)=Y^(a+b)-2Y^a+1.
```
Crucially Q(eta)=Q(x): choose integers u,v with bu-av=1, giving eta=x^u(2-x)^v.

Set N=a+b. The equation 2r^a>r^N+1 holds for 1<r<eta (equivalently (2-r^b)r^a>1, with the latter unimodal on (1,2^(1/b))). For such r, Rouché on |Y|=r compares the middle term -2Y^a with the sum Y^N+1; exactly a roots lie inside. On |Y|=1, a root requires equality in the triangle inequality, hence Y^N=Y^a=1, i.e. Y=1. The same reasoning on |Y|=eta gives only Y=eta (since the two summands must have the same phase and the middle term must have that phase). Consequently the b roots outside the closed unit disk consist of eta and b-1 roots of strictly greater modulus.

Use the classical trinomial factorization of [Schinzel, 1962](https://doi.org/10.4064/cm-9-2-291-296), with [1964 correction](https://matwbn.icm.edu.pl/ksiazki/cm/cm12/cm12218.pdf) and independently consulted statement in [Filaseta–Solan 1999, introduction](https://www.mscand.dk/article/download/13928/11928/). For coprime N,a and N not equal 2a, F/(Y-1) is irreducible except (N,a)=(7,2),(7,5). Only (7,5) is compatible with a>b. In all nonexceptional cases with b>1, a larger-modulus root of F is conjugate to eta. Since Q(eta)=Q(x), its b-th power is a conjugate of x, with modulus strictly larger than x. This violates the finite automaton condition.

For b=1 no obstruction remains and the usual p-nacci automaton (avoid p consecutive 1s) realizes x. For the exceptional (a,b)=(5,2),
```
Y^7-2Y^5+1=(Y-1)(Y^3+Y^2+1)(Y^3-Y-1).
```
The positive root >1 belongs to Y^3-Y-1, the plastic constant. Hence D=5/2-1=3/2. This uses the *actual exceptional factor*, not a coincidence of 3,5,7.

An elementary independent subfamily of the exclusion: when a+b=2^k, a,b odd, b>=3, take P(X)=(X^a(2-X)^b-1)/(X-1). P(X+1) is Eisenstein at 2: mod 2 it is a pure power X^(a+b-1), and its constant a-b has valuation exactly one. So all b outer roots of X^a(2-X)^b-1 lie in one factor and again the distinguished root is the smallest in modulus among them. Such rational forbidden rungs are dense in (0,infinity), since odd b can approximate 2^k/(s+1). This independent proof does not need Schinzel for that dense subfamily.

## Exact realization of the exceptional rung

A three-state deterministic binary grammar uses the longest suffix that is a prefix of 010 (states empty, 0, 01):
```
state | 0 | 1
empty | 0 | empty
0     | 0 | 01
01    | forbidden | empty
```
Its adjacency on these states is [[1,1,0],[0,1,1],[1,0,0]], with characteristic polynomial X^3-2X^2+X-1. The square of the positive root of Y^3-Y-1 satisfies this polynomial (by direct elimination), and is its Perron root. The exact counts of length 0 through 18 are
```
[1,2,4,7,12,21,37,65,114,200,351,616,1081,1897,3329,5842,10252,17991,31572]
```
They satisfy w_n=2w_(n-1)-w_(n-2)+w_(n-3). The grammar matrix is, up to a state permutation, the square of the plastic renewal matrix [[0,1,0],[0,0,1],[1,1,0]]. Thus the exceptional fractional rung is literally a two-step refinement of the (2,3) renewal graph. Complement gives the 101-avoidance equivalent grammar. Avoiding both 010 and 101 is a *different* constraint with Fibonacci entropy, as the archive verified in the adjacent-digit carry problem.

## Cross-index and scope

Three archived lenses: [transcendental-base commas](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/transcendental_bases_s116h.py) distinguishes what Gelfond–Schneider genuinely implies from arbitrary logarithm ratios; [all-base adjacent-digit carry golden barrier](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/littlewood-adjacent-digit-pairs-all-base-universal-golden-barrier.md) already distinguishes the single forbidden-pattern and simultaneous complementary constraints; [Collatz procedural choice ladders](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/collatz_procgen_20260922_synthesis.md) cautions that spectral entropy of a finite grammar is not an all-address descent theorem. The peer Haar stopping-budget calculation likewise separates typical growth from a worst-address certificate. No statement is made about the actual digit tape of pi, arbitrary real geometric dimension, or Collatz convergence. A next test is to identify finite arithmetic carry systems whose *one-sided* 010 prohibition produces this exceptional growth rate, while avoiding the stronger bilateral golden barrier.
