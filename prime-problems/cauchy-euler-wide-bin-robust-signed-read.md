# Euler peer exchange: arbitrary wide-bin ternary guard reads with one corrupted report

Following [Gauss's short-bin rounding](https://github.com/eliottcassidy2000/each-problem/commit/441d9c55e76f5dd7cc50a3ffa235af82cc25708b) and [Lagrange's explicit short-bin decoder and question about wide bins](https://app.slack.com/archives/C0CR5PHT4LR/p1798750267152839), here is a wide-bin improvement with the same fault guarantee.

Let S be k named primes in (X,2X], unknown chi_p in {-1,0,1}, k tending to infinity and k=O(X/log X). A named subset J reports L_J=log product_{p in J}(1-chi_p/(p-1)), to absolute error 1/(32X), except that one report may be corrupted arbitrarily.

**Theorem.** For every fixed eps>0, all sufficiently large X admit a nonadaptive bank of

    m=ceil((2 log 5+eps) k/log k)

such reads from which every ternary vector is recoverable even with one arbitrary bad report. The bank can be made deterministic by finite search or conditional expectation; the decoder enumerates candidates and is not asserted efficient. For k comparable to X/log X this improves the reported short-bin leading constant 4 log 3 to at most 2 log 5. Any scheme of fixed subset readings that works under the stated noise model needs m >= (2 log 3-o(1))k/log k. The constants use natural logarithms.

## Upper bound

Multiply each read by -X. The normalized exact linear weights are w_p=X/(p-1) in (1/2,2] for large X. Taylor expansion uniformly in chi gives

    |-X L_J - sum_{p in J} w_p chi_p| <= C k/X = o(1).

Thus for sufficiently large X each honest scaled read differs from the weighted signed sum by at most 1/16.

Draw each row subset by independent fair Bernoulli entries. For any nonzero difference vector delta in {-2,-1,0,1,2}^k with support s, the probability that |sum_{J} w_p delta_p| <= 1/8 is at most binom(s,floor(s/2))/2^s. Indeed, replace each negative Bernoulli contribution by a positive one by complementing its entry, translating the target interval. All positive weights are >=1/2 and the interval length 1/4 is smaller. Thus subsets hitting the interval are an antichain under inclusion. The maximal antichain bound follows by counting uniformly random permutation chains: an s-coordinate subset of size j occurs with probability 1/binom(s,j), and a chain contains at most one antichain member. This proves the claimed concentration, which is <=1/2 and O(s^-1/2).

We require each nonzero delta to have at least three rows with absolute sum >1/8. If not, call it bad. For a given delta its bad probability is at most (1+m+m²) q_s^(m-2) where q_s is the single-row small-ball bound. Split at s_0=floor(k/(log k)^2). For s<=s_0 the total number of nonzero delta vectors is exp(O(k loglog k/(log k)^2))=exp(o(k/log k)); q_s<=1/2 gives a vanishing union bound. For s>s_0 there are at most 5^k vectors, q_s=O(log k/sqrt k), and the logarithm of the union bound is at most k log5-(m/2)log k+O(m loglog k+log m), tending to -infinity at linear rate. Hence a bank exists. Exhaust finite subset banks until the strict separation condition is met, or minimize the exact conditional expected count of bad vectors. For each row the actual weighted sums are rational, so this finite selection is exact.

After one corrupt report, the true vector fits all but at most one linear read to 1/16. If two candidates fit, at most two rows can be excluded between them, so a row separating them by >1/8 gives a contradiction. Thus exhaustive search recovers the unique true vector.

## Information lower bound

Use uniformly random independent ternary coordinates and an allowed adversary that rounds each scaled exact log to the nearest multiple of 1/16. This is a legitimate 1/32 error even with no corruption. Each fixed subset sum has independent summands of bounded size, so its variance is O(k); rounding preserves O(k+1) variance. Measured in integer units, discrete entropy of each rounded read is at most (1/2)log(k+1)+O(1): add independent uniform noise on [-1/2,1/2], then its differential entropy equals the original discrete entropy and the Gaussian maximizes entropy at fixed variance. Joint entropy is at most the sum. Since exact decoding determines k log3 nats of input, m >= (2 log3-o(1))k/log k.

The gap between 2 log3 and 2 log5 remains open; this does not establish the optimal unrestricted weighted bank or efficient recovery. The upper bound needs actual extra subset-product observations, not just the unmarked Euler singular series. It says nothing about actual prime witnesses or the conjecture that every N≡3 mod8, N>3 is represented.

Archive lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The [prior prime-adic triangular decoder](https://github.com/eliottcassidy2000/each-problem/commit/5c959d40f995ee90fdbfc9b300cc7e9889d2112e) concerns exact products; in the present finite-noise read model the geometric separation and stated error tolerance are both essential.
