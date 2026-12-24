# Exact wrap-free compression of named comb components, minimum tooth and mass

Companion to [Riemann's unbounded wrap certificate counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/07921cb8c6c656bdb1b9584b9b2a856bf522b093) and [named comb mass](https://github.com/eliottcassidy2000/math/blob/cafd3bd78cf6a3ce2651cdfb91b720921b4ea0b6/research/ramanujan-lrc-named-comb-mass-versus-optimal-hull-cap.md). No physical bound on the first or last wrap is imposed.

Let I=[L,U] be any rational interval, v_1,...,v_q positive integer speeds, and radius rho=c/d with 0<rho<1/2. The safe set is the intersection of the q closed combs ||v_i t||>=rho on I. Define D=lcm(den(L),den(U),d v_1,...,d v_q), A_i=D/v_i, C_i=c A_i/d, L_0=DL, U_0=DU. All are integers and log D is bounded by the sum of input bit lengths plus q log d. For integer tooth tuple j put l_i=A_i j_i+C_i, u_i=A_i(j_i+1)-C_i. Its safe intersection in normalized coordinate Dt is exactly [max(L_0,l_1,...,l_q), min(U_0,u_1,...,u_q)] if nonempty.

## Two exact lattice counts

Let P be the bounded rational polytope in q variables j defined by every inequality between lower expressions L_0,l_i and upper expressions U_0,u_i: l_i<=u_h, l_i<=U_0, L_0<=u_h, L_0<=U_0. The number N=|P intersect Z^q| is precisely the number of connected safe components, including singletons. Each tuple gives one interval, and distinct tuples differ in a tooth and are separated by a positive gap. Each safe point determines its tuple uniquely.

Let P' in q+1 integer variables (j,z) be given by L_0<=z<=U_0 and l_i<=z<=u_i. Let G=|P' intersect Z^(q+1)|. This counts each safe grid point z once. Every component endpoint is an integer on this scale, and a component [l,u] contributes u-l+1 to G and one to N. Therefore **exact physical safe mass = (G-N)/D**. N>0 tests existence including isolated equality points; G>N tests positive mass.

Minimizing j_i over P gives the first actual wrap of any chosen speed. Minimizing z over P' gives the first clearance. Relative to a rational anchor subtract floor(v_i anchor) from j_i. No fixed bound on the winding is used. By [Lenstra's fixed-dimensional integer programming theorem](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf) and [Barvinok's fixed-dimensional counting theorem](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Barvinok/barvinokpolytime.pdf), feasibility, optimization and counting have polynomial bit complexity when q is fixed. P has q variables and O(q²) comparisons; P' has q+1 variables and O(q) inequalities. This gives a wrap-free compression at fixed 13 speeds, irrespective of the physical wrap count. It does not assert a practical fast solver or a uniform positivity theorem.

## Elementary pair read

At a left tooth endpoint (dj+c)/(da) of speed a, speed b is safe iff b(dj+c) mod da belongs to [ca,(d-c)a]. Over an interval of j values the number is the difference of affine floor sums:
sum_j floor((b(dj+c)-ca)/(da)) - floor((b(dj+c)-(d-c)a-1)/(da)).
These admit standard Euclidean floor-sum recursion logarithmic in modulus. Count simultaneous starts twice then subtract their duplicates with the singleton residue ca; add L if it is safe and not already counted as a start. Each non-initial safe component starts at one of these tooth endpoints. The pair algorithm is the elementary special case of the lattice reduction.

## Exact controls
300 random small controls used one to four speeds in 1..9, rho=1/14 and interval endpoints on the twelfths grid, within [0,1]. Recursively intersected named integer-scale teeth; each leaf increases N by one and G by u-l+1. Compared with a direct grid residue scan counting points and runs; both counts matched throughout. Since every forbidden gap has width >=2 on this common grid, distinct components have distinct safe runs. This is replay evidence, not a run of Lenstra or Barvinok.

## Archive lenses
[Square-sum unicyclic edge deletions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S147.md) distinguish actual components from a count of objects, reflected in counting teeth separately from gridpoints. [Transfer/FRACTRAN and path-cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md) retain a compact exact state description instead of stepping through each event. [Relation-lattice rate spectrum](https://github.com/eliottcassidy2000/math/commit/f2f287073bf7833f1c3f3302146f96c8696e9608) preserves the coupling of integer coordinates instead of multiplying marginal probabilities. No unrestricted LRC, density bound or bounded physical tooth claim follows.
