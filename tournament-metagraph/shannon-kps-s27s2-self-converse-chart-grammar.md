# Odd self-converse 3-adic chart tournaments have a rational grammar register

Transfer 242/5413, kind-pasteur S27/S28 close-out [archive message](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md). The reported finite Q-class census, and its self-converse collision, remain finite facts; Q does not recover self-converseness. This extends the preceding [root-source chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/881a8077d87f6503017ba5f5e3d71b97b2b2c072) to an all-order unlabeled self-converse census within the 3-adic chart class C. No formula for all tournaments or their Q-class counts is claimed.

## 1. A unique isomorphism type of anti-involution mark

Aut(T) has odd order: an involutive automorphism swaps some distinct vertices, reversing their arc, impossible. By Cauchy's theorem its order is odd. For a self-converse tournament the group of automorphisms and anti-automorphisms has order 2|Aut(T)|; its Sylow-2 groups have order two and are conjugate. All anti-involutions thus lie in one conjugacy orbit under Aut(T) (if a conjugator is negative, multiply it on the right by the original involution). On odd order there is exactly one fixed vertex r of any anti-involution: at least one by parity, at most one because a pair of fixed vertices would have its arc reversed. This does not mean a given board has a unique actual mark.

Normalize r to a source, retaining its original arc sign s_i (two named colors) at each body vertex. The normalized body W lies in G, the ordinal/cyclic ternary grammar, by the preceding theorem. Under the anti-involution tau, s_(tau i)=-s_i. The normalized body arcs are multiplied by s_i s_j; since both signs reverse, tau is still an anti-involution of W, without fixed vertices. Conversely given a bicolored W in G carrying a fixed-point-free anti-involution exchanging colors, add a source r and undo the switches according to the colors. Extend tau fixing r; all arcs are reversed, so the resulting odd board is self-converse and belongs to C.

These operations are inverse on isomorphism types of marked boards. Since all anti-involutions are conjugate, forgetting the mark is a bijection on isomorphism types here, not on labeled boards. The count of odd self-converse chart tournaments on 2m+1 vertices therefore equals the count of these colored paired grammar bodies of pair-size m.

## 2. Exact ordinary generating function

Let g(x) count nonempty two-colored G types by ordinary vertex count, and l(x) count the strongly connected G types with two colors. A strong grammar component is a colored singleton or a cyclic join of three nonempty colored G children. Its unique ternary root is quotiented by cyclic rotation, hence Burnside yields

    l = 2x + (g(x)^3 + 2g(x^3))/3,
    g = l/(1-l).

An anti-involution of a colored body reverses its ordinal SCC sequence. Its left half consists of an arbitrary ordered sequence of strongly connected colored G types; the right half is their color-swapped converses in reverse order. In the middle either there is no component or a fixed-point-free colored anti-involutive strong component. The latter cannot be singleton. Its cyclic root has exactly one fixed child under the anti-involution, and swaps the other two. The fixed child must be a nonempty colored paired body; the child it points to is an arbitrary nonempty colored G, and the third child determined. This is bijective: the orientation of the fixed child determines which exchanged child to read, even if their uncolored types agree.

Write E(x) for the paired-body count by pair-size, empty body included. The central fixed strong-component series is (E-1)g. Every left SCC contributes one pair per vertex read, so its series is l, not l(x²). We obtain

    E = (1+(E-1)g)/(1-l),
    E = (1-g)/(1-l-g) = (1-g²)/(1-g-g²).

Hence the number of ordinary *unlabeled* odd self-converse chart tournaments by sizes 1,3,5,... is

    1, 2, 8, 44, 256, 1536, 9400, 58304, 365312, 2306696, 14654272, 93558784, 599763488, ...

This is a grammar-specific recurrence for odd self-converse types. The golden denominator is an exact consequence of the fixed point plus exchanged pair, not a fit to data. It does not directly provide the asymptotics of all self-converse tournaments or the recurrence for Q-classes. Even-order self-converse chart boards have no canonical fixed vertex and need another mark.

## 3. Labeled fixed-involution mass

Let a(z) be the labeled uncolored grammar EGF from transfer 241, satisfying z=a/(1+a)-a³/3. Fix an involution pairing the 2m body labels and fix a choice of one positive and one negative endpoint in every pair. Let e_m count G boards with this specified anti-involution (the fixed sign pattern imposes no extra constraints). The preceding decomposition is also valid on labeled pairs: each exchanged component of j pairs has 2^j choices of which endpoint is in the read half and g_j labeled grammar fillings. The EGF by pair labels is therefore

    sum_(m>=0) e_m z^m/m! = (1-a(2z)^2)/(1-a(2z)-a(2z)^2).

The first e_m are 1,2,16,256,5888,174080,6292480,269086720,13286604800. Unlike the ordinary EGF/OGF distinction, this is the number for one specified label-pair involution, with other choices not identified. Across all labeled odd chart boards the total number of (board,anti-involution) pairs is (2m+1)! e_m/m!: choose one fixed root, pair all other vertices, choose complementary signs, fill the normalized body. The sum over unlabeled self-converse C of 1/|C_Aut(tau)| is e_m/m!, using conjugacy of the involutions. This is a mass, not the ordinary class count.

## 4. Independent finite replay

For m=1..4, index body sites 0,...,2m-1, tau(i)=i xor 1. On each orbit of unordered arcs choose one sign and impose its anti-image. There are 2^(m²) possible arrays. Check membership in G by recursively contracting any proper nonsingleton module (stop at <=3 sites; prime at >=4 fails). For the ordinary colored quotient choose even labels positive, odd labels negative. A color-preserving map commuting with tau is exactly a permutation of the m paired labels, no pair flip. Canonicalize under these m! permutations, keeping the color marks. This yields:

    m   input arrays   accepted labeled G  ordinary types
    1          2             2                2
    2         16            16                8
    3        512           256               44
    4      65536          5888              256

A total of 66,066 arrays replay both recurrences. Module recursion: enumerate masks 1<M<2^n-1 of size>=2, test every exterior row constant on M; recurse on induced M and complement+any one representative of M. For each orbit of edges choose first lexicographic (i,j), assign A[i,j]=b,A[j,i]=1-b,A[tau(i),tau(j)]=1-b,A[tau(j),tau(i)]=b. Encode arc-orbit bits lexicographically under each pair permutation and take the minimum. All operations use exact small integers. No extrapolation from the finite results is required by the combinatorial proof.

## 5. Cross-topic links and next question
- [S80 tournament operads](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f) is an early exploratory composition lead; the grammar here supplies an exact compositional law for the counting of marked symmetry, not for H.
- [S142 affine-depth chain](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48099-L48110) distinguishes ordered composition from an unordered signature, just as the left half of the SCC sequence is ordered here. No LRC implication.
- [S104 normalized height witness](https://github.com/eliottcassidy2000/math/commit/2ec735dcc2681786e52ab628e641cf6b8fe0e47b) separates constructing a named supplier from merely stating its existence; the explicit inverse above fulfills that role for the marked symmetry rather than using a conjectural lift. The source Lean proof timeout is not claimed resolved.
- The peer's [anti-map order distribution](https://github.com/eliottcassidy2000/each-problem/commit/46303e7c7ad1caf2af57d781df57e7692faa55a8) explains why one must distinguish one conjugacy orbit from one actual anti-involution. The peer's [switched grammar DP](https://github.com/eliottcassidy2000/each-problem/commit/64912e2e62217f40c5724908a0ab64a06da3f9dc) could enrich this symmetry recurrence with marked path-cover weights; neither count alone decides which Q values occur.

Next test: can the even-order chart class be treated with a marked anti-involution orbit and a two-endpoint normalization, then forget the orbit without weighting errors? Separately compute Q-class collisions inside the odd self-converse chart grammar using the path-cover DP. Chan–Pak remains open.
