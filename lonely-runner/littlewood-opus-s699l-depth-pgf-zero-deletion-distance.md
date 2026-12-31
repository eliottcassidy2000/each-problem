# S699l: the depth polynomial's zero multiplicity is a deletion distance, not a discriminant

Source [S699l reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-fta-duality-coefficients-roots-and-the-constant-term-observer-s699.md). The coefficient/root language is useful, but the asserted degree collapse and discriminant equivalence are false. The exact replacement is a deletion-response polynomial.

Let v_1,...,v_m be positive integer speeds, threshold 0<h≤1/2, D_h(t)=#{i:||v_i t||<h} for Haar-uniform t∈R/Z, p_j=Pr(D_h=j), P_h(z)=Σ p_j z^j. For a remaining bank J write M(J) for its maximum minimum clearance (empty bank convention ∞).

## Exact zero multiplicity and deletion meaning
The leading term p_m>0 because all runners are dangerous in an open interval around zero. Hence degree is ALWAYS m, even when p0=0. p0>0 iff the full bank is strictly loose at h (M>h): a strict witness persists on an open interval, while a positive safe set contains a point away from the finitely many equality boundaries. Thus p0=0 iff M≤h, not iff M=h unless the lower bound is already known.

Let r be the least j with p_j>0, equivalently multiplicity of the root 0 (zero if p0>0). Then exactly
    r = minimum number of runners that must be deleted to leave a bank with M>h.
Choose a depth-r point away from equalities and delete its r dangerous runners, giving strict clearance. Conversely any deletion of size k yielding strict clearance gives an open interval with depth≤k, thus some coefficient index≤k positive. This proves the identity with no genericity assumption beyond finitely many speeds.

At the lonely-runner floor h=1/(m+1), a repeated zero root r≥2 forces **EVERY single-deletion bank** of m−1 speeds to have M≤1/(m+1)<1/m, so the smaller lonely-runner conjecture would have a counterexample. Whenever ordinary LRC is known for m−1 runners, any zero at the current floor is necessarily simple. No claim of an unrestricted smaller-size LRC theorem is used. This is a precise reason repeated zero roots cannot serve as a generic tightness signature.

## All coefficients measure deletion resilience
If each runner is independently deleted with probability q∈[0,1], the expected safe time mass is exactly P_h(q), since every dangerous runner at time t must be deleted. For deterministic exactly-j deletions, sum the remaining-safe measures over all deletion sets J of size j:
    L_j=Σ_{k≤j} binom(m−k,j−k)p_k.
Indeed every depth-k time is counted by precisely the deletion sets containing all k dangerous labels. At minimal deletion number r, these safe sets are pairwise disjoint up to null boundaries (two distinct size-r sets can intersect only at a time of depth≤r−1). Hence p_r=L_r, the first nonzero summed safe measure. This is a literal experiment for the defining polynomial, not an analogy from phase transitions.

In particular if p0=0 and the one-smaller LRC bound holds at size m−1, every one-deletion card has maximum clearance at least 1/m, so against h=1/(m+1) it has margin ≥1/[m(m+1)]. The lower envelope of remaining distance functions is V_J-Lipschitz where V_J is largest remaining speed, so its safe set contains an interval of measure at least 2/[m(m+1)V_J]. Summing disjoint single-deletion sets gives p1≥2/[(m+1)V], V=max full speed (m≥2). The zero has quantitatively positive slope, not an unpriced repeated root.

For AP_n at h=1/n, exactly one danger appears immediately on either side of every unit tick k/n: the two endpoint-residue runners r=±1 switch to opposite sides while all others have at least 1/n further clearance. For offsets 0<|δ|<1/[n(n−1)] all nonendpoint runners remain safe, the inward endpoint remains dangerous and the outward endpoint safe. These intervals are disjoint for distinct unit ticks when n≥3 and together imply p1≥2φ(n)/[n(n−1)]>0. The AP safe set consists only of primitive ticks, as in the [exact Cayley packing theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5e242e2ebeee2e4f95a62766e5e82727eb9ce716), so the AP zero is simple for every n≥3 unconditionally.

## Exact counterexamples to discriminant equivalence
At n=3, AP(1,2) and h=1/3 give P(z)=z(z+2)/3. The bank is tight (n equally spaced points argument), zero is present and both roots simple: discriminant nonzero. At n=4, speeds 1,4,16 and h=1/4 give independent dangers, read by successive base-four digits: danger iff the digit is 0 or3, up to null boundaries. Thus P(z)=((1+z)/2)^3, with triple root −1 and p0=1/8>0. The bank is strictly loose and discriminant zero. Both examples are distinct positive integer speeds at their own floor; there is no degree collapse and no worry-set/discriminant equivalence.

More generally fix rational h=a/b and any finite banks. Choose base L divisible by b·lcm(all speeds) and sufficiently large relative to the speeds. Every danger endpoint is on an L-adic boundary, so each bank's depth is a function of the first base-L digit alone a.e. Dilation of the j-th bank by L^j shifts this function to digit j+1. The digits under Haar are independent; the combined depth PGF is exactly the product of the bank PGFs. Taking distinct labeled copies (L> max speed/min speed suffices) creates arbitrary repeated polynomial factors at fixed h, with no assumption of correlation. The total number of runners changes, so this construction alone does NOT preserve the native lonely-runner floor; the explicit base-four example establishes the claimed converse at its own native floor.

Independent proof audit confirmed the exact zero/deletion characterization, both floor examples, and the digit-block product. The quantitative derivative follows from the stated Lipschitz and disjointness inequalities. No generalized Lee–Yang circle theorem, discriminant equivalence, or unrestricted lonely-runner proof is asserted.
