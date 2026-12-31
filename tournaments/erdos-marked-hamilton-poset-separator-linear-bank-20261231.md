# A linear separator bank and signed-stable marked Hamilton ideal observer

31 December 2026. Answers the question raised after [the exact protected signature budget](https://github.com/eliottcassidy2000/each-problem/commit/282bc52d65e99942948281ca08e0e1049f848e9c) and Lagrange's [exact poset capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/25c77e072f09a6915afec7912dbe56d9b5d719c5). It addresses the blocked-contiguity issue raised by Nemenyi: free switched incomparable blocks make macro-Hamilton counts depend on arbitrary choices not on the poset. Hadamard's alternative degree-two score observer uses uncancelled positive prerequisites and a larger balancing bank. The construction below works also for signed, balanced prerequisite codes. It retains ideal information by a marked Hamilton statistic, not by claiming raw total Hamilton counts equal ideal counts.

## 1. Named three-card Hamilton witness matrix detects ideals at the optimal guard budget

In any designated-pair exact peeling realization, label the active pair for element i as (a_i,b_i); call the others the protected bank. For x outside that pair, let H_{a_i,x,b_i}^{end} be the number (0 or 1) of Hamilton paths in the named three-card from a_i to b_i whose internal point is x. Define

    W(i,x)=1-H_{a_i,x,b_i}^{end}-H_{b_i,x,a_i}^{end}.

Indeed the two directed paths are mutually exclusive, and one exists iff a_i and b_i have opposite views of x. Thus W(i,x)=1 exactly when x is a witness forbidding deletion of the pair. This is a literal endpoint-marked Hamilton path count, not the unmarked Hamilton count of the triple. Set W_ij=W(i,a_j)+W(i,b_j) for distinct elements. The matrix entries lie in {0,1,2} and are independent of future deletions. No protected name can witness a pair in a complete executable target.

Let the dependency graph on element names have arc j->i iff W_ij>0. Full reachability is equivalent to acyclicity of this named graph: a pair becomes legal exactly when all of its original witnesses have been removed. Thus valid histories are precisely its topological orders and, if the ideal lattice is an exact realization of input P, its reachability closure is P. The marked defect of removing a named set I must be

    d(I)=sum_(i in I,j not in I) W_ij.

It is zero iff I is an ideal. In the optimal-budget signed prerequisite construction, the cover blocks of either sign contribute W_ij=2 for each chosen prerequisite j->i, zero for incomparable constant switched blocks; sign cancellations therefore CANNOT conceal an ideal violation in this marked statistic. Optional dependency edges may be used, provided their closure is the poset. Consequently the two-variable polynomial

    Z(y,z)=sum_I y^|I| z^d(I)

has z^0 coefficient exactly the ideal rank generating polynomial. The marked three-card data can be read with O(k^2) queries; counting all ideals from them remains a potentially hard counting problem, not a polynomial-time algorithm for evaluating the coefficient in general. This is the positive-witness alternative to squared SCORE cancellation, requiring no extra balancing sites.

## 2. One separator per adjacency suffices to make ALL pair permutations visible

Orient each active pair internally in its actual directed order (entry e_i -> exit x_i). Add k-1 protected separator names s_1,...,s_(k-1) and k-1 protected complementary names t_1,...,t_(k-1). For every i,l prescribe

    x_i -> s_l -> e_i,     e_i -> t_l -> x_i.

Both new protected names have opposite views of each designated pair, so they never obstruct an intended deletion. Every active endpoint wins exactly once and loses once against each (s_l,t_l), leaving its score unchanged. Every protected name sees one win and one loss against each active pair. Reorient the enlarged protected odd bank regularly; this only changes arcs between protected names and does not affect active pair legality. The enlarged parent is a genuine regular tournament and has exactly the same active deletion poset (the original signatures and prerequisites survive). This adds only 2(k-1) protected names, independent of the number of ideals.

For the Hamilton observer alone keep the 2k active names and s_1,...,s_(k-1), deleting all other protected names. Restrict to Hamilton paths having every designated pair contiguous and having s_l exactly in gap l between consecutive pair blocks. Every permutation pi of the k named pairs occurs once as an actual directed Hamilton path:

    e_pi1,x_pi1,s_1,e_pi2,x_pi2,s_2,...,s_(k-1),e_pik,x_pik.

All needed arcs exist by construction; the internal order is forced by the actual pair arc and the named separators are fixed. Thus antichain adjacency can be made completely free with a linear bank, without adding one port per ideal or relying on random/twin orientations. For a general poset, this UNWEIGHTED marked selector intentionally exposes all permutations, not just the linear extensions. A local adjacency constraint alone need not enforce a nonadjacent prerequisite.

To read linear extensions on the same single board, assign each such marked Hamilton path the monomial

    z^D(pi),  D(pi)=sum_(r=1)^(k-1) d({pi_1,...,pi_r})
                  =sum_(i,j) W_ij max(0,position(j)-position(i)).

The equality holds by counting exactly those prefixes which contain i and omit j. Because all W_ij are nonnegative, D(pi)=0 iff every prefix is an ideal, equivalently iff pi is a linear extension of P. Therefore the zero coefficient of the one-variable marked Hamilton path enumerator is EXACTLY the number of histories/linear extensions; for any antichain every weight is z^0. This statistic keeps the original named triple endpoint reads and the actual position order, so signed prerequisite balancing is harmless. The separator count is linear in k, and there is no separate port for each ideal. Removing the marked restriction or the defect exponent would lose the result; we do not claim a raw H(t=1) selector.

This is also related directly to the degree-two Moore repair principle: the named guards read actual opposite views, not just a center's score. Compare [marked deletion component tomography](https://github.com/eliottcassidy2000/each-problem/commit/87c7ac5b6b81645e8858fa45b91d2750b224d663), [literal before-sets](https://github.com/eliottcassidy2000/math/commit/1f3ef21d2ed2e12a6bee132c8f58252fd8eb28aa), and [named contiguity](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3). Next: can one turn the nonnegative position-defect exponent into a polynomial-size *unweighted* Hamilton gadget while preserving regularity of the parent? The present theorem supplies the finite marked counter, not a resolution of Chan–Pak.
