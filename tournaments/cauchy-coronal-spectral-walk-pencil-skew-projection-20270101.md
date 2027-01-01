# All-order spectral walk generating function, affine pencil, and exact skew information loss

Actual [monad-explorer June 15 S7](https://github.com/eliottcassidy2000/math/commit/d7c35a661aa5663bb792fc470ee9c20b2215830c) leaves the general proof that total directed walks 1^T A^k1 are spectral as its main open step. The coronal identity used in [the all-order packing rank proof](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de) resolves it directly, gives an explicit pencil formula, and also identifies what the skew spectrum forgets.

Let A be tournament adjacency, S=A−A^T, p(t)=det(tI−A), D(z)=det(I−zA), and γ(t)=1^T(tI−A)^(-1)1. Using A+A^T=J−I and the determinant lemma over Q(t),
  p(t)(1+γ(t))=det(tI−A+J)=det((t+1)I+A^T)=(−1)^n p(−t−1).
So with w_k=1^T A^k1, expansion at infinity gives the exact all-order rational generating function
  **1+z Σ_(k≥0) w_k z^k = (1+z)^n D(−z/(1+z))/D(z).**
The whole total-walk sequence, including all k beyond the matrix order, is determined by the adjacency characteristic polynomial. There is no score-moment hypothesis or truncation. Equating series coefficients gives an explicit finite recurrence because the numerator is polynomial of degree≤n.

## Complete scalar affine determinant formula

For M=aA+b(J−I)+cI and a≠0 set u=(t+b−c)/a. Then
  det(tI−M)=a^n p(u)(1−(b/a)γ(u))
           = **a^(n−1)[(a+b)p(u)−b(−1)^n p(−u−1)]**.
At a=0 this is simply the known spectrum of bJ+(c−b)I. This proves the source's entire pencil theorem for all complex scalars and all orders, not just low-order checks. It does not equate computational complexity with spectrality of arbitrary determinants assembled from nonlinear or marked matrix entries.

For S=2A−J+I, let q(t)=2^n p((t−1)/2). Substitution (a,b,c)=(2,−1,0) yields
  **det(tI−S)=(q(t)+(−1)^n q(−t))/2**.
Thus the skew spectrum is precisely the reflection-parity projection of the shifted ordinary characteristic polynomial, keeping the parity of n and discarding the opposite parity. The converse implication from skew spectrum alone is false. At order four, mask 0 (all descending) and mask 4 (only the long first-last arc reversed) have ordinary p=t⁴ and t⁴−2t−1, respectively, but both have skew polynomial t⁴+6t²+1. This is the exact first information loss at four (orders ≤3 follow from the two possible cycle indicators).

The lost part can be recovered from the **marked** skew coronal η(t)=1^T(tI−S)^(-1)1. Indeed 2A=S+J−I, so
  2^n p((t−1)/2)=det(tI−S−J)=det(tI−S)(1−η(t)).
Since S is real skew, its orthogonal real decomposition into a kernel and two-dimensional rotation-frequency blocks gives
  η(t)=||P_0 1||²/t + Σ_(distinct μ>0) ||P_μ 1||² t/(t²+μ²).
Here P_μ is the orthogonal projection to the entire real frequency-μ eigenspace of −S². Thus the skew eigenvalues plus their aggregate weights on the all-ones vector determine the ordinary spectrum, whereas the eigenvalues alone do not. The weights are uniquely specified by residues, and the weights (squared projection norms) sum to n. This is a precise marked spectral completion.

## Directed parity versus undirected skew-cover signs

The cancellation statement for det(tI−S) is correct only in the complete skew matrix's permutation cover, which includes both directions of EVERY pair and also transpositions. It is **not** just the signed even-directed-cycle face of the original tournament polynomial Φ. For an unoriented cycle of even length ≥4, the two traversal directions have equal products of skew entries; its combined factor is −2∏S_ij in det(tI−S). Odd length ≥3 directions cancel. A transposition contributes S_ij²=1. These transpositions have no corresponding directed 2-cycle in a tournament. Already at n=2 the original directed cycle-packing polynomial is 1, but det(tI−S)=t²+1. The Pfaffian square expansion is valid; interpreting it as exactly the tournament's directed even gas is not.

This complements the precise *directed* spectral loci in [the two-fugacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/e58bc012db74b250968fadc9fe6e1ca0fb16bd5e). The only signed directed all-cycle points that survive all orders are (x,y)=(±1,−1), plus the vacuum (0,0). In particular directed even-only y=−1 is not spectral at n≥6. The skew determinant's extra transpositions and mixed-orientation cycles account for why it cannot equal that face.
