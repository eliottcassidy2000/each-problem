# S318: exact finite-order lifting beyond involutions

Source [S318 voltage lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md). Retain ordinary weighted dart matrices (all colors), with converse fibres of sizes one and two. On double fibres, each matrix block [[a,b],[b,a]] has odd coordinate d=a-b, invisible to the merged quotient.

Let g be a fibre-size-preserving merged-wiring automorphism of finite order m (not necessarily two). Signed diagonal compatibility and absolute nonzero odd-edge weight compatibility for all colors are necessary. Let G be the union of nonzero off-diagonal odd-support graphs on double fibres. For each signed edge prescribe w_ij so that d_ij=(-1)^w_ij d_g(i)g(j). Include parallel color equations. The standard lift test is e_i+e_j=w_ij over F2. Feasibility is exactly zero sum on every closed walk of this labelled graph. If there is no solution, no ordinary-wiring lift exists. If feasible, choose any solution e, defining a lift h. Its m-th power is componentwise deck flip because h^m projects to identity. Let component set K=pi0(G), including isolated double fibres, and let c_C in F2 be this flip value on C. Explicitly c_C=Σ_(t=0)^(m-1)e_(g^t(i)) for any i in C. It is constant on C by ordinary-wiring equivariance and constant over the orbit of C under g because h commutes with h^m.

**Theorem.** For each orbit O of components under g with length l dividing m, put c_O=c_C. The number of lifts having order EXACTLY m is a product over component orbits:
- if m/l is odd: 2^(l-1);
- if m/l is even AND c_O=0: 2^l;
- if m/l is even AND c_O=1: zero.

All other ordinary-wiring lifts have order 2m. The obstruction c_O on even-quotient orbits is independent of the initial solution. In particular every ordinary-wiring liftable g of odd order admits an order-preserving lift, and the only obstructions (if any) are supported on component orbits whose length has smaller 2-adic valuation than m.

Proof. Solutions differ from e by one free constant f_C on each connected component. The m-th power changes at any i in orbit O by sum_(t=0)^(m-1) f_(g^t C) = (m/l) sum_(C in O) f_C, since each component is visited exactly m/l times. For odd m/l this linear functional is onto F2 with 2^(l-1) preimages for every desired bit; otherwise it is zero. The constraints are independent across component orbits. This proves the product. Because h^m is a product of flips of order at most 2, h^(2m)=1; any lift has order divisible by m since its projection does. The argument counts genuine ordinary wiring automorphisms, not claims of liftability through named physical tilings.

The archived connected C8 double cover of base C4 is just m=2 half-turn with c=1. More generally for base cycle C_m (m>=3), its connected two-sheet cyclic cover C_(2m) gives a rotation of base by one, lifted by rotation 1 or 1+m. For even m neither lift has order m; for odd m exactly one does. This is a witness for the parity split even when the absolute odd support is connected. Weighted signed diagonals and parallel color constraints must still be checked in actual tournament metagraphs; the abstract cover witness is not claimed to occur in every metagraph order.

Crosslinks: S297 cyclic-origin congruence, S303 inverse-expansion stabilizer, S307 prime-power element order, S314 named cycle seam quotient. This is a cyclic norm map on the actual retained sign channel, not Bott periodicity or an automorphism tower stabilization theorem.
