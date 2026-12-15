# Two motifs rule out an arbitrary periodic terminal collar

The [late odd-toll argument](https://github.com/eliottcassidy2000/each-problem/blob/771dd2af58dcda10929909834e1145aedbea2166/gilbreath/late-odd-toll-reverse-lucas-periodic-collar.md) uses a witness pair for *every* low bit of the terminal Lucas mask, then uses an isolated bit. In fact **the lowest bit alone suffices**: two adjacent ones and one 101 veto every periodic background, with no requirement on the higher bits of the mask. This upgrades [Fermat's exact-ranked 38-bit witness for entry into the final even plateau](https://github.com/eliottcassidy2000/math/blob/4a6e6fb9feee45cc76d2f78810424e78defbf5d6/research/gilbreath-ranked-lucas-penultimate-and-three-loss-certificate.md) to an odd-toll result.

## Arbitrary background, two local tests

Let a first failure on the odd-prime half-gap wall have odd height h≥3 and depth d, and let s be its last earlier wall 1. Let Q≥2 be dyadic. Write b_i for the half-gap bits and let x_i=b_i XOR b_(i+Q) at indices with i+Q<d. If the observed x contains both **11** and **101**, then the last s+1 top half-gap bits are **not Q-periodic**.

First, if s<Q then the [rightmost terminal collar](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-first-failure-terminal-collar.md) puts every entry of row Q in the cone at parity zero, except the very last entry at index d−Q. This contradicts any tested nonzero x before that index. Thus s≥Q. Suppose the terminal band is Q-periodic. Reverse the input b_(d−j) and subtract the periodic extension B of its first s+1 entries. The s-th XOR differences of B are zero because Q is dyadic and s≥Q. For the difference U from this extension, the first s+1 entries are zero; its reversed row s is (0,1,…,1). Therefore its formal series satisfies
```
(1+z)^s U(z)=z^(s+1)/(1+z) mod z^(d+1),
U_j=[s is a submask of j−1]  (1≤j≤d).
```
Period Q cancels the arbitrary background in the observed x, leaving
```
x_i = W(d−i−1) XOR W(d−i−1−Q),
W(v) = [s is a submask of v].
```
If s is **odd**, both arguments have the same parity (Q is even), and W is zero at even arguments. Hence x cannot contain adjacent ones. If s is **even**, W ignores the lowest bit; W(2v)=W(2v+1). The two terms therefore agree in adjacent pairs with the **same alignment**, and their XOR does too. Such a paired word cannot contain 101, regardless of alignment. No other bit of s needs to be recovered. This argument accepts an arbitrary Q-periodic background, not just a constant or a pure Lucas word.

## What this forces on the actual integer ancestry

Follow the larger parent from the marked terminal cell of height h+1 in row s. If every sibling toll paid into rows Q+1,…,s were even, the ancestor at every one of those rows and at row Q would be even. Descend in its terminal cone: when the whole child row is even, neighboring parents agree in parity, and the known even marked parent pins their common parity to zero. At row Q all entries in the cone are then even. But row Q is exactly the difference of the top half-gap tape with its Q-shift, so the terminal band would be Q-periodic. The two motifs forbid this. Thus **some odd toll is paid into a row strictly after Q and no later than s**, *before* the mandatory final payment of one into row s+1. An early stabilized even plateau has no such odd toll, but the converse need not hold: a route may still have late payments without a late odd one.

For the actual primes, the [exact-ranked residue packet](https://github.com/eliottcassidy2000/math/blob/4a6e6fb9feee45cc76d2f78810424e78defbf5d6/research/gilbreath-ranked-lucas-penultimate-and-three-loss-certificate.md) at Q=2^38 reads
```
11111111001101
```
so 11 starts at 0 and 101 starts at 11. The terminal prime of the read, 7,877,263,558,973, is below [Odlyzko's independently verified wall cutoff](https://doi.org/10.1090/S0025-5718-1993-1182247-7). Therefore the test precedes any first failure; it does not require verifying new whole integer rows. Every prospective odd first failure, with **arbitrary total loss**, needs an **odd** sibling toll before the rightmost strip, and that toll enters a row **after 274,877,906,944**. This sharpens a restriction on mixed-parity routes; it does not exclude arbitrarily late odd tolls or settle even failures.

For reference, a packed Lucas calculation also checked the first 85 bits of every anchored row with index below 14,999,800, using half-gaps through prime 275,604,437. Each row contains adjacent 1s and mismatches on both pair alignments. This independently excludes the pure zero-collar template at those rows, but is dominated by the ranked witness for the all-future odd-toll statement. It is not used as a premise in the higher cutoff.
