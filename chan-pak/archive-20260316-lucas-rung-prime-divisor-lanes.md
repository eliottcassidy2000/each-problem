# Prime divisors of a Lucas doubling rung occupy two exact lanes

[Archive source](https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f).

For m=2^r, r≥1, let p be a prime divisor of L_m. The rung is odd. The prime 5 cannot divide it: the golden polynomial has repeated nonzero root mod 5, so the trace of the m-th matrix power mod 5 is twice a nonzero power. For all other p, let λ,μ be the roots of X²−X−1 in F_(p²). They are distinct and μ=−λ⁻¹. Since m is even, L_m=0 gives λ^m+λ^(-m)=0, or λ^(2m)=−1. As 2m is a power of two, λ has exact order 4m.

If the roots are in F_p then p≡1 mod 4m. Otherwise Frobenius exchanges the roots, λ^p=−λ⁻¹, so p≡2m−1 mod 4m. For the first composite rung m=32, 1087≡63 and 4481≡1 mod 128: its factors occupy different lanes. These lanes concern the discriminant 5 of the Lucas recurrence, not the discriminant −3 of Eisenstein geometry. A split factor under the latter test is not, by itself, a mechanism that forces a rung to be composite.
