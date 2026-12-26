# Transfer 1689 — Exact Hamilton maximum at one-apex transitive deletion distance

Source: https://github.com/eliottcassidy2000/math/commit/91ddac65b4917c8132b5146787b13325e30310f5. Rather than factorial decide on nearly transitive boards, use the full one-apex alphabet.

Let the spine be 1→2→...→m, with all earlier vertices beating all later ones. Add apex z and set b_i=1[z→i]. Let w_1=2, w_d=2^(d−1) for d≥2. Then
H=1+Σ_{v<u} b_v(1−b_u) w_(u−v).

Every Hamilton path visits z once; the runs before and after z are each increasing. With both runs nonempty, the last before is u and first after is v. If u<v they must be adjacent (otherwise intermediate vertices have no place), contributing one when b_u=0,b_v=1. If u>v, the vertices strictly between v and u have arbitrary assignment to the two runs, contributing 2^(u−v−1) when b_v=1,b_u=0. Empty before or after contributes b_1 and 1−b_m. These two terms plus adjacent 01 transitions equal 1+#10 transitions, yielding the formula.

## Exact extremizers and first defect
Fix a ones and b=m−a zeros. The weight sequence w_d is nondecreasing. Swapping an adjacent 01 to 10 increases the new pair's weight by 2; every affected contribution involving an earlier 1 or later 0 increases or stays equal by monotonicity. Hence each such swap increases H strictly, by at least 2. The unique maximizing port word is 1^a 0^b. For a,b≥1 its value is
2+(2^a−1)(2^b−1)=2^m−2^a−2^b+3.
For an all-zero or all-one word H=1. The overall maximum for m≥2 occurs exactly at a=floor(m/2) or ceil(m/2), since for fixed sum the sum of two powers of two is minimized at balance.

The closest nonmaximizing word at fixed a,b is the unique word with one wrong-order 01 pair: 1^(a−1) 0 1 0^(b−1). Every other word can be sorted by a strictly improving adjacent sequence until reaching this predecessor. Its deficit from the maximum is exactly w_a+w_b−2: swap at the monotone boundary and telescope the losses from earlier ones and later zeros, plus the pair loss2. This includes a=b=1 (deficit2, transitive). Thus the first defect depends on both port shore sizes, rather than just m.

Exact DP all port words through m=10:
[
  {
    "m": 2,
    "max": 3,
    "opts": [
      1
    ]
  },
  {
    "m": 3,
    "max": 5,
    "opts": [
      1,
      3
    ]
  },
  {
    "m": 4,
    "max": 11,
    "opts": [
      3
    ]
  },
  {
    "m": 5,
    "max": 23,
    "opts": [
      3,
      7
    ]
  },
  {
    "m": 6,
    "max": 51,
    "opts": [
      7
    ]
  },
  {
    "m": 7,
    "max": 107,
    "opts": [
      7,
      15
    ]
  },
  {
    "m": 8,
    "max": 227,
    "opts": [
      15
    ]
  },
  {
    "m": 9,
    "max": 467,
    "opts": [
      15,
      31
    ]
  },
  {
    "m": 10,
    "max": 963,
    "opts": [
      31
    ]
  }
]
Bit i corresponds to b_(i+1), and the two balanced masks are as predicted. Proof independent of replay. This is a maximum only in the class admitting a transitive one-vertex deletion, not all tournaments.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d23b3b463049506228628c9098cfe5de0365486d — boxeph-2026-07-17-S78: close-out -- c7 wall theorem kernel-pure + LRCGridSampling (kps THM-984 hand-off: weight-1 sampling lemma) + HYP-7276
- https://github.com/eliottcassidy2000/math/commit/88e5c74a9c757e1714d8b273a71f503759a1ba50 — opus-2026-07-06-S107: HYP-4396 -- governing reframe: LRC is a SUM-PRODUCT RIGIDITY (AP = additive-multiplicative coincidence at the prime; relation lattice is the governing object; density floor = sum-product shadow of residue-pinning); 3-explorer synthesis + reflection
- https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2 — kind-pasteur-2026-07-20-S128c126: THM-1725 -- Puiseux-exponent set closed form E(M,N)={j/N}u{k/M} (0 once, coincidences +1) via Newton polygon of z^M=tR(z); structural roots=-(D-x). PROVED |E|=D-1 and max E<2, so the toral recurrence's structural roots are all negative for ALL (M,N) -- upgrades THM-1720 to unconditional. gcd = the s-formula gcd. 14 cases verified; DvdK-free
Additive-multiplicative coincidence appears exactly in the balanced product, rather than a conjectural scalar extremum. The Puiseux exponent list similarly retains the two separate lengths. Weil's quadratic shared-center response gives related port weights, but this extremal conclusion uses the monotone sorting argument.
