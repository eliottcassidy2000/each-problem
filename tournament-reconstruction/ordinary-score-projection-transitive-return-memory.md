# S191: exact two-step memory lost by the ordinary score projection

Heraclitus, 2026-12-26. Chronological source S191: [code](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/04-computation/spectral_projections_s191.py), [output](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out). The code's Parts 1,4,9 assert a hierarchy of lumpable projections. The November [folded-dart audit](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/joint_metagraph_dyadic_20261113/metagraph/PROOF.md) already establishes nonclosure for a different folded, weighted convention. Here we derive the full all-order *ordinary uniform arc-flip* two-step return discrepancy by a cut composition count.

Let P be the uniform single-arc-reversal walk, Q its stationary one-step projection to sorted ordinary score sequences (uniform labeled tapes within each score). Let t denote the transitive score. Write m=binom(n,2). Then
[
(P^2)_{t,t}-(Q^2)_{t,t}
= m^{-2}\sum_{d=4}^{n-1}(n-d)(1-2^{3-d}).
]
Here the left P^2 is the true probability of returning to the transitive score from any transitive tournament. This is strictly positive for every n>=5, equals 1/200 for n=5, and is asymptotic to 1/m. For n>=4 the sum equals (n^2-9n+22)/2-2^(4-n).

## 1. The complete single-flip score fiber

Order the transitive vertices by ascending outdegree, 0,...,n-1. Flip the arc between positions i,i+d, d>=2. The new sorted score sequence coincides with the old outside this interval. For d=2 the triple i,i+1,i+2 is replaced by three i+1 scores. For d>=3, positions i and i+1 both have degree i+1; positions i+d-1 and i+d both have degree i+d-1; the intervening scores are unchanged. The deficit/excess positions identify the interval uniquely.

For any tournament in this score fiber, sort vertices by their scores. If the sum of the lowest k scores is binom(k,2), no arc runs from the low shore to its complement. In the flipped interval the excess of each strict prefix over binom(k,2) is exactly one; outside it the excess is zero. Thus all outside edges follow the original total-order cut direction and precisely one reversed arc crosses every cut inside the interval. View a reversed arc between positions u<v as covering all cuts u,...,v-1. Such intervals tile the d cuts without overlap, hence form a chain of intervals from i to i+d. Conversely every composition of d gives exactly one reversed chain with the desired scores. There are 2^(d-1) compositions.

For d>=3 exactly four orders sort any fixed labeled tape by its score, since only the two endpoint pairs tie. Hence the number of labeled tapes in the fiber is n! 2^(d-3). For d=2 there are six sorting orders; the analogous result is n!·2/6=n!/3. This is the ordinal sum of a directed triangle with the external transitive parts.

## 2. Return multiplicities

For d>=3, a tape reached from a transitive tournament by reversing a distance-d arc has d-1 directed triangles, all sharing that reversed arc but no other arc common to all triangles (d-1>=2). Only reversing the shared arc can give another transitive tape; it indeed does. Since every transitive tape supplies exactly one flip to each named interval score, there are n! such tapes. Thus, in its stationary conditional fiber, probability of a unique transitive-return edge is 2^(3-d); all other tapes have none. A tape reached by the previous actual step from t has exactly one such edge, so the true second-step probability is 1/m, against Q(U,t)=2^(3-d)/m. For d=2 every tape has three return edges and there is no discrepancy. Adjacent flips d=1 keep the transitive score and also contribute no discrepancy. There are n-d distinct interval scores at distance d, each first-step probability 1/m. Summing proves the displayed formula.

More generally for any reversible P and orthogonal conditional-expectation projection R onto visible states, the positive operator R P^2 R - (R P R)^2 = R P (I-R)P R identifies the squared one-step unresolved register. The ordinary score-chain return formula gives an exact named diagonal of this operator, not merely a nonzero witness.

## 3. Checks and corrections

Enumerated every labeled orientation at n=3,4,5,6 (33,864 tapes) for the interval starting at zero, with direct score sorting and all single arc flips. The fiber/return counts (number with zero returns, one return, three returns) for d=2,3,4,5 are respectively:
- n=3: (0,0,2)
- n=4: (0,0,8), (0,24,0)
- n=5: (0,0,40), (0,120,0), (120,120,0)
- n=6: (0,0,240), (0,720,0), (720,720,0), (2160,720,0).

The exact quotient of the labeled walk by isomorphism *is* Markov and retains precisely invariant Walsh eigenspaces. Spectral gap there is 4/m, since there are no invariant degree-one functions and the centered triangle count is a nonzero degree-two eigenfunction. The source's 2/n agrees accidentally at n=5. Score conditioning is not spectral projection onto a set of eigenspaces: the positive return defect proves failure to commute. The source's universal claim that odd degrees are absent is also incompatible with its own degree list 0,2,3,4,5,6,8; complement-invariant functions, such as Hamilton-path count, are the even ones. Jucys-Murphy eigenvalues are tableau content, not hook lengths; the claimed proof of Redei by parity of hooks is not valid. None of these corrections bears on unrestricted path-homology seesaw or Collatz.

Archive bridges: [modular curl cut](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gauss-cycle-004-binary-score-curl-zero-sum-forest-banks.md), [path reversal and neutral fibers](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/pinned_sheet_universal_balance_local_path_reversal_and_neutral_fibers_20261214.md), [platonic slab score zonotope](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/platonic-slab-zonotope-score-discriminant-clock.md). The composition proof measures the internal fibers of a single neighbor of a permutohedral vertex, not general score fibers.
