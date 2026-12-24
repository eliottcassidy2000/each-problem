# S275: paid physical multiplication is nearly injective on fixed-weight digit slices

Status: exact factorization proof and asymptotic distinct-count result within one explicit family; 22,551 exact state-product checks. Not an interval or all-target proof.

Sources [S275 exact selection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/PROOF.md), [causal product gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md). The positive gate has paid baseline and linear terms, so the raw mixed product alone is not an output count. We show the absolute output becomes a completed product on a large physical slice.

Use the inherited actual six-site 5/9 forward banks A,B and shared-root fusion. A word of length m has h=5^m, Q=64^m, fixed receiving V,e,k=0. Its sending U changes by
    u(x)=6 Σ_(i=0)^(m−1)5^i64^(m−1−i)x_i.
The scalar H changes by Σ x_i5^i g_(m−1−i) with g_0=4 and g_r=(162·64^r−44·5^r)/59 for r≥1. Its sending parity d changes only with the final bit: if some nontrivial matrix follows a row-13 variation, the k=0 diagonal kills that coordinate.

## Exact factorized slice
Take m≥2, fix the last bit at 0 and choose exactly k=floor((m−1)/2) of the first m−1 bits. Denote this physical word bank by W, size M=binom(m−1,k). For any such x,
    H(x)=H(all B)+(27/59)u(x)−(44/59)5^(m−1)k.
Thus within W both d and all receiving coordinates are fixed, while H is affine in U with slope 27/59. Distinct words have different U by the strictly superincreasing digit weights. Select a reference x0 of minimum U in W, U0=U(x0), and put u=U(x)−U0≥0. Use a rooted triangle S of order3 as the actual spacer and fuse
    F(x,y) = L(x) ⋆ S ⋆ converse(L(y)),
where ⋆ identifies the roots. Each output has exactly 10m+3 vertices.

Let A0=H(F(x0,x0)) and b=236 U0−91h>0. Then
    (236u+b)(236v+b) = 13924 [H(F(x,y))−A0] + b².          (*)

Proof: the fusion matrix is as in the archive,
    M=[h,U−h,d−h,H−h;0,Q,0,V−h;0,0,k,e−h;0,0,0,h].
On W its only difference is u(E12+(27/59)E14). After converse the column difference is v(E24+(27/59)E14). For the rooted triangle h_S=1,Q_S=4,U_S=V_S=3,d_S=e_S=1,k_S=0. Thus the bilinear coefficient in the actual H is 4, and each linear coefficient is 4(U0−h)+(2+27/59)h=4U0−91h/59=b/59. Equality of the linear coefficients also follows by converse symmetry of the rooted spacer. Multiplying out proves (*), including all baseline terms. Since U0≥h by the path consisting only of the root, b≥145h>0. No signed subtraction is treated as a tournament construction; equation (*) is an inverse relation on the ACTUAL outputs.

## Distinct-count theorem
On these 10m+3 vertices, the family realizes
    4^m exp(−O(m/log m))
distinct Hamiltonian counts (in the sense of matching exponential upper and lower bounds). Its exponential rate per vertex is log(2)/5. This does not say they cover an interval.

Proof: the number of ordered input pairs is M²=4^m exp(−O(log m)). Each distinct u gives a distinct positive integer z=236u+b. All z are exp(O(m)): the inheritance gives a fixed-dimensional matrix product bounded by a constant^m. For any fixed returned H, equation (*) determines one positive integer product z_x z_y. The number of ordered pairs with that product is at most its divisor count. Uniformly for positive integers R≤exp(Cm), τ(R)≤exp(O_C(m/log m)): split its primes at sqrt(m); the small primes have at most O(sqrt(m)) distinct sites each exponent O(m), contributing exp(O(sqrt(m) log m)); the large primes have total exponent O(m/log m) by their sizes and contribute at most 2 to the power of that exponent sum. Thus every output fiber is subexponential, giving the lower bound. The input count bounds the upper. No randomness or unproved multiplicative independence is needed.

By symmetry each unordered input pair has the same H regardless of order. It is tempting to extrapolate unique factorization over this digit bank, but the divisor bound alone cannot. In direct exact matrix checks m=2..10 every unordered pair happens to give a distinct count: at m=10, M=126 yields 8001 counts. All 22,551 ordered pair products in that range satisfy (*) exactly. This is finite evidence only; the theorem allows subexponential collisions beyond the observed range.

## Random archive lenses
- [S266 nonunique smooth factorization and core frequency](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S266.md): integer products need not identify a strong-core word; here the factor pair bounds actual output multiplicity.
- [S247 conserved-charge safe swaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S247.md): a fixed charge creates a better-behaved slice. Fixed Hamming weight and terminal bit here are the two exact charges canceling the independent linear debts.
- [S125 Fibonacci numeration ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S125.md): a physical digit representation and an integer landing theorem are separate. Our sparse digits remain sparse after multiplication even while almost all input-pair information survives.
- Peer [Fermat's composite triple factor trap](https://github.com/eliottcassidy2000/each-problem/commit/c4363d098767a9ad41004995e633305d48e8fe3f): the actual integer factors, rather than a formal balanced exponent split, decide equality and cost. Here completed factors give the exact collision tariff, not evidence of coverage.

Next: prove or disprove unique unordered products on the fixed-weight physical digit bank; base-5/64 coefficients have finite carries that can eventually interfere. Even uniqueness would not establish interval overlap. Chan–Pak remains open.
