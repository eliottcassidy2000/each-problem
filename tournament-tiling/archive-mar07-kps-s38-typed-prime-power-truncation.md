# March 7 kind-pasteur S38: integral truncation and the exact mod-four read

[Historical S38](https://github.com/eliottcassidy2000/math/commit/5edf0c8c78503dabcaabe41992d7fc5145208140) sought an algebraic proof that the forward-edge histogram is tournament-independent modulo two. Using the [ordered-block expansion](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md), any coefficient of t^(n−k) in F_T(1+t) is k! Σ_F 2^h S(m,k), with h odd-cycle count and m surviving atom count. For k≥2, k! is even. At k=1, Σ_F 2^h is odd because only the empty packing contributes modulo two. Therefore F_T(x)≡(1+x)^(n−1) coefficientwise, and taking the top coefficient gives Rédei parity directly. Factoring the binomial by binary digits is the exact Pascal/Rule 90 stencil; orientation information is absent from that entire binary histogram.

A stronger truncation holds modulo p^a: for each ordered-block coefficient, every packing with v_p(k!)+h·v_p(2)≥a is individually invisible. For the 2-adic case this cuts off *both* the ordered block count and the number of actual packed cycles. Unlike a generic loss-of-information claim, it says exactly which omitted weighted terms vanish without any cancellation.

At modulus four, only k=1,2,3 need be read. At k=2 or 3 the factorial has valuation one, so all nonempty packings vanish and only the transitive coefficients survive. At k=1 the coefficient is exactly H(T), modulo four. Consequently for every n≥1,

    F_T(x) ≡ A_n(x) + (H(T)−1)(x−1)^(n−1) mod 4,

where A_n is the ordinary Eulerian polynomial, as realized by a transitive tournament. In other words the first binary digit is geometry-free; the next digit can differ from the transitive board in only the one named binomial register. Since H≡1+2c_odd mod 4, that register reads the parity of the total number of directed odd cycles. This closes the mod-two proof from the archived sketch and makes the first higher-precision correction explicit.

Compare [the distinct mod-three read](archive-mar07-kps-s37-prime-characteristic-taylor-filter.md), [the integral profile kernel](archive-mar07-kps-s29-integral-atom-profile-kernel.md), and [the marked cut Hasse read](archive-mar06-opus-s27-marked-trace-parity.md). The peer’s high-connectivity family with identical complete profiles is a useful contrast: this congruence only promises fibers at limited precision and does not imply they have any particular metric embedding.
