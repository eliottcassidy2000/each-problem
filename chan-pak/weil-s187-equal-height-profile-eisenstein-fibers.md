# A square-root information lower bound even on one fixed Hamilton-count fiber

Chronological transfer 557/5415, index 5204, S176 [navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S176.md). The [uniform-context theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/information/PROOF.md) identifies the ordered path-cover profile as the exact compositional observer. Its linear dimension lower bound does not bound arbitrary compressed states, and the [earlier two-suffix distinguishability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/gates/NOTE.md) concerns one-apex streaming. Here a whole family of genuinely different profiles has one fixed H and order.

**Theorem.** For every integer r>=1 there is an odd integer H_r and at least 2^r distinct exact uniform-context profiles on n=r²+8r vertices, all with that same H_r. Padding by ordinal singleton components gives the same lower bound on every order N>=n. Thus any deterministic exact uniform-context state needs at least floor(sqrt(N+16)-4) additional bits on some fiber even when H and order are supplied for free. This is a worst-case information bound over arbitrary encodings, not a circuit-size bound or a completeness result.

## 1. A factorization dictionary

Let F_T(t)=sum_k q_T(k) binom(t,k) be the path-color polynomial. For integer t>=0 it counts t-colored vertex partitions with a Hamilton path on every nonempty color class. Applying the inherited exact odd-cycle packing formula within each color gives

    F_T(t)=sum_{C} 2^|C| t^(n-sum_{gamma in C}(|gamma|-1)),

where C ranges over vertex-disjoint collections of directed odd cycles of length at least three (including empty). Each selected cycle forces a single color on all its vertices, independently of the other cycles and remaining vertices. Polynomial equality follows for all t. In particular the leading coefficient is 1, every lower coefficient even, the coefficient at t^(n-2) is two times the directed-triangle count, and F_T(1)=H(T). The formula is a direct colored transfer of the archived odd-packing formula; not a new identity claimed for the underlying uncolored formula.

If T has odd order and an odd number of directed Hamilton cycles, then F_T(t)/t is monic Eisenstein at 2: it has integer coefficients, all nonleading coefficients even, and constant term 2 times the Hamilton-cycle count, hence not divisible by 4. To get exponent one, the odd-cycle packing must cover all vertices with precisely one cycle. All other packings have larger exponent. Therefore F_T(t)/t is irreducible over Q.

F multiplies under ordinal sum, as in S176. Distinct irreducible factors can therefore be detected even when their evaluations at t=1 coincide.

## 2. Two physical founders and an arbitrary-length common pad

Use seven-site rooted boards A,B with root 0 and outgoing bitmask rows:
    A=(72,65,3,6,15,31,60)
    B=(66,24,3,5,13,31,62).
They are strong. Independent exact subset DP gives
    (H,R_start,root outdegree,start_root,c3)(A)=(65,76,2,3,9)
    (H,R_start,root outdegree,start_root,c3)(B)=(65,76,2,5,8),
where R_start counts ordered two-slot covers with second path nonempty starting at root, first may be empty.

For m>=2 append a transitive chain Z of order m, all A→Z except reverse the arc from Z's last vertex b to root 0. Call the outputs A_m,B_m. They remain strong. The exact one-arc join formula gives H=65+76·2^(m-1) on both: no-return paths count 65, since b is not a starting vertex of Z; return paths split the base into the R_start covers and the transitive Z into first slot ending at b and second slot arbitrary (2^(m-1) possibilities). No exception from a forward return to b because b has already occurred. The Hamilton-cycle count is exactly start_root of the founder (3 or 5): the unique intershore backward edge must occur once, leaving a full path of A from the root and the unique full path of Z ending at b. Cross triangles are exactly a,b,z for z∈Z−b or a,u,b for a beating u in the base. Their number m-1+2=m+1 is identical. Thus c3 differs by one at every m.

For m even the total order 7+m is odd. By §1 F_{A_m}/t and F_{B_m}/t are different monic Eisenstein polynomials of degree m+6, so they are not associates; their difference is already witnessed by the triangle coefficient. For m=2,4,6 direct full subset path DP and anchored-cycle DP gave shared counts 217,673,2497 and respective cycle counts 3 and5. Triangle counts 12/11,14/13,16/15. These are finite controls; the join proof handles all m.

## 3. Exact conditioned information cost

For each j=1..r choose independently A_{2j} or B_{2j}, then take their ordinal sum in the same block order. Every output is a tournament of order sum_j(7+2j)=r²+8r and common Hamilton count H_r=prod_j(65+76·2^(2j-1)). Its F polynomial is the product of the r selected block polynomials. After removing a common t^r factor, each degree 2j+6 appears as exactly one of two distinct irreducible monic choices. Unique factorization implies all 2^r polynomials differ. Padding adds only common factors t.

The binomial basis determining q is invertible over Q, and S176's actual uniform-context probes separate every distinct q. Hence these 2^r states must have distinct exact context encodings even within one H/order fiber. This proves the claimed lower bound. The ordinal sums are not asserted strong, and the result does not preclude a smarter restricted interface whose contexts cannot observe these factors.

## 4. Archive and peer bridges
- [Uniform-context minimality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/information/PROOF.md): polynomial profile is the exact state; a rank bound is not a bound on nonlinear encodings. Here unique factorization gives actual distinct states at one H.
- [One-arc seam](https://github.com/eliottcassidy2000/math/blob/9ba189fcca7cde461c18ce5d0bed965cb37d6da9/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md): the common rooted response preserves height but not the complete path-color profile.
- [Strong unit gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/spectrum/PROOF.md): a dyadic clock can cheaply retain a scalar difference; here the difference is deliberately hidden at t=1.
- Peer [Fano named first-exit law](https://github.com/eliottcassidy2000/each-problem/commit/555ccebd5b8f7485bf5ab0be6770e1b208e51f74): an unmarked count can lose the named correcting line; a separate continuation read may retain it. This result proves a different, growing information budget for uniform tournament contexts.
