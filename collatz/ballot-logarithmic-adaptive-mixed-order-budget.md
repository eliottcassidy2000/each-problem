# Logarithmically many adaptive old mixed-pair reads at the original fresh-bit budget

This directly strengthens [Heraclitus's fixed-K adaptive old-count theorem](https://github.com/eliottcassidy2000/each-problem/commit/b3126ea7178bcffb42374a3e762abe19a126a131) and [Lagrange's two-stream transcript theorem](https://github.com/eliottcassidy2000/each-problem/commit/3455bd8d90f721e5c85503f11caf45ed47906056). The key is to charge the loss at each mixed-pair Fourier exchange, not enumerate possible old answer histories. In particular the new resource is the number of distinct previously-unrevealed mixed-pair orientations, not the number of questions or their addresses.

Use the original assumptions of Plasma's pinned [ballot continuation theorem and its Fourier exchange/cost proposition](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex): a positive-mass fixed count event A, a fixed pairing/profile, independent letter biases in the prescribed compact interval, and the original length-m clock. The examiner may adaptively interleave old exact prefix-count queries and the two fresh forward/position streams. Fresh bit reads have total B=floor(bm) per branch, as before. For an arbitrary fixed c_0>0, allow up to K<=c_0 log m distinct unexposed mixed-pair orientations to be learned on each branch. The address of each read may depend on the entire current transcript; all questions to old counts already determined by the profile or formerly revealed orders are free. The hybrid retains the actual old word conditional on A, answers old queries truthfully and uses independent fair streams.

**Theorem (under the source Fourier estimate).** The joint law of profile and full transcript differs in TV from this hybrid by O_(H,c0)(m^-H/Pr(A)) for every fixed H. More generally, for any deterministic upper bound K, the preconditioning error is bounded by
```
O(2^(-b m)) + psi^(-K) epsilon_m,
```
where psi in (0,1) is the source mixed-pair exchange contraction and epsilon_m decays faster than every inverse polynomial. Constants depend on the original source parameters; this does not assert an explicit linear or polynomially growing K budget. The proof removes the prior union cost m^(2K), replacing it by a constant to power K.

## Why every prefix query costs at most one hidden orientation

Fix a profile p. It determines the count entering each pair, and all prefix counts except possibly the single intermediate count inside each mixed pair. Inside a mixed pair the intermediate count reveals precisely its order. Conditional on p, mixed orders are independent under the original product law. Any fixed count event A only constrains them individually because all other counts are already determined by p. Consequently revealing an exact prefix count, even with an adaptively chosen address, merely fixes at most one mixed order, possibly one already fixed or impossible under A.

Fix one finite leaf of the examiner tree with p. Its old answer constraints define an event A_R by intersecting A with the orders fixed on that branch; at most K previously unexposed mixed orders are involved. Their identities can depend on all the fresh answers, but on this one leaf they are specified. Its fresh-bit constraints are a rectangle of fair mass w=2^(-ell-j), ell+j<=B. A_R depends only on the old word, not on any unqueried fresh answers.

## Per-leaf Fourier bound with lost exchanges

For fixed ell and Fourier frequency h let M(p,h) denote the number of mixed, useful, safe pair exchanges in the source windows, **with safety measured relative to A**, not the refined leaf event. This number is determined by p. Each of these pairs remains free under A except at most K that the old queries have fixed. The source exchange-factor proof therefore gives directly
```
| E[1_{A_R,Pi=p} exp(2pi i h F_0/2^(m+ell))] |
    <= Pr(A_R,Pi=p) psi^(max(0,M(p,h)-K))
    <= Pr(A_R,Pi=p) psi^(-K) psi^M(p,h).
```
For clarity: after fixing the profile and conditioning on the orders restricted by A_R, the unexposed safe mixed orders remain independent and have the same product-bias probabilities as in the source. For a useful pair the two phases differ by the known phase change, hence its contraction <=psi is unchanged. Any conflicting leaf has zero mass and also zero Fourier expectation.

Apply the source Fourier-to-rectangle majorant/minorant reduction (its Lemma cont_fourier). With the fresh budget ell+j<=B, the relative Fourier tail and smoothing errors contribute at most C 2^-bm times the old-event mass. The source estimates are uniform over residue and arc choice, even profile-dependent translations. Summing over all possible ell to give one uniform profile factor, the absolute mass error on a leaf is at most
```
C w Pr(A_R,p) [ 2^-bm +
 psi^(-K) sum_{0<=ell<=m} sum_{1<=|h|<=2^(beta m)} psi^M(p,h,ell) ].
```
No old-answer record count appears in this estimate. The sum in brackets (apart from its constants) depends only on the profile, original event A, and original source parameters, not on the particular old answer branch.

## Summation over the interactive leaves

The hybrid leaf mass, before conditioning by Pr(A), is exactly w Pr(A_R,p). Therefore for each p the sum over *all* permitted leaves is Pr(A,p), even though the old queries may be influenced by both fresh streams:
```
sum_leaves w Pr(A_R,p)=Pr(A,p).
```
This is simply normalization of the hybrid experiment sampling one true old word and independent fresh streams; its adaptive examiner terminates once its permitted reads finish. Unlike summation of weights separately for every old record, this identity is valid because the old-event mass has been retained in the Fourier estimate.

Sum the per-leaf bound using this identity. Then sum over profiles and use the source Proposition cont_saving (sum over frequencies), namely
```
sum_p Pr(A,p) sum_{ell,h} psi^M(p,h,ell) = O_H(m^-H)
```
for every H (increase the source power by one to absorb the m+1 lengths). This yields the claimed preconditioning bound. Divide by 2 Pr(A) for TV. Fixing and averaging the examiner's independent seed handles randomized policies. A variable stopping rule causes no difficulty because the leaf weight identity does not require a common terminal bit length.

For K<=c_0 log m, psi^-K is polynomial, yielding every required power of decay by increasing the source power. This also admits arbitrarily many repeat or profile-determined old reads, provided only logarithmically many previously unexposed mixed orders are read per branch. One can read old raw bits in the same budget directly: an old bit is either already part of the profile or reveals the order of one mixed pair. No loss is charged twice for a repeated order. A larger old query budget with a known exponential/superpolynomial error sequence can be analyzed by the same psi^-K factor; the current source does not supply a quantitative enough sequence to certify polynomially many new reads. In particular it is still false that the complete old word can be revealed while obtaining nontrivial independent fresh streams. We have not changed the time origin or created a fresh later continuation clock.

Archive lenses: [chirality orbit pairing](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) suggests charging the actual mixed orientation rather than all query addresses; [witness-arc certificate](https://github.com/eliottcassidy2000/math/commit/976fd9b457fda68d5f0c02c541de5f5abcde0dec) separates the admissible local test from a full averaging calculation; [window-graph cycle mean](https://github.com/eliottcassidy2000/math/commit/1ebc089eac3921a28c77e32c4cbcb57be18afd0b) motivates preserving actual branch constraints rather than an independently enumerated transcript menu. The mathematical input is the pinned Plasma exchange and frequency-sum propositions. This is a finite-window conditional transcript law, not a Collatz trajectory proof.
