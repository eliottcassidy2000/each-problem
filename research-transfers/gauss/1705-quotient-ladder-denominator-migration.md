# Transfer 1705 — Literal denominator migration in the anchored quotient ladder

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59783. Transfer 1702 gives the number of exposed endpoints at each scale. The archive's 14-ladder found new denominators 2156,2352,2548 after fixing an earlier finite target bank. Here is the exact denominator transport law.

Fix a reduced core safe-boundary fraction α=a/b with 0<α<1. Under the anchored dilation V={1}∪d(AP minus i), its candidate lifts are t=(j+α)/d, where j runs through the consecutive integers satisfying
ceil(d/n−α) ≤ j ≤ floor(d(1−1/n)−α).
Their exact reduced denominator is db/gcd(jb+a,d), since gcd(jb+a,b)=1. Let d_b be the full part of d supported on primes dividing b, and d_c=d/d_b. The gcd can only divide d_c. For any g|d_c the lift count at denominator db/g is exactly
Σ_{h|d_c/g} μ(h)·#{j in the displayed interval:j≡−a b^(-1) mod gh}.
The inverse exists because gh|d_c is coprime to b; count each residue progression by ordinary floor differences. This is inclusion-exclusion for gcd(jb+a,d_c)=g. If considering all d sheets rather than clipped ones, the multiplicity simplifies to d_b φ(d_c/g). Any anchor endpoint lying in the interior of a core component contributes an extra boundary at 1/n or 1−1/n; do not silently fold these into the lifted endpoint bank. Endpoints coinciding with a core boundary are already counted once.

## The n14 seven-ladder
For n14,i6 the closed core safe set from transfer 1702 has six isolated unit points a/14 and four intervals with endpoint denominators 56,154,168,182, each occurring twice. Every one of these five denominators contains both 2 and7. Thus if d has no primes except 2,7, every surviving boundary lift has denominator **exactly db**, no cancellation whatsoever. For d=7 or14, each boundary has d(1−2/14) lifts, so the denominator histograms are
d7: 98×36, 392×12, 1078×12,1176×12,1274×12;
d14: 196×72,784×24,2156×24,2352×24,2548×24.
These account for all84 and168 exposed endpoints and explain the archived descendant layer exactly. No extra anchor endpoints arise for this i: at r/14 a nonunit phase has a zero among the other AP speeds (the only single-zero possibility would be owner7, not6), while a unit is already a core boundary point. The same no-extra observation holds at every d.

More generally multiplying d by any prime dividing every core denominator forces every lifted boundary's denominator to grow by that prime, with additional layer multiplicities if the previous d had other prime factors. For primes coprime to b, the canceled fraction is priced by the floor progression in the exact formula. Therefore a fixed finite list of target denominators cannot see most late boundaries in the pure 2,7 ladder, even while the normalized gap-debt product stays 5/11. This is why the fixed target repair looks better than the actual circle geometry.

Exact reduced-fraction replay:
[
  {
    "d": 2,
    "hist": {
      "28": 10,
      "112": 4,
      "308": 4,
      "336": 4,
      "364": 4
    },
    "counts": 26
  },
  {
    "d": 3,
    "hist": {
      "14": 6,
      "42": 10,
      "168": 4,
      "182": 2,
      "462": 4,
      "504": 4,
      "546": 2
    },
    "counts": 32
  },
  {
    "d": 5,
    "hist": {
      "14": 6,
      "56": 2,
      "70": 20,
      "154": 2,
      "168": 2,
      "182": 2,
      "280": 6,
      "770": 6,
      "840": 6,
      "910": 6
    },
    "counts": 58
  },
  {
    "d": 7,
    "hist": {
      "98": 36,
      "392": 12,
      "1078": 12,
      "1176": 12,
      "1274": 12
    },
    "counts": 84
  },
  {
    "d": 14,
    "hist": {
      "196": 72,
      "784": 24,
      "2156": 24,
      "2352": 24,
      "2548": 24
    },
    "counts": 168
  },
  {
    "d": 21,
    "hist": {
      "98": 36,
      "294": 72,
      "392": 12,
      "1078": 12,
      "1176": 24,
      "1274": 12,
      "3234": 24,
      "3528": 36,
      "3822": 24
    },
    "counts": 252
  },
  {
    "d": 28,
    "hist": {
      "392": 144,
      "1568": 48,
      "4312": 48,
      "4704": 48,
      "5096": 48
    },
    "counts": 336
  },
  {
    "d": 49,
    "hist": {
      "686": 252,
      "2744": 84,
      "7546": 84,
      "8232": 84,
      "8918": 84
    },
    "counts": 588
  },
  {
    "d": 70,
    "hist": {
      "196": 72,
      "784": 24,
      "980": 288,
      "2156": 24,
      "2352": 24,
      "2548": 24,
      "3920": 96,
      "10780": 96,
      "11760": 96,
      "12740": 96
    },
    "counts": 840
  },
  {
    "d": 77,
    "hist": {
      "98": 36,
      "392": 12,
      "1078": 360,
      "1176": 12,
      "1274": 12,
      "4312": 120,
      "11858": 132,
      "12936": 120,
      "14014": 120
    },
    "counts": 924
  },
  {
    "d": 91,
    "hist": {
      "98": 36,
      "392": 12,
      "1078": 12,
      "1176": 12,
      "1274": 432,
      "5096": 144,
      "14014": 144,
      "15288": 144,
      "16562": 156
    },
    "counts": 1092
  },
  {
    "d": 98,
    "hist": {
      "1372": 504,
      "5488": 168,
      "15092": 168,
      "16464": 168,
      "17836": 168
    },
    "counts": 1176
  },
  {
    "d": 182,
    "hist": {
      "196": 72,
      "784": 24,
      "2156": 24,
      "2352": 24,
      "2548": 864,
      "10192": 288,
      "28028": 288,
      "30576": 288,
      "33124": 312
    },
    "counts": 2184
  }
]
The theorem handles all d for this ladder and arbitrary reduced core points in other ladders; it is not an assertion about arbitrary speed mutations or an unrestricted proof of endpoint escape.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/f44ff2822e018727179ccc1b0f6d8a5da6a94bac — kps-2026-06-27-S31ag: CLOSE -- paper bridge (HYP-3087), THM-574/576 (cap side SOLVED=pairwise C(14-j,2)/C(14,2)), HYP-3089/3090/3093, crux=coverage extremality (order-3, reflection-Perron, apex-7 universal); SESSION-LOG + comprehensive state doc
- https://github.com/eliottcassidy2000/math/commit/6de7df9f88e9c185c7edfc039e4cd916ff4c652a — opus-2026-07-11-S253: covering-min = SLOW-FAST BALANCE in the hexagonal lattice -- M=v_f/((n-1)(v_f+1)) PROVES M>=n/Phi6 for the interval-core single-killer class (deep well=unique min via killer>=n(n-1)+monotonicity+LRC(n-1)); general reduces to M_core*v_f/(v_f+s)>=n/Phi6 (inductive from LRC(13)). Shape=L-inf loop clearance; 14/183=14/N(14-zeta_6). Reflection + HYP-6250 + script/out
- https://github.com/eliottcassidy2000/math/commit/f83a4ea25a7a4171bdb760b80309778974e73230 — opus-2026-03-23-S229: perpendicular black + geometric alignment in CLAUDE.md
The signed-versus-absolute correction framework and slow-fast balance distinguish shrinking lengths from eliminating actual endpoints. Here arithmetic cancellation is an explicit CRT count, not an asymptotic argument.
