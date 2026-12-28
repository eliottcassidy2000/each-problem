# Corpus 24 — exact characterization of complementary-rail graphs with uniform spoke-cut tree laws

The conversation obtains 25|S| Petersen trees with a prescribed nonempty spoke subset S by summing the two pentagonal pseudoinverses. We extend this to an all-order *if and only if*, including weighted spoke laws, an integral local test, and a new family of exact tree-count factorizations. This does not solve the further request for a local cut-preserving bijection.

Let G be a simple graph on n>=3 named labels such that both G and its complement Gbar are connected. Form P(G) on two disjoint copies of the label set, with G on one shore, Gbar on the other and the n matching spokes. For a prescribed nonempty S of matching spokes let T(S) count spanning trees using exactly those spokes. Write L,Lbar for the two Laplacians, Pi=I−J/n, and M=L^++Lbar^+.

## Fixed-subset formula and converse

For r in S, contract spoke r and delete every spoke outside S. Initially, with the other selected spokes absent, the joined graph has tau(G)tau(Gbar) spanning trees. For each remaining spoke i, its signed incidence column is represented by the current injection e_i−e_r on each shore, with opposite signs. The transfer Gram for the new edges is precisely the (|S|−1)-square matrix
K_S(i,j)=(e_i−e_r)^T M (e_j−e_r).
The weighted matrix-tree determinant lemma gives the count containing all remaining spokes as the coefficient of their full product: tau(G)tau(Gbar) det K_S. This is exactly T(S): edges in S are required, others absent. The identity follows by solving independent shore currents after identifying r, or directly by grounding the common r on both sides.

Therefore the following conditions are equivalent:
1. T({i,j}) is independent of the distinct named labels i,j.
2. M=c Pi for some positive scalar c.
3. The nonzero eigenvalues of L are contained in {lambda,n−lambda} with lambda(n−lambda)=alpha=n/c.
4. L²−nL+alpha Pi=0.

For (1)->(2), the effective distance D_ij=M_ii+M_jj−2M_ij is constant D for i!=j and zero otherwise. Double centering yields M=−Pi D Pi/2=(D/2)Pi. Conversely (2) makes all pair counts equal. Since Lbar=nI−L on the centered space, both share eigenvectors there and their inverse sum on a mode with eigenvalue t is 1/t+1/(n−t)=n/[t(n−t)]. Positivity follows from both connectedness assumptions, so the other equivalences are immediate.

Under these conditions K_S=c(I+J); its determinant is c^(k−1)k for k=|S|. Thus already equality of the *two-spoke* counts implies the entire cardinality-only law.

## Integral test and exact tree count

The off-diagonal entries of the polynomial identity give alpha/n=mu, an integer >0: for a pair of nonadjacent sites the number of common neighbors equals mu (such a pair exists by connectedness of Gbar). Necessarily c=1/mu. The remaining entries give exact tests on the adjacency board:
- Each vertex degree d satisfies d(n−1−d)=mu(n−1);
- For adjacent i,j the common-neighbor count is mu−n+d_i+d_j;
- For nonadjacent i,j it is mu.
Conversely these local tests imply the polynomial identity directly by computing each entry of L². In particular all degrees belong to a single complementary pair d,n−1−d. In the regular case this is the strongly regular relation lambda_common=mu−n+2d; conference graphs are explicit examples, with d=(n−1)/2 and mu=(n−1)/4. We do not claim a complete classification of nonregular examples.

The matrix-tree theorem gives tau(G)tau(Gbar)=(n mu)^(n−1)/n², since each centered mode contributes product n mu. Substituting the scalar Gram determinant therefore proves
T(S)=n^(n−3) mu^(n−|S|) |S|.
The total tree count is
tau(P(G))=n^(n−2)(mu+1)^(n−1).

In particular the Petersen formula n=5,mu=1 is exactly 5³·2⁴. The 3x3 rook graph n=9,mu=2 gives an 18-vertex complementary-rail graph with 9^7·3^8=31,381,059,609 spanning trees.

## Complete weighted law and independent root register

Assign arbitrary positive weights w_i to spokes and unit edge weights to both shores. Write z=1/mu. The exact weighted tree enumerator is
Z(w)=tau(G)tau(Gbar) sum_i w_i prod_(j!=i)(1+z w_j).
This follows by expanding, because every k-subset arises once for each of its k elements. A marked sampling rule is now exact: first choose i with probability proportional to w_i prod_(j!=i)(1+z w_j); include i and include each other spoke independently with probability z w_j/(1+z w_j). Then the marginal spoke subset agrees with the weighted spanning-tree law. Conditional on a subset S, the auxiliary root is uniform in S. For common unit weights the first mark is uniform and the other n−1 inclusion bits are independent Bernoulli(1/(mu+1)). Petersen's four fair binary choices are the mu=1 special case, not a universal binary law at all n.

This is an equality of the physical subset law and a marked product measure, not a constructive assignment of the remaining rail edges. The direct surgery problem requires a compatible lift within each subset, which the determinant alone does not provide.

## Independent exact replay

The direct contraction/deletion construction was evaluated by Bareiss reduced-Laplacian determinants, with no pseudoinverse arithmetic, for every nonempty subset in the pentagonal case and the 3x3 rook case:
```
[
  {
    "n": 5,
    "mu": 1,
    "ok": 31,
    "total": 31,
    "trees": "2000",
    "by": {
      "1": "25",
      "2": "50",
      "3": "75",
      "4": "100",
      "5": "125"
    }
  },
  {
    "n": 9,
    "mu": 2,
    "ok": 511,
    "total": 511,
    "trees": "31381059609",
    "by": {
      "1": "136048896",
      "2": "136048896",
      "3": "102036672",
      "4": "68024448",
      "5": "42515280",
      "6": "25509168",
      "7": "14880348",
      "8": "8503056",
      "9": "4782969"
    }
  }
]
```
All 542 subset counts agree. This supplies the next exact micro-to-macro tree count, while the weighted characterization proves the whole infinite class.

Three archive lenses: [marked half-trace Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [Cayley reconstruction register](https://github.com/eliottcassidy2000/each-problem/commit/a3ce9147845e1338b59b5408febbea174f3e0c53), [named cut-preserving surgery](https://github.com/eliottcassidy2000/each-problem/commit/4c19d0a001327f18b81ad5993017eceaa76d4136). The independently reviewed [odd Kneser integral splitting](https://github.com/eliottcassidy2000/proven-conjectures/commit/38e6bb1f5d9b9d55084b8a090eba4a3a22db4f6d) gives a different exact tree correspondence using critical groups; here two-spoke marks alone determine the entire subset law, but do not preserve a named rotor-routing lift.
