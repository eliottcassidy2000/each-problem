# Local torsion exponents at the glued primes of the two-root clock

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_state_binary_torsion_lattice_20261130/README.md

Let t≥2, a=t+1, b=−t, Δ=2t+1, and T=T_(t(t+1)) the source two-state transfer. For an odd prime p|Δ, both a,b are p-adic units and congruent mod p. Let d=ord_p(b)=ord_p(a), and α=v_p(a^d−1), β=v_p(b^d−1). These are positive finite integers since t≥2. Consider T^m−I for m≥1.

If d does not divide m, its two rational mode values are both units mod p, and both local Smith exponents are zero. If d|m and s=v_p(m), the exponents are precisely
(s, s+α+β).
Indeed the source first Smith divisor is gcd(b^m−1,(a^m−b^m)/Δ). Odd-prime LTE gives v_p(a^m−b^m)=v_p(a−b)+v_p(m), so the second term has valuation exactly s. The first term has valuation β+s by LTE applied to b^d, since d|p−1. Their gcd valuation is s. The determinant has valuation α+β+2s, yielding the second exponent. Thus while the two diagonal mode values have individual valuations (α+s,β+s), the glued integral module shifts the smaller base valuation entirely to the other Smith factor. At m=d the local cokernel is cyclic of p-power order p^(α+β). For t=7, a=8,b=−7,p=3,d=2, α=2,β=1, giving exponents (0,3) at m=2 and (1,4) at m=6. This is a local integral calculation, not a claim about an actual degree-57 Moore critical group or rational elliptic torsion.
