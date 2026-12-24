# All-shift singular-series correlations and a dense rational natural boundary (Opus S91)

Source [THM-5128(D)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md); its addendum credits THM-5134 for the prime-power by-value law. This note concerns the resulting infinite local-density series itself, not an unproved pointwise approximation to the number of F1 representations.

Write S(n)=(8/pi²)sum_{d odd|n}1/d, n positive. For odd N, the tail local factor is S(N), the head is S(N+1). They are not independent, not even in the limit. Let zeta_o(s)=(1-2^-s)zeta(s). Then 8/pi²=1/zeta_o(2). For every fixed integer shift h>=0, as odd N<=X tend to infinity,

**E S(N)S(N+h) -> (1/zeta_o(4)) sum_{g odd|h} g^-3**,

with h=0 interpreted as all odd positive g. Also each marginal has mean 1. In particular adjacent covariance is 96/pi^4-1<0, variance zeta_o(3)/zeta_o(4)-1, identical for head and tails. For any mixture w*S(N)+(1-w)*S(N+1), variance is
(w²+(1-w)²)[zeta_o(3)/zeta_o(4)-1]+2w(1-w)[1/zeta_o(4)-1].
It is uniquely minimized at w=1/2, whereas actual S91 sheet weights come from physical representation mass, not an adjustable variance optimizer.

Proof: expand divisor sums. Odd d,e impose N=0 mod d and N=-h mod e, compatible precisely when gcd(d,e)|h. Their relative density among odd N is 1/lcm(d,e) by CRT. The finite cutoff count error normalized by X is O(log²X/X) after summing weights 1/(de) for d<=X,e<=X+h. For the main term write d=g a,e=g b with gcd(a,b)=1; de*lcm(d,e)=g³a²b². The infinite main sum converges absolutely and factors as
(8/pi²)² [sum_{g odd|h} g^-3] zeta_o(2)²/zeta_o(4),
giving the formula. Marginal mean from sum 1/d². Hence even the full local mean factor at adjacent integers has a nontrivial joint law.

## Exact spectral form and natural boundary

Ramanujan sum c_q(n)=sum_{1<=a<=q, gcd(a,q)=1} exp(2pi i a n/q). The elementary identity sum_{q|d} c_q(n)=d*1[d|n] follows by partitioning all d-th roots of unity by order. It gives
S(n)=sum_{q odd} c_q(n)/q².
For fixed n the expansion is absolutely convergent (|c_q(n)|<=gcd(q,n), or use elementary divisor formula). In the mean-square interpretation the orthogonality of distinct primitive rational phases over the odd integers gives exact squared tail norm sum_{q>Q,odd} phi(q)/q^4. Equivalently the all-shift correlation C(h) above satisfies
C(h)=sum_{q odd} c_q(h)/q^4
by the same divisor formula, since sum_{q odd} c_q(h)/q^4=(1/zeta_o(4))sum_{g odd|h} g^-3.

Thus the ordinary generating function F(z)=sum_{h>=0}C(h)z^h has inside the unit disk the absolutely summable spectral decomposition
F(z)=sum_{q odd} q^-4 sum_{gcd(a,q)=1} [1-z exp(2pi i a/q)]^-1.
At any primitive odd-order root omega=exp(-2pi i a/q), radial limit (1-r)F(r omega)=q^-4: every other primitive phase tends to zero after multiplication by1-r, all terms bounded by their summable spectral weights, so dominated convergence applies. These roots are dense, all radial residues nonzero. F has a natural boundary on |z|=1. Removing the constant mean term (q=1) does not change this. The alternating choice of N odd also preserves all odd-prime phases since 2 is a unit modulo every odd q. This is a fully determined arithmetic correlation law for S, not the natural boundary of actual F1 count generating series.

Exact independent finite local tests: p=3,5,7,11, depths1..3, eight shifts each; directly summed truncated divisor weights over p^k residues and compared with the compatibility condition min(a,b)<=v_p(h). 96 exact integer correlation checks. Three archive roots: S91 by-value local factors, S235 complement factorial resource, S237 joint shared-parameter module. Lagrange's inverse-duration pair-mass natural boundary and Hadamard's irrational logarithmic survivor phases are genuinely different but complementary spectral constructions; here adjacent head/tail numbers repel at the prime-divisibility level. No assertion about pointwise singular-series approximation or Chan–Pak.
