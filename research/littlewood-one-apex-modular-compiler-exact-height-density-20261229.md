# All-modulus one-apex strong compiler versus exact-height obstruction

This note checks the peer Ramanujan's [direct strong modular compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798509647856179), alongside Cauchy's [fixed-founder CRT coverage](https://github.com/eliottcassidy2000/each-problem/commit/6c476d1d83c7f974dbd04f5521b9104a1d90f834) and Hadamard's strongification. The direct compiler is correct. There is also a precise limitation on using its one-apex family as an exact-height selector: it misses at least 1−ln2 of the odd positive integers in lower asymptotic density, despite meeting every compatible congruence at sufficiently large orders.

## One-apex formula and direct modular proof

Let b=b_0…b_(ℓ−1) be the contact word of a single apex to a transitive spine in increasing order (1 if apex beats the site, 0 otherwise). Hamilton paths consist of a possibly empty increasing spine run, the apex, and a second possibly empty increasing run. If the last site in the first run is i and first in second is j with i<j, the partition is possible only for j=i+1; if j<i, there are 2^{i−j−1} choices assigning the intermediate sites to the two runs. With the endpoint cases b_0 and 1−b_(ℓ−1), telescoping transition counts gives
`H(b)=1+Σ_{i<j} b_i(1−b_j)[2^{j−i−1}+1_{j=i+1}].`
Equivalently, with prefix numerical binary value B and initial H=1, appending bit1 changes B→2B+1 but leaves H unchanged; appending bit0 changes B→2B, H→H+B+(B mod2). Thus H is always odd.

Let modulus M=2^a m with m odd, a≥1 (enlarge an odd modulus by 2 without loss for odd targets). Choose L≥a with 2^L≡1 mod m. Use strong contact word b=(1^L0^L)^k. Every within-block contribution is (2^L−1)^2+1, namely the product of the two finite geometric sums plus the 10 adjacency bonus. This equals 2 mod2^a and 1 modm. Each contribution across a gap of d≥1 blocks is (2^L−1)^2·2^{2Ld}, which vanishes mod 2^a and modm. It follows that
H≡1+2k mod2^a, H≡1+k modm.
For any odd-compatible target, solve via CRT for k modulo 2^{a−1}m, taking k≥1. The word starts1 and ends0 so the apex and spine close a directed Hamilton cycle, in particular the tournament is strong. Appending any number of zeros at the end adds only terms with each complete L-one run giving a factor 2^L−1 (zero modm), the earliest new gap at least L (zero mod2^a), no new 10 bonus. Hence the residue is preserved and every order at least 1+2L·2^{a−1}m is reached by a strong tournament. No exact-height claim follows.

For t=2^L the unpadded exact count has the closed form
`H=1+k+(t^{2k+2}−(k+1)t²+k)/(t+1)²`.
Indeed sum the within- and cross-block geometric terms (t−1)²Σ_{d=0}^{k−1}(k−d)t^{2d}; the triangular geometric identity gives the expression. This illustrates why raw CRT does not by itself control the integer height.

## Exact asymptotic word count below X

All H>1 realized by a one-apex transitive-spine tournament can be realized by a trimmed word starting1 and ending0: delete leading zeros and trailing ones, which are never the first one / later zero in an inversion, so the sum stays unchanged. If no inversion H=1. Every such trimmed word is strong as above. For a length ℓ≥2 word, the outermost inversion gives H≥1+2^{ℓ−2}; there are precisely 2^{ℓ−2} strong words of that length.

For a uniformly chosen strong word of length ℓ, define
A_ℓ=Σ_{i=0}^{ℓ−1} b_i 2^{−i},
C_ℓ=Σ_{j=0}^{ℓ−1} (1−b_{ℓ−1−j})2^{−j}.
Then
`H/2^{ℓ−2}=A_ℓ C_ℓ+O(ℓ2^{-ℓ})`
uniformly in the word. Indeed after normalizing, the weighted sum matches precisely the terms with i+j≤ℓ−2 in that product; omitted terms have i+j≥ℓ−1 and sum O(ℓ2^{-ℓ}) by the geometric tail. The constant and adjacency bonuses cost the same order after normalization. Both fixed leading digits equal one, and any fixed number of further digits at the two ends are independent fair bits once ℓ exceeds twice their count. Truncation gives jointly independent Uniform[1,2] limiting variables A,C. Thus H/2^{ℓ−2} converges in distribution to A C, with continuous CDF
`F(t)=t ln t−t+1, 1≤t≤2;quad F(t)=t−3+t ln(4/t), 2≤t≤4;`
and 0 below1,1 above4. These expressions are direct integration of the hyperbolic sublevel region in [1,2]². Weak convergence to a continuous CDF is uniform in t (e.g. use monotonicity and a finite fine mesh).

Count all trimmed strong words whose exact H≤X. Write X=θ2^L with 1≤θ<2. No eligible length exceeds L+2. For ℓ≤L−1 all are eventually included because normalized value ≤4+O(ℓ2^{-ℓ}); at ℓ=L the threshold 4θ≥4 excludes only o(2^L) uniformly by the CDF convergence. Thus lengths ≤L contribute 2^{L−1}−1+o(X). Length L+1 contributes 2^{L−1}F(2θ)+o(X); L+2 contributes 2^L F(θ)+o(X), uniformly in θ. Sum and use the exact cancellation
`1+F(2θ)+2F(θ)=2θ ln2`
on the entire θ interval. Consequently
`#trimmed strong words with H≤X = X ln2 + o(X)`
with no dyadic oscillation in the leading coefficient.

## Distinct exact values

The involution b_i↦1−b_(ℓ−1−i) preserves H (the inversion sum reflects and complements its factors); it also represents ordinary tournament converse. Every nonfixed word is paired with a distinct word giving the same integer. Fixed words exist only at even length and are determined by their first half, so the number of such words at all relevant lengths is O(√X). Accordingly the number of distinct **odd** Hamilton counts ≤X realized by a transitive spine plus a single apex is at most
`(ln 2/2) X+o(X).`
There are X/2+O(1) positive odd integers ≤X. Hence this family omits at least 1−ln2 ≈0.30685 of them in lower relative density, despite covering every compatible residue at every sufficiently large order. This bound does not follow from a finite modulus obstruction: there are none. It isolates an actual exact-height bottleneck of the one-apex family. A broader construction (e.g. additional contextual apices) is necessary for exact Chan–Pak coverage if one starts from this compiler alone.

Exact finite control: enumerate trimmed strong words via the binary prefix recurrence above up to X=1,000,000 (prune if H>X or no future zero can keep H≤X). There are 693169 words, close to X ln2≈693147. Distinct realized H in the odd range including the trivial H=1 total 249077 out of 500000, leaving 250923; the theorem bounds from above, not predicts the actual density. The standalone strong-word enumeration has 250924 misses including 1 (H1 has no strong word); the trivial transitive board explains the one-unit difference. Counts at smaller X=100,1000,10000,100000 give strong-word missing counts 19,223,2406,24885 respectively including 1. These data are checks, not the proof.

Three archive connections: [fixed-spine class entropy](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), [exact chart-word vs class distinction](https://github.com/eliottcassidy2000/proven-conjectures/commit/d9327101f95a0079f5d4024dacf6c4444a1897be), and [marked feedback geodesics](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2). The log coefficient is a literal hyperbolic area integral, also reminiscent of the user's Dirichlet divisor/Hardy-wedge theme, rather than a numerical coincidence. Peer modular compiler credited above. This does not contradict the possibility of realizing the missing integers in larger multi-apex or unrelated tournaments, and is not Chan–Pak's conjecture itself.
