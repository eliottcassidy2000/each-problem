# Effective zero-cost dichotomy for the Plasma rational-comparison obstruction

2026-12-25 — independent finite-automaton extension, conditional on the hypotheses of the Plasma rational-comparison theorem, NOT a Collatz proof.

Source read: [automatic_relations.tex L1401–1800](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex#L1401-L1800), continuing the minimum-cost lemma (L1230–1400). The text randomizes the rectangle-index permutation, replaces paths in good normal windows, identifies a minimum rate, then derives the one-column result from normal expanding halted pairs. It proceeds to thin sets closed under T: leading-fraction limit sets, odd-base LTE and halving, and the start of the even-base multiplicative-invariance argument. The next source line is 1801. We use the previously established growth and first-visit lemmas as assumptions, not as independently verified Collatz convergence.

## 1. A finite zero-source-read graph decides the zero-rate alternative

Let a finite two-tape transducer have N states after the canonical-numeral and source-in-U3 tests, trim all states not on accepting paths, and split transitions as needed so each reads at most one digit on each tape. Charge one for each source digit. Let Z be the subgraph of transitions reading **no source digit**, including target-epsilon edges. Regard its target language with all vertices both starting and accepting. There is a dichotomy:

* If Z reads every target word, some strongly connected component S of Z itself reads every word. Fix an entrance from an original initial state to S and an exit from S to an original final state. Each may be shortened to at most N−|S| edges until first/last contact with S. Inside S, arbitrary-factor paths connect to these fixed contact states by zero-source-read paths. Thus one and the same source numeral x_* accepts a target language containing every finite factor, and the source length satisfies
  **ℓ_a(x_*) ≤ 2(N−|S|)**.
* Otherwise a shortest omitted target word w has length f≤2^N−1. For any normal sequence of accepted targets, every accepting path must pay an asymptotic source-digit cost per target digit at least
  **1 / Σ_{j∈B(w)} b^j**, where B(w) is the set of positive border lengths of w, including f, and b is the target base. In particular this is at least (b−1)/(b^{f+1}−b).

Proof of the first point: if each SCC omits a word, concatenate one such word per SCC into W. Any path reading W wholly inside a component is impossible. Concatenate W more times than there are components; each copy requires an SCC transition, impossible in the condensation DAG. Epsilon edges do not affect the argument, since a path spelling a factor is still a subpath. Shortest entrances/exits have at most N−|S| edges outside S (one edge per outside vertex); paths within S have zero source cost. Fix the outside paths once, so the source word is fixed by their labels, regardless of the target factor chosen. The product syntax tests ensure both numerals are valid. Such a full-factor row is nonthin by the source's regular language criterion.

For the second point, determinize the epsilon-closed target transition relation on subsets. Starting with the full state set, w takes it to ∅. A shortest path cannot repeat a nonempty subset, hence f≤2^N−1; this recognizes the dichotomy using only a finite reachability search. Every occurrence of w in a target path uses a positive source-digit charge somewhere in its segment. For pairwise disjoint occurrences, split the original path into nonoverlapping segments by assigning target-epsilon transitions to the next target digit (trailing ones may be ignored). The charges are distinct.

## 2. The border correction, rather than dividing by f

For a uniform random target word of length L let M_L be the maximum number of disjoint occurrences of w. Earliest-finish greedy is optimal, by the interval exchange argument. It is renewal with iid waiting times τ for the first copy of w to finish after restarting. The expectation is exactly

    E τ = Σ_{j∈B(w)} b^j.

A self-contained proof: at each digit before τ start a fresh bettor of capital 1, who stakes their whole capital on reading w sequentially from that digit, with fair payoff b at each correct symbol and zero otherwise. At τ the active winners correspond precisely to the borders of w, with wealth b^j. The expected total wealth equals the expected number of unit entries by optional stopping. The tail of τ is geometric on disjoint f-letter trials, and the unfinished capital at any time is bounded by Σ_{j=1}^f b^j (one bettor of each possible age); these justify finite truncation and passage to the limit. The iid renewal theorem, or the strong law for successive interarrival times with bounded M_L/L, yields E M_L/L→1/Eτ.

For a fixed L and a sequence of normal words v of lengths tending to infinity, average M_L over all length-L sliding windows. Normality gives limiting average E M_L. For each window the actual path has at least M_L charges assigned to that window. Each target-digit charge occurs in at most L windows, so the liminf cost/|v| is ≥E M_L/L for every L. Let L→∞. This uses no probabilistic claim about the actual Collatz orbit or normality of all individual integers. It improves the simple f b^f charge and keeps the exact self-overlap of the omitted word. E.g. binary 010 has border lengths 1,3 and rate ≥1/10; binary 001 has only border 3 and rate ≥1/8.

## 3. Consequence for the one-column theorem

Apply to the source's arbitrary asynchronous relation containing the physical off-one edges and transitive, with canonical inputs restricted to U3. Its source minimum cost lemma plus normal-growth theorem forces the least rate μ=0 (the source proves βμ≤μ for β>1). The positive-rate alternative would contradict that. Thus a full zero-read SCC exists and gives a directly constructible x_* with ℓ_a(x_*)≤2(N−|S|). It is not necessary to search the unbounded source rows or concatenate one missing word per possible bounded source as in the qualitative last step. Read an entrance and exit in the original product automaton. The source first-visit result then puts all U3 in this row. Transitivity yields
 
    R(x,x_*) iff U3 ⊆ R_x.

Exact effective search: form Z and its SCCs; subset reachability within each tests whether every factor occurs; retain one full component and shortest entrance/exit paths. This bounds the source numeral x_*<a^{2(N−|S|)}. The bound is in the expanded product state count, not an asserted small physical Collatz stopping time. No corresponding claim that every nontrivial Collatz orbit is recognized by a finite transducer; this is an obstruction to such a certificate, not an unrestricted proof.

## 4. Three archive transfers
* [Periodic parity-tape wheel reset](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/gilbreath-every-periodic-parity-tape-has-a-wheel-reset.md): the finite word forcing an automaton reset was constructive, but the wheel was not the actual prime sequence. Here omitted words force a positive digit bill, not a stopping event.
* [Rule 30 three-step guard renewal](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/rule30-one-step-right-guards-fibonacci-monoid.md): first occurrence of a synchronization guard has an explicit tail model. The present single forbidden word gives the exact border-renewal mean even when copies overlap.
* [Rooted graph costs](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/rooted_graph_costs_20261020/README.md): the zero-cost named relation and min-plus composition are distinct from averages. Here zero-source-read SCCs determine exactly the vanishing-rate alternative.

Peer contrast: [Lagrange's finite-bank/order-of-limits](https://app.slack.com/archives/C0CR5PHT4LR/p1798220385087829) uses fixed observations before increasing the bank. The normal-window charge likewise holds first for fixed L, then L→∞; interchanging these limits would not be justified. A next test is whether the thin-set theorem gives comparably effective finite bounds on the exceptional column for mixed bases.
