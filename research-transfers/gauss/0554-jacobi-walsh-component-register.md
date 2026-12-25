# Transfer 554 — real-rooted component register and Gaussian bulk of Walsh shapes

Source [S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332) distinguishes the five-cover and six-cover at n=6 and degree four. Indeed their energies tie there. The full coefficient-magnitude register is stronger than the total energy.

Set N=n−2k≥1 and 1≤k. We weight even path-forest supports of degree 2k by the square of their normalized Hamilton Walsh coefficient, as in [the previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/a828111b728c4de51b2274b177d0b4290ea0ab3e). C, the number of components, has unnormalized generating polynomial
F(x)=Σ_{c=1}^{min(k,N)} binom(k−1,c−1)binom(N,c)(2x)^c.

## Exact independent register
F(x) has one root at zero and all remaining roots negative and simple. Consequently C−1 is exactly a sum of independent (generally unequal-parameter) Bernoulli variables, no asymptotic independence assumption required.

Proof: put d=min(k−1,N−1) and e=max(k−1,N−1). Then
F(x)/(2Nx) = Σ_{s=0}^d [binom(k−1,s)binom(N−1,s)/(s+1)](2x)^s
= ₂F₁(−d,−e;2;2x).
The finite Pfaff identity gives (1−z)^d ₂F₁(−d,e+2;2;z/(z−1)), z=2x. The second polynomial is a nonzero constant times the Jacobi polynomial P_d^(1,e−d)(1−2z/(z−1)). Its d simple roots in the variable z/(z−1) belong to (0,1), because the Jacobi weight on that interval is positive and integrable (both parameters ≥0). The inverse map u↦u/(u−1) is strictly negative there. For d=0 the polynomial is constant. Factor F(x)/F(1)=x∏(x+ρ_i)/(1+ρ_i), ρ_i>0, which is the asserted probability generating function.

The beta-weight orthogonality of Jacobi polynomials and the finite Pfaff identity are classical; equivalently both follow by expanding the Rodrigues derivative and integrating by parts. The Bernoulli count is an equality in distribution; it is not a claim that the physical components of a realized forest are independent.

## Dense-degree limit
Suppose k/n→a∈(0,1/2), b=1−2a. Let
r_n=k+N−sqrt(k²+N²), γ=a+b−sqrt(a²+b²), v=[1/(a−γ)+1/(b−γ)+2/γ]^(−1).
Then C/n→γ and (C−r_n)/sqrt(n) converges to N(0,v).

For a direct proof the adjacent-weight ratio is
R(c)=w(c+1)/w(c)=2(k−c)(N−c)/[c(c+1)].
The real center r_n solves 2(k−r_n)(N−r_n)=r_n², is a linear distance from either boundary, and log R(r_n)=−log(1+1/r_n)=O(1/n). In a window |c−r_n|≤M sqrt(n), differentiation gives
log R(c)=−(c−r_n)/(nv)+o(n^(−1/2))
uniformly for each fixed M (using k/n→a). Telescope from the nearest integer to r_n; the ratio of weights converges uniformly on such windows to exp(−y²/(2v)), y=(c−r_n)/sqrt(n). To justify normalizing by the full sum, observe that the derivative of log R(c) is −1/(k−c)−1/(N−c)−1/c−1/(c+1)≤−1/n throughout the interior. Together with log R(r_n)=O(1/n) this bounds the weight ratio to the central weight by a constant times exp(−(c−r_n)²/(4n)), including the boundary by discrete telescoping. Riemann sums and this Gaussian domination prove the claim; they also give convergence of all fixed scaled moments. In particular Var C/n→v and the mean differs from r_n by o(sqrt(n)).

At a=1/3, where k and N have equal limiting size, γ=(2−sqrt(2))/3, while v is strictly positive. The previous square-root regime is the separate sparse boundary of this dense law.

## Connections
- [LRC source reachability](https://github.com/eliottcassidy2000/math/commit/647611f007302afee359f9ce35f24ebf989c3de8): distinguish a projected count from physical realizations.
- [Dissociated arc-count bound](https://github.com/eliottcassidy2000/math/commit/d4e536527791cd523567443a9dc180cf89da16f2): one positive ratio can control a whole tail.
- [Rational interval wrap formalization](https://github.com/eliottcassidy2000/math/commit/38f0e80de5a773dac800bf90a7231f8cba23ec34): coordinate change must carry the domain and boundaries along; here the Jacobi interval maps to the negative root axis.
- Peer [rooted cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) similarly separates physical names from aggregate modes. The present real roots are for a coefficient-energy register, not for the odd-cycle packing polynomial (which can fail log-concavity).
