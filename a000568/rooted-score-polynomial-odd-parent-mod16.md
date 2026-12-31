# Low binary digits of the joint marked-root score polynomial

Fix r>=1 ordered distinct marked vertices with any prescribed orientation among them. Leave m odd unmarked vertices, m>=3. Let R(x_1,...,x_r) count ordinary classes with the marked vertex labels fixed, weighting each marked root by its outgoing degree to the unmarked set only. Put P_l=product_i (1+x_i^l). Then coefficientwise, in the 2-adic integers,

    R / 2^((m−1)/2) = P_m/m + 2 P_1^2 P_(m−2)  (mod 4).

Thus a score vector entirely in {0,m} has exact valuation (m−1)/2. A vector in {0,2,m−2,m}^r with at least one coordinate 2 or m−2 has exact valuation (m+1)/2. All other coefficient valuations are at least (m+3)/2. This complements the [root-fiber Pascal register](https://github.com/eliottcassidy2000/each-problem/commit/c01902c5b67f2e4e25b0bc3df55e9d426ad5e00a) and [ordered-root total Burnside law](https://app.slack.com/archives/C0CR5PHT4LR/p1798724976362859); the whole fixed marked tournament is retained, not separately anonymized.

Proof: weighted Burnside on the unmarked sites. No even cycle can preserve a tournament, since a half-turn would exchange some pair of vertices. For an odd partition λ of m with c parts, its fixed-chart polynomial is

    2^((m−c)/2 + Σ_(i<j) gcd(λ_i,λ_j)) Π_j P_(λ_j).

The first factor counts unmarked edge-orbits; between a fixed root and a cycle of length l it is a uniform orientation, contributing 1+x_i^l rather than a factor 2. Internal root edges are prescribed, hence no further factor. Divide the term by z_λ and the common power of two above.

The one-cycle term is exactly P_m/m. For c=3 the normalized exponent before dividing z_λ is at least two. Distinct parts contribute 0 modulo 4, since their z is odd. The valuation of z is one as soon as any part repeats (also when all three coincide). A repeated length above one adds at least two to the gcd sum, so only (1,1,m−2) remains. Its exact normalized coefficient is 2/(m−2) for m>3 or 2/3 for m=3, both equal to 2 modulo 4. For c>=5, using v_2(z_λ)<=c−1 and gcd>=1, the normalized term valuation is at least (c−1)(c−3)/2>=4. This proves the congruence. Modulo two, P_1^2=product_i(1+x_i^2), so the coefficient interpretation follows; the four named degree options are distinct because m is odd and at least three.

For completeness the same proof gives the next normalized digit:
    
    R/2^((m−1)/2) = P_m/m + γ_m P_1^2 P_(m−2)  (mod 8),

where γ_3=2/3 and γ_m=2/(m−2) otherwise. The distinct triple terms enter only modulo 16. A repeated odd length above one still has valuation at least three, and terms with c>=5 still vanish here. No assertion about unmarked A000568 follows.
