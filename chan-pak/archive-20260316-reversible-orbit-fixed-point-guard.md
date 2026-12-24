# Fixed-point convergence cannot be reversible on the same state set

[Archive source](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66).

If an injective update F fixes c, then Fⁿ(x)=c implies x=c: Fⁿ is injective and Fⁿ(c)=c. Thus finite-time convergence of many seeds into one fixed point discards information at the state where trajectories merge. It may preserve it in an augmented state or in the history. This is not a lower bound on the time to calculate the endpoint.

There is a sharp exception to confusing finite-time collapse and convergence in a topology. The golden iteration f(x)=1+1/x is injective for x>0. For φ=(1+√5)/2 and ψ=(1−√5)/2, let w(x)=(x−φ)/(x−ψ). Direct substitution gives w(f(x))=(ψ/φ)w(x), so the nth iterate is recovered by one scalar power and inverse Möbius transform. It converges by contraction in w but never hits φ from a different positive seed. Conversely the finite decimal Kaprekar gap chart reaches its fixed value after at most seven steps and really does discard seed information. One Eisenstein factor likewise recovers the prime by taking its norm; the extra choice is which conjugate direction was named, not the value of the prime.
