# The odd-middle binary read distance is exactly k+1 for k>=8

This closes the saturated case left by [the within-one proof](./odd-middle-k-or-k-plus-one-distance-proof.md). The upper bound is a single input bit. For the lower bound the companion proof reduces a putative shorter word to output support B of size k, all its values y_T=(k+1)b_T with b_T=+/-1, and a nonzero input z_S=σ outside B union N(B). This final case is impossible.

The inverse gives two rules. Outside B union N(B), any nonzero z_R must have intersections only 1 or k-1 with every center T in B, and every inverse term must have the sign of z_R (equality in the bound of 1). Inside the union, the terms from equal or disjoint centers are integers, and the sum of all remaining terms has modulus <1, hence is zero. Also all centers disjoint to a given R must have the same sign: each full read y_T forces z=b_T on all of N(T).

## Lift the outside input to a column-and-anchor board

Fix the outside S above, and put V=S^c, of size k+1. Each T in B has one of two forms:
- Type A: S minus a plus i for i in V. Its anchor is a, its sole mentioned column is i, and b_T=(-1)^(k-1)σ.
- Type B: {a} union (V minus {i,j}), for i,j in V. Its anchor is a, its two mentioned columns are i,j, and b_T=-σ.

For each i in V the output at R_i=V minus i is zero, since S has no neighbor in B. The input neighbors of R_i are S itself and F_(a,i)=S minus a plus i over a in S. A center contributes an equal/disjoint integer term to this F precisely when it has anchor a and mentions i, and that term is always -σ (A is equal, B is disjoint). Thus for each column the mentioned anchors are distinct, since |z_F|<=1. Let c_i be the number of centers mentioning i. The nonzero inputs F inside the union contribute exactly -σ c_i. Any F outside the union, if nonzero, has sign σ: its intersections with every center change from those of S by at most one, and they must still lie in {1,k-1}, so they remain unchanged for k>=4.

If at least one center does not mention i, then for F_(a,i) to preserve all of those intersections it must remove that center's anchor. Thus there is at most one such F outside the union, and if it exists all unmentioned centers have the same anchor. Alongside S itself the zero output implies c_i is 1 or 2. If every center mentions i, then all k distinct anchors are mentioned, there is no outside F in that column, and the output is σ-kσ!=0. Hence every column is singly or doubly mentioned; a doubly mentioned column has k-2 unmentioned centers with one common anchor.

## Double mentions cannot occur

Any two type A centers with the same anchor (and hence distinct columns) share a common neighbor R of type B with that anchor and the two columns omitted. The two centers give equal-sign saturated contributions b_A at R. If R is itself a center, its equal-coordinate term is (-1)^k b_B=b_A and does not cancel. By the inverse's inside-union rule this yields |z_R|>=2, impossible. So A anchors are distinct.

Two doubly mentioned columns would have the same unmentioned anchor, because their two sets of k-2 unmentioned centers intersect, and a group of k-2 centers with a specified anchor is unique for k>=5. More explicitly, neither doubly mentioned column's optional outside F can use a mentioned anchor: for a mentioned center, removing its anchor changes its intersection from that of S. To have c_i=2 requires that optional F exist, so the two mentioned centers are exactly the two outside the group of k-2. Thus both columns would have the same two mentioned centers, necessarily both type B with the same omitted pair. Those centers have a common neighbor whose intersection with S is k-2, hence not itself a center for k>=4. At that neighbor two equal-sign saturated contributions cannot cancel, again impossible.

There is thus at most one doubly mentioned column. Counting all mentions in the k+1 columns, the number of type B centers is the number of double mentions plus one, at most two. In a doubly mentioned column its k-2 unmentioned centers share an anchor, but at most one at an anchor can be type A and there are at most two type B altogether. This is impossible for k>=6. Therefore all columns are singly mentioned, and there is precisely one type B center. Finally A columns as well as A anchors are distinct.

## A fractional inverse entry

Let a be the anchor of the sole type B center. Choose a type A center T whose removed anchor is a if such a center exists, and any type A center otherwise. Every other A center intersects T in k-2, because the anchors and columns are distinct. The B center intersects T in one point in the first case and in two in the second (its omitted columns are not mentioned by an A center).

The inverse value at T, divided by -σ, is respectively
    1+(k-2)/binom(k,2)-1/k,
    1+(k-2)/binom(k,2)+1/binom(k,2).
Both exceed 1 for k>=4. This contradicts z_T in {-1,0,1} and closes the saturated case for all k>=8 via the strict part. No claim for k=4,5,6,7 is needed for the theorem. The result concerns the exact unsigned integer additive read, not the signed simplicial boundary or a linear code over a field.
