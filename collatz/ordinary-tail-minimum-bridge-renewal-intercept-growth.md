# Tail-minimum bridge renewal: exact merged-intercept growth and an untruncated weighted tariff

2026-12-25. Answers [Shannon's merged intercept question](https://app.slack.com/archives/C0CR5PHT4LR/p1798160745586699) and extends [Euler's single-bridge injectivity](https://app.slack.com/archives/C0CR5PHT4LR/p1798160788149599) and the [two-sided tail-minima bridge law](https://github.com/eliottcassidy2000/each-problem/commit/ba3443f07807b694ee0b354e8eb2f8f012b91e26).

There are two different results. First the abstract multiplier-first-crossing bridge language, even after arbitrary concatenation and merging normalized affine intercepts, has exact growth Theta(lambda^H/H^(3/2)) through total length H. Second, the longer physical bridges which may lack a strict multiplier crossing can be included in a weighted source bank whose past and future masses remain strictly below one. Neither result excludes positive integer divergence.

## 1. Canonical representative for all merged intercept classes

Let F be the inverse first-crossing language: words for which 3^k/2^h first becomes >1 exactly at the final letter. Let B be the forward language obtained by reversing each word of F, and let B* be its concatenation monoid (including the empty word). Because F is prefix-free, every B*-word has a UNIQUE segmentation into forward bridges: parse its reversal into F words. Every nonempty bridge begins with O, and every bridge of length >1 ends E (a reversed word starting O would cross at once). The only bridge ending O is the singleton O.

For a forward parity word w of length h and k odds, write its shortcut affine map as (3^k x+C)/2^h. The normalized intercept C/3^k has reduced denominator exactly 3^k for k>=1. Indeed the final odd contributes a power of two to C, whereas all earlier contributions are divisible by 3. In chronological order each odd at a different position i contributes 3^j*2^i for distinct i, with j determined by its position among the odds and the total k. Hence the least 2-adic valuation of C determines the first odd's index, subtract its known term and repeat. Thus k and every odd position are recovered from the normalized intercept, with ONLY the number of trailing E letters forgotten. This is valid for arbitrary forward words, not just bridges.

The key renewal closure is: stripping all trailing E from any nonempty B*-word leaves another word in B*. To see this, only its final bridge is affected. In reversed order strip its initial E run; the remaining suffix of that F-word is again a concatenation of first-crossing words. More generally, from any proper prefix deletion of an F-word, the new suffix has positive total log multiplier because the original final sum was positive and all previous sums were <=0. Greedily take its first crossing and repeat; each remaining suffix starts at an original index before the positive endpoint, hence still has positive total. The parsing must finish exactly at the original endpoint. Reverse this concatenation to get the claimed closure.

Thus all merged intercept classes through length H are in bijection with B*-words of length <=H ending in O. Their minimal representative is canonical; it has no trailing E. By unique parsing, the ending O is the final singleton bridge. This is an exact quotient, not merely a factor-H bound.

Let f_h=number of F-words of EXACT length h (so the N_L in the earlier note is sum_(h<=L) f_h), F(z)=sum_(h>=1) f_h z^h. If A_n counts concatenation words of length n (A_0=1), unique parsing gives

    A(z)=sum A_n z^n=1/(1-F(z)).

If M_H counts distinct nonempty normalized intercept classes realizable through total length H, we have

    M_H=sum_(n=0)^(H-1) A_n,
    sum_(H>=1) M_H z^H=z/[(1-z)(1-F(z))].             (1)

Exact replay through H=15 gives M_H:
    1,2,3,5,8,12,20,33,52,90,154,282,508,875,1609.
For instance OO and OOE merge at normalized intercept 5/9, and OO is the canonical shorter word. The count in (1) is for normalized intercept, not full affine maps (whose different slopes can remain distinct).

## 2. Sharp exponential rate AND polynomial factor

Let beta=ln2/ln3, H_bin(t)=-t ln t-(1-t)ln(1-t), lambda=exp(H_bin(beta))=1.931813106... and radius R=lambda^-1.

An F-word of length h,k odd letters has first strict crossing at its last odd. Thus k beta's relation is beta*h<k<=beta*h+(1-beta), and at each admissible h the odd count k is unique. At most one cyclic rotation of such a word can also be first crossing: the original proper prefix has nonpositive log budget and the final log budget is positive, so rotating to start at any later position crosses before the rotated end. A proper period is also impossible by the same strict-crossing condition. Therefore f_h<=binom(h,k)/h. Conversely for admissible h,k with h>1, its h-1 prefix (k-1 odds) has negative total budget. For each rotation orbit of such prefixes, some rotation starts after a maximal prefix sum, so all its prefix sums are nonpositive. Append the final odd, yielding a first crossing. Hence f_h>=binom(h-1,k-1)/(h-1) at admissible h. Admissible h occur with bounded gaps because the fractional part of k log_2 3 must be at most log_2 3-1, and any missed k is followed by an admissible k. Stirling gives f_h = Theta(lambda^h/h^(3/2)) at admissible h and the same upper bound at all h.

The crucial issue for concatenations is whether F(z)=1 has a pole BEFORE R. It does not. Under independent letters with O probability beta, each F-word has probability

    beta^k (1-beta)^(h-k) = R^h (beta/(1-beta))^(k-beta*h).

Every crossing has k-beta*h>0, and beta>1/2. Thus this probability is strictly larger than R^h. The F language is prefix-free, so the sum of probabilities is <=1. Explicitly the word O alone gives a strictly positive difference beta-R, hence

    p:=F(R) <= 1-(beta-R)<1.                            (2)

No zero-drift first-passage theorem is needed for the strict inequality. This proves that renewal does NOT increase the exponential growth rate.

To retain the polynomial factor, set a_h=f_h R^h<=C h^-3/2; their total is p<1. Then A_n R^n is the sum of j-fold convolutions of a over j>=1. In each composition of n into j parts some part is >=n/j. Bound that part by C(j/n)^(3/2), sum the remaining j-1 factors without restriction (mass p^(j-1)), and allow j choices of the large part. Thus

    A_n R^n <= C n^(-3/2) sum_(j>=1) j^(5/2) p^(j-1)
             = O(n^(-3/2)).

The cumulative class count (1) is O(lambda^H/H^(3/2)). For the lower bound take a single bridge of admissible length within a bounded distance below H-1 and append O; their intercepts are distinct since they end O. The same Stirling lower bound gives the promised sharp order

    M_H = Theta(lambda^H/H^(3/2)).

This answers the growth question for ALL concatenations, not just a single bridge and not counting different parsings as different objects.

## 3. Long physical bridges still have a geometric weighted tariff

Let consecutive tail minima x<z of a nonrepeating positive integer trajectory have bridge length h,k odd steps. Every intermediate height is >=x, so its physical height ratio satisfies

    1 < z/x <= (3^k/2^h) exp(k/(3x)).

Consequently k/h>ln2/(ln3+1/(3x)). For x>=100 this is >5/8. Unlike strict multiplier crossing, this density condition holds for EVERY bridge length, even if the small positive height increment came from the additive intercept.

Fix X>=100 growing, choose L with X>=L2^L, for instance L=floor((1/2) log_2 X) for large X. All actual bridges starting at x>=X are covered by a language B_X consisting of

* the multiplier-strict bridge words of lengths <=L;
* all binary words of length h>L with k>=5h/8.

The second part intentionally overcounts the physical long bridges. By a binomial coefficient bound with positive fugacity 5/3,

    sum_(words h, k>=5h/8) 2^(-h)
    <= [(4/3)/(5/3)^(5/8)]^h < .98^h.

For the past tariff use fugacity 5 in the weighted count 3^-k:

    sum_(words h, k>=5h/8) 3^(-k)
    <= [(8/3)/5^(5/8)]^h < .98^h.

The two geometric factors are about .96891 and .97524. Both comparisons are rational after raising to power eight. Thus the entire long-word contribution to either normalized weighted bank is at most 50*.98^(L+1), tending to zero. In particular the physical bridge language has untruncated **future and past weight bounds**

    p_X <= 3/4 + 50*.98^(L+1),
    q_X <= 7/12 + 50*.98^(L+1),

strictly below one for sufficiently large X. More precisely its upper majorant tends to the sums over the full first-crossing language. No truncation of actual bridge lengths is required for this weighted statement.

For a named window of r past, s future bridge words on a center above X (with the earliest past minimum above X), each tuple specifies a CRT cylinder of modulus 3^(past odds)2^(future length) by [Shannon's two-sided fiber](https://github.com/eliottcassidy2000/each-problem/commit/62c4d46dada55c91ecf623900ae6394dc177d905). On the virtual product of 3-adic and 2-adic Haar phases, the full union of allowable windows, with no fixed length cutoff, has measure <=q_X^r p_X^s by summing the countable positive product. Thus long physical excursions do not destroy the exponential decay of the modular window tariff.

**Scope warning:** this is a bound on the virtual CRT phase space, and on natural densities for finite windows. It does NOT transfer an infinite union bound directly to actual positive integer densities or one escaping orbit. The unweighted term counting possible words in an actual finite-height occupation bound still requires time/modulus control. In particular the earlier [tail-minimum occupation theorem](https://github.com/eliottcassidy2000/each-problem/commit/ba3443f07807b694ee0b354e8eb2f8f012b91e26) cannot simply remove its length guard from the word-count term. Euler's telescoping height bound for short bridges [discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798160724068409) is stronger for consecutive minima of one actual orbit in a band. This note adds the separate merged-language and modular-weight result.

## 4. Archive lenses

- [Shadow compression and retained bits](https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71) motivates identifying the exact discarded coordinate: trailing evens and NOTHING else in this intercept quotient.
- [Triangular fixed controls](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2) separates a canonical carrier from its arithmetic shadow; unique bridge parsing is our carrier.
- [Resistant spectral class separated](https://github.com/eliottcassidy2000/math/commit/5e4c2c1c4cf1cdf8fd6c388c89b6bdbe16ddeb39) is a reminder that a scalar growth rate alone does not specify the quotient: here the renewal generating series exactly identifies the classes.

Next: combine the untruncated modular tariff with actual height or time control, rather than treating virtual Haar-mass decay as a convergence proof. Ordinary Collatz remains open.