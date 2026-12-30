# Bounded unit compiler and principal-divisor linear compiler for the cubic decision theorem

Primary source: [Astra 6.3, Rational points on cubic surfaces and the decidability of cubic equations, v1.0.0, pinned ac3fe6a](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). Read §1.2 and Appendix D in the actual TeX. Theorem III asserts an arbitrary-arity cubic decision procedure, not primitive recursive complexity; the new written theorem is subject to the source's stated verification scope (not independently kernel-verified here). §1.2 uses several unbounded enumerations for its *finite* torsor test. Here are explicit elementary replacements for two of them. These replacements are unconditional algebraic and number-field algorithms even if the global geometric existence theorem is treated as a dependency.

## 1. A primitive recursive bound for units without log-rank search or BSD

Let K be a degree n number field, D=|disc K|, and use an exact integral basis. It can itself be computed from a monic primitive integer's order by the trace-dual finite quotient. Set
```
C=2D+2,   B=C^(8 n^2),   Q=C^n,
M=(Q+1)^(n^2+1),   U=C^(16 n^2 M+2n).
```
These extremely generous integer bounds are chosen for a simple proof. Let s=r1+r2 be the number of real and complex places (one per conjugate pair), weights w_i=1 or 2, and put r=s-1. If r=0 the unit group is finite and the argument below uses the empty independent bank.

For each j=1,...,r and t=0,...,M, set x=t log(B) v_j in the weighted zero-sum hyperplane, where v_j has entry w_s at j and -w_j at s and zero elsewhere. Minkowski's convex body theorem applied to real intervals and complex disks of radii C exp(x_i) supplies nonzero alpha_{j,t} in O_K. Its absolute norm is at most Q. In every embedding,
```
-n log C <= log|sigma_i alpha_{j,t}| - x_i <= log C.
```
The upper bound is the box; the lower follows from |Norm alpha|>=1 and the sum of the weighted log errors at most n log C in the other places. All radii are rational powers of the integer B with integer exponents. One can find alpha by exact bounded algebraic comparisons; no numerical logarithms need be evaluated.

The number of integral ideals of index at most Q is less than M: each has an integer HNF basis with all entries bounded by Q, and at most (Q+1)^(n^2) such triangular matrices, up to the standard sign convention, suffice. Thus two of the M+1 nonzero principal ideals (alpha_{j,t}) coincide. Divide the later alpha by the earlier to obtain a unit u_j. Its log vector is
```
log|sigma_i u_j| = (t_later-t_earlier) log(B) (v_j)_i + error_i,
|error_i| <= 2n log C.
```
On restricting to the first r coordinates the r-by-r matrix of log vectors is strictly row-diagonally dominant; its diagonal exceeds the other entries in that row in absolute sum by at least (8n^2-2nr) log C > 1. Consequently the units are independent and span the real log hyperplane. The inverse matrix has infinity norm <1 by the maximum-coordinate estimate. Every conjugate of every u_j and its inverse has modulus <= U.

For any unit a, reduce its logarithm into the parallelepiped of this independent bank by an integral combination of u_j. The resulting unit a' has all conjugates bounded by U^r. Hence all units with conjugates <= U^n, together with the named independent bank, generate the entire unit group, including torsion. For any principal integral ideal I of norm b, the same operation applied to log|sigma_i alpha|-(log b)/n supplies a generator with conjugates <= b U^n. Therefore principality of an ideal, and a generator if principal, follow by a bounded enumeration. Fractional ideals are first scaled to integral ideals.

These are literal finite coefficient searches: if the integral basis has conjugates bounded by an integer H0>=1 (from the characteristic polynomials of its elements), inverse of the n-by-n matrix of all complex embeddings has entries bounded by (n-1)! H0^(n-1), because its determinant has modulus sqrt(D)>=1. An integer whose conjugates are at most A has integral-basis coordinates at most n! H0^(n-1) A. This gives a rectangular search bank for the Minkowski boxes, unit generators, and ideal generators. Exact comparisons of real algebraic numbers, HNF and norm calculations suffice.

## 2. Presentations, not just a list of small units

Let H=<u_1,...,u_r>. The preceding reduction bounds the finite index of H in O_K^* by the number T of enumerated units with conjugates <= U^n (including all roots of unity). Take L=T!. For each bounded unit generator g, g^L belongs to H. Its unique exponent vector in u_j has maximum absolute entry at most L n log U, since the inverse of the restricted log matrix has norm <1; the integer bound L n U suffices. Find it by exact bounded enumeration, not a logarithmic dependence oracle.

For every vector of residue exponents on the finite unit list (entries 0,...,L-1), test whether their product belongs to H by the same procedure with the enlarged bound (#generators)*L*n*U; if so record its exact relation to the independent bank. The resulting finite relation list, together with the L-power relations, presents the entire unit group. Any relation can be reduced by the L-power relations to a residue relation and an exponent in the independent bank, where no nonzero relation survives. This retains torsion rather than merely computing the regulator. The algorithm is primitive recursive in standard rational-integer encodings, with no restriction on n.

Minkowski's ideal-class bound and HNF enumerate ideal class representatives. The principal-ideal search just given determines equality of classes via I J^{-1}; it also gives generators for relations and multiplication. For S-units compute the kernel of the map from the free group on the inverted prime ideals to this finite class group. The kernel has a presentation by bounded integer elimination (or by residues modulo the order of the class group and that order times the coordinate vectors). Generate the corresponding principal fractional ideals using the bound above and adjoin the ordinary units. The valuation map recovers the free coordinates, and power/relation reduction in the ordinary unit group recovers the rest. Galois transports and membership equations are therefore finite explicit integer linear algebra, including torsion.

This replaces the §1.2 searches for full log-rank, remaining units, principal generators, relations and Galois-conjugate coordinates. It also applies in the nine-node finite unit calculation of Appendix D. It does not bound rational zeros of the surface.

## 3. Principal-divisor comparisons on a smooth cubic surface are a bounded linear system

Let X/M be a smooth cubic surface with all 27 lines defined over M, with their equations supplied. Given a divisor D supported on these lines and known to be principal (e.g. a Picard-basis transport difference in §1.2), we can produce its rational function with bounded algebraic work.

For each line L with negative coefficient -a_L choose one tritangent plane containing it. Such a plane cuts X in three lines, with multiplicities retained. Its equation is obtained from the line incidence configuration by linear algebra. Multiply its equation a_L times to obtain a homogeneous polynomial Q of degree b=sum a_L; then div_X Q>=D_minus. Thus E=div_X Q+D is effective, supported on the marked line bank, and linearly equivalent to b times the hyperplane. It has degree 3b. If b=0, D must be zero by degree, and take the function 1.

Projective normality here needs no extra theorem: the exact sequence for a degree-three hypersurface gives surjectivity of degree-b homogeneous polynomials on P^3 onto H^0(X,O_X(b)). Therefore the space of polynomials P satisfying ord_L(P|_X)>=coefficient_L(E) at all marked lines contains a polynomial nonzero on X. Conversely any such nonzero polynomial has divisor exactly E, since its divisor has degree 3b, and the difference from E is effective with zero degree. We may select P outside the known subspace F times polynomials of degree b-3. Then P/Q has divisor D.

For an explicit linear test of each inequality, use an affine chart containing the generic point of L and coordinates x,y,z with L=(x=y=0). Smoothness ensures some normal derivative of the cubic is nonzero in M(z); exchange x,y so F_x(0,0,z) is nonzero. In M(z)[[y]], solve F(x,y,z)=0 for x as a series in y, through order a-1 when the required order is a. Each new coefficient is determined by division by F_x. The substituted polynomial P must have zero coefficients through order a-1. Clearing the rational-function denominators makes these finite homogeneous linear equations over M on the coefficients of P. These are exactly the divisorial valuation constraints at the generic point, since y is a uniformizer there. The number of steps is <=3b per line; all arithmetic and degree bounds are primitive recursive in the input. This replaces the source's enumeration with divisor tests by a physical finite jet matrix.

The same comparison method works for a known torsor type in the line basis; the 2-cocycle failure is a rational function with zero divisor, hence a constant on the smooth projective surface. It can be extracted by exact rational-function arithmetic mod F. The normalization at a chosen transverse line then uses only degree-three field norm arithmetic.

## 4. Scope and next proof obligation

The full source theorem uses a finite test for smooth surfaces and arbitrary-arity slicing, but Appendix D also contains unbounded searches for local negative certificates and 3-primary Selmer stabilization. Our [classical BSD height implication](https://github.com/eliottcassidy2000/each-problem/commit/fb698668425ec7cb8f86a42990cf55c8b6e6eb8a) prices the latter plane-cubic branch under its explicit dependency, including actual witness height. Finiteness of individual Sha alone is not a primitive recursive uniform exponent bound. A primitive recursive decision for surfaces may use their Brauer--Manin criterion without constructing the two auxiliary twisted curves; however even such a decision does not by itself give a primitive recursive least-witness bound. The remaining surface implementation obligations are uniform bounded geometric descent/spread-out and local tests, including an explicit bound on exceptional primes. The local obstruction and singular arbitrary-arity branches must likewise be bounded, not merely known to terminate. No claim of the unrestricted primitive recursive algorithm is made here.

Archive lenses: [Mordell same-frame lattice](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps the integral basis rather than a regulator alone; [marked cohomology transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) retains torsion; [marked Newton-basis physical fold](https://github.com/eliottcassidy2000/math/commit/6f501370eab7a0a7dd729ce054c219d4b0b33ec5) is analogous to evaluating line jets before summing them. These are organizational analogies, not dependencies.
