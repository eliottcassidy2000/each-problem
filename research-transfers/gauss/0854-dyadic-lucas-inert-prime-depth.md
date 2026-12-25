# Transfer 854 — Every dyadic Lucas rung has a new inert prime with exact 2-adic depth

Source: https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695 (S90br), the factorization 987=3·7·47. No amplituhedron or atomic-shell identification is required for the arithmetic result.

Let B_j=L_(2^j), j≥1, so B_1=3, B_2=7, B_3=47, B_4=2207, B_(j+1)=B_j²−2. All B_j are odd and pairwise coprime. Every prime q|B_j is different from 5 and is in one of the exact rails
- split (5/q)=1: q≡1 mod 2^(j+2);
- inert (5/q)=−1: q≡2^(j+1)−1 mod 2^(j+2).

The total multiplicity of inert factors is odd, so each rung contains a new inert prime q with v2(q+1)=j+1. In particular infinitely many such primes have unbounded depth, by an elementary construction. This is the dyadic analogue of the previous prime-index rail, but stronger than merely finding new factors.

Proof: the Lucas recurrence preserves oddness. Mod a divisor of B_j, the next rung is −2, the following is 2, and 2 is fixed; no odd common divisor. For odd q|B_j, the identity L_n²−5F_n²=4 for even n excludes 5 and implies (5/q)=(−1/q) since −5F_n²=4 with F_n nonzero. In the split or nonsplit quadratic algebra over F_q, let αβ=−1, R=α/β=−α². B_j=0 iff R^(2^j)=−1, hence ord(R)=2^(j+1). In the split case q≡1 mod4, so R is a square in F_q^*; its order divides (q−1)/2. In the inert case q≡3 mod4, α^(q+1)=−1 by Frobenius, and R^((q+1)/2)=(−1)^((q+1)/2)α^(q+1)=−1. Thus it has the full 2-part of q+1 as its order. This proves both rails. Finally v2(B_j+1)=j+1: base B_1+1=4, and B_(j+1)+1=(B_j−1)(B_j+1), with v2(B_j−1)=1 since B_j≡−1 mod4. Consequently B_j≡2^(j+1)−1 modulo 2^(j+2). This class has square 1; split factors contribute 1, hence the inert multiplicity is odd. The exact identity F_(2^k)=product B_j for j=1..k−1 (F_2=1) explains the layered 987 and generalizes it. There is no assertion that B_j themselves are prime or that Fermat primes cease.

Compare Fermat's septuple rail, where the valuation is an exponent read: https://github.com/eliottcassidy2000/each-problem/commit/81ecb26b5edc8074d8c7a9a81ab1bb235d5730dd. Here each factor belongs to precisely one rung by coprimality.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f81575390a82651e4e3c42b7895661085e523f3 — mac-mini-2026-07-06-S38: THM-636 decorrelation atom + escape looseness (r<=11) -- INDEX + canon + session log; owner's descent idea handles the S36 covering obstruction
- https://github.com/eliottcassidy2000/math/commit/0f36830bec1eab79d4ca20e49fa9cc50b06b8806 — kps-2026-06-27-S31al: two new k=8-node angles (HYP-3201) -- Caratheodory-Toeplitz consec maximizes lambda_min(T) EXHAUSTIVE (Szego route) + ferromagnetic Griffiths/random-current lead; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/041b6db5ee8d433a4820a9ade4abf46e51cfc153 — mac-mini-2026-07-08-S57: close-out session-log entry
