# S64 transfer 443 — scale-eight obstruction already lives in parity; universal bank needs ten words

Source: [historical S64](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5671-L5720), [THM-963 full scale-eight proof](https://github.com/eliottcassidy2000/math/blob/6f196985853a9e0ad5efcee305caf9fa1edefd12/01-canon/theorems/THM-963-scale-eight-hamming-six-k33-owner-nerve-obstruction.md). S64 closes scales seven and eight by distinct mechanisms. We transfer the scale-eight terminal obstruction (the recurring 64 signed-doubling supports, all effective orders eight). Its finite completeness reduction remains the archived certificate. Here the terminal K3,3 obstruction and intersection sizes acquire a hand proof at binary parity level, and the fixed universal observer has an exact new cost. Not an unrestricted LRC proof or a new Lean kernel check.

## 1. Untwist the signs, keep the boundary

Let a_i be the signed-doubling edge bits, xor a_i=1. Encode the odd unit e_i=2x_i+1 with x_i∈Z/4. Write R(x)=3−x and t_i=xor_{0≤j<i} a_j. Extend a,x periodically, so t_(i+6)=t_i xor1. Define y_i=R^{t_i}(x_i). Then y_(i+6)=R(y_i); the twist was not erased.

The four even-sheet symbols in THM-963 are the four functions 1−x,1−x,x,3−x of x_i,...,x_(i+3), each reflected by the corresponding signed prefix. All those functions commute with R. Therefore every owner test is equivalent to

    {1−y_i, 1−y_(i+1), y_(i+2), 3−y_(i+3)} = Z/4,
    parity(y_(i+2)) != parity(y_(i+4)).

The common output reflection R^{t_i} disappears from both tests. Put p_i=parity(y_i), with p_(i+6)=1−p_i. The necessary parity conditions on one owner are precisely

    p_i+p_(i+1)−p_(i+2)+p_(i+3)=1,     p_(i+4)=1−p_(i+2).

## 2. Direct binary contradiction for distance two

Suppose owners 0 and 2 are both parity-compatible. The odd-sheet constraints give p4=1−p2 and p4!=p6=1−p0, hence p4=p0=1−p2. Owner 0's even condition gives p1+p3=2p2, so p1=p3=p2. The owner 2 even condition is now

    3p2+p5=2.

This is impossible for binary p2,p5. Thus **distance-two incompatibility is already present after reducing all unit digits to parity**. The proof works for every sign word by the exact twist gauge, with no four-digit truth table. Any three owners contain two of the same parity, so the global common-sheet obstruction follows immediately on the archived 64 supports. This does not identify the unit words or prove the earlier completeness reduction.

The local parity family has 12 words. For owner 0, selecting p2 freely, p0+p1+p3=1+p2 has three solutions, p4 is prescribed, and p5 free. Adjacent compatible owners 0,1 have just two parity vectors, 100011 and its bitwise complement. Antipodal 0,3 have four: 010011,011101 and their complements. These listings follow by substitution into the two equations above; for a direct finite verification only 64 parity words are needed.

## 3. Lift counts without a 4^6 search

For a parity-compatible word write y_j=p_j+2h_j, high bits h_j binary. The high bits of the four even symbols are h_i,h_(i+1),h_(i+2),1−h_(i+3), using h_(j+6)=1−h_j. Each same-parity pair of even symbols must have opposite high bits: the all-different condition is precisely two XOR edges on a matching. Thus every single owner has 12*2^4=192 witnesses.

For adjacent owners, the parity vector 100011 yields matchings {02,13} and {12,34}; their union is a five-site path and one isolated vertex. Its four independent XOR rows leave four high-bit words. Complement has the same matching. Therefore the adjacent intersection has 2*4=8 words.

For the antipodal representative 010011 the matchings are {03,12} and {35,40}; for 011101 they are {02,13} and {30,45}. Both unions have a three-edge path plus a disjoint edge. Thus each parity word has four lifts, giving 4*4=16. Complements again preserve the pairs. These are exactly the archived K3,3 pair weights, now explained by forests of actual digit-pair constraints.

There are no triple intersections. Hence 96 words cover two owners, 960 one, 3040 none. For fixed sign data the least number of unit words to cover all six owners is 3. An optimum three-word bank chooses a perfect matching of K3,3; the edge weights are 8 times the matrix J+I, with antipodal matching on I. The number of such banks is its permanent, 8^3*16=8192. Modulo global reflection x→R(x), each pair has half as many choices and the count is 1024. This counts a bank of mutually different words, not a single feasible common-sheet word.

## 4. A sign-blind bank has exact cost ten (already at parity level)

Ask for a fixed bank of six-digit x words in cyclic-position coordinates, chosen before the sign word a is known, such that every owner for every sign word can find at least one successful word in the bank. The sign word does not have to be the same for different requests, but is held fixed for each actual owner test. This is the natural next version of [scale-six universal four-word bank](https://github.com/eliottcassidy2000/each-problem/commit/7c5d2d7fafa136d2445df0d7633d55d973dff5ff).

There are 96 local challenges: six owners times sixteen possibilities for the four signed-prefix bits s1,...,s4. All sixteen are actually attained by odd a, since four consecutive edges can be chosen from these prefixes and the two remaining bits can enforce odd closure. Each six-digit x gives one 96-bit contact mask. At parity level there are 32 distinct contact masks (global complement pairs), each of cardinality 18; at full order eight there are 880 nonempty distinct masks, with cardinalities 4 (624), 6 (192), 12 (64). Both size and contacts matter.

The exact minimum bank size is **ten** at parity level, and also ten for full order-eight words. The lower bound is certified by the smaller binary bank: no union of nine of its 32 masks is full. The following deterministic search is complete: choose an uncovered challenge, branch over all masks covering it, and discard a branch only if the maximum contact capacity of the remaining masks (18 each) cannot cover the leftover. It uses integer bitsets, not an LP solver or tolerance.

```python
from itertools import product
from functools import lru_cache
def parity_good(p,i,s):
    u=[p[(i+j)%6] for j in range(5)]
    q=[1-u[0],1-u[1],u[2],1-u[3]]
    for j in range(1,4):q[j]^=(s>>(j-1))&1
    return sum(q)==2 and (u[2]^((s>>1)&1))!=(u[4]^((s>>3)&1))
R={sum(1<<(16*i+s) for i in range(6) for s in range(16)
       if parity_good(p,i,s)):p for p in product(range(2),repeat=6)}
assert len(R)==32 and all(m.bit_count()==18 for m in R)
bybit=[[m for m in R if m>>j&1] for j in range(96)]
full=(1<<96)-1
calls=0
@lru_cache(None)
def cover(U,k):
    global calls
    calls+=1
    if not U:return ()
    n=U.bit_count()
    if n>18*k or k==0:return None
    need=n-18*(k-1)
    opts=min(([m for m in bybit[j] if (m&U).bit_count()>=need]
             for j in range(96) if U>>j&1),key=len)
    for m in sorted(opts,key=lambda m:(m&U).bit_count(),reverse=True):
        z=cover(U&~m,k-1)
        if z is not None:return (m,)+z
    return None
assert cover(full,9) is None and calls==394252
```

For the matching upper bound the following ten words work at full order八:

    (0,1,3,1,0,1), (0,1,0,1,3,1), (0,3,0,3,0,3),
    (0,1,3,1,3,2), (0,1,3,2,0,2), (0,0,0,3,3,3),
    (0,2,3,2,3,2), (0,3,3,3,0,0), (0,0,3,3,3,0),
    (0,2,0,1,3,2).

Their union of full masks is all 96 challenges. Independent literal arithmetic verification: for each of 12 starting labels v0, 32 odd sign words, each of six owners, and each of these ten words, calculate the CRT representative u≡8v_j mod13, u≡2x_j+1 mod8. OR the eight-bit masks with condition −8<centered(u(v_i^{-1}+13s) mod104)≤8. Every owner for every sign cycle was covered, a total of 23,040 literal owner checks across the 64 distinct supports and all rotations. In particular this is a genuine universal *multiword* bank for the stated observer problem, not a construction supplying a single shared word.

The 10-vs-4 change from scale six to eight is not simply proportional to the alphabet size. For known sign data the bank size remains three; unknown sign data changes optical information requirements.

## Archive crosslinks and frontiers

- [Six-bit tiling seam](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_64_tilings_27_paley_four_vertex_catalan_dictionary_20261212.md), from [marked binary halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/archive-notes.md), keeps named marked roots before quotienting. Here the global reflection quotient halves words but does not remove the six-cycle twist.
- [Three-page triangle core](https://github.com/eliottcassidy2000/math/blob/95c3efcbc81cbb4c01e9ab8dbe70942cd303da24/research/lagrange_erdos151_three_page_triangle_core_20261212.md), from the [six atlas](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md), shows how physical incidence can force a local obstruction. The binary contradiction above is a same-owner pair condition, not merely a triangle in a completed comparison graph.
- [Projective quadratic switching recognition](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md), [icosahedral chart](https://github.com/eliottcassidy2000/math/commit/e4301dff8140d3547689564475b3523b0880c558): remove a gauge locally while preserving the actual return sign. Here the twist y_(i+6)=R(y_i) is essential.
- [Peer's strong-five regular tournament frame and crown](https://github.com/eliottcassidy2000/each-problem/commit/6e0dddee97fc96d6892113fee0dc86bf6da37ad3) gives a literal K6,6 minus matching from a different physical quotient. The present K3,3 is instead the owner compatibility graph, with multiplicities that arise from digit-pair forests.

Next: the gap between adaptive sign-specific three-word covers and universal ten-word banks motivates conditioning the bank on a small sign register, then pricing an actual modular repair. Scale-eight parity disjointness does not transfer automatically to scale seven, nine or other alphabets; derive those literal grammars independently.
