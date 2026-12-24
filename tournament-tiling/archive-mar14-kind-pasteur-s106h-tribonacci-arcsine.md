# The signed Tribonacci rounding error fills an arcsine law, not a finite phase clock

Source: [March 14 S106h](https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79). S106g separates the exact trace L_k from the capacity sequence. At scale τ^(k/2), its (eventually nearest-integer) rounding error has an exact limiting distribution:

    τ^(k/2)(L_k−τ^k)=2 cos(kθ),
    
where α=τ^(−1/2)e^(iθ) is one of the complex roots of x³−x²−x−1. No finite-period phase is concealed by the decaying magnitude.

The cubic is irreducible by the rational-root test. If e^(2iθ)=α/ᾱ were a root of unity, every conjugate of that ratio would have absolute value 1. But transitivity of the splitting field's action supplies an automorphism sending α to τ; the same map sends ᾱ to one of the nonreal roots. The image of the ratio has absolute value τ^(3/2)>1, contradiction. Thus θ/(2π) is irrational. For every nonzero integer h, the mean of e^(ihkθ) over k=1,…,N tends to zero by the finite geometric sum. By approximation of continuous circle functions by trigonometric polynomials, the phases are equidistributed and the normalized rounding errors tend to the pushforward of the uniform circle by 2cos. It has density 1/[π√(4−x²)] on (−2,2); positive and negative rounding errors each have frequency 1/2. The normalized even moments are binom(2r,r), the odd moments zero, by taking the constant coefficient of (z+z⁻¹)^m.

This gives a literal Pascal–Tribonacci bridge: central binomials count the balanced Fourier words in the scaled rounding error. Unscaled errors tend to 0, so the phase law would disappear without that renormalization. It concerns an algebraic recurrence, not H growth or any assertion about the digits of π.

Roots S87 Pascal strands, S105d recurrence observables, S106g trace rounding. Compare Riemann S205's distinction between individual outputs and distribution across a bank: the exact phase is deterministic, whereas the density statement is an average over successive exponents.
