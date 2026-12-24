# S59b transfer: exact directed five-cycle pair profile, including multiplicity

Historical source https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00. The archived linear support co-occurrence was not a formula for actual directed-cycle multiplicity. The prior general support slope is binom(m−2,k−3) (https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). Here is an all-order cubic law for the directed five-cycle read.

Let n=2m+1, m≥3; I has forward steps 1..m. Write J5(d) for the number of directed five-cycles containing vertices 0,d, for 1≤d≤m. Then
    J5(1)=(m−1)(4m²+7m−18)/6,
    J5(d+1)−J5(d)=2d²+(1−2m)d+m²−3m+3        (1≤d<m).
Thus J5 is cubic in the gap, not linear. Its first differences are strictly positive for m≥4 (discriminant −4m²+20m−23<0); for m=3 the profile is 13,13,14. The third forward difference of J5 is 4 wherever defined.

Proof. A closed walk of length 5 in a tournament cannot repeat any vertex, since a repeat would split it into two closed walks each of length at least 3. Mark 0,d, and split the directed cycle at d:
    J5(d)=Σ_{j=1}^4 (A^j)_{0,d}(A^(5−j))_{d,0}.
Set C(x,k)=binom(x,k) for x≥k and 0 otherwise, and define B_j(d) as the number of j-tuples of integers in [1,m] summing to d modulo 2m+1. We have B1(d)=1, B1(−d)=0, B2(d)=d−1, B2(−d)=d. Bounded-composition inclusion-exclusion gives
    B3(d)=C(d−1,2)+C(2m+d,2)−3C(m+d,2)+3C(d,2)
    B3(−d)=C(2m−d,2)−3C(m−d,2)
    B4(−d)=C(2m−d,3)−4C(m−d,3)+C(4m+1−d,3)−4C(3m+1−d,3)+6C(2m+1−d,3)−4C(m+1−d,3).
Indeed for j=3 the ordinary sums are d,d+n or n−d, and for j=4, −d corresponds to n−d or 2n−d. The displayed binomial expressions sum the usual bounded-composition formula for those targets. Every upper argument is nonnegative in the specified range, so falling-factorial polynomial forms agree even at the small zero binomials. Now J5=B4(−d)+(d−1)B3(−d)+dB3(d). Substitute and expand: J5(1)=C(2m−1,3)−4C(m−1,3)+C(m,2), simplifying to the initial value above; the first difference simplifies to the stated quadratic. Reflection gives the other d.

Examples:
n=7: 13,13,14
n=11: 78,84,87,91,100
n=19: 492,534,565,589,610,632,659,695,744.
This is a literal directed-cycle read; it differs from the number of supporting five-sets. For n=11 the latter profile is 65+3d. The difference counts the extra cycle-on-support multiplicity (exactly the distinction discussed in https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Length ≥6 may have repeated walks and cannot use the same raw power identity without the connected-overlap correction.

Three archive lenses: S59b's Fejér kernel proposal, S59's triangular pair read, and the all-length trace correction in https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117. The quadratic first difference ties the interval's marked gap to a bounded-composition lattice count, giving a precise 3→5 transition instead of just the support slope.
