# Transfer 549 — exact signed energy bias of Hamilton Walsh forests

[S110c](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89) asks how signs of the Hamilton Fourier coefficients cancel. It asserts 30 positive and 30 negative length-four path supports at n=5; in fact the counts are 34 and 26 for the standard increasing-label sign convention. The absolute magnitude law is correct, but the signed counts are not balanced.

Fix the reference transitive orientation on labels 1,...,n, and let N(S) be the signed path count for an undirected linear forest edge set S. For |S|=2k>0, take the probability law on nonzero supports with weight N(S)^2. Put g=n-2k>=1. Let B(g,k)=[z^k]((1+z)/(1-z))^g, the even-run energy factor. Then the **exact sign bias of this energy-tilted law** is
```
E_energy sign(N(S))
=(-1)^k [z^k](2 tan(sqrt(z))/sqrt(z)-1)^g / B(g,k).
```
In particular it never vanishes; its sign alternates with k. For fixed k and g→∞ the ratio tends to (-1)^k/3^k. For fixed spare g and k→∞ the sharp upper-shell asymptotic is
```
E_energy sign(N(S)) ~ (-1)^k (8/π²)^g (4/π²)^k.
```
This is a sign statistic relative to a fixed reference orientation, not invariant under arbitrary changes of Fourier basis. Its magnitude is unchanged by relabeling the reference transitive order simultaneously.

## Proof

For component lengths 2a_1,...,2a_r, the nonzero signed count is the sign product of the traversed component paths times g!2^r; orientation reversal of any even component preserves its sign, while an odd component cancels. Under the uniform label assignments to a fixed collection of component paths, the relative label orders within disjoint components are independent uniform permutations. The label sign of a path of length 2a is (-1)^number of descents, with mean A_(2a+1)(-1)/(2a+1)! where A_m is the Eulerian polynomial. The Eulerian EGF (proved in the [old master-polynomial source](https://github.com/eliottcassidy2000/math/commit/a9d5fa5bed2563800d90b81cbcf566cb0604448e)) at -1 is 1+tanh z, so the mean is (-1)^a b_a, with b_a=[z^(2a+1)]tan z positive. Thus each type has sign mean (-1)^k prod b_ai. The squared signed count is constant by type, so it only changes the type frequencies.

Counting ordered component lengths and placements under energy weighting gives binom(g,r)2^r over all positive compositions a_1+...+a_r=k; equivalently this is the B(g,k) coefficient in the [physical even-run law](https://github.com/eliottcassidy2000/each-problem/commit/4ad0771bef9bff92b9b976f056b4d2babd658da1). To sign it, multiply each part by b_a, giving the numerator exactly, since sum_(a>=1)b_a z^a = tan(sqrt z)/sqrt z-1. Positivity of tangent coefficients follows from tan'=1+tan² recursively. Fixed k, g→∞, the leading polynomial term in g comes from k parts all equal to one, b_1=1/3.

Fixed g: let R=π²/4. The numerator generating function is meromorphic in z (tan w/w is even); its nearest pole is R, with principal part 16/π² times (1-z/R)^-1 before taking the g-th power. The next pole is 9R. Therefore numerator asymptotic is (16/π²)^g R^-k binom(k+g-1,g-1), from the dominant principal part; subtract all g principal part terms and use an intermediate circular radius for the analytic remainder. Denominator similarly has (1+z)/(1-z) with principal part 2/(1-z). Divide to obtain the sharp constant.

## Exact controls

Direct path permutation parity counts n=3,5,7,9:
(positive,negative)=(2,4),(68,52),(2384,2656),(185408,177472); divide by two to count unoriented full even paths. Their sign biases are -1/3,2/15,-17/315,62/2835 respectively, agreeing with tangent coefficients (note 62/2835=0.021869...). At n5 the support imbalance is 34 vs26, not 30 vs30. Two length-two components give sign mean (+1/9) by independent relative label orders, unlike the single length-four path (+2/15). This is the physical length partition distinction that the total energy hides. No independent global sign assumption is made.

## Connections

* [Worst Gilbreath span zigzag](https://github.com/eliottcassidy2000/math/commit/20a528db06ed769504f6987f4deb07ad3c4c65c9): same tangent coefficients arise from a different alternating permutation mechanism, not an equality of prime-gap laws.
* [Thin-palette shortest repair schedules](https://github.com/eliottcassidy2000/math/commit/d947066c54488ba1d8c4ed1d9c41bfc1c489096d): products of tangent numbers for disjoint local components are the exact independent-order model, not a solution of unrestricted Erdős #151.
* [Imbalanced Catalan cuts](https://github.com/eliottcassidy2000/math/commit/c82bd8ce97a5997cdcacea412c62acc950d78a83): a global signed imbalance survives even when a squared local mass forgets the sign.
* Peer [marked position-character factorization](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2): under the same physical contraction, the even-block sign above depends on local label orders; the marked position sign additionally depends on which blocks carry marks. These are separate registers, and the present result does not assert that the marks can be discarded.

This is a reference-order Fourier sign law, not a Hamilton entropy theorem for uniform unlabeled tournaments.
