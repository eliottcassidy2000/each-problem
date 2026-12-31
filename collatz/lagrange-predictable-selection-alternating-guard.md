# Local predictions on the physical alternating Grundy fiber

**Result.** At fixed root 4, read n two-step blocks D=EE or R=OE in the ordinary inverse first-visit tree. Retain just the histories with alternating zero marks (equivalently, legal D/R strings). In any deterministic fixed-width one-pass prediction system, if the next letter is sampled on a linear number of occasions chosen before seeing it, its empirical R frequency is 1/4 up to exponentially rare exceptions on the natural growth scale. The transition and selection rules need not be stationary. This **does not** posit independent letters for physical paths.

Inputs: the [Grundy coding](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) and [Plasma weighted inverse blocks](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L449-L468). The upper bounds below use those statements alone. For relative probabilities in a uniform sample we explicitly use the [renewal-token lower exponent, research proof for review](https://github.com/eliottcassidy2000/each-problem/commit/1fbdea71a8041501c2ffb88c1e788f2138087158) as a separate input. An elementary alternative for sufficiently large deviations is given below.

## Capped bets

Just before letter i a reader with S states assigns nonnegative factors b_i(D), b_i(R) depending on time, length and current state. It may update the state deterministically based on the letter. Assume at every state

    3 b_i(D) + b_i(R) ≤ 4,       max b_i ≤ 4/3.

Then uniformly over these readers at fixed S the sum of the products of the bets over the physical histories satisfies

    Σ_word Π_i b_i(word_i) ≤ (4/3)^n exp(o(n)).

Proof: split into chunks of L pairs and a remainder. Mark the states at the cuts and each chunk's R count j. Within a chunk with its entry and exit fixed, every permitted word has the same ordinary letter counts j and 2L−j; all concatenations have no OO. We may forget physical validity inside the chunk, testing just the prescribed reader states. Use the product of the bets as the individual word weight w. Its maximum is ≤(4/3)^L, and

    3^(−j) Σ w ≤ (4/3)^L

by enlarging to all words, pricing R by 1/3 and D by 1, then applying the first inequality successively from the last decision backwards. The corresponding bounds apply at the shorter remainder length. Plasma's infinity-norm estimate applies to the concatenation for fixed L. All real histories have the necessary numerator residue at target 4; ignoring the first-visit restriction only enlarges the sum. The number of cut records is ≤[S(L+1)]^(n/L+2). Take n→∞ first, then L→∞. No arbitrary block length is passed to the weighted theorem. One may take the maximum wealth over exp(o(n)) prescribed readers by summing their bounds.

## Predictable selection and a physical guard

On selected letters bet b(D)=4(1−q)/3, b(R)=4q with 0≤q≤1/3; otherwise use 1. For a selected count k≥δn and R-frequency x, the optimized log return per selection is

    I(x)= x log(4q) + (1−x) log(4(1−q)/3),   q=min(x,1/3).

It is binary relative entropy against 1/4 up through 1/3, followed by its tangent line there; it vanishes only at 1/4. Use the continuous convention at x=0. There are only O(n²) possible empirical count pairs, so the number at |x−1/4|≥ε is at most

    (4/3)^n exp(−δ n inf_{|x−1/4|≥ε} I(x) + o(n)).

If the physical growth rate is 4/3 per pair this gives exponential concentration in relative probability. In particular by applying the result recursively to the positions after each fixed suffix, every fixed block has the limiting Bernoulli(1/4) frequency with exponential deviations. This describes empirical windows, not the law at a prescribed early location.

For the active language y≡1 mod 3 throughout, the true R permission is y≡7 mod 9. Among D steps, at most one out of every three plus a boundary allowance starts at 7: such a D gives phase 1, then two D's are forced before phase 7 recurs. In fact each such D charges its next two D steps except at the end. Thus at least (2/3)#D−2 positions forbid R. On typical active words this is ≥(1/2−o(1))n in the sense of every fixed slack.

Yet a fixed-width reader marking only forbidden positions on valid active paths can mark ≥δn on at most

    (4/3)^((1−δ)n) exp(o(n))

words: use q=0. This last absolute count requires **no** lower exponent. Already with the [finite 1.332790174 certificate](https://github.com/eliottcassidy2000/each-problem/commit/c9a13a14a2ed92cf722c1169c610fd2b28acc47d) it is an exponentially small fraction of active paths for δ=1/500, since (4/3)^499 < 1.332790174^500. With the renewal-token lower exponent for active paths the same holds for every fixed δ>0. This complements [worst-case state complexity](https://github.com/eliottcassidy2000/each-problem/commit/6c18f859be7597250b2352246b5571810f6f4814) by pricing even sparse, one-sided certificates. Tracking y mod 9 is not an update rule on those nine states: division by three needs a further trit. There is no conclusion about forward convergence.
