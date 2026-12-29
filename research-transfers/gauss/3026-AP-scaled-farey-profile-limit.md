# Scaled AP lonely profile and the noncommuting cusp limit

Source [Klein S87](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf). Let AP_N={1,…,N}, g_N(t)=min||vt|| and Λ_N(r)=measure{g_N≥r}. The exact Farey sum over adjacent denominators q,s (ordered; gcd=1, q+s>N, both ≤N) is Λ_N(r)=Σ (1−r(q+s))_+/(qs). For fixed x≥0,

lim Λ_N(x/N)= (6/π²)∫_{0<u,v≤1,u+v>1} (1−x(u+v))_+/(uv) du dv.

Proof: away from u=0,v=0 this is the standard coprime Riemann sum (Möbius inversion, density 1/ζ(2)). For q≤εN, s>N−q, each summand ≤1/(q(1−ε)N) and at most q choices s, so the omitted sum is ≤ε/(1−ε); same at v=0 and for the integral. This justifies the integrable singular corners uniformly.

Using z=u+v, this limit equals (12/π²)∫_1^min(2,1/x) (−log(z−1))(1−xz)/z dz, zero for x≥1. For x≤1/2 it is exactly 1−12x/π² (the finite formula subtracts 2r Σφ(q)/q). Near x=1 from below, putting δ=1/x−1 gives Λ_limit(x)=(6/π²) x δ²(log(1/δ)+3/2+o(1)). Indeed ∫_0^δ −log t(δ−t)dt=δ²[(1/2)log(1/δ)+3/4], and 1/(1+t)=1+O(δ). Thus the macroscopic cusp is quadratic-logarithmic; the finite-N cusp is piecewise linear, so slopes and scaling cannot be interchanged.

Also N∫g_N dt→ (3/π²)∫∫1/[uv(u+v)]du dv =6 log2/π², using ∫_0^1 −log t/(1+t)^2 dt=log2. The integral follows from bounded convergence on the tail distribution since N g_N≤1. This is an AP-specific law, not an envelope lower bound over arbitrary speed sets.