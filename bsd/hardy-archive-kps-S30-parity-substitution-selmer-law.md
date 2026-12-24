# KPS S30: arbitrary tournament substitution has an exact odd-module Monsky law

Source [S30 observer lattice and ordinal additivity](https://github.com/eliottcassidy2000/math/blob/6596bf18f0b6c6995cff2697d6bdf9d57773ba79/05-knowledge/results/kps_s30_observer_lattice_20261113/README.md). The row-zero matrix M over F2 has ordinary arcs off diagonal and diagonal the outdegree parity, and nu(T)=dim ker P(M), P(x)=x²+x+1. The arithmetic interpretation is the inherited all-3-mod-8 Legendre tournament pure 2-Selmer dimension; **not elliptic rank**. We extend ordinal additivity to all uniform tournament substitutions, not all arbitrary cut joins.

**Theorem.** For any quotient tournament Q and nonempty modules T_i of sizes n_i, let O={i:n_i odd}. Then
    nu(Q[T_1,...,T_k]) = sum_i nu(T_i) + nu(Q[O]),
with empty quotient contribution zero.

Proof. Let M_i be the row-zero matrix of T_i, d_i=sum_{i→j} n_j mod2. The global row-zero matrix has diagonal blocks M_i+d_i I, off-diagonal blocks all-one matrices for quotient arcs and zero otherwise. The block-constant subspace W is invariant. On W, the induced matrix D has diagonal d_i and off-diagonal entry n_j mod2 at quotient arc i→j. Order the even modules before odd modules: D is upper block triangular with the even diagonal block diag(d_i), bottom-right exactly the row-zero matrix of Q[O]. Since P(0)=P(1)=1, P(D) has identity on the even diagonal and therefore kernel dimension nu(Q[O]).

On V/W the induced operator is the direct sum of the induced M_i+d_i I on V_i/<1_i>. The cross-block all-one matrices map entirely into W. As P(x+1)=P(x), shifts do not affect P. On each constant line M_i is zero and P identity, so quotient kernel dimension equals nu(T_i): if P(M_i)x is constant, subtract that constant vector to obtain a genuine kernel lift. This gives the upper bound sum nu(T_i)+nu(Q[O]) from the kernel exact sequence.

For equality, each x in ker P(M_i) has coordinate sum zero: M_i1=0 and 1^T M_i=(n_i−1)1^T by tournament antisymmetry, so 1^T P(M_i)=P(n_i−1)1^T=1^T. Hence P-null vectors supported on one module form an invariant subspace of the global M (outgoing cross blocks only see the sum, and the internal shift preserves the kernel). Their direct sum is contained in the full P kernel and disjoint from W because P(M_i) is identity on constants. Alongside the kernel of P(D) inside W these give exactly the upper bound. All arguments are over F2, no assumption of semisimplicity.

Consequences: ordinal Q contributes zero; a cyclic triple contributes two precisely when ALL THREE modules have odd order. For a recursively assembled ternary tournament, nullity is leaf-nullity sum plus two per internal cyclic node with three odd-order children. Thus parity, not simply the number of cyclic root nodes, determines the extra Selmer dimension. Numerological connection to 3->5 and 3+1 recursive symmetry is an exact binary obstruction.

**Identical full Q with unbounded nullity spread.** Use the S28 four order-six physical modules from [the strong fiber proof](https://github.com/eliottcassidy2000/each-problem/commit/74bb62f00e1da9790b26af34136dfe88e70361a6). Direct binary elimination gives nu(A)=0,nu(B)=4,nu(C)=nu(D)=0, although all four have F=(29,262,972,1848,1800,720). Every module at every depth has even size; thus a ternary cyclic tree with 3^d leaves has nu=4 times the number of B leaves. At one fixed full Q (hence one Hamilton count), every value 0,4,...,4*3^d occurs among genuine strong tournaments on 6*3^d vertices. No rank prediction follows from the Selmer values.

Exact weighted census: set F_0(z)=3+z, J_0(z)=1+z for four unmerged labels and two SC labels, mark exponent nu/4. Since duality leaves the exponent unchanged, cyclic-orbit and twisted-reflection Burnside give
    F_(d+1)(z)=[F_d(z)^3+2F_d(z³)]/3,
    J_(d+1)(z)=J_d(z)F_d(z²).
In particular even the self-converse subfamily may have several Selmer values, and the all-zero sector is obtained by evaluating at z=0. These enumerate just the constructed families, not every board with those profiles.

Independent finite checks: for each quotient of order2,3 and each tuple of labelled modules of orders1..3, plus all quotients of order4 with a four-element module bank (one singleton, two orientations of size2, first order3 orientation), build literal rows and perform binary Gaussian elimination on P(M). 27,274 comparisons matched, including all parity configurations. Explicit base module elimination: A0,B4,C0,D0. Neither the proof nor unbounded family is an extrapolation.

Additional S29 observer bridge: its 54-vertex asymmetric core has *self-reversed score multiset*, since its three equally sized SC children each have self-reversed internal scores and the common external contribution is 18. Hence all 2^r words in that core and its converse share score histogram, complete arc usage deck, full Q and nu (converse and ordinal additivity). This yields exponential ambiguity for the S30 observer pair far beyond the original finite collision census.

Three old sources: S288 singleton/SCC factorization (physical parity rather than purely scalar closure), S277 skew-polynomial receiver and invisible eigenspaces, S28 recursive equal-Q family. Parmenides' higher binary Gram and Smith cutoff is a complementary example where keeping odd block parity determines a visible contraction; here the odd block quotient is literally the exact nullity defect. Chan–Pak, BSD rank, and the all-height nu=0 spectrum remain OPEN.
