# Exact classification of four-blocker coverage for distinct small-pinch pairs

2026-12-30. Extends the [all-order unit-layer blocker gap and compatibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/8270b7402e57eafd197decddd90139f6a92e2f40).

**Theorem.** Let a,b be distinct positive integer speeds, D=a+b, g=gcd(a,b), and 3≤s=D/g≤14. At times t=m/D the pair is clear at threshold 1/14 iff s does not divide m. Consider positive extra blocker speeds c, none divisible by D (global shields excluded). The entire pair-safe grid can be covered by at most four blockers **if and only if s=3 and 18 divides D**. In that case the minimum is exactly four. In every other case at least five blockers are needed if coverage is possible at all. This concerns this exact rational grid, not all continuous times.

## 1. Layer and order rules

For each d|D the unit layer m=(D/d)u, u∈U(d), is pair-safe iff d does not divide g. A blocker of top order Q=D/gcd(c,D) projects to order
```
q_d = d/gcd(c,d).
```
In prime-exponent notation this means
```
v_l(q_d)=max(0, v_l(d)−v_l(D)+v_l(Q)).
```
If q_d=1 the blocker is a local shield and covers the whole layer. Otherwise its exact blocked fraction is F(q_d)=2C(q_d)/φ(q_d), where C counts reduced positive residues j<q_d/14. The preceding theorem established F≤1/3, equality only at18; all other q>1 have F≤1/4, equality only at15,16,20,24,30. Orders 2..14 give zero.

Three blockers cannot cover the full pair-safe grid: equality on the top layer forces all Q=18, but on D/2 and D/3 (both divisors since 18|D) their orders are 9 and6. At least one of those two layers is pair-safe because D/p|g iff s|p. Thus the minimum, if at most four, is exactly four.

## 2. Cases with some order-18 blockers

Let k be the number of top Q=18 among the four.

* k=4: the same deficient pair-safe layer D/2 or D/3 receives no hits.
* k=3: the remaining blocker must be a local shield on each deficient pair-safe layer. If both D/2 and D/3 are pair-safe, shielding both requires lcm(D/2,D/3)=D to divide the blocker, which is excluded. Hence s must divide2 or3; as s≥3, it must be3. Conversely if s=3 and 18|D, take three order-18 blockers whose top unit antipodal pairs partition U(18), and the fourth c=D/2. Every pair-safe layer d has full 3-adic exponent v3(d)=v3(D), since g=D/3. If it also has full 2-adic exponent, the three order-18 blockers still have q_d=18 and their inverse antipodal pairs partition by projection. Otherwise d divides D/2 and the fourth shields it. This covers all pair-safe layers. All four extra speeds can be lifted by D-multiples to be distinct and different from the original pair.
* k=2: choose a pair-safe d=D/p, p∈{2,3}. Both order-18 blockers fail there. The remaining two cannot cover it without a local shield, because each nonshield covers at most 1/3. Such a local shield has top order p (order1 would be global), and covers zero on the top layer. The other non-18 blocker covers at most 1/4 there, giving top total≤2/3+1/4<1. Impossible.
* k=1: on a pair-safe d=D/p, p∈{2,3}, the order-18 blocker fails. If one of the other three is a local shield there, its top order p gives zero top contribution, leaving total≤1/3+2/4<1. Otherwise the three remaining blockers must each have q_d=18 to cover that layer. Since dividing the modulus D by p reduces every positive p-exponent of Q by one, their top orders must all be 18p. These are 36 or54, whose exact fractions are 1/6 and1/9 respectively. Even at36 the top total≤1/3+3/6<1. Impossible.

It remains to rule out k=0 under the distinct-pair guard.

## 3. Complete no-order-18 case table

Top coverage by four non-18 blockers forces all four top fractions equal 1/4 and the forbidden cylinders disjoint. Their orders belong to {15,16,20,24,30}. As proved in the preceding compatibility theorem, write class A=15/30, B=20, C=16, E=24 (15 and30 have the same antipodal unit pairs). The only possible top partitions are four blockers in one class, or two blockers each in A/B, or two each in C/E.

For p|s, let a_p=v_p(s) and
```
d_p=p^(v_p(D)−a_p+1).
```
This is always a pair-safe divisor because its p-exponent is greater than that in g=D/s. Any multiple of it dividing D remains pair-safe. On d_p the order of a blocker Q is p^max(0,v_p(Q)−a_p+1). Write L_l=l^v_l(D) for the full l-power in D. Appending L_l with l≠p multiplies the order by l^v_l(Q).

The guard s≤14 means a_2≤3, a_3≤2, and a_p=1 for p≥5. In each row below choose any p|s satisfying the stated condition, and use the indicated pair-safe divisor d. If s has an odd prime, it may be chosen for the C-only row; otherwise s=4 or8 as s≥3.

| Top partition | p, exponent a_p | pair-safe layer d | resulting orders on layer |
|---|---|---|---|
| A only | p=2, any a | d_p L_3 | 3 or6 |
| A only | p=3,a=1 | d_p | 3 |
| A only | p=3,a=2 | d_p L_5 | 5 |
| A only | p=5,a=1 | d_p | 5 |
| A only | p≥7 | d_p L_3 | 3 |
| B only | p=2,a=1,2 | d_p | 4 or2 |
| B only | p=2,a=3 | d_p L_5 | 5 |
| B only | p=5,a=1 | d_p | 5 |
| B only | p odd ≠5 | d_p L_5 | 5 |
| C only | s=4 or8 (p=2,a=2 or3) | d_p | 8 or4 |
| C only | any odd p|s | d_p · 2^(v2(D)−3) | 2 |
| E only | p=2,a=1,2,3 | d_p | 8,4,2 respectively |
| E only | p=3,a=1 | d_p | 3 |
| E only | p=3,a=2 | d_p L_2 | 8 |
| E only | p≥5 | d_p L_2 | 8 |
| A/B, two each | p=5,a=1 | d_p | 5 (all four) |
| A/B, two each | p=2,a=1,2,3 | d_p L_5 | A: 5 or10; B: 20,10,5 respectively |
| A/B, two each | p=3,a=1,2 | d_p L_5 | A:15 or5; B:5 |
| A/B, two each | p≥7 | d_p L_5 | 5 (all four) |
| C/E, two each | p=2,a=1,2,3 | d_p | C:16,8,4; E:8,4,2 respectively |
| C/E, two each | p odd | d_p · 2^(v2(D)−2) | C:4; E:2 or6 |

All orders in the single-class rows are strictly between1 and15 and therefore block nothing. The exceptional powers 2^(v2(D)−3) and 2^(v2(D)−2) exist because class C order16 forces v2(D)≥4. In mixed rows at most two blockers have order≥15, and those each cover at most 1/4 (none has order18), so the layer cannot be covered. Every shown order is greater than1, including the exponent-exhaustion cases: that is why the table appends a full shared-prime power in those rows. In particular p=5 with a_p≥2 is impossible under s≤14 and requires no omitted case. These rows exhaust all top partitions and allowed s. This proves impossibility for k=0.

Combining with §2 proves the classification.

## 4. Small-pinch examples and scope

For 15≤D≤28 the earlier exact count φ(D)/2+ω(D)−1[s prime] is sharper whenever it exceeds five. For D15, s3 requires a local shield on d3 and s5 on d5 (the named layer labels were corrected in the preceding note); both counts equal five. For D18, s3 has minimum four by this theorem; s6 or9 have minimum five by the exact small-grid count. The algebraic s2 case would correspond to equal original pair speeds and is deliberately excluded here.

The obstruction concerns the named pinch times only. A failure to cover this grid yields a lonely witness at one of its times, but the existence of a covering bank of four or more blockers does not prove absence of a lonely witness at other rational or irrational times.