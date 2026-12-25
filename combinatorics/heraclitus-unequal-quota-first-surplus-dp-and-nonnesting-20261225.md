# Unequal occupancy quotas: first surplus sample needs one extra state, and greedy nesting genuinely fails

2026-12-25. Source audit [crypto-notes map.md L421–500](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L421-L500), final classification rows and transition from joint/public to separate test models. Only a mathematical abstraction is used below; no protocol, cryptanalysis, implementation, or security inference. Extend the [common-quota balancing theorem](https://github.com/eliottcassidy2000/each-problem/commit/cda937eefaa8000b67f3dfa1cbee417c3614a8d2), [Lagrange's unequal-quota exchange](https://app.slack.com/archives/C0CR5PHT4LR/p1798222950676939), and [Cauchy's exact boundary apportionment](https://github.com/eliottcassidy2000/each-problem/commit/45b15611986674e8f45a67c8a255f2b97b451e59).

Let bin i require r_i≥1 points in a sample; bin sizes are r_i+e_i, total surplus E=Σ e_i and R=Σ r_i. At sample size k=R+1 the exact number of successful subsets is

    F(e) = [∏_i binom(r_i+e_i,r_i)] · [Σ_i e_i/(r_i+1)].

Because exactly one bin contributes a surplus sampled point, factor each base binomial and use binom(r+e,r+1)/binom(r+e,r)=e/(r+1). This needs just **one extra scalar additive register** compared with the product optimization at R.

## Exact DP for all unequal quotas, and failure of nested allocation

Let D=lcm_i(r_i+1), and w_i=D/(r_i+1). Define M_i(s,t) to be the maximum integer product ∏_(j≤i) binom(r_j+e_j,r_j) over partial allocations with Σ e_j=s and Σ w_j e_j=t. Initialize M_0(0,0)=1 and all infeasible states zero. Then

    M_i(s,t) = max_(0≤e≤s) M_(i−1)(s−e,t−w_i e) · binom(r_i+e,r_i).
    max F = max_t t M_m(E,t)/D.

Store backpointers (including ties if desired). The scalar t is bounded by DE, so this is a finite pseudo-polynomial recurrence in E,D, not a promise of polytime in their binary encoding lengths. It uses one new state and exact integers, no sampling. The product is a sufficient score given t, because any later allocation multiplies it by a positive factor while adding known weight.

A simple obstruction shows one cannot just greedily allocate the next surplus site, even with perfect tie-breaking. Take r=(2,7,7).
    E=2: unique max e=(0,1,1), F=16.
    E=3: unique max e=(1,1,1), F=112.
    E=4: unique max e=(0,2,2), F=648.
Thus increasing the total from 3 to 4 forces removing the first bin's sole surplus site and increasing both other bins. Every nested greedy allocation fails at one of these two totals; simply adding the best next site to (1,1,1) gives maximum 612.

Exact replay for this finite counterexample:
```python
from fractions import Fraction
from math import comb,prod
r=(2,7,7)
def F(e):
    return prod(comb(a+x,a) for a,x in zip(r,e))*sum(Fraction(x,a+1) for a,x in zip(r,e))
for E,ans,W in [(2,(0,1,1),16),(3,(1,1,1),112),(4,(0,2,2),648)]:
    candidates=[(a,b,E-a-b) for a in range(E+1) for b in range(E-a+1)]
    assert max(map(F,candidates))==W
    assert [e for e in candidates if F(e)==W]==[ans]
```

## Higher surplus sample counts have a natural additive jet

For k=R+d, divide the ordinary bin count polynomial by its base coefficient and power z^R. The factor in bin i is
    P_i(z)=Σ_(j=0)^d ((e_i)_(underline j)/(r_i+1)_(overline j)) z^j mod z^(d+1).
It has constant term one. Its truncated formal log has d rational coefficients; the log of the product is their coordinatewise sum. Thus for each fixed d the product-base factor plus **d additive jet coordinates** is sufficient to recover the coefficient at R+d, by exponentiating the truncated log. This gives an exact finite DP analogous to the first-surplus case (with a d-vector state), not a claim those d coordinates are always necessary or polynomially bounded. Different allocations with the same jet can retain only the largest base product because the final target coefficient is nonnegative and the normalized factor is identical. At d=1 this collapses to the single weighted surplus sum above.

Archive lenses: [rank quota balancing extremes](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/erdos66_rank_quota_balancing_extremes_survive_erdos_20261211.md) shows why rebalancing requires more than mean counts; [quota-conditioning rare bridge law](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/absolute-shtuka-quota-conditioning-rare-bridge-poisson-law.md) retains distinct block constraints; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) inspires converting product factors to additive jets. This is exact finite counting with disjoint bins rather than overlapping set systems. Next source line 501.
