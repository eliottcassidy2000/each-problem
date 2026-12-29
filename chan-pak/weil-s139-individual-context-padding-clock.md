# S139 — exact individual contextual-padding clock by weighted evaluations

Chronological receipt 510/5415, index 5155. Source: [S139 all-modulus context theory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/all_moduli/PROOF.md). Its universal clock is sharp over all tournaments, but the individual clock can be shorter; this gives the exact individual transient and period without enumerating contexts or quotient states.

Let F_T(x)=sum_c p_T(c)(x)_c be the ordered-color cover polynomial. Inherited universal equivalence says that contexts agree mod M iff q_c=(c-1)! Delta^c F_T(0) agree mod M for every c>=1.

## Integral evaluation coordinates

For any integer polynomial F with F(0)=0 put b_j=(j-1)!F(j) (j>=1). The exact integral lower-unitriangular transforms are

   q_c=sum_(j=1)^c (-1)^(c-j) binom(c,j) ((c-1)!/(j-1)!) b_j,
   b_j=sum_(c=1)^j binom(j,c) ((j-1)!/(c-1)!) q_c.

All factorial ratios here are integers. The first equality is the forward difference formula; the second is Newton interpolation. Thus the ordinary F evaluations, **each multiplied by its own factorial**, recover the same contextual equivalence at every modulus, including prime powers. This does not identify the raw F-functions at composite moduli. For M>1 let J be the first positive j with M | (j-1)!; all j>=J vanish automatically. For M=1 take J=1.

## Exact individual clock

Padding by r ordinal singleton vertices multiplies F by x^r. For each j<J define m_j=M/gcd(M,b_j). Then two padded states r<s agree in all contexts mod M iff j^r=j^s mod m_j for every such j (divide only the integer common gcd). Split each m_j into prime powers p^a. If p|j, the difference has valuation exactly r v_p(j). If p does not divide j, equality is equivalent to ord_(p^a)(j) dividing s-r. Put

   T = max { ceil(a/v_p(j)) : j<J, p^a||m_j, p|j },
   L = lcm { ord_(p^a)(j) : j<J, p^a||m_j, p does not divide j },

with empty max=0 and lcm=1. The exact equality criterion is r=s or both r,s>=T with r=s mod L. Therefore T is the first periodic index, L the exact minimum period, and there are exactly T+L individual context states on the padding ray. The proof is prime-local and no nonunit division modulo M is performed.

## Exact Paley-11 content

The contextual content, gcd_c q_c, is also gcd_j b_j. For n-order tournaments the first n evaluations suffice by the triangular identity and q_c=0 above n. In general |Aut(T)| divides every c!p_T(c) because the action on ordered path covers is free (each path word is fixed pointwise if the entire ordered cover is fixed), hence divides content. For Paley11 the affine square-multiplier subgroup has order 55, giving the lower divisibility. A literal subset DP for path counts and unordered path covers (remove the block containing the least remaining vertex) gives F(1)=95095, F(2)=1776500, F(3)=17282925. Their weighted gcd is gcd(95095,1776500,2*17282925)=55. Thus the full content is **exactly 55**, closing the lower-only statement in S139. The full cover profile is

  95095,793155,2039785,2377650,1481700,537075,117975,15840,1265,55,1.

For comparison the same calculation gives content 63 for Paley7, 33 for interval11. Individual Paley11 padding clocks (T,L): 55:(0,1),275:(0,2),121:(1,10),125:(1,20),16:(2,2),25:(0,2),385:(0,6),1331:(2,110). In particular modulo 275 the entire padding orbit has only two states, though the universal period is 20.

A separate finite clock replay checked 73,398 distinct weighted-evaluation states on ordinal sums of triangles and singletons at parent orders 1..9 and moduli 2..128. For every pair (board profile,modulus), direct modular iteration reached its first repeat exactly at predicted T+L with repeat index T. The all-modulus proof is the integral transforms and elementary valuation argument; the finite checks only corroborate it.

## Archive links
[Conductor energy](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c) separates exact factors from real coordinate gauge. [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) and [finite coefficient extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) illustrate the importance of retaining rather than dividing away a factorial. Peer [Gaussian Hecke clock](https://github.com/eliottcassidy2000/each-problem/commit/7431e21446db38df054b003f97ad5c700f448f25) has the related distinction of universal and marked periods. This theorem does not prove spectral universality or ordinary Collatz termination.
