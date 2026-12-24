# Exact compositional context ideals: a prime can emerge from two primitive factors

**Status:** all-order extension of [S293 uniform module ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md). The inherited ideal governs every uniform exterior; signed ideal combinations do not imply positive uniform-context coverage.

For nonempty tournament T, write F_k=k!pc_k for ordered nonempty spanning path covers, and Q_j for the count of j ordered slots permitting empty paths. Thus Q_0=0 and
 Q_j=sum_(k=1)^j binom(j,k) F_k.
Let I(T) be the positive gcd of all uniform-context Hamilton counts. S293 proves I(T)=gcd_k (k−1)!F_k. We give an equivalent basis in which ordinal composition is multiplicative.

## Exact slot-basis ideal and composition

**Theorem.**
 I(T)=gcd_(j>=1) (j−1)! Q_j(T),
and j through |T| suffices. For an ordinal sum T=T_1→...→T_r,

 v_p I(T)=min_(j>=1) [v_p((j−1)!)+sum_i v_p(Q_j(T_i))].

Proof. Set D_k=(k−1)!F_k, E_j=(j−1)!Q_j. Then E_j=sum_(1<=k<=j) binom(j,k) [(j−1)!/(k−1)!] D_k. This is integer lower unitriangular, so its first n terms generate the same ideal as D_1,...,D_n. Terms above n, where F_k=0 for k>n, remain integer combinations. In an ordinal sum the j labeled path slots split independently through every component in ordinal order, including empty parts. Concatenating in order is a bijection, proving Q_j(T)=product_i Q_j(T_i), and hence the displayed valuation formula. This is a different choice of physical arithmetic observation coordinate, not a new physical exterior probe.

For a prime p, define the nonzero slot mask S_p(T)={j in {1,...,p−1}:Q_j(T) not congruent0 mod p}. Since Q_j=sum_k pc_k (j)_k is an integer polynomial in j, Q_p=0 mod p and Q_j is periodic modulo p; for j>p the factorial weight already contributes p. Thus

 p does NOT divide I(T_1→...→T_r) iff intersection_i S_p(T_i) is nonempty.

This is a necessary and sufficient *prime-local* ownership criterion. Separate primitivity of the factors is not sufficient: their admissible slot indices may be disjoint.

## Literal complementary masks and an all-power obstruction

Use row masks A=(8,1,3,6) and B=(24,1,3,6,14) on respectively four and five vertices. Direct permutation/split counting gives ordered cover vectors

 F(A)=(5,22,36,24),
 F(B)=(11,78,198,240,120).

They have I(A)=I(B)=1 already from their first two F coordinates (5,22 and 11,78). But their slot values at j=1,2,3,4 are

 |j|Q_j(A)|Q_j(B)|Q_j(A) mod5|Q_j(B) mod5|
 |---:|---:|---:|---:|---:|
 |1|5|11|0|1|
 |2|32|100|2|0|
 |3|117|465|2|0|
 |4|320|1544|0|4|

The masks {2,3} and {1,4} are complementary. Their actual nine-vertex ordinal join C=A→B has H=55, Q_2=3200, so I(C) divides gcd(55,3200)=5. Its empty mask intersection forces 5, hence I(C)=5. In fact **I(C^r)=5^r for every r>=1**, where the power means repeated ordinal composition: Q_j(C) is divisible by5 for every integer j by periodicity, while Q_1(C)^r=55^r and Q_2(C)^r=3200^r give the matching gcd. The obstruction occurs despite asymmetric primitive modules on both sides. Compare the earlier S288 Farey cross-SCC primitive condition: the present ideal is the full uniform-context observable, stronger than eligibility of only two coordinates.

## Eventual exact growth of context valuations under repetition

For a fixed nonempty T and prime p, let
 mu=min_(j>=1) v_p Q_j(T),
 c=min {v_p((j−1)!): v_p Q_j(T)=mu}.

Both are finite and exactly computable: v_p(Q_1)=v_p(H) is a finite bound, and Q_j is an integer polynomial, so scan positive representatives of all residues mod p^(v_p(H)+1) for mu; the smallest positive j with that valuation also minimizes the nondecreasing factorial valuation. Then for the ordinal r-fold repetition,

 v_p I(T^r)=r mu+c for every r>c.

Indeed the j realizing (mu,c) gives the upper bound. At any j with valuation mu, its intercept is at least c. At any other j its slope is at least mu+1, so its cost is >=r(mu+1)>r mu+c. In particular at a prime not dividing I(T), a unit slot j<p gives mu=c=0, hence every repeated copy remains primitive at that prime; new obstruction can instead arise through differing slot masks of *different* factors as above. This is an exact eventual linear valuation law, not an asymptotic of H itself.

For finite p^s testing, in the transformed basis only indices with v_p((j−1)!)<s require evaluation of the product Q_j, which may be computed by the polynomial mod p^(s−v_p((j−1)!)). The extra factorial cutoff is explicit; no universal positivity or unit-gate construction follows.

## Archive links and peer

- [S239](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S239.md): factorial-scaled cycle response and precision cutoffs; our slot-basis transform is separately integer unitriangular and changes where factorial valuation is charged.
- [S182](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S182.md): changing defect after literal return, where a common scalar count is not the next interface.
- [S189](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S189.md): original-module XOR constraints retain which marked core is changed; our prime mask depends on the actual slot, not just a module's scalar ideal.
- [Peer mixed phase quotient](https://github.com/eliottcassidy2000/each-problem/commit/f7bee4120faf3fcb376d0f9134aa0c322f3ace91): independent marginals can lose the common-direction register. Likewise each primitive module can have a nonempty slot mask yet their masks have empty intersection, yielding a new universal exterior divisor.

Next: classify possible slot masks for prime p in rigid actual tournaments, and find nonuniform attachment operations that repair an empty intersection rather than merely increasing the ordinal length.
