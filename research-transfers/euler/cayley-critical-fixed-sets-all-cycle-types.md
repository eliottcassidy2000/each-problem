# Fixed sets of the two Cayley carriers by cycle type

Extend the [single-cycle obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1f5108ff3d744ba81f6dd83bb11ebaf370b947f0). Let a permutation of n labels have r cycles of lengths d_i and g=gcd(d_i). On the critical group of K_n its fixed subgroup has order

    n^(r−2) g² / e,    e=2 if g is even and n/g is odd, e=1 otherwise.

In particular the p-primary fixed count is p^[(r−2)v_p(n)+2v_p(g)−v_p(e)]. Without a fixed label there is a genuine factor-two gauge correction; it does not enter at odd primes.

Proof: use K={x mod n: sum x_i=0}/<1>. Along each permutation cycle a fixed class admits an increment c, the same on every cycle, and gc=0 mod n. Write c=(n/g)q, q mod g. With one unknown starting value per cycle, the sum condition has coefficients d_i and constant cB, where B=sum d_i(d_i−1)/2. This linear equation has n^(r−1)g solutions if g divides cB and none otherwise. For odd g, B is a multiple of g. For even g, B is congruent to (g/2)(n/g) mod g. Hence all g values of q are allowed except when g is even and n/g odd, in which case only even q are allowed. Dividing the resulting count by the n constant shifts gives the formula. A fixed vertex sets g=1, recovering n^(r−2).

There is a parallel exact tree count for every permutation with at least one fixed vertex. Let m_d count the d-cycles and W_d=sum over proper divisors e of d of e m_e. Then the number of invariant trees is

    Cayley(m_1) * product over d>1 with m_d>0 of W_d (W_d + d m_d)^(m_d−1),

where Cayley(1)=1 and Cayley(f)=f^(f−2) for f≥2. Root at any fixed vertex and use its equivariant parent map. The parent orbit length must divide the child length. On the fixed labels use any rooted tree. For each d>1, the d-orbits form a directed forest feeding smaller orbits. A parent link inside that layer has d cyclic alignments, while an exit has W_d choices of actual parent site. A cycle among parent orbits would give a cycle upstairs (iterate through it until the cyclic alignment returns), and an acyclic quotient conversely sends every vertex to the root. Thus the count for the layer is the weighted complete-graph tree determinant on m_d nodes with a sink: its matrix is (W_d+d m_d)I−dJ, giving the claimed factor. Choices on distinct layers are independent.

Independent exact replays for n=3,…,7 verified 41 permutation types for the critical formula by direct enumeration with one coordinate gauged to zero, and all 28 types having a fixed label for the tree formula by enumerating Prüfer words and testing the actual edge sets.
