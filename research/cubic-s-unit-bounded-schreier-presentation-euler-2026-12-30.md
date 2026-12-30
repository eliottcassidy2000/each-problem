# Bounded S-unit presentation without regulator search

The [direct bounded local torsor observer](https://github.com/eliottcassidy2000/each-problem/commit/a4c68ac98ac00d877f9ef28d348516508675c0bc) and [uniform base charts](https://github.com/eliottcassidy2000/each-problem/commit/3e4cff58ef59f2565c3a5859c33f04789984d5e9) reduce one missing global interface in Astra's §1.2 to an effective presentation of S-units, including the Galois action. This note gives a primitive-recursive presentation in an explicit number-field input, subject to the usual bounded field arithmetic (integral basis, embeddings and ideal factorization). It is not a formal IΣ1 proof.

## 1. Bounded generating bank

For a number field K of degree n and absolute discriminant Delta, take S to include the archimedean places and every prime ideal of norm <= sqrt(Delta). This is harmless in the torsor finite test, where rational primes below these ideals may all be inverted. Enlarge S for the required support. Let M=max(1,max_{p in S}Norm p), B=max(2,Delta M).

[Lenstra 1992, Theorem 6.2](https://arxiv.org/pdf/math/9204234#page=27) supplies a generating set of integral S-units of multiplicative (unnormalized) height at most B. The slightly larger B avoids irrational constants. This is a classical theorem, not a result newly proved here. It replaces Dirichlet's unbounded search for independent units. To enumerate the bank in an integral basis, every conjugate is bounded by B. The embedding matrix has determinant of absolute value sqrt(Delta) in the all-complex-embeddings convention; Cramer's rule bounds integral coordinates by n! max(1,max absolute conjugate of a basis element)^(n-1) B. Upper bounds for the conjugates of basis elements come from their characteristic polynomials. Since integral elements are used, test membership by factoring the norm and checking support; no unit-equation solver is needed.

For the split field M0 of a cubic surface, the degree is at most 27! (indeed 51840). The same bound on discriminants and rational prime range handles all intermediary fields M0^D by enlarging S simultaneously.

## 2. Explicit logarithmic lattice lower separation

Use the map Lambda: S-units -> R^(r1+r2+|S_f|) given by the unweighted log absolute values at one representative of each real/complex embedding and by integer valuations at finite places. Its kernel is the roots of unity, and its image is a lattice of rank R=r1+r2+|S_f|-1 by Dirichlet's theorem. We retain finite valuations without logarithmic factors. For units with nonzero finite valuation the Euclidean norm is >=1.

For an ordinary unit u which is not a root of unity, some conjugate has absolute value different from 1 (Kronecker). If any logarithmic coordinate has absolute value >=1/2 there is nothing to prove. Otherwise all conjugate absolute values lie between exp(-1/2) and exp(1/2), hence between 1/2 and 2. Set alpha=sigma(u) conjugate(sigma(u)), with alpha!=1. This algebraic integer has degree <=n^2 and all its conjugates have absolute value <=4: each is a product of two conjugates of u. The integer norm of alpha-1 is nonzero. Thus |alpha-1|>=5^(-(n^2-1)). For |log|sigma(u)||<1/2, the mean value bound |exp(2t)-1|<=6|t| gives

    ||Lambda(u)|| >= epsilon = 5^(-n^2)/6.

A deliberately small universal rational lower bound suffices. No lower bound for logarithms of linear forms or numerical regulator approximation is needed.

Roots of unity are exactly the integral elements all of whose conjugates have modulus 1; enumerate them from the bank-size box with conjugate bound 1, comparing squared absolute values algebraically. Their finite multiplication table is exact.

## 3. Recover a full presentation by a bounded Schreier graph

Let the image vectors of the named generating bank be v_j. Obtain a rational integer B0>=1 upper-bounding all their Euclidean lengths (each coordinate bounded by 1+log B, or simply 1+B). The same can be done for any given S-unit whose coordinates are to be computed, including Galois transports and descent cochains.

In any independent r-dimensional sublattice of the image, the minimum nonzero length is >=epsilon. Packing radius epsilon/2 open balls into the lattice torus gives covolume at least (epsilon/(2r))^r, by retaining a cube inside the ball. This also yields a lower singular-value estimate for an independent column matrix with r columns and norm <=B0: product of singular values >=(epsilon/(2r))^r and all but the smallest <=r B0. In particular independence of a chosen subset of R columns can be certified by a uniform positive lower bound on its Gram determinant. All Gram entries can be approximated with fixed explicit precision; logs of real algebraic absolute values have primitive-recursive approximation algorithms on the bounded interval here. Alternatively, choose R independent columns from the bank via all R-subsets and interval-certified Gram determinant. R=0 is the trivial finite-unit case.

Choose such columns v_1,...,v_R, with original units u_i. Let H be the subgroup generated by these units and all roots of unity. The index of H in the S-unit group satisfies

    [O_S^*:H] <= (2R B0/epsilon)^R = I0.

Indeed the upper covolume of the chosen sublattice is B0^R, and the full lattice has the packing lower bound. Round I0 up to an integer. This is a coarse primitive-recursive bound with no regulator search.

Enumerate words in the full named generating bank and their inverses of length <=I0 (including the identity). The Cayley graph of the finite quotient has at most I0 vertices, so these contain representatives of every coset. Two words represent the same coset iff their quotient is a product of the u_i with integer exponents and a root of unity. To decide this, the exponents are uniquely determined by their log vector. The inverse singular-value bound above gives a finite exponent box, since a word of length <=2I0+1 has log norm <=(2I0+1)B0. Enumerate the box and torsion table using exact field multiplication; no equality among real logs is needed. This also works for any separately supplied S-unit using its bounded log norm. Thus retain one representative per coset and for each representative times each bank element compute the unique exponent vector and torsion correcting factor along its quotient edge.

The table is a presentation: each word reduces along its quotient path to a chosen representative times a product of the independent u_i and torsion. A word equals 1 precisely when the representative is the identity coset, all exponents are zero and the torsion label is identity. Equivalently use the relation rows for these edges, include the abelian relations, and use the independent basis and finite torsion multiplication. This yields a finite abelian presentation and exact membership coordinates with PR bounds. Apply the same procedure to Galois images of named generators to compute the actual action matrix; do not replace it by separate Smith forms. All finite group cochains then have explicit integer relation matrices, and the normalized torsor cocycle test H^2 and twist test H^1 are exact finite integer calculations.

For arbitrary field input, algebraic conjugates, exact norm, factorization and integral-basis calculations have standard bounded presentations; this note is explicit about the logarithmic-lattice part, which was the unbounded search in Astra's written procedure. The assumed arithmetic input must still be compiled from the original cubic. For a completely formal IΣ1 proof one also needs to recast Lenstra's geometric covering argument and lattice packing in finite arithmetic; the existence of a classical PR bound is not itself a formal proof in IΣ1.

## 4. Connection to prior work

- [Ducci algebraic unit lattice](https://github.com/eliottcassidy2000/math/commit/39b938259a81650cdd44f9c240990a1431b153d1): retaining the full logarithmic lattice as opposed to a dominant archimedean coordinate.
- [Marked unit-phase Bezout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): the bounded coset correction is a literal named exponent vector, not an index only.
- [Stacked Smith transport](https://github.com/eliottcassidy2000/math/commit/e06a556e7bfc931994c8f5f4dff2961e22fe19bb): preserve the action on a common presentation to compute cohomology.
