# Corpus C022 — complementary rail spanning trees: complete support law

Source coverage: forwarded conversation, lines 10501–11000 (full 500-line chunk personally read). This note contains only the mathematical extension, not transcript text.

## A necessary and sufficient observer

Let G,H be connected undirected simple graphs on the same named n-site carrier, n≥3. Form two disjoint rails and join corresponding sites by n matching edges ("spokes"). Write τ_G,τ_H for the rail tree counts, L_G^+,L_H^+ for the Laplacian pseudoinverses and P=I−J/n.

For each nonempty S, write τ_S for the number of spanning trees using exactly the spokes S (not merely some edges from S). The following are equivalent:
1. The count τ_S for all two-element sets S is independent of the selected pair.
2. L_G^+ + L_H^+ = cP for a positive scalar c.
3. For every k and every |S|=k, τ_S=k τ_G τ_H c^(k−1).

Proof of exact subset formula: fix r ∈ S, include and contract its spoke, discard every unselected spoke. Initially the rails meet at just this root, and the tree count is τ_Gτ_H. Add variables z_i on the other k−1 spokes. The reduced Laplacian determinant is the initial tree count times det(I+diag(z_i)K), with K_ij=(e_i−e_r)^T(L_G^++L_H^+)(e_j−e_r). The coefficient of the full product of z_i counts precisely trees using every selected spoke. Thus τ_S=τ_Gτ_H det K. In case 2, K=c(I+J) of size k−1 and det K=c^(k−1)k. Conversely k=2 gives constant squared distance of the centered positive definite form B=L_G^++L_H^+ on all e_i−e_j. The standard double-centering identity B=−P R P/2, R_ij=(e_i−e_j)^T B(e_i−e_j), implies B=cP. This supplies necessity, not merely a sufficient symmetry explanation.

## Complementary rails and exact arithmetic

If H is the graph complement of G, L_G+L_H=nP and these operators commute on the zero-sum space. Hence case 2 is equivalent to L_G L_H=nμ P with μ=1/c. On each off-diagonal position the identity L_G²−nL_G=−nμP says:
- nonadjacent i,j have exactly μ common neighbors in G;
- adjacent i,j have exactly μ+d_i+d_j−n common neighbors.
The diagonal identity says d_i(n−1−d_i)=μ(n−1), so every degree is one of two complementary values. The nonadjacent condition ensures μ is a positive integer (G not complete because its complement is connected). These entrywise conditions are also sufficient. This works for irregular graphs, without asserting existence of every numerical parameter set.

The product of the nonzero rail eigenvalues gives τ_Gτ_H=(nμ)^(n−1)/n². Consequently
  τ_S = k n^(n−3) μ^(n−k),
  τ(two rails + all spokes) = n^(n−2)(μ+1)^(n−1).
The second identity sums k binom(n,k) μ^(n−k). It gives a uniform Prüfer/cardinality dictionary: choose a named r in S, n−3 unconstrained n-ary symbols, and a μ-color for each unused site. The extra selected sites have one color; all n−1 nonroot sites collectively have μ+1 choices. It is an exact counting dictionary, not a claim of a local cut-preserving bijection or group-equivariant equivalence.

## Infinite Petersen-type family

For a Paley conference graph of prime-power order n≡1 mod 4, n≥5, G is the graph of nonzero square differences over F_n. It is regular of degree (n−1)/2, with adjacent common neighbor count (n−5)/4 and nonadjacent count (n−1)/4. For completeness, write χ for the quadratic character, χ(0)=0. For a≠0, sum_x χ(x)χ(x−a)=−1: the conic y²=x(x−a) becomes (2x−a−2y)(2x−a+2y)=a², giving n−1 solutions. Expanding the product of square-indicator factors away from endpoints x=0,a gives (n−3−2χ(a))/4; here χ(−1)=1. Thus μ=(n−1)/4; all hypotheses are checked. In particular Petersen's 2000 is recovered at n=5, and for n=9 and n=13 the counts are 31,381,059,609 and 30,067,462,037,403,860,992 respectively.

For a uniform spanning tree of any complementary pair satisfying the condition, choose a distinguished spoke uniformly among its actual selected spokes. The formula for τ_S/k makes the distinguished spoke uniform among n sites, and independently each of the other sites is selected with probability 1/(μ+1). Thus the number of spokes has the exact distribution
  K = 1 + Bin(n−1,1/(μ+1)).
For conference rails K=1+Bin(n−1,4/(n+3)) → 1+Poisson(4) in distribution. The one-spoke probability tends to exp(−4). This is a full law for the literal support, not merely its mean or total tree count. No claim of independent rail-cut locations follows.

## Independent finite replay
Exact integer determinant after contracting selected spokes and deleting all unselected ones: every 31 nonempty set at n=5, all 511 at n=9 (field F_3[i], i²=−1), 301 sets at prime n=13 (pair bank and evenly sampled masks + full), and three full matching graphs; 843 support counts, all matches. Full graph counts printed above, n=9 9^7*3^8. As a separate small check, all 33,864 labeled simple graphs of orders 3–6 were tested by the degree/common-neighbor entry criterion; the only matches were the twelve labeled pentagons at n=5. This census is not needed for the general proof.

## Connections and scope
- https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0 : independent-index argument. Here the independence is proved only *after choosing a distinguished actual spoke*, by the exact support coefficient.
- https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 : rigid-stratum Narayana counts. Changing from support to marked support is analogous to a stratum weight k; it should not be confused with independent uniform tree labels.
- https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138 : transpose collisions. Aggregate tree counts do not recover the full rail resistance form, but its entire two-site deck does via double centering.
- Peer comparison https://github.com/eliottcassidy2000/each-problem/commit/e6f44bd2edc271575a550ca299a50a12d1014c00 : conditional typical SC arc-flip distinctions. Here uniformity is exact on a named support; not a statement about simple graph quotient or independence after forgetting the mark.

The open constructive problem is a uniform cut-preserving reversible surgery, especially for higher conference orders. No Hardy, Chan–Pak, or Collatz conjecture solved here.
