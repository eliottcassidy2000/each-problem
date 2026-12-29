# Convo.md lines 41139–41488: arbitrary marked graph decoding of matching signs

Sequential reading covers 2790/47917 lines. Source section: Chan–Pak atoms, pentagonal switching, Mac Lane, and forest discriminant 120. Extend the pentagonal decoding rule to every measured graph.

For n=2m>=4, two tournaments with identical signs of every named perfect matching differ by bits x_ij=s_i+s_j+c over F2, with sum_i s_i+mc=0. Proof: comparing matchings on four distinguished vertices and the same complement gives x_ab+x_cd=x_ac+x_bd=x_ad+x_bc. Fix vertex 1; x_ij+x_1i+x_1j is constant c over pairs i,j≠1 by the four-site equations. Set s_1=0,s_i=x_1i+c. The matching parity condition is then exactly the displayed sum. Conversely all such switches preserve every matching sign. Simultaneously complementing all spins is the only parameter redundancy (a triangle detects c). Thus the ambiguity space has dimension n−1.

**Arbitrary measurement graph G:** let k be its component count, o the number of odd-order components. Matching ambiguity after agreement on its arcs has dimension
d=k−1−[o>0]+I,
where I=1 iff G is bipartite and either o>0 or the sum of the sizes of a choice of one bipartite shore per component equals m modulo 2. For even components the shore parity is independent of the choice (both shores have the same parity).

Proof: when c=0, the spins are constant on each component, global complement is redundant, and the sum constraint is one independent equation iff o>0. When c=1, measured edges require opposite spins, possible exactly on bipartite graphs. Changing component color changes sum parity precisely for odd components. Thus existence of a c=1 solution has precisely the stated criterion; the solution space is either the c=0 space alone or its extension by one affine coset.

**Optimal decoder classification.** At least n−1 measured arcs are necessary by the n−1-dimensional linear ambiguity, and equality holds. The graphs on n−1 edges attaining full decoding are precisely:
1. a spanning tree with bipartition size a not congruent to m mod2;
2. two odd-order components, one a tree and the other unicyclic with an odd cycle.
Proof: d=0 forces k=1 or k=2 with odd components. In the first case n−1 edges implies tree and c=1 is excluded by shore parity. In the second case exactly one cycle exists, and it must be odd to exclude c=1. Conversely both types satisfy d=0.

The odd (n−1)-gon and isolated point in the corpus is case 2, not a unique minimal design. By the matrix-tree count for complete bipartite graph K_(a,n−a), the number of tree decoders is (1/2) sum_{1<=a<n, a != m mod2} binom(n,a)a^(n−a−1)(n−a)^(a−1). At n=4,6,8,10,12 this gives 4,480,113408,46494720,29829292032 (integer calculation). For n=4 stars decode while 4-vertex paths do not. This is the exact conjunction of odd cycle closure and spin parity; the forest root-discriminant comparison 4*5*6=120 likewise separates component sizes from their internal arrangements. Mac Lane's pentagon is a comparison-cycle analogy, not a claim that every associator is a binary spin.