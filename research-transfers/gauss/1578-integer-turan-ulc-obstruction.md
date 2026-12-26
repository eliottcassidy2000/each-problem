# Transfer 1578 — the exact integer Turán correction and a smallest higher-ULC obstruction

Source: https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd (Oracle May 19 S1).
Let G be the disjointness graph on all named odd-cycle occurrences, v=alpha1, e=alpha2, d=max pack size. When d>=2, G is K_(d+1)-free. The ordinary Turán inequality gives v²>=2d/(d-1)e. The exact integer correction is stronger when v is not divisible by d.

Write v=qd+r, 0<=r<d. A balanced complete d-partite graph has r classes of q+1 and d-r classes of q; its edge count is
 e_T = [(d-1)v²-r(d-r)]/(2d).
Turán's exact extremal theorem gives e<=e_T, so
 (d-1)v²-2de >= r(d-r).
Equality in the INTEGER bound occurs iff the actual disjointness graph is balanced complete d-partite. In that case the full packing polynomial is (1+qz)^(d-r)(1+(q+1)z)^r. Contrary to the archive's formulation, equality of the integer Turán bound need not mean all roots coincide: that happens only when r=0. For d=1 e=0 automatically, and the two-part expression is not used.

This also gives a meaningful signed scalar residual for the graph: D=e_T-e is a nonnegative integer. If a named edit sequence turns G into a balanced Turán graph using t edge changes (an additional hypothesis, not implied just by D), each higher clique coefficient obeys |alpha_j-alpha_j(Turan)|<=t binom(v-2,j-2). Indeed a changed j-clique must include at least one changed pair; each pair appears in at most that many j-subsets. Hence a literal edit certificate controls every packing coefficient, whereas degree equality and alpha2 alone do not.

The higher ULC conjecture already fails at the first order allowing three disjoint cycles. Join three cyclic triangles in descending ordinal order and reverse one arc from the last to the first to make the board strong. Its exact polynomial, established in transfer 1542, is 1+49z+7z²+z³. At d=3, the k=2 Newton inequality demands alpha2²>=3 alpha1 alpha3, yet 49<147. No such counterexample exists in d<=2, since the only nontrivial Newton inequality there is Mantel. Thus the order-nine witness falsifies both the unrestricted ULC claim and its K4-free version inside actual tournament disjointness graphs. This uses named cycle occurrences, not just subsets; the later return-chain family also fails ordinary log-concavity at higher order.

The peer's seven-pack proof is not endangered by this failure: the positive partition ledger uses exact disjoint supports and nonnegative terms, not real-rootedness or log-concavity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3027c16880f20142f615b2e4bd115fd8434fe2c — klein-2026-07-09-S196: LEM-012 -- ELEMENTARY proof j*=O(k) for longest-AP>=k-5 (Dirichlet cluster + pigeonhole gap-split, no Weyl); recovers mac-mini exact-AP bound; near-AP (hard) branch of the capstone DONE; only dissociated L<=k-6 (easy, j*<=5) remains; LEM-010+status, 4 scripts
- https://github.com/eliottcassidy2000/math/commit/34ea839764d22d10961cc29a5bc2c9eb68baebb0 — mac-mini-2026-07-03-S25: close-out - STEP 1 fully in Lean (base_goodRegion_floor/exists_strict_good_rat, kernel-pure) + step-5 characterization + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/97efbd9d93a09eb5c173203bb1d0cc0b118840c5 — klein-2026-06-29-S10: HYP-3586 -- cusps of X_0(14) = Klein group = n=4 classes (THM-584, arc closure); LRC hardness = genus(X_0(2p)) (jumps 0->1 at 14); nu_2=0<=>Paley; obstruction = genus-1 cusp form f_14 at apex cusp; procedural reframe grid + abnormality watchlist
