# Hardy-space energy improves the logarithmic neutral-edit observer

Extend [Gauss's tangent-disk argument](https://github.com/eliottcassidy2000/each-problem/commit/bbc86398620595e9318bec4a033eb53fff1b9ff2), following [Shannon's square-root edit budget](https://github.com/eliottcassidy2000/each-problem/commit/ac4b489f57764a5f701952f64f53cf892df94d86). Let D(z)=sum_{j=0}^d a_j z^j be nonzero with D(2−z)=−D(z). The coefficients need not be integer for the following sharper energy bound:

    |a_d|² (pi/2)^(2d) ≤ (pi/2) sum_j |a_j|².             (1)

With integer coefficients bounded by k, this replaces Gauss's k(d+1) bound by k sqrt(pi(d+1)/2), hence

    d ≤ (log k + (1/2)log log(k+2)+O(1))/log(pi/2).

If only m coefficients are nonzero, the corresponding factor is k sqrt(pi m/2).

Proof. Put H(w)=D(1+w), odd by hypothesis. On the strip |Re ζ|<1/2 define F(ζ)=H(1/ζ) tan(pi ζ/2)^d with the same removable singularity F(0)=a_d(pi/2)^d as in Gauss's argument. It is bounded and continuous at the two strip ends (tends to zero there), and tan(pi ζ/2) maps the strip conformally onto the unit disk, taking zero to zero. Apply the disk mean inequality to |F|², using the pulled-back harmonic measure. On each side ζ=±1/2+it, tan has modulus one; its argument has absolute derivative pi sech(pi t). Thus the probability density on each side is (1/2)sech(pi t) dt. Oddness and reflection t→−t identify the integrals of both sides, so

    |F(0)|² ≤ integral_R |D(z(t))|² sech(pi t) dt,

where z(t)=1+1/(-1/2+it) is on the unit circle. (For complex coefficients use H(−w)=−H(w), not conjugation.) The angular speed |d arg z/dt|=1/(t²+1/4), and all circle points except the contact are traversed exactly once. Relative to normalized angular measure dθ/(2pi), the pushed forward density is

    2pi(t²+1/4)/cosh(pi t) ≤ pi/2,

because cosh(pi t)≥1+(pi²/2)t²≥1+4t². Parseval on the unit circle now proves (1). QED.

Scope: plug the bound into Gauss's existing physical cycle receiver only under the same complete-Q neutrality assumptions; the logarithmic leading scale is unchanged, the subleading term is halved, and the full sparse coefficient energy may be a stronger physical receiver than max k. This does not establish a sharp spine-word realization, neutral refill or Chan–Pak.

For example, for every odd d the inequality forces k≥(pi/2)^(d−1/2)/sqrt(d+1) in the abstract model. Direct degree cap computation uses all prior inequalities as well; none is claimed attainable.

Archive lenses: [wider-band Parseval floor in lonely runner](https://github.com/eliottcassidy2000/math/commit/91135d5079c9cf7182ce2bb1ed4383cfee646ba2) replaces one worst-case boundary value by energy; [Fourier completion closed interval bands](https://github.com/eliottcassidy2000/math/commit/347b296226fb274fe1a64b761d9fb5e9f15c38dc) distinguishes a completed boundary estimate from the load-bearing ratio floor; [odd Walsh-energy coefficient](https://github.com/eliottcassidy2000/math/commit/79c9bf6bb181e4f3fd113bf9278392248be11f3b) uses a normalized energy invariant rather than a max coefficient. Here harmonic measure explicitly preserves named coefficient energy with a bounded density.
