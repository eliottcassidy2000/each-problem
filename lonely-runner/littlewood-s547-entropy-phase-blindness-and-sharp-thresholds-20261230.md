# S547: exact entropy thresholds and all-level phase blindness

Transfer 1781 from [S547 Hough entropy](https://github.com/eliottcassidy2000/math/commit/1d1e3f55a1c416805e0bdf16a87a1e3fc0a18d41). The source proposes log(n−2) as a lonely entropy threshold. For the literal section occupancy this is not a lower bound; strictly safe arrangements can concentrate every runner into one bin.

## Sharp integer entropy thresholds

Let m=n−1, n≥3. Occupancies c_j of the n half-open equal sections satisfy Σ c_j=m. Shannon entropy is
H=log m−(1/m)Σ c_j log c_j.
Maximum entropy over all occupancies is log m, attained iff all occupied bins are singletons. Away from weak boundary conventions a lonely configuration has c_0=c_(n−1)=0. Its EXACT maximum entropy is
H_safe^max=log m−2 log 2/m,
attained by one doubled interior bin and every other interior bin occupied singly. Proof: convexity of x log x forces counts to differ by at most one on the permitted n−2 bins at a maximum, and there are n−1 chips. For n=3 this gives 0. For n≥4 this is strictly below log(n−2), since the occupancy distribution is not uniform across n−2 bins; n=3 gives equality, both zero. These maxima and minima are attained on actual primitive digit banks from [S539](https://github.com/eliottcassidy2000/each-problem/commit/6cc555159e0775e538fc0f75dd4f79552106eb29). In particular H>H_safe^max is a certificate of NON-loneliness for this section rule, not of loneliness. A weak witness exactly at the upper boundary must be handled with the endpoint bit, as before.

More precisely, constrain the number b of chips in the two forbidden sections. If b=0 the preceding safe formula applies. If b≥1, the remaining m−b chips fit as singletons in the n−2 interior bins, while the forbidden bins split b into floor(b/2) and ceil(b/2). Hence
max H at b = log m − [floor(b/2) log floor(b/2)+ceil(b/2) log ceil(b/2)]/m,
with 0 log0=0. This is the exact integer entropy envelope in a marked two-bin margin. Absolute maximum H=log m allows b=1 or 2, not zero. The same balanced profiles maximize every positive-order Rényi entropy by majorization.

## Complete hierarchical entropy is still blind to phase

Fix any n and any desired strict-safe occupancy composition of n−1 chips, including the maximum-entropy safe profile. One can build ONE primitive increasing speed set for which a safe and a strictly blocking phase have the same *entire n-ary hierarchical entropy sequence at every depth* (and same runner-relative circular distance data).

Choose a sufficiently large prime q coprime to n and a unit numerator a with a/q in the interior of a bin occupied by the desired composition. Use slowest speed 1. For the remaining runners prescribe distinct interior phases on the q-grid approximating any desired positions (each desired bin has many q-grid residues); select each speed v by CRT to satisfy both v≡1 mod n and av mod q equal its prescribed phase residue. Increase by nq multiples to make speeds distinct and increasing, retaining speed 1. At t=a/q the selected composition is strictly safe. At t'=t+k/n modulo one, every phase is jointly rotated by k/n since all speeds are 1 mod n. Choose k so that one occupied bin moves to bin 0. Hence t' has a strict blocker. At every depth d, the partition into n^d equal sections is permuted by the rotation of k n^(d−1) slots; the refinement tree itself is carried to an isomorphic unmarked tree by a cyclic permutation of its first-level children. All marginal entropies, all conditional entropy increments, all unmarked subtree entropy data and pair distances agree EXACTLY. No coarser entropy threshold or all-depth unmarked tree census can distinguish those two times. The observer's named location is indispensable. The p-ary variant is identical if one arranges all velocities ≡1 mod p and rotates a safely occupied phase into a danger zone. This is not an assertion that every fixed speed set has such a pair.

The actual chain rule for nested bin entropy is H_d=H_(d−1)+H(child|parent), not Σ absolute H_d. Each increment is ≤log n; summing marginals double-counts. Neither nesting nor high total entropy addresses the specific marked void.

## Correct accumulator entropy implication
If blocker count C∈{0,...,m} has mean λ=2m/n, then any distribution supported on {1,...,m} obeys
H(C) ≤ log Z(r) − λ log r, Z(r)=Σ_{j=1}^m r^j,
where the unique r>0 satisfies r Z'(r)/Z(r)=λ (the m=2 boundary still lies strictly between 1 and m for n=3). Equality holds for p_j=r^j/Z(r). This follows from relative entropy and is the SHARP maximum entropy when P(C=0)=0. In particular any larger accumulator entropy forces positive good mass. A simpler sufficient bound follows by allowing all positive integers: geometric distribution of mean λ has entropy λ log λ−(λ−1)log(λ−1). None of these bounds is automatically exceeded by physical speed sets; the tight AP has zero good mass, so it necessarily stays below the sharp bound. A positive-volume proof cannot certify its isolated weak witnesses. This is a valid entropy-based test, not the archived inference from high entropy of runner positions.

Roots: [marked antipodal insertion fibers](https://github.com/eliottcassidy2000/each-problem/commit/27f6440a6893ec7085e3e739ea64f8aa13339986), [full-section independent digit tariff](https://github.com/eliottcassidy2000/each-problem/commit/6cc555159e0775e538fc0f75dd4f79552106eb29), [fixed danger-bit moments](https://github.com/eliottcassidy2000/each-problem/commit/4e680cb19f49bf46945d0888101dfe6384af6c34), [peer's adaptive live-mass dual](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36). Its moment constraints preserve more than the mean in this entropy bound. No claim of unrestricted LRC or p-adic tree entropy independence.
