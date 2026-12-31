# Transfer 1417 — the squared-logarithmic certificate barrier is sharp

[Actual S235c patch](https://github.com/eliottcassidy2000/math/commit/7c0f70c854fee4974b0d9de19702583bcb21c1fa) asserts that the sparse merged flip graph approaches an expander. [Transfer 1416](https://github.com/eliottcassidy2000/each-problem/commit/c5b3a5c99366364da35262d10d7b85b06659b6c0) proves balanced edge cuts between V log n and V log² n. It also constructs an invariant Boolean property with a short induced-tournament certificate for every positive input. We now show that no balanced invariant property can use substantially smaller certificates, even if the certificate exposes an arbitrary sparse partial orientation instead of an induced tournament.

## Uniform containment lemma

Fix a partially oriented simple graph P with s prescribed directed edges and no isolated vertices, v<=2s. A random labelled tournament T contains P if some injection of its v vertices realizes all prescribed directions (the unspecified edges are free). Put L=log_2 n.

**Lemma.** Uniformly for all such P with 0<s<=2(L−5log_2 L)^2, for sufficiently large n the probability T does not contain P is O(L^-2). In particular for any fixed epsilon>0 membership tends to one uniformly for s<=(2−epsilon)L².

Proof: Let Z count injective copies (not necessarily induced). E Z=(n)_v 2^-s. For two uniformly selected injections, let J be the number of common physical vertices. If the specified edge signs conflict, joint probability is zero. Otherwise joint probability divided by 2^-2s is 2^b where b is the number of common physical prescribed edges. Necessarily b<=min(s,binom(J,2)). Conditional on J=0 or 1, the requirements are independent. For j>=2,

P(J=j) <= P(J>=j) <= binom(v,j)(v)_j/(n)_j <= (v²/(n-v))^j.

The middle union bound simply chooses j sites from the second injection and asks them all to fall in the first injection's image. For every j, min(s,binom(j,2)) <= min(s,j²/2) <= j sqrt(s/2). Consequently

E Z²/(E Z)² <= 1 + sum_{j=2}^v [v² 2^sqrt(s/2)/(n-v)]^j.

In the specified range v=O(L²), so the bracket is O(L^4 / L^5)=O(1/L), uniformly in P. The sum is O(L^-2); Chebyshev on Z gives the asserted failure bound. For s<=(2−epsilon)L² the bracket instead decays as n^(-[1−sqrt(1−epsilon/2)]+o(1)). This is a uniform probability estimate for each fixed pattern, not a simultaneous universality assertion across all patterns.

## Sharp certificate consequence

Let f_n be ANY Boolean invariant under vertex relabelling, with probability of both outputs at least eta>0 under the uniform labelled orientation cube. A certificate is an assignment of finitely many of its physical arc bits that forces f_n to one particular value, no matter how all remaining arcs are oriented. Remove any isolated sites from the certificate's partial graph. Since f_n is invariant, every tournament containing this partial pattern also has the forced output. By the lemma no certificate of either output can have <=2(L−5log_2 L)^2 physical arcs for n sufficiently large (depending on eta). Otherwise the forced output would have probability 1−o(1), violating balance.

Hence the smallest possible size of even a SINGLE Boolean certificate for any balanced vertex-invariant property is at least (2−o(1))(log_2 n)^2. This remains true in the converse-merged setting because its indicator is still vertex invariant; balance on a fixed positive fraction of unlabelled classes gives labelled balance by the near-symmetry orbit estimate of transfer 1416.

The lower bound's leading constant is attained by the prior bank construction: take k=ceil(2L+5), list induced k-types (merge converse pairs if required), choose the first prefix whose appearance probability reaches 1/2. The probability increment per type is O(n^-4), so the property is balanced and each positive input has a certificate of binom(k,2)=(2+o(1))L² arcs. Thus the infimum of minimum certificate size over balanced invariant properties is asymptotically 2L², even allowing arbitrary partial patterns. The induced bank gives an upper bound on the one-sided maximum certificate complexity as well.

This resolves the earlier question about an O(log n) *certificate* in the negative. It does NOT prove that total influence is Omega(log² n): certificate complexity can strictly exceed sensitivity and average influence. A cut of KKL logarithmic order might still be attainable without small certificates. The balanced isoperimetric logarithmic gap is therefore still open here.

## Connections

- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): a fixed coordinate certificate is a subcube; unmarking makes an entire orbit of such subcubes.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the unobserved bits are truly free, not averaged before fixing the witness.
- [Injective motif reduction](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4): the overlap of two embeddings is priced by the actual shared physical sites, retaining the distinction between duplicate and contradictory signs.
- [Named overlap law for deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/18e240571bf320c5f0d0c6a315e28f596e56e053) likewise computes covariance from common physical support rather than a scalar class count.

The lemma is a second-moment proof of a uniform single-pattern threshold; no priority claim over random-graph containment results. It does not solve a Hamilton extremal problem or Chan–Pak.
