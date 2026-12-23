# F6: an invariance-free degree floor from the compensation support

[The 320-coset construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md) distinguishes the rare and zero cosets. Here is a general restriction using their *combined* support, even when a polynomial is not constant on cosets.

Let q be prime, f(0)=0, and take f(x)∈{−Kb,0,b} elsewhere, where b and K+1 are nonzero in F_q. Let R,Z⊆F_q* carry −Kb and 0 respectively; they are disjoint. If f has degree below q−1, power summation first gives `(K+1)|R|+|Z| ≡ q−1 mod q`. Put s=|R|+|Z|. For 1≤j≤q−2 the top coefficient at degree q−1−j is b times the jth weighted moment with weight K+1 on R and weight 1 on Z. Consequently, when 1≤s≤q−2,

    deg f ≥ q−1−s.

If the stronger contrary inequality held, all first s weighted moments would vanish. The matrix on these s nonzero distinct sites is the ordinary Vandermonde matrix multiplied by an invertible diagonal of the named sites. Hence all weights would have to vanish, contrary to the setup. For s=q−1 the bound is automatic. For the 320 witness the same proof can run in the quotient on 65 named sites, showing at most 64 successive positive top moments plus the mean can vanish for that fixed histogram; the actual witness only cancels the first positive moment.

A sharper certificate works for known support. Put P(X)=∏_(u∈R∪Z)(1−uX), and let A(X)=Σ_u c_u u ∏_(v≠u)(1−vX), with c_u the weight just described. Then the weighted moment series starting at j=1 is X A(X)/P(X). The first positive nonvanishing moment occurs exactly at 1+ord_X A, and A cannot vanish identically because its evaluation at 1/u isolates a single nonzero term. This replaces a long raw coefficient read by a numerator of degree at most s−1, without assuming cancellation across unmarked values. For equal support weights, A=−P′ up to the common weight, recovering the rigidity argument in the preceding two-value session. For rare/zero supports, A=−(K+1)P_R′P_Z−P_Z′P_R; the two terms encode the actual compensation and cannot individually be discarded.

This is a bound for a named finite-field digit alphabet and a specified histogram, not a global first-degree classification or a statement about π.
