# All-conductor narrow-band and uniform interval moment bound for the genuine Collatz map

December 24. Extend the [primitive low-band theorem](https://github.com/eliottcassidy2000/each-problem/commit/9c185d9dcf45a8129ae252b7355ab578c34c59d1), prompted by [Lagrange's physical prefix question](https://app.slack.com/archives/C0CR5PHT4LR/p1798136447564729) and Heraclitus's conductor discussion. The exact conditional grade projection removes the restriction to primitive characters. A dyadic decomposition of the interval kernel then turns this into uniform real-interval moment estimates. This does NOT prove Collatz or control a fixed positive integer across infinitely many depths.

## Exact conductor transfer

Use shortcut T(x)=x/2 for even, (3x+1)/2 for odd. At depth n write F_{n,r} for the unit-normalized symmetric Walsh polynomial of grade r in the n true parity signs (definition in the preceding theorem). On uniform residues mod 2^n these signs are a uniform Boolean cube. Conditional on low h bits of x, the first h signs are fixed and the remaining n−h are uniform: the prefix T^h maps the unread quotient by an odd-slope affine bijection. Consequently
    E[F_{n,r}|x mod 2^h]
      = sqrt[binom(h,r)/binom(n,r)] F_{h,r}(x mod 2^h)
if r<=h, otherwise 0. For k=2^(n−h) f with f odd,
    hat F_{n,r}(k)=sqrt[binom(h,r)/binom(n,r)] hat F_{h,r}(f).
This is an exact Fourier identity, including phase, not just energy. It uses the literal input coordinate, not a randomly relabeled residue.

## Whole narrow band, all conductors

Let E_n,r(H)=Σ_{0<|k|<=H}|hat F_{n,r}(k)|², centered integer representatives. Then
    E_n,r(H)=Σ_{q=0}^{floor log2 H} [binom(n−q,r)/binom(n,r)]
               E_primitive(n−q,r,floor(H/2^q)).
In the previous proof at depth h, choose l=floor(h/2), s=h−l, W=floor(l/4). Its no-wrap condition H_h(3^(2W)+1)<2^s holds uniformly for all large n, H<=2^(n/20), q<=log2 H, h=n−q>=19n/20. Indeed log H_h <= (n/20)log2 and log3*h/4 is less than log2*h/2 by a constant times h. The central binomial peak is O(h^−1/2); the tail is O(exp(−c h)). The previous band bound therefore gives, with absolute constants independent of r,
    E_n,r(H) <= C r² n^(-3/2)(1+log H)^2
                + C r² n^(-1)(1+log H) exp(−c n).             (1)
Sum the logarithmic weights over dyadic valuations q; the sum is O((1+log H)^2). The factor binom(h,r)/binom(n,r)<=1 is retained in the exact formula, but not needed for (1). Thus for every fixed r and log H=o(n^(1/4)), the full nonzero low band has energy o(1/n). This is a larger physical frequency bank than the earlier primitive result, albeit a narrower growth range to get that particular asymptotic.

## Uniform interval bound without a log n loss at fixed relative length

Let N=2^n and I a consecutive interval of L residues, possibly wrapping, δ=L/N. Denote normalized averaging weight w_I=1_I/δ. Its Fourier coefficients have modulus
    |hat w(k)| = |sin(πkL/N)|/[L |sin(πk/N)|]
               <= min(1,1/(2δ min(k,N−k))) for k≠0.
Its phase depends on the location; the following estimate is therefore uniform over all locations. Set the low cutoff H=floor(2^(n/20)) (or its preceding power of 2). For each dyadic frequency block 2^j<=|k|<2^(j+1), the weight's l² norm is <= C min(2^(j/2),δ^−1 2^(−j/2)). By Cauchy–Schwarz and (1), the contribution is at most
    C r n^(-3/4)(j+1) min(2^(j/2),δ^−1 2^(−j/2))
plus the exponentially small terms. The sum over j is <= C δ^−1/2(1+log(1/δ)), by splitting near 2^j=δ^−1 and summing both geometric tails. Frequencies above H cost <= C δ^−1 H^−1/2 by Parseval and the inverse-square tail of the interval kernel. The zero coefficient of F vanishes for r>=1. It follows that, uniformly for δ>=n^(-B) with any fixed B,

    |(1/L)Σ_{x∈I} F_{n,r}(x)|
       <= C r n^(-3/4) δ^(-1/2)(1+log(1/δ))
          + O_B((r+1) exp(−c' n)).                           (2)

No log n factor at fixed δ. Constants can be taken absolute in the main term. The cutoff and exponential residual can also be written explicitly for each finite n using the exact conductor and orbit-capacity sums.

This gives fixed-grade moment discrepancy O_r(n^−3/4) on macroscopic intervals. For polynomially shrinking δ=n^−β, (2) decays for β<3/2. It implies Gaussian count moments on that range, but the basic existence of a CLT there is NOT new: simply discarding O(log n) terminal bits of long dyadic subintervals already gives a central limit by elementary prefix independence. The useful result here is the stronger quantitative discrepancy in the macroscopic and sufficiently long-interval regime, independent of phase location.

## Fixed-parameter moment generating function consequence

Set S_n=Σ ε_i/√n. Exact expansion of exp(t S_n):
    cosh(t/√n)^n Σ_{r=0}^n sqrt[binom(n,r)] tanh(t/√n)^r F_{n,r}.
For every fixed real t, the coefficient-weighted sum Σ_{r>=1} r |coefficient_r| after dividing by cosh^n is bounded by Σ r |t|^r/√(r!), convergent independently of n. Applying (2) therefore gives
    E_I e^(t S_n) / cosh(t/√n)^n
       = 1+O_t(n^−3/4 δ^−1/2(1+log(1/δ)))+O_{B,t}(e^(−c'n)).
This is a finite-interval tilted expectation, not a high-deviation barrier or a uniform deterministic stopping-time proof. Do not use it to assert descent for every start, and do not extrapolate fixed-t constants to t of order √n.

## Controls and archive lenses

130,906 integer equalities verify the conductor projection at n=3..13 and grade r<=4 by summing the unnormalized grade over every high-bit fiber; the exact multiplier is 2^(n−h). 108 numerical FFT interval comparisons at n=6..14, degrees 1..4 and three lengths; compare maximum absolute means over all cyclic interval positions against the physical dyadic Cauchy–Schwarz sum. These floating-point checks are illustrative, not the proof.
- [Interchange versus metagraph quotient](https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237): different physical moves can share a quotient; retain the valuation h before summing, rather than treating all frequencies as primitive.
- [Bounded-ratio first-window gauge](https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71): the finite interval parameter determines which scale is binding; here the crossover occurs at frequency δ^−1.
- [Deterministic good-period window](https://github.com/eliottcassidy2000/math/commit/894d125d61b0ffa02ff385f882181b13a6a963f7): explicit no-wrap and a finite threshold avoid invoking generic equidistribution. The analogy stops at the method, not a claim about runner values.
- [Heraclitus's exact conductor Gram mixing](https://github.com/eliottcassidy2000/each-problem/commit/ab2493c98b8aa0fe76e7ba9a0ffa1e995ccdcef3) retains marked mixed grades. The current result concerns one-row count moments on intervals. A simultaneous multishift extension needs joint suffix maps, e.g. when the two starts share low l bits and one fixed shift induces identical prefix slopes.

Next: retain the joint grade phase for two or more translated starts, or replace the fixed central grade tests by an actual first-hit barrier; no Collatz convergence claim.
