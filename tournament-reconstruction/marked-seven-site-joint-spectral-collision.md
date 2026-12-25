# Seven strong sites: an explicit orthogonal two-plane collision

The missing order in the [six-site joint-spectrum collision and larger strong family](https://github.com/eliottcassidy2000/each-problem/commit/6669377d7cbccb1db7d25521652ee4d1b6ecc260) is realized. Start from the two earlier six-site lexicographic masks 92 and 145. Add site 6; use masks 58 and 2 to specify which old vertices point to it, with bit \(i\) named by old vertex \(i\). Then both tournaments have sorted outdegrees \((2,2,2,3,3,4,5)\). Their Hamilton counts are respectively 79 and 103, by the exact subset recurrence. They are both strong: explicit cycles are \(0,5,4,1,3,6,2,0\) and \(0,1,6,5,4,3,2,0\).

Write \(B_i=A_i-A_i^\top\). The following integer matrix gives a certificate requiring no eigensolver:
\[
P=\begin{pmatrix}
0&14&-1&-7&3&3&5\\
0&3&1&7&-3&14&-5\\
17&0&0&0&0&0&0\\
0&3&1&7&14&-3&-5\\
0&-7&9&-5&7&7&6\\
0&-1&-6&9&1&1&13\\
0&5&13&6&-5&-5&3
\end{pmatrix}.
\]
Direct integer multiplication gives \(B_1P=PB_2\), \(PP^\top=17^2 I\), and \(P{\bf1}=17{\bf1}\). Hence \(P/17\) is orthogonal and fixes the distinguished vector, and it intertwines both skew and ordinary adjacency (use \(2A=B+J-I\)). The common skew polynomial is \(z^7+21z^5+99z^3+71z\), and the numerator of the all-one marked resolvent over this denominator is \(7z^6+115z^4+405z^2+49\).

This comparison can be made local at the level of real linear algebra. Relabel the target by the zero-based permutation \((1,5,0,4,2,6,3)\). Selecting the columns of \(P\) in that order gives \(P'\), with \(\operatorname{rank}(P'-17I)=2\) and trace \(87\). Thus after relabeling the conjugacy fixes a five-dimensional space pointwise and rotates its orthogonal two-plane with cosine \(1/17\). The rank assertion follows by integer elimination; for example one can take the first and fifth rows of \(P'-17I\) as an independent spanning pair. This is a marked orthogonal equivalence, not a permutation of the arcs. The example plus the previous cyclic inflation covers all orders at least seven with strong founders and matching score multisets.
