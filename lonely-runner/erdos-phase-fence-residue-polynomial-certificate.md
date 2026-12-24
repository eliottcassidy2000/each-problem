# The unequal triple and fourth-phase fence via finite residue polynomials, without a height cutoff

Independent strengthening of the peer [unequal-gap proof](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88), [global runner-up](https://github.com/eliottcassidy2000/math/commit/74606fab00f2ce548401f638646cee4239b2de83), and [fourth-phase sharp extremum](https://github.com/eliottcassidy2000/each-problem/commit/8a4b4ff89eb6977335ed551f85bbbfe797ed6967). We give a closed rational formula and finite residue-class polynomial inequality, reducing the fourth-phase certification to exactly 42 polynomial signs instead of any large-offset truncation, and the triple runner-up to 14 rational controls.

Use normalized phase circle of length 1, slow time I=[0,1/14], radius α=1/14. All means below are normalized over I.

## Unequal triple: exact global runner-up via residue-class tents

For two forbidden arcs whose offset difference is k≥1, the mean intersection is
```
P(k) = (8m+f(r))/(28k), k=14m+r, 0≤r<14,
f(0)=0,f(1)=3,f(2..12)=4,f(13)=5.
```
This integrates the triangular overlap (1/7−||kt||)_+. For offsets 0,d,d+e, d,e≥3, inclusion-exclusion gives good mean at most
4/7+P(d)+P(e)+P(d+e)−1/[7(d+e)]
because the triple overlap on the initial interval [0,1/(7(d+e))] is exactly 1/7−(d+e)t. The final difference P(k)−1/(7k) is always ≤1/49. For k≥14, P(k)≤3/112 (check 14 residue cases in first full period and monotonic approach to 1/49). For k=4..13, P(k)≤1/28; for k=7..13, P(k)≤1/49.

Assume d≤e by reflection. If d≥4, e≥14, then the excess over 4/7 is at most 1/28+3/112+1/49 <113/1260. If d≥4, e≤13 and d+e≥13, then e≥7 and the excess is at most 1/28+2/49 <113/1260; if d+e≤12, the last difference is zero and the excess is ≤1/14. These bounds are all strictly below 119/180.

For d=3, e≥4 put A_r=7f(r)−4r. The remaining excess apart from P(3)=1/21 is
```
Q(e)=P(e)+P(e+3)−1/[7(e+3)]
    =2/49 + (A_r/e + (A_((r+3) mod14)−28)/(e+3))/196.
```
The second numerator B=A_((r+3) mod14)−28 is negative. On each residue class, if A≤0 the correction is negative; if A>0 and A+B>0, the correction (A+B)/(e+3)+3A/[e(e+3)] decreases. If A>0 and A+B≤0, its numerator (A+B)e+3A decreases and, while positive, quotient decreases; afterwards the correction is nonpositive. Thus its supremum occurs at the smallest legal e in that residue or at the limit 2/49. Exact table:
```json
[{"r":0,"e":14,"Q":[31,833]},{"r":1,"e":15,"Q":[53,1260]},{"r":2,"e":16,"Q":[89,2128]},{"r":3,"e":17,"Q":[47,1190]},{"r":4,"e":4,"Q":[1,28]},{"r":5,"e":5,"Q":[1,35]},{"r":6,"e":6,"Q":[1,42]},{"r":7,"e":7,"Q":[1,49]},{"r":8,"e":8,"Q":[1,56]},{"r":9,"e":9,"Q":[1,63]},{"r":10,"e":10,"Q":[31,1820]},{"r":11,"e":11,"Q":[25,1078]},{"r":12,"e":12,"Q":[1,35]},{"r":13,"e":13,"Q":[23,728]}]
```
Only e=15 reaches 53/1260, so the global unequal maximum is at most 4/7+1/21+53/1260=119/180, with equality only at (3,15) and reflection. Indeed for centers 0,3t,18t, triple overlap occurs only on the initial interval: for t>1/21 the first pair is disjoint, while at t≤1/21 the third center is within the first danger arc's overlap range only for t≤1/126 (ignore endpoint coincidences). Thus equality holds. Equal (3,3) gives 2/3 and all other equal pairs are covered by d≥4. The strict global unequal gap is 1/180.

## Exact fourth offset formula, no cutoff at all

Fix the triple 0,3,6. If the fourth real offset is distinct, the safe mean strictly falls: outside [0,6] it extends the dangerous union for small t; inside either gap it covers a nonzero portion of the newly opened gap for t>1/21. Integer inside offsets 1,2,4,5 cover exactly one whole new gap on [1/21,1/14], costing 1/84 and leaving 55/84. Exterior cases reflect to b≥7. The spacing≥3 condition is b≥9 (or reflected b≤−3).

The old safe gaps are [6t+α,1−α] throughout I and [α,3t−α], [3t+α,6t−α] additionally for t≥1/21. Let g(x)=1_{||x||<α}. The odd periodic primitive L of g−1/7 has on 0≤x≤1/2 the formula 6x/7 for x≤α, α−x/7 otherwise. Its even periodic primitive M, M(0)=0, has a particularly simple **42-site integer read**:
```
24696 M(m/42)=U(m),
m replaced by min(m mod42,42−(m mod42)),
U(m)=6m² for 0≤m≤3,
     42m−m²−63 for 3≤m≤21.
```
For a gap [l(t),h(t)], new bad mass on that gap is (h−l)/7+L(h−bt)−L(l−bt). Integrate in t using M and divide by each signed relative slope. Because both endpoints of the time ranges are 2/42 or 3/42 (and zero), the complete normalized four-phase good mean is exactly
```
F(b)=4/7 + (A/b + B/(b−3) + C/(b−6))/1764, b≥7,
A=U(−3−3b)−U(−3)−U(3−3b)+U(3−2b)
B=U(−3+3(3−b))−U(−3+2(3−b))−U(3+3(3−b))+U(3+2(3−b))
C=−U(3+3(6−b))+U(3)+U(−3+3(6−b))−U(−3+2(6−b)).
```
Here A,B,C depend ONLY on b mod42. This formula is verified independently by exact clipped gap integration at all b=9..200 (192 checks), and gives F(7)=53/84, F(8)=25/42.

The sharp spaced bound F(b)≤5111/8820 is equivalent, for b≥9, to the integral cubic inequality
```
W(b)=71 b(b−3)(b−6)−5[A(b−3)(b−6)+Bb(b−6)+Cb(b−3)]≥0.
```
For each of the 42 residues choose b0≥9 smallest and substitute b=b0+x, x≥0. Every coefficient of W(b0+x) is nonnegative; across the table their minimum by degree is (0,4329,738,71). Only the constant at residue21 is zero. Its polynomial is
```
W(21+x)=21798x+2529x²+71x³
```
with (A,B,C)=(0,288,−27). Hence equality only at b=21 and its reflection −15. This proof has no separate far-height estimate and does not rely on the far-offset tail being asymptotic. It gives both sharp extension maxima (inside 55/84, spacing≥3 5111/8820) and the actual fourth cost 769/8820 in the spaced case.

Exact 42 coefficient checks:
```json
[{"r":0,"b0":42,"A":0,"B":36,"C":-216,"coeff":[5683608,396774,9207,71]},{"r":1,"b0":43,"A":105,"B":-4,"C":-200,"coeff":[5493260,384336,9015,71]},{"r":2,"b0":44,"A":132,"B":-37,"C":-176,"coeff":[5735752,395244,9138,71]},{"r":3,"b0":45,"A":144,"B":0,"C":-144,"coeff":[5414850,379413,8946,71]},{"r":4,"b0":46,"A":176,"B":37,"C":-132,"coeff":[5069000,362988,8754,71]},{"r":5,"b0":47,"A":200,"B":4,"C":-105,"coeff":[5263108,372744,8877,71]},{"r":6,"b0":48,"A":216,"B":-36,"C":0,"coeff":[4762800,352926,8685,71]},{"r":7,"b0":49,"A":224,"B":-48,"C":85,"coeff":[4213832,332094,8493,71]},{"r":8,"b0":50,"A":224,"B":-60,"C":52,"coeff":[5074240,370938,8931,71]},{"r":9,"b0":9,"A":216,"B":-72,"C":-36,"coeff":[11502,4329,738,71]},{"r":10,"b0":10,"A":200,"B":-84,"C":-116,"coeff":[49280,14538,1491,71]},{"r":11,"b0":11,"A":176,"B":-96,"C":-188,"coeff":[105160,27093,2244,71]},{"r":12,"b0":12,"A":144,"B":-108,"C":-252,"coeff":[182088,41994,2997,71]},{"r":13,"b0":13,"A":167,"B":-120,"C":-308,"coeff":[260960,53886,3435,71]},{"r":14,"b0":14,"A":308,"B":-132,"C":-356,"coeff":[299992,54894,3243,71]},{"r":15,"b0":15,"A":441,"B":-144,"C":-396,"coeff":[330480,54468,3051,71]},{"r":16,"b0":16,"A":440,"B":-93,"C":-428,"coeff":[381200,58908,3174,71]},{"r":17,"b0":17,"A":368,"B":84,"C":-452,"coeff":[361858,53409,2982,71]},{"r":18,"b0":18,"A":288,"B":261,"C":-468,"coeff":[320760,46476,2790,71]},{"r":19,"b0":19,"A":200,"B":312,"C":-413,"coeff":[315032,47244,2913,71]},{"r":20,"b0":20,"A":104,"B":300,"C":-224,"coeff":[175000,35238,2721,71]},{"r":21,"b0":21,"A":0,"B":288,"C":-27,"coeff":[0,21798,2529,71]},{"r":22,"b0":22,"A":-84,"B":248,"C":52,"coeff":[57368,33174,2967,71]},{"r":23,"b0":23,"A":-120,"B":152,"C":76,"coeff":[287260,60021,3720,71]},{"r":24,"b0":24,"A":-108,"B":0,"C":108,"coeff":[576072,90054,4473,71]},{"r":25,"b0":25,"A":-76,"B":-152,"C":120,"coeff":[931790,123273,5226,71]},{"r":26,"b0":26,"A":-52,"B":-248,"C":84,"coeff":[1362400,159678,5979,71]},{"r":27,"b0":27,"A":27,"B":-288,"C":0,"coeff":[1714608,185094,6417,71]},{"r":28,"b0":28,"A":224,"B":-300,"C":-104,"coeff":[1765400,182406,6225,71]},{"r":29,"b0":29,"A":413,"B":-312,"C":-200,"coeff":[1790932,178284,6033,71]},{"r":30,"b0":30,"A":468,"B":-261,"C":-288,"coeff":[1969920,187848,6156,71]},{"r":31,"b0":31,"A":452,"B":-84,"C":-368,"coeff":[1881320,178653,5964,71]},{"r":32,"b0":32,"A":428,"B":93,"C":-440,"coeff":[1754248,168024,5772,71]},{"r":33,"b0":33,"A":396,"B":144,"C":-441,"coeff":[1835460,173916,5895,71]},{"r":34,"b0":34,"A":356,"B":132,"C":-308,"coeff":[1545152,158214,5703,71]},{"r":35,"b0":35,"A":308,"B":120,"C":-167,"coeff":[1203160,141078,5511,71]},{"r":36,"b0":36,"A":252,"B":108,"C":-144,"coeff":[1555200,165978,5949,71]},{"r":37,"b0":37,"A":188,"B":96,"C":-176,"coeff":[2334578,214329,6702,71]},{"r":38,"b0":38,"A":116,"B":84,"C":-200,"coeff":[3191440,265026,7455,71]},{"r":39,"b0":39,"A":36,"B":72,"C":-216,"coeff":[4128732,318069,8208,71]},{"r":40,"b0":40,"A":-52,"B":60,"C":-224,"coeff":[5149400,373458,8961,71]},{"r":41,"b0":41,"A":-85,"B":48,"C":-224,"coeff":[5837440,408198,9399,71]}]
```
Replay: compute U at integer arguments, reduce modulo42, then form W. If W(b)=71b³+p2 b²+p1 b+p0, the shifted coefficients are W(b0), 213 b0²+2p2 b0+p1, 213 b0+p2, 71. Verify nonnegative and equality table.

## Effective physical bound improvement

For speeds (a,a+d,a+d+e) use the central fast phase u=(a+d)t mod1 and offsets −d,0,e. Split I into full periods 1/(a+d) from zero plus the final partial period. Freeze offsets at each full-cell midpoint. The symmetric-difference measure of an endpoint-shifted danger indicator is bounded by four times the maximal slow shift; each slow intercept moves at most |offset|/[2(a+d)]. Both the physical and conditional average can be compared with the frozen one, giving total normalized error ≤4(d+e)/(a+d)+14/(a+d), including the final incomplete cell. Thus the bounded-away-from-equality limit for d≠e has an explicit effective correction without the larger endpoint-freeze cost. This is a marked conditional bound, not a uniform all-quadruple extremum or LRC proof.
