# S19b: a row-softmax tournament can be entirely a row-normalizer read

Source: [archived S19b extractor and attention components](https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350).

Let L be unrestricted real logits, Z_i=sum_j exp(L_ij), and A their row-softmax. On each named pair the skew log comparison is
D_ij=log(A_ij/A_ji)=L_ij-L_ji+log Z_j-log Z_i.
Thus D differs from the skew logits by a potential difference; triangle circulations are identical. The extractor's strict comparison A_ij>A_ji uses the sign of D, not the sign of the skew logits. Ties omit arcs. In particular, if L is symmetric then it always returns a transitive tournament when the normalizers are distinct, although the pairwise comparison field before row normalization was identically zero. Tied normalizers give an ordered partition with no edges inside any tie block.

There is an exact gauge-invariant recovery. Write D^0_ij=D_ij-(r_i-r_j)/n, r_i=sum_j D_ij. It has zero row sums, is unchanged by any potential difference, and is the unique such skew field in its gauge class. For a marked vertex v a different representative is D_ij+D_jv+D_vi; this has all incident entries at v zero. This is a complete invariant modulo potentials: vanishing triangle circulations force a potential by the marked-vertex formula. It retains literal oriented disagreements, not just a norm or a total cycle count.

Contrast: every tournament occurs as the comparison of some positive row-stochastic A. Choose the off-diagonal entries to be 2/(3n) in the winner direction and 1/(3n) in the other direction; put 1 minus the off-diagonal row sum on each diagonal. Taking logits log A makes this exact. Hence the transitive restriction comes from symmetric logits, not from positivity or stochasticity. This is an exact observer audit, not a training-performance claim.