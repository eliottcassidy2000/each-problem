# Unconditional two-sided Collatz tunnels on a polynomial prime shell

The upper-bound sieve is only needed for the **discarded** dyadic classes. It need not give a prime number theorem at the mixed modulus. This combines the [prime-power first-crossing asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798607759979129) with the [conditional two-sided construction](https://github.com/eliottcassidy2000/each-problem/commit/89d2a08150f876a6cf0012728fdeb0eead419db3).

Write γ=1−4log(2)/(3log(3)) and κ=1−log(3)/(2log(2)), so 0<γ<κ. Let t→∞ and t≤X^θ with fixed θ<(5/12)γ≈0.06615014. Then the finite bank of primes y in [X,2X] with the named inverse gain-t first crossing and subsequent named cooling has cardinality

    ((3/2)C_G+o(1)) X/(t² log X).

Here C_G is the Haar inverse-tail constant. In the same formulation under Dirichlet GRH the range instead reaches θ<γ/2≈0.07938016; mixed-modulus GRH estimates are not used. This is a theorem about a named finite population, not a description of all prime orbits.

**Proof.** The first-crossing bank B is a set of unit residues mod q₃=3^K with Haar mass (C_G+o(1))/t². For small fixed cutoff slack, q₃≤t^(1/γ+O(ε)); the cutoff can be chosen to make q₃≤X^(5/12−η). In these residues the marked ancestor x satisfies y/(2t)<x<y/t for large X, by the first-crossing overshoot and the physical additive bound. Huxley’s fixed-prime-power PNT, stated in [Baier–Pujahari, (1.4) and discussion](https://arxiv.org/pdf/2107.04348#page=3), evaluates the full bank uniformly at the claimed main term: |B|/φ(q₃)=(3/2)(C_G+o(1))/t². On GRH only the ordinary individual-class PNT for q₃ is needed, with q₃≤X^(1/2−η).

Set h=ceil((1+ε)log₂(t)/κ) as in the conditional construction. Among the odd binary residues mod Q=2^h, let D be the bad bank whose shortcut word has more than h(1/2+δ) odd steps, with δ>0 sufficiently small relative to ε. By the parity-word bijection and a binomial tail, η_D=|D|/φ(Q)=o(1) (in fact ≤t^(-c_ε) for large t). All remaining words have multiplier O(t^(-1−cε)) and offset O((3/2)^h)=o(X/t). The last estimate follows from θ<κ and log₂(3/2)=1−2κ. Therefore T^h(y)<y/(2t)<x on the good bank.

The mixed modulus q=q₃ Q is at most t^(1/γ+1/κ+O(ε)). Even at the larger formal endpoint θ=γ/2, its exponent in X is (1+γ/κ)/2<1, with slack. CRT gives |B||D| unit residues for the bad primes. The [Montgomery–Vaughan Brun–Titchmarsh bound](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=12) gives O(X/(φ(q)log X)) primes in each of them, uniformly because q≤X^(1−η′). Since φ(q)=φ(q₃)φ(Q), the total discarded prime mass is at most

    O(η_D · (|B|/φ(q₃)) · X/log X) = o(X/(t² log X)).

Subtract from the full bank. Endpoints of [X,2X] make no difference. This argument also works for the finite marked inverse bank carrying the [critical-depth distribution](https://app.slack.com/archives/C0CR5PHT4LR/p1798607896958839): deleting an o(1) fraction of successfully marked primes alters its conditional law by o(1) in total variation. There is no need for independence of prime occurrence and the dyadic parity bits at the level of individual mixed classes; only a one-sided bound for the discarded mass is used.
