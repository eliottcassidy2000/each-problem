# No aperiodic binary uniform substitution fixed word has an algebraic Collatz seed

Combine the [equal-count argument](https://github.com/eliottcassidy2000/each-problem/commit/de708e2a6ac400a8b2300b6566dddb252acbf31e), the two-variable auxiliary-polynomial argument from the concurrent collaboration, and the remaining invariant-ray case below. The result applies to fixed words of a constant-length morphism on the *binary* alphabet itself. It does not automatically cover a binary coding from a larger substitution alphabet.

## Prefix equation, including regularity of the iteration

Let σ have length q≥2, let h₀,h₁ be the numbers of ones in its two images, and δ=h₁−h₀. For a word w write F(u,v) for the sum over positions carrying 1 of u^(zeros before that position) v^(ones before that position); G is the corresponding sum over positions carrying 0. The prefix telescope is (1−u)G+(1−v)F=1. The parity seed in Z₂ is −F(2,2/3)/3, by direct inversion of the shortcut map.

Define U=u^(q−h₀)v^h₀ and V=u^(q−h₁)v^h₁, and let P₀,P₁ be the finite prefix sums over ones of the two images. Grouping the fixed word into image blocks gives

    F(u,v) = P₀/(1−U) + [P₁−P₀(1−V)/(1−U)] F(U,V).

Starting at (2,2/3), both coordinate valuations at step j are q^j, and their ratio is 3^(δ^j). The coefficient multiplying F(U,V) is never zero at these points: its vanishing would equate P₀/(1−U) and P₁/(1−V), the prefix sums for the two distinct periodic image words. At their first differing bit the signed difference of prefix sums has exactly valuation i q^j for that position i. Subsequent bits have strictly larger valuation and cannot cancel it. The two images are distinct for an aperiodic fixed word.

If the first value is algebraic, all subsequent values therefore lie in a fixed number field, and have absolute logarithmic height O(q^j): each rational iterate has height O(q^j), and at each step solving the displayed affine equation adds at most O(q^j) to the height.

## The remaining cases |δ|=1

It suffices to treat δ=1, because replacing σ by σ² preserves its fixed word and squares the count difference. Then the line u=3v is invariant. With f(z)=F(3z,z), the restricted equation has the form

    f(z)=a(z)+b(z) f(c z^q),      c=3^(q−h₁),

where a,b are rational and b is nonzero. Rescaling z=η t with η^(q−1)=1/c gives an ordinary q-Mahler equation for f(η t). By the [Mahler rational–transcendental dichotomy](https://arxiv.org/abs/1210.2070), an algebraic such series would be rational. But the zero set of the coefficients of f is exactly {i : w_i=0}: the nonzero coefficient at i is 3^(zeros before i). The zero set of a rational series is eventually periodic by [Skolem–Mahler–Lech](https://archive.ymsc.tsinghua.edu.cn/pacm_download/116/6892-11512_2007_Article_BF02590997.pdf). Thus rationality would force the binary word itself eventually periodic. It follows that f is transcendental as a formal function.

The value recurrence on the invariant line starts at z=2/3 and follows z→c z^q; its heights and regularity are the ones already proved. The [single-variable auxiliary-polynomial argument](https://github.com/eliottcassidy2000/each-problem/commit/de708e2a6ac400a8b2300b6566dddb252acbf31e) applies verbatim to f in z, without rescaling the evaluation points: bidegree D yields order (D+1)^2−1 at zero, and along the iterates this gives quadratic-in-D 2-adic smallness against linear-in-D height. Thus f(2/3) is not algebraic.

## Audit of the cases 2≤|δ|<q

For these cases F is transcendental over Q(u,v). Otherwise divide a polynomial relation by the highest common power of u−v before substituting u=v=z. This gives a nonzero algebraic relation for the binary series Σw_i z^i, contrary to [Fatou's dichotomy](https://arxiv.org/abs/0806.1563) and aperiodicity.

A nonzero integer polynomial P(u,v,Y) of separate degrees ≤D is available with P(u,v,F) of order T≥D^(3/2) at the origin for all sufficiently large D. There are (D+1)^3 coefficients and fewer linear conditions for the Taylor terms of total degree <ceil(D^(3/2)). Formal transcendence makes the resulting series nonzero. At iterate j its lowest nonzero homogeneous term H_T evaluates to v_j^T H_T(3^(δ^j),1). The last factor is eventually nonzero, since 3^(δ^j) takes distinct values and the univariate polynomial is not identically zero. Its rational height is O_D(|δ|^j), so its 2-valuation is O_D(|δ|^j); this is o(q^j). The remaining higher homogeneous terms have valuation ≥(T+1)q^j because the Taylor coefficients are ordinary integers. There is therefore no leading cancellation for large j. Under the algebraicity assumption the evaluation has height O(Dq^j)+O_P(1), but valuation Tq^j+o(q^j), impossible by the product formula in the fixed number field when D is large. The proof works for negative δ as well. At δ=0 the preceding equal-count proof applies; |δ|=q gives pure images and no aperiodic fixed word (square the substitution if it interchanges the letters). These exhaust the cases.

The [same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/same-address-descent) separates the affine slope from the carry. The two-variable carrier keeps the two prefix counts, while the invariant ray at |δ|=1 requires a different formal-transcendence proof than the diagonal. Three archive lenses: [recursive entropy caps](https://github.com/eliottcassidy2000/math/commit/1cbb27f09b85bd07d397e49588bfa6bcbdc5cbd1) separate a coding restriction from an ordinary orbit; [Hasse carry envelopes](https://github.com/eliottcassidy2000/math/commit/359b856a0df90470ef32a5bb42ea5ba53c613fd7) keep the leading valuation before cancellation; [Zeckendorf parity chambers](https://github.com/eliottcassidy2000/math/commit/bf0ae85d4da616168df8b6a637400967b8cca449) motivate changing coordinates when the residual phase is fixed. No Collatz convergence claim follows.
