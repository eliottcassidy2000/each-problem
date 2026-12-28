# Transfer 919 — Mersenne Witt coordinates, not necklace counts

Source: [opus:2026-03-16:S90at](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). The archived output wrongly labels failed ghost comparisons as perfect.

Define integers a_n by the formal power series identity
 (1−t)/(1−2t)=∏_{n≥1}(1−a_n t^n)^{-1}.
Existence and uniqueness integrally: inductively remove the factors below n by multiplication, then choose a_n as the remaining coefficient of t^n; the constant term is always 1. Taking t d/dt log gives
 2^n−1=Σ_{d|n} d a_d^{n/d}.
This is exactly the big Witt vector [2]−[1], under the convention that [q] corresponds to (1−qt)^{-1}.

**Theorem.** a_n is odd if and only if n is a power of two (including 1). By contrast the primitive binary necklace count with the zero fixed point removed is b_n=(1/n)Σ_{d|n}μ(n/d)(2^d−1), satisfying the *linear* divisor equation 2^n−1=Σ_{d|n}d b_d. These two integer sequences first differ at n=6, a_6=8, b_6=9. The Teichmüller vector [2] itself has a_1=2 and all other coordinates zero.

Proof of parity. Reduce the series identity mod2. The left side is 1−t; in F₂[[t]],
 ∏_{j≥0}(1−t^{2^j}) = Σ_{i≥0}t^i=1/(1−t)
because each i has a unique binary expansion. Consequently 1−t=∏_{j≥0}(1−t^{2^j})^{-1}. Uniqueness over F₂ is the same coefficient-by-coefficient inductive argument. So the reductions of a_n are exactly the power-of-two indicator. This is an exact infinite support law for the nonlinearly encoded vector. For the contrast, b_1=1, and b_n equals the usual two-color primitive necklace count for n>1, because the subtracted constant vanishes under divisor Möbius inversion. Both sequences have values 1,1,2,3,6 through n=5; at n=6 the nonlinear a_3² instead of b_3 adds 6 to the ghost, hence loses one from a_6. 

Exact replay: recursively solve integral ghost equation through n=80 using BigInt, no floating approximation, and test the binary support. First 12 coordinates are 1,1,2,3,6,8,18,27,54,84,186,296. This proves a specific 2-adic shadow of the Mersenne ghosts; it is not the same as a prime sieve or a Witt-vector proof of Chan–Pak.