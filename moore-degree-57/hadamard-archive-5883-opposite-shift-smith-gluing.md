# Opposite Moore shifts have one common integral gluing register

Archive pass 5883. Input [50-point two-dimensional transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_50_two_dimensional_transport_20261208/README.md) and its [56-slot rooted holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_primitive_holonomy_20261207/README.md) establish the real/complex block split. The later [Gauss mod-five minimum shell and rank bound](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/results/moore_mod5_laplacian_shell_and_holonomy_rank_20261210.md) already obtains the rank lower bound 196 at p=5 and the root partition split for the **Laplacian**; credit preserved. Here we compare the two *singular eigenvalue shifts* of adjacency, not that Laplacian. Neighbor [Mathieu orbitals](../absolute-shtuka/hadamard-archive-5882-mathieu-pairing-orbital-read.md) and [Moore cover/projective flag](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_cover_projective_flag_8910_20261208/README.md) distinguish a shared projection from an invertible comparison.

Let A be adjacency of a diameter-two d-Moore graph with integer nonprincipal eigenvalues lambda>mu, lambda+mu=-1, lambda*mu=-(d-1), Delta=lambda-mu=2lambda+1. Then (A-lambda I)(A-mu I)=J. Known integer-root examples are Petersen d3 and Hoffman–Singleton d7; we consider hypothetical d57 as well.

## Root split at every relevant bad place, including 3 at 57

Write q=d-1. At p not dividing q, the lattice splits over Z_p into the subspace of functions constant separately on root r, each of d neighbors, and each of d leaf branches (dimension 2d+1), plus leaf fluctuations zero-sum separately on the q leaves in each branch (dimension d(q-1)). Both are invariant. The first is an integral direct summand because q is a unit. The action in constant coordinates (u,x_i,y_i) is

   A(u,x_i,y_i) = (sum x_i, u+q y_i, x_i+sum_(j!=i)y_j).

For either eigenvalue theta=lambda or mu, the restriction of A-theta I to this chart has exactly d+1 unit Smith factors and d zero factors at EVERY such p. Indeed eliminate the d x_i using the leaf equations, x_i=(theta+1)y_i-S with S=sum y_i. The d parent equations all become a single u+theta S=0, since theta(theta+1)=q. Its coefficient of u is 1. The root equation becomes zero upon eliminating that last constraint, since theta²+theta+1=d. These row/column operations are integral, and do not need d invertible. In particular this works at p=3, d57, where splitting the three levels by a d-denominator would not be valid.

The fluctuation lattice L has leaf permutation block matrix M satisfying (M-lambda I)(M-mu I)=0, because the J part has zero action there. For d57 its rational eigenmultiplicities are a=1672 at lambda=7, b=1463 at mu=-8, as in the archive. For any p dividing Delta, p is odd and q=lambda(lambda+1) is a unit (2lambda=-1 mod p). Thus every prime of the eigenvalue gap permits this split.

## One common eigenlattice gluing module gives both Smith spectra

At such p let F=ker_L(M-lambda I), H=ker_L(M-mu I). Both are primitive since a kernel maps into a torsion-free lattice. They are orthogonal over Q_p. Put T=M-lambda I. Then

    Delta H subset T L subset H,
    T L/(Delta H) is isomorphic to L/(F+H).

The first inclusion holds because T acts as -Delta on H; the second follows from the split polynomial relation. The displayed quotient isomorphism follows by lifting and taking the preimage of Delta H (equal to F+H). Likewise using the other shift gives (M-mu I)L/(Delta F) isomorphic to the **same** quotient L/(F+H). If e=v_p(Delta), the nonzero Smith exponents of T are all in [0,e], since its image is contained in the primitive saturation H and contains p^e H. If the common finite gluing module has a factor p^c with c>=1, it contributes exactly one factor p^(e-c) to BOTH shifted matrices. All their other nonzero factors have exponent e (with different multiplicities according to b and a). The whole relative gluing module, not just a determinant or scalar trace, fixes the shared lower digits.

For p not dividing Delta, neither full shifted adjacency A-theta I has any nonunit nonzero Smith factor. Here is why the principal eigenvalue d causes no exception even if it shares a residue with theta. Decompose the integral lattice over Z_p into the primary clusters of the three rational integer eigenvalues d,lambda,mu, grouping by congruence modulo p. This is an integral direct sum by the Bezout identity for polynomial factors with unit resultant. Since the nonprincipal roots differ by a unit, on the cluster of theta the other shift is invertible. If that cluster contains d, use (A-lambda I)(A-mu I)=J: the theta shift is equivalent to J there. J is zero on all other clusters, and its image is generated by the primitive all-ones vector (e.g. apply J to a standard basis vector), hence has a single unit invariant factor on this cluster. If the cluster does not contain d its restriction is zero. Outside the theta cluster the theta shift is invertible. This proves the assertion, including p=2 and 13 at d57. It does not use a q-denominator at primes dividing q.

Combining all primes with the d+1 common unit factors proves **every nonzero invariant factor of both adjacency shifts divides Delta**, and if a>=b the longer nonzero Smith list is precisely the shorter followed by a-b copies of Delta. Factor alignment globally is by nondecreasing p-exponents; every prime component has the same shorter list then additional top exponents. This is a relative Smith statement; it does not calculate the unknown common module.

In particular, conditional on existence of a degree-57 graph:
- A-7 has nonzero Smith rank 1521 and 1729 zeros;
- A+8 has rank 1730 and 1520 zeros;
- only 1,3,5,15 can be nonzero factors, with the second nonzero list exactly the first followed by **209 copies of 15**.
Let t_p=rank_Fp(M-7I) on the fluctuation lattice, p=3,5. The common gluing module at p is (Z/p)^t_p, and the first shift's number of p-divisible factors is 1463-t_p; the other has 1672-t_p. This is a different invariant from the Laplacian's valuation-three Smith factors, so their numbers should not be conflated.

## New 3-adic three-branch lower rank analogue of Gauss's 5-adic one

At p=3 in d57, lambda=1 modulo3. Gauge two links of a triangle of branches to identities, with the third permutation nu a fixed-point-free triangle return by girth. On zero-sum slot space W (dimension q-1=55) the principal block of M-lambda I is
```
 -I   I   I
  I  -I   nu
  I  nu^-1 -I
```
Eliminate the first block using its unit -I. The remaining Schur complement has diagonal zero and off-diagonal nu+I and nu^-1+I. Thus its exact total original rank is
     (q-1)+2[(q-1)-e_even(nu)]
where e_even is the number of even cycles of nu. Indeed each even cycle contributes exactly one kernel line to nu+I over F3, and an odd cycle contributes zero; the constant direction is not killed by nu+I, and splits because 3 does not divide q. Since e_even<=q/2 this is >=109. Hence t_3>=109 and the FULL mod3 shift rank >=167. If any triangle return is not a fixed-point-free involution, then e_even<=27 and the bound improves by at least two. The old Gauss mod5 bound for the full Laplacian equals here the bound for the shifted adjacency mod5, giving t_5>=196-58=138, with its own different Schur calculation. Both are necessary conditions, not proof of existence or nonexistence.

## Reproducible controls

Generate Petersen by disjointness of 2-subsets of {0,...,4}, Hoffman–Singleton by the pinned two-sheet F5^2 model. At every root compute the centered leaf matrices on basis e_i-e_last within each branch; read exact ranks by modular elimination. All 10 Petersen roots give p3 centered rank 1 and full shifted rank 5: A-1 has five unit nonzero Smith factors, A+2 has those plus 3. All 50 Hoffman–Singleton roots give p5 centered rank 13 and full shifted rank 21 (matches Gauss's archived rank): A-2 has 21 units and one factor 5; A+3 has 21 units and eight factors 5. The predicted longer-vs-shorter list relation holds. Also checked the 3-adic triple-block formula in 42 fixed-point-free equal-cycle test shapes on slot sizes through56 prime to3. Every exact rank agrees.

This places the [coherent Walsh reachable/observable distinction](../a000568/hadamard-archive-5880-minimal-coherent-walsh-state.md), [mixed pentagon square-root gate](../absolute-shtuka/hadamard-archive-5875-hidden-mixed-pentagon-sign.md), and [two-apex signed ledger](../chan-pak/hadamard-archive-5876-two-apex-circulation-reader.md) against a concrete integral Moore eigenlattice pullback. The next decisive improvement would correlate t_3,t_5 through the actual same leaf permutations or combine them with code geometry to exclude a rank window. The shared Smith relation alone does not do that, and this does not resolve degree57.
