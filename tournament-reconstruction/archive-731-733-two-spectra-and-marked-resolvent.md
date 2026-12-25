# Transfer 731–733: two spectra and a marked resolvent still miss Hamilton counts

The immutable archive pins are [S97b, triangle/score and Hamilton decomposition](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [S98, the eightfold analogy](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5), and [S98b, five-site cycle information beyond the skew spectrum](https://github.com/eliottcassidy2000/math/commit/32312c00792a6b4c621f50ec6161cf0484992234). S97b's exact triangle identity is a count, not an exact linear Hamilton law past order four. S98's catalogue of eight roles is an analogy; the number of entries in a chosen catalogue is not an invariant, and no implication from Bott periodicity or incompleteness follows. We test the actual observer from S98b.

## A smallest joint spectral collision

At six vertices, orient \(i\to j\) for \(i<j\) when the corresponding bit in the lexicographically ordered pair mask is one. The two masks are 92 and 145. They have the same sorted outdegrees \((1,2,2,3,3,4)\) and the same directed cycle counts \(c_3,c_4,c_5=(6,7,6)\). Their \((c_6,b)\), with \(b\) the count of unordered complementary directed triangle pairs, are \((2,0)\) and \((4,2)\). These data can be reproduced by enumerating directed cycles starting at their least-numbered site and comparing the triangle vertex masks for disjointness.

The ordinary adjacency polynomial in both cases is
\[
z^6-6z^3-7z^2-6z-2.
\]
Indeed its degree-six determinant term is \(b-c_6\), not either number separately. The odd-cycle-cover expansion for Hamilton paths gives \(H=1+2(c_3+c_5)+4b\), hence 25 and 33. For smaller orders the ordinary adjacency polynomial does determine \(H\): at most one nontrivial odd cycle fits, and the coefficients for its length are minus the single cycle counts. This is a first failure at six even without the skew and score constraints.

Let \(B=A-A^\top\). Direct powers give \(\operatorname{tr}B^4=262\), and the Pfaffian squares are both one, so in both examples
\[
 \det(zI-B)=z^6+15z^4+94z^2+1.
\]
Even the marked trace-resolvent at the all-one vector agrees. The first three even moments \({\bf1}^\top B^{2j}{\bf1}\), \(j=0,1,2\), are \(6,-22,166\); odd moments vanish by skew symmetry. Multiplying the Laurent expansion by the common polynomial therefore gives the same numerator \(6z^5+68z^3+400z\). A relabeling can match the named scores if desired.

## Strong examples at every order at least eight

Replace one module in any tournament context by either of the two six-vertex boards, with all orientations between that module and each exterior vertex uniform. The agreement of the skew characteristic polynomial and marked resolvent gives identical augmented skew characteristic polynomials by a rank-one Schur complement; both rank-one couplings factor through \({\bf1}\). The marked ordinary resolvent agrees too: \(2A=B+{\bf1}{\bf1}^{\top}-I\), so the matrix determinant lemma and rank-one inverse formula convert it from the common skew data. The ordinary characteristic polynomial of the context is preserved for the same Schur-complement reason. The score multiset is preserved because the module's old scores get the same offset.

Take the context to be a cyclic triangle of modules \((A,T_t,\{\ast\})\), with \(T_t\) transitive and \(t\ge1\). It is strongly connected. An increasing Hamilton traversal of the entire orientation may use one or two runs in \(A\), never three, since each inter-run traversal must visit the singleton. For each fixed word of module runs the count is the product of ordered path-cover counts of each module; distinct run decompositions give distinct paths. The one-run count for \(A\) is 25 versus 33. The two-run count is \(\sum_{\varnothing\ne S\subsetneq V(A)}H(A[S])H(A[V\setminus S])\), equal to 254 versus 270. A direct subset path recurrence gives these integers, starting with \(d(\{i\},i)=1\) and extending by each forward arc to a site not yet used. Thus the second board wins on every run type with positive exterior factor. At \(t=1\) the exact path counts are \(3\cdot25+254=329\) and \(3\cdot33+270=369\). This proves the joint-spectrum and matched-score obstruction in strongly connected tournaments at every order \(t+7\ge8\). It does not impose strong connectivity at order seven.

Atlas comparison: the [marked root observer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) distinguishes a global summary from the labeled local comparisons that created it. Here the stronger marked resolvent is itself insufficient: the unordered complementary triangle packing, or equivalently the extra ordered two-run type, provides information outside the marked spectral bank. This is a finite/inflated obstruction, not an exclusion on which odd Hamilton heights occur.
