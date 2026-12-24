# S6298: Exact clone-split supersaturation compiler beyond the initial band

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conjectures_io_clone_splits_clique_witnesses_20261129/README.md). Transfer to each-problem, 2026-12-24.

Use the archive's C4-free base with independent neighborhood size q, k clones and internal graph F. For a required edge gain G with 0≤G≤q, fix any F with e(F)≤G and let R=G−e(F), a_ij its internal pair codegrees. The exact minimum new C4 count for this F is
 C4(F)+sum of the R smallest entries, with multiplicity, in the L ladders {a_ij, a_ij+1, a_ij+2,...}, L=binom(k,2).
Indeed arbitrary neighbor subsets contribute total pair multiplicity ∑b_ij≥∑(|S_x|−1)=R. The exact ledger is C4(F)+∑[binom(b_ij,2)+a_ij b_ij]; decreasing multiplicities to total R cannot increase this nonnegative objective. Its discrete marginal costs are the displayed nondecreasing ladders, so greedy picking the smallest entries optimizes. Conversely implement any such selection by allocating R distinct old neighbors to its clone pairs, and all other neighbors to one clone; q≥R guarantees it. Minimizing over F gives a finite internal-graph exact compiler, for every gain through q (or any fixed F where G−e(F)≤q).

For k=3 this eliminates the internal search entirely. A matching has one edge, all three codegrees zero. A two-edge path deletes one zero entry from that same three-ladder multiset; its one extra internal edge exactly compensates, so its optimum ties the matching. The internal triangle shifts all three ladders by one (deletes three zeros), with R=G−3, hence cannot beat the matching with R=G−1. Empty F cannot beat matching either. Thus for k=3, G≥1 through q, putting R=G−1, b=floor(R/3),
 C4_min=3 binom(b,2)+(R−3b)b.
At G=0 it is zero. This matches the source initial linear band and remains quadratic for large G. No unrestricted Erdős 60 extremal number bound is claimed. Gauss's cofactor-21 graft (b3c70b267e1f2e90de73cef8ed78e829ca13998c) similarly requires a physical compiler, not division by a scalar.
