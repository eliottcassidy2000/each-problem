# Mixed covariance of basin energy and boundary count

In the early limiting exponent model, assume the [two-disjoint-interval Pfaffian void law](https://github.com/eliottcassidy2000/each-problem/blob/213cedc22502019b5f8088580a3ed91b55838f2f/collatz/collatz-exponent-classes-pfaffian-voids-and-basin-energy.md) with F(t)=erfc(t/√a), a>0. Let S_L be the sum of squared basin lengths clipped to [0,L], and N_L the number of boundaries there. Then

    Cov(S_L,N_L)
      = (11−8√2)√(a/π) L + (10/(3π)−1)a
        + O(a exp(−L²/(2a))).

In particular the limiting covariance per unit length is strictly negative. The formula is for the limiting process, not a rate in the physical octave. It complements the [variance boundary correction](https://github.com/eliottcassidy2000/each-problem/commit/57da30fd526595374452fa118883a25986e1aeb1).

## Void–count covariance

Let λ=−F'(0). The covariance measure between the empty-interval indicator for [0,t] and the boundary count in its interior has density −λF(t), since the product is zero. At a point distance d≥0 to the right (or left), the density is
    K(t,d)=F(t+d)F'(d)−F'(t+d)F(d).
Indeed subtract the two-interval void probability with an added external interval of length ε from F(t), then divide by ε. To replace the indicator of a nonempty test interval by the count, use the local second factorial moment O(ε²) from the smooth two-point intensity of the Pfaffian model. Equivalently, partition the external interval into dyadic cells and use monotone convergence of occupied-cell counts to the simple process count, with the smooth limiting derivative uniform on compacts. There are no deterministic endpoint atoms.

Integrating the void indicator over ordered pairs in [0,L] gives S_L as twice that integral. Translation reduces its covariance with N_L to
    −2λ∫_0^L (L−t)tF(t)dt
      +4∫_{t,d≥0}(L−t−d)_+ K(t,d) dt dd.

## Constants

For a=1 write f=F and G(d)=∫_d^∞f(y)dy. The two unweighted integrals are
    ∫ t f(t)dt=1/4,
    ∫∫K dt dd = ∫ f'G + ∫f² = −1/√π + 2∫f²
                 = (3−2√2)/√π.
Here ∫f² = (2−√2)/√π by integration by parts. Thus the coefficient of L is (11−8√2)/√π.

For the intercept, ∫ t² f(t)dt=1/(3√π). For the mixed integral put y=t+d, H(y)=∫_0^y f(d)dd, and integrate by parts in y:
    ∫∫(t+d)K(t,d)dt dd
     = ∫_0^∞ [y f(y)(f(y)−1)−y f'(y)H(y)]dy
     = 2∫ y f² − ∫ y f + (∫f)²/2
     = 1/4−1/(2π).
We used ∫ y f²=1/4−1/(2π), following by integration by parts from f'=−2e^(−y²)/√π. Combining the two intercept terms gives 10/(3π)−1. The integrands have Gaussian tails in t+d, allowing replacement of each clipped factor by its linear version with the stated error. Spatial scaling sends (S_L,N_L) to (a S_(L/√a),N_(L/√a)) in the a=1 model.

Archive comparisons: [spectral projections](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f) motivate a mixed observer rather than a second marginal; [lattice ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) suggests retaining contact and noncontact terms separately; [one-replacement interval rigidity](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f) separates an interval's interior from its external witness. Here the outside covariance compensates part of the strictly negative interior term.
