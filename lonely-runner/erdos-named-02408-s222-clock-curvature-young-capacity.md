# S222 — Actual pair-clock curvature and sharp Young-diagram spherical capacity

Source: [HYP-3058/S222](https://github.com/eliottcassidy2000/math/commit/3908bcf358135ef27b48d982bc3bfe64909d8713) proposed a Fermat–Catalan hyperbolic reciprocal sidecar for LRC. The source's (2,3,7) threshold is valid for abstract triangle groups, but cannot arise from the three joint PLUS binding clocks of three distinct positive speeds. Here we give an exact sharp classification and a nontrivial extremal consequence for thirteen speeds.

## Honest clock triple

For distinct positive speeds u<v<w divide first by their common gcd. Put D=gcd(u+v,u+w,v+w), and (a,b,c)=((u+v)/D,(u+w)/D,(v+w)/D). These are the common-gcd-normalized orders of the three plus collision clocks t↦(u+v)t, etc. They are strictly increasing and obey a+b>c. Also D divides 2gcd(u,v,w)=2; D=2 iff all three primitive speeds are odd, otherwise D=1. The simultaneous exact clock returns in R/Z are precisely t=j/D by Bezout. Thus a three-clock hit gives no nontrivial common phase in the mixed case, and gives t=1/2 in the odd case.

Set κ=1−1/a−1/b−1/c. If a≥3 then (a,b,c)≥(3,4,5), so κ≥13/60, equality uniquely (u,v,w)=(1,2,3). If a=2 and b=3, the strict triangle bound forces c=4, so κ=−1/12; inversion of the sums gives primitive (1,3,5). If a=2 and b≥4, κ≥1/20, equality uniquely (1,3,7) with signature (2,4,5). Therefore:
- The only spherical triple is a dilation of {1,3,5}.
- No Euclidean triple of distinct positive speeds exists for these clocks.
- Sharp first hyperbolic debt for odd primitive triples is 1/20 (not 1/42); for mixed primitive triples it is 13/60.
- In particular (2,3,7) is forbidden because it violates the strict triangle inequality, not because the abstract triangle group is nonexistent.

For actual LRC low-margin binding, at a fixed rational time with 0<ρ<1/2, a binding speed has fractional part either ρ or 1−ρ. Plus-clock edges between binding speeds join opposite signs exactly, so the graph is complete bipartite; no odd cycle of such edges is possible. Three pair clocks hitting at once instead forces all three phases 1/2 if they are nonzero. This is the named distinction between low-margin boundary and full half-phase compatibility; one must not replace it by a scalar curvature score.

## Spherical triples are literal Young corners

For a finite set V of n distinct positive speeds let E count spherical triples. By the classification these are exactly {d,3d,5d} contained in V. Every positive integer uniquely equals h·3^i5^j, gcd(h,15)=1. For each h form a finite lattice shape S_h⊂Z_{≥0}² of exponent cells. A spherical triple is exactly one cell whose east AND north successors both belong to S_h. It is a directed L corner, not a mere shared numeral.

For one shape S, let m_t=|S∩{i+j=t}| and e_t the number of L anchors on level t. In the next diagonal, each potential anchor requires two consecutive positions. Thus e_t≤max(m_{t+1}−1,0): a finite line of m occupied positions has at most m−1 consecutive occupied pairs. Set ℓ_t=m_t−e_t≥0; split the occupied diagonal levels into consecutive runs. On a run of length L with boundary B=Σℓ_t, the last level has e=0. Telescope m_t≤m_{t+1}−1+ℓ_t on nonlast levels, to get m_t≤B−(last−t). The first level is nonempty, hence L≤B, and summing gives
    |S_run| ≤ LB−L(L−1)/2 ≤ B(B+1)/2.
Summing over all runs and all h, if b=n−E is total boundary,
    n ≤ b(b+1)/2.
Therefore E≤n−b(n), where b(n)=min{b:T_b≥n}. Equality as a maximum for every n: take full staircase i+j≤b−2 and then n−T_(b−1) consecutive cells on the next diagonal; these add exactly k−1 new L corners when k≥1. For n=T_b, equality forces exactly one run in one h, with diagonal populations 1,2,...,b; each nonfinal cell has both successors. This is precisely a translated full triangular Young ideal, because starting from one cell its repeated successor closure already supplies all required populations.

## Primitive mixed parity sharpened

If gcd(V)=1 and at least one velocity is even, there is also at least one odd; since multiplication by 3 or 5 preserves 2-adic valuation, their exponent shapes live in at least two distinct h's. The boundary b is partitioned into at least two positive parts. Convexity now improves the inequality to n≤T_(b−1)+1. Hence
    E ≤ n−1−b(n−1).
This is also sharp: take an odd staircase extremizer of n−1 cells at h=1 with 1 present, and add speed2. For thirteen speeds, the absolute maximum E is 8, and any chart attaining it is all odd after primitive normalization, so M=1/2. Every possible LRC14 counterexample is therefore limited to at most seven spherical triples (indeed every primitive mixed-parity row has this cap). The cap is an exact structural restriction, not an unrestricted proof of LRC14. The spherical hypergraph is made of actual corners on independent multiplicative exponent sheets; it cannot be arbitrary. This identifies where a curvature-based diagnostic can have legitimate content.

## Replays and archive links

19,600 ordered-by-size integer triples through height50, all 65,535 nonempty 4×4 exponent subsets, and explicit extremizers for n=1..40 were tested, in integer arithmetic.
```json
{
  "counts": {
    "spherical": 10,
    "euclidean": 0,
    "hyperbolic": 19590
  },
  "min": {
    "odd": {
      "a": 1,
      "b": 3,
      "c": 7,
      "p": 2,
      "q": 4,
      "r": 5,
      "num": 2,
      "den": 40
    },
    "mixed": {
      "a": 1,
      "b": 2,
      "c": 3,
      "p": 3,
      "q": 4,
      "r": 5,
      "num": 13,
      "den": 60
    }
  },
  "records": [
    {
      "n": 1,
      "b": 1,
      "e": 0
    },
    {
      "n": 2,
      "b": 2,
      "e": 0
    },
    {
      "n": 3,
      "b": 2,
      "e": 1
    },
    {
      "n": 4,
      "b": 3,
      "e": 1
    },
    {
      "n": 5,
      "b": 3,
      "e": 2
    },
    {
      "n": 6,
      "b": 3,
      "e": 3
    },
    {
      "n": 7,
      "b": 4,
      "e": 3
    },
    {
      "n": 8,
      "b": 4,
      "e": 4
    },
    {
      "n": 9,
      "b": 4,
      "e": 5
    },
    {
      "n": 10,
      "b": 4,
      "e": 6
    },
    {
      "n": 11,
      "b": 5,
      "e": 6
    },
    {
      "n": 12,
      "b": 5,
      "e": 7
    },
    {
      "n": 13,
      "b": 5,
      "e": 8
    },
    {
      "n": 14,
      "b": 5,
      "e": 9
    },
    {
      "n": 15,
      "b": 5,
      "e": 10
    },
    {
      "n": 16,
      "b": 6,
      "e": 10
    },
    {
      "n": 17,
      "b": 6,
      "e": 11
    },
    {
      "n": 18,
      "b": 6,
      "e": 12
    },
    {
      "n": 19,
      "b": 6,
      "e": 13
    },
    {
      "n": 20,
      "b": 6,
      "e": 14
    },
    {
      "n": 21,
      "b": 6,
      "e": 15
    },
    {
      "n": 22,
      "b": 7,
      "e": 15
    },
    {
      "n": 23,
      "b": 7,
      "e": 16
    },
    {
      "n": 24,
      "b": 7,
      "e": 17
    },
    {
      "n": 25,
      "b": 7,
      "e": 18
    },
    {
      "n": 26,
      "b": 7,
      "e": 19
    },
    {
      "n": 27,
      "b": 7,
      "e": 20
    },
    {
      "n": 28,
      "b": 7,
      "e": 21
    },
    {
      "n": 29,
      "b": 8,
      "e": 21
    },
    {
      "n": 30,
      "b": 8,
      "e": 22
    },
    {
      "n": 31,
      "b": 8,
      "e": 23
    },
    {
      "n": 32,
      "b": 8,
      "e": 24
    },
    {
      "n": 33,
      "b": 8,
      "e": 25
    },
    {
      "n": 34,
      "b": 8,
      "e": 26
    },
    {
      "n": 35,
      "b": 8,
      "e": 27
    },
    {
      "n": 36,
      "b": 8,
      "e": 28
    },
    {
      "n": 37,
      "b": 9,
      "e": 28
    },
    {
      "n": 38,
      "b": 9,
      "e": 29
    },
    {
      "n": 39,
      "b": 9,
      "e": 30
    },
    {
      "n": 40,
      "b": 9,
      "e": 31
    }
  ],
  "checks": 65535
}
```
Replay: normalize each triple by gcd; compute D, a,b,c and the integer numerator abc−ab−ac−bc. Check its sign and sharp bounds. For lattice subsets count points with east+north successors, test n≤T_(n−E); construct extremizers by filling complete low diagonals, then a consecutive final interval. No floating-point classification is required.

Historical roots: the Zeckendorf–Ferrers staircase and 1/8 wedge (the boundary now literally lies on exponent sheets), S45 divisor-cover height budgets (strip separate prime-power lanes; no false independence), S128 Farey-excess unit branch (use actual simultaneous clock denominators before drawing curvature conclusions). S220's pair-blind affine banks and Fermat's partial flag at q3 show why pair returns alone do not ensure a joint midpoint; here simultaneous returns can be classified exactly. No claim about generalized Fermat–Catalan finiteness, physical orbifold realization of LRC, nor a proof of LRC itself.
