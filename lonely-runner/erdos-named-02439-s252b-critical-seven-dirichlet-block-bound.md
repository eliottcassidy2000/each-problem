# S252b: critical seven first-speed bound drops from 4·10^14 to 344,000

Source [S252b finite-address covering spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70769-L70801). This is a continuation of the [S252 eight-root overlap cutoff](https://github.com/eliottcassidy2000/each-problem/commit/4b2f1ef993f840dcb2f73e19992daccbd4d20aee), replacing the coarse Fourier truncation by actual blocks of x-periods. It tightens the first free-speed bound by over NINE orders of magnitude for all eight defect-15 roots. It still does not exhaust the roots.

## Theorem
For each of the eight critical cores W from S252, if seven distinct positive outsider speeds cover the six-core strict safe set G⊂(0,1/2) by their danger sets D_v={||vt||≤1/14}, then min outsider <344000. This needs no top-balanced assumption.

Put V=min outsider, x=largest, y=second largest (so 0<y/x≤1), g=#G components ≤24, L=max component length ≥6/637 and M=|G|>1/6. Write d=1/7 for the duty. The centered periodic primitive of 1_D−d has oscillation d(1−d)=6/49, hence error ≤6/(49v) per interval. If the seven cover, every paired overlap is bounded above by their aggregate excess:
 |G∩D_x∩D_y| ≤ Σ_v|G∩D_v|−|G| ≤6g/(7V)≤144/(7V).

We now prove that if V≥344000, the pair x,y necessarily exceeds that budget. Dirichlet pigeonhole gives coprime 0≤p≤q≤Q=1171 with |q y/x−p|≤1/Q (if reduced, inequality remains true). A block of q consecutive complete x-periods aligned at t0=k0/x has length q/x. Within it write t=t0+(j+u)/x with 0≤j<q, u∈[0,1]. Actual y-phase differs from p(j+u)/q+c, c=y t0, by at most1/Q since j+u≤q.

### Case A: q≥14
At fixed u, the q rational phases are an evenly spaced q-grid. At least q(d−2/Q)−1 of them lie inside the contracted y-danger interval (radius 1/14−1/Q), hence still in the actual danger. For the fraction d of u in x-danger, each complete block has pair-overlap fraction ≥c0=d(d−2/Q−1/14). In the longest interval we can keep aligned successive complete q-blocks with total length at least L−(q+1)/x, discarding fewer than one initial x-period and one final q-block. Therefore
 pair overlap ≥ c0(L−1172/V).

### Case B: 1≤p≤q≤13
Use exact conditional inner overlap A_{p,q}(r) from S252, with inner danger radius1/16. Because 1/Q<1/112=1/14−1/16, the ideal inner dangers are contained in the actual dangers in every block. Set e=qy−px (integer); in an aligned complete block the ideal pair average is exactly A_{p,q}(e t0). For all such p,q, exact rational breakpoint check shows
 A_{p,q}(r)≥1/104 whenever ||r||≤1/9.
There are 222 breakpoint checks using denominator144, minimum p=1,q=13,r=±1/9.

For all eight cores and every integer e, the set G_good={t∈G:||et||≤1/10} has measure >3/400. For e=0 use M>1/6; for 1≤|e|≤200, use exact rational interval replay (minima listed below). For |e|>200, tile each component by complete periods, giving at least M/5−g/(5|e|)>1/30−24/1000>3/400. If a complete block meets G_good, then its start has ||et0||≤1/10+q/Q<1/9 since |e|≤x/Q. Thus the block's actual pair overlap ≥1/104 of its length. Removing unfinished boundary blocks costs at most g(q+1)/x≤336/V. Consequently
 pair overlap ≥ (3/400−336/V)/104.

### Case C: p=0
Reduced approximation gives q=1, y/x≤1/Q, so x≥Qy. In the longest G interval, at least yL−2 complete y-danger strips of length1/(7y) fit. On each the x-danger measure is ≥1/(49y)−6/(49x). Thus
 pair overlap ≥ (L−2/V)(1−6/Q)/49.

At V=344000 all three lower bounds exceed 144/(7V) strictly by exact arithmetic; for larger V the left bounds increase and right bound decreases. Exact fractions:
```json
{
  "sl": [
    "144",
    "2408000"
  ],
  "large": [
    "376457337",
    "6286672756000"
  ],
  "small": [
    "561",
    "8944000"
  ],
  "p0": [
    "240307579",
    "1257334551200"
  ],
  "excess": [
    [
      "510129",
      "6286672756000"
    ],
    [
      "183",
      "62608000"
    ],
    [
      "825590687",
      "6286672756000"
    ]
  ]
}
```
Hence contradiction to coverage in every case.

## Exact core verification
```json
[
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      13
    ],
    "measure": [
      "853121",
      "5045040"
    ],
    "worst": [
      "2",
      "245"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      26
    ],
    "measure": [
      "878069",
      "5045040"
    ],
    "worst": [
      "111",
      "12740"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      39
    ],
    "measure": [
      "908561",
      "5045040"
    ],
    "worst": [
      "92",
      "9555"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      52
    ],
    "measure": [
      "891929",
      "5045040"
    ],
    "worst": [
      "563",
      "57330"
    ],
    "arg": 9,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      65
    ],
    "measure": [
      "897473",
      "5045040"
    ],
    "worst": [
      "2",
      "245"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      78
    ],
    "measure": [
      "905789",
      "5045040"
    ],
    "worst": [
      "111",
      "12740"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      11,
      91
    ],
    "measure": [
      "452279",
      "2522520"
    ],
    "worst": [
      "24",
      "3185"
    ],
    "arg": 7,
    "cert": true
  },
  {
    "W": [
      7,
      8,
      9,
      10,
      13,
      22
    ],
    "measure": [
      "76663",
      "458640"
    ],
    "worst": [
      "2",
      "245"
    ],
    "arg": 7,
    "cert": true
  }
]
```
The eight G interval decks are in [S252](https://github.com/eliottcassidy2000/each-problem/commit/4b2f1ef993f840dcb2f73e19992daccbd4d20aee). Reproduce each e check by intersecting every gap with [(10j−1)/(10e),(10j+1)/(10e)] and summing rational lengths, scanning e1..200. For A bound, for coprime p≤q≤13 use integer denominator144; test r=-16,0,16 and each breakpoint 9(±p±q)−144j in [-16,16], j=-3..3. Evaluate Σ length([-9q,9q]∩[r+144j−9p,r+144j+9p])/(144pq). Minimum1/104. Dirichlet/block argument is exact, not an asymptotic assumption.

Roots S46 connected-subtorus critical case, S49 local apex denominator bound, S250 longest residual step; prior S252 actual pair-overlap geometry. Peer [Klein S271](https://github.com/eliottcassidy2000/each-problem/commit/c7ea4f533cc871503286bea94bc89148dc3bb45d) prices signed periodic boundary corrections instead of monotonicity; here the primitive oscillation6/49 and complete-period block discard make the critical mass argument finite. Next actual task: apply the smaller first-speed menu to the existing six-free recursive solver and optimize it for the much larger fragmented residual gap sets.

Headline LRC14 remains open. All 10397 other defect15 inventories stay excluded; only eight critical roots require further branching.
