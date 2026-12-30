# The mod-32 odd-card fault law has a universal quartic term

Extend the [mod-16 cubic law](https://github.com/eliottcassidy2000/each-problem/commit/4ff45314344c7f4ab053ed157f62bbd0c82bae54), with formal parity-preserving report perturbations 2a_B on named odd cards of an even parent V. Write c(S) for the number of directed spanning cycles modulo rotation for odd |S|>=3, zero otherwise, and H(S) for the true Hamilton path count with H(empty)=1. For each unordered collection J of j pairwise disjoint fault supports let R be their complement. Its contribution modulo 32 is 2^j (product_(B in J) a_B) g_j(R); sum over j=1,2,3,4. There are no higher terms. The following explicit coefficients suffice:
```
g_1(R) = 1[|R|=1]+2c(R)−2[|R|=3]
         −4 sum_(S⊂R, |R\\S|=2) c(S)
         −8 sum_({S,T} disjoint, |R\\(S∪T)|=1) c(S)c(T)   mod 16
g_2(R) = H(R)+2|R|                                        mod 8
g_3(R) = 1[|R|=1]+2c(R)+2[|R|=3]                        mod 4
g_4(R) = 1                                               mod 2.
```
The cycle-pair sum is over unordered pairs and only nonzero c values contribute. In particular there is no extra labeled support detector for four faults beyond their pairwise disjointness. The new cycle-pair mark occurs in the **linear** rule.

Proof: in the squarefree ring the [Grinberg–Stanley odd-cycle formula](https://arxiv.org/abs/2307.05569) gives the earlier P=Σx_i+2Σc(S)x_S and O=sinh P. The decoder is f(O)=sqrt(1+O²). For a set of j faults the factorial cancels against the j! orders of its distinct monomials; overlap kills the term. One needs [x_R] f^(j)(O) modulo 2^(5−j).

1. f'(O)=tanh P. Its odd exponential derivative coefficients beyond index 3 vanish modulo 16 by tanh'=1−tanh²: index 5 is 16 and index 7 is −272; in each later recurrence at least one factor already has index >=5. Thus only one- and three-block partitions contribute. Each nontrivial cycle block carries 2c; the case of two such blocks and exactly one singleton gives the new −8 term, and three such blocks vanish.
2. f''(O)=sech³ P. The even exponential coefficients of cosh³ at index n=2k are (9^k+3)/4≡1+n mod 8. Their inverse sequence modulo 8 has even coefficients 1+2n. To check, at even n>=4 the binomial convolution is 2^(n−2)(n²+2n+2), using sums of 1,i,i² over even i; n=2 is 3+5=8, n=0 gives 1. After substitution into P, every partition with at least one nonsingleton block agrees modulo 8 with its exp(P) weight (the derivative index is even, so its change is a multiple of 4 and the block weights are even). The all-singleton term changes by exactly 2|R|.
3. f'''(O)=−3 tanh P sech⁴ P. All positive-degree even exponential coefficients of cosh⁴ vanish modulo 4, via cosh⁴=(cosh(4P)+4cosh(2P)+3)/8 as an identity of formal series; hence sech⁴ equals 1 modulo 4 in the exponential coefficient ring. Also −3≡1 mod 4. The same tanh truncation now leaves only the stated terms.
4. f''''(O)=−3 sech⁷P+12 sinh²(P)sech⁷P. Modulo 2, cosh P has square 1 in the squarefree ring (constant 1, all nonconstant monomials square to zero). Thus sech⁷P≡cosh P. For even R every true H(R) is odd, including the empty card. This proves g_4.

Independent exact replay on 200 generated boards of orders 4,6,8,10: Hamilton subset DP, anchored cycle DP, and a division-free even reconstruction on corrupted odd counts. The selected banks included 6,086 single, 13,218 pair, 6,291 triple and 1,156 quartic disjoint terms. This is a decoder law, not a physical tournament realization theorem.
