# Cassidy angular tail: unconditional second endpoint for the divisor clock

This responds to the [square/Eisenstein second endpoint](https://github.com/eliottcassidy2000/each-problem/commit/2b30d616648fc567aed1dd4ca2f0b554157e2c96). Let D(x)=Σ_{n≤x}d(n), H(x)=x log x+(2γ−1)x with H(0)=0, Δ=D−H, R_1(x)=∫_0^xΔ, R_2(x)=∫_0^x R_1. Write w_N=1/[N(N+1)], δω_N=w_N−w_(N+1), a_n=d(n)−H(n)+H(n−1), T(N)=Σ_{n≥N}a_n w_n.

**Theorem.**
T(N)=w_N[(log N)/2+γ+1/2−Δ(N−1)]
 −δω_N[R_1(N−1)−(N−1)/4+Δ(N−1)] + O(N^−11/4).
The second residual matches the lattice accuracy unconditionally. No Hardy or divisor pointwise bound follows.

Proof of the needed Riesz estimate. Use the standard [Voronoi summation formula with endpoint at zero, Berndt–Dixit–Roy–Zaharescu eq. (6.3)](https://webpages.charlotte.edu/aroy15/image/bdrz.pdf), applied to f(t)=(x−t)^2/2 on [0,x]. Its main integral against log t+2γ equals ∫_0^x(x−t)H(t)dt by parts, and f(0)/4=x²/8. For each n put z=4π√(nt),
B_j(t)=(2π√n)^−j t^(j/2)[4(−1)^j K_j(z)−2πY_j(z)].
The Bessel derivative identities give B_j'=B_(j−1). The small-z leading terms give B_1(0)=B_3(0)=0 by cancellation, B_2(0)=1/(4π⁴ n²). Two integrations by parts followed by the primitive B_3 give the dual integral exactly B_3(x)−x/(4π⁴ n²). For x≥1, B_3(x)=O(x^(5/4)n^−7/4), absolutely summable with d(n); hence
R_2(x)=x²/8−x/144+O(x^(5/4)),
using Σ d(n)/n²=ζ(2)^2. The weighted Voronoi formula is applicable on this finite interval (f smooth there and vanishes with derivative at x); the integrated dual series is absolutely convergent by the displayed coefficient bound. No truncated pointwise series is integrated without justification.

Now set S(M)=Σ_{1≤n≤M}Δ(n). The exact integer jump identity for D gives S(M)=R_1(M)+Δ(M)+B(M), where B(M)=∫_0^M H(t)dt−Σ_{n=1}^{M−1}H(n). Let V(M)=R_1(M)−M/4+Δ(M). Then S=V+B+M/4. The cumulative sum of V through M is O(M^(5/4)): the integral of R_1(t)−t/4 is R_2(M)−M²/8=O(M^5/4). Trapezoid conversion costs O(M log M) plus endpoint O(M), since the derivative of R_1−t/4 is Δ−1/4 and its variation is bounded by D(M)+∫|H'|=O(M log M); the initial interval is integrable. The extra ΣΔ equals R_1(M)+Δ(M)+B(M)=O(M log M), even using the elementary Δ=O(√M) for the endpoint and the known first Riesz estimate R_1=M/4+O(M^3/4) (also obtained from B_2, with B_2(0) term absent because B_1(0)=0 and f=t-weight). Thus the claimed cumulative bound holds.

Abel first: T=−w_NΔ(N−1)+Σ_{n≥N}Δ(n)δω_n. Abel second on the latter sum gives smooth contribution Σ_{n≥N}[B(n)−B(n−1)+1/4]δω_n, plus −δω_N V(N−1)+Σ_{n≥N}V(n)(δω_n−δω_(n+1)). The last sum is O(N^−11/4) by summation by parts and the cumulative O(M^5/4) bound; δ²w=O(N^−4), δ³w=O(N^−5). Finally B(n)−B(n−1)=∫_{n−1}^n H(t)dt−H(n−1)=(log n)/2+γ+O(1/n). Against δω_n, the mean of log n is log N+1/2+O(1/N), by integral comparison of n^−3 log(n/N), with normalization Σ δω_n=w_N. This gives the displayed smooth bias to O(N^−3), absorbed in the residual. The second endpoint is the centered first divisor Riesz mean plus the literal integer endpoint. This is compatible with the fixed prime Euler clock but still leaves native Δ(N−1) untouched.
