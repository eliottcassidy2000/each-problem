# Actual geometric marked towers with identical top ramification lists

Unconditional over Q (and all characteristic-zero fields after geometric base change). This realizes Euler's positive integral model, not just its lattice formalism, and sharpens [the M71027 push/pull](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M71027.lean) conversation. No Lean replay claimed.

## Small explicit example

Use outer degree-five morphisms P¹→P¹
f(z)=z/(z^5+1), g(z)=z²/(z^5+1).
The geometric fibre over 0 consists of 0 and infinity with weights (1,4) and (2,3), respectively (inspect the rational function in the local coordinate 1/z at infinity).

Use degree-twelve inner maps
h(t)=t^12/[(t-1)(t-2)(t-3)(t-4)]³,
k(t)=[t(t-1)]^6/[(t-2)(t-3)(t-4)]^4.
Numerator and denominator have equal degree and no common root in both maps, so infinity lies above a finite nonzero value, neither 0 nor infinity. The exact fibres of h above 0/infinity have weights (12) and (3,3,3,3); those of k have (6,6) and (4,4,4). Hence BOTH degree-sixty composites f∘h and g∘k have divisor of zeros exactly

    12[0]+12[1]+12[2]+12[3]+12[4].

This equality is of the actual named points of P¹, not merely an unordered ramification multiset. Their intermediate push kernels differ: the first partitions these five points as {0}|{1,2,3,4}; the second as {0,1}|{2,3,4}. Under any integral top-lattice equivalence preserving the total sum, intermediate kernel, and common composite pull vector, the induced quotient automorphism of Z² would preserve sum and carry 12(1,4) to 12(2,3). After canceling 12 this is impossible: modulo degree5 the rank-two exceptional residues are 1 and 2 up to sign, distinct. This uses the literal marked quotient, not automorphisms of the geometric top map.

## General two-shore realization

For any positive partitions e and f of the same E, choose disjoint rational points alpha_i, beta_j and let h(t)=prod(t-alpha_i)^e_i / prod(t-beta_j)^f_j. Both products have degree E, with nonzero leading coefficient, so the respective fibres at 0 and infinity have exactly the prescribed weights. An outer map z^a/(1+z^(a+b)) has degree a+b and weights a,b at 0, infinity. Thus every positive integral two-level two-shore ramification model of this kind is realized by explicit rational maps without invoking the Riemann existence theorem.

In particular for coarse positive pairs (a,b),(c,d) of the same degree D, let L=lcm(a,b,c,d) and choose E divisible by L/a,L/b,L/c,L/d and satisfying that aE/L,bE/L,cE/L,dE/L are integers (E=L is sufficient). On each shore take all inner weights L/a,L/b,L/c,L/d respectively; their multiplicities are aE/L,bE/L,cE/L,dE/L. Each composite has ED/L top points, every top weight L. Choose the SAME rational point bank for the two models, partitioning it according to each pair's multiplicities. Consequently the entire named divisor can agree while the marked quotient separates any inequivalent coarse pairs.

Archive connections: [Frobenius/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [zero inclusion despite equal ranks](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). This explicitly realizes the marked-lattice exception geometrically but neither constructs an absolute shtuka nor classifies arbitrary geometric towers.
