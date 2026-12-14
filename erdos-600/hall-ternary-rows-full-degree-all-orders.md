# Ordinary ternary Hall rows attain the full gauge degree at every order

For every n≥3 there is an n-column instance with n equal-shape ternary exits, positive integer physical coefficients, and exactly three incidences per column, whose optimal physical gauge error has algebraic degree n. Thus the [general n-column degree bound](https://github.com/eliottcassidy2000/math/blob/5c2a013136916e141f454765326db623a24ae224/research/ramanujan_hall_gauge_algebraic_degree_multivalent_proxy_20261214.md) is already sharp in arity three at every order. This extends the [equal-shape cubic example](https://github.com/eliottcassidy2000/math/blob/85b788fa619f5201b4305b063dc6f920bafed16f/research/erdos600_hall_equal_shape_three_parent_cubic_radius_20261214.md). It concerns proxy error, not fixed-matrix leakage or the fixed-order Erdős gap.

## A cyclic load matrix with an Eisenstein characteristic polynomial

Choose a prime p and an element ω∈F_p of exact order n. This follows, for example, by taking an integer a divisible by n and sufficiently large, and a prime p dividing Φ_n(a)>1. The constant term of Φ_n is 1, so p does not divide n or a. Since x^n−1 is squarefree mod p, its cyclotomic factors have disjoint roots there, forcing the order of a mod p to be n. Let r_i∈{1,…,p−1} represent ω^i for i mod n. Let S be the cyclic shift S e_i=e_(i+1). For a positive large multiple M of p set
```
m_i=2M+r_i,
B=(S²−S) diag(m_i),
A=3M I+B+p E_00.
```
Modulo p, conjugation by S takes B to ω^(-1)B. Thus if the coefficient of x^(n−j) in its characteristic polynomial is c_j, similarity and rescaling give c_j=ω^(−j)c_j. For 0<j<n this forces c_j=0. Also det B=0 because S²−S=S(S−I). Hence the characteristic polynomial of B+pE_00 reduces to x^n.

Its constant term is divisible by p but not p². Indeed det(B+pE_00)=p cof_00(B). The cofactor is a unit mod p: adj(S−I)=±J, as can be seen from its two constant nullvectors and the triangular matrix left by deleting row and column 0. Multiplication by S permutes this all-ones matrix up to sign, and right multiplication by diag(m_i) multiplies the 00 cofactor by the product of the other m_i, all units mod p. Therefore det(xI−B−pE_00) is Eisenstein. Translating x by 3M shows that every eigenvalue of A has degree n.

## The eigenvalue really is the physical optimum

As M grows through multiples of p, (A−3M I)/(2M) tends to S²−S. Zero is a simple eigenvalue of this limit, with left and right eigenvectors both 1: on the eigenmodes of S, the eigenvalues are ζ²−ζ, vanishing only at ζ=1. Continuity at a simple real root gives a real eigenvalue α of A near 3M in relative scale, and left and right eigenvectors q and μ which can be normalized to tend coordinatewise to 1. For instance choose the simple root near zero in the scaled characteristic polynomial and take a consistent nonvanishing column of its adjugate, and do the same for the transpose. For sufficiently large M both are positive and each q_i lies between 0.9 and 1.1.

On row i put the three coefficients m_i at column i, H_(i+1)=4M+p·1[i+1=0] at column i+1, and L_(i+2)=M at column i+2. All indices are mod n; for n=3 the row supports coincide but the rows are distinct. At gauge μ these gauged coefficients are respectively the median, high and low for large M, since their scaled limits are 2, 4 and 1. Repair to the median on every row. The gauged error at column v is then
```
(H_v−L_v) μ_v − m_(v−1) μ_(v−1) + m_(v−2) μ_(v−2)
   = (A μ)_v = α μ_v.
```
The division by μ_v is precisely the physical column error, so the radius is at most α.

For the lower bound, in each row give signed charges +q_(i+1) at its designated high column, −q_(i+2) at the designated low column, and q_(i+2)−q_(i+1) at its median. They sum to zero, and their absolute sizes respect the q bounds, including at the median because all q are near 1. The resulting column coefficient vector is A^T q=αq. The [signed-flow dual](https://github.com/eliottcassidy2000/each-problem/blob/d399748c27d109656bf325a3dc2cddea89e8dfc1/erdos-600/hall-gauge-dual-flow-sharp-degree-two-parent.md) therefore forces every possible gauge error to be at least α, regardless of the competing endpoint ordering. Hence α is the optimum and has exact degree n.

The finite-field similarity only certifies irreducibility; the near-constant real vectors certify the physical minimax problem. Neither certificate may be substituted for the other.
