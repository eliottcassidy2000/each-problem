# PR semisimple embedding and marked idempotent budget
Continuation of Neményi's central-simple embedding compiler and [rational Morita coordinates](https://github.com/eliottcassidy2000/each-problem/commit/625869071c60363172a5feba2e373229a5dee9b0).

## Generalization
Let B/K be central simple of degree m over a number field. Let A=product_{i=1}^s A_i, where A_i is central simple of degree n_i over a finite extension E_i/K of degree l_i. All finite multiplication tables and field embeddings are supplied. Put
  C_i=(B tensor_K E_i) tensor_{E_i} A_i^op,
  d_i=ind(C_i),  w_i=l_i n_i d_i.
There is a unital injective K-algebra embedding A -> B iff there exist positive integers t_i with
  sum_i w_i t_i = m.
Moreover B^*-conjugacy classes of such embeddings are in bijection with the solutions t_i. This is an exact positive integer capacity problem, not merely separate embeddability of each factor. Without injectivity allow t_i>=0; unital still requires the equation.

## Proof and compiler
A right A-action on the regular left B-module B commuting with B is the same as a unital K-algebra map A->B, via x·a=x i(a). Equivalently this is a left module for B tensor_K A^op=product_i C_i. A simple C_i-module W_i has E_i-dimension m n_i d_i, hence K-dimension m w_i. Decomposition of B as a module gives precisely the equation; injectivity is equivalent to a nonzero summand for every simple factor. Conversely form V=direct sum_i W_i^{t_i}; its K-dimension is m². As a left B-module V must be regular, since B is simple Artinian with one simple left module and dimension fixes the multiplicity. Any B-linear identification B -> V defines the required embedding. Two identifications differ by right multiplication by an invertible element of B. Two choices of V are isomorphic as B tensor A^op modules exactly when their multiplicities agree, so this also proves the conjugacy assertion.

To implement, compute each C_i index and a minimal left ideal W_i by the trace box and linear generalized inverse. Enumerate 1<=t_i<=m (a bounded integer bank). No determinant grid is actually needed for the cyclic vector in V:
write B=M_b(D) from its primitive idempotent and explicit matrix units F_ij, let P=F_11, identify D=PBP, and use K-linear rank tests to find a left D-basis u_1,...,u_b of PV. Its dimension is b because dim_K V=m². Set v=sum_j F_j1 u_j. Then F_1j v=u_j, so Bv contains PV, and V=sum_i F_i1 PV; thus v is cyclic. Consequently b->bv is an isomorphism. Recover i(a) by the unique K-linear equation i(a)v=v·a.

The same module construction gives a centralizer algebra: End_{B tensor A^op}(V) is a product of M_{t_i}(End_{C_i}(W_i)), with division corners of the appropriate opposite convention. Under the regular B identification, this is opposite to the centralizer of i(A) in B. The centralizer can also be calculated directly as the kernel of the commutators with a K-basis of i(A). Each operation is linear algebra, bounded trace-box or a finite positive integer search, hence primitive recursive; fixed format gives polynomial heights of chosen vectors by minors.

## Example and scope
For A=E finite etale, the formula is sum_i l_i ind(B tensor E_i) t_i=m. For B=M_m(K), it reduces to sum_i l_i t_i=m. Even in the split case individual embeddings need not coexist: for m=5 the fields of degrees 3 and 4 each embed as nonunital factors in a corner but cannot coexist in an injective unital product embedding (3+4>5). For m=6, two degree-two fields give options t_1+t_2=3, hence two conjugacy classes, illustrating that the component names matter. This is a precise algebraic compatibility test; it does not by itself turn a Galois-stable set of geometric curves into an appropriate semisimple algebra, nor solve general cubic rational points.

Three archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846). The budget uses the whole simultaneous module, not a bank of separate compatible traces.
