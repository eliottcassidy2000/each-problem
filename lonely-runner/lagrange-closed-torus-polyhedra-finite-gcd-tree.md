# Closed rational clearance on any number of clocks: exact finite gcd tests

[The single-cluster compiler](https://github.com/eliottcassidy2000/each-problem/commit/47ee97fe4c15a2f9abfa1d2c867e4db3394b3b3c) counts witnesses in genuine cells. [The strict-margin argument](https://github.com/eliottcassidy2000/each-problem/commit/e39a3c2f9465ba08b2bd97415d5cce4a625e5ab7) exploits a positive-measure set. The following treatment keeps even isolated equality hits. No clearance conjecture is assumed.

**Theorem.** Fix a rational polyhedral set S on a d-torus (finite union of rational polyhedra, with any specified open or closed faces). There is a finite decision tree, depending only on S, for whether

    t v mod 1 belongs to S for some real t,   v ∈ Z^d.

It uses only integer linear forms in v, zero tests, residues modulo fixed integers after dividing a list by its gcd, and tests of whether that gcd divides another linear form. In particular the number of exact arithmetic tests is bounded independently of the heights, and their operands have O_S(log(2+max |v_i|)) bits. This includes arbitrary fixed integer-affine parameterizations by substitution. With S=[h,1−h]^d this is the closed lonely runner threshold h, rational and positive. It is a test at an input, not a proof of the universal inequality.

## The recursion

Decompose S into relatively open convex cells in rational affine flats, retaining boundary cells. Each cell lies in a rational translate of a connected subtorus of its own dimension. Indeed, take an integer basis of the saturated lattice of normals to its direction, extend it to a unimodular matrix, and use those torus coordinates. Its relative interior becomes an open region in the free coordinates on this translate, since the projection from its affine flat is locally open. All tests for emptiness and for finding a small rational box can use finite polyhedral charts, cutting and translating modulo 1. The empty face fails. Disjoin over cells.

At a node use unimodular coordinates in which the translate fixes the first r coordinates at b/Q and the remaining s=d−r vary in a nonempty open set O. The transformed velocity is (z,w). This includes r=0. Write g=gcd(z), with g=0 for the empty or zero vector.

1. If g=0, a nonzero fixed phase modulo one is impossible. Otherwise every t is allowed. If g>0, put z'=z/g. The allowed times are exactly
       
       t=(a/Q+j)/g mod 1,   j=0,…,g−1,

   provided a z' ≡ b mod Q for some a mod Q; if not, fail. This follows by Bézout since z' is primitive, and a is unique. If s=0 the allowed-time check is final.

2. In the free coordinates take a product of circular triangular tents supported inside O with halfwidths δ_i<1/2 and height one. Its mean is D=∏δ_i. A one-dimensional factor has absolute Fourier coefficients δ_i sinc²(πkδ_i), by convolving two interval indicators and translating. These coefficients sum in absolute value to one by evaluation at the peak. Thus the absolute tail outside the frequency cube of radius H is at most Σ_i 2/(π²δ_i H). Take, for instance, integer H>2Σ_i δ_i^(-1)/D. For each nonzero m in the cube, the average of its character on the allowed times vanishes unless

       m·w=0 if g=0,     or     g divides m·w if g>0.

   If there is no exception the exact average of the tent product exceeds zero, so the orbit hits the open region. The average here is continuous Haar for g=0 and the uniform finite progression for g>0. No assumption of independent rotations is used.

3. Take any exceptional m=l m₀ with m₀ primitive and l>0. **All allowed times lie on one of finitely many new rational walls**:

       m₀·y = j/(lQ) mod 1,   0≤j<lQ,

   where y denotes the free coordinates. For g=0 this follows from m·w=0. Otherwise Q m·w t is an integer by step 1. Complete m₀ to a unimodular change of free coordinates, intersect O with each wall and discard empty intersections. The remaining pieces are relatively open in that wall, with one fewer free coordinate. Recurse, testing the enlarged set of fixed coordinates anew, and take the disjunction. Spurious walls do no harm since all actual fixed phases are retested. No division by a nonprimitive normal is performed without the full list of branches.

The depth is at most d in new constraints and each list is finite before any speed is given. Rational points suffice whenever the test succeeds: for discrete times they are already rational; in the unrestricted-time case a nonempty open preimage contains one. Bit size concerns the fixed tree, not the cost of building it.

## Hostile equality case

With two speeds, S={(1/2,1/2)} is hit precisely when v₁ and v₂ have the same 2-adic valuation for nonzero integer inputs. The first step reads parity AFTER dividing by gcd, not the parity of each raw speed. For an example at 1/14 take two complete blocks u·{1,…,13} and v·{1,…,13}. Each block forces its base phase to be a unit fourteenth by the 14 equal-gap pigeonhole argument. They synchronize iff both u/g and v/g are units modulo 14, g=gcd(u,v). Indeed simultaneous phases imply 14gt integral by Bézout, and conversely t=1/(14g) works. This is a 26-entry test family, not a 13-speed counterexample. The equality layer can retain arbitrarily deep divisibility data despite the finite number of tests.
