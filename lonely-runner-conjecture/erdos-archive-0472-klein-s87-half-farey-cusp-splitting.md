# The half-Farey cusp: the AP/GW profiles split before the second integer layer

Archive receipt 472, chronological index 2754, Klein S87, 2026-07-01, [source](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf). The source established a common top linear collapse rate for the AP and the GW family and proposed a second-order curvature test. The exact profile is piecewise linear: the next event is a half-integer Farey layer, not curvature. This is an all-height formula on one explicitly named interval, not a solution of LRC.

Put n≥8, n≡2 (mod 6), a=n−2, b=2a. Let A={1,...,n−1}, G=(A\{a})∪{b}. Write Λ_S(r)=meas{t mod 1: min_{v∈S} ||vt||≥r}. Then on 1/(n+1)≤r≤1/n,

Λ_G(r)−Λ_A(r) = 2·1_{5∤a}·(1/5+1/b)·[2/(2n+1)−r]_+.

In particular at the second ordinary Farey layer r=1/(n+1), the gap is 1/[5(n−2)(n+1)] if 5∤n−2, and zero otherwise. The slope tie near the very top is real; the first mismatch is at 2/(2n+1), except for one rung in every five. For n=14 the gap is 1/900 exactly. This comparison is between the two actual sets on the specified radius interval; it makes no claim that either carries the global lower envelope.

## AP marks survive the added speed

The Farey gap formula in S87 gives Λ_A(r) as the sum of positive widths (1−r(q+q'))/(qq') over adjacent fractions of Farey order n−1. In the stated interval the only positive gaps have q+q'=n; their center k/n is reduced and each side of its safe interval extends by (1/n−r)/q or (1/n−r)/q'. Both q and q' are odd. On the center, ||bk/n||=||4k/n||≥2/n, since n is even and n≥8. For q,q'≥3, displacement from the center ≤1/[3n(n+1)] loses at most b/[3n(n+1)]<1/n, so the entire safe interval survives speed b. If either denominator is 1, the center is ±1/n, where ||bk/n||=4/n, and the displacement ≤1/[n(n+1)] loses less than 2/n. Thus A-safe implies G-safe throughout the interval (up to zero-mass endpoints).

## The only new gaps

A new safe point must be unsafe for a alone. Its danger center j/a must be reduced: otherwise the smaller reduced denominator is still a speed and its wider danger interval already blocks the point. Center j/a is a Farey vertex of order n−1=a+1. The old radius r/a is replaced by radius r/b=r/(2a) at that same point. Consider either side, where the adjacent core center p/q has distance exactly 1/(aq). The old a-danger interval does not reach p/q, since r≤1/n and q≤n−1. Safety with both b and q implies a positive candidate interval only when

1/(aq)−r/(2a)−r/q > 0, i.e. r < 2/(2a+q).

Since a is a multiple of six, every possible neighboring denominator is coprime to a. Denominator q=1 can occur only for j/a adjacent to 0 or 1, but those neighbors are not adjacent in Farey order a+1: 1/(a+1) and a/(a+1) intervene. Therefore q≥5. On r≥1/(n+1)=2/(2a+6), only q=5 can yield positive width. Such adjacencies exist exactly if 5∤a, and there are exactly two side contacts: j is the unique residue with 5j≡1 or −1 mod a. Even for a=6, the corresponding denominators 5 are genuine neighbors.

For q=5 write D=2a+5=2n+1. The meeting point t* of the two boundary rays is the reduced fraction with at*≡±1/D; its denominator D, and 5t* has absolute residue 2/D with opposite sign. The b-distance is also 2/D. All other core speeds v≠5 have residue distance ≥3/D, since multiplication by the numerator is a permutation modulo D, the residues ±1 correspond to ±a (a omitted, D−a=a+5>n−1), and ±2 to ±2a (only 5 in the core). The peak h=2/D is therefore a true G-safe local maximum. Over the full candidate interval at r≥1/(n+1), displacement from t* is at most (h−r)/5≤1/[5D(n+1)]; every other core speed loses less than 1/(5D), so all remain safe. The two active rays remain linear there. The whole candidate interval is still in the old a-danger window: at t* its distance in a-phase is 1/D, and the loss margin r−1/D≥(n)/(D(n+1)) exceeds a/[5D(n+1)]. Hence precisely the two new intervals, width (1/5+1/b)(h−r) each. This proves the formula and its sharp first knot.

## Exact replay

231 exact rational interval-union comparisons, n=8,14,...,128 and 11 evenly spaced radii between 1/(n+1) and 1/n. At lower endpoint the reduced gaps for n=8,14,20,26,32,38,44,50,56,62 are 1/270,1/900,1/1890,1/3240,0,1/7020,1/9450,1/12240,1/15390,0. Pseudocode (integer arithmetic):
```
for n in range(8,129,6):
  a=n-2; b=2*a; D=2*n+1
  A=set(range(1,n)); G=(A-{a})|{b}
  for j in range(11):
    r=Fraction(10*n+j,10*n*(n+1))
    def mass(S):
      I=sorted((max(0,Fraction(k,v)-r/v), min(1,Fraction(k,v)+r/v))
               for v in S for k in range(v+1))
      right=Fraction(0); covered=Fraction(0)
      for l,h in I:
        if h>right: covered+=h-max(l,right); right=h
      return 1-covered
    assert mass(G)-mass(A)==(0 if a%5==0 else 2*(Fraction(1,5)+Fraction(1,b))*max(0,Fraction(2,D)-r))
```

Three archive lenses: [small-depth spread residue demand](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb) distinguishes Farey rung from physical feasibility; [directed Prym labels by marked torsion intersection](https://github.com/eliottcassidy2000/math/commit/0908e5bfd1652a22103b535157d23014063d91d0) keeps the directed mark rather than equal degree; [adaptive marked-slope minimax](https://github.com/eliottcassidy2000/math/commit/3887128a68d7ee168d3178199ae2405a74f58204) isolates the active probe. Here the q=5 side contact retains the actual residue and the two rays, instead of assuming a common curvature. The independent earlier [singular-line marked root exits](https://github.com/eliottcassidy2000/each-problem/commit/3e90e889dc2751a26f173354932f7324ff712871) are an analogy: two root rays suffice only after identifying the genuine physical endpoint.
