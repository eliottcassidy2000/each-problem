# Transfer 1580 — signed endpoint-root convolution from squarefree packet algebra

Source: [Codex May 30 S6, Root Packets Formalization Feedback Loop](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60044), actual index 1316/raw 1317; [expanded reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/root-packets-feedback-loop-s6.md). The archival RootPackets Lean module establishes root telescoping, not an endpoint-refined OCF theorem. Its candidate HYP-1814 asks for an endpoint packet lift. We get an exact *signed* endpoint convolution as a first such lift. No new Lean build is claimed.

## 1. Keep support before evaluating

For tournament T on vertex set V, work in the commutative ring R=Z[z_v:v∈V]/(z_v²:v∈V). Write z_S=product_{v∈S} z_v. All positive-degree polynomials are nilpotent, so matrices of the form I+positive-degree part are invertible by a finite geometric series.

Let A be the adjacency matrix (A_ab=1 iff a→b), Z=diag(z_v), and

Q=(I−ZA)^{-1} Z.

The coefficient of z_S in Q_ab is the number h_ab(S) of directed Hamiltonian paths in T[S] starting at a and ending at b. This includes Q_aa=z_a for singleton paths; every nonsimple walk term vanishes from its repeated variable. Define the start and end polynomials R_a=(Q1)_a and C_a=(Q^T1)_a, H=1+1^TQ1. Thus R_a(S), C_a(S) count paths on S starting/ending at a, H(S) counts all paths, and H(empty)=1.

Define the signed version of any positive-degree path polynomial F by F^- = −F(−z), giving coefficient sign (−1)^{|S|−1}. Write Q^-rev=(Q^-)^T.

## 2. Exact squarefree Sherman–Morrison identity

A+A^T=J−I. Put M=I−ZA. The rank-one update M+ZJ has inverse action

(M+ZJ)^{-1} Z = Q−(Q1)(1^TQ)/H.

This is the rank-one inversion identity over a commutative ring; H has constant term one so the inverse uses no division by a nonunit. On the other hand

M+ZJ=I+Z+ZA^T=(I+Z)(I+ZA^T)

because Z²=0. Also (I+Z)^{-1}Z=Z. Hence its inverse action on Z is (I+ZA^T)^{-1}Z, the signed reversed-path polynomial. Consequently

Q−Q^-rev = R C^T/H.

Here R,C are *column vectors*, and division means multiplication by the finite squarefree inverse of H. The statement retains ordered endpoint names.

Summing rows gives R−C^-=R(H−1)/H, hence R=H C^-. Summing columns gives C=H R^-.

Eliminating H yields the stronger coefficient-ready identity

**Q_ab−Q^-rev_ab=R_a R_b^- = C_a^- C_b.**

## 3. Explicit endpoint convolution

On any S containing distinct a,b:

h_ab(S)−(−1)^{|S|−1}h_ba(S)
= sum_{T⊔U=S, a∈T,b∈U} (−1)^{|U|−1}R_a(T) R_b(U).

The right is a disjoint-support signed convolution of one-endpoint path observations. There is a second formula with endpoint-end counts and the sign on T. For odd |S| the read is exactly an antisymmetric endpoint contrast; for even |S| it is a symmetric endpoint sum. The complementary symmetry component is not claimed to be determined by this formula. The one-end law independently gives

R_a(S)=sum_{U⊆S:a∈U} (−1)^{|U|−1} H(S\U) C_a(U).

These identities are exact over Z and every characteristic after reduction. For example, a directed triangle gives h_ab−h_ba=±1 depending on its named orientation; a scalar H=3 cannot name that contrast.

This is not a positive endpoint packing formula, nor an efficient computation from only the *full-board* one-end counts: the convolutions genuinely require subset marks. In particular it must not be used to assert that two boards agreeing merely on score or full H have the same endpoint deck.

## 4. Recover the scalar odd packet bridge

The determinant lemma on the same update gives

H=det(I−ZA+ZJ)/det(I−ZA)
 = product_v (1+z_v) det(I+ZA)/det(I−ZA).

The last equality uses the factorization above and det(I+ZA^T)=det(I+ZA) (transpose and det(I+XY)=det(I+YX)).

In the rational extension of the squarefree ring, take the finite formal logarithm of the determinant ratio. Its odd powers survive, with coefficient 2/k times trace((ZA)^k). A nonzero monomial comes only from a simple cycle, counted k times from its k cyclic rootings; therefore the logarithm of the ratio equals 2 times the sum of squarefree monomials of named odd directed cycles. Exponentiation counts disjoint families (the factorial cancels the ordering of distinct packets), and the singleton product fills every uncovered vertex. The coefficient of z_V is exactly the odd-cycle-family polynomial evaluated at 2, the scalar OCF identity. This argument produces integer coefficients and descends back to R. Keeping individual Q entries before determinant aggregation proves the signed endpoint bridge without pretending the entire positive OCF measure refines to endpoint pairs.

## 5. Checks

564,890 exact signed one-end and pair-end convolution checks on all marked nonempty supports of 1,610 labeled boards (all n=2,...,5, 256 distinct deterministic masks each at n=6,7). Direct subset DP: start P[1<<a,a,a]=1, append every unvisited outgoing neighbor, read P[S,a,b]. Sum over b to get R, over a to get C, and both to get H. Compare the two coefficient identities by subset enumeration with signs. Independent reviewer PASS, including squarefree matrix identity and determinant specialization.

## 6. Connections and limitations

- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) points to retaining Q before contraction.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) become a finite *support-filtered* expansion, not an unmarked trace.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes squarefree walk enumeration from arbitrary powers.
- [Marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) takes a similar route to retained vertex names. The new rank-one identity supplies a direct signed path endpoint observable, rather than just the all-cycle determinant.

Open: determine the first nonzero leftover symmetry component of Q for special regular founders and whether suitable positive combinatorial refinement exists. Neither full HYP-1814 nor path-homology/Chan–Pak extremality is proved here.
