# The physical transportation obstruction still permits a direct aggregate sum

30 December 2026. This answers the aggregate question on the exact [transportation family with two-marker histogram probes](https://github.com/eliottcassidy2000/each-problem/commit/d733fc67be3036e980d2748ed472cbc380178448). Keep ALL of its ordered singleton markers x_1,…,x_g,y_1,…,y_g on the same board. Only count coarse words whose feedback word has the form c(S_i T_j c)^m, with fixed S and T margins r=(r_i),s=(s_j), each of total m. This is not a formula for other feedback words available on the unrestricted board.

## The pair-weight matrix has rank at most two

For every gap T_j→c and for the initial sentinel gap, the permitted subsets are precisely arbitrary x-markers in their fixed order. The m+1 gaps c→S_i and the final sentinel analogously accept arbitrary y-markers (there are m such internal gaps and one final). A gap S_i→T_j is empty or has a nonempty x-subset with smallest index i followed by a nonempty y-subset with largest index j. Indeed its first marker must be x_i and its last marker y_j; all other restrictions are already imposed by the transitive marker order. Thus put
```
U_i=x_i ∏_(h>i)(1+x_h),        V_j=y_j ∏_(h<j)(1+y_h).
G_ij=1+U_i V_j.
```
Make marker variables square-zero, or equivalently keep the coefficient of their squarefree product at the end. The rank-at-most-two identity is literal in this register. Its response to an individual matrix can still recover all of that matrix when multiple contexts are allowed.

## Summation before reading any individual histogram

Let R_i and S_j be formal margin markers. Summing over the m named ordered pairs gives
```
 (Σ_(i,j) R_i S_j G_ij)^m
 = [(Σ R_i)(Σ S_j) + (Σ R_i U_i)(Σ S_j V_j)]^m.
```
Multiply this by ∏(1+x_i)^(m+1)(1+y_j)^(m+1) for the free banks. Extract the required margins and all markers exactly once. The resulting number of coarse completions is
```
    m! / [(∏r_i!)(∏s_j!)] · Σ_k k! (m−k)! X_k Y_k ,
    0≤k≤min(m,g),
X_k = Σ_(A⊂[g], |A|=k) (∏_(i∈A)r_i) ∏_(i∉A)(m+1+#{a∈A:a<i}),
Y_k = Σ_(B⊂[g], |B|=k) (∏_(j∈B)s_j) ∏_(j∉B)(m+1+#{b∈B:b>j}).
```
For example, to obtain X_k choose the k anchors of the joint gaps. Each anchor contributes its mandatory x_i, so anchors are distinct. An unused x_i can be placed in any of the m+1 free slots or any joint gap with earlier anchor, producing its factor. The margin extraction from ordinary slots gives (m−k)!∏_(i∈A)r_i/∏r_i!, and ordering the joint anchors contributes k!. The same holds with reversed index inequalities for Y. Binomial selection of the k joint slots yields the stated coefficient.

No subset enumeration is needed. Scan i in increasing order, and let state j count anchors already chosen. At site i the anchor branch multiplies by r_i and increments j; the non-anchor branch multiplies by m+1+j and retains j. For Y scan in decreasing order and use s_i. The two coefficient vectors cost O(g²) arithmetic operations, plus the factorials and final sum. Conditional on these margins, any feedback path-cover factors are constant and can be multiplied at the end. A brute exact placement replay matched all 29 pairs of two-color margins for m=1,2,3; margins (1,1) on both shores give 426 coarse completions when all four markers are retained.

Thus the very family requiring a quadratic-dimensional universal per-word response key admits a small aggregated calculation for these weighted words. The saving uses special rank-two pair weights; it does not establish a smaller exponent for arbitrary transitive gaps or arbitrary feedback words.

Archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) keeps the coefficient marked before evaluation; [literal boundary-subspace audit](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) distinguishes the full response space from a restricted weight family; [marked Newton precision](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) suggests changing basis before contracting finite coefficients.
