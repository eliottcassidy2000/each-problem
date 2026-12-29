# S307: identical Hamilton height and local decks can be almost diametrically separated

Source: [March 24 S307](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14). The archive suggests the first two radial Krawtchouk coordinates, Hamilton height H and cyclic triangle count c₃, exhaust the leading two-dimensional structure. Even adding a growing complete induced-subtournament deck does not recover the global edit metric. The obstruction is a quantitative information-capacity bound.

Use N=binom(n,2), physical edit distance on ordinary or converse-merged classes, equivalently shortest wiggly distance by [S301](https://github.com/eliottcassidy2000/each-problem/commit/54d653143738adc3cfa332b2871b7808f624e224). The number K of classes is at least 2^N/(2n!). Every quotient ball of radius r has at most V_N(r)=Σ_{j≤r}binom(N,j) classes, by lifting one representative per class to a physical cube ball. All class distances are at most N/2. The corresponding concentration and metric packing were proved in [S304](https://github.com/eliottcassidy2000/each-problem/commit/3e38273016676d7c500bb5bc3513de3f7948c88f).

## General finite-summary lemma

Suppose a class invariant σ takes at most L values. At least one fiber has K/L members. For any member x of this fiber, the number of fiber members within distance N/2−t is ≤2^N exp(−2t²/N). Consequently their fraction inside this fiber is at most 2n! L exp(−2t²/N). Choose t>sqrt[(N/2)log(2n!L)]; the fraction is strictly below one. Therefore the fiber contains distinct x,y with identical σ and distance >N/2−t.

More strongly, the classes in fibers of size smaller than (K/L)e^(−√N) make up at most an e^(−√N) fraction of all classes. For any of the remaining classes, the fraction of its own fiber at distance ≤N/2−t is at most 2n! L exp(√N−2t²/N). Taking 2t²/N = log(2n!L)+2√N makes that fraction at most e^(−√N). In particular if log L=o(N), almost every class has an exponentially large fiber (size exp((log 2−o(1))N)) and almost every class in its fiber is at distance N/2−o(N). All statements are about exact matching summaries, not approximate correlations.

## Two coordinates cannot resolve even the largest scale

The Hamilton height is an integer in [1,n!] and c₃ in [0,binom(n,3)]. Thus L≤n!·(1+binom(n,3)). The lemma gives classes with exactly the same H and c₃ and physical distance ≥N/2−O(n^{3/2}√log n). Adding the sorted degree multiset (or its canonical minimum with the converse score multiset for merged classes, at most n^n possibilities) preserves this order of error. In particular the two coordinates cannot even approximately determine every pair distance by a function of their coordinate differences: many distinct almost-diametral pairs have the same coordinate differences as an identical pair, namely zero. This leaves a genuine finite-class information obstruction regardless of the observed Pearson correlations.

## Complete decks of increasing order

For each j≤k encode the count of each isomorphism type of induced j-vertex tournament. In the converse-merged quotient use converse-merged induced types; these counts are genuine invariants there as well. The number of coordinates is at most Σ_{j≤k}2^binom(j,2)≤k·2^binom(k,2), and each count is an integer at most binom(n,j)≤n^k. Hence even the combined invariant (H, ordinary or canonically converse-merged score multiset, all induced decks through k) takes at most L values with

log L ≤ log(n!)+n log n+ k·2^binom(k,2)·log(1+n^k) = O(n log n + k² log n·2^binom(k,2)).

For any fixed ε>0, k≤(2−ε)√log₂ n (with 0<ε<2) makes log L=o(N). Therefore **almost every class lies in enormous exact same-deck fibers containing almost-diametral pairs**, even with H and the degree multiset fixed. In particular every fixed finite deck level fails globally and a slowly growing deck bank still fails. This is distinct from the archived exact small deck collision constructions: those exhibit concrete pairs and special cycle-packing gaps, whereas this theorem forces asymptotic geometric separation within matched decks.

## Relation to the Krawtchouk claim

On the labeled pinned cube the Krawtchouk polynomials describe radial shell operators. Neither radial degree-one nor radial degree-two is automatically a class invariant, and the [S297 positive compression defect](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76) already rules out a shared compressed shell eigenbasis. The [signed parity moment](https://github.com/eliottcassidy2000/each-problem/commit/2341cad2b33e9b1594fd611f2d11aa734513db57) separates a useful genuine spectral register from a claim of geometric completeness. This counting result shows that even exact preservation of the proposed invariant summary does not resolve its missing metric distinctions.

This is an unconditional asymptotic existence proof; it does not give explicit smallest same-H/c₃ far pairs or a bound for k above the stated growing range.

Independent review verified the summary-fiber counting, growing deck range and converse invariant convention.