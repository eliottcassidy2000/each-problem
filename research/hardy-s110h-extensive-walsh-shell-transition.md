# S110h: extensive amplification of Hamilton Walsh energy has a sharp shell-saturation transition

Source [S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5), commit message and diff. The reported partition-identity failure is real. The all-even forest support characterization and individual squared coefficients are nevertheless exact: the erroneous step is replacing the Delannoy numerator by 2m^k. [S110d](https://github.com/eliottcassidy2000/each-problem/commit/078e05f43070dadca79f357d6e1267e5456c04e1) gives e_(n,k)=A(n−2k,k)/(n)_(2k), A(m,k)=Σ_r 2^r C(m,r) C(k−1,r−1); e_(n,0)=1, and e vanishes beyond floor((n−1)/2). The [previous Poisson limit](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae) amplified by n^k. The present theorem studies much stronger n^(2k) amplification.

**Theorem.** For λ>0 fixed, define Z_n(λ)=Σ_k (λ n²)^k e_(n,k), and choose the half-degree K proportionally to these positive weights. Then
lim (1/n) log Z_n(λ)=P(λ),
and K/n concentrates exponentially at b(λ) (for deviations of any fixed positive size).

If 0<λ<1, let x∈(0,1) be the unique root of
λ=x(1+x)^4/(1+4x−x²)^2.
Then
b=2x/(1+4x−x²),
P=log((1+x)²/(1+4x−x²))+2b.
If λ≥1, b=1/2 and P=1+(log λ)/2. Thus at critical amplification λ=1 the dominant degree reaches the upper boundary, while for smaller λ it occupies a genuine interior fraction. This is a positive squared-energy limit, not a deterministic bound on H, its signs, or a proof of Chan–Pak.

**Proof.** Set b=k/n and a=1−2b. For r/n=ρ, Stirling bounds uniformly give the logarithm divided by n of the summand in A as
f(a,b,ρ)=ρ log 2 + a h(ρ/a)+b h(ρ/b)+O(log(n)/n),
where h(z)=−z log z−(1−z)log(1−z) with zero conventions. Restrict 0≤ρ≤min(a,b). The factor C(k−1,r−1)/C(k,r)=r/k changes the log by at most log n. There are O(n) summands, so A has the maximum entropy rate F(a,b)=max_ρ f(a,b,ρ), with the uniform error understood by continuity at the endpoints. At either boundary a=0 or b=0, F=0. The uniform log-factorial estimate for the falling factorial adds 2b+a log a after cancelling the 2k log n amplifier. The total limiting exponent at a specified b∈[0,1/2] is consequently
G_λ(b)=F(1−2b,b)+2b+(1−2b)log(1−2b)+b log λ.
Uniform lattice-to-continuum approximation follows from continuity of the entropy expression on the compact admissible triangle plus Stirling; at b=1/2 select m=n−2k=1 or 2, giving the same limiting boundary rate. At b=0 use the empty support.

In the interior the strictly concave ρ exponent has unique maximum satisfying ρ²=2(a−ρ)(b−ρ). Put x=1−ρ/b, so b/a=2x/(1−x²), and hence a=(1−x²)/(1+4x−x²), b=2x/(1+4x−x²). The optimizer increases from x=0 to 1 as b goes from 0 to 1/2. Using the entropy envelope,
F=a log((1+x)/(1−x))−b log x.
Indeed 1−ρ/a=(1−x)/(1+x), 1−ρ/b=x and the first-order equation cancels the remaining ρ coefficient. Differentiating along a=1−2b gives
G'_λ(b)=log λ−log x−2log[a(1+x)/(1−x)]
         =log(λ/L(x)),
L(x)=x(1+x)^4/(1+4x−x²)^2.
The derivative of log L has positive numerator 1+x+15x²−x³ on positive denominator x(1+x)(1+4x−x²). Thus L increases from 0 to 1. For λ<1 the unique maximizer is the stated interior point. For λ≥1 the exponent is strictly increasing to the upper boundary. Substituting λ=L(x) at the maximizer and using a+2b=1 gives P=log(a(1+x)/(1−x))+2b. At the boundary Gλ(1/2)=1+log λ/2.

The uniform log estimate and at most n terms give the pressure. Uniqueness of the maximizer on a compact interval supplies a strictly positive exponent gap outside every fixed neighborhood, proving exponential concentration without assuming independence among physical path blocks.

## Exact-coefficient check
Calculated the integer Delannoy numerators with BigInt at n=25,50,100,200 and five λ values .05,.25,.75,1,2, then log-scaled the positive energies to estimate the mode and mean. For n=200 mean degree fractions 2E K/n ≈ .1940,.6362,.8965,.9366,.9746 toward theoretical .19579,.64661,.92907,1,1. The corresponding log Z/n values .09864,.42094,.84684,.97892,1.31171 approach .09932,.42630,.86128,1,1.34657. The endpoint convergence is slower, as expected from a boundary saddle. The theorem is proved by the entropy argument rather than numerical extrapolation.

Three archive lenses: [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a). [Riemann's conference Pfaffian second-moment threshold](https://github.com/eliottcassidy2000/each-problem/commit/d1a490ca9fc4de923c7d403b75747bcb14100f3c) is a separate physical transfer; both require retaining the actual polynomial normalization before taking a large-size limit. No equivalence or unrestricted theorem follows.