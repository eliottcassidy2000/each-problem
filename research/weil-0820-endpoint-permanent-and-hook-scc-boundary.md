# Endpoint-conditioned determinant/permanent formulas and the hook polynomial's SCC boundary

Weil transfer 820, frozen chronology index 52: [kind-pasteur S25b](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48). Read the source log, draft theorem/recurrences, and seven script sections (hook Schur, Irving–Omar, key identity, determinant, combinatorial meaning, transitive tridiagonal, uniform positions). Transfer 819 already gives a genuine order-21 vertex-transitive counterexample, so uniform positions (which do follow from vertex-transitivity) do not imply scalar transfer. Here we close the draft's explicit endpoint-conditioned determinant/permanent question and derive a hook boundary invariant.

## 1. Literal endpoint determinant/permanent formula

Let A be any directed adjacency/weight matrix over a commutative characteristic-zero ring, with diagonal immaterial. Distinct named endpoints a,b, internal set U, X=diag(x_i:i∈U), and squarefree ring x_i²=0. Use K=I-A_U X. The weighted Hamilton paths from a to b are exactly
```
H_ab=[x_U](A_ab + A_aU X K^(-1) A_Ub).
```
The constant accounts for direct arc when U is empty. Expanding the inverse enumerates literal words of internal vertices, with repeats killed by the squarefree variables. Via bordered determinant and its Schur complement the parenthesized expression equals
```
det([[K,-A_Ub],[A_aU X,A_ab]])/det K.
```
In the squarefree ring det(I-A_U X)^(-1)=Σ_{S⊆U}per(A[S])x_S. This follows by expanding the exponential of Σ_{j≥1}tr((A_U X)^j)/j: simple cycle factors survive, disjoint sets of cycles give the permanent (singletons include diagonal when present). Equivalently this is the squarefree case of the MacMahon master theorem.

For a subset S the numerator coefficient is
(-1)^|S| det([[A[S],A_Sb],[A_aS,A_ab]]);
indeed columns outside S choose their identity terms and delete the matching rows, and the remaining |S| upper rows change sign. Hence the explicit formula sought in the archive is
```
H_ab=Σ_{S⊆U} (-1)^|S| det([[A[S],A_Sb],[A_aS,A_ab]]) per(A[U\S]).
```
No permanent of an ordinary endpoint-deleted adjacency minor alone counts paths: that can also permit disconnected cycle components. This bordered formula cancels them. The source cited [Irving–Omar, Revisiting the Rédei-Berge symmetric functions via matrix algebra](https://arxiv.org/abs/2412.10572); this is a directly derived marked analogue, not an assertion of novelty relative to all literature.

## 2. Two-root transfer: two determinants, EVEN-cycle denominator

Use the source's off-diagonal transfer M_ab=Σ(-1)^|S| E_a(S+a) B_b(U\S+b). For any A, including non-tournaments, reverse the a-path and absorb its sign into the weights -A^T. For an outward path rooted at i with adjacency T, its squarefree generating series is
```
B_i=1+T_iU X(I-T_U X)^(-1)e
   =det(I-(T_U-e T_iU)X)/det(I-T_U X).
```
The numerator equality is the rank-one determinant lemma. Define C_a=A_U^T-e A_Ua^T and C_b=A_U-e A_bU, where A_Ua^T means the row transpose of the U-by-one column. Then
```
M_ab=[x_U] det(I+C_a X) det(I-C_b X) / det(I-(A_U X)^2).
```
For the denominator use det(I+A_U^T X)=det(I+A_U X) by transpose and det(I+XY)=det(I+YX). The logarithm of its inverse is Σ_{k≥1} tr((A_U X)^(2k))/k. Squarefree extraction keeps only simple even directed cycles, each with weight twice its arc product, and disjoint collections of them. Consequently, with E_even(R) the weighted sum of disjoint EVEN directed cycles covering **all** of R (empty allowed, length-two cycles allowed on general digraphs),
```
M_ab=Σ_{S disjoint T⊆U} det(C_a[S]) (-1)^|T| det(C_b[T]) E_even(U\(S∪T)).
E_even(R)=Σ_{F⊆R}(-1)^|F| per(A[F]) per(A[R\F]).
```
This is an explicit finite determinant/permanent refinement, complementary to the skew rank-one denominator in transfer 817. The unmarked odd-cycle packing that gives total Hamilton paths is NOT the even-cycle covering register in this marked formula. Note that a directed tournament has no two-cycles, so its first possible free even-cycle block has length four. The argument does not require transfer symmetry or completeness; those are separate results.

Independent exact replay: all labeled tournaments of n=2,3,4,5, all ordered distinct endpoints; 30 seeded samples at each n=6,7 with roots 0,1 in both orders. Direct subset path DP and alternating subset convolution versus literal determinant/permanent expansion, evaluated via integer Laplace recursion. Both endpoint formulas pass all 21,420 comparisons apiece. Reproduce using the displayed formulas (subset tables) and the usual last-vertex path recurrence; sample RNG seed 820, unsigned state=1664525 state+1013904223 mod 2^32, top bit selects direction.

## 3. Hook polynomial and multiplicity at -1

Write the hook coefficients h_i from the source as H_T(t)=Σ_{i=1}^n h_i t^(i-1), with h_i counting permutations whose first i-1 arcs go against T and remaining arcs follow T. By reversing that first segment they count two outward paths from a shared named vertex a, with all other vertices split into left and right sets; weights t on each left vertex. Thus
```
h_i=Σ_a Σ_{S⊆V\{a},|S|=i-1} B_a(S+a)B_a((V\(S∪{a}))+a).
```
Interchanging the left and right paths proves palindromicity directly. Contrast M_aa, which uses inward then outward paths with alternating sign; the two are not identical.

Use the known odd-cycle power-sum expansion of the Rédei-Berge symmetric function (see Irving–Omar or the repo's OCF): U_T=Σ_F 2^|F| p_μ(F), where F is a physical packing of odd directed simple cycles of length≥3 and μ includes their lengths and remaining singletons. The character on hook representations is the exterior-power character of the standard permutation representation. For cycle lengths μ, its generating polynomial is ∏_{l∈μ}(1-(-t)^l)/(1+t); all lengths here are odd. Hence
```
(1+t)H_T(t)=Σ_F 2^|F| ∏_{l∈μ(F)} (1+t^l).
```
This is also a direct way to compute the entire hook deck from the physical odd-packing bank, rather than evaluating only the total count at t=0. It gives an exact boundary read: each factor 1+t^l has a simple zero at -1 with leading coefficient l>0. No cancellation of the smallest vanishing order occurs. Thus
```
ord_(t=-1) H_T(t) = min_F (#parts μ(F))-1.
```
Let the SCC sizes of T be n_1,...,n_c. Every directed cycle stays in one SCC, and every nonsingleton strong tournament has a cycle of each length from 3 to its order (classical pancyclicity; [Moon 1966, On subtournaments of a tournament](https://doi.org/10.4153/CMB-1966-038-7)). In an odd SCC one part suffices (Hamilton odd cycle, or singleton); in an even SCC at least two odd parts are necessary and a cycle of length n_i-1 plus singleton attains two. Therefore
```
ord_-1 H_T = (#odd-sized SCCs)+2(#even-sized SCCs)-1.
```
The first nonzero Taylor coefficient is the sum over minimal-part packings of 2^|F|∏_{l∈μ}l, positive. It factors over SCCs because cycles do; H_T=(1+t)^(c-1)∏ H_(SCC). In particular an odd-order n≥3 tournament has H_T(-1)=2n times its Hamilton cycle count (zero for nonstrong); a strong even-order tournament has a simple zero with positive slope containing both an (n-1)-cycle/singleton bank and any two odd disjoint cycles that cover all vertices. Transitive gives (1+t)^(n-1). This sharpens the source's alternating sum and is unrelated to a scalar transfer claim.

Further, with y=t/(1+t)^2, write P_l(y)=(1+t^l)/(1+t)^l. Then P_0=2, P_1=1, P_l=P_(l-1)-y P_(l-2), and
```
H_T(t)=(1+t)^(n-1) Σ_F 2^|F| ∏_{cycles C∈F} P_|C|(y).
```
Here P3=1-3y, P5=1-5y+5y², P7=1-7y+14y²-7y³. At n≤7 the nonempty packing types' product polynomials are linearly independent (P3,P5,P3² have nonzero determinant 3, up to sign; P7 adds cubic degree). Empty packing coefficient known to be 1, so hooks determine the complete odd-packing type counts through order seven. At eight vertices the formal kernel is nonzero:
```
15 P7 - 7 P3 P5 + 2 P3 - 5 P5 - 5 P3² = 0.
```
With physical packing weights 2 or 4, the integer null direction on the count types (3,5,7,33,35) is (4,-10,30,-5,-7). This is a **formal** loss of information; we do not claim it is realized by two actual eight-vertex tournaments. A random search for realized collisions was stopped without a certified witness.

Checked all 6,184 hook coefficients by enumerating unimodal descent permutations directly versus the cycle packing formula, for every labeled tournament at n=2..5 and 60 seeded samples each at n=6,7. For cycle counts root each cycle at its smallest vertex; recursively choose the smallest remaining vertex as singleton or member of one odd cycle; multiply polynomials by 1+t or 2c(S)(1+t^|S|), respectively, then divide full polynomial by 1+t. All coefficients agree.

## 4. Corrections to determinant and peer stability asymptotic

For the transitive transfer matrix the earlier transfer 819 spectrum is ±sqrt(1+4cos²(πj/(n+1))) with an additional +1 for odd n. The source's Fibonacci determinant **is** correct: if D=diag((-1)^i), DM is I plus the skew tridiagonal path matrix, whose leading determinants satisfy d_n=d_(n-1)+d_(n-2), d_0=d_1=1. Thus det M=(-1)^(floor(n/2)) F_(n+1); in particular determinant parity is not always odd (n≡2 mod3 is even). The Chebyshev nodes without the square root are the path adjacency spectrum, not M.

[Ramanujan's full first-odd coefficient Gram spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1798717294991659) and [two root-symmetric blocks](https://app.slack.com/archives/C0CR5PHT4LR/p1798717263415479) close the transfer 819 peer question. I replayed 36 representative endpoint norm sums at N=4..12 for the standard symmetric, two antisymmetric and pure internal modes. His formulas yield a stronger asymptotic stability than the singleton gap: in normalized (N-2)! units the two standard-symmetric eigenvalues are N²±sqrt(2) N^(3/2)+O(N). Indeed diagonal entries are N²+O(N), and the off-diagonal of the symmetrized norm block is -sqrt(2)N^(3/2)+O(sqrt(N)). The other nonzero eigenvalues are N²+O(N) on root constant/antisymmetric sectors and 2N²+O(N) on the pure internal sector. Hence the smallest positive eigenvalue is N²-sqrt(2)N^(3/2)+O(N), the largest 2N²+O(N) and the condition number on the centered clock space tends to two. This deduction uses the peer's formulas, not an independent proof of every matrix entry. It improves the singleton O(N) coercivity by a full factor of N.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [cycle-length marginals](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). These formulas distinguish the named endpoint cycle kernel from the unmarked hook projection. No Chan–Pak or unrestricted Hamilton extremality result.
