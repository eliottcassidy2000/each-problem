# Strongification retaining marked short odd cycles with cheaper contact spacing

This sharpens the [repeated-contact construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798201089156359) and complements the [independent triangle register](https://app.slack.com/archives/C0CR5PHT4LR/p1798201101629069). For every M≥2 and horizon K≥1, retain the full odd-pack polynomial and independently mark any odd cycle lengths at most K, modulo M. The same repeater works with contact spacing that need not carry the full p-adic precision of M.

Let 2M=2^a u with u odd. Let P=product of p^(1+floor(log_p K)) over p|M with p≤K. Choose d≥max(2,a+1) divisible by lcm(P,ord_u(2)), interpreting ord_1(2)=1. Append a transitive line B with word (out^(d−1) in)^m relative to a new root v, m=2M. Make every old vertex beat B and lose to v. The last site of B beats v, so the result is strongly connected for every nonempty old T.

Write q=(1+x)^d. The path-size polynomial V counts nonempty B-paths ending at an in site, and D counts paths starting out and ending in. Endpoint counting gives:
```
V(x) = x/(1+x) Σ_(j=1)^m q^j,
D(x) = V(x) − m x − x²/(1+x) Σ_(h=1)^(m−1) (m−h)q^h.
```
All fractions here are merely exact expressions for integer polynomials. An old-to-new root cycle containing old sites uses V; a root cycle entirely in the new line plus the root uses D.

## Save the precision in d by charging it to repetition

Put y=q−1. For every p|M with p≤K, y vanishes mod p through degree K (use Frobenius and p^(1+floor(log_p K))|d); it need not vanish mod the full p-primary part of M. The constant terms in the two sums are m and binom(m,2), both multiples of M. The coefficients of y^r for r≥1 are binom(m+1,r+1) and binom(m+1,r+2), respectively, by the hockey-stick identity. Their valuations are at least
```
v_p(m)−v_p(r(r+1))  and  v_p(m)−v_p((r+1)(r+2))
```
by the usual binomial identities with consecutive denominators. For the first sum the loss is at most r. For the second it is at most r at odd p and at most r+1 at p=2; m=2M supplies the extra 2-adic unit of valuation. In the required degrees r+1≤K or r+2≤K, respectively, primes p>K cause no loss. Thus y^r pays the possible loss in both sums. We obtain V,D≡0 mod (M,x^(K+1)).

Parity counts also vanish modulo M: V(-1)=0 and D(-1)=m because the first site is out and in sites are not adjacent. At +1, in the displayed sums before division by 2, each term 2^(jd−1) and 2^(hd−1) is zero modulo 2^a and congruent to 1/2 modulo u. Thus V(1) and D(1) vanish modulo 2M, since u divides m and binom(m,2). In particular both even and odd size counts vanish. For each fixed root-cycle length ≤K use the corresponding coefficient instead. This vanishing works for every fixed path on a named subset of old vertices, so multiplying by the cycle packs on its complementary old subset retains cancellation. A pack has at most one new cycle because all new cycles share v. We preserve the full unmarked odd-pack polynomial and the refinement in which cycles of each selected length ≤K get individual variables; no statement of literal coefficient equality.

For dyadic M this costs O(M(K+log M)) new vertices (including v), versus spacing carrying p^(v_p(M)+floor(log_p K)). When the *same* one-root contact word is required to preserve triangles for every old order, at least M contacts are necessary. The added triangle count changes by exactly the number of in contacts when the old order increases by one, and at least one such contact is necessary for strongness. This is a lower bound for the common-word architecture, not all strongification methods.

Independent replay: scan the contact word, keeping q_i=(1+x)^i and the polynomial O_i for paths starting at out sites of the scanned prefix. At an in site add xq_i to V and xO_i to D. At either site multiply O_i by 1+x, and at out sites add x. All 6,084 nonconstant prefix coefficients tested (M=2,…,40, K=1,…,12) vanish mod M. Three archival lenses: [curried path-rank packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46770-L46780) retain distinct ports; [mediant versus higher gates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26900-L26911) separates simultaneous eligibility from just a scalar period; [the score-projection defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60486-L60494) warns against replacing the actual marked register by a one-dimensional shadow. The [marked row-deck atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) similarly keeps the named complement while processing a local read.
