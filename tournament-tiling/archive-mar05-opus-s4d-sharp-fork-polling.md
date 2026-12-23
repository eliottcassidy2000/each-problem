# March 5 opus S4d: sharp ternary range of the marked arc flip

[Historical coefficient calculation](https://github.com/eliottcassidy2000/math/blob/81f49e30bc2829038c26f3a045f554490e688e4f/04-computation/q009_coefficient_proof.py) makes the signed seam variables s linear once their companion differences d are fixed. On actual tournaments the admissible values form a literal cube, and the whole interval of possible signed outcomes has simple endpoints.

For arc i→j write p_w=1[w→i], q_w=1[j→w], d_w=p_w−q_w, s_w=1−p_w−q_w. If d_w≠0 then s_w=0 is forced. Otherwise s_w∈{−1,+1}, freely and independently, by choosing the two local arcs. Fix the entire core W and the d-vector. The flip effect Δ=H(after)−H(before) is exactly −Σ_w c_w s_w, with nonnegative c_w that depend only on the fixed data. This follows directly by splitting a Hamilton path before and after the consecutive marked block. For two nonempty sides, with last predecessor a and first successor b, their contribution difference multiplies the core path counts by

    −[s_a(1−d_b)+s_b(1+d_a)]/2.

For an empty side the corresponding difference is simply minus the remaining endpoint's s. Summing over actual (or weighted nonnegative) core paths gives c_w≥0. Moreover c_w≥start(W,w)+end(W,w) from those empty-side terms.

It follows that the maximum and minimum possible flip effects are ±Σ_(d_w=0)c_w; a maximizer sets all effective s_w=−1, and a minimizer sets all effective s_w=+1. The peak sets are unique precisely when no free c_w vanishes. If W is a nontrivial strong tournament, every vertex is the start and end of at least one Hamilton path, by cutting a Hamilton cycle, so both choices are unique. This last implication needs only a Hamilton cycle in the core.

The full response on the Boolean cube can be read from a base board and one local change per free vertex: toggling both local arcs associated with w changes Δ by exactly 2c_w in magnitude, irrespective of the other choices. This is a sharp range and a separable measurement statement, **not** interval filling: the weighted sign sums may have large holes. In contrast to a coarse shore tabulation, this certificate preserves which named fork carries each coefficient, as in S335's local Price gates and the recent marked matching-bank results.
