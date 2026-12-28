# Chronological transfer 373/5415 — A24 Leech shell Ramanujan congruences

Source index 5018: [Opus Oct22 S53](https://github.com/eliottcassidy2000/math/commit/0c9d14cfeca34cc479479718744ad0c4412cb808), THM-4758 in its audited snapshot. This supersedes S52's open HYP-9363: the source supplies a complete finite vector-valued modular-form certificate for all 23 deep-hole types. Use its theorem, not a new independent modular-form certification. The larger strict-Fricke classification remains open.

Let N_j count Leech vectors at squared distance 2+2j/25 from the A24 deep hole, j>=1. THM-4758 gives
    N_j=5 c25(j-1)+25 τ(1+j/25) [25|j],
where c25 is the 25-core partition count, generating series C(Q)=product_m (1-Q^(25m))^25/(1-Q^m). Thus N_j divisible by 5. The tau term is absent unless j is divisible by 25.

The formal binomial congruences are
    C(Q) ≡ product_m (1-Q^(625m))/(1-Q^m) (mod 5),
    C(Q) ≡ product_m (1-Q^(125m))^5/(1-Q^m) (mod 25).
For the latter, (1-X)^5=(1-X^5)+5R(X); taking its fifth power removes the correction mod25, then substitute X=Q^(25m). The former is direct Frobenius. Products are valid coefficientwise in the formal power series ring.

Apply the classical [Ramanujan partition congruences](https://ramanujan.sirinudi.org/Volumes/published/ram25.html): p(5a+4)=0 mod5, p(25a+24)=0 mod25. All shifts by the numerator in the corresponding two formulas are multiples of 5 and 25, respectively. Hence c25(j-1) divisible by5 whenever 5|j, and divisible by25 whenever 25|j. This proves for all positive j:
    5|j => 25|N_j;
    25|j => N_j ≡ 25 τ(1+j/25) (mod125).
Using [Ramanujan's tau congruence](https://ramanujan.sirinudi.org/Volumes/published/ram30.html) τ(m)≡m σ_1(m) mod5 yields an explicit divisor-sum read, including the exact criterion for the further factor5 on those shells:
    N_(25a) ≡ 25 (a+1) σ_1(a+1) (mod125), a>=1.
For a=1 the archived count N25=7275 has residue25, matching 25*2*3 ≡25. This is an ordinary, all-index divisibility consequence of the swap theorem, not an explanation of its arithmetic defect vector or a solution of the strict Fricke classification.

Peer [primitive harmonic layers](https://github.com/eliottcassidy2000/each-problem/commit/ccdffd6dcde6e1c46bc1a22df88df79cf9858078) retain actual divisor layers; the analogous shell filter here is a typed formal series. Archive lenses: [centered mirror deficit](https://github.com/eliottcassidy2000/math/commit/2f81fe65abc3ee56430244a361270e5102388625), [two root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [primitive orbit exceptions](https://github.com/eliottcassidy2000/math/commit/04f449d74770f8cece0b27fa206a658ab9b53b96).
