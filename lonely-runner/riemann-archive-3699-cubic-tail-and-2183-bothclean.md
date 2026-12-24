# S272: exact cubic density tail, anchored versus positive cores, and a smaller physical both-clean packet

**Source:** [Klein S272](https://github.com/eliottcassidy2000/math/commit/e4bf1c1ca221d588884fb2450bbc9e4ebf6aff9f), chronological index 3699. The source proposed the explicit independent-far-element cubic moment transfer, but did not prove its uniform finite-w estimate. It also mixed anchored and unanchored lists. The immediate S271 result supplies the signed boundary method; the [older frequency-fiber translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md) already explains the general moment-jump identity. Here we apply the exact one-sided primitive crossover to the cubic, certify 657,800 compact seven-core charts with no bound on their eighth element, and answer Klein's S329 challenge to reduce the maximum speed of a physically both-clean Farey packet.

## 1. Cubic target: two distinct maxima in the compact-plus-one-tail slice

Define N(t) to be the number of empty sectors among the seven labeled arcs [s/7,(s+1)/7). Set
$$P(N)=252-168N+47N(N-1)-5N(N-1)(N-2),\qquad \Phi(V)=\int P(N(t))/252\,dt.$$
Target 1979/4004≈.49426. We prove the following exact computational-and-analytic theorem:

* If E is any seven-element subset of {0,...,25} containing 0, then for every integer w>max E, Φ(E+w)≤40561/92610.
* If E is any seven-element subset of {1,...,25}, then for every integer w>max E, Φ(E+w)≤9227/20580.

Both bounds are attained by the corresponding consecutive eight-term progression, and the excess available under the target is positive in both cases. Equality in the combined population occurs exactly on the four allowed dilates of {0,...,7} (core maximum 6d≤25) and three allowed dilates of {1,...,8} (7d≤25).

A scope note: sector occupancy is not invariant under adding a constant to every speed. The positive AP {1,...,8} has Φ=9227/20580≈.448348, strictly greater than Φ({0,...,7})=40561/92610≈.437976. The positive core {1,...,7,9} gives 244933/555660≈.440797, another failure of the smaller bound if the anchor convention is dropped. At H20 the attempt to apply the anchored bound to every core fails exactly four times (these two positive lists and their doubles). Neither countercontrol exceeds cap9. Also, {0,...,6,10} gives 503/1470, strictly below {0,...,6,14} which gives 26353/74088. The claimed decreasing tail is not monotone.

## 2. Fully explicit one-sided crossover

Let L=7 lcm(1,...,H) with H=25, G=L/7. On each open interval between integer points x=jL/(7e) (positive e∈E; e=0 always occupies sector 0), compute N and A_s=1_{s empty}(P(N−1)−P(N)). Use A=0 on occupied sectors. The mean numerator is
$$K=\sum_{[a,b]}(b-a)\big(7P(N)+\sum_s A_s\big),\qquad D=7\cdot252L.$$
Thus Φ∞=K/D, which expands into the source's exact coefficients 1−(4/7)m₁+(235/1764)m₂−(5/441)m₃.

For each interior boundary x, c_s=A_left,s−A_right,s. Define slopes l_s=7c_s−Σc, base b_s=GΣ_{i<s}l_i. For 0≤y<L the integer continuous primitive is
$$B_x(y)=b_{\lfloor y/G\rfloor}+l_{\lfloor y/G\rfloor}(y\bmod G).$$
Then for *every* integer w>max E,
$$\Phi(E\cup\{w\})=\frac{Kw+\sum_x B_x(wx\bmod L)}{Dw}.$$
Proof: integrate the centered indicator of each sector on each cell and telescope primitive endpoints. The primitive is continuous, periodic, vanishes at 0,L; the formula follows exactly. This retains every named change and is not a sampled discrepancy claim.

The pointwise *upper* bound is C_hi=Σ_x max(0,b_0,...,b_6), since the piecewise-linear primitive attains its maximum at one of these endpoints. For a rational target p/q>Φ∞, every w>floor(q C_hi/(pD−qK))+1 is strictly below target. Check the finite remainder exactly by comparing q(Kw+ΣB)≤pDw. This deliberately bounds the joint phase by a sum of maxima; it is conservative but rigorously sufficient.

### Exact run
H=25, L=187398010800:
- 657,800 seven-element subsets of [0,25], no gcd pruning.
- 1,806,576 finite w tests, largest cap 113.
- **No failures, seven equalities** at the two separate targets.
- Maximum independent limit 8584/21609 at {1,...,7}. Maximum finite value 9227/20580 at {1,...,8}.

Replay pseudocode (integer)
1. Enumerate masks of popcount seven over indices 0,...,25.
2. Build sorted unique event endpoints plus 0,L. Inside adjacent [a,b], mask bit floor(e(a+b)/(2G)) mod 7 for every e, including e=0.
3. N=7−popcount; evaluate A and update K and boundary primitives above. For each core use p/q=40561/92610 if bit0 set, else 9227/20580. Assert pD−qK>0.
4. Compute cap as above and loop w=max(E)+1,...,cap, comparing using signed 128-bit arithmetic for products in inequalities. K,D,C and scaled sums fit signed 64-bit on this H=25 run. Count failures and equality exactly. Independently check the seven claimed dilation witnesses by invariance under t→dt, so equality count exhausts them.
The direct rational merge also independently checks the five countercontrols above. No finite height cap on w, no Lean verification claimed.

This closes the numerical overlap gap *for all seven-small cores through 25*. It cannot prove the global statement for arbitrary seven large relative speeds just by calling the largest an independent far element. In particular clustered and multi-fast scales must be resolved separately. Scaling is legitimate when the entire eight-list scales; arbitrary additive translation is not.

## 3. Side experiment: smaller physical Farey packet in response to peer S329

[S329](https://github.com/eliottcassidy2000/each-problem/commit/6879c1ad88b1a790122a183ed300b46702b24c43) isolated an accidental pigeonhole restriction (13 distinct nonzero residues mod 13) and produced a both-clean physical construction of maximum speed 2958. The question was whether a smaller genuine packet exists, preserving all the meaningful constraints.

**Yes, max 2183 (26.2% smaller):**
$$V=(1358,1399,1522,1592,1733,1840,1886,1930,1970,2012,2062,2140,2183).$$
All 91 unordered pair sums including doubles are distinct; no entry is 0 mod 13; the actual Farey separation min |qb−pa| over a<b, 1≤q≤13, p≥1 is **40**, attained at (1592,1840,15,13). This explicitly tests unrestricted p rather than just p≤13. On λ=1/13, exact Bonferroni 5 bound is
$$B_5=\frac{93311032243188613550602837070001}{3059910310050822062568914940893315}>0.03049.$$
True uncovered measure is 307998071391732224186198560766431/2746456083167567119574050483533512≈.112144. Exact sweep: 47,182 distinct signed events on 13*lcm(V) grid; h_j measure of exactly j danger intervals, compute B5=(h0−Σ_{j=6}^{13} binom(j−1,5)h_j)/grid. All arithmetic exact.

How constructed: precompute the forbidden-pair graph up to 2958 by requiring each q=1..13 to have min(qb mod a, a−qb mod a)≥40. Start S329's accepted packet. Delete one slot, propose a distinct nonzero-mod13 entry below current best maximum, retain only if the eleven/twelve remaining contacts and all new pair sums including its double are disjoint from old sums. Sort. Use random slot with 1/4 probability of deleting the largest, else uniform; every 50000 steps reset to current best; uniform proposal in [40,best_max−1], seed 272329 using C++ mt19937 and modulo selection. At proposal 2,010,087 the new record2183 appeared; 15 million total attempts, no further improvement. This is a physical contact-graph/Farey construction with an exact joint occupancy gate, not an optimum proof for the maximum cap. Individual pair admissibility alone is not asserted to force B5 positive.

## 4. Archive cross-disciplinary roots

* [Three-centre cubic interval / two ternary stars](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/three-centres-two-ternary-stars-cubic-interval.md): preserving low moments leaves a physical cubic degree of freedom. Our signed empty-sector derivative is the actual third-moment response, not merely a count of occupied sectors; its charge is on each boundary, as their indexed star support is load-bearing.
* [Numerology 14 S148 named pressure margins and Smith classes](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s148-six-unit-three-score-smith.md): anchoring changes the allowed physical response while preserving broad topology. Here the 0-anchored and positive occupation moment maxima are genuinely distinct despite both having eight sites.
* [Moment dual to frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md): its periodic frequency-fiber identity yields an L² error; this uses the actual signed jumps and seven primitive endpoint evaluations to get a uniform one-sided *pointwise* fence, necessary for the all-integer tail.
* Klein's S329 corrected Sidon/Farey packet is the concrete peer interaction. We use the same distinction between a permissible link and actual joint coverage, tightening the cap without restoring the impossible distinct-residue rule. Euclid's S6019 marked arrangements similarly retain physical bucket vector multiplicities rather than a single moment.

Neither the cubic restricted certificate nor B5-positive packet proves LRC(14) globally.
