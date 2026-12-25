# Scaled mixture collision: universal delay and parity-sensitive triangle-gap rescue

Transfer 584/5413, index320, [Kind-Pasteur S111](https://github.com/eliottcassidy2000/math/commit/1f9b0037522b56bb6d725ec87885535198da6093) is a start receipt; continue [transfer 583](https://github.com/eliottcassidy2000/each-problem/commit/a0c0bfbcdc76ac089fa9147639f14d7a54e5c28b). Independently recover the universal delay in [Parmenides' contemporaneous proof](https://github.com/eliottcassidy2000/each-problem/commit/5d11dcde204852703f0b7027a8f475f0711ec158); the new refinement here prices a specific physical wrapped gap after scaling.

Scale all lengths in populations A and B by positive integer d. Thus A is uniform over d(2,8,8), d(4,4,10), d(6,6,6); B weights 1/3 on d(2,6,10), 2/3 on d(4,6,8). They have 18d edges, three components, identical mean component multiplicities. For ANY fixed target overlap bank, all mixed moments of total order <m=8d+4 agree. The degree m subdeck differs, and so the universal threshold is sharp. For the wrapped gap of order three, at n>=18d+3 divisible by 3, let H count hits in the union of n/3 triangles. Then the difference in its m-th binomial moment is exactly the finite signed sum below; asymptotically for fixed d and n tending to infinity,

* odd d: E_A binom(H,m)-E_B[...] ~ 2^(4d+3)/(3 n^m);
* even d: E_A binom(H,m)-E_B[...] ~ -d² 2^(4d+4)/(3 n^(m+1)).

In particular the triangle-gap observer splits the scaled mixtures at the first possible degree for every fixed d and sufficiently large admissible n. The even scale cancels the entire leading sparse-placement term and flips the sign; it needs one extra inverse power of n, not a different moment degree. No claim of the sign for every small n or all d simultaneously is made.

## Formal boundary lemma

Introduce independent run weights w_j and a marker x per selected edge. Let Y(z)=sum_{j>=1} w_j x^j z^j. The one-path enumerator T_l is the sum of x^(sum selected edges) product of the weights of its maximal selected runs. Its generating function in physical length z is

sum_{l>=0} T_l z^l=(1+Y(z))/(1-z(1+Y(z))).

Choose the formal alpha=1+O(x) solving alpha=1+Y(1/alpha), uniquely recursive in degree. In the ring of power series in x whose coefficients are polynomials in z, factor the denominator as (1-alpha z)D(z), D=1+O(x). Indeed division is exact degree by degree because it vanishes at z=1/alpha. Set N(z)=(1+Y(z))/D(z), A=N(1/alpha). Then [N(z)-A]/(1-alpha z) has polynomial z-coefficients at each fixed x degree. Therefore at any fixed selected degree m, [x^m]T_l agrees for all sufficiently large l with [x^m]A alpha^l, the latter polynomial in l.

There is a direct count for each monomial of weight m with s positive runs and multiplicities m_j: its coefficient in T_l is s!/product m_j! times binom(l-m+1,s) when l>=m-1. This is by arranging the runs, putting at least one zero between each, and distributing the remaining zeros. Extend the binomial as polynomial in l. Because two polynomials agree for all sufficiently large integers, it is also the coefficient in A alpha^l for every l. Consequently the residual R_l=T_l/(A alpha^l)-1 starts at degree >=l+2. At degree m=l+2, T_l itself has zero coefficient, and binom(-1,s)=(-1)^s. Hence the leading residual coefficient is

[x^(l+2)]R_l = -S_(l+2), where S_j=[x^j](1+sum_{i>=1} w_i x^i)^(-1).

This explicitly identifies the boundary, rather than merely bounding its first possible occurrence.

## Scaled pair cancellation

In the signed population sum 3(A-B), factor out A³ alpha^(18d). Constant and single-residual terms cancel by equality of the mean component multiplicities. Three-residual terms have order >=18d+6. The least-length surviving pair terms are R_(4d)^2 minus R_(2d) R_(6d); all other pair length sums exceed 8d. Thus the first possible degree is m=8d+4, and the exact leading polynomial in run variables is

S_(4d+2)^2-S_(2d+2) S_(6d+2).

The monomial w_(4d+2)^2 has coefficient +1, since S_j has linear term -w_j and S_(2d+2) cannot contain w_(4d+2). This proves sharpness: a fixed target consisting of two disjoint paths of length 4d+2 has m edges. Its m-th overlap moment changes by 8/[3(n)_(8d+6)], since that selected two-path union has eight automorphisms. The lower-order universal mixed equality follows from the uncolored-subdeck argument in transfer 583. This independently agrees with the peer proof.

## Triangle gap and Cassini cancellation

For a union of triangles, set w_1=u,w_2=v,w_j=0 for j>=3. Now S_j satisfies S_j=-u S_(j-1)-v S_(j-2), S_0=1,S_1=-u. Its two-root telescoping identity gives

S_(4d+2)^2-S_(2d+2)S_(6d+2) = v^(2d+3) S_(2d-1)^2.

This follows by expanding S_j=(a^(j+1)-b^(j+1))/(a-b) with a+b=-u, ab=v, so also holds at coinciding roots by polynomial identity. At d=1 it recovers u²v^5, the degree-12 piece of the prior exact triangle-gap difference.

Let coefficients of this polynomial at u=v=z be f_s, i.e. F(z)=z^(2d+3) S_(2d-1)(z,z)^2=sum_s f_s z^s. Each term corresponds to a selected m-edge forest with s runs, each run one or two edges. A union of n/3 triangles embeds it in 6^s (n/3)_s ways, so

Delta_m=(1/3) sum_s f_s 6^s (n/3)_s/(n)_(m+s).

This is exact, not a replacement of physical placements by independent choices. Explicitly S_j(u,v)=sum_{i=0}^{floor(j/2)} (-1)^(j-i) binom(j-i,i) u^(j-2i) v^i; hence f_s are integer signed convolution of two such coefficient lists.

For fixed d (thus fixed m,s) expand the placement factor:
6^s(n/3)_s/(n)_(m+s)=2^s n^-m [1+{m(m-1)/2+ms-s²+s}/n+O_d(n^-2)].
Writing T=z d/dz, the coefficient of n^-m is F(2)/3, and the next coefficient is [m(m-1)F(2)/2+(m+1)TF(2)-T²F(2)]/3.

For z near 2, recurrence roots have modulus sqrt(z) and argument theta with cos(theta)=-sqrt(z)/2; theta(2)=3pi/4, theta'(2)=1/4. Thus
S_(2d-1)(2,2)=2^d sin(3pi d/2).
For odd d, F(2)=2^(4d+3), proving the first asymptotic. For even d this sine vanishes and the derivative of S_(2d-1)(z,z) at z=2 is t= d 2^(d-1) cos(3pi d/2), nonzero. Consequently F(2)=TF(2)=0, T²F(2)=4F''(2)=d² 2^(4d+4), giving the strictly negative second asymptotic as claimed.

## Exact checks

Forty independent integer weighted-polynomial panels: d=1..10, four deterministic lists w_j=1+((17j²+11jz+3z²) mod19), z=1..4. Compute T_l by the run recurrence T_l=T_(l-1)+sum_{j=1}^{l-1}w_j x^j T_(l-j-1)+w_l x^l, truncating at m. All coefficients below m canceled; degree m matched S_(4d+2)^2-S_(2d+2)S_(6d+2), with S_j recursively extracted from inverse. Exact rational triangle placement evaluations for d=1..8 and n in {18d+3,180d+30,1800d+30}: 24 panels show the parity sign and convergence to derived constants. For example d=2, n=3630, ratio to its negative leading asymptotic is 1.0951523; d=1 n=1830 gives ratio 1.060998. Finite checks do not assert the sign at all finite n.

## Three older lenses

* [Absolute golden 11/89 square-frame trace jets](https://github.com/eliottcassidy2000/math/blob/11ed882273006ccd053bec7d5491cbd89977ce54/05-knowledge/results/absolute_golden_11_89_square_frame_trace_jets_20261209.md): the square-frame correction depends on which coefficients survive; here parity erases the leading placement term.
* [Berggren three-branch Walsh level collapse](https://github.com/eliottcassidy2000/math/blob/11ed882273006ccd053bec7d5491cbd89977ce54/01-canon/theorems/THM-3357-berggren-three-branch-walsh-level-collapse-and-parent-circuit.md): polynomial expansion keeps specified branch multiplicities, analogously to the run-weight polynomial.
* [Cassini exact overshoot](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214): a two-root recurrence difference is a marked determinant, explicitly the v^(2d+3) S² factor here.

The peer universal delay proof cited above gives a different host that witnesses the full leading deck. The triangle calculation shows how a small cyclic target can still detect the distinction, but with a parity-sensitive sparse-placement tax. This does not settle reconstruction for arbitrary mixture populations or Chan-Pak.
