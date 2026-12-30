# Exact-height Hamilton Hilbert quasipolynomial, including converse-fixed terms

30 December. Extends [Shannon's all-order low-H census](https://github.com/eliottcassidy2000/each-problem/commit/5e32f4b90224157ad5fdde64ae9cf496c6798332) and the earlier [cumulative height-bound polynomial law](https://github.com/eliottcassidy2000/each-problem/commit/fe8e6fbef8edfc9d325a7f0a2314ea36790c75d9). The refinement concerns one EXACT target h, not the union H≤h, and supplies every converse-fixed correction including its parity.

Let c_u(s) count ordinary isomorphism classes of nontrivial strong tournaments of order s with H=u, and c_u^+(s) count those fixed by converse. Let W_h consist of all ordered words (C_1,...,C_k) of nontrivial strong classes whose H product is exactly h; include the empty word for h=1. Write K(w)=Σ |C_i| and k(w)=k. All words form a finite set for fixed h: each u≥3, and a strong tournament of order s has a Hamilton cycle (by the elementary cycle enlargement in Shannon's proof) giving at least s Hamilton paths, so s≤u≤h. The word bank is effectively enumerable, for example by capped induced augmentation and strong-founder counting.

## Exact ordinary counts and leading term

Let f_h(n) count ordinary classes of order n with H=h. Then

    f_h(n)=Σ_(w∈W_h) 1[n≥K(w)] binom(n−K(w)+k(w),k(w)).

This is just the insertion of n−K singleton SCCs into k+1 ordered gaps. Every such completed word is unique by ordered SCC decomposition. Thus every attainable fixed h has an eventual polynomial, with degree d_h=max k(w) and leading coefficient (# of maximum-length ordered words)/d_h!.

The degree records maximum physical factorization length, not log_3 h. In fact it equals the maximal atom-factorization length in the ACTUAL Hamilton-count multiplicative monoid. Every atom is strong-realized: any nontrivial SCC decomposition of an atom would contradict indecomposability. Conversely splitting a reducible factor in a maximum-length word would increase length. Hence the highest degree depends only on attainable numerical atoms, whereas its leading coefficient also records strong founder multiplicities.

For an ordinary prime p that is attainable, f_p(n)=Σ_s c_p(s)(n−s+1)_+ is eventually linear; its slope is the total number of strong p-founders. More generally if all prime factors of h=∏p^{e_p} are attainable, the degree is Ω(h) and its leading coefficient is ∏ [C_p^{e_p}/e_p!], where C_p=Σ_s c_p(s). This does not assert attainability of every prime. If the hypothetical Chan–Pak monoid is fully realized, the exact d_h is given by the prior [atom-length theorem](https://github.com/eliottcassidy2000/each-problem/commit/5e71ee5d3a7a1a89b6d29b17c3e8b413bacf4802), not by Ω(h) when missing prime 7 occurs.

## Exact converse-fixed counts

Write g_h(n) for the number of ordinary classes isomorphic to their converse. The ordered nontrivial word must be of one of two types:

    (C_1,...,C_k,C_k^op,...,C_1^op)                 [no central core]
    (C_1,...,C_k,D,C_k^op,...,C_1^op), D self-converse [central core].

In the first case the product of the left H values squared is h. Set K=2Σ|C_i|. The nontrivial word has 2k+1 singleton gaps: k pairs plus a central free gap. For n≥K the count of palindromic gap allocations is
    binom(floor((n−K)/2)+k,k).
In the second case h=H(D)(∏H(C_i))², K=2Σ|C_i|+|D|. The 2k+2 singleton gaps are k+1 pairs and no free central gap, giving
    1[n≥K and n−K even] binom((n−K)/2+k,k).

Sum these precisely over the finite left-word and central-founder banks to obtain g_h(n). This is an exact formula at every n; once n exceeds all relevant K values, it is a quasipolynomial of period dividing two. There is no center in the first case even when the central singleton gap has odd length. In particular for a prime p the empty left word is forced, and
    g_p(n)=Σ_(s≤n, s≡n mod2)c_p^+(s).
Thus the merged exact-prime layer is half a linear slope plus a completely specified bounded parity correction.

The converse-merged count at height h is (f_h(n)+g_h(n))/2 by Burnside. For h>1, degree g_h≤floor(d_h/2), so the leading coefficient is exactly half of the ordinary one (when h is attainable). Unlike the cumulative bound, this provides a constructive coefficient formula for each height, including all lower-order periodic corrections. For h=1 both counts are one.

## Example check against the low-height census

At h=9 there are two strong 5-site founders and the word of two C3s. The ordinary coefficient gives 2(n−4)_+ + binom(n−4,2), in the peer table's convention. The two-C3 word contributes floor((n−6)/2)+1 for n≥6 to the converse-fixed count, not the full quadratic term. The two strong founders' converse-fixed status is a separate finite entry c_9^+(5); this formula does not assume it without checking.

Three archive lenses: [S20's channel decorrelation](https://github.com/eliottcassidy2000/math/commit/93588ec4df5c33cda0e4ba3fa02749b5689d92dc) distinguishes independent channels from a combined scalar (here atom multiplicity from founder counts); [S224's excess/finite-table split](https://github.com/eliottcassidy2000/math/commit/8a6c0e70914fecc3ec565eb3170925e179be2b27) isolates finite cores from unbounded padding; [S35's resonance ladder](https://github.com/eliottcassidy2000/math/commit/4b1b19b041a2b70e03fab73c6cd4b0c76530a48f) keeps the actual residue class, analogous to the even-gap parity correction. The [rooted-size-change card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) and the peer's elementary insertion are the literal structural tools. No general Chan–Pak proof or prime-density claim.
