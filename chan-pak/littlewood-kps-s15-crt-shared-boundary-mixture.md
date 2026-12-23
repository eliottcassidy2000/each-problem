# KPS S15: exact CRT mixture of the root-change local factors

Status: proved, any finite collection of distinct odd primes, fixed k and n→∞, with O_{M,k}(1/n) error. Not a height-weighted theorem or coverage proof.

Primary source [THM-4916, S15](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_local_factors_20261107/PROOF.md) already proves the k=2 prime-local factor (and credits S223 for method and p=3). It reports CRT nonmultiplicativity at 15 numerically, ratio 1.0088 for the all-zero cell. The previous [S14 four-state analysis](https://github.com/eliottcassidy2000/each-problem/commit/97bd6b725aa24de1a6295ac85d1c587ae12e3c38) independently recovered that marginal and extends to arbitrary fixed k. The NEW result here explains the CRT effect exactly by the shared physical bits, rather than multiplying the local factors.

## Joint law

For a finite set of distinct odd primes P, each prime's four classes from S14 are A (zero), B (nonzero scalar), C (d=0, U nonzero), D* (d nonzero). Let b_j=1 if the last letter before root change j is Z and the first letter after it is O, and zero otherwise. For k fixed and uniformly chosen prefix with n O/Z and k J, the long-block limit makes these b_j independent Bernoulli(1/4). Conditioned on their values, the prime class chains are independent, and their stage-j transition is

    P_p(b) = [[1,0,0,0],
              [0,0,0,1],
              [0,0,1/p,(p-1)/p],
              [(1-b)/p²,b/p²,(p-1)/p²,(p-1)/p]].

Initial class D*. Readout indicator p|F has conditional probability a+(c+d)/p from final class probabilities (a,b_mass,c,d). Thus the joint divisibility distribution is a mixture over 2^k shared-bit histories, not a product of marginal mixtures.

For k=2, put

    mu_p = 1/p+(p-1)(3p-2)/(2p^4),
    s_p = (p-1)/p³,
    W ~ Bin(2,1/4).

Given W, the indicators 1[p|F] are independent Bernoulli with success probabilities

    f_p(W) = mu_p + s_p(1/2-W).

For any finite P (and any desired vector of zeros and ones), the exact limiting joint mass is the corresponding 3-term mixture with weights 9/16,6/16,1/16. In particular

    Cov(1[p|F],1[q|F]) = (3/8)s_p s_q > 0 (p≠q).
    E product(1[p|F]-mu_p), p in {p,q,r} = -(3/16)s_p s_q s_r.

The latter requires three distinct primes; nonzero covariance does not imply higher centered moments vanish. For 3,5 the joint zero mass is 5179/50625; the product of marginals is 5134/50625, so ratio **5179/5134 = 1.00876509544...** exactly. The positive covariance is 1/1125. The sign is an actual physical boundary effect, not a conjectural arithmetic correlation. k=1 gives a two-component mixture similarly.

## Simultaneous modular mixing lemma

Write M=∏p, work via CRT, and start a block after its first fixed O/Z letter. Then E=εd with one common tag ε∈{0,1}, even if some local d vanish. Keep the tag as part of the state. At primes with d=U=0 the D scalar is already frozen. At C primes the vector of U's rotates by the common doubling clock; write h for the order of that vector under doubling (h=1 if there are no C primes). Claim: at each phase, D coordinates at C primes and (D,U) coordinates at all D* primes become jointly uniform, independent of ε. More precisely uniform on that phase and ε jointly, with exponential convergence in block length for fixed starting residue and M.

Every target in this bank has two predecessors (new tag selects O/Z, old tag has two possibilities; recover U,D uniquely on nonfrozen slots). Thus uniform over all phases is stationary. On the ε=0 bank use A0=O and G=A0^{-2}∘O∘Z as actual finite permutations (inverse powers replaced by positive powers). At every prime G adds local U to D and subtracts d/2 from U. G has order dividing p on a local slot, including C (where it is a nonzero translation in D). By CRT a power of G isolates the action at any one chosen prime. At C primes this gives all D without changing the U phase. At an active prime, the isolated G_p reaches any U, and on U=0 the composition G_p then A0 then G_p^{-2} then A0^{-1} adds d/2 to local D, restoring every other slot and every phase. Thus all local active coordinates can be addressed independently. A0 changes the common C phase arbitrarily; Z reaches the ε=1 bank surjectively from ε=0, and O returns. Hence the full finite bank is irreducible. Each letter advances the phase exactly once; there is a loop of length h (all active U=0, ε=0, use O^h). The period is exactly h and standard finite Markov convergence on the periodic slices proves the claim. Conditioning on the final letter as well preserves uniformity by invertibility of the maps on each source tag slice. Conditioning on the first letter is harmless because mixing starts after it. No assertion that the C phases at distinct primes are independent is needed.

Immediately after J, d_new=D_old and U_new=D_old+U_old. From class D*, D_old,U_old are independent uniform at each active prime, even conditioned on the named last letter. For D_old≠0 enter D*; for D_old=0 and U_old≠0 enter C. For D_old=U_old=0 we have (D_new,E_new,U_new,d_new)=(-E_old,-E_old,0,0). The next first letter freezes -E_old on O and 0 on Z. Since E_old=εd, the nonzero frozen outcome occurs precisely for b_j=1 and is B, giving P_p(b). The transition from C uses uniform D_old and does not depend on the rotating U; B sends its nonzero D to d_new; A stays A. Independence of the uniform coordinates conditional on phases proves the product transition over primes, and each local class law is phase-independent. The final readout from C or D* is uniform (and independent across primes in those classes), A is zero, B nonzero. The few short blocks have O_k(1/n) averaged weight; more exactly the exponential block-mixing errors average to O_{M,k}(1/n) over uniform weak compositions, as in S14. On blocks of length≥2, all marked first and last bits used by the k changes are distinct fair bits, so b_j are independent. This proves the joint law.

For k2, after the first stage a1=(1-b1)/p², B1=b1/p² and d1=(p−1)/p. After stage2 a2=a1+(1-b2)d1/p², B2=b2 d1/p². Substitute into (1/p)+(1−1/p)a2−B2/p to obtain the stated affine function of b1+b2. Var(W)=3/8 and its centered third moment is 3/16; conditional independence yields the covariance and third moment.

## Independent checks

Literal weighted last-letter DP on all 15^4 states, n=32,128,256, k=2 (recurrence in S14, doubles and sums on actual state coordinates). It gives respectively:

| n | P(3|F) | P(5|F) | P(15|F) | covariance |
|---|---:|---:|---:|---:|
|32|.4610711057|.2682280649|.1225339323|−.0011382782|
|128|.4310409894|.2489694784|.1077879221|.0004718718|
|256|.4254748191|.2453483298|.1050814528|.0006919165|
|limit|34/81|151/625|5179/50625|1/1125|

The finite-n sign can be negative; the proved limit is positive. S15's numerical CRT residual is reproduced exactly by the formula, not asserted as a new empirical discovery.

Three archive roots: S199's physical adjoint and bilinear K-form, S206 seed confinement, S223's two-J membership and Cesaro projector. Gauss's [S82 dot-product residue singular mass](https://github.com/eliottcassidy2000/each-problem/commit/91343a30a7081c2a78d8862d5f7c70fcb26b811f) likewise requires a joint receiver, but has an even-even geometric mixture rather than our shared two-bit clock. The marked prime-wise phase separation in late S163 also cautions against multiplying local factors. The next challenge is coupling this exact boundary mixture with the real height and prime-power valuations; even exact CRT marginals alone do not establish that all sufficiently large odd numbers occur.
