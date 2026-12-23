# S142 — marked closing-edge refinement of the homogeneous path-cover bound

Status: exact incidence identity and new lower bound. Unrestricted odd Hamilton-path count conjecture remains open.

Historical source [S142 path-cover amplification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/path_cover_amplification/PROOF.md) proved k!p_k>=H binom(n-1,k-1). Retain the closing arc rather than treating all orders of a cover as free. This brings in S130's named sheet cycle Smith defect, S137's all-odd disjoint cycle charge, and S139's spectral-blind Hamilton observer.

## Exact identity

Let T have n>=3 vertices, H directed Hamilton words, c directed Hamilton cycles modulo cyclic rotation, and B=H-nc (Hamilton paths not closable to a cycle). For 2<=k<=n let p_k count unordered directed path covers as in S142. On each cover, consider the (k-1)! cyclic orders of its named paths. A seam is bad if the terminal vertex of its predecessor path does not beat the initial vertex of the next path. Let Z_k be the number of these (cover, cyclic-order) pairs with at least two bad seams.

Then
```
k! p_k = binom(n-1,k-1) [ H+(k-1) B ] + k Z_k.
```
In particular the previous incidence floor is sharpened by a factor 1+(k-1)B/H, independent of any unproved existence conjecture.

### Proof
Group the k! linear orders of each cover by their cyclic order; each group has k rotations. Write G_0,G_1,G_>=2 for the counts of all these groups with zero, one, or at least two bad seams. A linear order concatenates to a Hamilton path exactly when every seam other than the one between its last and first path is good. Thus a group with zero bad seams gives k legal concatenations; one bad seam gives precisely one; two or more gives none. Counting Hamilton words and their k-1 cut positions:
H binom(n-1,k-1)=kG_0+G_1.
Meanwhile G_0=c binom(n,k): a cyclic Hamilton word with k chosen cut edges is precisely a cover with its good cyclic order, and this construction is bijective. This statement includes k=n (singleton cover) and k=2 (two possible seams despite only one cyclic order). Therefore G_1=B binom(n-1,k-1), using k binom(n,k)=n binom(n-1,k-1).
Finally (k-1)!p_k=G_0+G_1+Z_k. Multiply by k and substitute. QED.

For k=2, Z_2 names exactly those path pairs with neither directed joining seam legal. Hence
2p_2=(n-1)(2H-nc)+2Z_2.
For a transitive tournament, H=1,c=0, so k!p_k>=k binom(n-1,k-1); for k=2 equality need not hold: the two paths 1,4 and 2,3 in transitive order4 have neither seam, so the displayed formula includes that defect.

## Actual tournament construction consequence
In the inherited homogeneous one-port kernel, W_k is the number of quotient words with k module runs, and H(Q[T])=sum k!W_k p_k. With p_1=H and define Z_1=0, the exact formula is
```
H(Q[T]) = sum_(k>=1) W_k binom(n-1,k-1) [H+(k-1)B]
          + sum_(k>=2) k W_k Z_k.
```
(The sums stop at n.) For cyclic ports W_1>=3 and W_2>=1 as proved in the source. Consequently
H(Q[T]) >= (n+2)H + (n-1)B + 2Z_2.
For the directed triangle context this is equality, since only W_1=3,W_2=1 are nonzero. A path count alone misses both the nonclosable path mass and the unglueable two-path covers. The improvement is attained on T=C3 (B=Z_2=0), while an inactive homogeneous port remains pure odd multiplication.

This provides a concrete next discrimination test for the prime lanes p and 7p: compare constructors with the same H and different B,Z_2. It does not produce every prime or impose any claim about arbitrary nonhomogeneous arcs.

## Example
For the transitive order-three tournament, H=1,c=0,p_2=3 and Z_2=1: the paths (1,3) and (2) cannot join in either order. The exact p_2 identity is 6=4+2. For C3, H=3,c=1,p_2=3,Z_2=0 and 6=6+0. Both contexts give H(C3[T,1,1])=3H+2p_2, respectively9 and15. The same scalar path-cover count hides different seam classes.
