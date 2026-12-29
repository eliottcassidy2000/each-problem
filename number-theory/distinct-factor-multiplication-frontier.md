# Distinct-factor multiplication: exact 2→3 seed transition and special-target arities

**Status:** unconditional synchronous closure theorem and arithmetic atlas. Archive transfer 1613, [Codex S365b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59986-L59996). The source [natural mode graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/natural_mode_graph_s365.py) uses genuinely distinct parents. This analysis complements the [previous full target spectrum theorem](https://github.com/eliottcassidy2000/each-problem/commit/ab6658f2864561504893032d84b2f15773f67c5a). Independent audit passed.

## 1. Exact synchronous multiplicative frontier

Start from r distinct prime seeds. At each round adjoin all products of two distinct already available values, simultaneously. In exponent vectors, S_0={e_1,...,e_r}, S_{d+1}=S_d union {u+v:u,v∈S_d,u≠v}. Distinct refers to the numerical parents, not the factors internal to their product. This is a literal distinct-pair operation rule, not ordinary free monoid multiplication.

Every mixed-support smooth number is eventually reached, and the only one-coordinate vectors ever reached are the original seeds. Proof: a pure-support sum requires two pure-support parents in the same coordinate, impossible by induction; a mixed vector of total degree>2 can be reduced by subtracting a seed while preserving at least two occupied coordinates, then reconstructed from a mixed parent and a distinct seed. Total degree 2 is the sum of different seeds.

For two seeds, say 2 and 3, exact finite replay yields:
```
d       0  1  2  3  4   5    6
|S_d|   2  3  5 11 31 103  379
max |u| 1  2  3  6 11  22   43
```
At d=6 the top layer consists of (20,23),(21,22),(22,21),(23,20).

**Theorem** for d>=6:
    max(a+b)=43*2^(d−6),
    number of top vectors=3+2^(d−6).
The top layer has consecutive a coordinates, symmetric about half its total. At d=7 it has five, the first literal 4→5 top expansion in this stabilized recurrence. At d>=7 its a coordinates are 43*2^(d−7) ± the radius 1+2^(d−7), including all integers between.

Proof: since there are at least three top vectors, a distinct pair reaches twice the maximum. Such a sum must use two top vectors. Restricted pair sums of a consecutive integer interval [L,U] of length at least three are exactly [2L+1,2U−1]: each interior integer admits distinct summands (for even values use the two adjacent values about its midpoint). The resulting cardinality w'=2w−3. Start from the explicit four-element layer at d6 to obtain the formula. Consequently the asymptotic maximum-degree fraction of the unconstrained doubling capacity is exactly 43/64, not 1.

The maximal individual a coordinate instead equals 3*2^(d−3) for d>=3. At d3, max a=3 and its b coordinates are 1,2,3. The same restricted-sum argument keeps exactly three frontier vectors and doubles a, while the b interval becomes [2^(d−2)−1,2^(d−2)+1]. Thus a pure-coordinate maximum and total-degree maximum cost different amounts; neither is alone a complete membership test.

For r>=3 seeds the degree loss vanishes: max degree=2^d for every d. At least three top vectors persist, since the three pair sums of three different vectors are different. At exactly three seeds the top has exactly three vectors at all depths, given by
    ((2^d−(−1)^d)/3)*(1,1,1)+(−1)^d e_i, i=1,2,3.
Indeed the top-only pair sums send a triple x_i to S−x_i; the sum S of the three top vectors doubles every round. This gives exact alternating simplex orientation, with the count held fixed. The transition from two to three seeds restores the full norm, while retaining a finite three-site top. It is a precise distinct-parent counterpart of the archive's 3→5 themes, not a Moore graph or Collatz theorem.

### Exact finite replay
```python
S={(1,0),(0,1)}
from itertools import combinations
for d in range(7):
    M=max(a+b for a,b in S)
    U=max(a for a,b in S)
    top=sorted((a,b) for a,b in S if a+b==M)
    axis=sorted(b for a,b in S if a==U)
    print(d,len(S),M,top,U,axis)
    if d<6:
        S|={(a+c,b+e) for (a,b),(c,e) in combinations(S,2)}
assert len(S)==379 and top==[(20,23),(21,22),(22,21),(23,20)]
```
Finite replay through d6 uses no approximate logarithms or primality screening. Induction covers every later round; independent audit confirmed both.

## 2. Special numbers: exact product-sum arity atlas

Let z be common sum/product, C nonunit core, D=z−sum(C), K=D+|C|. All factorizations with at least two factors give a tuple, except no tuple exists at prime z. The archive requested {6,7,21,42,63,189}. Here is the exact ordered arity list:

| Target z | cores (in increasing K) | K |
|---:|---|---|
| 6 | (2,3) | 3 |
| 7 | none | none |
| 21 | (3,7) | 13 |
| 42 | (2,21); (3,14); (6,7); (2,3,7) | 21,27,31,33 |
| 63 | (3,21); (7,9); (3,3,7) | 41,49,53 |
| 189 | (3,63); (7,27); (9,21); (3,3,21); (3,7,9); (3,3,3,7) | 125,157,161,165,173,177 |

The two requested 27 and 125 echoes are now *arithmetically exact*: 27 is the arity of the core (3,14) at target 42; 125 is the first arity at target 189. In fact for z=7·3^h with h>=1 the least prime is 3, so the minimum nontrivial arity is
    Kmin(7·3^h)=14·3^(h−1)−1.
This gives 13,41,125,377,..., an affine ternary recurrence K_{h+1}=3K_h+2. It is distinct from the actual Hamilton path spectrum: 21 is a forbidden ordinary Chan–Pak height but has an arity-13 product-sum representative. The equality cannot identify the two spectra.

## 3. Archive and peer links

- [THM-2422 corrected dyadic summand closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2422-operation-fibres-summand-closure-and-twin-center-ancestry.md): additive parent depths are synchronous and distinct. In multiplication, replacing scalar values by exponent vectors yields a different frontier.
- [Self-product/Hurwitz 42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/self_product_s116j.py): the core (2,3,7) has the reciprocal one-defect identity rather than zero-padding arity 3; the latter actually requires 30 additive units.
- [Product graph/three fractal dimensions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/product-graph-sc-spine-fractal-dimensions.md) is a historical source for comparing recursive carriers, not a proof of its unrelated self-converse counts.
- Peer [binary endpoint response tariff](https://github.com/eliottcassidy2000/each-problem/commit/a03a9f69c980d58e7cec75ab39c7b341ef9c65ff) separates address from physical cost; the exponent frontier similarly distinguishes the number of attainable modes, total exponent cost, and one-coordinate cost. The 3-seed carrier restores the extremal total-degree norm, not arbitrary membership or response cancellation.

Open: a closed description of the full two-seed exponent region (not just its boundary slices), especially exact minimum depth of a specified mixed vector. No conclusion about other open conjectures follows from these finite and all-order carrier laws.
