# Exact maximal Pell plateaus and the two limiting width laws

**Theorem.** For the square-sum birth degree d(n)=floor sqrt(2n−1)−floor sqrt(n), every cancelled event r² from the two [S148](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md) Pell families has a complete maximal plateau, not merely the three-vertex subplateau. Its length is twice the nearby birth-root scale:
- if r²−2t²=1, t>=1,r>=2, the plateau is [r²−2t,r²+2t−1], length 4t;
- if s²−2r²=−1, s>=3,r>=2, the plateau is [r²−s+1,r²+s], length 2s.

All other maximal plateau widths are at most sqrt(2a)+O(1) when a is their first index. Pell plateaus have width/√a→2√2. Moreover, for a uniformly chosen complete plateau up to N, L/√a converges in distribution to a mixture of an atom at √2 of weight (√2−1)/(√2+1) and the uniform law on [0,√2] of weight 2/(√2+1). For a uniformly chosen vertex n up to N, take the plateau containing it and normalize length by √n: the limit instead has an atom at √2 of weight 1−1/√2 and continuous density x/√2 on [0,√2]. The two distributions differ because vertices sample plateaus by length. No unbounded Hamilton-path statement follows.

## Exact event geometry
The upper-floor birth at root s occurs at B(s)=floor(s²/2)+1, and lower-floor deaths at D(r)=r². Birth gaps B(s+1)−B(s) equal s+(s mod2). A Pell cancellation is exactly B(s)=D(r), s²=2r²−1 (odd s) or 2r²−2 (even s=2t). In the even case B(s−1)=r²−2t,B(s+1)=r²+2t; in the odd case B(s−1)=r²−s+1,B(s+1)=r²+s+1. Both adjacent births fall strictly between D(r−1) and D(r+1), since r≥3 and s<2r−1 (for these solutions; even case r=3,s=4; odd r≥5). Thus the adjacent births are not cancelled, there are no other deaths within the two gaps, and the only nominal change in the interior was cancelled. This proves the exact maximal intervals. It also proves that cancellations are never adjacent birth gaps. All other plateaus lie within a single birth gap, possibly split by a death. Their lengths are bounded by that gap s+1=√(2a)+O(1). The actual Pell solutions grow geometrically by S148's recurrence, so at most O(log N) exceptions occur. Their total occupied length is O(√N log N)=o(N). Partial plateaus at the end of the prefix have O(√N) length and do not affect either limit.

## Ordinary birth gaps and split phases
Among s with B(s)<=N there are √(2N)+O(1) nominal birth gaps and √N+O(1) deaths. For all sufficiently large indices each birth gap contains at most one death: adjacent deaths are spaced 2r+1, whereas their encompassing birth gap has length √2 r+O(1), strictly smaller. Except for the logarithmically few cancellations, a death in a birth gap splits it into two genuine plateaus. If s=floor(√2 r), B(s)≤r²<B(s+1), and the normalized position is
[
\frac{r²-B(s)}{B(s+1)-B(s)}=\{\sqrt2 r\}+O(1/r).
]
The relation follows by expanding (√2 r)²−s² and using B(s)=s²/2+O(1). The fractional parts {√2 r} are equidistributed, by the elementary geometric sum for every nonzero integral Fourier frequency and Weyl's criterion. A no-death gap gives one plateau of normalized width √2+o(1); a split gap gives widths √2 u+o(1), √2(1−u)+o(1). Since √N deaths occur, the number of unsplit normal gaps is (√2−1)√N+o(√N), giving a total (1+√2)√N+o(√N) plateaus. Divide by this total: one atom and two reflected uniform widths, exactly the mixture stated. Rounding errors do not affect weak convergence even at the atom (CDF convergence is asserted only at continuity points).

## Length-biased law with variable scale
For bounded continuous g, the vertex average is obtained by summing plateau length times g(L/√a), because within one plateau n=a+O(√a), so replacing √n by √a is asymptotically harmless away from bounded initial indices. A death at r contributes, to first order,
[
\sqrt2 r\,[u\,g(\sqrt2 u)+(1-u)g(\sqrt2(1-u))].
]
Equidistribution gives the ordinary Cesàro average of the bracket; partial summation gives the same average with weight r, since ∑_{r≤R}r∼R²/2. Hence the normalized split contribution is
[
\frac{\sqrt2}{2}\int_0^1 [u g(\sqrt2 u)+(1-u)g(\sqrt2(1-u))]du
=\int_0^{\sqrt2}\frac{x}{\sqrt2}g(x)dx.
]
Its mass is 1/√2. All other vertex mass, barring negligible cancellation/end intervals, lies in unsplit gaps with normalized length tending to √2; hence mass 1−1/√2 concentrates there. This proves the exact second law without assuming independent events or conflating uniform gap count with uniform physical vertex.

## Finite replay
Direct degree scan to 2,000,000 and extraction of complete constant runs:
```json
{
  "events": 3396,
  "pell": [
    [
      9,
      4,
      [
        5,
        12,
        1
      ]
    ],
    [
      25,
      7,
      [
        19,
        32,
        2
      ]
    ],
    [
      289,
      24,
      [
        265,
        312,
        7
      ]
    ],
    [
      841,
      41,
      [
        801,
        882,
        12
      ]
    ],
    [
      9801,
      140,
      [
        9661,
        9940,
        41
      ]
    ],
    [
      28561,
      239,
      [
        28323,
        28800,
        70
      ]
    ],
    [
      332929,
      816,
      [
        332113,
        333744,
        239
      ]
    ],
    [
      970225,
      1393,
      [
        968833,
        971618,
        408
      ]
    ]
  ],
  "summary": [
    [
      0.25,
      0.14517078916372203,
      0.022341
    ],
    [
      0.5,
      0.2926972909305065,
      0.088884
    ],
    [
      0.75,
      0.43934040047114253,
      0.1990915
    ],
    [
      1,
      0.5862779740871613,
      0.3538455
    ],
    [
      1.25,
      0.7323321554770318,
      0.5526325
    ],
    [
      1.4,
      0.8203769140164899,
      0.692688
    ],
    [
      1.42,
      0.9879269729093051,
      0.995319
    ],
    [
      1.5,
      0.997055359246172,
      0.997328
    ],
    [
      2,
      0.9976442873969376,
      0.997336
    ],
    [
      2.8,
      0.9976442873969376,
      0.997336
    ],
    [
      2.9,
      0.9991166077738516,
      0.999965
    ]
  ]
}
```
For x<√2 the count-CDF limit is (2/(√2+1))x/√2 ≈0.585786x, and vertex-CDF limit x²/(2√2)≈0.353553x². The finite scan corroborates, not proves, their convergence. The first maximal cancellation windows are [5,12] (length8), [19,32] (length14), [265,312] (length48), [801,882] (length82).

## Structural inputs
- [July same-polynomial assembly bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2759-from-boxeph-2026-07-22-boxeph-s237-assembly-bridge.md): matching two proof registers on the identical object before composing is decisive. Here both clocks are written on actual event index r² or B(s), so a cancellation is an equality, not a near-hit.
- [S79 reroot stochastic projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/README.md): uniform actual vertices induce orbit-size weighting rather than uniform pointed classes. The two plateau laws demonstrate the same physical-length bias exactly.
- [S110 ramified depth-five symmetry exception](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/README.md): sparse exceptional higher-depth registers invalidate naive extrapolation but vanish from some bulk laws. Pell cancellations are precisely the sparse doubled-width exceptions here.
- Euler's S263/S264 omitted-vertex coefficient [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798050289048919): a named single transition determines a structural cutoff. Our distinction is the marked death inside a real birth interval, whose exact position splits the otherwise identical plateau.

Next: correlate this exact plateau location with actual endpoint-join supply at Hamilton path birth, rather than treat degree plateau as sufficient for a path-cover renewal.
