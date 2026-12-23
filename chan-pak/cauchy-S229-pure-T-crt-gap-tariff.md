# S229: exact CRT gap tariff for arbitrary products of universal pure-T switches

Cauchy chronological rotation 97/5413. Source [S229 dynamic proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/dynamic/PROOF.md) gives full-interface gap-two switches and shows repeating one module multiplies the spacing. Its [unsaturated repair cores](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/rich/PROOF.md) have H95 and H389, each offering two pure-T choices separated by2. We classify the gap AND adjacency count for arbitrary mixed products of such switches.

For each cut block i let h_i>1 be its unchanged odd Hamilton count, and assume its legal fixed-interface switches vary only T in an interval of w_i+1 consecutive step-two values. Choose every block independently and apply a fixed common legal star closure, allowing arbitrary transitive padding. By the inherited ordered composition law the half-increment over a suitable baseline is exactly
```
F(a)=sum_i a_i P/h_i,   0≤a_i≤w_i,    P=prod_i h_i.
```
Each T-change propagates linearly with the product of the other Hamilton counts; all other interface terms remain fixed. These are actual count differences divided by2. We do not count nonphysical integer points as blocks.

## 1. Exact gap tariff

If any prime divides at least two h_i, every F-difference is divisible by P/lcm(h_i)>1, so the fiber has no adjacent odd counts, regardless of widths. This does not depend on whether individual blocks are arithmetically unsaturated.

Now suppose the h_i are pairwise coprime and 2w_i<h_i for every i. All F values are distinct: a zero difference reduced modulo h_i implies h_i divides a_i−a'_i, hence equality in every coordinate. For any prescribed positive half-gap g, compute the unique candidate signed digit d_i in [-w_i,w_i], if one exists, satisfying
```
d_i ≡ g·(P/h_i)^(-1) mod h_i.
```
If a digit is missing or the candidate fails the actual integer identity sum_i d_i P/h_i=g, no pair has gap 2g. Otherwise the EXACT number of ordered increasing pairs with difference 2g is
```
prod_i (w_i+1−|d_i|).
```
Proof: subtract the two physical addresses. Mod h_i isolates one signed coordinate; the interval length <h_i makes it unique. After the integer test each local difference has exactly w_i+1−|d_i| choices for the smaller address digit, independently. The address injectivity makes this a count of distinct numerical pairs. Local CRT consistency alone is not sufficient; the integer test can fail.

There is one convenient sufficient criterion for eliminating the last test for g=1: if sum_i w_i/h_i <1, reduced congruences give the signed sum ≡1 mod P and magnitude <P. The possible values are then 1 or 1−P. If the stronger sum_i w_i/h_i ≤1−1/P holds, strict exclusion of the negative alternative requires checking the equality boundary; when the sum is strictly <1−1/P, only1 is possible. We retain the exact integer test in general.

## 2. Every product of binary pure-T switches has at most one adjacent pair

Take all w_i=1. If supports are not pairwise coprime, use part1's divisor. If they are, all h_i≥3 and the signed digit for g=1 must be +1 or −1, never0, since P/h_i is a unit modulo h_i. Thus each local factor in the gap tariff equals1. There is at most ONE adjacent pair in the entire 2^t-value fiber, for every number t of independent binary switches and every mixture of coprime module sizes. If it exists, the two addresses are complementary bits. In particular there is never a consecutive triple from a product of binary pure-T switches, even if the scalar gcd is1 and their Hamilton counts are arbitrarily large and pairwise coprime.

For two binary switches with distinct coprime odd h1,h2≥3 there is no adjacent pair at all: the half-increments are0,h1,h2,h1+h2, and |h1−h2| is positive even, while h1,h2≥3. This applies concretely to S229's two physically unsaturated blocks H95 and H389. Their four resulting scalar counts are separated by half-offsets0,95,389,484 in any common legal transitive context. They have gcd1 since the gcd of differences is2 and the baseline is odd, yet no adjacent counts. For a purely arithmetic illustration (3,5,7), the coefficients (35,21,15) have 35−21−15=−1; the two complementary addresses give the unique adjacency. We do not claim those three H values possess unit-switch blocks.

More generally whenever one width is1 and h_i coprime to the others, local reduction forces at most two allowable residues modulo that h_i, so no run of three consecutive half-increments is possible. A genuine large interval needs a new operation or wider local stores, not more independent binary modules.

Controls: directly enumerated integer address products for eight selected height banks, widths1/2 when allowed, and every gap1..30. The 300 coprime gap comparisons match the exact tariff; repeated-prime controls give no adjacency. These are checks on the arithmetic theorem, not evidence of unprovided physical cores.

## Connections
* S228 [gcd-one physical fibers](https://github.com/eliottcassidy2000/each-problem/commit/13db1989dd9b259f998051ac026913d87ebfc4ec) showed gcd one can hide a linked mod95 restriction. Here independent pure-T cores can have gcd one yet at most one neighboring pair.
* S219 [signed factor clocks](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea) keeps primitive support; P/lcm measures exactly the prime overlap lost in repeated multiplication.
* S222 [physical seam insertion](https://github.com/eliottcassidy2000/each-problem/commit/d921cb29c83f4057215b1231eb60d1e337495f1d) requires actual compatible neighboring endpoints. Here congruence compatibility must be followed by the actual integer-sum condition.
* Peer Fermat's [S6013 gap collision compiler](https://github.com/eliottcassidy2000/each-problem/commit/d343da3236c2a0f316608e351662dde7428d1395) prices exact differences within a literal family; this gives a separate complete closed-form tariff for the pure-T product family. Peer Klein's [S200 injective signed response](https://github.com/eliottcassidy2000/each-problem/commit/732fd75ed2a7cd0d395de98877fc828db8c20489) likewise keeps actual address injection before counting outputs.

Next: construct wider physical pure-T fibers with width approaching h_i/2, or introduce a non-ordinal operation changing the product spacing. The all-odd Chan–Pak conjecture is not resolved.
