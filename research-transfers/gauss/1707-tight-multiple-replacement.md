# Transfer 1707 — Gate-free unit slope condition and the exact tight multiple-replacement theorem

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59772. The archive separates a necessary gate for a counterexample from the stronger conjecture that tightness demands no gate. The following results close a specific all-height family, not the latter global conjecture.

## Unit endpoint first exit
If V has no n-multiple, every unit phase a/n is safe at threshold1/n. For n≥4, if V lacks some unit residue class modulo n, choose a so this absent class maps to +1 (or −1). If neither ±1 is represented after multiplication by a, clearance already≥2/n. If exactly one sign is active at clearance1/n, shift t in the direction increasing those active distances by δ=1/[n(H+u)], H=max V, u=min speed among the active sign. Their initial slopes then give clearance≥1/n+uδ; all other runners initially have clearance≥2/n and lose at most Hδ. No active runner passes its half-turn because Hδ≤1/n and n≥4. Hence M≥1/n+u/[n(H+u)]>1/n. Every gate-free tight set must therefore contain representatives of every unit residue class, with both signs active at each unit phase. It need not contain every nonunit residue.

## One replaced AP element by its own multiple
For n≥5 remove i from AP 1..n−1 and replace it by w=k i≥n, k integer. Let d_min be the smallest integer in [n−i,n−1] coprime to i (exists). The new set is tight at 1/n if and only if
2i>n−1 AND k(n−i)≤d_min.
In particular every tight set of this form is gate-free.

Proof: all strictly safe core intervals must be covered by the closed forbidden band of w to have M≤1/n; otherwise a point inside a strict core interval with w clearance strictly larger than threshold gives a strict witness. If 2i>n−1, the two Farey pieces join at each reduced a/i. The clearance of w is zero at that center, and the half-widths equal (n−i)/(nid) for the two neighbor denominators. Covering every component by the closed band means precisely w·halfwidth≤1/n at every such endpoint. If the inequality fails the connected interval starting at the center traverses an open region where w clearance>1/n, giving a strict witness. The sharp condition is k(n−i)≤d_min. Under it 0<k(n−i)≤n−1, so n cannot divide ki (which is congruent to −k(n−i) mod n). Hence the unit phase witness gives M≥1/n and the bound is tight.

If 2i≤n−1, the core piece on a Farey left neighbor has P in [1/(2n), (n−i)/(nd)]. Covering the whole open interval by one forbidden band forces its length≤2/(nki), hence
k≤4 d_min/[2(n−i)−d_min] ≤ 2n−2.
Equality in the last bound requires i=(n−1)/2 and d_min=n−1, impossible for n≥5 because gcd(i,n−1)=i>1. Therefore k≤2n−3, and k≥2 since w≥n>i. At lower endpoint P=1/(2n), the multiplier w has phase k/(2n). For 3≤k≤2n−3 this is strictly between 1/n and 1−1/n, so nearby inner points are strict witnesses. For k=2 it starts exactly at 1/n and rises into the good band. Thus no such replacement is tight. This proves both directions for all admissible integers.

## Finite cross-check, arbitrary replacement
For general w not necessarily multiple of i, the same component cover test gives an exact finite upper cap w≤2/(n L_i); for each positive component [l,h] test if an integer z satisfies w h−1/n≤z≤w l+1/n. This is exact for M≤1/n, because a connected interval must lie in one closed forbidden band. Exact all replacements w≥n for n5..60 (21,933 candidates) yield only the following hits:
[
  {
    "n": 5,
    "hits": [
      [
        2,
        7
      ]
    ]
  },
  {
    "n": 6,
    "hits": [
      [
        2,
        9
      ]
    ]
  },
  {
    "n": 8,
    "hits": [
      [
        6,
        12
      ]
    ]
  },
  {
    "n": 14,
    "hits": [
      [
        12,
        24
      ]
    ]
  },
  {
    "n": 20,
    "hits": [
      [
        18,
        36
      ]
    ]
  },
  {
    "n": 26,
    "hits": [
      [
        24,
        48
      ]
    ]
  },
  {
    "n": 32,
    "hits": [
      [
        30,
        60
      ],
      [
        30,
        90
      ]
    ]
  },
  {
    "n": 33,
    "hits": [
      [
        30,
        60
      ]
    ]
  },
  {
    "n": 38,
    "hits": [
      [
        36,
        72
      ]
    ]
  },
  {
    "n": 44,
    "hits": [
      [
        42,
        84
      ]
    ]
  },
  {
    "n": 50,
    "hits": [
      [
        48,
        96
      ]
    ]
  },
  {
    "n": 56,
    "hits": [
      [
        54,
        108
      ]
    ]
  }
]
Nonmultiple exceptions at (n,i,w)=(5,2,7),(6,2,9) are included; all recorded hits lack an n-gate, so M≥1/n by the unit argument. All other cases in this finite range are strictly larger. No all-n exclusion for nonmultiple replacements follows.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6ee1126d1136a75b61d228d513e3807639ddd196 — opus-2026-07-17-S359: close-out -- THM-1030 killer-collapse = classical sieve + self-correction (92% not 100%) + HYP-7420 + session log
- https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375 — opus-2026-03-08-S44: surplus algebraic analysis + relative homology structure
- https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d — klein-2026-06-29-S14: HYP-3593 -- exact floor constant inf R'=114382/332563 clears 3/pi^2 by +0.04; THE TRUTH across all 16 frames = one positive cyclotomic atom (4cos^2(3pi/7)) at the apex-7 cusp surrounded by bulk 3/pi^2; the frames are a monotone zoom-in on it
The killed-locus self-correction is a caution against promoting a scanned height range to a proof. The exact connected-component inequality is the literal replacement for a generic spectral or homological boundary claim.
