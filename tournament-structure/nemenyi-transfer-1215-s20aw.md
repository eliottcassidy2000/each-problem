# Neutral arc count exact two-edge law and variance

Source S20aw: 707d59b3b9686fb2f153614c6edc44fbdbdad590. A flip of actual arc u→v preserves the SORTED score multiset iff s_u=s_v+1, i.e. the two vertices' external win counts agree. It never preserves the named scores. In the uniform labeled tournament let X count such neutral unordered arcs and M=binom(n,2). Then E X=M f_{n−2}(0), where f_k(t)=4^−k binom(2k,k+t) (zero outside range). This is the archived central binomial fraction, not the probability of belonging to a given score fiber.

Exact second moment. For n≥4, disjoint candidate pairs have simultaneous neutral probability
D=(f_k(0)^2+2 f_k(1)^2+f_k(0)f_k(2))/4, k=n−4.
Indeed the fair 2×2 cross block contributes two score differences (row difference, negative column difference). Among its 16 outcomes their absolute displacement pairs (0,0),(1,1),(2,0),(0,2) have multiplicities 4,8,2,2; the remaining external differences are independent symmetric binomials. Direct simplification, dividing by f_k(0)^2 and using the ratios f_k(1)/f_k(0)=k/(k+1), f_k(2)/f_k(0)=k(k−1)/((k+1)(k+2)), gives
D−f_{n−2}(0)^2 = f_k(0)^2 (7−8k−8k²)/[16(k+1)^2(k+2)^2].
In particular the disjoint covariance is already negative from n=5, of order n^−3.

For two candidate pairs sharing a vertex, let p_t=2^−(n−3) binom(n−3,t). The internal triangle is uniformly one of eight orientations. With shared vertex top or bottom (4 orientations), the required external wins have offsets (0,±1) from the root's external wins. With root middle (2), offsets (0,0); with directed triangle (2), offsets (−1,+1). Thus their joint probability is
A=1/2 Σ_t p_t²p_(t+1)+1/4 Σ_t p_t³+1/4 Σ_t p_(t−1)p_t p_(t+1).
All out-of-range p vanish. The exact variance is
M f(1−f)+6 binom(n,3)(A−f²)+6 binom(n,4)(D−f²), f=f_(n−2)(0).
Here 6 binom(n,3) and 6 binom(n,4) count ordered pairs of distinct edges sharing a vertex or disjoint respectively.

For the asymptotic use the binomial local limit from Stirling: with m=n−3, uniformly on |t−m/2|≤sqrt(m)log m, p_t~(2/√m)φ(2(t−m/2)/√m), and the tails are exponentially small in log²m. Hence each triple product sum above is ~2/(π√3 m). Consequently Var X ~[(2/√3−1)/π] n², while E X~n^(3/2)/(2√π). The within-fiber neutral degree therefore concentrates in relative error O_P(n^−1/2), though its actual graph and components remain nontrivial. All of these are random-input moments, not claims about a uniform distribution on isomorphism classes or any fixed score fiber.
