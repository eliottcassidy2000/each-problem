# The 99-site full-profile collision cannot be strongly wrapped by any common module quotient

The [literal 99-site full odd-arc-use collision](https://github.com/eliottcassidy2000/each-problem/commit/5d71c7c9b6b1a66f7cde6e1874e74ea099e49a72) arises from ordinal sums of small strong components. A common strong marked quotient, replacing its marked site by either of the two cores, **always separates the total count of directed 9-cycles**. Thus the simple module strongification route cannot produce a strong full-profile counterexample. This is not a conclusion about different exteriors or nonmodule modifications.

## Subset path polynomial

For any tournament A put P_A(t)=sum_{S subset V(A)} H(A[S])t^|S|, with empty term 1. An ordinal sum multiplies these polynomials, since every Hamilton path traverses its nonempty SCCs in order. Compute each small component polynomial by subset path DP, giving the following polynomials in ascending coefficient order for the original witness (row masks as in the original report).

|component multiplicity|row masks|P coefficients|side|
|---:|---|---|---|
|2|2,4,9,19,39,15|1,6,15,28,39,34,17|L|
|2|0|1,1|L|
|10|2,4,9,3|1,4,6,8,5|L|
|9|2,4,9,19,7|1,5,10,16,17,9|L|
|5|2,20,9,3,13|1,5,10,18,21,11|R|
|18|2,4,1|1,3,3,3|R|
|3|2,12,9,17,7|1,5,10,18,21,13|R|
|1|6,12,24,17,3|1,5,10,20,25,15|R|

Multiply with the indicated powers. The difference is

    P_L − P_R = 44 t^6 + 4092 t^7 + 188276 t^8 + O(t^9),

with zero coefficients in degrees0..5. Both cores have the same total counts of triangles and pentagons (indeed all odd cycles), from the full profile. Moreover any identical ordinal padding D of d vertices, in any order relative to the core, multiplies this difference by P_D(t)=1+d t+...: the leading coefficients become 44 and 4092+44d. Its total triangle and pentagon counts also remain equal.

## Multiple runs do not disguise the C9 difference

For r<=5 let F_{r,k}(T) be the number of ordered partitions of an r-site tournament T into k nonempty directed paths. On every such tournament its vector over k=1..r is exactly A_r+B_r c3(T)+C_r c5(T), with the following integer vectors:

|r|A|B|C|
|---:|---|---|---|
|1|1|0|0|
|2|1,2|0,0|0,0|
|3|1,6,6|2,0,0|0,0,0|
|4|1,14,36,24|2,4,0,0|0,0,0,0|
|5|1,30,150,240,120|2,12,12,0,0|2,0,0,0,0|

Checked exhaustively over all labeled orientations at each r (1,2,8,64,1024). For a given permutation with b backward adjacencies, precisely binomial(r−1−b,k−1−b) choices of k−1 breaks make a directed path cover. Enumerate permutations and sum; the displayed affine identity can be verified by this finite formula. It follows that summing F_{r,k} over every r-site subset of the two cores yields equal totals: the sums of c3 and c5 are respectively binomial(N−3,r−3)c3(core) and binomial(N−5,r−5)c5(core), with out-of-range binomials zero.

Now let Q be any common strong quotient with a marked site. Denote by O the exterior sites beaten by the mark and I the sites beating the mark. A directed cycle meeting the core and exterior decomposes into alternating nonempty core and exterior runs. Every exterior run starts in O and ends in I, which are disjoint, so each uses at least two vertices. A 9-cycle with at least two core runs therefore uses at most five core sites. For each fixed choice of disjoint ordered exterior paths, assigning the ordered core run paths is exactly the sum of F_{r,k} over r-subsets. Accounting for cyclic rotation divides by the number of runs, the same on both sides. Thus those multi-run contributions agree.

The one-run contribution is E_j times the coefficient of degree 9−j in P_A, where E_j counts directed exterior paths on j sites from O to I. For j>=4 this difference vanishes; only j=2,3 survive. Exterior-only and core-only 9-cycles agree. Therefore the total 9-cycle count difference is exactly

    4092 E_2 + 44 E_3.

The strong quotient guarantees E_2>0: absence of an arc O→I would give no exit from O to I or the marked site, contradicting strong connectivity. In particular the count differs strictly positively, regardless of exterior size or connectivity. Common ordinal padding gives (4092+44d)E_2+44E_3, also positive. Counts of odd cycles through order7 agree in sum by the same run decomposition, though individual arc histograms can already separate earlier.

This barrier is distinct from the [high-connectivity truncated-profile lifts](https://github.com/eliottcassidy2000/each-problem/commit/c1cc9413fc3ab9f1b85f9762ad85a35e89ed801d), which preserve C3,C5 but never claim full-profile equality. It pinpoints a stronger requisite than the additive SCC histogram: the low-degree aggregate path-cover register.
