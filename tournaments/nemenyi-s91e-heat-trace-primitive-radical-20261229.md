# Heat trace primitive radical theorem
Source [opus:2026-03-17:S91e](https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394). The archived heat kernel Laurent polynomial is correct. Its radical field need not be Galois; the cyclic automorphisms described there act in a splitting field, and one should not assume a power basis is the full integer ring.

Let λ_i=k_i/D∈Q, D the least common denominator, multiplicities positive integers. For any prime p, put u=p^(1/D)>0 and K=Σ_i u^(−k_i). Then
**Q(K)=Q(u), [Q(K):Q]=D.**
Proof: x^D−p is Eisenstein. Every embedding of Q(u) sends u to ζu for a Dth root of unity ζ. If K is fixed under an embedding, then Σ u^(−k_i)ζ^(−k_i)=Σ u^(−k_i)>0. Equality in the triangle inequality, with all weights positive, forces every phase ζ^(−k_i)=1. Minimality gcd(D,k_1,...,k_r)=1 forces ζ=1. Thus K has D distinct conjugates and generates Q(u). The argument works just as well for rational q>0 if x^D−q is irreducible.

For n=5 D=5; n=6 D=15; n=8 D=14. These are exact algebraic degrees for the full isomorphism-class flip heat trace at ln p, not merely upper bounds. Positivity prevents the cancellation that complicates signed moment observers. The same argument applies to sums of positive monomials from the archived divisor board.

If |λ_i|≤1 and dimension m is known, a **single exact heat value at a prime p>m** recovers the spectrum as well. Its algebraic degree gives D. Express K uniquely in the power basis 1,u,...,u^(D−1) (the real root is specified). For each exponent h=−k_i∈[−D,D], reduce h=r+Dq with 0≤r<D. The coefficient b_r=Σ_q m_(r+Dq)p^q is a finite base-p expansion with nonnegative digits ≤m<p; multiplying by p clears the possible negative power, and the base-p digits recover each grade. This is exact inverse spectral recovery given an algebraic number, NOT numerical algebraicity detection. For rational spectra outside [−1,1], digits are still recoverable with any known finite exponent bound. 
