# Sharp signed overflow tariff in the GLn diagonal expansion

Pinned source pass: complete modules at 9924a353b78b2920c20fdf585ae0e302d6206451 (actual source, not a Lean rebuild):
- [Diagonalization/SplittingLevel.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Diagonalization/SplittingLevel.lean) (191 lines).
- [DiagonalArgument/Expansion.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Expansion.lean) (103 lines).
- [Expansion/HeavyUseCount.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Expansion/HeavyUseCount.lean) (145 lines).
- [DiagonalArgument/ExpansionStep.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/ExpansionStep.lean) (245 lines).
- [ExpansionStep/DroppedParts.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/ExpansionStep/DroppedParts.lean) (138 lines).

SplittingLevel constructs bounded larger value menus, crossing and routing tables. Expansion/HeavyUseCount retains the pair of true/false counts and proves weighted sum conservation. Expansion composes products and under-sums, and ExpansionStep splits the omitted states into excessive false (small real error) and excessive true with false count allowed (integral modulo the pole). DroppedParts.abs_sum_many_false_le bounds the first by 4^u 2^(-e sigma). Here is a sharp replacement under exactly the scalar hypotheses of that lemma.

Let a_i=sum_t g_i(t), b_i=g_i(false), with |a_i|<=1 and |b_i|<=eps_i. The false overflow over u sites is
```
E= sum_{|S|>sigma} prod_{i in S} b_i prod_{i not in S}(a_i-b_i).
```
The source's sum_by_E identifies this expression after forgetting the other two states. Expand by the literal subset R of sites on which b is chosen. For |R|=k>sigma its coefficient is
```
sum_{s=sigma+1}^k (-1)^(k-s) binom(k,s)
= (-1)^(k-sigma-1) binom(k-1,sigma).
```
For k<=sigma the coefficient is zero. Thus the exact universal maximum is
```
max |E| = sum_{k=sigma+1}^u binom(k-1,sigma) e_k(eps_1,...,eps_u).
```
Triangle inequality proves the upper bound, and setting all a_i=1, b_i=-eps_i makes every expanded summand have the same sign (-1)^(sigma+1). Therefore the bound is attained, not merely a tail estimate. If eps_i=eps=2^-e, this is the integer polynomial B=sum binom(u,k)binom(k-1,sigma) eps^k. Factoring each coefficient yields
```
binom(u,sigma+1) eps^(sigma+1) <= B
<= binom(u,sigma+1) eps^(sigma+1)(1+eps)^(u-sigma-1)
```
for sigma<u, and B=0 otherwise. Indeed binom(u,k)binom(k-1,sigma)=binom(u,sigma+1)binom(u-sigma-1,k-sigma-1)(sigma+1)/k. This is sharp even with a_i an indicator (all 1); if the extra 2-power denominator budget b>=e, choosing true=0 and none=1+eps respects the scalar false pole and true divisibility assumptions. No claim about realizing arbitrary such coordinates by a source routing gadget.

For heterogeneous eps_i, the exact e_k formula prices the *named* local small errors rather than replacing all by their maximum. In expansionStep the real error is bounded by 2^c max_y B_y. The proof can thus replace the false-overflow part of Fits by B<=2^-h, preserving the separate divisibility argument. Also for a word with k>=sigma+1 true states, actual pole bound is k*zeta-(u-k)*b >= (sigma+1)*zeta-(u-sigma-1)*b, stronger than the source's sigma*zeta-u*b; each nontrue coordinate has valuation at least -b from the sum condition. This is a sufficient termwise replacement for making the excessive-true contribution integral after multiplying by ℓ_y. The two guards are logically independent, just as true signed paths and omitted run weights are independent.

Connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is a finite signed inclusion-exclusion improvement to a literal source lemma, not verification of abc or a global geometric conclusion.