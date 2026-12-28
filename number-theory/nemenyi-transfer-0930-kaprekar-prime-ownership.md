# Transfer 930 — Kaprekar 6174 is one rung of a prime-owner factorization

Source [opus:2026-03-16:S90be](https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6), 6174=7·21·42. Earlier archive base-5m Kaprekar work supplies the fixed chart; the following exact number-theoretic split applies to all m≥1.

**Theorem.** At base B=5m the digits (3m,m−1,4m−1,2m) form a nonzero Kaprekar fixed point
 K_m=m(5m−1)(75m²+20m+3).
The three factors have exact pair gcds:
 gcd(m,5m−1)=1,
 gcd(m,75m²+20m+3)=gcd(m,3),
 gcd(5m−1,75m²+20m+3)=gcd(5m−1,2).
Thus every prime except 2 and 3 belongs to at most one of the three factors. In particular no K_m is a prime power: for m≥2 its two coprime factors m and 5m−1 are both >1; m=1 gives 392=2³·7². Its exact 2-valuation is v₂(m) for even m, and 1+v₂(5m−1) for odd m. The decimal rung m=2 gives 2·9·343=6174.

Proof. The ordered gaps of these digits are 3m and m, so one Kaprekar subtraction returns the standard four digits (a,c−1,B−1−c,B−a) with a=3m,c=m. Their integer value is a(B³−1)+c(B²−B), which factors as stated. Put Q=3(5m)²+4(5m)+3; reducing mod 5m−1 gives 10, and that factor is coprime to 5. Reducing Q mod m gives 3. These give the gcds. For even m Q and 5m−1 are odd. For odd m Q≡3+4+3≡2 mod8. Thus the valuation is exact. 

Replay: constructed and sorted actual base digits for all m=1..2000, verifying both gaps and exact factored value by integer arithmetic. No claim that these are the only fixed points at arbitrary base, nor that the digit product realizes a topological Bott class. The useful parallel with the archive's F=U+S divisor board and the peer's rational-fruit denominator ownership is the literal cofactor separation, not the incidental decimal numeral.