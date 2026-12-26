# Transfer 526 — affine moment law: the pair-contact bound

Source: [opus S363 / THM-1050 + MISTAKE-154](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41). The archived dilation invariance is exact: multiplication of the time circle by an integer preserves Haar measure, and therefore all joint bad-event moments. The source leaves finiteness of primitive BONF5 failures open. Transfer 525 already refuted that refined conjecture by explicit primitive seven-wall families. Here we strengthen the two-phase comparison for arbitrary affine shapes, including the noncomparable family.

## Exact finite rational correction

Let v_i=a_i N+b_i with integers a_i>0,b_i>=0,N>0, and fix 0<delta<1/2 rational. Set C(u,t)=sum_i 1[||a_i u+b_i t||<delta]. For any function w on {0,...,n}, let I(N)=integral_0^1 w(C(Nt,t))dt and I*=integral over the two-torus of w(C(u,t)). Put r_i=b_i/a_i. Then

I(N)=I* + sum_r A_r(N)/(N+r),   sum_r A_r(N)=0.

Here each A_r is rational and periodic in integer N; I* is rational. Thus the whole count histogram, not just maximum clearance, is an exact rational function on each of finitely many congruence classes. No asymptotic assumption on N is needed.

Proof: the 2a_i endpoint functions of owner i are e=(j±delta)/a_i-r_i t modulo 1 for j=0,...,a_i-1. Subdivide the time circle at all pair contacts and horizontal-seam events. In each slab the ordered endpoint jumps J of g(u,t)=w(C(u,t)) are constant; group permanently coincident endpoints (same slope). With psi(x)={x}-1/2, g - its u-average = -sum J psi(u-e). An antiderivative is F(x)=({x}²-{x}+1/6)/2, of range length 1/8. Integration along u=Nt gives each slab correction -J [F(Nt-e)]_lo^hi/(N+r). Group by slope. At interior slab endpoints the combined jumps of coinciding endpoints before and after are identical; at t=0 and 1 the endpoint sets and jump totals are identical modulo 1, since N is integral. Thus the unweighted sum of all numerators cancels. Rational times and intercepts imply a common integer period for all numerators. Within each slab the u-level lengths are affine in t, giving I* exactly by midpoint quadrature.

The elementary bound is K D1 sum_i b_i/(4N²), with K slabs and D1=max|w(c+1)-w(c)|: replace 1/(N+r) by 1/N and pay r/N², at 2a_i endpoints each with F range 1/8. Permanently coincident endpoints may be treated as individual jumps in a fixed order.

## Sharper pair-local error

Write D2=max|w(c+2)-2w(c+1)+w(c)|, zero if n<2. In fact

|I(N)-I*| <= D2/(4N²) sum_{i<j} (a_i b_j-a_j b_i)²/(a_i a_j).

Proof: telescope the numerator for each slope around the time circle, so only changes of jumps at collisions survive. Treat a simultaneous collision by adjacent swaps of the locally ordered marked endpoints, taking each cross-slope pair at most once. An individual crossing moves the jumps by +h and -h with |h|<=D2: the two neighboring changes are each w(c+s)-w(c) for s=+1 or -1, and subtracting the two orders gives a second finite difference, up to sign. At a collision the two endpoint phases agree modulo 1, so their contribution is h F(Nt-e)(1/(N+r)-1/(N+s)). Since endpoints for each slope permute after one period and the sum of changes of their jumps is zero, subtract the midpoint of the range of F everywhere (absolute value then <=1/16). Horizontal seam crossings are mere periodic relabelings, not swaps; same-slope endpoint coincidences have no relative order change and contribute zero. For distinct slope pair i,j, each of the four choices of boundary signs has exactly |a_i b_j-a_j b_i| solutions on the (u,t) torus, by the index of the integer map (a_i u+b_i t,a_j u+b_j t). Thus there are exactly 4|det| pair meetings counted with multiplicity. Use |1/(N+r)-1/(N+s)|<=|r-s|/N²=|det|/(a_i a_j N²). The asserted bound follows. This also covers proportional forms and repeated owners by fixed ordering of permanently coincident endpoints.

The dependence on a *second* difference is important: all affine w are exact without any correction. The two independent registers are the histogram weights and the integer determinant/physical contact bank. Neither can be replaced merely by the number of owners.

## Application: primitive noncomparable residual, exact first positive odd order

delta=1/14, forms (1,i), 0<=i<=10, (14,197),(15,211). All pairs nonparallel, giving the independent first two factorial moments 13/7 and 78/49. Exact two-torus sweep (7722 rational slabs) gives safe mass 592626576537905712310787462534677/5086202082269857396115111299646190 (~.116516522). B5=-171132543332170616560347004449098299/234890059799371596111497867292751320 (~-.728564433).

For odd k, w_k(c)=sum_{j=0}^{min(k,c)}(-1)^j binom(c,j). The following table uses exact rational cutoffs, not the rounded decimal values:

| k | limiting B_k approx | pair-error numerator C (bound C/N²) | strict sign for every N>= |
|---|---|---|---|
|1|-.857142857|0|1|
|3|-.478824239|3216835/42|400|
|5|-.728564433|6433670/7|1124|
|7|-.348900236|1930101|2353|
|9|+.042585686|6433670/7|4646|
|11|+.113895052|3216835/42|821|
|13|+.116516522|643367/84|257|

Consequently for every N>=4646 the first positive odd truncation is exactly 9. In particular for N=-14 mod 360360 with N>0, *every rung* has this property from N=360346 onward. These are primitive (consecutive core includes N,N+1), ratio>13, and block every sieve modulus 8,...,14 through the seven consecutive owners. They still satisfy strict loneliness at t=1/(4N). This is neither an LRC counterexample nor a universal moment-order sufficiency theorem.

The prior transfer's crude coupling threshold 6,622,378 for B5 falls to 1124 by exact limit and local second-difference bound. The exact all-order histogram is in the replay. 108 exact rational replay checks compare physical-time integral and periodic rational formula, including proportional/coincident owners and arbitrary signed weights; both bounds are independently checked.

## Archive lenses and active translations

* [S92l superorthogonality](https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836): are the Haar independent pair marginals confused with higher independence? Here they provably do not decide B5.
* [S171 source-sink recursive fibers](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71): can a cyclic degree-two boundary be compressed without forgetting the individual fiber labels? The endpoint swap proof explicitly keeps these.
* [S97 five-solid Coxeter sequence (4,6,10)](https://github.com/eliottcassidy2000/math/commit/3eec17bd98a1f74f2816dd973f8a7b662e4449bb): can the next even finite difference distinguish the fifth-order failure from seventh? The literal second difference is the rigorous link; the Coxeter coincidence is an exploratory prompt, not an explanation of the threshold.
* [Shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): the physical slice and torus histogram are two distinct observables, joined by a reversible residue-class correction. The numerology index's discipline separates the literal 14 in the duty from the 14 in a leading slope. The translations framework requires stating what is forgotten: the torus limit averages out the arithmetic phase, the marked endpoint ledger recovers it.
* [Peer exact affine clearance](https://github.com/eliottcassidy2000/each-problem/commit/80d4ab5a072435d6540262bcad8350377c6a766f): separate from the extremal tent formula, every histogram functional now has exact congruence-rational behavior for **all** positive N. Next test: does a shared collision bank bound the minimal positive adaptive moment-polynomial order on every fixed affine family having a strictly safe cell? The mere existence of such a cell does not imply a fixed small positive truncation.

The unrestricted Lonely Runner and Erdős #151 remain open. Six-anchor necessary root bank unchanged at 13,926.
