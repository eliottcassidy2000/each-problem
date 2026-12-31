# S559 transfer: exact ratio-spread count and mixed-parity moment obstruction

Source [actual S559 reduction and residual](https://github.com/eliottcassidy2000/math/blob/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f/05-knowledge/hypotheses/HYP-2063-lrc-2q-tight-tuple-apex-obstruction.md). For odd prime q, delete the apex row i=q. The remaining c_i=i mod q are nonzero, each appearing twice. The target excludes 0 and 2q-1. The source's exact CRT reduction requires s,r in F_q^* with sw_i+rc_i != f_i, where f_i=0 for matching parity and -1 for opposite parity. Here the ratio-spread obstruction is evaluated and extended to mixed parity without sampling.

## Exact parity-matched census
Put z=r/s. Each matching-parity row forbids the one ratio z=-w_i/c_i if w_i !=0; if w_i=0 its forbidden ratio is 0 and imposes no constraint. (This is the reciprocal coordinate to the source's -c_i/w_i.) When all non-apex rows have matching parity, the corrector fails exactly when these 2(q-1) independently chosen field values hit every nonzero ratio. On a fixed matching-parity sheet, there are q choices of w_i per row and the map w_i -> -w_i/c_i is a bijection. The exact count of failures is the ordinary occupancy inclusion-exclusion
    F(q)=sum_(j=0)^(q-1) (-1)^j binom(q-1,j) (q-j)^(2q-2),
of q^(2q-2) assignments. This gives:
|q|failure count|all assignments|
|--:|--:|--:|
|3|50|81|
|5|166824|390625|
|7|4115105280|13841287201|
|11|97349279409046828800|672749994932560009201|

For q7 the exact failure rate is about 0.2973065453, compared to the source's sampled 1173/4000. The tight tuple's forbidden-ratio support remains one element; the count concerns arbitrary field residues on the sheet, not physical fixed speed families.

## Mixed-parity two-layer compiler
Let E be the matching-parity non-apex rows, O the opposite-parity rows. Define
    Z=F_q^* minus {-w_i/c_i : i in E}.
For each z in Z form the named multiset L_z={w_i+z c_i : i in O}. For that z a surviving scale s exists iff L_z does **not** contain all of F_q^*: each nonzero l forbids the unique s=-1/l, while l=0 forbids no scale. Hence failure iff Z is empty or every z in Z has L_z covering all nonzero values. This is an exact two-layer reduction (no search over both coordinates at once). If |O|<=q-2, failure is therefore exactly the first-layer occupancy obstruction. In particular any row bank with fewer than q-1 of each parity type is automatically correctable after the apex is excluded. Apex constraints can be reattached: f=0,w=0 kills all; f=0,w!=0 or f=-1,w=0 imposes nothing; f=-1,w!=0 adds one constant forbidden s=-1/w to the second layer.

## Critical mixed wall |O|=q-1
For the non-apex problem, each bad z in Z must make L_z exactly the permutation multiset F_q^*. This implies the polynomial identity
    product_(i in O) (X-w_i-z c_i) = X^(q-1)-1.
In particular every bad ratio z satisfies sum w_i+z sum c_i=0. Unless both sums vanish, at most one ratio can be bad, so two surviving ratios force success. More generally if k<q-1 and the number of surviving ratios exceeds k, failure forces the entire degree-k polynomial sum_(i in O)(w_i+z c_i)^k to vanish identically: the power sum of F_q^* is zero in these degrees. Its coefficients are the binomial coefficients times sum_i w_i^(k-j)c_i^j; all binomial coefficients are nonzero mod q for k<q. This supplies an explicit joint moment register for the critical mixed residual, with exactly named field coordinates. It does not assert that these necessary moment conditions alone suffice (the permutation criterion above is the exact test).

The count and two-stage compiler concern the source's composite-field corrector only. They do not by themselves assert that a global LRC witness exists for every remaining residue class or physical speed vector. In particular the removed apex still needs the separate physical argument.

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The exact mixed moment register is the next step beyond the source's homogeneous occupancy read.
