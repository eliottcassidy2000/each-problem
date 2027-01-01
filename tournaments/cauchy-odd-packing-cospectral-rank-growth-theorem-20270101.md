# The odd-packing cospectral-difference rank growth law, proved at every order

Actual [monad-explorer June 15 S3, THM-505 growth-law conjecture](https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c) rank-verified its natural packing basis through n=11, but left all-order rank equality open. The conjectural equality follows from an ordinal-sum filtered ideal, four finite cospectral pairs, and a cyclic-apex construction transporting a Hamilton-path gap to a Hamilton-cycle gap at every larger order.

## Exact rank statement

Let A be the ordinary 0/1 adjacency matrix of a tournament T. For a partition λ with odd parts at least 3, let N_λ(T) count unordered vertex-disjoint directed simple cycle packings with length multiset λ. Set F_T(y)=Σ_λ N_λ(T)y_λ, y_λ=∏_(l∈λ)y_l, with weight(y_l)=l and N_empty=1. Write W_n for the Q-linear span of all F_T−F_T' with T,T' adjacency-cospectral on n vertices, viewed as a subspace of polynomials of weight≤n. This is precisely the rank of the within-cospectral-class difference matrix in the archive's natural packing coordinates; it is not a dimension of a single scalar function H.

**Theorem.** For every n≥5,
  W_n = span_Q { y_λ : weight(λ)≤n, λ not in {empty,(3),(5)} }.
Consequently its dimension is exactly
  Σ_(s=0)^n [z^s] ∏_(l odd≥3)(1−z^l)^(-1) − 3.
In particular the archived predictions 12,15,19 at n=12,13,14 are now theorems, not extrapolations. The three excluded monomials are spectral/trivial: N_empty=1, c3=tr(A³)/3, c5=tr(A⁵)/5. For the latter two counts, no nonsimple closed walk of length 3 or 5 can occur, since splitting at a repeat requires two closed subwalks each of length at least 3.

## 1. A filtered ideal from ordinal sums

The ordinal sum T→U has no directed cycle crossing the two shores, hence F_(T→U)=F_T F_U. The adjacency matrix is block upper triangular, so cospectrality of T,T' survives adjoining the same U. A transitive block has F=1 and gives the inclusions W_n⊆W_(n+r).

For any odd k≥3 take B_k to be the transitive tournament on 1,...,k with just the long arc 1→k reversed. Every directed cycle contains both 1 and k (the only backward arc is k→1), and a cycle is uniquely obtained by choosing its intermediate vertices in ascending order. All cycles pairwise intersect, so
  F_(B_k)=1+Σ_(odd 3≤l≤k) binom(k−2,l−2)y_l.
In particular the top term is y_k with coefficient one.

For any f∈W_n, fF_(B_k)∈W_(n+k) by the ordinal sum property. Induct on odd k: subtract f and each lower term binom(k−2,l−2) f y_l, already in W_(n+l)⊆W_(n+k). Therefore
  **f y_k ∈ W_(n+k) for every odd k≥3.**
Repeated multiplication transports each pure packing monomial to every longer partition that contains it, at precisely the required support budget. This is stronger than merely inflating a cospectral pair's scalar Hamilton gap.

## 2. Cospectrality of a cyclic apex wrapper

For arbitrary tournament A of order m, A+A^T=J−I. Put p_A(t)=det(tI−A) and γ_A(t)=1^T(tI−A)^(-1)1. The rank-one determinant lemma and the tournament identity show
  p_A(t)(1+γ_A(t)) = det(tI−A+J)
                    = det((t+1)I+A^T)
                    = (−1)^m p_A(−t−1).
Thus the *coronal* γ_A is a rational function of the ordinary characteristic polynomial. It is preserved by every adjacency-cospectral pair, without regularity.

Now form X_r(A) from A, singleton x and transitive r-block L (r≥1), with A→x→L→A. All arrows within A and L are unchanged. Eliminate the A block from tI−Adj(X_r) by the Schur complement over Q(t); the remaining block on x∪L is
  [[t, −1_r^T], [−γ_A(t)1_r, tI−Adj(L)]].
The determinant is multiplied by p_A(t). Consequently X_r(A) and X_r(A') are cospectral whenever A,A' are.

A directed Hamilton cycle of X_r(A), uniquely rooted at x, must traverse all of L, then all of A, then return to x. Indeed only x enters L from outside, and only A can enter x; revisiting x is forbidden. The transitive block L has one Hamilton path. Therefore
  **c_(m+1+r)(X_r(A)) = H(A)**,
where H(A) counts the directed Hamilton paths of A. Any cospectral founder pair with unequal H now gives a cospectral Hamilton-cycle pair at every order m+2,m+3,..., with the same fixed gap.

## 3. The four finite bases

Use a mask m on the lexicographically ordered pairs i<j, with bit 1 meaning i→j. In the following table all listed pairs have equal ordinary characteristic polynomial. The trace vector lists tr(A^k) for k=3,...,n (the first two traces are zero), sufficient by Newton identities.

| n | masks A,A' | common trace vector | distinguishing packing coordinate |
|---:|---|---|---|
| 6 | 5332,22503 | 18,28,30,120 | N_(3,3)=1,0; H=29,25 |
| 7 | 982653,92304 | 18,28,30,120,294 | c7=2,1 |
| 8 | 186410136,30807996 | 45,104,235,903,2905,8392 | N_(3,5)=17,15 |
| 10 | 22318926216645,24129501307572 | 90,332,930,4224,19201,73524,289062,1206790 | N_(5,5)=64,107 |

These are exact verifiable witnesses, not sampling evidence for a rank claim. The six-vertex pair combined with the wrapper gives c_n=29 versus 25 at every n≥8. In particular each odd singleton y_n beyond y7 has a witness at its own onset.

## 4. Induction through every partition

At n=6 the only permissible monomial is y3²; the first pair produces it up to nonzero scalar. At n=7 append transitive vertices to retain the old direction and use the second pair to extract y7 by subtracting the old coordinate. At n=8 use the third pair to extract y3 y5, all previous monomials having already been obtained. At n=9 the new monomial y3³ follows from multiplying y3² by y3 in the filtered ideal, then subtract these and all preceding directions from the wrapper pair to isolate y9. At n=10 the new monomial y3 y7 similarly follows by multiplication, and the fourth pair then extracts y5².

For n≥11, pad previous directions to order n. Every new composite partition λ of weight n contains either a singleton odd part l≥7 (weight strictly below n), or one of (3,3),(3,5),(5,5) (weight≤10<n). The corresponding pure monomial exists by the induction hypothesis and the three small pair bases. Multiply by each remaining part using the filtered ideal to obtain y_λ at order n. All new composite directions are thus present. The only remaining possible new partition is singleton (n), when n is odd. The cyclic-apex wrapper of the six-vertex founder has a nonzero c_n difference. Subtract the old and new composite directions to isolate y_n.

This proves every direction in the stated span; the three spectral coordinates give the opposite inclusion. All assertions are over Q, hence the exact rational matrix rank is maximal. It is not an assertion of arbitrary joint realizability or of every vector being the difference of one pair: linear combinations of pair differences are the definition of rank.

## Independent reproducibility of the finite witness seed

```python
from itertools import combinations, permutations
def adj(n,m):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        A[i][j]=(m>>k)&1; A[j][i]=1-A[i][j]
    return A
def traces(A):
    n=len(A); B=[r[:] for r in A]; out=[]
    for k in range(1,n+1):
        out.append(sum(B[i][i] for i in range(n)))
        B=[[sum(B[i][j]*A[j][l] for j in range(n)) for l in range(n)] for i in range(n)]
    return out[2:]
def cycles(A,S):
    r=min(S)
    return sum(all(A[i][j] for i,j in zip((r,)+p,p+(r,)))
               for p in permutations(sorted(set(S)-{r})))
def pair(A,a,b):
    V=set(range(len(A)))
    return sum(cycles(A,S)*cycles(A,U)
               for S in combinations(V,a)
               for U in combinations(V-set(S),b))//(2 if a==b else 1)
def hp(A):
    return sum(all(A[i][j] for i,j in zip(p,p[1:]))
               for p in permutations(range(len(A))))
for n,u,v in [(6,5332,22503),(7,982653,92304),
                (8,186410136,30807996),(10,22318926216645,24129501307572)]:
    A,B=adj(n,u),adj(n,v)
    assert traces(A)==traces(B)
    if n==6: assert [pair(A,3,3),pair(B,3,3),hp(A),hp(B)]==[1,0,29,25]
    if n==7: assert [cycles(A,range(n)),cycles(B,range(n))]==[2,1]
    if n==8: assert [pair(A,3,5),pair(B,3,5)]==[17,15]
    if n==10: assert [pair(A,5,5),pair(B,5,5)]==[64,107]
```

Independent BigInt trace multiplication and literal rooted cycle permutation enumeration verified the four rows. Separately checked cryptographic-free exact integer trace equality and Hamilton-cycle DP for the wrappers at every order 8..15; all have c_n=29,25. The Schur-complement argument, not that finite replay, supplies every n.

The archive's open growth-law equality is therefore resolved. It is an exact theorem about adjacency-cospectral span in the natural odd-packing coordinates. It uses the same marked parity viewpoint as [the all-order determinant deconvolution](https://github.com/eliottcassidy2000/each-problem/commit/d10a05bfe7191e044a5d7536d1c23eec12e6ee77), and the cyclic apex block is analogous to the earlier [strong padding triangle-packing operator](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b), but the coronal identity is the spectral-preservation step. This proof does not depend on a numerical asymptotic or resolve unrelated open extremal tournament conjectures.
