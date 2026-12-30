# Three-sum center banks cannot attain the Sidon seam tariff

Let P,Q be finite sets of integers, and let a bipartite graph between them have all edge labels x+y in C. Assume C is B_3: any two equal sums of three elements of C, allowing repetitions, have the same multiset. This is a stronger condition than the Sidon hypothesis in the [triangular center law](https://github.com/eliottcassidy2000/each-problem/blob/50da776abdefa7048f3bbcdb093817772f1da49c/erdos-142/near-sharp-sidon-seam-triangular-center-law.md). In the odd-seam graph, one can apply it to C={2w−5h : w in the center bank}. No positional spread or AP-free assumption on P,Q is needed here.

Write a=|P|, b=|Q|, e=|E|; let F be the number of unordered row pairs with no shared column, and D the maximum column degree. For a,b tending to infinity with bounded aspect ratio, the conclusion is

    e <= (sqrt(8/9)+o(1)) a sqrt(b).

For an explicit finite certificate put L=floor((1+sqrt(1+8(b+F)))/2). When the graph has at least one pair with a common column,

    binom(a,3)-F(a-2) <= (binom(a,2)-F)(D+L-4)/3.

**Proof.** Padding by one fixed label shows that B_3 implies uniqueness of unordered two-sums. In particular each nonzero ordered label difference has a unique representation and any two rows have at most one common column. Form the graph on rows with an edge for each pair with a common column. Its triangles whose three pair witnesses are not all the same have three distinct witnesses: two agreeing would force the third to agree by uniqueness. Write the witnesses y_ij=y_ji, and s_ij=x_i+y_ij. The exact alternating equality is

    s_12+s_23+s_31 = s_21+s_32+s_13.

By B_3, the lists match by a permutation not matching s_ij to s_ji, since their row coordinates differ. There are only two possible permutations. Matching by row forces all three columns equal. The other matching gives s_12=s_32, s_23=s_13, s_31=s_21. In particular, for a fixed witnessed pair x_1,x_2, any third row in a distinct-witness triangle belongs to P intersect (q-C), where q=x_1+x_2+y_12, since x_3=q-s_23. The two fixed rows are also in this intersection.

In any one column y, rows in P intersect (q-C) that reach y give labels c=q-x and d=x+y in C with c+d=q+y. There is only one unordered pair {c,d}, so at most two such rows per column. The number of witnessed pairs on a reflected intersection of size l is at most b; hence binom(l,2)<=b+F, and l<=L. The fixed pair therefore lies in at most L-2 distinct-witness triangles, and at most D-2 same-witness triangles. Summing over witnessed pairs counts each triangle three times. Conversely deleting F pairs from K_a destroys at most F(a-2) triangles. This proves the finite inequality.

To pass to the leading constant, put tau=e/(a sqrt(b)). The codegree identity and Cauchy–Schwarz yield 2F<=a(a-1)+e-e²/b and

    (D-e/b)^2 <= sum_y (deg(y)-e/b)^2 <= a(a-1)+e-e²/b.

The usual Sidon estimate gives tau<=1+o(1). Along a subsequence where tau tends to t, set u=sqrt(1-t²); then 2F/a²<=u²+o(1), D/a<=u+o(1), and L/a<=u+o(1). The finite inequality (or its weaker version with binom(a,2) in the upper bound) yields 1-3u²<=2u, or u>=1/3. This gives t<=sqrt(8/9).

A useful contrapositive is that a Sidon center bank with edge count above this threshold must contain a genuine three-sum coincidence, not merely many cycles with the same multiset of three labels on their two sides. The proof does not bound how many such coincidences an actual extremizer forces, and does not imply either signed mean or the fixed-length asymptotic in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
