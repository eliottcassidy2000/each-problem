# Transfer 1060 — a precise relation between the two polynomial worlds
Source: [S92n](https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91).
For odd p≥3 (not necessarily prime), put h=(p−1)/2 and F_p(u)=Σ_{j=0}^h binom(p,2j+1)u^j. Let C_p(y)=T_p(√y)/√y, where T_p is the Chebyshev polynomial. Then the two binary forms are related by an integral unimodular Möbius substitution:
C_p(y)=(y−1)^h F_p(y/(y−1)).
Both have exact discriminant 2^{h(p−3)}p^{h−1}.

Proof: Roots of F_p are u_k=−tan²(kπ/p), k=1,...,h, distinct. This follows by taking x=i tan(kπ/p) in ((1+x)^p−(1−x)^p)/2=xF_p(x²), with p odd ensuring finite tangents. Then y_k=u_k/(u_k−1)=sin²(kπ/p) are precisely the squared nonzero roots of T_p. Left and right have degree h and the same leading coefficient 2^{p−1}, since summing odd binomials gives that coefficient on the right. This proves the transformation over Z. For p=7 it gives exactly 64y³−112y²+56y−7, with no pole introduced by the integral binary-form transformation.

At a root x of the numerator define K=(1+x)^p=(1−x)^p. Differentiating gives 2uF'_p(u)=pK/(1−u). Since x is imaginary, |K|=(1−u)^{p/2}. As ∏|u_k|=p, ∏(1−u_k)=F_p(1)=2^{p−1}, the product of derivative magnitudes is p^h 2^{-h}p^{-1}(2^{p−1})^{p/2−1}=2^{h(p−3)}p^{h−1}. All roots real and F_p monic, hence positive discriminant equals this product. For C_p, the squared differences of transformed roots have denominator ∏(1−u_k)^{2(h−1)}, which cancels its leading-coefficient factor (2^{p−1})^{2(h−1)}. Thus identical discriminants, including composite p. At p=5,7 these are 80 and 200704 (2^12·49).

Prime and dyadic local clocks are therefore genuinely tied through an integral transformation and the same discriminant. The constant coefficient ±p is not an obstruction to a tournament height p; the archived Chebyshev sieve interpretation does not follow.
