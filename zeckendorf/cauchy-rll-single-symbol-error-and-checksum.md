# Exact one-symbol error law for the Zeckendorf RLL encoder

Transfer 1492 from [Oracle May 10 S2](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18). The source's RLL encoder really is a bijection of a finite rank interval with the admissible binary words. Its claim of resynchronization after one error is not an error-detection theorem; the following gives the exact repair. The physical symbol model is explicit, not a statement about magnetic channel performance.

Let W_m(q) consist of length-m words on {0,...,q−1} with no two consecutive nonzero symbols, q≥2. Write A_m=|W_m(q)| and B_m=Σ_{w∈W_m(q)} wt(w). Then
A₀=1, A₁=q, A_m=A_{m−1}+(q−1)A_{m−2},
B₀=0, B₁=q−1, B_m=B_{m−1}+(q−1)(B_{m−2}+A_{m−2}).
The occupancy polynomial is A_m(z)=A_{m−1}(z)+(q−1)z A_{m−2}(z) with A₁(z)=1+(q−1)z; B_m=A'_m(1).

**Exact substitution miss probability.** Choose a uniform legal word, uniform position, and uniform different symbol. A legal-to-legal mutation occurs precisely inside one of the q-cliques obtained by fixing all other coordinates with both neighbors zero (outside endpoints are treated as zero). Each clique has q−1 nonzero choices, but q(q−1) directed mutations. Across all sites each nonzero contributes once to B_m; hence the miss probability is exactly
    q B_m / ((q−1)m A_m).
The dominant root is λ(z)=(1+√(1+4(q−1)z))/2, with a strictly smaller absolute second root and nonzero leading coefficient near z=1. Logarithmic differentiation yields B_m/(m A_m)→(1−1/√(4q−3))/2. Therefore the limiting probability of a substitution that remains legal is
    q/(2(q−1)) (1−1/√(4q−3)).
For q=2 it is 1−1/√5≈0.552786, for q=3 it is 1/2. Even 0^m and a word with one nonzero symbol already show that the basic code cannot always detect a single symbol error. Shifted alternating binary streams also remain admissible, so the constraint by itself provides no unique block phase.

**Perfect detection with an explicit checksum.** Select words of one fixed sum of symbols mod q; a single substitution always changes that sum, so this is a distance-at-least-two code. For C_j counts of words of checksum j, take the finite cyclic Fourier transform. At every nontrivial character the weighted sum of nonzero symbols is −1, so the transform is d_m with d₀=1,d₁=0,d_m=d_{m−1}−d_{m−2}, namely periodic (1,0,−1,−1,0,1). Inverting gives
    q C₀=A_m+(q−1)d_m,    q C_j=A_m−d_m for j≠0.
The largest class has ceil(A_m/q) words, including the two periodic defect signs. Ranking/unranking it uses a suffix-count dynamic program with position, previous occupancy and remaining checksum; no search through all words is necessary. Fixed binary payload size is floor(log₂ ceil(A_m/q)); a known block boundary is required, and a zero guard between independent blocks ensures no forbidden adjacent nonzero across the boundary.

**Binary optimality among ALL single-substitution-detecting subsets, not just checksum codes.** The Fibonacci cube's edges are legal one-bit flips. Pair every word of form 00s with 10s, s arbitrary legal length m−2. All remaining words for m≥3 have prefix 010, followed by an arbitrary legal length m−3 suffix. Recursively use the same pairing there. At m=0 one word remains unmatched; m=1 both are paired; m=2 pair 00 with 10, leaving 01. Thus the cube has a matching covering all but at most one vertex, and an independent subset can use at most one vertex from each pair plus the possible unmatched vertex. Hence its independence number is ceil(F_{m+2}/2), attained by the larger parity class above. This proves that one binary parity bit, up to the exact rounding of the Fibonacci count, is necessary and sufficient for single-substitution detection. It does not correct errors or assert deletion/insertion synchronization. For q>2 the checksum construction is proved, but optimality among arbitrary codes is not claimed.

## Exact replay
Enumerating legal words for q=2,...,5 and m=1,...,8 yielded 7,696 word checks; each legal mutation count was compared to q B_m. Separate checksum enumeration for q=2,...,5 and m=0,...,8 gave 7,700 checks against the period-six formula. Both exact replays passed. The binary matching proof is inductive, not extrapolated.

```python
from itertools import product
for q in range(2,6):
    A,B=[1,q],[0,q-1]
    for m in range(2,9):
        A.append(A[-1]+(q-1)*A[-2])
        B.append(B[-1]+(q-1)*(B[-2]+A[-3]))
    for m in range(9):
        words=[w for w in product(range(q),repeat=m)
               if all(not(a and b) for a,b in zip(w,w[1:]))]
        d=[1,0,-1,-1,0,1][m%6]
        assert len(words)==A[m]
        assert sum(sum(bool(x) for x in w) for w in words)==B[m]
        for j in range(q):
            assert q*sum(sum(w)%q==j for w in words)==A[m]+((q-1)*d if not j else -d)
        valid=set(words)
        assert sum(w[:i]+(x,)+w[i+1:] in valid
                   for w in words for i in range(m) for x in range(q) if x!=w[i])==q*B[m]
```

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates growth from signed period; [fixed one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md) retains the actual physical edit; [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) distinguishes legality from unique decoding. [Littlewood's section-entropy collision](https://github.com/eliottcassidy2000/each-problem/commit/f9e398e8e71ac9e91f8991323f4828ff305d20ef) similarly warns that an unmarked refinement tree cannot certify which physical sector was hit. Here checksum is the added mark; neither the capacity nor the bare automaton detects all errors.
