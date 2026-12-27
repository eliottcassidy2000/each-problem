# Pass 1076: the score-fiber walk is not Markov, despite exact moment closure

Source [Kind-Pasteur S20aw](https://github.com/eliottcassidy2000/math/commit/707d59b3b9686fb2f153614c6edc44fbdbdad590), 2026-03-22, manifest index 812 raw 813. The archive computes the sorted-score cross-fiber transition table by averaging all single-arc flips over the fair cube. This gives a valid one-step conditional probability table, but not necessarily the transition matrix of a Markov chain on score sequences. Below we close the holding formula, the first memory obstruction, and an all-order quadratic triangle-moment closure.

## 1. Exact sorted-score holding probability

Let M=binom(n,2), and sample a fair labeled tournament and a uniformly chosen edge to reverse. Let S_i denote outdegrees. If a→b, the sorted multiset of scores is unchanged iff S_a−S_b=1: the two scores must exchange values after the decrement/increment. In contrast, a single flip *never* preserves the named score vector. Conditional on a→b, the outside wins of a,b are independent Bin(n−2,1/2), and holding is their equality. Thus

    P(sorted score holds) = binom(2n−4,n−2)/4^(n−2) ~ 1/sqrt(pi n).

This is the archived central-binomial fraction, now proved for all n≥2. State weighting is the uniform *labeled* cube; uniform isomorphism classes would be different.

## 2. Sorted score process is not Markov beginning at n=5

Use the random walk T_t on labeled tournaments that reverses one uniformly random unordered arc each step, initialized in its uniform stationary law. Write Y_t=sorted scores. Full board walk is reversible. For a fiber y and another fiber z, let q_z(T)=P(Y_(t+1)=z | T_t=T). Conditional on current board, the previous and next boards are independent and have the same transition law (by stationarity and reversibility). Thus

    P(Y_(t−1)=z,Y_(t+1)=z | Y_t=y) = E[q_z(T)^2 | y].

If the stationary projected process were Markov, the right side would have to equal E[q_z(T)|y]^2. Consequently a single nonconstant row probability within any fiber rules out even the stationary Markov property, not merely strong lumpability.

At n=5, sorted score (1,1,2,3,3) has 240 labeled boards. Their within-fiber outgoing flip counts are 2 on 120 and 4 on 120. Explicit lex-pair masks 8 and 10 (bit 1 means smaller index beats larger) demonstrate the two types. The conditional one-step holding probability from that fiber is 3/10, whereas

    P(Y_(t+1)=y | Y_t=y,Y_(t−1)=y)
       = [( (2/10)^2+(4/10)^2 )/2] / (3/10)
       = 1/3.

So using the source's averaged row twice destroys an exact 1/30 of conditional holding probability. At n≤4 direct enumeration shows every board in each sorted-score fiber has the same entire projected row (indeed each score multiset identifies the isomorphism class). The first failure is n=5.

The witness extends to every n≥5 by adjoining ordinal singleton sources. A vertex of score n−1 is forced to be a source; remove it and iterate, so the extended fiber consists of all labelings of the appended source chain with the original score fiber. Its founder scores stay unchanged and extra source scores are distinct. All additional flips have holding status determined only by their endpoint scores and their forced orientations. The two original holding counts still differ by 2, now divided by M. Thus non-Markovness persists under stationary initialization at every n≥5. This is not an assertion of strong connectedness of the padded tournament, nor about the legal directed-triangle score-preserving walk.

The averaged kernel remains reversible with respect to the actual score-fiber masses: each oriented crossing between fibers is balanced by the reverse edge. It can be used as a one-step compression of the full walk, not iterated as an exact projected process.

## 3. First two triangle increment moments close exactly despite hidden memory

Let C=c3(T), s_i=2S_i−(n−1), and g=Σ_i s_i²=n(n²−1)/3−8C. For a→b, reversing the arc changes the cyclic triangle count by Δ=S_a−S_b−1 (the number of existing two-step supporters minus opponents). Thus

    Σ_(oriented a→b) Δ = g/2−M,
    Σ_(oriented a→b) Δ² = (n−4)g/4+M.

For the first equality, Σ_(a→b)(S_a−S_b)=Σ_i S_i s_i=g/2. For the second, Σ_(a<b)(S_a−S_b)²=n g/4, with no dependence on the orientation; subtract twice the first sum of score differences and add M. Set Z=C−binom(n,3)/4, so g=2M−8Z. Conditional on the **entire current tournament**,

    E[Δ | T] = −4 Z/M,
    E[Δ² | T] = (n−2)/2 − 2(n−4) Z/M.

Thus Z is an eigenfunction of the raw edge-flip walk with eigenvalue 1−4/M. Stationarity gives Var(Z)=M(n−2)/16 by expanding Z_next² and using E Z=0 (each triple cyclic with probability 1/4). Furthermore

    F = Z² + (n−4)Z/2 − M(n−2)/16

is an eigenfunction with eigenvalue 1−8/M. Substitute the two increment moments to verify the exact coefficients. For small n, F may vanish identically; no independent mode is claimed in that case. For every n≥5 both the conditional mean of Z_t and the conditional second moment are therefore closed for all future t even though the scalar walk need not be Markov. In particular stationary Cov(Z_0,Z_t)=Var(Z)(1−4/M)^t.

The third moment does not close. For the very same n=5 masks 8 and 10, the sum ΣΔ³ is −26 versus −14, although their sorted score vector (1,1,2,3,3), triangle count and H=9 agree. The discrepancy also propagates by singleton sources: all new oriented contacts have identical score differences as multisets and old values unchanged. Hence even retaining the entire sorted score vector, with its first two increment moments, misses a third-order transition quantity. This is a finite physical motif obstruction to iterating the moment model uncritically.

## Exact replay

Enumerate all masks through n=6, give each the sorted-score key, compute one-step destination histograms by toggling each of the M bits. Compare histograms within each group; count holdings; independently calculate every Δ from the signed endpoint score difference and check the two moment identities. All calculations are integer.

| n | labeled boards | sorted fibers | holding flips (directed) | total flips | Markov row constant? |
|---:|---:|---:|---:|---:|---|
| 3 | 8 | 2 | 12 | 24 | yes |
| 4 | 64 | 4 | 144 | 384 | yes |
| 5 | 1024 | 9 | 3200 | 10240 | no |
| 6 | 32768 | 22 | 134400 | 491520 | no |

At n=5 the two within-fiber holding counts have multiplicities 120 each. The first two integer moment identities held on all 33,864 boards. The third moment test found same-score failure first at n=5; padding proves its persistence. A direct conditional simulation is unnecessary, because the stationary reversible identity derives exact memory from the row distributions.

## Archive connections

- [Exact fiber second-order drift](https://github.com/eliottcassidy2000/math/blob/ac6accfb60037a302384a81b32ce427321e63c8a/05-knowledge/results/equidecomposability_deep_s92e.out) and [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) motivate isolating first and second moments before assuming a full transition law.
- [Fixed versus varying moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) separates moment closure from hidden distribution.
- [Metagraph H variance succession](https://github.com/eliottcassidy2000/math/blob/849ebd1dc35d97118796a04959fdac7afea4281c/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md) is another example of a low-order quantity that does not determine the full walk.
- [Peer's recent fixed-width pin transfer](https://github.com/eliottcassidy2000/each-problem/commit/2a3fe3f699759617a7fdab9055853b9d38e78b9e) stays Markov by retaining an entire finite frontier cost state, not just its current minimum. Here the score-only quotient is too coarse, but some low-degree modes close anyway.
- [Mixed-incidence query identity](https://github.com/eliottcassidy2000/each-problem/commit/4b6ef972564e9c38a1f19d64a84ab07968c89370) also uses an exact conditional expectation on the revealed structure.

Next question: what is the smallest additional named register that makes the score quotient exactly lumpable, or at least closes the third increment moment? A tabulation of oriented score-pair counts closes one step, but their own update can need additional neighborhood data. Searches across abstract-structures, numerology, translations and each-problem gave no indexed hits to the combined score-lumpability query. No global Hamilton extremal result or unrestricted conjecture conclusion.
