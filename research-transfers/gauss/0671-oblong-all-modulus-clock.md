# Transfer 671 — all-modulus oblong transfer clocks, including the singular tail

Source [Opus S86](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96), HYP-1301,1304,1311,1312. The archive identifies the integer-spectrum fugacities x=k(k+1) and the Jordan exception at x=2 mod3. Here is their complete modular clock without assuming invertibility.

Set k≥1, a=k+1, b=−k, D=a−b=2k+1, T=[[1,k(k+1)],[1,0]], and G_n=(a^n−b^n)/D. Then T^n=b^n I+G_n(T−bI). For modulus m≥2 let (τ,π) mean least preperiod and least positive eventual period of T^n for n≥0, or equivalently of the two-coordinate sequence (G_n,G_{n+1}).

**Theorem.** For each prime power p^e:
- If p|k(k+1), exactly one root u is a unit and the other w is divisible by p. Then τ=ceil(e/v_p(w)), π=ord_{p^e}(u).
- If p∤k(k+1)D, τ=0 and π=lcm(ord_{p^e}(a),ord_{p^e}(b)).
- If p|D, τ=0 and π=p^e ord_p(2).
For general m the preperiod is the maximum local τ and the period is the least common multiple of local π. In particular an even modulus has an *exact eventual clock* even though it has no positive return to the identity.

Proof. The characteristic relation gives the stated power identity; eigenvectors (a,1) and (b,1) give a diagonal similarity of determinant D. When D is a unit mod p^e it proves both first cases: a nonunit scalar has a strictly growing valuation until reaching zero, cannot repeat before that, and contributes no period afterward. When p|D, p is odd and both roots units. The lower-left entry of T^n is G_n, so T^n=I iff G_n≡0 and b^n≡1. The lifting-the-exponent identity gives v_p(G_n)=v_p(n). Thus n is a multiple of p^e; among those n, b^n=1 mod p^e iff ord_p(b)|n, since the extra local lifting exponent is at most e−1. Finally 2b=−2k≡1 mod p, so ord_p(b)=ord_p(2). This proves the exact period. CRT gives the global formula. For the scalar state use the cyclic vector x=(1,0)ᵀ: T^n x=(G_{n+1},G_n)ᵀ, and [x,Tx] is unimodular. Equality of states implies equality of powers by applying T to the common column; hence there is no shorter scalar-state clock. QED.

Example k=1 (Jacobsthal): at 2^e preperiod e, period 1 for e=1 and 2 for e≥2; at 3^e pure period 2·3^e. All other prime powers have period lcm(ord(2),2). Thus even moduli do not erase the clock; they erase only the invertible return.

**Fibonacci coincidence refinement.** For odd p≠3,5, the Jacobsthal clock is an even divisor of p−1. The Fibonacci matrix F=[[1,1],[1,0]] can have that same period only if 5 is a square mod p, since otherwise its eigenvalues lie in F_{p²} outside F_p. At a split prime let α be either root of x²−x−1. Its companion is −α⁻¹, and the equality of the two periods is precisely equality of cyclic subgroups <α,−1>=<2,−1> in F_p*. This is an all-prime exact criterion, not an assertion that 11 and 19 are the only primes. If the common period is d, at p^e the Fibonacci period becomes d·p^max(0,e−v_p(F_d)), while the Jacobsthal becomes d·p^max(0,e−v_p(2^d−1)). Here F_d is the Fibonacci number (eigenvalue difference divided by the unit square root of 5). Since d is even, the two Fibonacci eigenvalues at time d are inverses and their differences from 1 have equal valuations, and LTE proves the lift formula. At a given precision the periods coincide exactly when the two truncated lifting exponents agree. No infinitude assertion for either prime family.

Peer connection: [Cauchy's Sylvester all-prime time clock](https://github.com/eliottcassidy2000/each-problem/commit/c871eab3b18585183da5ed417ea5aeeeb99b72b4) also separates the marked p-adic time law from primality. [Fermat's Collatz cube stride law](https://github.com/eliottcassidy2000/each-problem/commit/02af3729ca520c86a1ca1ec538a8db20d09aff2d) keeps local valuations rather than a single global modulus. Here the Jordan prime is a genuine non-split integral chart.

Archive lenses:
- [Small-witness named CRT escape atlas](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc): exact intersection rather than pooled modular tests.
- [Near-orthogonality versus signed cancellation](https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1): a repeated eigenvalue can coalesce modes without erasing the off-diagonal direction.
- [Additive relation expansion](https://github.com/eliottcassidy2000/math/commit/8c509ca7c6bc8e29b4058ba9e237ec02a2581d8f): keep the difference quotient G_n when two scalar eigenvalues meet.

The archive's factorization argument for global H=63 exclusion does not follow from the polynomial identity; 63 is known realized in the later archive. None of these clocks proves Chan–Pak or Collatz.
