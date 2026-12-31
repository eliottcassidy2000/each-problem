# Alternating-mask finite-history barrier

This is a consequence of [Lagrange's sharp block norm](https://github.com/eliottcassidy2000/each-problem/commit/db046f1ec2f5fb57610f1121d040f0e323eb79da) and [exact stationary dissipation](https://github.com/eliottcassidy2000/each-problem/commit/6475f0b7b712400c5750eaab40d1f48c44e3af6f), not a divergent stationary law.

Let T be the renewal operator, V_n the pure n-th-trit detail subspace, L_m=||T^m 1||². On finite trit levels T is injective: the first-digit embedding B_* is injective on densities and the geometric convolution (1−a)(I−a A_*)^(-1) is invertible, a=3/4. The invariant conditional densities satisfy f_m=T^m 1, so their nonzero first difference f_1−1 is transported injectively to every depth. Conditional projection martingale orthogonality yields L_(m+1)>L_m for every m.

For every fixed prior-history length m≥0,
 liminf_{n→∞} sup_{0≠g∈T^m V_n} ||Tg||²/||g||² ≥ L_(m+1)/L_m > 1.
Proof: choose a unit vector in V_n asymptotically attaining the norm of T^(m+1) from Lagrange's packet theorem; its numerator tends to L_(m+1). Its denominator is at most the unrestricted operator norm ||T^m||²=L_m, and injectivity makes it nonzero. No simultaneous extremizer hypothesis is needed. More generally for a fixed block length b≥1 the lower ratio is L_(m+b)/L_m>1 by the same argument.

Thus knowing merely that an incoming detail is the image of arbitrarily many, but any FIXED number of renewal steps from a generic deeper detail cannot give a strict L² contraction. This obstruction applies even though the image has all of those steps' exact local residue and support restrictions, stronger than just the original arbitrary-input norm. It does not rule out a bound using the actual origin f_1−1, a growing entire history, or a law-specific decorrelation gate. The observed physical ratio .42–.44 is compatible with this theorem because these extremizers are artificial deep source packets.

A modest quantitative check: for the first-digit split stationary details have L² norms proportional to (1,3/4,9/16) across the three phases. The relative B^-1 A³ B map cycles these phases, so the reverse triangle inequality alone forces normalized squared difference ≥2/13, since ((1−a)²+(a−a²)²+(a²−1)²)/(1+a²+a⁴)=2/13. This is genuinely positive but fails the peer's sufficient 1/4 threshold; simply retaining the three phase masses does not close it.
