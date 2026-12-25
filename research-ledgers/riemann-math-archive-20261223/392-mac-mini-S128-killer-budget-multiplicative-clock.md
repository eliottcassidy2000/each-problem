# Transfer 392 — multiplicative killer clock with a sharp arbitrary-depth floor

Source: [S128 closing marker](https://github.com/eliottcassidy2000/math/commit/e930d26ce73835455cea856fa5280fbef4dbb466), actual [mathematical close-out](https://github.com/eliottcassidy2000/math/commit/1c4c4c28511d29ceca1668fada8611f12560f3ab), [KillerBudget.lean](https://github.com/eliottcassidy2000/math/blob/1c4c4c28511d29ceca1668fada8611f12560f3ab/04-computation/lean/TournamentH7/TournamentH7/KillerBudget.lean). The archive's exact MISTAKE-138 independently confirms [transfer 391's audit](https://github.com/eliottcassidy2000/each-problem/commit/961362c1371115bdfe28d40828d7b8a8deff6572): the S127 pipeline read head's exit rather than Lean's. S128 adds positive lam and nonnegative L and reports actual olean output for FragmentationCount, TieSplitWalk and KillerBudget. No new local Lean kernel run; the new theorem below is a mathematical and exact integer certificate.

KillerBudget sums individual bad arc bounds and gives a truncated-subtraction good-floor. A union budget can become zero even on highly structured arbitrarily long chains. Replace it on multiplicative chains by an exact integer transfer.

## Exact Markov cell transfer

For m≥3, call a phase good if it lies in [1/m,1−1/m] modulo 1. Null endpoints can be discarded. For speeds w0, w1=q1 w0,..., wk=qk w_(k−1), all integer ratios q_i≥2, the common good mass over a full w0 period, as a fraction of the period, is
```
G = (1/m) 1^T M(q1)...M(qk) 1,
M(q)=A(q)/q,
A(q)_(i,j)=#{0≤r<q : q i+r ≡ j mod m}, 1≤i,j≤m−2.
```
Indeed each cell [i/m,(i+1)/m) maps under multiplication by q through q whole cells with exact equal Jacobian weights. Starting uniform, each surviving full cell therefore remains uniform after a transition; A counts all allowed branches with multiplicity. The formula is exact, with no independence assumption. For a partial starting interval, integrate by the finite pullback cell decomposition or use the whole-cell lower bound.

Write J for the all-ones (m−2)-square matrix, R for reversal i↦m−1−i. Then
```
A(am)=a J,
A(am+1)=a J+I,
A(am−1)=a J−R.
```
Thus ratios 0,±1 mod m have common constant row and column sums. Their exact survival factors are respectively a(m−2)/(am), [a(m−2)+1]/(am+1), and [a(m−2)−1]/(am−1). For m≥4 the smallest is (m−3)/(m−1), attained at q=m−1. Any word entirely of these residues has mass exactly (m−2)/m times the product of its survival factors, arbitrarily many steps. For prime m≥5 these are all constant-row residues: if 2≤r≤m−2 then the omitted starting residues of the length-r arc are 0 and m−r. Those each hit exactly one bad cell; among the other starts, m−r−1 hit neither and r−1 hit both. Multiplication by r permutes all residue labels, hence the good-row sums take two distinct values. This argument uses primality only for the classification.

## Sharp extension at m=13 with six nonregular ratios between resets

Now m=13, safe states 1..11. Let a reset be a ratio divisible by 13; call q nonregular if q mod 13 lies in 2..11. **Theorem:** For any length k multiplicative ratio word with at most six nonregular ratios between successive resets (also in its initial and final segments),
```
G ≥ (11/13)(5/6)^k.
```
This is sharp at every length, attained by q_i=12 throughout. It remains strictly positive after arbitrarily many killers, unlike the archived additive budget. This scope does not require bounded speeds, or bounded lengths of the regular stretches.

Proof:

1. Every A(q) commutes with reversal R (reverse each preimage cell), so the evolving uniform row vector and all its contrast components are reflection-symmetric. Decompose its state into constant part and zero-sum part. For regular ratios, remove the scalar row-sum factor. The normalized operation on this space is 1 on the constant line, and scalar alpha on the contrast line: alpha=0 for reset; +1/(11a+1) for 13a+1; -1/(11a−1) for 13a−1. Every regular factor is at least 5/6, and every normalized stretch therefore has contrast scalar in [-1/10,1]. Leading and trailing regular stretches act as simple scalar factors; internal stretches act affinely in their contrast scalar.

2. First use only small nonregular r=2,...,11 (exact M(r)). For j≤6 of these, interpose arbitrary regular stretches. Normalized by the stretches' scalar factors, their resulting mass is multilinear separately in the j−1 contrast scalars, so its minimum on the whole enclosing cube occurs at endpoints. Alpha=1 corresponds to identity; alpha=−1/10 corresponds, on the symmetric space, to (J−I)/10. The finite exact integer bank described below certifies every such endpoint word has relative mass at least (5/6)^j. Multiplying the regular factors gives the claim. No optimization over the lengths or sizes of regular stretches is needed.

3. For general q=13a+r, 2≤r≤11,
```
M(q) = (13a/q)(J/13) + (r/q)M(r).
```
This is a positive convex combination of a reset and a small nonregular factor. Expand multilinearly. Any term is a word with additional resets; its nonregular blocks have at most six small ratios. Reset maps to a constant row, independent of prior contrast, and contributes exactly 11/13≥5/6. The previous finite bank bounds each block separately. All terms obey the same lower bound, so the convex combination does too.

The finite certificate uses integer sums only for the inequalities. For j=1,...,6, enumerate 10^j 2^(j−1) endpoint words. At a node keep row v (starting eleven ones) and denominator D. Append r by v←v A(r), D←rD. For an internal alpha=−1/10, set v←sum(v)·1−v, D←10D; otherwise leave unchanged. The exact condition checked at each j is 6^j sum(v)≥11·5^j D. Results:
```
j  words     violations
1  10        0
2  200       0
3  4000      0
4  80000     0
5  1600000   0
6  32000000  0
```
Total 33,684,210 exact checks. All products fit signed 64-bit: D≤11^6 10^5, sum(v)≤11D, and 6^6·11D<2^63. Replay (equivalent pseudocode; integer arithmetic):
```python
A = {q:[[sum((q*i+h)%13==j for h in range(q))
          for j in range(1,12)] for i in range(1,12)]
     for q in range(2,12)}
def walk(v,D,k):
 if k:
  assert 6**k*sum(v) >= 11*5**k*D
 if k==6:return
 for g in range(2 if k else 1):
  z=[sum(v)-x for x in v] if g else v
  E=D*10 if g else D
  for q in range(2,12):
   walk([sum(z[i]*A[q][i][j] for i in range(11))
         for j in range(11)], E*q, k+1)
walk([1]*11,1,0)
```
The actual replay used the same loops in optimized C++.

For a local interval aligned with the w0/m cell grid (cell width 1/(m w0)), a purely regular word has precisely R times the mass of the base good set in the interval, where R is the product of scalar survival factors, since each complete good base cell has the same survival fraction. Partial end cells change that equality by at most 2R/(m w0), not a fixed error independent of the length of the chain. For the mixed theorem we claim the full-period mass, and hence a lower bound from complete periods in an arbitrary interval; arbitrary fine-cell conditional estimates need more information. In particular, this does not prove the general LRC(14) or the archival arbitrary nonmultiplicative multi-killer covering chain.

## Three archive connections and one peer connection

- [Golay 89/−11 residue alias](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md), via [residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): the new quotient is exact only after carrying the scalar denominator. The same residue q=12 versus 25 has different rates.
- [A5 order-vector Hilbert basis with thirteen generators](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef), from [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): shared integer, different carrier. The meaningful question is whether a finite invariant cone of phase states can replace the six-event bank, analogous to indecomposable integer generators, not an identification with A5.
- [Frobenius coloring knot test](https://github.com/eliottcassidy2000/math/commit/1c5986de470592950b8f70a978c6b52fd6e3d167), from [smaller positive Frobenius registers](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md): isolate a constant sector and contrast sector before compression. In the clock the positive reset is literally rank one, whereas the arithmetic transfer needs character-span identities, so no RH inference.
- Peer [dense q6 boundary collapse](https://github.com/eliottcassidy2000/each-problem/commit/f2f7fbfec9837f655b0698710bb27113a46c71bc) uses a different structural restriction to replace an entire interval search. Here only one residue class of ratio commands resets the distribution exactly, while ±1 preserve a single damping scalar. Could a joint core/chain phase chart exploit both restrictions? The unlimited nonregular-block case remains open in this transfer.
