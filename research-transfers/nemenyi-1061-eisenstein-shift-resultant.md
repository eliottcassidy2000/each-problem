# Transfer 1061 — why seven occurs at the two-step seam
Source: [S92o](https://github.com/eliottcassidy2000/math/commit/dae9301dddd537b13fd25467470d0aaea9b95155).
Let F(x)=x²−x+1=Φ₆(x). For integer shift d≥1, the maximum of gcd(F(n),F(n+d)) over n∈Z is exactly
G(d)=3^{[3|d]} · ∏_{p≡1 mod6, p|d}p^{v_p(d)} · ∏_{p≡1 mod6,p∤d,p|d²+3}p^{v_p(d²+3)}.
The maximum is attained in a nonempty periodic residue class by CRT. In particular G(1)=1, G(2)=7, G(3)=3, G(4)=19. At shift two the gcd is 7 precisely for n≡3 mod7, otherwise 1. Thus 7 and 21 are the first actual overlapping shifted values F(3),F(5), and 7 is a *sharp local resultant fence*, not a rule forbidding heights.

Proof. F(n) is odd, and any odd prime p≠3 dividing it has n³≡−1 mod p, n≠−1; n must have order 6, so p≡1 mod6. Conversely such primes admit simple roots by cyclicity of F_p^*, lifting to all powers. At p=3, F(n)≡0 iff n≡2 mod3, and F(2+3t)=3+9t+9t², giving valuation exactly 1. Hence a common 3 occurs exactly when 3|d and n≡2 mod3.

For p≡1 mod6 with p|d, a root of F has 2n−1 nonzero mod p because (2n−1)²=4F(n)−3. The difference F(n+d)−F(n)=d(2n+d−1) has valuation exactly v_p(d) whenever n is a root mod p. Thus the common valuation is bounded by v_p(d), attained by choosing n a lift of a root modulo p^{v_p(d)}. For p∤d, a common divisor p^k forces 2n+d−1≡0 mod p^k, and then 4F(n)=(2n−1)²+3≡d²+3 mod p^k. The bound is v_p(d²+3), attained by the indicated linear congruence. CRT merges every maximizing local residue, proving the claimed exact maximum. Every lower valuation divisor can likewise be realized by choosing local lifts with the requested valuation (except at p=3 where only the two residue possibilities are needed). The p-powers dividing d and d²+3 are disjoint except at 3, already handled.

This is a real arithmetic explanation of the {7,21} numerical echo from the old Eisenstein chart: 7 comes from the resultant of shifted norm forms at displacement two. The relation to Chan–Pak is a named-factor construction target, not an exclusion proof; in particular 49 and 63 are known attainable.
