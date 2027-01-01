# Transfer 2226: the fixed phase-grid limit is not continuous lonely density

Actual [mac-mini S2f CRT source](https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791) (also preserved in [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54546-L54548)) reduces witness on a fixed modulus to uncovered residue classes. That is exact. However the proposed limit on q=14V is not the continuous phase density: only 14 discrete fast-phase marks are ever read, irrespective of V. We give the correct limit, explicit discrepancy, elementary counterexample to density equality, and a constructive negative result for fixed finite grids.

Let h=a/b reduced, 0<h<1/2, core P fixed, cluster speeds V+d for fixed integer offsets E (including zero; V+d>0). Choose phase mesh M a positive integer, grid modulus q=MV. Write t=(Mj+r)/(MV)=(j+r/M)/V, j=0,...,V−1, r=0,...,M−1. Its fast phase Vt mod1 equals r/M. Define the literal slow fiber
    B_r={t: all ||p t||>=h for p∈P, all ||r/M+d t||>=h for d∈E}.
Then the grid witness density D_{M,V} satisfies the *exact formula*
    D_{M,V}= (1/(MV)) Σ_r #{j : (j+r/M)/V∈B_r}.
Consequently
    |D_{M,V} - (1/M)Σ_r meas(B_r)| <= C/V,
    C=max(1,Σ_{p∈P}p+Σ_{d∈E}|d|).
Reason: each nonconstant speed/offset contributes at most that many open danger teeth on the circle. Their union has at most C components; its closed complement also has at most C components, counting isolated points. Constants d=0 can kill the whole fiber or leave it unchanged. A uniform V-grid with arbitrary shift reads any such closed component with count differing from V times its measure by at most one (isolated points included). Sum and normalize. Thus fixed M, V→∞ reads the **discrete phase average**.

The true double-average density is
    μbar=∫∫1_{G_P}(t) Π_d 1_{||θ+dt||>=h} dθ dt.
For fixed t the safe fast set has at most |E| circular components (or full/empty); the uniform M-grid approximates its measure within |E|/M, including isolated witnesses. Integrate and use the preceding estimate:
    |D_{M,V}−μbar| <= C/V + |E|/M.
This gives a rigorous finite grid witness choice when μbar>0 (take both terms less than half μbar, or any combination with sum smaller). No independent phase claim is made at fixed low M. Notice positivity of a grid density is a witness, not an equivalence with a universal positive measure floor.

**Explicit density discrepancy:** h=1/14, P empty, E={0,1}. The continuous average is (6/7)^2=36/49, since at each θ satisfying the apex the other phase as t varies is uniform. The good-period maxgap>1/7 density is one. Yet for M=14, exactly 13 r's (1,...,13) pass the closed zero-offset test; each B_r has length 6/7. Therefore
    lim_{V→∞} D_{14,V} = (13/14)(6/7)=39/49.
These three densities are all distinct. For M=28 the discrete limit is 75/98; for M a multiple of 14 it is (6/7+1/M)(6/7). The boundary samples contribute positive slow mass and cannot be discarded as a measure-zero endpoint issue. This is a simple fixed-shape refutation of the claimed continuum equivalence, not an LRC counterexample. It complements [transfer 2218](https://github.com/eliottcassidy2000/each-problem/commit/62b8780a74a58fd3af597e6cab92b979ed4593a1), which bounds the actual *continuous* slow-fast measure error.

**One known lonely board kills any prescribed finite grid menu.** Given moduli q1,...,qs, choose N a multiple of lcm(13,14,q1,...,qs) with N>156. Set S={1,...,12,N}. It is primitive and covers all integers 2..14 by a speed multiple. Every proposed grid time a/q_j is unsafe for N, since N divisible by q_j. Nonetheless at t0=1/13 the first twelve have clearance at least 1/13 and N is parked. Move to t=t0+1/(14N): N attains 1/14, each old speed loses at most 12/(14N)<1/182, so they still clear 1/14. Thus failure of any finite fixed-modulus menu can be demonstrated on explicitly soluble primitive covering boards, not just a sample or an unknown extremum. The bound N>156 is a conservative sufficient choice (indeed 12·13=156).

Replay: for 200 deterministic distinct fixed-offset shapes (2–6 offsets) and small slow cores from 1..5, M=14,28, V=13,37,101, compute the B_r intervals at exact rational endpoints and directly enumerate all MV residues of the physical bank. All 1,200 comparisons obey C/V. Explicit discrepancy example actual grid densities at V=13,37,101,1001 are 6/7,206/259,563/707,39/49 respectively. No claim that arbitrary q=14V grid always works; that is a distinct finite-grid conjecture.

Three archive lenses: [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [marked endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [shift-averaged coupling](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c). The fixed fast phase register, not just its mesh in physical time, must survive.
