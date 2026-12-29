# Transfer 1579 — historian fugacity correction, exact mixed divisibility, and dyadic prime rails

Source: [Codex S4 Third-Pass Ten-Lens Historian Noise Ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60146), actual index 1315 (raw 1316), and [Historian Tangent Index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/HISTORIAN-TANGENT-INDEX.md) Third-Pass passes 05 and 06. The historian explicitly marks the entries as over-inclusive leads, not canon. Its "integer-root uniqueness at x=2" needs correction. The following uses elementary classical Lucas divisibility, specialized as a coherent exact fugacity register; not a claim to have newly discovered the Lucas sequences.

## 1. Corrected integer-root locus

For positive integer q let U_0=0,U_1=1, V_0=2,V_1=1, with both sequences satisfying w_{n+2}=w_{n+1}+q w_n. Write r+s=1, rs=−q. Then U_n=(r^n−s^n)/(r−s), V_n=r^n+s^n (the polynomial expressions also make sense without division). By path deletion at its final vertex, I(P_k,q)=U_{k+2}. For a cycle k≥3, condition on one vertex: I(C_k,q)=I(P_{k−1},q)+q I(P_{k−3},q)=V_k.

Both characteristic roots are integers precisely for q=t(t+1), t≥1, with r=t+1,s=−t. Examples q=2,6,12,20,...; q=2 is unique only if we ask r=q (then t(t+1)=t+1). This clarifies rather than discards the historian's integer-root spark. q=2 gives V_n=2^n+(-1)^n.

## 2. Exact gcd ledger, all q≥1 and positive indices

Put d=gcd(m,n), a=m/d,b=n/d, and ε=2 if q is odd and 3|d, otherwise 1.

- gcd(U_m,U_n)=U_d.
- gcd(V_m,V_n)=V_d if a,b are both odd; otherwise ε.
- gcd(U_m,V_n)=V_d if a is even; otherwise ε.

The first is the standard strong-divisibility identity: the recurrence gives consecutive gcd one and every positive index U_i≡1 mod q. The addition law U_{a+b}=U_{a+1}U_b+q U_a U_{b−1} permits Euclidean reduction because gcd(U_a,U_{a+1})=1. (For q=1 the congruence modulo q is trivial; coprimality with q is automatic.)

For the other two, work modulo common divisor h in the algebra (Z/hZ)[r]/(r²−r−q), with s=1−r. It is free with basis 1,r over Z/hZ, so an integer vanishes there iff h divides it. Since positive-index U,V are coprime to q, r,s are units. Let β=r/s. V_n=0 implies β^n=−1, while U_m=0 implies β^m=1 (multiply by r−s; no cancellation of a possibly nonunit needed).

If both ratio integers a,b are odd, a Bézout identity xa+yb=1 has x+y odd; V-V common divisors therefore have β^d=−1 and divide V_d. The converse follows by factoring r^{odd*d}+s^{odd*d}. If one ratio is even, the common divisor has −1=1 from equating β^{mb} and β^{na}, so h divides 2. For U-V, if a even then b odd and the coefficient of b in the Bézout identity is odd. Hence β^d=−1 once more; V_d divides V_n and U_{2d}=U_d V_d divides U_m. For odd a, equating β^{mb} and β^{na} forces −1=1. Finally U_n and V_n are odd at every positive index for even q; for odd q both have parity period three, vanishing precisely at indices divisible by 3. This settles the 2-primary exceptional cases exactly.

This is a two-family gcd theory, not a numerical matching of values at q=2 and q=6.

## 3. Full dyadic valuation rails

For q even, every positive-index U_n,V_n is odd. For q odd, they are odd when 3 does not divide n. When 3|n set e=v_2(n), A=v_2(1+q), B=v_2(1+3q). Then

v_2(U_n)=A if e=0, and A+B+e−1 if e≥1;
v_2(V_n)=B if e=0, and 1 if e≥1.

For odd multiples of 3, U_{3j}/U_3 and V_{3j}/V_3 are odd: factor the difference/sum of powers in the quadratic ring, then reduce modulo 2, where r^3=s^3=1. The factored quotients are symmetric polynomials and integers. Now use U_{2j}=U_j V_j and V_{2j}=V_j²−2(−q)^j; when q odd and V_j even, the latter has valuation exactly one. Also one of A,B is exactly one and the other at least two. This is the explicit exceptional parity exchange behind the gcd chart.

## 4. Generalized Fermat prime rails

Every V_n prime (n≥2) requires either n an odd prime or n a power of 2. Otherwise n has an odd prime divisor p with n/p≥2, and V_{n/p} is a proper factor of V_n by odd-multiple divisibility and strict increase from V_1, V_2. The dyadic family V_{2^k} is pairwise coprime by the mixed-ratio gcd rule (3 does not divide a power of two). The telescoping identity U_{2^k}=product_{j=0}^{k−1} V_{2^j} is exact. At q=2 the dyadic values for k≥1 are the usual Fermat numbers with shifted indexing as appropriate.

Let ℓ be an odd prime divisor of V_{2^k}, k≥1. It cannot divide q. In the quadratic algebra over F_ℓ the discriminant Δ=1+4q cannot vanish: a repeated root would give β=1, impossible. Thus β has exact order 2^{k+1}. If Δ is a nonzero square mod ℓ, r,s∈F_ℓ and ℓ≡1 mod 2^{k+1}; otherwise Frobenius swaps r,s and β^ℓ=β^{-1}, hence ℓ≡−1 mod 2^{k+1}. On q=t(t+1), Δ=(2t+1)², so only the plus branch survives. The arithmetic progression of integer-root fugacities is therefore a family of genuine generalized Fermat rails, not an assumption that prime status repeats from q=2. This provides no upper bound on prime rungs.

## 5. Verification, crosswalk

Replay 1,152,000 gcd equalities q=1,...,60, m,n=1,...,80; 9,600 exact 2-adic valuations; 322 odd-prime dyadic divisibility/congruence checks for q≤60, ℓ≤1000, k=1,...,6. Compute U,V by their integer recurrence, gcd by Euclidean algorithm, valuations by halving, and discriminant square status by enumerating residues. Independent reviewer passed the root-locus, gcd, and dyadic-prime proof.

The archive's Pass05 fugacity triad, Pass06 internal/external ruler duality, and Pass07 golden norm are now connected by explicit rank-two recurrence algebra rather than analogical similarities. [Morgan–Voyce / Fibonacci kernel](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) is a different two-state recurrence; [Lucas vs Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps both signs. The [peer Pell ladder](https://github.com/eliottcassidy2000/each-problem/commit/81e5b4312b47083ad08a88c62f979ab86925f951) also controls quadratic-unit order on named primes; here the Frobenius split determines which progression class a prime divisor occupies. No claim to prove exactly five Fermat primes or a finite Pollock cutoff.
