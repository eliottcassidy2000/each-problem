# The closed side is not pointwise larger, but its exact mean advantage is always positive

**Theorem.** Fix a directed named Hamilton path P=(1,...,n) with n>=3. Uniformly orient all remaining chords, with the endpoint chord n→1 forced for the closed ensemble and 1→n forced for the open ensemble. Let D_n=E H_closed−E H_open. Define C(k,j)=[x^j]((1+x)/(1−x))^k. Then
[
D_n=2^{2-n}\sum_{j=1}^{\lfloor(n-1)/2\rfloor} 2j\,(n-2j-1)!\,C(n-2j,j)>0,
]
and
[
2^{4-n}(n-2)!\le D_n\le 2^{4-n}(n-2)! e^{4/n}.
]
Thus the mean difference is asymptotic to 2^{4−n}(n−2)! even though the [S151](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md) five-vertex pointwise hostile H_closed=9<H_open=11 remains valid. Relative to random tournament mean n!/2^(n−1), the advantage is asymptotic to 8/[n(n−1)]. This is a statement about the exact uniform path-fixed tiling ensemble, not the unweighted class or converse-merged node population, nor a monotonicity argument for Chan–Pak.

## Signed expansion with genuine even runs
For an arbitrary candidate directed Hamilton word Q, multiply its arc probabilities. Each ordinary unforced chord contributes 1/2. For a used base-path edge, its probability is (1+sign)/2 where sign is +1 in P direction and −1 otherwise. For a word containing the endpoint chord, the difference between closed and open probabilities is 2^(2−n) times its signed endpoint orientation (+1 for n→1, −1 for reverse) times the product of (1+sign) on shared P edges. If Q does not use the endpoint chord, the two probabilities agree.

Expand the product as a sum over subsets S of the shared P edges. Let F=S∪{endpoint chord}, a proper subset of the n undirected cycle edges (Q cannot contain the whole cycle). Its components are paths, including singleton vertices. For any Hamilton word containing F, each nontrivial component must occur as a consecutive run in one of its two orientations, and the components can be ordered arbitrarily. On each nontrivial run, forward cyclic traversal gives sign +1, reversal gives (−1)^(edge length). Consequently all odd-length runs cancel **exactly**, and each even-length nontrivial run contributes factor2. Singletons contribute1. If F has 2j edges it has k=n−2j components. The signed sum over Q is therefore k!·2^(#nontrivial components) provided every path-component edge length is even, else zero. This is a sign expansion over candidate words, not a claim that actual paths on the paired tilings have positive per-edge overlap differences.

Every even-run cycle subset with k components has odd vertex-block sizes 1+2a_i, sum a_i=j; weight2 for each a_i>0. The ordered compositions have weighted count C(k,j). Choosing a starting boundary on the labelled cycle gives n choices, and each actual subset has k boundaries, so total weighted count is (n/k) C(k,j). Rotational symmetry puts a fraction 2j/n of that weight on subsets containing the marked chord. Multiplying by k!, the factor 2^(2−n), and summing proves the exact formula. The j=1 term is 4(n−2)! inside the sum, strictly positive. This is an unconditional all-order positivity theorem obtained by averaging away the middle overlap corrections, not by assigning them a pointwise sign.

## Leading contribution and concentration scale
Weight of each composition of j into k parts is at most2^j, hence C(k,j)≤2^j C(k+j−1,j). With k=n−2j,
[
2j(k-1)!C(k,j) \le 2^{j+1}\frac{(n-j-1)!}{(j-1)!}.
]
Divide by first term 4(n−2)!; since j≤(n−1)/2 each of the j−1 factors in the factorial denominator is at least n/2. The ratio is at most (4/n)^(j−1)/(j−1)!. Sum to bound by exp(4/n). This establishes the exact leading scale without asymptotic independence.

The same expansion *without* the endpoint mark, for uniformly distributed all path-fixed tilings, gives
[
\mathbb E[H\mid P\text{ occurs}]=2^{1-n}\sum_{j=0}^{\lfloor(n-1)/2\rfloor}(n-2j)! C(n-2j,j).
]
There is no cyclic factor because the selected F lies along the line P, and ordered odd-sized component composition uniquely specifies F. Using the same bound proves
[
1\le \frac{\mathbb E[H\mid P]}{n!/2^{n-1}}\le e^{4/n}.
]
Together these give relative closed/open mean advantage (8+O(1/n))/(n(n−1)) also against the path-fixed mean. These are different measures: uniform tilings are H-size-biased when transported to arbitrary labelled tournaments. The first exact formula also computes the covariance with the endpoint chord in that ensemble. It does not assert concentration of the random sign or that more than half of individual lines favor the closed side.

## Complete small-order replay
```json
[
  {
    "n": 3,
    "tilings": 2,
    "cl": 3,
    "op": 1,
    "d": 2,
    "avg": 2,
    "num": "4"
  },
  {
    "n": 4,
    "tilings": 8,
    "cl": 20,
    "op": 12,
    "d": 2,
    "avg": 4,
    "num": "8"
  },
  {
    "n": 5,
    "tilings": 64,
    "cl": 380,
    "op": 252,
    "d": 4,
    "avg": 9.875,
    "num": "32"
  },
  {
    "n": 6,
    "tilings": 1024,
    "cl": 16896,
    "op": 12800,
    "d": 8,
    "avg": 29,
    "num": "128"
  },
  {
    "n": 7,
    "tilings": 32768,
    "cl": 1788416,
    "op": 1462784,
    "d": 19.875,
    "avg": 99.21875,
    "num": "636"
  }
]
```
Each line uses *all* fixed-path tilings through n7, direct labelled Hamilton subset DP, independently compared to both binomial coefficient sums. At n5, totals380 versus252 over32 tilings each, mean difference4 despite the pointwise counterexample. At n7 mean19.875. No sample extrapolation is required.

## Related archive mechanisms
- [S39 signed phases, converse not time reversal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023/README.md): trace equality does not identify the physical map changing phases. Here run reversal is used only as an actual signed cancellation in the averaged expansion.
- [S73 paid ROOT cycle debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/README.md): incidence path count must distinguish marked physical parallel ports. Here a single marked chord selects 2j/n of a cycle-composition weight, while the unmarked line has no such factor.
- [S97 Richelot/Fano matching extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/README.md): six-branch matchings exhaust one carrier but higher genus needs additional Lagrangians. Here even-component parity is exact for this averaged expansion; it is not a faithful unaveraged metagraph quotient.
- Euclid's S5902 Gaussian companion-leg Smith distinction [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798049951590949) separates scalar shear from integral phase. Here the endpoint signed mark is precisely the component weight omitted by the unmarked mean, and the O(1/n²) effect can be read explicitly.

Next: exact second moment of the closed-open difference using shared run forests, preserving the same-source incidence rather than multiplying independent marginal means.
