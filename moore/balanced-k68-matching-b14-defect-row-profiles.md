# Conditional Moore-57 k=68 balanced matching: five b=14 defect multisets

This is a finite necessary-condition refinement of the [signed wedge](https://github.com/eliottcassidy2000/each-problem/commit/e5b9d35407a0a05825c552ad9140a3cc323b0b8b) and the [weight-76 contact table](https://github.com/eliottcassidy2000/math/commit/18a5dee96d7bfe8b6ad1ea43e9dd0f43ec0cf6e0). Assume the hypothetical Moore graph, weight-76 residue and common old correction, and that its new support E induces a perfect matching of 68 sites with 34 of each sign. Let b count the opposite-sign matching edges. This note concerns b=14; it does not rule this case out.

Flip the selected diagonal as in the wedge note. At a row let p,n be the positive and negative contacts, and τ in {-1,0,+1} the target value. The congruence p−n≡τ mod3 holds. Define Δ=1_(τ nonzero)−p−n+binom(p,2)+binom(n,2)+2pn. The exact sums are

    Σp = Σn = 1972,
    Σ binom(p,2) = Σ binom(n,2) = 544+3b/2,
    Σpn = 1224−3b,
    Στp = −3b,  Στn = 3b,
    ΣΔ=48−3b.

For the target-weighted signed sums, an opposite-sign pair has τ equal to each selected site's own sign, a same-sign pair has τ=0. The open-neighbor target sum at a selected site is −2τ_v by the contact table. Reversing the diagonal subtracts a positive self-contact and adds negative self-contacts to p (and reciprocally for n), yielding the stated weighted sums. There are 228 rows of each nonzero τ and 2851 zero rows.

## Five possible positive-defect multisets

At b=14 the total row defect is six. The complete legal positive-defect rows with Δ<=6 are

|τ|p|n|Δ|
|---:|---:|---:|---:|
|−1|0|4|3|
|−1|1|2|3|
|−1|3|1|6|
|−1|5|0|6|
|0|2|2|6|
|1|0|5|6|
|1|1|3|6|
|1|2|1|3|
|1|4|0|3|

Completeness follows by substituting p+n<=5 (larger h has minimum Δ>6 using Δ>=1_(τ≠0)+(h²−3h)/2). The zero-defect rows are:
- τ=+1: (1,0),(0,2); τ=−1: (0,1),(2,0).
- τ=0: (0,0),(1,1),(3,0),(0,3).

Subtract each possible positive-defect multiset of total six from the global sums. Let x,y be the respective single-correct-contact target counts; z,w are opposite double-contact target counts on τ+ and τ−. Let u,v,c,r be counts of zero rows (3,0),(0,3),(1,1),(0,0). Write retained target row totals a_+,a_− and residual weighted sums t_p,t_n. Then x+2y=t_p+2a_− and 2x+y=2a_+−t_n, determining x,y. Determine z=a_+−x,w=a_−−y; solve u=(residual pp−w)/3,v=(residual nn−z)/3,c=residual pn,r=residual zero−u−v−c. Nonnegative integrality and remaining contact sums leave exactly:

|positive defects (τ,p,n)|x,y,z,w,u,v,c,r|
|---|---|
|(-1,0,4),(1,2,1)|136,137,91,90,158,156,1180,1357|
|(-1,0,4),(1,4,0)|136,136,91,91,156,156,1182,1357|
|(-1,1,2),(1,2,1)|137,137,90,90,158,158,1178,1357|
|(-1,1,2),(1,4,0)|137,136,90,91,156,158,1180,1357|
|(0,2,2)|138,138,90,90,158,158,1178,1356|

These counts include internal selected rows, which always have defect zero. They are row-count feasibility, not geometric realizability.

## Local homogeneous triple load

For any selected v of sign σ write I=1 if its mate is opposite-signed, else 0. An adjacent *exterior* row has m contacts of sign σ, o opposite, and u=στ. Let A_v be the count of exterior zero-defect homogeneous triples including v.

The four ordinary exterior row types seen by v are: homogeneous triple (m,o,u)=(3,0,0), balanced pair (1,1,0), correct singleton (1,0,1), opposite target pair (2,0,−1). Let their counts be A,C,U,V respectively. The 56 exterior neighbors of v have:
- sum of m−1 equal to 32+I, since each nonadjacent same-sign selected pair has a unique common neighbor, which cannot be selected in a matching;
- sum of o equal to 34−I for the same reason;
- sum of u equal to −I, because the open target sum −2I includes its mate's contribution −I, which is excluded from exterior rows.

Subtract the bad row contributions e_count,e_same,e_opp,e_u from these four sums. Then C=34−I−e_opp, 2A+V=32+I−e_same, U−V=−I−e_u, A+C+U+V=56−e_count. Elimination gives

    3(A_v−14) = Σ_(bad exterior rows adjacent to v) (3−2m−o−u).

Each summand is a multiple of three by row congruence. At b14 there are at most eight bad-row contacts, hence every other selected vertex has precisely fourteen exterior zero-defect homogeneous triples. The four two-row options lower A_v by 1 for a majority contact in a mixed target triple, by 2 for each contact in a homogeneous fourfold target row, and by zero for the minority contact in a mixed target triple. The one zero-row option lowers it by 1 for each of its four contacts. A selected site receiving no bad contacts has V=4+I, U=4, C=34−I. These identities retain the individual load and target incidence rather than only global pair counts. The b=2,8,14 matching branch remains conditional and open.
