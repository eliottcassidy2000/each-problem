# Three entropy registers of the forced tournament tiling

2026-12-26. Extend the [forced-cover inventory theorem](https://github.com/eliottcassidy2000/each-problem/commit/e0770197d7a290113307b1328734e996221bc809) and the ensuing exact hidden orientation price. All logarithms are base two.

Let Π be a uniform permutation labeling an oriented template F with e arcs, E its labeled directed arc set, U the underlying labeled undirected support, and T the full tournament obtained by fair independent completion. Put A=|Aut(F)|, B=|Aut(underlying F)|, R=B/A, and let D be D_KL(P_T || uniform tournament). The three registers have exact information costs
```
I(Π;T | E)=0,
I(E;T | U)=log R,
I(U;T)=e−log R−D.
```
Given E, there are exactly A equally likely presentations even after seeing T, since T only depends on E. Given U, the R possible oriented templates are equally likely and T determines which orientation occurs on every edge of U. Given U, T is uniform over R*2^(binom(n,2)−e) tournaments. These three counts prove the identities for any fixed oriented template, not only covers.

For a disjoint coherently oriented path/cycle cover, if c is the number of components containing an arc, then R=2^c. Each path reversal and each cycle reflection costs one bit. By contrast, permutations of equally long components and directed cycle rotations are mere presentation multiplicity:
```
A= product_s p_s! * product_s s^(c_s)c_s!,
```
where p_s and c_s count paths and cycles by vertex size, and p_1 counts unused vertices. Each directed cycle has exactly s choices of rotation, and a directed path has no nontrivial automorphism.

In particular, replacing 2r unused sites by r isolated directed edges adds r to both e and c. The unseen matching does not change D, and the *support* information e−c−D remains unchanged. Conditional on the visible core support the locations of the r new edges are also independent of T: all choices have the same likelihood after averaging their orientations. The entire r-bit increase is directional. In contrast a longer coherently oriented run has one reversible bit but also potentially carries support information. The graph mark may know neither kind of presentation labels.

## An arbitrary coarse tiling observer

Let Y be any deterministic statistic of Π, with N_y presentations in a fiber. Given T=t let N_y(t) count those presentations in the fiber whose forced arcs occur in t. Conditional Π is uniform on the compatible presentations because every compatible completion has likelihood 2^(−M+e), M=binom(n,2). Exactly
```
I(Π;T | Y)= E log(N_Y / N_Y(T)).
```
For observables depending only on E, presentation multiplicity cancels in this ratio; quotienting component labels then has no information cost conditional on the physical tile. For arbitrary observers this expression must retain literal compatibility, rather than the mere number of isomorphism classes. This does not assert that the unmarked metagraph projection is Markov.

Example: one directed two-edge path on three sites has two possible orientations over each underlying support. The planted tournament law puts mass 1/2 on cyclic triangles, versus 1/4 in the uniform law; D=½ log(4/3). Its support contributes 1−½ log(4/3) bits, in addition to the one directional bit.

Archive lenses: [paired-tiling entropy gap](https://github.com/eliottcassidy2000/math/commit/d87f612c47f043b2b09cf553ae975a33c3ac7d7d), [rank-histogram entropy](https://github.com/eliottcassidy2000/math/commit/19be424b51bfef360fb45d6cbe694e67ba1c73ad), and [one-stem incidence entropy](https://github.com/eliottcassidy2000/math/commit/c801b313d5ae5f2e99bd0d2eee2ce7d23ed1dfe8). All concern a different witness of information; none identifies raw presentation multiplicity with the posterior cost of a physical observation.
