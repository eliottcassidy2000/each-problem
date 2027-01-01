# The exact quadratic register of all one-apex Hamilton contexts

For a tournament T on named V, add one apex x and let z_v=1 mean x→v (zero means v→x). Let s_v and e_v count old Hamilton paths starting and ending at v. For distinct u,v put
```
L_uv = sum_{A⊆V : u∈A, v∉A} H_end(T[A],u) H_start(T[V−A],v).
```
It counts ordered splits with the path before the apex ending at u and the path after it starting at v. The omitted connecting arc u→v is not required: deleting the apex may leave an orphan.

The ordinary count of the enlarged tournament is exactly the multilinear Boolean polynomial
```
H_x(z) = H(T) + sum_v b_v z_v − sum_{u<v} (L_uv+L_vu) z_u z_v,
b_v = s_v−e_v+sum_{u≠v} L_uv.
```
Indeed x at an end contributes Σ_v[z_v s_v+(1−z_v)e_v]; x interior contributes Σ_{u≠v}(1−z_u)z_v L_uv. These cases are disjoint and exhaustive.

Hence all possible one-apex contexts are characterized exactly by H, the n linear reads b_v and the symmetric split sums. Only a baseline apex, single-arc deviations, and two-arc deviations are required to recover and evaluate the entire table, over the integers or any modulus (no division). In fact the all-ones apex also gives H, implying Σ b_v=Σ_{u<v}(L_uv+L_vu). No claim is made that the remaining individual L_uv can or cannot be inferred by other identities specific to tournaments.

For the [lex-profile collision](https://github.com/eliottcassidy2000/each-problem/commit/cb38f1079d79324632ad26237dca91beb6135b01), the v=0 singleton on the all-losing baseline gives 259 versus 251. On the all-winning baseline the opposite single-arc deviation gives 169 versus 177. Both distinguish with one physical port despite equality of complete unmarked lex profiles. The two directions are not interchangeable. The general quadratic register includes orphan cases and does not assume vertex-deletion data as an input oracle.
