# Transfer 650 — two distinct sharp spectral maxima and the exact conjugate-phase dial

Source [Opus S90g](https://github.com/eliottcassidy2000/math/commit/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8) observes the discriminant of M(x), compares its largest eigenvalue with a Fibonacci transfer, and interprets the two complex roots geometrically. The discriminant identity is correct, but the negative-side root regime and the alleged constant relative memory factor need correction. We give the actual two optimization laws and the exact dial for the conjugate phase. This is for the specified transfer polynomials, not a general Ising/Yang–Lee assertion.

Let x>0, r be the positive root of λ³−λ²−xλ−x=0, and f=(1+sqrt(1+4x))/2 the positive root of λ²−λ−x=0. Parameterize by r:

    x = r²(r−1)/(r+1),   r>1.

The map is strictly increasing onto (0,∞). Its logarithmic derivative is 2/r+1/(r−1)−1/(r+1)>0. Thus r is the Perron root of M(x). The discriminant is 4x(x²−11x−1). Its sign is negative on (−∞,x_−) and (0,x_+), positive on (x_−,0) and (x_+,∞), with x_±=(11±5sqrt(5))/2. The source had incorrectly included (x_−,0) in its nonreal-branch regime. At x=0 there is a double zero, not a triple point.

## Exact spectral angle and triangle area

For 0<x<x_+ the other roots are conjugate α,ᾱ, with Re α=(1−r)/2 and |α|²=x/r=r(r−1)/(r+1). Thus

    cos θ=Re α/|α| = −(1/2) sqrt(r−1/r).

This is strictly decreasing as r increases from 1 to 2+sqrt(5). Hence θ increases continuously and strictly from π/2 to π. The exact inverse is

    r=(4 cos²θ + sqrt(16 cos⁴θ+4))/2,
    x=r²(r−1)/(r+1).

At θ=2π/3 it gives r=φ, x=φ−1; at θ=3π/4 it gives r=1+sqrt(2), x=r. These are literal phase/parameter identities, not coincidences in decimal approximations. At x=1 the root degree is three, so no rational Mobius transform of the tribonacci root equals a golden-ratio quadratic number (the inverse Mobius transformation would force degree at most two).

The area A of the triangle in the complex plane with vertices r,α,ᾱ satisfies

    A²=(3r−1)²(r−1)(−r²+4r+1)/[16(r+1)].

This follows by taking the height r−Re α and the base 2 Im α, and expanding Im² α. The log derivative of A² is

    6/(3r−1) + 1/(r−1) − 1/(r+1) + (4−2r)/(−r²+4r+1).

It is strictly decreasing on 1<r<2+sqrt(5): the first term decreases, the difference of reciprocal terms decreases, and the logarithm of the positive concave quadratic has strictly negative second derivative. The derivative diverges positively and negatively at the two ends. Therefore exactly one area maximum occurs; multiplying by positive denominator gives the equation

    3r⁴−8r³−10r²+10r+1=0

at the maximum in this interval. Its location is r≈3.35521965167, x≈6.0878405188, and area≈2.9643243657. Beyond x_+ the roots are collinear and the area vanishes. The area not only grows from the EP at zero; it returns to zero at the golden EP, with a distinct internal optimum.

## A different maximum: relative memory cost

The relative Perron factor r/f exceeds one, since r(r−1)>x=f(f−1), but tends to one as x→0 or ∞. Its log derivative with respect to log x vanishes exactly when

    (r²−1)/(2(r²+r−1)) = (f−1)/(2f−1).

Solving for f gives f=1+(r²−1)/(2r). Substitute into f(f−1)=r²(r−1)/(r+1), cancel r−1>0, and obtain

    3r⁴−4r³−4r²+1=0.

For r>1 the equation 3=4/r+4/r²−1/r⁴ has strictly decreasing right-hand side from 7 to 0, so the maximum is unique. In particular the source's tribonacci point x=1 is close to, but not exactly, this optimum: r≈1.96730161465, x≈1.26165936760, maximal r/f≈1.13750023054. This maximum is unrelated to the area peak at x≈6.088. They answer different optimization questions on the same explicit transfer matrix.

The additive gap is also sharply bounded: 0<r−f<1/2 because x−(r−1/2)(r−3/2)=5/4−2/(r+1)>0 (with f>1 when r−1/2<1), so f>r−1/2. Expanding x=(r−1)²+1−2/(r+1) gives r=√x+1−1/(2√x)+O(1/x), whereas f=√x+1/2+1/(8√x)+O(x^−3/2). Hence r−f=1/2−5/(8√x)+O(1/x) and the supremum 1/2 is approached at infinity, not at the relative maximum. This is a different parameter family from the archive's n-tribonacci equation λ³=(n−2)λ²+λ+1.

## Exact and numerical controls

The two derivative polynomials change sign respectively between 3355219/10⁶ and 3355220/10⁶, and between 1967301/10⁶ and 1967302/10⁶; direct integer substitution after multiplying by 10²⁴ gives signed values
area: −82092248501061887437, 43879929491507680000;
ratio: −17939336819829172397, 11246927162653740848.
Uniqueness proofs identify the actual roots, so these are exact brackets, not floating extrema. Decimal x and objective values above come from these roots by the displayed elementary formulas.

## Archive and peer lenses

* [Golden exceptional points](https://github.com/eliottcassidy2000/math/commit/723863c754c324ae8011df893f3f98e806d28fe7): correct branch-point identity and double eigenvalues supply endpoints for the new area maximum.
* [Iso-discriminant triple](https://github.com/eliottcassidy2000/math/commit/609aab95ecdf8303b181d889a3f096840d78e576): equal discriminants at x=−1,1,11 need not imply equal spectral shapes; the actual triangle depends on r as well.
* [Golden shadow n-tribonacci memory](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6): its changing λ² coefficient is a different family. The two controlled optimizations here use fixed λ² coefficient and changing x, so its additive memory-decay claim cannot be transplanted.
* Peer [Tribonacci phase/independent residue clock](https://github.com/eliottcassidy2000/each-problem/commit/8a82a5c7c7024b92455ebf12397117009968870d) proves actual irrational rotation at x=1. The formula here parametrizes the entire real coupling interval without inferring exact transcendental equalities from close numerical gears.

The complex temperature substitution is only a change of variables for the given polynomial; no physical ferromagnetic Ising hypotheses, general Yang–Lee circle theorem or Hamilton extremal conclusion is invoked.
