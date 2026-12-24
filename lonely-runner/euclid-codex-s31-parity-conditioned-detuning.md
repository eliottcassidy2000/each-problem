# S31: complete triple branch-cover taxonomy after conditioning on parity

Source [Codex July 16 S31, sharp denominator degree taxonomy](https://github.com/eliottcassidy2000/math/commit/f77a52909f911e62b0ab15be0ad1a0914f33b9ff). Pass146, final index3855. The source's degree-only sharp (2,8,8) boundary can be improved to a true phase-sensitive cover classification.

Fix g positive, three detuned integer speeds delta_i with q_i=g/gcd(g,delta_i)>=2. For an arbitrary common initial time t, let B_i={j in Z/g : ||delta_i(t+j/g)|| < 1/14}. All g branch choices preserve the distances of speeds divisible by g. The phase may even be arbitrary and independent per row for our classification. The use of strict bad arcs means equality is safe; the upper bound also works with closed arcs.

A row of denominator q samples the q equally spaced grid points with equal multiplicity. Its bad fraction <=(floor(q/7)+1)/q. If every q>=3, this is <=1/3, equality possible only at q=3. Thus full union requires all three q=3 and their bad classes mod3 precisely all distinct.

Now suppose a q=2 row is present. It occupies at most one parity. If empty, full cover requires the other two rows to be denominator 2 with opposite nonempty parities (each row has fraction <=1/2). If nonempty, restrict to the other parity j=j0+2k, k in Z/(g/2). Each other row now has **reduced denominator q'=q/gcd(q,2)** and uniform multiplicity on its new grid. For q>=3, q'>=2. The bad fraction on this entire surviving shore is at most 1/2, equality possible only q'=2, equivalently q=4; for q'>=3 the sharper bound 1/3 holds. Hence:

* With exactly one q=2, a full branch cover is possible **only for (2,4,4)**, and exactly when the q=2 row is nonempty and the two q=4 rows pick the two different classes mod4 on the surviving parity. This excludes (2,8,8) unconditionally, as well as every (2,3,q>=3). If there is no full cover, at least one good branch exists. Outside (2,4,4) the surviving fraction is at least 1/12 of all g branches (conditional density at most 1/2+1/3).
* With at least two q=2 rows, full cover iff there are two nonempty opposite bad parities. If all nonempty q=2 parities agree, a remaining q>=3 can occupy at most half of the untouched parity and cannot cover it; if all three q=2 this is immediate. If all q=2 rows empty, at most one other bad row remains.

Together these are necessary and sufficient conditions for arbitrary independent phases. Sharpness in the independent model is immediate by centering each bad arc on the desired residue: e.g. g=4, delta=(2,1,3), choose shifts in the sampled phases to pick even parity and residues1,3; g=3 choose three mod3 residues. For actual common t those shifts are linked and feasibility still needs separate analysis. The theorem applies nevertheless to every common t and is stronger than degree taxonomy.

**LRC consequence conditional on the cited lower-runner theorem:** choose any safe time of the ten divisible runners, retaining all its g translates. In the exactly-one-q=2 branch, every denominator pair except (4,4) always has a good translate. The narrower residual is uniform (3,3,3), at least two q=2 with complementary bad parities, or exactly (2,4,4) with complementary quarter classes. No assertion about the nonterminating pair tower or relation-budget supplier; no general LRC14 proof. This is an analytic refinement, not a compiled replacement of the Lean capstone.

## Replay
For g in {2,3,4,6,8,12,14,18,20,21,24,28,30,36,42,60,84}, every detuned delta=1,...,g-1 with q>=3, and phase a/(14g), test the closed bad arc. In every even g, each parity shore has at most half bad and equality forces q=4. 229,376 phase/row controls (including odd g controls counted but not parity tested). All strict and closed phase arrangements are covered by the analytic proof, not just this grid.

## Dictionary
The two-adic pair tower in HYP-7161 suggests conditioning before paying a row sum; the earlier S20 gcd merger identifies the exact q/gcd(q,2) compression; S23's half-detuned barcode makes q=2 a named shore rather than a random half-density. Peer S183's singleton/C3 component grammar likewise separates binary and ternary slots instead of using just an average degree. These are precise model translations, not a claimed identity of proofs.
