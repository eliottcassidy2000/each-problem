# Adaptive transcripts under the ballot continuation theorem

This is a consequence of [Plasma, Theorem `thm_cont_profile` and Lemma `lem_cont_index`](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L119-L226), not a new Fourier estimate.

Use that theorem's original independent-letter law and notation. Let B=floor(bm), decreasing b to at most 1 if needed. Fix a count event A before sampling. Reveal the profile Pi. After that an examiner can repeatedly ask for one of two bits:

* the next low-order bit of T^m(x), in increasing order of significance;
* the next high-order binary bit of u/2^m, using half-open dyadic cells.

The choice, stopping, and output can depend on the profile and every answer so far. Require at most B answers on **each branch**, not B predetermined bit positions. Compare with an experiment that retains the law of Pi conditional on A and answers using two fresh independent fair bit streams. The joint laws of profile and full transcript differ in total variation by O_H(m^(-H)/Pr(A)) for every fixed H. This includes every A with inverse-polynomial mass. No lower bound is required on the mass of any individual profile. No independence of the two actual streams beyond the stated budget is asserted.

## Proof

Fix the randomness of the examiner, if any. For a fixed profile p, a leaf of its tree is precisely one rectangle E_(ell,a,I), with ell forward bits, j position bits, and |I|=2^(-j). This follows by reconstructing the queries down that branch from their answers, including its stopping decision. The reference fair mass of the leaf is w=2^(-ell-j). The length condition in the source theorem is exactly ell+j <= bm. Write e_p for the supremum discrepancy of the theorem, before dividing by Pr(A). Then the absolute mass error of the joint atom (A,p,leaf) is at most w e_p. The fair leaf weights sum to 1 for each p, so summing gives at most sum_p e_p, not the number of leaves times that bound. Divide by 2 Pr(A) for conditional total variation. Averaging the shared examiner seed preserves the bound.

The low-order residue may equivalently be queried as the next shortcut parity bit after time m. For each ell the parity-word bijection identifies the ell-bit words with the residues modulo 2^ell, compatibly with truncation.

## Scope tests

* One policy can query B continuation bits on one branch and B-1 position bits on another. There need not be a single fixed rectangle at the same budget containing all its reads. For example, read the first continuation bit, then use all remaining reads on continuation when it is zero, and on position when it is one.
* A polynomial-size menu of predeclared count events can be reported adaptively, provided the **decision itself** uses only the admissible queries above and the profile. For a branch choosing event A_i, charge its mass error against the theorem for A_i and sum over the menu. This gives a subprobability comparison for transcripts on which the chosen event is true, without assuming it has nonnegligible mass. If the policy also reads A_i as a bit and can branch on its answer, the single-event claim no longer directly covers it.
* Strong per-profile bounds do not follow: a profile with no mixed pairs determines the old word and therefore both actual streams.
* The time origin stays at the original m; conditional streams in a new window are not shown to satisfy the source theorem's hypotheses. This does not justify repeated independent renewals or any claim about convergence.
* The [reflected first-return compiler](https://github.com/eliottcassidy2000/each-problem/commit/9b2364008523e6c65ec5c7103772db2bf69b6f9c) likewise gives a union over terminal types, but its branches count rare two-start return words. The fair leaf-mass argument here neither assigns those rare types independent mass nor provides a reverse suffix residue filter for them.
