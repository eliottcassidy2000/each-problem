# Unconditional polynomial-gain prime joint CLT by fixed-composite-power domination

This extends [Shannon's joint independent Gaussian first-crossing law](https://github.com/eliottcassidy2000/each-problem/commit/0efe8b784c3bf67be2b4a231e3a969d04e234687) from polylogarithmic t to an explicit positive polynomial range unconditionally. The step is not the rare-deletion sieve (which does not give a constant-mass distributional condition); it is an individual-class PNT for the mixed modulus 2^h3^K obtained by embedding it into powers of a single fixed composite integer.

## 1. The exact analytic dependency

Use Ruting Guo, [Primes in Arithmetic Progressions to Moduli with a Large Power Factor, Theorem 1.2](https://doi.org/10.4236/apm.2013.37A003), printed page26 of [paper PDF](https://content.scirp.org/pdf/apm_2013103011510547.pdf). We checked the actual printed theorem, not just its abstract. For any fixed integer a≥2 and A>0, it gives

    sum_{d≤X^(9/20) q^(-1)(log X)^(-B), gcd(d,q)=1}
      max_{y≤X} max_{gcd(r,qd)=1}
      |π(y;qd,r)−Li(y)/φ(qd)| ≪_a,A X/(φ(q)(log X)^A),

uniformly for powers q=a^m≤X^(5/12) exp(−(log log X)^3). In any fixed strict power range below X^(5/12), the term d=1 is present. Thus it supplies uniform relative PNT for arbitrary residue classes modulo the powers of a fixed COMPOSITE integer, not just odd-prime powers. We use the published theorem as a named dependency, without claiming to reprove its analytic estimates. The earlier Elliott theorem quoted there also supplies this fixed-composite PNT at exponent 1/3, giving a slightly smaller unconditional range independently.

## 2. Embed the mixed clock modulus into one fixed-base tower

Let h=(α+o(1)) log t, K=(β+o(1)) log t, where α,β>0 are the forward and inverse horizon constants. For any ε>0 approximate α/β by a fixed rational u/v with positive integers u,v closely enough. Put a=2^u3^v and m=max(ceil(h/u),ceil(K/v)). Then Q=2^h3^K divides q=a^m. For all sufficiently large t,

    log q ≤ (1+ε) log Q.

Indeed log q=(u log2+v log3) max(h/u,K/v)+O(1), and the leading coefficient approaches α log2+β log3 as u/v approaches α/β. The choice a is fixed for the whole limit, depending only on horizon constants and the strict range margin. No uniform theorem in a is assumed.

If q≤X^(5/12−η), Guo's fixed-base theorem applies. Every reduced residue class mod Q has exactly φ(q)/φ(Q) reduced lifts mod q (the radicals are both6). Summing the individual relative asymptotics over those lifts gives the same uniform relative PNT for Q. Its error is not amplified by the number of lifts. This also works with Elliott's exponent1/3 in place of5/12.

## 3. The joint Gaussian limit on actual primes

Use notation γ=1−4 ln2/(3 ln3), κ=1−(ln3)/(2 ln2), μ=(3/4)ln3−ln2, λ=ln2−(1/2)ln3. Shannon's finite moduli have

    log(3^K 2^h) = (1/γ+1/κ+O(ε)) ln t,

where the horizon slack ε can be fixed as small as desired. If t→∞ and t≤X^θ with

    θ < (5/12)/(1/γ+1/κ) = 0.03747796288558…,

choose horizon and fixed-base embedding errors small enough that q≤X^(5/12−η). The uniform PNT just proved implies, conditional on every finite ternary witness bank, the joint distribution of ternary and odd binary classes agrees in total variation with the integer CRT product distribution up to o(1). The selected bank may be rare: *relative* class errors sum with the same o(1) factor rather than an error divided by the bank density.

Consequently the identical pure-residue two-clock proof from [Shannon's theorem](https://github.com/eliottcassidy2000/each-problem/commit/0efe8b784c3bf67be2b4a231e3a969d04e234687) applies. For primes y in the finite gain-t witness population in [X,2X], let I be the chosen first reverse-crossing length, and F the first forward shortcut time from y below its selected smaller ancestor. Under the exact physical sandwich and negligible discarded long crossings already proved there,

    ((I−ln(t)/μ)/sqrt(ln t), (F−ln(t)/λ)/sqrt(ln t))

converges to independent centered normals, with variances (3/16)(ln3)^2/μ^3 and (1/4)(ln3)^2/λ^3. The two-sided cooling condition removes only o(1) relative mass and hence preserves this joint limit.

With Elliott's weaker fixed-base exponent the same deduction works for θ<0.02998237030846…. Under Dirichlet GRH the previously proved joint-clocks range θ<0.04497355546… remains larger. The unconditional count-only tunnel range θ<0.0661501369… is also larger; this argument upgrades distributional shape only in the stated smaller polynomial window. No unrestricted ancestry, prime-pair independence, or convergence assertion follows.
