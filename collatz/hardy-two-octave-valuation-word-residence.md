# Two-octave Collatz residence: a smaller word-bank entropy

The [single-octave mechanical-word bound](https://github.com/eliottcassidy2000/each-problem/commit/5d8bd1268b3692520378d757163a16dd), [Euler's two-octave 2^m bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798470793466359), and [octave-corrected halving stream](https://app.slack.com/archives/C0CR5PHT4LR/p1798470855543109) lead to an exact two-height-state compiler. Keeping the positivity of each physical valuation improves the residence exponent.

## Theorem

On either signed accelerated odd rail T_s(u)=(3u+s)/2^{v_2(3u+s)}, s=+1 or −1 with positive odd u, any nonrepeating segment entirely confined to [Y,4Y) has

O((log Y) Y^gamma) odd transitions as Y tends to infinity,

gamma=log_3[2(3/4)^(2−log_2 3)]=0.522248238564... .

This improves the previous exponent log_3 2≈0.63092975. Constants are independent of starting height within the octave pair and of the segment. It is a consecutive residence bound, not a return or divergence bound.

## Two octave states and the legal-symbol restriction

For a window of m odd transitions, set theta=log_2 3, t_j=log_2(u_j/Y) in [0,2), and delta_j=sum_{i<j}log_2(1+s/(3u_i)). Thus |delta_j|<=C m/Y uniformly. Let E_j=sum_{i<j} e_i be cumulative positive integer halving exponents. Then t_j=t_0+j theta+delta_j−E_j. Write B_j=floor(t_j) in {0,1}, Q_j=floor(t_0+(j+1)theta+delta_(j+1))−floor(t_0+j theta+delta_j). The exact valuation relation is

e_j=Q_j+B_j−B_(j+1)>=1.

If Q_j=1, the transition from B_j=0 to B_(j+1)=1 is forbidden; if Q_j=2, all four transitions are legal. This is the missing restriction in the coarse 2^m tape count.

First ignore the small delta. For any phase t_0, the unperturbed Q word uses 1,2, with no consecutive 1s: the fractional step theta−1>1/2, so a floor increment of 1 must be followed by 2. Exactly r=(2−theta)m+O(1) of its m symbols are 1, by telescoping the floors. The forbidden 0-to-1 restrictions therefore act on disjoint pairs of adjacent B coordinates. A length m+1 binary B word has exactly

2^(m+1−2r) 3^r = 2^(m+1)(3/4)^r

legal choices under all these restrictions. Equivalently the two transfer matrices are [[1,0],[1,1]] and [[1,1],[1,1]], and the rank-one latter matrix separates the nonconsecutive restricted symbols. In particular this entropy charge does not require independent phases or valuations.

## Actual small carry and exact counting

Choose m=ceil(log_3 Y)+4. As in the cited single-octave proof, the m+1 phase cuts at −j theta modulo one are separated by at least c m^(−D) for a fixed D from the logarithmic-form bound, far more than 2Cm/Y for sufficiently large Y. Consequently for a given t_0 at most one cumulative floor can be affected by delta. The base floor patterns as t_0 varies over [0,2) have O(m) possibilities; in the disjoint buffers around the cuts there are at most two possibilities for the affected individual floor. Thus only O(m) possibly perturbed floor words. A changed cumulative floor affects at most two adjacent Q symbols, so dropping at most two of the otherwise disjoint forbidden-pair restrictions bounds the number of legal B words by an absolute multiple of 2^m (3/4)^r. (Additional restrictions can only reduce that upper bound.) Every actual exponent word is determined from its Q and B words, whether or not all such choices are realizable. We obtain at most O(m lambda^m) candidate valuation tapes, lambda=2(3/4)^(2−theta).

The actual terminal bound implies E_m=t_0+m theta+delta_m−t_m >=m theta−2−Cm/Y. Hence 2^(E_m+1)>=3^m/3 for all sufficiently large Y, which exceeds the whole initial window width 3Y by the choice of m. A fixed signed exponent word determines a single initial odd residue modulo 2^(E_m+1): expand into E_m shortcut steps with odd followed by e_j−1 evens at each move and append the last odd mark; the usual two-lift induction works for either odd affine branch (3u+s)/2. Therefore each candidate word admits at most one initial seed in [Y,4Y). A nonrepeating segment of M transitions contains M−m+1 distinct starting sites of length-m windows when M>=m. It follows M<=m−1+O(m lambda^m), proving the exponent.

## Verification and scope

600 small mechanical-word count checks (m=1,...,15 and 40 starting phases each) using a literal two-state DP agree exactly with 2^(m+1−2r)3^r. The finite replay verifies the combinatorial factor only; the all-height residence estimate derives from the cited separation plus arithmetic residue uniqueness. The step from legal tapes to actual integer orbits is an upper bound, not an assertion of realization. For height strips wider than two octaves the corresponding matrices have entries 1[B_next<=B_current+Q−1]; the mechanical sequence still prescribes which matrix applies, but positivity alone no longer yields the simple disjoint matching factor. Its spectral/entropy analysis is a concrete next problem.

Three archive lenses: [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [finite state inverse precision](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/finite_extraction_and_inverse_clocks_20261017i.md), [tower entropy separation](https://github.com/eliottcassidy2000/math/commit/ed1ae1d45e08c7d070c257fc69c5c45ef6be9962). Same two-state transfer idea but with the literal valuation positivity as a named constraint. It does not exclude an orbit returning to a height band arbitrarily often, escaping every finite band, or a long cycle; ordinary positive Collatz remains open.
