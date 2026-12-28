# Two-ended ballot factor improves the full ascent-bank clock endpoint to a 3/2 log-log allowance
2026-12-28 · refinement of [the negative-shadow counting theorem](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b), [growing-lag natural-density equivalence](https://github.com/eliottcassidy2000/each-problem/commit/40a06705f2883a6daedf94c87a9e7a608a51ac1f), and [Euler's entropy endpoint](https://app.slack.com/archives/C0CR5PHT4LR/p1798483853301319).

Let α=log_2 3, β=α−1, z=β/α<1/2,
C=α^α/β^β=2.83951373....
The number of first-passage certificates in the complete fixed-word initial-ascent bank at relative depth h is
O(C^h/h^(3/2)),
not just O(C^h/h^(1/2)). The proof retains the initial negative-shadow credit instead of bounding unrestricted compositions.

Consequently the natural-density limit at the cooled odd-Mersenne endpoint (relative to odd e) remains exactly the ascent-bank Haar measure μ<0.47652 for every integer H(e)→∞ satisfying
H(e) ≤ [ln e+(3/2−ε) ln ln e]/ln C + O(1)
for any ε>0. This improves the previous 1/2 log-log allowance by one full logarithmic unit. It does not cover arbitrary unbounded lag or other meeting sites.

## Proof of the extra polynomial factor

Use the exact negative-shadow injection: a checkpoint prefix of excess a has at most K_a≤2^a possible fresh negative histories (including the empty prefix at a=0). Put A=floor(βh), δ=βh−A∈(0,1). A first-passage suffix of h inverse counts has d_i=a_i−1≥0, with
Σ_{i=1}^h d_i=A−a, and a+Σ_{l=1}^i d_l≥β i for 1≤i<h.
Let N_(h,a) count all such suffix sequences, ignoring any further divisibility or exact prefix constraints (an upper bound). Tilt by independent geometric variables d_i with P(d_i=m)=(1−z)z^m, m≥0. They have mean β and positive finite variance. Put X_i=d_i−β, S_i=ΣX_l. Every allowed suffix has the identical probability (1−z)^h z^(A−a), and its defining event is
S_h=−a−δ and min_{i<h} S_i≥−a.

Split h into three disjoint consecutive blocks of sizes comparable to h/3. In the first block the condition forces S_i≥−a; in the last block, read backward, for every prefix of length j≤floor(h/3) its sum is S_h−S_(h−j)≤−δ<0. Hence the first block must survive above −a, and the reversed last block below zero. By the standard centered random-walk survival upper bound of [Addario-Berry and Reed, Lemma 3(iii)](https://problab.ca/louigi/papers/ballot.pdf), these events have probabilities O((a+1)/sqrt(h)) and O(1/sqrt(h)) respectively (apply the lemma to X and −X). They depend on disjoint increments, so multiply. Conditional on both endpoint blocks, the middle block sum must be exactly one specified value. The concentration estimate in the same paper (Theorem 2), or the elementary negative-binomial maximum bound, gives O(1/sqrt(h)), uniformly in that value. Thus the event has probability O((a+1)/h^(3/2)), uniformly over a≥0. All random variables are merely a counting tilt on finite words, not a stochastic model of actual Collatz iterates.

Dividing by the common sequence probability,
N_(h,a) ≤ K·(a+1)h^(−3/2)(1−z)^(−h)z^(−A+a)
        ≤ K·(a+1) z^a C^h h^(−3/2),
because A≤βh and (1−z)^(-1)z^(−β)=C. For each actual prefix the admissible suffixes are a subset of those counted. Summing over a with K_a≤2^a yields
number of first-passage certificates ≤ K C^h h^(−3/2) Σ_{a≥0}(a+1)(2z)^a = O(C^h/h^(3/2)).
The series converges since 2z<1. This proves an additional factor 1/h even allowing the physical negative-prefix credit, where the naive cyclic-rotation lemma alone was not sufficient.

## Density consequence
Each certificate is a single residue cylinder; after removing nested redundancies at depth H there are O(C^H/H^(3/2)) disjoint cylinders (summing the geometric sequence with slowly varying polynomial denominator). Hence the rounding error for counts among exponents up to X is bounded by that expression. Under the displayed lag envelope this is O(X/(ln X)^ε)=o(X), even at the exact entropy exponential endpoint and with the extra logarithmic allowance. Physical validity is uniform as before since H=O(log e). The lower bound follows from every fixed finite bank eventually fitting into the growing time allowance. Thus natural density equals μ. Monotonicity of H is not required; use the deterministic upper envelope for all e≤X and the eventual inclusion of any fixed lower bank.

The result is an upper-bound counting theorem, using the cited finite-variance survival and concentration estimates. It is not a matching lower asymptotic for compatible 3-adic carry words, so faster lag remains open. The new separation is the first endpoint survival cost, the reversed endpoint survival cost, and the middle precise total; negative-shadow credit is then summable, not a new exponential loss.
