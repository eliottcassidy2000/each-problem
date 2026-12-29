# The two staircase reductions have an exact spine-preserving peel law

Transfer 1092, [S20cl](https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad). Its area arithmetic is correct: pin a directed Hamilton spine, leaving binom(n-1,2) free chords; deleting an endpoint removes n-2 free bits, deleting both endpoints removes 2n-5. But arbitrary vertex deletion need not preserve the old spine, highest and lowest scores need not be unique, and unmarked self-converseness is not identical to symmetry of the chosen staircase. The archive only justifies a two-leg projection after retaining the physical mark.

## Exact nested-deletion compiler
Take a uniform labeled tournament conditioned on the directed spine 1→2→...→n. All chords between nonconsecutive sites are independent fair bits. Fix a full vertex deletion order pi; after each move the surviving vertices retain their original increasing order, and we require that order to be a directed Hamilton spine at *every* stage. Endpoint deletion creates no new adjacent pair. Interior deletion creates exactly one new consecutive pair between the old two neighbors, so requires one chord oriented forward. Such a pair was not adjacent at any previous stage: removing vertices only can never separate two surviving sites that already became adjacent. It is an original nonconsecutive pair, and distinct interior deletions create distinct required chords.

Let I(pi) count the interior deletions, ending with the final survivor removed. Let B(pi) be the set of these required physical chords. Then
`
P(pi succeeds)=2^(-I(pi)),
P(all named orders pi in F succeed)=2^(-|union_(pi in F) B(pi)|).
`
Thus independence of two marked deletion orders holds iff their required chord sets are disjoint. This explicitly demonstrates what the unmarked hypotenuse analogy forgets: first-step deletion of each of the n-2 interior sites requires its own independent chord (i-1,i+1), whereas both endpoints are always eligible.

## Closed all-order mean and conditional clock
At each surviving size k>=2 there are two endpoint choices and k-2 interior choices. The rank of the removed site in the surviving order is a bijective address for deletion histories. Consequently
`
sum_pi t^I(pi)=product_(k=2..n) (2+(k-2)t).
E[number of fully spine-preserving deletion histories]=(n+2)!/(6*2^(n-1)).
P(uniform independent deletion order succeeds)=(n+1)(n+2)/(6*2^(n-1)).
`
The exact expected count is annealed over pinned tournaments; the conditional law below samples a uniform independent order then conditions on success, not a uniform tournament followed by a uniform successful order.

In that annealed successful law the successive ranks are independent with weight 1 on endpoints and weight 1/2 on each interior site, normalized by 2+(k-2)/2. The number L of endpoint steps (counting down to size two, not singleton) is therefore a sum of independent Bernoulli variables with probabilities 4/(k+2), k=2,...,n. Its mean is 4(H_(n+2)-H_3), and variance is 4(H_(n+2)-H_3)-16(H_(n+2)^(2)-H_3^(2)), where the latter harmonic number sums reciprocal squares. As n→infinity, L=4 log n+O_P(sqrt(log n)); by the bounded-increment triangular-array CLT its centered variance-normalized limit is standard Gaussian. The constant four is a physical rank-choice correction, not the claimed Cayley–Dickson or unmarked degree effect.

Keeping the old spine under arbitrary one-site removal is thus possible in a precise marked bank; deleting first and last sites projects exactly to an independent uniform spine bank of size n-2. Their forgotten 2n-5 chord bits are independent of the surviving tournament. Unmarked score-based deletion is not this map. For future work the second moment is a union-size count of the required chord sets, as in [the marked switching-window law](https://app.slack.com/archives/C0CR5PHT4LR/p1798520737020259), but a fixed-order annealed mean does not settle its fluctuations.

Three archive roots: [physical spine tile packing](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0), [pseudo-doubling](https://github.com/eliottcassidy2000/math/blob/7fc2217dfcb5061613828b00701f63039d3ef879/05-knowledge/results/pseudo_doubling_s141.out), [parent–child inclusion distinction](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). These retain the actual overlap before passing to a scalar time register. No assertion about unmarked Hamilton-descent or Collatz follows.
