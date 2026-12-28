# Physical endpoint replay and mod-9 inverse tax improve the square/linear fence to 2.818411...

The [joint sparse bank](https://github.com/eliottcassidy2000/each-problem/commit/8bba8eef407465df88b5718b5a1f53919bebaa2e) and [peer's separate gap refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798458555366539) can be improved in two ways. The first uses determinism: a polylogarithmic physical valley and remaining duration pin an actual endpoint without enumerating *any* of the forward suffix words. The second uses a reverse mod-9 restriction on the other arm. Together they admit a strictly positive gap beyond even the higher-degree sign fence.

For P(n)=n², Q(n)=n, set a=log_3 2, c=(log_2 3)/2, beta=1+a+c, gamma=1-a. With eta=79/200=0.395, the same-time joining fence is B=beta+eta=**2.818411003932...** times log_2 M for a density-one set of n in [M,2M). Outside the prior exceptional O(log^-A M) proportion, the number of such early joins is O(M^{0.998537+o(1)}). In the above-resonance case alone it is O(M^{0.159+o(1)}). The strict bound permits the claimed density conclusion; it does not exclude eventual joins or prove Collatz.

## 1. Inverse mod-9 gap tax, uniform in the endpoint

Consider shortcut inverse words of fixed length E+J from a fixed positive endpoint z, with E even inverse steps (doubling) and J odd inverse steps (w -> (2w-1)/3 when valid). The number of actual valid words is at most

3 * 2^{J-1} * binomial(floor(E/6)+J,J)    (J>=1),

and one for J=0. Positivity and integrality are required. This is an upper bound; extra range restrictions can only reduce the number.

Read backwards. Write the even steps in gaps g_1,...,g_J before each inverse odd, and a remaining gap g_last after the last inverse odd. If current value w≡0 mod3, no odd inverse is possible after any number of doublings. Otherwise for an inverse odd after g doublings, 2^{g+1}w≡1 mod3 fixes the parity epsilon of g. Write g=2h+epsilon. The predecessor (2^{2h+epsilon+1}w-1)/3 must be nonzero mod3 if another odd inverse remains. Since 4 has order three modulo nine and w is a unit, exactly ONE residue of h mod3 makes this predecessor zero mod3. Write h=3u+r. Thus for the first J-1 gaps, r has at most two legal choices (depending on the already reconstructed state); for the last gap r has at most three. Every u vector consists of J nonnegative integers with sum<=floor(E/6), because g_i=6u_i+2r_i+epsilon. For any such vector, sequential reconstruction determines epsilon and offers at most the stated two/three choices of r. The trailing gap is forced by total E. Stars and bars proves the formula, even though the allowed residue changes adaptively. With parity alone one obtains binomial(floor(E/2)+J,J), weaker here. This is an actual inverse constraint (the excluded residue cannot recover after any number of doublings), not an independence model.

## 2. Below resonance: no forward word bank at all

Use the prior good root set: nonresonance windows excised, early prefix length L=log_2 M-O(loglog M), both prefix odd counts = (1/2+o(1))log_2 M. Put H*=log_3(P/Q); at join time t=(beta+sigma)log_2 M<=B log_2 M, with extra Q odd count h, assume h<H*.

The signed receipt forces normalized I_Q>=Q/polylog M. As proved in the polylog valley argument, one of Q's actual odd sites after the prefix has height at most polylog M. Its forward continuation has length <=B log_2 M. **The Collatz map on a positive integer is deterministic**, so its endpoint is uniquely determined by that small height and the remaining duration. There are only polylog M possible common endpoints, regardless of its forward sparse marks. This improves the forward-word entropy count to zero on the logarithmic scale.

The prefix-attenuated geometric bound also gives j_P<=eta log_2 M+o(log M), where j_P is the number of P odds after the prefix. For h>=0, the calculation is t/log_2 M>=beta+j_P/log_2 M + b(H*-h)/log_2 M-o(1), with b=log_2(3/2), from the same normalized residual and K>=k_0+j_P+h; no assumption eta<gamma is needed on this sign side. For h<0 the mismatch >=P/2 gives t/log_2 M>=D+c+j_P/log_2 M-o(1), D=2, hence j_P<=eta-gamma+o(1) in normalized units, in particular still <=eta+o(1). P suffix total length <=(B-1+o(1))log_2 M.

For each replayed endpoint, use section 1 to enumerate possible P suffixes backwards. For normalized J=j_P/log_2 M<=eta+o(1), normalized E<=B-1-J+o(1), their entropy exponent is at most

F(J) = J + R(J) H_2(J/R(J)),   R(J)=(B-1+5J)/6.

F is increasing on 0<=J<=eta: if E=B-1-J and J<=E (true for these constants), differentiation gives F'=1+log_2(1+E/(6J))-(1/6)log_2(1+6J/E)>0 (since 1+6J/E<=7). At J=eta, R=(beta-1)/6+eta <0.632236. The exponent is <0.998537 by the certified log calculation below. The polynomially many choices of suffix length and counts, and polylog endpoint bank, do not change that bound.

Every inverse word pins a possible value U=C^L(P(n)). For each prefix odd count k_0 the early tape receipt yields 2^L U/3^{k_0}=P(n)+I_prefix with I_prefix<=M^{1/2+o(1)}. Since P(n)=n² has spacing >=2M+1, at most one root n for each k_0 fits. There are O(log M) prefix odd counts. Thus no early tape enumeration is needed and the stated count exponent applies.

## 3. Above resonance: the high-degree arm itself has a small valley

The prior sign fence excludes above-resonance joins before (2+c-o(1)) log_2 M, but B is slightly greater than that value. We cannot simply omit this sign.

For h>=H*, the real nonresonance guard ensures 3^h Q-P>=P/polylog M. The signed receipt forces I_P>=P/polylog M, so P has a polylogarithmic odd pivot at time u after its observed prefix L. If j_pre is the number of P odds between L and that pivot, positivity gives

C^u(P(n)) >= 3^(k_0+j_pre) P(n)/2^u.

The left side is polylogarithmic, so u >= (2+c)log_2 M+(log_2 3) j_pre-o(log M). But u<=t<=B log_2 M, implying j_pre <= ((eta-gamma)/log_2 3+o(1))log_2 M <0.02 log_2 M for large M. Therefore the pre-pivot P suffix is sparse. Enumerate the polylog physical pivot heights and times, and invert these short words with <=0.02 log_2 M odd letters and length <1.82 log_2 M. Even the unconstrained binary count is at most M^{1.82 H_2(0.02/1.82)+o(1)} < M^{0.159+o(1)}. Each such inverse pins U; the same square-spacing argument counts at most one root per prefix odd count. This handles the entire above-resonance sector, rather than pretending that the previously proved lower sign fence is final.

## 4. Numerical certificate

Use R*=632236/10^6, q=395/1000. For fixed q, R H_2(q/R) increases in R. Here R=(a+c)/6+q<R*. The log interval method in the earlier entropy proof applies: for positive rational x, ln x=2 sum_{j>=0} z^(2j+1)/(2j+1), z=(x-1)/(x+1); after 100 terms use remainder 2 |z|^201/[201(1-z²)]. Round terms outward at scale 10^-18. For the entropy numerator evaluate R* ln R* - q ln q -(R*-q) ln(R*-q), with upper/lower logs as dictated by signs; divide by the lower ln2 and add q. Exact scaled integer arithmetic gives upper <0.998536133, hence <0.998537. The same method or a coarser bound certifies 1.82 H_2(0.02/1.82)<0.159. Consequently neither bank has exponent one. The polylog exceptional-root fraction is not claimed to follow the counting exponent.

## 5. Archive lenses and scope

[Snark generation via local irreducible gluing](https://github.com/eliottcassidy2000/math/commit/92e0a379c6ae00459c86bf1e4ab00f818f0d3e8b) suggests checking actual admissible pieces rather than a formal product; [three-gap Stern–Brocot kernel](https://github.com/eliottcassidy2000/math/commit/fec059f3ddb1a1bb0da150dbe996cb25400e91f5) highlights ordered gap recursion; [synchronized witness audit](https://github.com/eliottcassidy2000/math/commit/6cdfcfdcf243923208302be9dd8731ef76cd9ca1) keeps multiplicity absorption separate from a named count. The inverse mod-9 restriction is proved directly, and no broader arithmetic analogy is needed.
