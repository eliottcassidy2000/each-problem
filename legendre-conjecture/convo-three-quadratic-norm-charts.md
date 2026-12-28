# Three quadratic norm charts replace the two-shore prime-power detector

Source traversal: convo.md, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, lines 30801–31200 (random chunk 78 of 120; first completed range). Source discusses the Gaussian eighth wedge, normalized even tournament parity, and Legendre's square shell. This is a new deduction, not a solution of Legendre.

## Exact primitive-orbit register

For an odd m>1 and K in {Q(i), Q(sqrt(-2)), Q(sqrt(2))}, let J_K(m) count conjugation orbits of integral ideals of absolute norm m which are primitive (not divisible by the ideal (p) for any rational prime p). All three rings of integers are norm-Euclidean: after nearest-integer rounding of the two coefficients, absolute norm of the remainder is at most 1/2, 3/4, 1/2 respectively. Thus these ideal orbits also equal primitive integer norm-form representations modulo units and conjugation. In the real chart the unit quotient is essential; without it there are infinitely many representations. In the Gaussian chart J is exactly the primitive open eighth-wedge count.

Write m=prod p_i^a_i and r=omega(m). All odd p are unramified in these three fields. If any p_i is inert in K, its ideal factor is (p_i), which is forbidden by primitivity. Otherwise each split p_i has two conjugate primes; the full exponent a_i must lie entirely on one shore, because using both divides the ideal by (p_i). There are 2^r choices, with conjugation free for m>1. Therefore J_K(m)=2^(r-1) if every prime dividing m splits, and 0 otherwise.

Use the two independent binary characters chi_{-4}, chi_8 on odd integers. Their product is chi_{-8}. Let R(m) be the F_2-rank of the sign vectors (chi_{-4}(p_i),chi_8(p_i)), encoded +1 as 0 and -1 as 1. The available charts are exactly the nonzero linear forms annihilating every sign vector. Consequently

    J_{-4}(m)+J_{8}(m)+J_{-8}(m)
      = 2^(omega(m)-1) (2^(2-R(m))-1).

In particular, its parity is exactly the prime-power indicator, including even exponents. For r=1 the factor in parentheses is either 3 or 1, odd; for r>=2 every term is even. If rank=2 every chart is empty, also proving compositeness. Where the sum is nonzero its 2-adic valuation reads omega(m)-1 exactly. No calculation of U_{2m}, and no separate check of inert prime powers, is required. This does not make prime detection asymptotically easy.

Three charts are minimal among XOR banks of nontrivial quadratic characters modulo 8: at p=17 all three split, so any successful bank has odd size; a single chart misses a residue type (3,5,7 occur as primes). For rank d>=2 the same result holds for the full 2^d-1 nonzero character bank at primes coprime to its conductors: the sum is 2^(r-1)(2^(d-R)-1), and when r=1 its second factor is always odd. This is a character-annihilator proof, distinct from evaluating the original Gaussian and tournament detectors.

## Prime extraction, square shells, and the proper-power error

Let H(m) be the above sum reduced to 0 or 1. On odd integers m>1, the exact prime indicator is

    1_prime(m) = sum_{k>=1, u>=2, u^k=m} mu(k) H(u).

For m=p^a the sum is sum_{k|a} mu(k); for all other m every term vanishes. For a nonsquare m all relevant k are odd.

Let N(n) count odd m strictly between n^2 and (n+1)^2 with H(m)=1. Then Legendre's conjecture for n>=2 is equivalent to N(n) > the number of proper prime powers in that shell. Every such power has odd exponent a>=3. Assign it a prime divisor q of a, so m=u^q, u=p^(a/q), and q<=2 log(n+1)/log 3. For each q>=3 there is at most one integer u in the interval (n^(2/q),(n+1)^(2/q)), since the derivative of x^(2/q) is <1 for x>=1. Hence the proper-power count is at most pi(2 log(n+1)/log 3), in particular O(log n/log log n). The total von Mangoldt weight of proper powers is at most 2 log(n+1) times the reciprocal-prime sum over 3<=q<=2 log(n+1)/log 3, so O(log n log log log n) asymptotically (or O(log n log log n) using only the harmonic bound). This improves the transcript's O(log^2 n) contamination estimate, but leaves the central lower bound on shell mass open.

## Connections and next question

- Euler's same-thread Fibonacci norm-orbit result: a norm value alone can lose a marked sign sheet. Here all split-prime assignments are retained until the single global conjugation is taken; quotienting each prime independently would erase the factor 2^(r-1).
- [Rapidity topology / Mobius double cover](https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd): the Pell chart must first remove the infinite unit translations, then take the conjugate reflection. The finite norm window replaces the Gaussian wedge.
- [Resonant-neighborhood witness versus exact Farey point](https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15): no single quadratic chart covers all prime phases; the three-character bank proves an exact cover at the phase level, but not a positive count on a shell.
- [Primorial narrow-window binder](https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287): the q-root window has width <1, giving one candidate per exponent prime rather than charging every lattice point as a possible contamination.

Next: obtain a shell lower bound for the union of parity-selected primitive norm forms without assuming statistical independence. The formula is pointwise and exact, but cancellation between composites in the aggregate still poses the same prime-distribution difficulty.
