# Mixed triangular zero law: at most one repeated odd prime

Combine the prime-power valuation tariff (commit 8f85d9df31f4c3636ee5e362cc6c54f7019c51d0) with the peer's squarefree support-independence argument. For Q=p^e R, R odd squarefree and coprime to p (e>=1), and every D=2^s>=4, the primitive mixed triangular sum U(H) vanishes iff DQ|H. This includes arbitrary numbers of squarefree factors and one arbitrary prime-power factor.

Proof. As before U=0 iff each paired difference Delta_i=0. Write omega_Q as a product of primitive roots omega_p^e and omega_R, using CRT inverses in the exponents; the prime-to-p part in turn splits into primitive roots for q|R. For each i, the support modulo each q|R is contained in the shifted-square set T_(i+lD) mod q. Its cardinality (q+1)/2 is strictly less than q. The associated q-th root powers are linearly independent over Q. The pairwise coprime cyclotomic fields are linearly disjoint, so their product support is linearly independent over Q(omega_p^e). Thus each paired difference has a decomposition with coefficient in Q(omega_p^e) for each literal squarefree output, and all those coefficients must vanish.

Sum those zero coefficients over the squarefree labels. This recovers exactly the paired difference at the retained primitive p^e mode. The prime-power tariff forces H=kD and p^e|k.

Now for any selected q|R, sum the zero coefficients over every other squarefree label, but retain the literal q-output. Reduce these coefficients modulo pi=omega_p^e-1. Since this sends the p^e root to 1 in F_p, for every literal q-output u we obtain
    sum_(l=-k)^(k-1) (-1)^l 1[T_(i+lD)=u mod q] = 0 mod p.
The signed residue weight of l modulo q is in {0,+1,-1}: each full 2q interval cancels, and the remaining interval has length <2q. The quadratic modulo q has at most two preimages. Thus the integer on the left lies between -2 and 2. As p is odd and p != q, congruence to 0 mod p says it literally vanishes. The two reflected quadratic fibers at i=0,1 now force q|k, exactly as in the prime proof. This holds for every q|R, so Q|k. Conversely cancellation over 2Q intervals gives sufficiency.

The proof deliberately uses independence only at the squarefree factors, then a characteristic-p projection with an integer support bound. It does not attempt to identify a multiple-ramified tensor by its reductions at different characteristics. Conductors with at least two independently repeated odd prime factors and D small remain outside the stated theorem.

This finite observer does not prove the prime-plus-square assertion.
