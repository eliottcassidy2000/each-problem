# The p+1 leaf rung factors through one moved spine and a fixed side branch

Let sigma be an automorphism of odd prime order p of a tournament T. Let F be the fixed subtournament, and B_1,...,B_h the p-orbits (h≥1). Use the weighted orbit quotient of [the first-leaf-rung theorem](https://github.com/eliottcassidy2000/each-problem/commit/37923c8ff68cbfebe51b8526df6be5a6d722eae2), with weights w(B_i,B_j) counting possible parents for a chosen vertex of B_j. For x in F put
```
W_x = sum_permutations pi  1[x→B_pi(1)] product_i w(B_pi(i),B_pi(i+1)).
```
For the fixed subtournament write H_end(x) for Hamilton paths ending at x, H(F) for all Hamilton paths, and A_2(x) for spanning out-arborescences of F with exactly two leaves, one of them x. The fixed p+1 leaf coefficient is exactly
```
sum_(x in F) [H(F)−H_end(x)+A_2(x)] W_x .
```
An empty F gives zero. The one-vertex path is included in H(F), as usual.

Indeed a quotient tree has exactly one moved leaf orbit and one fixed leaf site: it cannot have zero moved leaves (moved orbits cannot parent fixed sites), and two moved leaves would cost 2p>p+1. Therefore its entire moved forest is a single path on the h moved orbits, with the first orbit attached to x∈F. The fixed sites form their own spanning out-arborescence. If x was internal, that tree has exactly one fixed leaf and so is a Hamilton path not ending at x. If x was a leaf, it has exactly two leaves (the attachment uses up x), i.e. a single fixed fork. These are disjoint and exhaustive; the weighted lifts are independent once x is named. This is a leaf classification, not an application of unconstrained minimum repair.

If every fixed vertex dominates every moved orbit, W_x is constant and the exact coefficient simplifies to
```
W[(|F|−1)H(F)+2c_2(F)].
```
Here c_2 counts the two-leaf spanning out-arborescences of F. The cancellation of W mod p for an even number h of moved orbits persists at this rung: reverse the order of the weighted path, and each opposite weight is its negative modulo p since w(B_i,B_j)+w(B_j,B_i)=p. Thus even h annihilates the p+1 fixed count modulo p under uniform domination; by prime-order orbit counting it also gives c_(p+1)(T)≡0 mod p. Nonuniform attachment must keep the named W_x and need not satisfy that cancellation.

This gives the complete one-side-branch order, not every higher leaf rung or a Hamilton extremal classification.