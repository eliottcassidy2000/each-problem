# Physical realization of arbitrary fixed-phase Chan–Pak ray alias banks

30 December 2026. This resolves the precise missing *physical integer Q supply* in the [first-hit tomography theorem](https://github.com/eliottcassidy2000/each-problem/commit/b37e466e97eec931626c51477207c5f3e17322a9), for general rooted tournaments. The construction uses ordinary ordered joins, so it does **not** settle the stronger demand of strongly connected prefixes in [Cauchy's movable-root study](https://github.com/eliottcassidy2000/each-problem/commit/44dcbab2c49acf5b400774ca4a144e6950d47c8a).

## 1. Exact product law for rooted split counts

For a tournament T with named root v, use the literal source's h(T)=Hamilton path count; R(T,v)=number of ordered disjoint paths covering all vertices, where the first may be empty and the second starts at v; e(T,v)=number of Hamilton paths ending at v. For an unrooted nonempty tournament B define

    C_2(B)=sum_(S subset V(B)) H(B[S]) H(B[V-S]), H(empty)=1.

This is the number of ordered two-path covers with empty paths permitted. Write A→B for the ordered join, all arcs from A to B. For v in A,

    h(A→B)=h(A)h(B),
    R(A→B,v)=R(A,v) C_2(B),
    e(A→B,v)=0.

Proof: every path in the join is a path of A followed by a path of B (either portion can be empty), and concatenation is always legal. A Hamilton path must traverse both in order. For R, restricting the first and second paths to A gives exactly one permitted rooted split of A; restricting to B gives an ordered two-path cover of B. These choices are independent and reconstruct the two paths uniquely by concatenation. For source padding B→A, every vertex of B belongs to the first path (the second starts at v∈A and cannot return), so

    h(B→A)=h(B)h(A), R(B→A,v)=h(B)R(A,v).

Source padding preserves Q=3R/h. Sink padding multiplies Q by C_2(B)/H(B), and any singleton sink multiplies it by 2.

## 2. A seven-site block provides the odd multiplier

Label B's vertices 0..6. Row bit masks, bit j=1 iff row i beats j:

    [118,8,66,101,78,86,2].

This is a tournament with exact H(B)=33 and C_2(B)=660; hence its sink-join multiplier is **20=4*5**, not a power of two. Independently enumerate all 7!=5,040 permutations. If there is no bad consecutive arc the permutation contributes 1 to H and 8 cuts to C_2. If there is exactly one bad consecutive arc, only the cut there contributes to C_2; otherwise zero. The exact totals are 33 and 660. This method also counts the empty first or second path cuts and gives a short independent certificate of the bit masks.

Start with a directed triangle, root any vertex, h=R=3. Append a copies of B in ordered join, then b singleton sinks. For a>=1, b>=0,

    h=3*33^a,
    R=h*20^a*2^b,
    Q=3*20^a*2^b, e=0.

These are literal integer parameters of actual rooted tournaments. In particular h divides R, not merely 3R. The root's e vanishes because there is a nonempty terminal block. No probabilistic sampling assumption or S-unit approximation is used.

## 3. Every finite phase bank has arbitrarily many physical aliases

Fix a finite nonempty set of positive phases phi_j. Normalize each by powers of two into [1,2). Choose an open gap avoiding those phases, and a closed subinterval in its interior with positive length. The normalized dyadic phases of 2*20^a are dense in [1,2), since log_2(20) is irrational (unique factorization). Indeed irrational rotation of the circle is dense, and every nonempty open arc is visited infinitely often. Take any K distinct positive exponents a_i whose normalized phases lie inside that subinterval.

By choosing powers of two 2^b_i, b_i>=0, align all addresses 2Q_i/3=2*20^a_i*2^b_i in one sufficiently large dyadic shell. Their full ramp intervals [2Q_i/3,2Q_i/3+2] lie inside the unobserved gap. The Q_i are distinct because v_5(Q_i)=a_i. The exact parameter-ray count formula from first-hit tomography places every qualifying cutoff, divided by its power 2^(l+2j), strictly inside the corresponding ramp interval. For Q_i divisible by three every suffix qualifies. Therefore

    E_(Q_i)(floor(phi_j*2^L))

is independent of i for EVERY scale L and phase j. No asymptotic limit is involved. Since their full first-hit addresses 64*(Q_i/3)+19 differ, the full exact staircases distinguish them. The complete leading-profile theorem likewise distinguishes these singleton parameters.

This proves arbitrarily wide physical aliases for any finite fixed log-phase observation bank, not only abstract integer Q. Furthermore, all boards can be made to have the same h, e, and order. Let A_max=max a_i. Prepend A_max-a_i copies of B; that multiplies h and R by 33^(A_max-a_i) but preserves Q. Then all h=3*33^A_max and e=0. Finally add source singletons to pad the smaller orders to the largest one; these are neutral for h,R,e. The equality of h,e and order does not restore the lost sampled ray information.

This last padding is within the actual general rooted tournament family. It does not maintain strong connectivity; indeed these particular boards are ordered joins. We do not claim it solves the strong-prefix variant. The source's higher-j ray classification only needs the physical rooted counts, and the displayed Q satisfies it exactly. We are counting named classified ray parameters, not proving equality of all ordinary collisions or equal sampled absolute heights.

## 4. Literal examples and exact certificate

For phases {1,9/8,3/2,7/4,199/100}, put the ramp addresses in shell 2^60, inside the unobserved interval (9/8,3/2)*2^60. Take

    a | b  | Q
    1 | 55 | 2161727821137838080
    4 | 42 | 2111062325329920000
    7 | 29 | 2061584302080000000
   10 | 16 | 2013265920000000000
   13 |  3 | 1966080000000000000

The exact first cuts are respectively 46116860184273879059, 45035996273704960019, 43980465111040000019, 42949672960000000019, 41943040000000000019. All five ramp intervals are strictly within the same gap: check 8*(2Q/3)>9*2^60 and 2*(2Q/3+2)<3*2^60 by integer multiplication. After padding they each have order 3+7*13+55=149 and Hamilton count 3*33^13, with identical e=0. No factorial-scale enumeration of those boards is required because the join bijection gives exact counts at every size.

The seven-site certificate can be replayed as follows:

    a=[118,8,66,101,78,86,2]
    h=c=0
    for p in permutations(range(7)):
        bad=sum(not ((a[u]>>v)&1) for u,v in zip(p,p[1:]))
        if bad==0: h+=1; c+=8
        if bad==1: c+=1
    assert (h,c)==(33,660)

5,040 permutation checks and five exact gap/first-hit calculations, independent of the general proof.

## 5. Connections and remaining target

- [S81 positive count multiplication and definability](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps ordered joins as an actual multiplication, while more ambitious operations may be only formal. Here a second physical count, C_2, supplies the odd multiplier needed for logarithmic density.
- [S67e Lucas resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) separates exponential amplification and phase. Our factor 20 is exactly iterated, not a spectral heuristic; we do not use its archived extremal conjecture.
- [S68 difference-set coverage and topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes the full carrier from a compressed coverage statistic. Here a finite phase bank has arbitrary aliases even when h,e,order match.

The [peer's exact tribonacci clock defect](https://github.com/eliottcassidy2000/each-problem/commit/323990eb992a462df121973faa52ba12e59ccbfe) is another exact case where repeated sampled observations cannot recover the literal state. Cauchy's strong one-return construction obtains dense *unconstrained* R/h phases, but the integer divisibility gate there remains unresolved. This construction solves the integral physical phase supply using ordered joins instead, and asks whether a different strongly connected gluing can retain a non-dyadic multiplicative factor. No unrestricted Chan–Pak theorem is inferred.
