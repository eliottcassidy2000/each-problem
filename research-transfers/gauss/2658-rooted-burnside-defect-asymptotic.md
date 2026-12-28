# Transfer 2658 — Asymptotic anatomy of the rooted A000568 defect

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46094, S211, the n=6 mismatch U(6)=56 vs P(5)=48. Let U(n) count unlabeled tournaments and P_k(n) count isomorphism classes with an ordered list of k distinct marked vertices (P_1=P, P_0=U). For a permutation σ let f be its fixed vertex count and r=n-f its support size. A fixed tournament requires all cycles of σ odd: an even cycle would let a power interchange two vertices and reverse their arc. Conversely an odd-order permutation has no reversing unordered edge orbit, so the number of fixed tournaments is 2^{e(σ)}, one independent orientation per unordered-edge orbit. Burnside gives
    P_k(n) = (1/n!) sum_{odd-cycle σ} (f(σ))_k 2^{e(σ)}.
The falling factorial measures *ordered* marked perspectives; no rooting can see a fixed-point-free Burnside term. At n=6 type (3,3) fixes 32 tournaments, exactly as source reports, but the large-size defect is primarily a single 3-cycle, not fixed-point-free symmetry.

Write M=n(n-1)/2, Z=2^M/n!, α_n=2 binom(n,3) 2^{-(2n-4)}. Then uniformly 0<=k<=n,
    P_k(n)/[(n)_k Z] = 1+α_n (n-3)_k/(n)_k + O(n^6 2^{-4n}).
Proof: identity term contributes 1; one 3-cycle has r=3, count 2 binom(n,3), loses 2 internal arcs and 2(n-3) cross degrees of freedom, hence loss 2n-4. Next supports are r=5 and6, necessarily one 5-cycle or two 3-cycles, losses 4n-12 and4n-14 respectively (two triples have 3 shared cross orbit coordinates instead of9, plus4 internal losses). Their permutation counts O(n^6). For r>=7, every unordered edge touching support has orbit length at least3, because an invariant pair would be individually fixed or swapped, latter impossible. Hence loss >=r(2n-r-1)/3. At r<=n/8 this is >=r(5n/8-1/3); number of such permutations <=n^r, so summing r>=7 a geometric bound O(n^7 2^{-35n/8+7/3})=o(n^6 2^{-4n}). For r>n/8 loss >=n(n-1)/24, and n! possibilities negligible. Since all multiplicity ratios (f)_k/(n)_k lie in [0,1], error is uniform in k. This proves the formula.

At one mark:
    nU(n)-P(n)= Z [3α_n+O(n^6 2^{-4n})],
where the error follows by weighting the Burnside sum with r, using the same estimate (r<=6 constant for the first residual supports). Thus the average vertex-orbit shortage per class is asymptotic to n(n-1)(n-2)2^{-2n+4}, exponentially tiny. Nevertheless the *shifted* comparison diverges:
    U(n+1)/P(n) = 2^n/[n(n+1)] (1+O(n^3 2^{-2n})).
An almost exact per-board rooting count does not make the count match the next size. Adding a vertex contributes n independent physical arc choices, not another depth layer on the old vertex.

For k>=n-2 the one-3-cycle mark contribution vanishes exactly. For k=n or n-1, only identity survives, because fixing n-1 vertices forces all fixed; these deeply marked boards are effectively labeled. At k=n-2, a possible nonidentity support cannot be <=2 either. This explains why rootless and highly marked sector counts diverge rather than coalesce. No formula without computation for the exact full sequence, but a quantitative all-depth separation of the two carriers.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dd8b664b4aed787dc008b9d7cc0952a358f35846 — Eleven spectra and quartet count: exact orbit counts need actual weights.
- https://github.com/eliottcassidy2000/math/commit/d57629cb4b875f3c6e222e531e84945290216163 — Planar complete measurements: a local observer is not the entire object.
- https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2 — Bosonic/fermionic dichotomy: factorial combinatorics can dominate an invariant's sparse exceptions.
