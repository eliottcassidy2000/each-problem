# Perron score resolvent: exact departure from regular spectrum

Archive [S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae) says real parts of tournament adjacency eigenvalues are universally (n−1)/2 or −1/2. This is only true in the regular case; transitive order has all eigenvalues zero.

Let A=(J−I+S)/2 be ordinary adjacency, S skew, e=1/√n, w=S e=s/√n, P=I−ee^T, and K the skew compression of S to e⊥. In this basis
A = [[m, −w^T/2],[w/2, (−I+K)/2]], m=(n−1)/2.
Every eigenvalue λ with eigenvector z has Re λ=(|1^*z|²/||z||²−1)/2, since S is skew-Hermitian. Thus real parts are in [−1/2,m]. Equality at m forces z parallel to 1 and consequently regularity. If all real parts lie in those two endpoints, trace zero forces one at m; hence the endpoint spectral assertion is equivalent to regularity.

For the Perron root ρ≥0, choose a nonnegative real eigenvector, whose e-coordinate is positive. Since x=ρ+1/2>0, the compressed block is invertible. Schur elimination gives the exact scalar equation
m−ρ = (1/4) w^T (xI−K/2)^(-1)w
= (x/4) w^T (x²I−K²/4)^(-1)w.
The second equality follows from cancellation of the antisymmetric part. Hence

x ||s||²/[4n(x²+||K||²/4)] ≤ m−ρ ≤ ||s||²/(4nx).

This is positive precisely for nonregular tournaments. The actual gap depends on the distribution of the named score vector among compressed skew eigenspaces: a scalar spectrum alone does not tell the answer without this port. The exact equation also applies to reducible tournaments (nonnegative Perron vector, positive e-coordinate).

A universal coarse consequence is m−ρ ≥ ||s||²/(6n²). To see it, ||K||²≤n(n−1)/2 by the Frobenius bound and paired singular values on a skew matrix. If x≥n/4 then x²+||K||²/4≤3n²/8, so the displayed lower bound gives at least ||s||²/(6n²). If x<n/4 then gap>n/4, and ||s||²≤n(n−1)²≤n³ supplies the weaker but sufficient ||s||²/(6n²). This is a quantitative spectral stability statement, not sharp.

Related [DRT fourth-cycle stability](https://github.com/eliottcassidy2000/each-problem/commit/a8c890b84430977beddcad8c24fb1f827869e139) concerns common-neighbor variance inside the regular score class; here the named port vanishes there. The [mixed two-port response](https://github.com/eliottcassidy2000/each-problem/commit/d1a1b1ab8f86775fcd82bcb7fc28eafbe02e5a67) likewise uses a compressed skew form but over local residue rings. Do not infer Hamilton extremality from this Perron bound.
