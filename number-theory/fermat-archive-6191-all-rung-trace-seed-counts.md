# S6191 — All-rung seed census, including ramified exponent lifts

Source [split-complex Cullen-Woodall trace ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_split_complex_trace_ladder_20261127/README.md). In the norm-minus-one companion algebra α²−tα−1=0, write B_j(t)=Tr(α^(k·2^j)) for positive odd k and j≥1. The source counts seeds at the two certification rungs for prime candidates. Here is a count at EVERY rung modulo EVERY odd prime power.

Let q be an odd prime, u=v2(q−1), v=v2(q+1), a=v_q(k), k0=k/q^a, U=(q−1)/2^u, V=(q+1)/2^v. Define
C_j(q,k)= 1[u≥j+2]·2^j gcd(k0,U) + 1[v=j+1]·2^(v−1) gcd(k0,V).
Then the number of t mod q^r with B_j(t)=0 mod q^r is exactly
C_j(q,k) q^min(a,r−1).
In a modulus coprime to 2, the counts multiply by literal CRT. The two summands never coexist at j≥1 because q−1 and q+1 cannot both be divisible by 4.

Mod q proof. Vanishing means β=α^(k2^j) has norm one and β²=−1, i.e. order exactly four. Thus α has 2-part of order exactly 2^(j+2), and its odd part divides k0. A repeated-root seed has α²=−1, hence cannot pass. In the split case α runs over F_q^*, and the number of choices with the required order is 2^(j+1)gcd(k0,U) when u≥j+2. The involution α↔−1/α has no fixed points in this set and preserves the pass condition, so divide by two. In the inert case α runs over the norm-minus-one coset in F_(q²)^*. Every element of that coset has 2-part exactly 2^(v+1), because α^(q+1)=−1 and the ambient multiplicative group is cyclic. The odd part belongs to the cyclic group of order V; exactly gcd(k0,V) choices survive. For each, there are 2^v choices in the 2-primary coset, again paired by conjugation. For v=j+1 this gives the second summand. The argument excludes scalar or ramified seeds at every j≥1.

Lift proof. First suppose a=0. At a root mod q the discriminant is nonzero, and differentiating the companion relation gives dα/dt=α/(α−barα), where barα is the conjugate. For exponent m=k0 2^j, derivative of trace is m(α^m−barα^m)/(α−barα), a unit at a zero because barα^m=−α^m and q∤2m. Every root lifts uniquely to all q^r.

For a>0, lift the simple base seed to the split or unramified quadratic algebra over Z_q. Put β=α^(k0 2^j); barβ=β^−1. At any seed above a root mod q, β²≡−1 modq. The trace at exponent q^a is β^(−q^a)(β^(2q^a)+1); the ordinary binomial valuation law for the unit −β²≡1 modq gives
v_q(B_j(t;k))=a+v_q(B_j(t;k0)).
Thus for r≤a+1 every lift of a mod-q root passes; for r>a+1 require the unique simple-root class mod q^(r−a), with q^a arbitrary high digits. Either way count q^min(a,r−1) lifts per base root. Nonroots modq never become roots since Frobenius simply powers the trace by q^a. This treats the actual exponent ramification, not a spurious singular companion discriminant.

Finite verification: 880 exact comparisons at q in {3,5,7,11,13,17,19,23,29,31}, k in {1,3,5,7,9,11,15,21,23,25,31}, j=1..4, r=1,2. Compute B_0 via Lucas recurrence L_0=2,L_1=t,L_i=t L_(i−1)+L_(i−2), then B_1=L_k²+2, B_(j+1)=B_j²−2. Enumerate all t and compare. Includes q|k cases. The prime certification tests of the source are recovered as special rungs; the result does not imply any new prime terms. At candidate divisors q|k2^e±1 one has q∤k, so the real primality certificate has no exponent ramification.

Roots: [norm-one certificate](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_prime_certificate_and_sieve_barrier_20261127), [signed clock](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_signed_collatz_clocks_20261127), [prime-power stalled tournament](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_prime_power_tournament_stall_20261127). Littlewood's [prime-power weighted carry](https://github.com/eliottcassidy2000/each-problem/commit/5c0ff4b4a658042a7c1ccb39a3e367065959e239) is a complementary precise valuation tariff: distinguish inherent digit loss from a genuine new root.
