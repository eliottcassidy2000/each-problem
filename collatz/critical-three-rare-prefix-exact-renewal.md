# Exact critical-three renewal on a physical logarithmic window

2026-12-25. Strengthens [the defective record renewal](https://github.com/eliottcassidy2000/each-problem/commit/6a651954f362a33588875fe3e69309a3e77f0fda) and uses the [ordinal correction guard](https://github.com/eliottcassidy2000/each-problem/commit/4bf4072d4c26a3416c6713e5f3de4ff9ac19930b). This counts actual prefixes on a rare conditioned class, not typical unrestricted stopping times.

Fix C=3. Let b_h=ceil(h log_3 2)-ceil((h-1)log_3 2), let F(z)=sum_(h>=1) b_h z^h, and let r in (1/2,1) be the positive root F(r)=1. Write lambda=1/r (approximately 1.838643 from the peer entry). Choose an absolute K sufficiently large, and let h(X)=floor(log_2 X-K log_2 log X). Among integers x in [X,2X), call a prefix cap-three good if every visited state through time h lies at most three times the running record minimum for its excursion.

**Result.** The exact good-prefix count is asymptotic to
```
X (lambda/2)^h / ((1-r) r F'(r)).
```
Upon conditioning on goodness through h, the first any fixed number of complete record lengths converge jointly to iid lengths with probabilities b_j r^j, in total variation; their words are the corresponding unique W_3 codewords. This conditioning is essential. As a consequence the total q-th lifetime moment summed over *terminating, wholly 3-good* seeds in [X,2X) is O_q(X^(log_2 lambda+o(1))) for each q>0, using the prior polylogarithmic lifetime bound. This is a count-normalized rarity statement, not a bound on the conditional full lifetime moment.

## Exact physical transfer, with no halving boundary

For every such seed and all times j<=h, T^j(x)>=X/2^h, independently of goodness. Thus on every subsegment of the first h steps the affine log correction is between zero and h*2^h/(3X). The signs of all comparisons to the current record, and comparisons to three times that record, match the ideal logarithms k log3-d log2 and (k-1)log3-d log2, respectively, for d>0. These are nonzero by unique factorization and are bounded away from zero by c h^(-B) by [Matveev](https://doi.org/10.1070/IM2000v064n06ABEH000314); for K>B+2 the correction is smaller. Hence the entire physical window, including all record resets even after a first halving, satisfies the cap exactly when its parity tape is good in the ideal model. The same equivalence holds for any fixed algebraic cap C>1 with the upper constraint treated as *strict* on nonempty ideal subsegments: apply the logarithmic lower bound with log C included, and at an exact equality the affine correction is strictly positive because k>=1. This general transfer does not assert an analytic pole law for every other cap.

## Exact coefficients and conditioned records

At C=3 every unfinished ideal excursion is the unique corresponding mechanical prefix. The complete codewords are b_1...b_(j-1)0 when b_j=1. Parse at the literal record drops; the ordinary count L_h of admissible tapes of length h has generating function
```
sum L_h z^h = 1/((1-z)(1-F(z))).
```
The positive denominator root r is simple. By the triangle inequality there is no other zero of 1-F(z) on |z|=r: equality in modulus and F(z)=1 force every z^j with b_j=1 to have positive common phase, and b_1=1. Inside the circle there is no zero, and F is analytic for |z|<1. Choose R strictly between r and 1 with no other zero in |z|<=R. Subtract the single simple pole and take coefficients by Cauchy's formula:
```
L_h = r^(-h)/((1-r) r F'(r)) + O(R^(-h)).
```
Each h-bit tape has one literal residue modulo 2^h and occurs X/2^h+O(1) times, with uniform relative error O(2^h/X). This proves the actual prefix count and shows that conditional physical and fair good-tape probabilities differ by o(1) in total variation. For a fixed initial tuple of t complete words of total length d, its allowed continuations count exactly L_(h-d). The probability tends to r^d. These products sum to one across all t-tuples because F(r)=1. Pointwise convergence on this countable set plus total limiting mass one upgrades to total variation, including vanishing probability of fewer than t completed records. Finally a wholly 3-good terminating trajectory belongs to this rare prefix sample and has polylogarithmic lifetime by [the critical-cap bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798165035855939). The initial prefix count is X^(log_2 lambda+o(1)), which gives the summed lifetime assertion.

Archive lenses: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) motivates keeping record events apart from raw flow; [typed minimum-map renewal](https://github.com/eliottcassidy2000/math/commit/267b0a6733e6667c87683d678969346e3429093f) suggests preserving the unique stopping parse; the [formal-group linearizer](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9) is a different example of using an additive coordinate before decoding physical words. The [primitive k-nacci correction](https://github.com/eliottcassidy2000/each-problem/commit/1ade1c7cc888d5cbb10bc3a492736f952a560116) also uses a dominant singularity, but here the records are rooted first hits, not circular orbits. No ordinary all-seed Collatz result follows.
