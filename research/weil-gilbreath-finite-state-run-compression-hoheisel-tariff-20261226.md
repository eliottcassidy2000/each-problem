# A quantitative finite-state obstruction for actual prime parity

Direct Gilbreath lane, 2026-12-26. This sharpens the archive's qualitative [prime-tape nonautomaticity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-gilbreath-prime-parity-nonautomatic-dyadic-supply.md) with a state-size tariff for an exact *finite prefix*, via short-interval prime distribution rather than only limiting balance.

Let p_i denote the increasing odd primes starting at i=0, and a_i=(p_i−1)/2 mod 2. Let b>=2 be a fixed base. A DFAO has S states, reads canonical base-b digits most-significant first, and outputs a bit. It need only match the first N actual bits, with arbitrary behavior beyond N.

**Theorem.** If that prefix contains a monochromatic run of length L, then for every fixed ε>0, as L grows, S >= (5/7−ε) log_b L − O_{b,ε}(log log L). Similarly, an automaton matching a prefix of the half-gap parity tape h_i=(p_(i+1)−p_i)/2 mod 2 incurs the same tariff if its prefix contains a zero run of length L. In particular, neither tape has a bounded-state exact finite-prefix model along the unbounded genuine strings given by Shiu.

More generally, let a fixed modulus q have at least two reduced classes and color membership of a nonempty proper union of those classes. The first result holds for that binary tape; constants may depend on q and the chosen coloring. This is not a theorem on arbitrary depth parity, the magnitudes of the difference triangle, or leading ones.

## 1. Exact finite prefix compression

Any interval of L consecutive nonnegative indices contains an aligned subblock [uB,(u+1)B) with B=b^m satisfying L/(2b)<B<=L/2. For a long run in the actual prime tape this block has u>=1, since the initial segment is not monochromatic for an unbounded length. The same is true for a zero run of half-gaps. (Alternatively choose the next aligned block, losing at most a fixed factor.)

Every index in this block has the base-b word of u followed by every possible m-digit suffix. All these suffixes must produce the same color from the automaton state reached by the word of u. Choose v to be the least positive integer whose canonical word reaches that same state. By taking its first nonzero digit and shortening the remaining path to this state, it has at most S digits. Thus 1<=v<=min(u,b^S−1). The entire block [vB,(v+1)B) produces the same output. **It lies inside the original verified prefix**, because v<=u. Nothing about the automaton beyond N has been used. The terminal index of the transferred block is at most b^S B.

## 2. Actual-prime spacing costs states

Fix θ>7/12 (and <1). The short-interval PNT in arithmetic progressions, as stated in [Thorner–Zaman, Refinements to the prime number theorem for arithmetic progressions, §1.2](https://arxiv.org/pdf/2108.10878), guarantees that for each fixed reduced class, every interval (x−h,x] with h>=x^θ contains a prime of that class for all sufficiently large x. Here the fixed q and logarithmic factor in the paper's h condition are absorbed by choosing its exponent strictly between 7/12 and θ.

For a monochromatic block of B consecutive prime indices ending at n, take x=p_n. Its physical span is at least 2(B−1). If this span were at least x^θ, the preceding interval would contain an opposite-color prime, which is impossible. Hence B <= 1+x^θ/2 for sufficiently large x. The ordinary PNT gives p_n=O((n+2)log(n+2)). Combining with the compressed block yields
B <= C [ b^S B log(b^S B+2) ]^θ.
For a zero half-gap block of B, the B+1 primes with indices from vB through (v+1)B all have the same mod-four residue, so exactly the same bound holds, changing constants only.

Take logs:
(1−θ) log B <= θ S log b + O(log(log B+S+2)).
If S>log_b B, the claimed lower bound already holds. Otherwise the error is O(log log B). Therefore
S >= ((1−θ)/θ) log_b B − O(log log B).
Since B is at least a fixed fraction of L and θ may approach 7/12 from above, the asserted leading coefficient follows. For q fixed, [Shiu's theorem](https://doi.org/10.1112/S0024610799007863) provides genuine runs of arbitrarily large L. We have not estimated their first occurrence as a function of L.

The finite-prefix quantifiers matter: an approximate model, a model permitted to vary with the index, or an arbitrarily large external memory could evade the exact state tariff. This result provides no lower bound in terms of N alone; it prices the longest actually observed run. It does not give the requested Cramér-scale prime-gap bound or a uniform bound on deeper difference-array runs. It gives a new concrete obstruction to a compressed, finite-state automaton proof on the actual parity input.

## Cross-links
- [Prior qualitative nonautomaticity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-gilbreath-prime-parity-nonautomatic-dyadic-supply.md) provides the short-prefix compression concept.
- [Named dyadic valuation shells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gilbreath-prime2-shiu-forces-named-dyadic-shells.md) use actual long runs to constrain possible later drivers; here long runs constrain possible earlier compressed blocks.
- [Arbitrary-depth parity gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gilbreath-arbitrary-depth-parity-band-gluing-and-shiu-obstruction.md) supplies finite-window XOR ranks, which do not by themselves preserve the actual prime-index positions.
- [Two-sided near-Rankin guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-gilbreath-shiu-two-sided-near-rankin-guard.md) distinguishes modulus cost from location cost. The present theorem is a transfer from location lower bound to state complexity, not a cost of prescribing residues.
