# Exact quadratic stability for the independent endpoint seam capacity

Let R(k) be the interval 3-AP-free maximum. Let U,V be independently chosen 3-AP-free sets in [0,k), and let B count their pairs x+y<k. Set n=R(k), u=|U|/n, v=|V|/n, s=u+v, and let a,b be the normalized counts of sites in U,V with x/k>u, y/k>v, respectively. Use the [simultaneous interval bound](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md): on good dyadic shells every interval of normalized length l contains at most n(l+epsilon) points of any carrier, with epsilon=o(1) uniform. The sharp independent endpoint constant is 1-1/sqrt(2), from maximizing the clipped rectangle. That argument determines the cardinalities of an optimizing pair. The following gives exact stiffness of their physical tails, not just their sizes.

In the neighborhood specified by u+a<=1, v+b<=1, and s-a-b>=1, with s bounded below, the estimate is

    (1-1/sqrt(2)) - B/[n(|U|+|V|)]
      >= [ (s-sqrt(2))^2/4 + (u-v)^2/4 + a^2 + b^2 ]/s - O(epsilon).

There is no unspecified lower constant in the squared tail terms. This inequality is attained up to o(1) for every fixed feasible set of parameters in this neighborhood along good shells.

## Proof

For any density bounded by 1, mass u and tail mass a above u, the leftmost possible carrier is
    U* = [0,u-a] union [u,u+a].
This follows separately on the two sides of u from their masses and the density cap. For the empirical U, its CDF is at most the CDF of U* at x+epsilon: on x<=u use min(u-a,x+epsilon); on x>=u use min(u,u-a+x-u+epsilon) by the interval bound. Thus the generalized inverse is at least the inverse of U* minus epsilon. The same applies to V*. Couple by rank separately on both sides. The normalized empirical B is at most the area in U* × V* under x+y<1+2epsilon, which exceeds the area under x+y<1 by O(epsilon) since each coordinate density is at most 1.

Start from the full original rectangle [0,u] × [0,v]. In U*, the mass in [u-a,u] is moved a steps right. In V*, the mass in [v-b,v] is moved b steps right. Because s-a-b>=1, the moved strips never meet each other inside x+y<1, before or after transport. Because u+a<=1 and s-a-b>=1, for every x in [u-a,u+a], its ideal pair count is exactly 1-x (in both V and V*); similarly on the other side. Each displacement therefore loses its moved mass times the displacement: a^2 and b^2, with no cross term. The full rectangle starts at uv-(s-1)^2/2. Subtracting from s(1-1/sqrt(2)) and simplifying gives the stated four squares.

For sharpness pick an extremal carrier in [0,k). Its normalized empirical measure converges to Lebesgue measure: the uniform upper bound and mass 1 give matching upper and lower bounds on each interval by complement. Restrict this one AP-free carrier to the two specified two-interval profiles. Both restrictions remain AP-free, their parameter errors tend to zero, and pair counts converge by weak convergence since the seam diagonal has zero product Lebesgue mass. Distinct or disjoint U,V are not required in this independent optimization.

Near-optimal sequences automatically enter the displayed neighborhood, unless already there. Indeed the sharp uncluttered rectangle bound first forces u,v to 1/sqrt(2). If either tail stays >=eta>0, compare it to a leftmost carrier with small fixed admissible tail eta'<=eta (the packed CDF becomes smaller as the tail grows), use zero tail for the other shore, and apply the same strip loss. This contradiction forces both tails to zero. Once there, the four-square estimate gives an explicit O(sqrt(deficit+epsilon)) physical-tail stability. This describes a sharp surrogate, not the paired endpoint occupations of actual ambient extremizers, and supplies neither signed power mean of [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Archive parallels: [prescribed-mean quadratic transport](https://github.com/eliottcassidy2000/math/commit/40f37a70696512cc43404dd9e2acfad753c2cf17) distinguishes quadratic loss from mass displacement; [unaligned CRT consecutive-window saturation](https://github.com/eliottcassidy2000/math/commit/8923833453a2da383e9af0d9a5a8aa69de002f57) keeps the endpoint that changes the count; [tangent-switch strip correction](https://github.com/eliottcassidy2000/math/commit/6659ac55382cf1d297125c116c20a24daf7c37e0) isolates the moving strip before integrating, rather than Taylor-expanding the global count blindly.
