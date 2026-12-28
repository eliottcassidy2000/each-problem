# Conversation chunk 66 — A three-state Collatz observer has an exact precision budget

Source: user-shared convo.md, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, lines 32501–33000, [seminar thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). This section connects a Fano/divisor fiber, the signed eighth wedge, and the four-to-three valuation folding. The signed rail fixed-point residues are numerical parallels to Chan–Pak holes, not a Hamilton infeasibility proof.

For the accelerated odd Collatz map U(u)=(3u+1)/2^k, k=v₂(3u+1), write c=min(k,3). The source's three-state law under Haar odd inputs is (1/2,1/4,1/4). Here is the missing bit budget when transferring that coarse observer to actual integer intervals.

Encode odd u as 2z+1, with z Haar in Z₂. An exact k fixes a single residue cylinder of z modulo 2^k; within that cylinder write u=a+2^(k+1)t, and the next odd address is (U(u)−1)/2=b+3t. Since 3 is a unit, fresh t remains Haar, proving the valuations k_i are independent geometric variables P(k_i=j)=2^(-j), j≥1. In particular, conditional on c_i=3, k_i=3+G_i with P(G_i=j)=2^(-j−1), j≥0. All other k_i are specified by c_i.

**Theorem (shortest physical prefix).** For a fixed capped word c_1,...,c_m, the shortest dyadic address that certifies the entire word has length
`R_min = Σ_(i<m) k_i + min(c_m,2)`.
For every nonterminal high state the actual k must be exhausted: until it is, longer completions can have arbitrary next valuation states because the next address is an affine Haar bijection. For the final state, two bits distinguish k=2 from k≥3; one bit suffices for k=1. Thus the last high state does not need its full valuation. At any earlier incomplete exact valuation there are compatible completions that change the later capped tape, so no shorter prefix can certify it.

Put h=# of c_i=3 among i<m, and B=Σ_(i<m)c_i+min(c_m,2). Conditional on the capped word,
`R_min = B+NB(h,1/2)`,
where NB is the sum of h independent G_i (zero if h=0). Thus probability of certifying the word at precision R is
`P(c) Σ_(j=0)^(R−B) binom(j+h−1,h−1) 2^(-j−h)`
for h>0, and P(c)·1[R≥B] for h=0; P(c)=∏_i(1/2 if c_i=1 else 1/4). This is a precise version of the difference between the Fano address and its hidden multiplicity: the coarse 2+1+1 quotient has a variable hidden precision cost.

All certified words at depth R are disjoint residue cylinders modulo 2^R in z. Consequently in any consecutive interval of exactly 2^R z-addresses (i.e. 2^R consecutive odd positive starts) the number certified to have a specified word equals 2^R times the displayed probability, exactly and without an independent phase assumption. The remaining incomplete addresses give an explicit upper bound for its actual count. Sum the displayed probabilities over any selected bank of capped words for a simultaneous certificate. The unconditional nonterminal bit cost is the sum of m−1 geometric lengths plus an independent last cost 1 or 2 with equal probabilities.

Finite direct replay enumerated every residue at R=2,...,9 for three capped states and agreed for all 27 words (216 word/depth checks). Counts of certified addresses across all words at R=2,...,9 are 0,1,6,19,48,109,234,487 respectively, out of 4,8,16,32,64,128,256,512. It is not correct to charge just the sum of capped values for the whole word; the variable-length high branch carries extra information.

The source's sufficient mean threshold can be stated using the 7/4 debt: if limsup (7m−4Σ c_i)/m≤0 then the upper multiplicative bound (10/3)^m/2^(Σc_i) forces descent on a trajectory staying at odd sources ≥3. Yet a Haar mean and even an exact certified finite-window count do not imply this inequality along each ordinary positive orbit. Arbitrarily long k=1 runs occur at starts congruent to −1 mod 2^(m+1). Target: test an actual height-selected survivor bank for the debt without losing the negative-binomial hidden read or spending fresh bits beyond the physical address.

Archive lenses: [wedge jet](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1), [physical valuation automaton](https://github.com/eliottcassidy2000/math/commit/185e2e4670875037ae6c7706fa76b572df90dd25), and [exact dyadic entrance bracket](https://github.com/eliottcassidy2000/each-problem/commit/b6ed5209578916b7c71983c55c514755766d3396). The capped observer is a mathematical result about finite prefixes, not a proof of Collatz.
