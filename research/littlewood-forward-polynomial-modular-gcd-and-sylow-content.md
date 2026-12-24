# Common modular Eulerian factors and sharp prime-content realization

Littlewood pass 390, [Opus S46](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae). The archived factorization script asks for a common polynomial gcd, congruence classes, and common roots under flips. The proved factorization of a single arc-flip difference is fine; its Corollary 2 mistakenly evaluates H at x=1, which is n!, not H=F(0). This was corrected in [pass 389](https://github.com/eliottcassidy2000/each-problem/commit/8e85f413a85fc8b19abe9593c8248ac9b05eedc9). Here are exact common-factor and maximal-content results, distinct from the valuation at complex roots of unity in [pass 388](https://github.com/eliottcassidy2000/each-problem/commit/2bd5dc8b5b2aac13d903f3ed519930f658e1a01b).

## All-board and all-flip common polynomial gcd

Let F_T(x)=sum_permutations x^{fwd}, let A_m(x) be the Eulerian polynomial of order m, and eps=1 if n is even, else 0. The existing [master weighted odd-cycle deficit form](https://github.com/eliottcassidy2000/each-problem/commit/472a051a9e9fb8ce20d2e82ff343bf786765340d) reads

    F_T=A_n + sum_{j>=1} B_j (1-x)^{2j} A_{n-2j}.

The [explicit physical long-return core lattice](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247) generates all signed B differences, exactly 2Z^floor((n-1)/2). The metagraph of labeled boards is the whole orientation hypercube, hence all pair differences and single arc-flip differences have exactly the same generated lattice, by telescoping along flips.

Over Q the monic gcd of all F_T is (x+1)^eps. For n>=3 the monic gcd of all flip differences is (x-1)^2 (x+1)^eps. Indeed the smallest residual order m=1 or 2 gives a difference direction 2(1-x)^{n-m} A_m, with A1=1 and A2=1+x. This excludes all other roots. The term at j=1 has exactly order 2 at x=1 and the transitive board has no zero at 1. At even n every A_m with even m is reciprocal of odd degree and has root -1, and the minimal residual direction ensures multiplicity only one. For n<=2 every flip difference vanishes, so its gcd is zero.

Now fix an odd prime p. Define r(m)=1+((m-1) mod (p-1)) in 1..p-1. The Eulerian generating identity sum_{q>=1} q^m x^(q-1)=A_m(x)/(1-x)^{m+1} and Fermat imply

    A_m(x) ≡ (1-x)^{m-r(m)} A_{r(m)}(x) mod p.

A_r(1)=r! is a p-unit for r<=p-1; r(m) has the same parity as m. Let R(N) be the largest positive integer <=min(N,p-1) with parity n. For n>=3:

    gcd_{all boards} F_T mod p = (x-1)^{n-R(n)} (x+1)^eps
    gcd_{all flip differences} mod p = (x-1)^{n-R(n-2)} (x+1)^eps.

Proof: 2 is invertible, so the literal physical lattice controls the common divisors. The largest remainder r among m=n,n-2,... is R(n) (remove m=n for differences). Minimal m again excludes non±1 roots and additional multiplicity at -1. The formula for n=1,2 for all-board gcd is the same. In characteristic two, every B_j is even and q^m≡q mod2; hence every F_T is identically (1+x)^{n-1}, and every flip difference is zero.

The corresponding mod-p difference-span dimension for p odd is exactly min(floor((n-1)/2),(p-1)/2). Each distinct r gives one independent polynomial (distinct vanishing orders at 1); all remaining residual orders repeat those directions. This exactly counts the *affine generated* residue bank, not the number of single-board residue vectors.

## Exact prime-power Taylor floor

At x=1 let D_k=[t^k]F_T(1+t), d=n-k. The earlier [sharp D_k difference gcd](https://github.com/eliottcassidy2000/each-problem/commit/2bd5dc8b5b2aac13d903f3ed519930f658e1a01b) and the transitive value D_k=d! S(n,d) give the absolute gcd as gcd(d! S(n,d), difference gcd). In particular for k=0,1 the universal coefficient is respectively n! and (n-1)n!/2. For k>=2 and odd p its minimal valuation is exactly

    v_p(d!)                              k even,
    v_p(d!)+v_p(d(d+1))                   k odd.

For 2, replace the extra term by min(v_2(S(n,d)),1) at even k, and min(v_2(S(n,d)),v_2(d(d+1))) at odd k. This is the exact power-by-power universal Taylor vanishing test: modulo p^a, the largest common power of (x-1) is the first k whose stated valuation is <a, or n if all coefficients vanish modulo p^a. No simultaneous attaining tournament is asserted for every coefficient.

## Maximal content at one prime: actual Sylow tournament construction

Write cont(F) for the gcd of its integer coefficients. Because F(0)=H is odd, its content has no factor 2. Because F(1)=n!, for any p the valuation cannot exceed v_p(n!). For every **odd p**, this maximum is attained by an explicit physical tournament.

Take a Sylow p-subgroup P of S_n. Its action on unordered pairs cannot exchange the two endpoints: any permutation of p-power order has odd order. Thus choose an orientation for one representative of each P-orbit of unordered pairs, and transport consistently. The resulting tournament has P≤Aut(T). On the set of full ordered permutations of n sites, P acts freely (fixing a permutation coordinatewise fixes every vertex) and preserves the forward-edge count. Every coefficient of F is therefore a multiple of |P|=p^{v_p(n!)}. The upper bound from n! proves equality of the maximal valuation, not merely a lower bound.

An explicit base-p grammar realizes it: expand n=sum a_i p^i and take a_i blocks of order p^i. Within each block iterate lexicographic products of the regular cyclic tournament on p sites; independent wreath rotations give a p-group of order p^{(p^i-1)/(p-1)}. Join blocks ordinally. Their group orders multiply to p^{(n-s_p(n))/(p-1)}=p^{v_p(n!)}. It follows in particular that a genuinely realized zero polynomial mod p exists iff n>=p, and mod p^a exists iff v_p(n!)>=a. This is about the whole F polynomial, not simply H.

For strong boards, if s_p(n)=1 and n>1, the p-power block itself is strong. If s_p(n)>=3, use a strong tournament on the block indices instead of ordinal join; independent fiber rotations survive and the board is strong. If s_p(n)=2, a full Sylow subgroup cannot be realized as automorphisms of a strong tournament: it has two orbits with independently transitive actions (conjugate to the base-p block Sylow), forcing uniform arcs between them. This rules out that symmetry certificate, NOT the possibility that the polynomial content happens to reach the same p-adic maximum without it.

The separate single-prime maxima do not imply one tournament realizes the odd part of n! simultaneously. E.g. order 5 cyclic founder has content 15, but combining separate Sylow prescriptions at arbitrary n is not justified.

## Replay

Over odd fields p=3,5,7,11,13,17, n=3..60, generate all A_m by the integer Eulerian recurrence reduced modulo p. Take polynomial gcd with the finite lattice columns; 696 exact gcd checks agree. For n=2..11 and p=3,5,7,11 construct base-p lexicographic fibers literally and evaluate F by subset endpoint forward-count DP; all 40 exact contents attain the claimed p-valuation. Examples: n9,p3 gives content81; n10,p5 gives225; n11,p11 gives33. These are actual tournaments and do not establish simultaneous maximal content.

Archive lenses:
- [Order-two and order-three edge orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) motivates the crucial no-endpoint-swap condition, rather than confusing arbitrary automorphism orders with available action.
- [Prime-exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0): the maximal per-prime content really is an exact Legendre register; separate prime maxima need not have one common witness.
- [All-field Fano voltage](https://github.com/eliottcassidy2000/math/commit/17ac25d0d1562cd63bdd05b9688a226f73bfdab0) separates field specialization from physical carriers, as here the modular span differs from the physical zero realization.
- Cauchy's [two 360s with inequivalent natural actions](https://github.com/eliottcassidy2000/each-problem/commit/c12ba2d38b1859d334cd015828a586efc189cdf9) is the same warning about counting group order without identifying a free action. The actual full permutation action here is free.

Next: characterize strong-board maximum content in the s_p(n)=2 lane, and determine whether the separate prime maxima can ever be combined at all sufficiently large n. This is not a Hamilton-spectrum or Chan–Pak solution.
