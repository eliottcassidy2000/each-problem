# Component factorials put the largest Walsh–Smith exponent at M−n+O(n/log n)

Let B be the integer signed Walsh orbit matrix of the [even graph–tournament transport](https://github.com/eliottcassidy2000/each-problem/commit/5bd971de8a7e826fb257e0f5ecb42950d5327fd1), M=binom(n,2), and let A be the reverse matrix with BA=2^M I. The largest Smith exponent of B satisfies
[
M-n+s_2(n) le e_{max}(B)le M-n+O(n/log n).
]
Here s₂ is binary digit sum. The result uses the same factorial mechanism as simultaneous invariant deletion, now applied to the observed partial arc pattern. It complements the [finite-support low layers](https://github.com/eliottcassidy2000/each-problem/commit/d475d1967e67f675b2be99822a45f5c996f05fe0) and does not give the largest exponent exactly.

For an even graph G and a tournament class T, expand the reverse sum using x_e=1−2y_e:
[
A_{G,T}=sum_{Ssubseteq E(G)}(-2)^{|S|}C_T(S),
]
where C_T(S) is the number of labeled copies of T in which every edge in S is opposite to the reference direction. The constraint is a partial directed graph D_S, with absent coordinates unconstrained (not required absent). Its automorphism group acts on these copies. Every stabilizer lies in a tournament automorphism group and is therefore odd. This proves divisibility of C_T(S) by the full 2-part of |Aut(D_S)|, even when the count is zero. In particular the unused r vertices contribute r!, and m_Q isomorphic nontrivial connected components of oriented type Q contribute m_Q!. This gives the graph-specific bound
[
v_2(A_{G,T})ge min_{Ssubseteq E(G)}igl(|S|+v_2(r!)+sum_Q v_2(m_Q!)igr).
]
One can also include the factors |Aut(Q)| per copy in that bound.

Write a_Q and b_Q for the edge and vertex counts of Q. Legendre's formula turns each term into
[
n-s_2(r)+sum_Q [(a_Q-b_Q+1)m_Q-s_2(m_Q)].
]
Every non-tree component has a_Q≥b_Q, so its entire bracket is nonnegative; it can only help. For a tree the cost is s₂(m_Q). There are at most 8^(j−1) directed tree types on j vertices, by covering them with orientations of rooted plane trees. Summing digit sums over types of size ≤L costs O(8^L log n); types larger than L cost at most Σ m_Q≤n/(L+1). With L=floor((log_8 n)/2) this proves uniform valuation at least n−O(n/log n). In the other direction the empty-graph row has entries |orb(T)|, all with valuation v₂(n!)=n−s₂(n).

Finally the finite list of Smith exponents of A is the reversed complementary list to those of B, because A=2^M B^(-1) and unimodular equivalence over the 2-adic integers inverts the diagonal. Its smallest exponent is the minimum valuation of the entries of A. Apply the two bounds to obtain the displayed interval.
