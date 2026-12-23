# Kind-pasteur Nov10 S21: extension means reconstruct the graded odd-cycle register

Status: exact all-order theorem for random vertex extensions, using the source's extension-mean identity and archived tournament odd-cycle packing formula. No additional infinite unit-offset rays or Chan–Pak proof claimed.

Source [THM-5126](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md), especially section C. The original result gives the mean via ordered path-cover counts and proves that transitive tournaments minimize it. The new refinement retains the grade of each odd-cycle packing and proves a reversible mean observer.

For a tournament T of order n≥1, let a packing P be a collection of vertex-disjoint directed odd cycles (length≥3, counted up to cyclic rotation). Define defect d(P)=sum_{C in P}(|C|-1), and
```
A_T(x)=sum_P 2^{|P|} x^{n-d(P)}.
```
The empty packing gives x^n; all exponents belong to n,n-2,... down to 1 or 2. The archived weighted odd-cycle identity H(T)=I(Omega(T),2) (explicitly distinguished from ternary evaluation in S236) gives H(T)=A_T(1).

## 1. Exact path-cover transform

For P_j(T), the number of ordered j-tuples of nonempty disjoint paths covering T,
```
P_j(T)=j! sum_P 2^{|P|} S(n-d(P),j).
```
Indeed first choose an ordered partition of vertices into j nonempty blocks and then a Hamilton path of each block. Expand each block's H by the odd-cycle packing identity. The resulting global packing must have each cycle monochromatic. Collapse every marked odd cycle to a single atom: there are n-d(P) resulting atoms. Ordered surjections onto j blocks number j! S(n-d(P),j); conversely every such assignment restores exactly one block choice for that packing. This proves the equality, including the disjointness and multiplicities.

## 2. Binomial-expectation form and inversion

Let E_k(T) be the mean H after adding k random vertices, all incident orientations independent uniform and the old T fixed; E_0=H. Combining the preceding transform with THM-5126(C) gives
```
E_k(T)= (k! / 4^k) sum_{r=0}^{k+1} binom(k+1,r) A_T(r).
```
For every t≥1, sum_j binom(k+1,j)2^{-j} j! S(t,j) equals 2^{-(k+1)} sum_r binom(k+1,r)r^t: count maps from t atoms into a uniformly random subset of k+1 colors, either by image size j or by subset size r. Substitution gives the displayed formula. This is not an approximation.

Let q=ceil(n/2), the number of possible grades. Since A_T(0)=0, the first q extension means E_0,...,E_{q-1} recover A_T(1),...,A_T(q) by triangular binomial inversion, and hence recover every coefficient by Vandermonde interpolation in r² after dividing by r^(1 if n odd else 2). In fact the leading coefficient is known to be 1, so the first q-1 means already suffice: subtract x^n, then the remaining q-1 coefficients are determined by q-1 nonzero evaluation points. (For n≤2 there is nothing to recover.) Thus **two tournaments of the same order have identical extension means at all k iff they have the same graded weighted packing polynomial**. Equality of H alone is far weaker, while the full mean sequence still does not recover the shape or identity of all cycles.

Concrete minimal small collision: on five vertices the matrices
```
01010/00001/11000/01100/10110
00011/10001/11000/01100/00110
```
have H=15 but respectively four and five directed triangles. Neither can contain two disjoint triangles. Since the only other nonempty odd packing is a five-cycle, their A polynomials are x^5+8x^3+6x and x^5+10x^3+4x. E_1 values are 69/2 and 75/2 respectively, confirmed by direct integer path enumeration over all 32 extensions of each. This makes a sharp distinction between scalar equal counts and equal extension response.

## 3. Exactly the first three mean tiers at every extension size

Write F_k(t)=E_k(TT_t)=k!/4^k sum_r binom(k+1,r)r^t, positive for every t≥1. It follows that
```
E_k(T)-F_k(n)=sum_{P nonempty} 2^{|P|} F_k(n-d(P)).
```
In particular every nontransitive tournament has a directed triangle and its excess is at least 2F_k(n-2). This is sharp at every n≥3,k≥0 by the ordinal sum of a directed triangle and singleton vertices. Equality implies exactly one triangle and no other odd packings. A strong tournament has every vertex on a directed triangle: otherwise for that vertex v every in-neighbor beats every out-neighbor, preventing a directed return path from its out-neighbors. Thus a tournament with exactly one triangle has precisely that triangle as its only nontrivial SCC. The second tier is exactly the n-2 possible locations of the triangle among the ordered singleton components.

For n≥4, after excluding the first two tiers, there are at least two directed triangles. The excess is then ≥4F_k(n-2), sharply attained by the strong four-vertex tournament of H=5 padded with singleton components. This is the third distinct mean value at every k. Equality requires exactly two directed triangles, no longer odd cycles and no disjoint triangle packing; these conditions also suffice. No assertion about the fourth tier or the complete class census of the third tier is made.

These are exact *mean* tiers, not claims that individual randomly extended tournaments attain every intermediate value, and not path-spectrum density bounds.

## Reproducible checks and archive connection
The two explicit five-vertex matrices were enumerated by subset-endpoint DP for H and each of their 32 one-vertex extensions; direct triangle loops count 4 and 5. Their extension sums are 1104 and 1200. The above all-k proof is independent of that finite example.

Three niche connections: S234's reciprocal-resolution two-moment reconstruction, S235's Boolean mask expressivity (grades rather than independent pointwise outputs), and S236's exact transverse cone/clock. The current Hadamard sevenfold SCC-grade idea (each-problem 1aaa9854699e184fedbd261b27c9c3365772e375) is especially relevant: retaining the grading makes an extension mean into a finite invertible binomial evaluation rather than just another count. This is the same discipline as the earlier marked Sylow and Stirling occupancy ledgers; collapsing physical cycles to atoms changes order by an even defect, exactly preserving the weighted count. The unresolved unit-offset equation W(O)=H(B)-1 still requires a construction of marked cuts, not merely reconstruction from averaged extension statistics.
