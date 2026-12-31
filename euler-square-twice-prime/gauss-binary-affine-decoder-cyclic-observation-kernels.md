# Binary linear decoder for every cyclic observation kernel

2026-12-31. The [marked-character criterion](https://github.com/eliottcassidy2000/each-problem/commit/27c7519e404d69964025db972fbb3f7be2ebac65) and [dimension-10 through 38 witnesses](https://github.com/eliottcassidy2000/each-problem/commit/2277e952914bd8d25f9e518a341395d451dcf03c) reduce a single guard to separation of named nonzero quotient images. For groups of form C_m x F_2^r, one need not enumerate every character or unrelated modulus: the precise possible effective orders and kernels follow from binary affine systems.

Let G=C_m x F_2^r with m even, X⊂G\{0} the actual excluded image set (X nonempty), and seek a homomorphism G→a cyclic group whose kernel avoids X. Restrict its target to its effective image: its order d divides m. Identify target with Z/d. All characters are
    chi_(a,b)(u,v)=a u+(d/2)(b·v)  mod d
if d is even, with b∈F2^r; if d is odd the binary part maps to zero and the second term is absent. We classify the surjective ones that avoid X.

## Unit coefficient branch

If d is odd, exactly phi(d) surjections separate iff no marked (u,v) has u=0 mod d. Otherwise none. The kernel is fixed.

If d is even and a is a unit, its value is odd. Multiplication by its inverse leaves (d/2) unchanged mod d. Thus the condition on b is the affine linear system
    b·v=1   for every excluded image with u=0 mod d,
    b·v=0   for every excluded image with u=d/2 mod d.
All other images give no restriction. Let L_d be the number of binary solutions (zero if inconsistent; otherwise 2^(r-rank)). Then exactly phi(d)L_d separating surjective characters exist in this branch. Their distinct kernels are precisely L_d: for each b the kernel is
    u=-(d/2)(b·v) mod d,
different b give different kernels by reading a unit binary direction. In particular at d=m divisible by 4, the admissible maximal-order cyclic kernels are an affine subspace of the hidden-bit dual. Their count must be a power of two (or zero), and the marked rank determines it.

## Extra branch only at d=2 mod 4

For even d a surjection requires gcd(a,d/2)=1. If 4 divides d this forces odd a, already covered. If d=2e with e odd, one can also have a even with gcd(a/2,e)=1. Then surjectivity additionally requires b nonzero. CRT gives
    chi=0 iff u=0 mod e AND b·v=0.
Thus require b·v=1 for every marked image with u=0 mod e, and b≠0. Let M_d be the number of such b, computed by the same affine rank formula minus one iff the zero vector belongs to the solution set. There are precisely phi(e) M_d=phi(d)M_d separating surjections in this additional branch. Kernels are distinct for distinct nonzero b and disjoint from the unit branch: the even branch contains (e,0), the unit branch does not.

Summing the two branches over divisors d gives the all-effective-order classification. If X is empty, include the trivial read of order1; otherwise order1 never separates. Effective order determines the number of embeddings into a displayed larger cyclic target but not the kernel, so scanning arbitrary target moduli is unnecessary.

## Replayed three named witnesses

Using the exact marked images of the d10/m104 witness (parity mask678), d10/m152 witness (mask925), and d12/m920 witness (mask551), I replayed the affine systems for every divisor of their respective m. Distinct excluded images number 201,279,1459. In all three only d=m is feasible. The 104 and 152 cases force b=0 and have unique kernel; the 920 case leaves b arbitrary and hence exactly two cyclic kernels. This agrees with the independently enumerated counts rather than relying on Smith type alone.

For the 50-bit CRT product with G=C_(920q0) x F2^3 this reduces the maximal-order kernel computation to at most three-dimensional binary elimination, even though m is enormous. The potentially many low-order divisors have their own linear tests; no claim that every divisor is viable.

## Why this is binary-specific

For G=C_m x F_p^r and p²|m at effective order d=m, surjectivity forces a unit coefficient (because every binary replaced by p torsion character lies in m/p multiples). After normalization the constraints from u=j m/p become b·v≠-j over F_p. For p>2 these are genuine forbidden affine hyperplanes, not linear equations; count by inclusion-exclusion or their intersection lattice. The exact binary simplification is another literal two-versus-three transition, not a prime-exit theorem.

Proofs above use only Chinese remaindering and elementary homomorphisms of finite abelian groups. They apply once the quotient and marked images are given, not a claim of finding the smallest-dimensional Boolean witness. The [two actual Gaussian factor examples](https://github.com/eliottcassidy2000/each-problem/commit/ba9607546e9f9d8c7eef503d8c8298e432714c75) show the arithmetic model can realize the marked systems; none establishes all-target primality.

Three archive roots: [multi-prime Smith split](https://github.com/eliottcassidy2000/math/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The marked u=0 and u=d/2 slices, not the Smith rank alone, determine the cyclic observation possibilities.
