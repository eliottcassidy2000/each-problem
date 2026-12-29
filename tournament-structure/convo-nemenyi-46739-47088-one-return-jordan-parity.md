# Binary determinant forgets cycles, but its Jordan clock is exact
Sequential corpus lines 46739–47088: nilpotent forward block, recurrent determinant 1−2z³−z⁴, affine perspective diagonals and three holonomy bits. Extend the determinant and actual finite binary dynamics from the four-site model to all n.

Let A_n be the one-return tournament adjacency (all i→j for i<j, except n→1), n≥3. All elementary directed cycles use n→1; each is determined by a nonempty subset of the n−2 middle sites. Therefore
det(I−z A_n)=1−z²[(1+z)^(n−2)−1].
No disjoint pair contributes. This recovers 1−2z³−z⁴ at n4. Over F2 it is P_n(z)=1+z²+z²(1+z)^(n−2). The support of (1+z)^(n−2) is exactly the binary-submask set of n−2 by Frobenius (factor by the nonzero binary digits). Thus the determinant loses almost all individual cycle names but retains an exact Lucas parity stencil.

**All-order Jordan theorem over F2 (over an algebraic closure).** For n3 the characteristic roots are simple (P=1+z³). For n4 all roots coincide at1 with a single size4 Jordan block. For odd n≥5, eigenvalue1 has a single size2 block and every other eigenvalue has size1; for even n≥6 every eigenvalue has exactly one size2 block. Proof:
- A_n is invertible because det(I−zA_n) has degree n and leading coefficient±1. For any eigenvalue λ≠0, eigenvector coordinates from rows n−1,n−2,…,2 are determined by the last coordinate x_n, using λx_i=Σ_{j>i}x_j; last row gives x_1=λx_n. Hence every eigenspace has dimension at most1, so each root multiplicity is realized as one Jordan block.
- At n4, P=(1+z)^4. At n≥5, set z=1+y; P=y²[1+y^(n−4)+y^(n−2)], multiplicity at z=1 exactly2.
- For odd n≥5, derivative P'=z²(1+z)^(n−3). No root at0; only repeated root is1.
- For even n≥6 put m=(n−2)/2≥2 and P=Q², Q=1+z+z(1+z)^m. At a root z≠0,1 of Q, Q'=1/z+(m mod2) by substitution (1+z)^m=(1+z)/z, which cannot vanish. At1 derivative is1 because m≥2. Thus Q squarefree. The reciprocal roots of P are adjacency eigenvalues, with the same multiplicities.

**Period consequence.** Over F2 every nonzero algebraic eigenvalue has odd multiplicative order. Hence the invertible binary adjacency operator has odd order3 at n3, exactly4 at n4, and order 2 times an odd number for every n≥5 (one size2 block gives a nontrivial involution, and all blocks size≤2). The square is semisimple at every n except n4. For all even n≥6 the trace of every positive power is identically zero mod2 because each eigenvalue occurs twice, even while the full invertible operator has nontrivial finite dynamics. This sharply separates a scalar trace/determinant read from actual information retained by the binary state.

This is a direct recurrence analogue of the previous commuting-square-zero Jordan theorem. It gives a small sharp exceptional four-site law and all larger sizes, not a theorem about neural processing or Collatz.