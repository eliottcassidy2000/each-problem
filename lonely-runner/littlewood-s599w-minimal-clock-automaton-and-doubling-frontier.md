# Exact minimal finite-clock frontier and the first doubling-orbit correction (S599w)

**Scope.** Finite rational tick bank / Boolean survival, not a proof of the unrestricted Lonely Runner conjecture. Historical source [S599w/x](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-985-from-opus-2026-06-03-opus-s599w-x-state-local-fron.md), both archived Python implementations and the [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/state-local-frontier-gain-the-computational-decomposition-s599.md) read. Earlier [S599i](https://github.com/eliottcassidy2000/each-problem/commit/b756de88e7618bcf11a63a1f0ffa339137fe4bba) gave the exact tick count and minimum blocker. This strengthens it to the minimal automaton and a fixed-cardinality residual lower bound; the next threshold was independently developed in the peer audit.

## 1. A general finite-clock minimality lemma

For a finite speed alphabet A and finite tick bank T, define G_t={v in A: tick t satisfies the chosen weak/strict threshold for v}. The language of speed words with a surviving tick is the union of G_t^* (empty word accepted if T nonempty). Delete duplicate and strictly contained G_t: a smaller good-letter set can never survive a word on which its superset fails. Keep the maximal distinct sets. A prefix's state is the surviving subset of this antichain; update by intersection with the rows containing the next letter. All reachable distinct states are distinguishable: for S not subset of R, choose i in S minus R. For every j in R choose a letter v_j in G_i minus G_j, possible by incomparability. Their concatenation retains i and kills R. Thus the number of reachable masks is the exact number of states of the minimal deterministic recognizer, including its empty state when reachable. The argument is about all words on A; distinct speed constraints in a sorted search must be handled separately.

## 2. Odd q, threshold 2/q

Use all residues as speed letters. A nonzero tick is bad exactly when vt=0, ±1 mod q. Let U=units modulo antipodes, of size u=phi(q)/2. A unit speed kills exactly one unit tick pair, its inverse pair. At a nonunit tick of additive order d, only zero is possible among those three values, so it dies precisely if d divides v. All ticks of order d share a row. Among proper nontrivial divisors d only maximal d=q/p for primes p|q survive the antichain reduction: if d|e<q, the good-letter set for d is contained in that for e. For prime q there are no such divisors. The zero tick is not useful for a nonempty word; its empty good set is dominated.

Let L=u+omega(q) for composite q, and L=u for prime q. A residue v not divisible by q lies in exactly one of three types: unit coupon (kills one unit bit); maximal proper conductor coupon (nonzero multiple of q/p, kills just that bit; two distinct q/p have lcm q); neutral. The zero residue kills all bits. Each essential bit has a singleton-kill letter and thus all 2^L masks are reachable. Together with the lemma this proves an exact minimal Boolean frontier of L bits rather than the archived q bits. This is not a count of literal surviving ticks; the smaller divisor rows are necessary when the full histogram is requested.

For distinct speeds chosen from [1,B], let z count zero residues, h neutral letters, c_i the coupon multiplicities. Then the exact number of k-subsets with NO clock witness is
\[
 {B\choose k}-{B-z\choose k}+[x^k](1+x)^h\prod_{i=1}^{L}((1+x)^{c_i}-1).
\]
Disjoint alternatives: include some zero letter, or choose at least one letter of every coupon group and no zero. This gives the exact residual search space for S599w, without Monte Carlo. For B=2n, q=2n-1,k=n-1:
|n|q|essential bits|residual subsets|total subsets|
|--:|--:|--:|--:|--:|
|6|11|5|378|792|
|7|13|6|1383|3003|
|8|15|6|5869|11440|
|10|19|9|76350|167960|
|14|27|10|17701044|37442160|
|16|31|15|265231677|565722720|
|18|35|14|4086077814|8597496600|
|20|39|14|62763279414|131282408400|
|22|43|21|960570063948|2012616400080|
In particular at n=14 exact filter success 52.7242979572%; archived 6000 draws report about52%.

### Exact-state lower bound even with sorted distinct speeds

For each essential coupon choose a representative in 1..(q-1)/2 and its antipode in (q-1)/2..q-1; possible because each coupon set is nonempty and antipodally closed. All first-half reps are distinct. At depth k choose any k distinct first-half coupon labels. To distinguish two k-subsets I,J, append the second-half representatives of the complement of I, in ascending order. This is a legal sorted distinct completion of length L-k for BOTH. It kills all coupons for I, but not for J if I≠J. Therefore at least binom(L,k) distinct residual states are needed at this cut to classify every completion, even when final cardinality L and sorted physical labels are fixed. At prime q=2n-1, L=n-1 is precisely the archived search depth. In particular fixed-width beam ranking by number of survivors cannot be an exact completeness certificate: all these distinct states have the same population.

The zero mask does not determine continuous M: q=11, the two five-speed sets {1,2,3,4,5} and {1,3,5,7,9} both cover every unit coupon and have no 2/11 tick witness, yet M=1/6 and 1/2 respectively. The latter holds at t=1/2; for the former, among six fractional multiples 0,t,...,5t two have circular distance ≤1/6, while t=1/6 attains it.

## 3. Threshold 3/q: a cyclic forbidden-pattern automaton (peer audit)

For odd q≥7 the nonunit proper order rows are unchanged, since vt at a nonunit tick has values divisible by an odd gcd≥3. The unit bad sets are now ±1, ±2 (and zero). On G=(Z/q)^×/{±1}, each unit tick row corresponds to the undirected edge {x,2x}, x its inverse class. Multiplication by 2 gives disjoint cycles each of length lambda=ord_G(2), at least3 (lambda≤2 would force q|3 or5). Put h0=u/lambda. Unit speed letters remove their incident edges; the survivor edges are exactly the induced edge set on unread vertices. In each cyclic binary edge word, a missing edge between two surviving edges is impossible (101). Conversely, for any cyclic word avoiding 101, retain vertices incident to at least one surviving edge. Every written one is retained; a zero edge cannot have both endpoints retained unless it were flanked by ones. Thus exactly these words occur.

The number C_lambda of cyclic labelled words avoiding 101 is tr(A^lambda) where A=[[1,1,0],[0,1,1],[1,0,0]], the suffix automaton with states empty,1,10. On a cyclic word its states are forced by the last two bits (constant words also unique). Characteristic x^3-2x^2+x-1; C0=3,C1=2,C2=2, C_l=2C_(l-1)-C_(l-2)+C_(l-3). Unit edge rows are distinct equal-size bad sets, while maximal proper divisor rows kill disjoint nonunit coupons, so all essential rows remain incomparable, with independent nonunit choices. By section1 the exact minimal state count is C_lambda^(u/lambda)*2^omega(q) for composite q, and C_lambda^(u/lambda) for prime q. Growth along a doubling orbit is ~1.75488^lambda, rather than Boolean 2^lambda. This is a genuine orbit constraint after raising the witness threshold by a single tick. At threshold1/q all nonunit good rows are dominated by the single unit condition q does not divide v; two states suffice.

## 4. Replay

Exact JavaScript BigInt direct tick vs essential-bit checking for every subset of [1,q+1] at q=3,5,...,17: 349,520 subsets; for every cardinality matched the product-polynomial census. Direct reachable-state enumeration for threshold3/q at all odd q=7..25:
|q|u|lambda|C_lambda|states|
|--:|--:|--:|--:|--:|
|7|3|3|5|5|
|9|3|3|5|10|
|11|5|5|17|17|
|13|6|6|29|29|
|15|4|4|10|40|
|17|8|4|10|100|
|19|9|9|158|158|
|21|6|6|29|116|
|23|11|11|486|486|
|25|10|10|277|554|
Replay recipe: generate unit representative ticks t in [1,q/2) with gcd(t,q)=1; append t=p for primes p|q with q/p>1. For each speed v=1..q, make mask with bit t iff min(vt mod q,q-vt mod q)≥threshold numerator. Start with full mask and iterate S←S∪{s&mask(v):s∈S}. Compare size with the formula. For the threshold2 census, convolve the binomial coefficients of (1+x)^h and each nonempty coupon polynomial; use literal subsets up to q17 as independent control. The archived algorithm's 2n−1 frontier remains a useful sufficient test, but its beam is a search heuristic and no complexity claim for an exact continuous solver follows.

## Cross-archive lenses
- [Marked cyclotomic-unit doubling quotient](https://github.com/eliottcassidy2000/math/commit/b8a812d68b1069d6fe22b719f84b3bc36c114f2d): exact multiplicative cycles rather than a scalar phase measure.
- [Gilbreath language splits via anchored antichains](https://github.com/eliottcassidy2000/math/commit/e944441544de103a928aaa1a2eb7ee2f921a6684): the maximal good-letter rows determine literal survival rather than only a count.
- [Forbidden-pattern prime pair languages](https://github.com/eliottcassidy2000/math/commit/aecfb33923826ae1b59f707d4002d7afb296f1fa): finite pattern elimination; here 101 is the exact image constraint.
- [Euclid's adaptive left-endpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/1b10306ce92cacbc82a9a27ab4e21226d476cbd3): unlike fixed q, those physical owner walls depend on speeds, so they can support a continuous decision test.
