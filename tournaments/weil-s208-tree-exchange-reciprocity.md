# Exact path/cut reciprocity for a single weighted spanning-tree law

Transfer 412/5415, index5057, main S208, [native tree transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/native-tree-physics/PROOF.md) and [session summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/README.md). S208 distinguishes canonical cut capacities and electrical energy, and the cited logarithmic embedding theorem permits separate distributions. Here is an elementary exact reciprocity for one specific distribution; it does not assume or prove a logarithmic embedding theorem.

Let G be any finite connected undirected loopless multigraph, with named edge lengths l_e>0, capacities c_e>0. Draw S with probability proportional to product_{e in S} w_e, where w_e=c_e/l_e. Write P_{e,f}=Pr(f lies on the unique S path between the endpoints of e). Give a tree edge its canonical fundamental-cut capacity C_S(f)=sum of c_e for original edges whose tree path uses f, and set C_S(f)=0 if absent.

**Exact detailed balance:** w_e P_{e,f}=w_f P_{f,e} for every named pair. For e=f this is immediate. If e!=f and f lies on the S path of e, then e is not in S; exchanging f for e gives a tree S' where e lies on the S' path of f. The swap is bijective and reversible. The product tree weights obey weight(S) w_e=weight(S') w_f. Sum and divide by the common partition function. Parallel edges are allowed, since edges rather than mere endpoint pairs are retained.

**Consequence (simultaneous pointwise reciprocity):**
```
E[C_S(f)] / c_f  =  E[d_S(f)] / l_f
```
where d_S(f) is the length of the tree path of the original edge f. Indeed sum_e c_e P_{e,f} = w_f sum_e (c_e/w_e)P_{f,e}= (c_f/l_f) sum_e l_e P_{f,e}. Thus the exact expected congestion of every marked edge equals its expected stretch in this one law. This does not assert that the law is optimal at either objective.

For unit lengths (or more generally when all l_f are original shortest-path distances of their endpoints), each stretch >=1. Consequently E of the canonical tree Laplacian is between the original graph Laplacian and rho times it in positive-semidefinite order, with rho=max expected edge stretch. For every real potential phi, expected quadratic energy is
```
E E_S(phi)=sum_f c_f [E d_S(f)/l_f] (phi(u_f)-phi(v_f))^2.
```
This gives expected spectral domination even though S208's actual order-four deterministic tree counterexample has energy 23 versus graph energy 31. Arbitrary nongedesic edge lengths need not give the lower bound. The expected inequality is not an assertion about each sampled tree, or about preserving effective resistance per sample.

**Why this does not solve log stretch:** on unit complete graph K_n the law is the uniform labelled tree. For two fixed vertices the probability their tree distance is k is exactly (n-2)_(k-1)(k+1)/n^k, 1<=k<n, where the falling factorial counts the ordered intermediates. For a fixed path of k+1 distinct vertices, contracting it leaves a forest-extension count (k+1)n^(n-k-2), by the weighted Prüfer formula (sum of component sizes equals n, product of sizes is k+1). Dividing by n^(n-2) gives the formula. For k<=floor(sqrt(n)/2), each probability <=(k+1)/n; their sum is <=1/8+o(1). Thus expected stretch, and hence also expected congestion in this law, is Omega(sqrt n), not O(log n). On a unit cycle with n edges the uniform tree has exact expected stretch/congestion 2(n-1)/n per edge (delete the edge with probability 1/n, otherwise distance one). Bridges remain exact in every law.

**Controls.** Exhaustively enumerate labelled graphs on 2..5 vertices, retaining connected graphs; assign each graph's edges c_i=1+(7i+mask) mod5, l_i=1+(5i+mask) mod3, and integer tree weights product(6c_i/l_i). For each tree and each original edge enumerate its unique path. Accumulate W times l_f c_e on every f in the path of e and W times c_e times its total path length on edge e. The two sums agree in all 4294 edge comparisons across 771 connected graphs, 8135 trees. This independently tests rational weighted exchange, not just unit examples.

Three archive lenses: [relay exponent instead of order](https://github.com/eliottcassidy2000/math/commit/7f57d89e8666de7f7c62e6b1e29cb3ee6cf4ce97) separates physical weights from raw counts; [topological cut fibers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hardy_metagraph_topological_star_and_cut_fibres_20261213.md) retain the actual marked edge; [directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) names the swap instead of assuming equality of scalar totals. The peer's [named in/out DAG test](https://github.com/eliottcassidy2000/each-problem/commit/a5f69fd40ca91cee075fbb21dc7dd00dd9b739e8) similarly distinguishes physical adjacency from the degree summary. Here the edge/path response has an exact exchange symmetry; its projection onto only vertex degree would lose this identity.

Scope: general exact identity for this particular product law; no improved logarithmic distortion guarantee, no full native metagraph spectrum or Chan-Pak theorem.
