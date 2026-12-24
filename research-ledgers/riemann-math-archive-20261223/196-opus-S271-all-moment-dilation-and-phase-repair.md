# Session 196 — all-moment dilation blindness and the exact physical phase repair

2026-12-24, source opus:2026-07-13:S271 [archive commit](https://github.com/eliottcassidy2000/math/commit/f34eac0faf617b6a8c1f4e0730ef4cb2600db671), index 3760. The archived THM-731 diagnosis proved that the peel variance is blind to coprime dilation and asked for a uniform closure of c{1,...,12}∪{13}. Below the blindness extends to the entire occupancy distribution, while an exact marked phase formula closes this whole compressed tower, including arbitrary phase of the 13-runner. This also answers why adding more unmarked moments to session 195 cannot repair this specific obstruction.

## Full dilation law

For any measurable core safe set G and v≥1, use W_v(G;θ)=Σ_{j=0}^{v−1}1_G((j+θ)/v), as in [session 195](https://github.com/eliottcassidy2000/each-problem/commit/98016c2010bb1601b7bbfd614714c2dbbaefe3e1). Write G_c={t:ct mod 1∈G}. For g=gcd(c,v), u=v/g, a=c/g:

    W_v(G_c;θ) = g W_u(G;aθ mod 1).

Proof: the residues cj mod v visit each multiple of g exactly g times. Reindexing the sum gives θ coefficient a/u, and shifting aθ by an integer merely permutes the u summands. In particular W_v(G_c)/v and W_u(G)/u have identical distributions under Lebesgue phase. This proves the archive's variance law, all integer factorial moments after rescaling, and every unmarked statistic of the normalized occupancy at once. When g=1, even the unnormalized histogram is identical. With g>1, a lattice-aware integer moment bound must use gZ, or equivalently divide the occupancy by g. No amount of unmarked moment data can separate the coprime AP shadow below.

## Exact phase law for the compressed tower

Fix q≥3, R={1,...,q−1}, ρ=1/(q+1), b=2ρ. Suppose c≥1 and gcd(c,q)=1. The first q−1 speeds are cR, unshifted, and speed q has arbitrary phase α, meaning its bad set is ||qt−α||<ρ. Let

    H = Σ_{1≤k<q, gcd(k,q)=1} 1/k,
    C(z)=2 Σ_{1≤k<q, gcd(k,q)=1} min(z/2, 1/[(q+1)k]), 0≤z≤1,
    μ=C(1)=2H/(q+1),
    A=μ/q,
    m=floor(cb), r=cb−m.

Then the minimum live mass over α is EXACTLY

    L_min(q,c)= A − [m μ+C(r)]/(cq).

An optimizing phase is α=0 if m is even and α=1/(2c) if m is odd (others can tie). The unshifted mass is

    L_center(q,c)= A − [m μ+D(r)]/(cq),
    D(r)=C(r) when m even, μ−C(1−r) when m odd.

Thus the entire loss is a finite sawtooth function of c mod q+1 divided by c. All q≥3, c≥2 coprime to q have positive live mass for every α: since C(r)≤μ, loss ≤ceil(cb)A/c (for r=0 use m exactly), and ceil(cb)<c because 0<b≤1/2. At c=1, L_center=0, as expected for the consecutive q speeds.

### Proof of the physical folded profile

The core G_R is the complement of all open intervals around rational points j/w with radius ρ/w for 1≤w<q. Between consecutive Farey fractions a/k and d/l of order q−1, determinant one gives length 1/(kl). Every nonadjacent forbidden interval lies outside the gap: its distance from the nearer endpoint is at least 1/(w k) or 1/(w l), greater than ρ/w. So the remaining interval has length (q+1−k−l)/[(q+1)kl] if positive. Because k+l≥q, this happens only for k+l=q. Its mediant has reduced denominator q, and the left and right distances from this mediant to the interval ends are respectively 1/[q(q+1)k] and 1/[q(q+1)l]. Each unit k mod q occurs once, by Farey adjacency (the numerator of the mediant has inverse k mod q). This also reproves the interval description in [session 187](https://github.com/eliottcassidy2000/each-problem/commit/b5308e3e2c67b6d889167f1ce4188e839efc2ade).

Under multiplication by q all these mediants fold to zero. Thus W_q(G_R;θ) is a sum of interval indicators on the circle, with left and right radii 1/[(q+1)k] and 1/[(q+1)(q−k)]. As k ranges over the units, reflection pairs give a symmetric nonincreasing profile in ||θ|| supported on ||θ||≤ρ. Its maximal mass in an arc of length z is C(z), attained by centering it at zero (layer-cake over the nested centered level intervals). Its mass on the opposite centered arc is μ−C(1−z). The full histogram is that of a nested staircase.

Now by the dilation law in the coprime case, W_q(G_{cR};θ)=W_q(G_R;cθ). A bad arc of length b transforms to an interval of length cb on the real line, through the circle covering c. Integrate over m complete periods and one residual arc and divide by c. The residual arc is centered at cα if m even, at cα+1/2 if m odd. The mass is maximized by centering the residual at zero, giving the two formulae.

## Consequence for q=13 and the former blind peel

At q=13, A=6617/194040, b=1/7. Since r is a multiple of 1/7, either r=0 or r≥b; then C(r)=μ if r>0. Thus

    L_min(13,c)= (6617/194040) [1−ceil(c/7)/c], gcd(c,13)=1.

For every c≥2 this is ≥6617/388080, attained at c=2 with the unshifted 13-runner. In particular S271's entire even compressed tower with 13∤c has that sharp positive uniform margin, *using the blind peel itself* but retaining the physical winding and phase. This is not an improvement to its variance gate: all unmarked moments for q=13, c=1 and every coprime c are exactly identical. The first source is truly tight, all the others strict, even for arbitrary phase. Consequently a histogram-only detector for positivity cannot certify any coprime c in this family, regardless of moment order.

Some exact centered / worst-phase pairs:

| c | centered | worst over phase |
|---:|---:|---:|
| 2 | 6617/388080 | 6617/388080 |
| 7 | 6617/226380 | 6617/226380 |
| 8 | 6617/221760 | 6617/258720 |
| 12 | 6617/211680 | 6617/232848 |
| 20 | 112489/3880800 | 112489/3880800 |

For even q, r can be exactly 1/(q+1), half the support length; in that special remainder C(r)=μ−1/(q+1) because just the two unit-k=1 extreme halves are partly clipped. The general C formula avoids any parity assumption.

## Exact replay

The following rational formula was compared with exact interval intersections and full folded histogram checks for every 3≤q≤17, 1≤c≤21 coprime to q (199 pairs, 597 checks: centered mass, optimal phase mass, histogram equality). All passed.

```python
from fractions import Fraction as F
from math import gcd
def C(q,z):
    return 2*sum(min(z/2,F(1,(q+1)*k)) for k in range(1,q) if gcd(k,q)==1)
def phase_law(q,c):
    assert q>=3 and gcd(c,q)==1
    b=F(2,q+1)
    mu=C(q,F(1));m=c*b//1;r=c*b-m
    worst=(mu-(m*mu+C(q,r))/c)/q
    d=C(q,r) if m%2==0 else mu-C(q,1-r)
    center=(mu-(m*mu+d)/c)/q
    return center,worst,F(m%2,2*c)
assert phase_law(13,2)[:2]==(F(6617,388080),)*2
assert phase_law(13,8)[:2]==(F(6617,221760),F(6617,258720))
```

For replay against direct geometry: form intervals [(j+ρ)/w,(j+1−ρ)/w] for w=1..q−1, intersect sorted lists, pull back through t↦ct using c translates divided by c, and intersect the shifted safe arcs of speed q. For histogram, fold endpoint events as in session 195. No approximation or uniform claim about arbitrary speed sets.

## Fresh archive roots, workflow, peer bridge

* [S79 circle-map dictionary](https://github.com/eliottcassidy2000/math/commit/17edc7fc8bd3e0c14d8621d2cf88096eee216da7) has the dilation/translation semidirect formula. Here it literally transports the bad phase while the pushforward forgets winding.
* [S20 terminal complement fold](https://github.com/eliottcassidy2000/math/commit/11329b44e84dd72ab75de637badbc0fa9fa3a02e) distinguishes an order-two quotient from a genuine new subdivision. In the present problem c can vary arbitrarily, but the *histogram fold* is terminal in the sense of the exact distribution equality; this is an analogy, not a tournament claim.
* [S107 grid-invisible rational pinches](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595) motivates preserving true endpoint coordinates rather than uniform ruler samples. The Farey endpoint proof above supplies the literal coordinates.

Consulted [phase orbit mass saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclotomic-phase-fields/phase-orbit-mass-saturation.md), [14/182-block ledger](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s131-14-shore-182-195-762.md), [Farey homogeneous degree translation](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s130-farey-projective-degree-tariff.md); the last explicitly warns that scale-free invariants discard magnitude. Peer [ten-site bivariate grade collision](https://github.com/eliottcassidy2000/each-problem/commit/edaae63189f13f62bd44dfe1e7f55e919fe61010) has exactly the complementary lesson: the full coarse report agrees while a finer physical register separates. Here the entire occupancy histogram agrees, not just finitely many moments. Next: a nonconsecutive core whose folded profile is disconnected; quantify the minimal marked window bank necessary to retain its phase maximum. The unrestricted conjecture remains open.
