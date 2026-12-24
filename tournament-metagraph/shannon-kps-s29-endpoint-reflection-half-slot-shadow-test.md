# A half-slot test for arbitrary uniform-exterior shadow invariance

Transfer 244/5413, kind-pasteur S29 [audited arc-usage multiset packet](https://github.com/eliottcassidy2000/math/blob/6d9b8a067d1356b203f15bc997d57140bce94d1c/05-knowledge/results/kps_s29_arc_usage_multisets_20261113/README.md), THM-5154. The audit confirms the census through order 10, refutes strong reconstruction at 24 (Session 320) and the proposed move group at 12. Whether the multiset determines full Q remains HYP-9680(B), open. We strengthen the [Session 320 module converse-replacement theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/STRONG_SHADOW.md) in a separate direction: an exact necessary-and-sufficient endpoint criterion and a short finite oracle, replacing vertex transitivity as a sufficient assumption.

## 1. Endpoint differences and an exact reciprocity

For a tournament U on n>=2 labeled sites, let D_v(q) count q-slot spanning path covers whose slot 1 starts at v minus those whose slot 1 ends there. Empty slots allowed. These are ordinary integer-valued polynomials in q (the slot is specified, not multiplied by q). Then

    deg D_v <= n-2,
    D_v(1-q)=(-1)^n D_v(q),
    [q^(n-2)] D_v = 2 outdeg(v) - (n-1).

Proof in the commutative ring with squarefree variables z_1,...,z_n (z_i²=0), over Q. Set Z=diag(z_i), A ordinary adjacency, 1 the all-ones vector, R=I-AZ and P=1^T Z R^-1 1, so P sums all nonempty directed paths with their vertex monomials. Let T=1+P. Put S_v=z_v(R^-1 1)_v, E_v=z_v((I-A^T Z)^-1 1)_v. These count paths starting or ending at v. D_v(q)=[z_1...z_n](S_v-E_v)T^(q-1), via the named first slot. This extends polynomially to all q. Path monomials with repeated vertices vanish.

Use A^T=J-I-A. Since Z²=0, I+A^T Z=R(I-Z)+1 z^T where z^T=1^T Z. The rank-one inverse identity gives
```
(I+A^T Z)^(-1)1 = (I+Z)R^-1 1 / T.
```
Indeed z^T(I+Z)R^-1 1=P. Hence E_v(-z)=-S_v(z)/T(z); reversing the roles gives S_v(-z)=-E_v(z)/T(z). Summing over endpoints also gives T(-z)=1/T(z), because path reversal leaves P unchanged in a tournament's converse. Thus Delta=S_v-E_v satisfies Delta(-z)=Delta(z)/T(z). Taking the full-support coefficient yields the claimed reflection: (-1)^n D_v(q)=[z_V]Delta(z)T(z)^(-q)=D_v(1-q).

Delta has no singleton term, so degree is at most n-2. Its degree-two part is sum_(u!=v)(A_vu-A_uv)z_v z_u. In the top q power, T^(q-1) must supply all remaining singletons from (T-1)^(n-2)/(n-2)!, whose coefficient on each remaining squarefree monomial is 1. This gives the displayed leading coefficient. In particular all D_v identically zero forces regularity and odd n.

## 2. Finite endpoint oracle for converse replacements

A tournament module U may be reversed while preserving the complete **labeled unordered-arc use and labeled start/end first moment in each slot, for every q and every uniform exterior**, if and only if every D_v(q) is identically zero.

Sufficiency: freeze the exterior path layout and ordered nonempty runs of U as in Session 320. For j runs the fillings form the F_j(U) ordered covers of U with no empty slots. Write d_(v,j) for the start/end difference in their first run. The binomial coefficient basis in the specified-slot polynomial is
```
D_v(q) = sum_(j>=1) d_(v,j) binom(q-1,j-1).
```
Choose the j-1 other nonempty slots and insert the j ordered runs in order. Thus D identically zero is exactly equality of start/end marginals for every j. Order permutations among the runs give the same equality at every run. Reversing each run preserves unordered internal arc uses and layout count, and the endpoint equality preserves particular exterior-to-v contacts and marked start/end data. No vertex-transitivity assumption is needed. The full labeled induced Q table is unchanged by module reversal even without D=0, by the same unmarked run-reversal argument on restrictions (inherited S320).

Necessity: take just one new sink x uniformly beaten by U. For q slots, the number of covers using the unordered arc {v,x} in slot 1 is exactly the count of U covers whose slot 1 ends at v: delete x bijectively; conversely append x there. After reversing U this reads its original start count. If all these exterior first moments are unchanged, all D_v(q)=0. This necessity allows all uniform exteriors including nonstrong ones; we do not assert it if the tester is constrained to strong exteriors only.

For n=2m+1, D_v is odd about q=1/2 and of degree <=2m-1. The m evaluations q=1,...,m at every vertex suffice (reflection supplies m opposite roots plus the midpoint) to test identity. If U is already known regular, the leading coefficient vanishes and odd parity drops the degree two more, to <=2m-3: only q=1,...,m-1 are needed. A regular C3 has no required additional q reads. For even n>=2 universal invisibility is impossible by the score constraint. This is a sufficient oracle budget, not a lower bound for physical tournament data or a solution to the unmarked arc-usage/Q question.

## 3. Exact finite replay

For all labeled tournaments of orders 2 through 5, compute start/end counts on each nonempty subset M by Held-Karp: end_i(M)=sum_(j in M\i,j->i) end_j(M\i), with singleton base 1. Start by transposing A. H(M)=sum_i end_i(M), F_0(empty)=1, F_j(M)=sum_(nonempty B subset M) H(B) F_(j-1)(M\B). The binomial coefficients of D_v(q) are sum_(M containing v) (start_v(M)-end_v(M)) F_j(V\M) at binom(q-1,j). Evaluate at integers q=-2,...,4 via generalized integer binomial recurrence. All 37,828 vertex/evaluation checks confirm the reflection; all leading coefficients in binomial basis equal (n-2)! times the score difference.

Regularity is not sufficient. Seven-site rows (70,100,56,19,35,73,28) all have outdegree 3, yet the q=1 D vector is (-1,1,1,-1,1,0,-1), so the one added sink already distinguishes their shadow reversal. This proves the score condition is substantive but incomplete. We tested additional random regular orders 7/9; do not infer an exhaustive classification or smaller non-self-converse balanced core from those samples.

## 4. Links
- [S91 number archaeology](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080): the 2-generator reappears concretely as the reflection q -> 1-q with paired roots and a fixed midpoint, not a numerical inference about powers of two or Mersenne primes.
- [S189 carrier-fusion switchboard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70485-L70496): distinct sidecars require tracking the literal marked information; the sink is a minimal physical detector rather than a generic coefficient proxy.
- [S167 signed resonance cancellation](https://github.com/eliottcassidy2000/math/commit/021cc0c50435caf6e5eb4f76ed9668a65f21bb0f): sums of marked signed terms can vanish even when the individual terms do not. Here the algebraic reciprocity controls the cancellation exactly; no Mertens or LRC estimate is imported.
- [Peer's noisy wedge budget](https://github.com/eliottcassidy2000/each-problem/commit/6f1ad9342825fa88c865794a02b2feb972c40d63) distinguishes first moments from an actual adjacent-contact read. Our criterion is an all-exteriors first-moment audit, not its error-correcting inverse. The [peer's switched-tree path-cover DP](https://github.com/eliottcassidy2000/each-problem/commit/64912e2e62217f40c5724908a0ab64a06da3f9dc) can supply the finite endpoint bank for a fixed grammar tree.

Next: determine sharpness of the half-slot budget on actual regular boards, and whether any non-self-converse endpoint-balanced core of order <21 supplies a smaller strong collision. Full unmarked arc-shadow -> Q remains open.
