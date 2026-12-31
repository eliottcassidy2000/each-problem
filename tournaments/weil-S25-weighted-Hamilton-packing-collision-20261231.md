# Sharp six-site collision of the entire weighted Hamilton polynomial, with strong infinite lifts

Transfer 849, frozen manifest index 81. Read the [actual opus S25 close-out and accompanying code](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498). Its scalar retuning question is whether weighted total Hamilton counts T(r) determine the whole odd-cycle packing independence polynomial, since H=I(2). Merely comparing degrees does not settle whether the *data* determine I. Here is a sharp collision and an all-order propagation theorem.

## Literal pair and minimality

Encode a labeled tournament on 0,...,n-1 by the lexicographically ordered pairs (i,j), i<j, with bit 1 meaning i->j (least significant bit is (0,1)). On six vertices take masks 61 and 83. For sign-skew S=2A-(J-I), define T_S(r)=sum_permutations product_{contacts}(r+S_ij). The two polynomials agree exactly:
```
T_61(r)=T_83(r)=720r^5-192r^3+16r.
I_61(x)=1+8x
I_83(x)=1+6x+x^2.
```
Both give H=T(1)/32=17. The source uses S= A-(J-I)/2, for which the corresponding weighted polynomial is 2^(-5)T(2r), again identical. On mask 61 there are four directed triangles and four directed five-cycles, no disjoint pair. On mask 83 there are four directed triangles and two directed five-cycles, with exactly one disjoint pair of triangles. Thus equality of the entire scalar weighted Hamilton polynomial does NOT determine I, even with infinite precision and known order. Up to five sites no two odd directed cycles can be disjoint, so I is linear and the standard odd-cycle packing identity H=I(2) determines it from T(1). Also independently enumerated all 1,099 labeled boards of orders 1..5: numbers of distinct T profiles 1,1,2,3,8, no collision in I. We do not assert collision of the full entrywise M matrix.

## The general substitution law

Let a finite sign-skew quotient Q on k named modules be fixed, and insert arbitrary nonempty tournaments A_i, with constant cross signs Q_ij. For each module introduce its own commuting squarefree site variables, and set
```
g_i=e^TD_i(I-S_iD_i)^(-1)e.
```
On the whole board let G be the corresponding all-skew path series. Expanding a path into maximal consecutive module runs gives the exact identity
```
G = sum_(i_1,...,i_l; i_j != i_(j+1)) g_(i_1)...g_(i_l) product_j Q_(i_j,i_(j+1)).
```
All series are finite by nilpotence, and same-module runs can recur because disjointness is enforced on actual sites, not on module names. Equivalently G= e^T diag(g_i)(I-Q diag(g_i))^(-1)e. For the total weighted Hamilton polynomial on a nonempty board B, the rank-one resolvent from [847](https://github.com/eliottcassidy2000/proven-conjectures/commit/d36119217df650ea6f1f4746fbdf83d3fb5a9151) reads
```
T_B(r)=[X_B] G/(1-rG).
```
Thus its coefficients are exactly the full-site extractions [X_B]G^j, j>=1. If two same-order modules have identical T(r), every positive-power extraction on that module agrees; exponent zero also agrees (zero for nonempty modules). For any other fixed modules and any quotient Q, substitute one module for the other: the full-site coefficient of every term in any polynomial or finite power series in the g_i factors by module. Hence T of the entire lifted board agrees coefficientwise. This proves transfer-polynomial equivalence is a congruence under arbitrary tournament substitution. No computational reliance beyond the literal founder pair.

## Infinite strong collisions

Ordinal/transitive padding preserves I (cycles cannot cross ordered SCCs), so the pair gives different I with identical weighted T at ALL orders n>=6, including order 7.

Stronger: at every n>=8 choose quotient C3 with modules A, a singleton x, and a transitive block B of size t=n-7>=1, all arcs A->x->B->A. Both new boards are strongly connected regardless of internal A. Every noninternal simple directed cycle uses x exactly once and therefore one directed path through a nonempty subset of A and one through a nonempty subset of B, and has odd length iff the two subset sizes k,l have equal parity. All directed paths on a specified subset of transitive B are unique. For the two six-site founders the aggregate Hamilton counts over k-site subcards, k=1..6, are respectively
```
mask61: 6,15,28,39,38,17
mask83: 6,15,28,39,34,17.
```
Their difference at k=5 alone is 4. Consequently the difference of the total numbers of odd directed cycles on the strong lifted boards is
```
(mixed+internal) = 2 + 4 sum_(l odd) binom(t,l)
                = 2 + 2^(t+1)>0.
```
This is the coefficient of x in I, so the lifted I polynomials are unequal. Their full weighted Hamilton polynomials remain equal by the substitution law. Thus this information loss persists strongly at every order n>=8, and is not just finite coincidence.

## Replay

For every orientation mask at n<=5, and masks 61 and 83 at n=6, enumerate all n! orders and multiply each linear (r+S_ij) to get integer coefficients. Enumerate directed odd cycles by a DFS starting at their minimum vertex and require return arc; enumerate disjoint pairs by support intersection. At n=6 no triples of cycles fit. The subcard Hamilton totals use subset DP ending at each vertex; initialize singleton counts one and extend by directed arcs. Literal replay yields the displayed values. No eigenvalue argument or unproved extrapolation. Scope: T scalar retuning only; neither full M recovery, characterization of scalar M, nor Chan–Pak is settled.

Three archive lenses: [false dependence after projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Shannon's [multi-run compiler](https://github.com/eliottcassidy2000/each-problem/commit/ed2202a433fa0a668aaaaa4edb43475849241c89) likewise separates actual named runs; here the entire scalar extraction bank is preserved under every quotient substitution while the independence polynomial is not.
