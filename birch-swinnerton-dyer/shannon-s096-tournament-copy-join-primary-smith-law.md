# S96 continuation: full primary Smith law for tournament self-joins

Source [S96: tournament paired growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/tournaments/PAIRING_GROWTH_MODES.md). Shannon chronological rotation position 110. **Proved** for the finite skew-lattice category, not for arithmetic realization of Tate–Shafarevich groups.

Let M be any nonsingular integral skew matrix, e a marked integral column, S any k×k integral skew matrix. The copy join matrix is K=I_k⊗M+S⊗ee^T. For tournament self order join S is the transitive skew matrix; the same proof permits arbitrary quotient tournaments. Write R=Z/p^s, H_s=ker(M:R^n→R^n), and p^{b_s}=order of [e] in coker(M mod p^s). If d_1,…,d_k are the p-Smith exponents of S (∞ for zero diagonal factors), then

    log_p |ker(K mod p^s)| =
      k log_p |H_s| − Σ_j max(0, 2b_s−s−d_j).                 (1)

This supplies the entire primary Smith spectrum by successive differences, so determines the isometry type of the finite perfect alternating discriminant pairing. It retains the port's full order profile instead of merely the overall determinant. There is no assumption that p is odd.

Proof. Write x=(x_i), E_i=e^T x_i, y_i=(SE)_i. The equations are M x_i=−e y_i. They are solvable only if y_i∈p^{b_s}R, exactly by the definition of port order. The image of e^T on H_s is J=p^{s−b_s}R: its annihilator under multiplication pairing R×R→R consists precisely of scalars u with ue∈im M, since (ker M)^⊥=im M^T=im M. Choose z with Mz=p^{b_s}e (if b_s=s, use z=0). For allowed y_i, write y_i=p^{b_s}t_i and choose x_i=−t_i z+h_i, h_i∈H_s. Since z^TMz=0, p^{b_s}e^T z=0, so e^T z∈J. Consequently for each allowed y_i the possible E_i are precisely J, with each fiber |H_s|/p^{b_s}. This also holds for b_s=s or 0 directly.

Thus the permitted E are exactly those in J^k such that SE∈(p^{b_s}R)^k. Set E=p^{s−b_s}u, u∈(Z/p^{b_s})^k. When 2b_s≤s no constraint remains; otherwise Su=0 modulo p^{2b_s−s}. Smith diagonalization of S counts precisely p^{k b_s−Σ max(0,2b_s−s−d_j)} permitted u. Multiplication by the k fiber sizes gives (1).

To turn kernel counts into all Smith exponents, remember log_p|ker T mod p^s|=Σ_i min(s,a_i) for nonsingular T with p-primary Smith exponents a_i. K is nonsingular: the determinant lemma or one-step nilpotent rank-one expansion gives det K=(det M)^k because e^T M^−1 e=0. The pairing is perfect alternating; elementary hyperbolic peeling classifies it by the resulting group.

## Canonical order join: exact criterion for no extension

For transitive S, all its nonzero Smith factors equal 1 (even order has determinant1; odd order has a principal even submatrix of determinant1 and rank k−1). Therefore for k≥2,

    log_p |ker K mod p^s| = k log_p |ker M mod p^s| − 2 floor(k/2) max(0,2b_s−s).

The paired group is isometric to the direct sum of k old paired groups iff 2b_s≤s at every prime and every s. To state this intrinsically, in any Smith chart for coker M, write its p-primary coordinates as Z/p^{a_i} and the port's coordinates as e_i, with v_i=min(a_i,v_p(e_i)). Then

    b_s=max_i max(0,min(a_i,s)−v_i).

Consequently max_s max(0,2b_s−s) = max(0,max_i(a_i−2v_i)), and the direct sum criterion is exactly v_i≥ceil(a_i/2) for every positive a_i. In particular a nonzero port can be harmless (e.g. a port of valuation1 in an exponent2 cyclic chart). Old S96's zero-port condition is sufficient but not necessary. This criterion is independent of the chosen Smith chart because the order profile b_s is intrinsic.

The exponent can also be read immediately from K^−1=I_k⊗M^−1+S⊗qq^T, q=M^−1e: for canonical joins k≥2 it equals lcm(d,c²) where d=exponent coker M and c=order of e. Equation (1) is more precise even when c² divides d.

## Archive connections and proof targets

* [Sha pairing-defect recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/pairings/PAIRING_DEFECT_RECURRENCES.md): the square cardinality of a join conceals local extension; the entire marked port clock now fixes that loss.
* [Symplectic F1 coupling sectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/f1/SYMPLECTIC_SKELETON_AND_GLUE.md): coupling vanishing at q=1 resembles the exact positive-part threshold 2b_s−s, but F1 sectors count isotropic subspaces, not kernel lifts.
* [Selmer tower stopping](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/selmer/SELMER_TOWER_FINITE_CERTIFICATES.md): kernel orders at every depth reconstruct finite primary multiplicities, not general Sha finiteness. The new correction identifies a physically coupled pair of marked level maps.
* [S95 named multiplier alphabet](https://github.com/eliottcassidy2000/each-problem/commit/1f56c42ec1067d882e707070ee74813a08e91877) keeps local tangent directions; here a single port order profile is sufficient because the join coupling has rank one in each physical block.

Next: characterize the half-depth condition for actual tournament ports, and extend from rank-one ports to several overlapping marked columns with a joint symplectic Gram. The arithmetic comparison remains conditional on constructing a genuine global marked pairing.
