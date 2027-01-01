# Transfer 2318 — exact affine resonance compiler, all six packet signs, and the failure of the w-weighted tariff

## Source and question

Read [codex June 20 S46, HYP-2673/2674](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53695-L53810) and its literal six-packet implementation. The corrected far-peel currency is the unweighted signed deviation Δ = p0(E'∪{w})−p0(E')−p1(E')/7, not w|Δ|. The archive gives the wide diagnostic family E'_M={0,1,2,3,M,M+1,M+2,M+3}, w=22M, and predicts w|Δ|~0.08M. We completely solve the signed deviation and its eventual packet alignment in that family, M≥4, which is a particular affine family, not arbitrary wide bases.

## 1. Exact affine strip compiler

Put y={Mx}. The fixed clocks are x,2x,3x, the four affine clocks y+i x (i=0,1,2,3), and apex 22y, all reduced modulo one. Sector 0 is anchored; the other six are named. On the unit square subdivide along the fixed-clock vertical boundaries and lines y=b−i x with b=k/7 (0≤k≤7(i+1)), and along the apex horizontals y=k/154 (0≤k≤154). Include y=0,1. All x-coordinates of intersections and all intercepts have denominator dividing D=924, including intersections of distinct slopes 0,1,2,3 and the fixed-clock boundaries.

On a vertical strip x∈[l,u] every cell is bounded by L=b−i x and U=c−j x. Define B(t)={t}(1−{t})/2. The graph y={Mx} visits that cell with exact measure
```
area(cell) + [B((M+i)u−b)−B((M+i)l−b)]/(M+i)
           − [B((M+j)u−c)−B((M+j)l−c)]/(M+j).
```
Indeed, almost everywhere the visit indicator equals floor(Mx−L)−floor(Mx−U). A primitive of floor(t) is t²/2−t/2+B(t). Subtract its two integrals: the linear and quadratic parts give the cell area, and the two periodic remainders give the displayed formula. Boundaries have measure zero because M≥4 and i,j≥0.

For any fixed rational observer of the joint named sectors, the exact mean on a ray M≡r (mod D) is consequently
```
H + C_0(r)/M + C_1(r)/(M+1) + C_2(r)/(M+2) + C_3(r)/(M+3).
```
Here H is the two-clock Haar mean. This generalizes the rectangular scale compiler at the preceding session: in affine packets the denominator carries the actual boundary slope, so one common fractional-linear expression is generally not enough.

## 2. Exact Haar results

Core p0=23/196, p1=111/392; final p0=43891/284592. Thus the limiting signed deviation is
```
Δ∞ = −7121/1992144.
lim w|Δ|/M = 22*7121/1992144 = 78331/996072 ≈0.0786398975.
```
In particular the absolute weighted tariff genuinely grows linearly, but the signed unweighted deviation is eventually negative; no positive-tail obstruction follows from this family.

For s=1,...,6 put δ_s=E[1_{exactly s missing from core}(1_{apex sector=s}−1/7)]. This is the source's signed packet divided by w, so Σ_s δ_s=Δ. Their six exact Haar limits in order are
```
−4409/5976432, −1181/1992144, −1669/2988216,
−841/1992144, −167/213444, −479/996072.
```
All six are strictly negative, not a cancellation of large opposite-signed limiting packets.

## 3. Exact all-height signs and ranks

Use units 1/(14D²) for Δ and the packets. In these units the exact limiting numerator for Δ is B0=−42726. Let c_i(r) be its correction coefficients in these units. The complete 924-residue register gives
```
max_r Σ c_i(r) = 87996
max_r −Σ c_i(r) = 170724
max_r Σ i|c_i(r)| = 130663968.
```
Because 1/(M+i)=1/M−i/[M(M+i)], the correction is between −170724/M−130663968/M² and 87996/M+130663968/M². The upper bound is strictly less than 42726 for every M≥57. Exact rational replay for M=4,...,56 therefore gives the full sign law: Δ>0 only at M=5 (Δ=3/10780), with Δ<0 for every other M≥4. This is also the unique global maximum. The lower bound exceeds −113/18480 in physical units for every M≥69; direct replay M=4,...,68 yields the unique global minimum Δ(8)=−113/18480.

The same test separately applied to the six named packets yields the following integer table: B0, max Σ c_i, max Σ i|c_i|, guaranteed negative height.
```
1  -8818   39192  59972460   85
2  -7086   33392  60025802   95
3  -6676   78184  34037964   78
4  -5046   35908  55169258  109
5  -9352   49888  64490864   86
6  -5748   57176  92377440  132
```
Exact finite replay M=4,...,131 shows that all six packets are strictly negative from M=31 onward (the last non-all-negative sign word is at M=30, namely ---+-+). The above cutoff covers every later height. Thus this entire wide affine diagnostic has a finite alignment collar; in the tail one does not even need packet sign cancellation.

## 4. Reproducible exact register

Integer implementation uses lines (i,bD), x endpoints in units 1/D, and y line values likewise. Here are complete loop instructions, including the endpoint signs, so no asymptotic numerics or guessed interpolation is needed:
```
D=924
lines = set((i,k*D//7) for i in range(4) for k in range(7*(i+1)+1))
lines |= set((0,k*D//154) for k in range(155))
X={0,D} | {k*D//(7*i) for i in (1,2,3) for k in range(7*i+1)}
for (i,b),(j,c) in lines² with i!=j:
    x=(b-c)/(i-j)
    if 0<x<D: X.add(integer(x))
for consecutive l,u in sorted(X):
    x2=l+u
    Y=sort lines by 2*b-i*x2, retaining 0 <= 2*b-i*x2 <= 2*D
    for adjacent distinct midpoint line values (i,b),(j,c) in Y:
        y4=2*(b+c)-(i+j)*x2
        sector(n,d)=floor(7*n/d) mod 7
        mask=1 OR sector bits of (t*x2)/(2D), t=1,2,3,
               OR sector bits of (y4+2*t*x2)/(4D), t=0,1,2,3
        full=mask OR sector bit of 22*y4/(4D)
        v=(1_{mask=127}, 1_{mask has exactly six bits}, 1_{full=127})
          followed by six signed weights:
          v_s=0 unless mask=127 XOR (1<<s);
          then v_s=6 if full=127 else -1.
        area numerator for each entry += v*(u-l)*(2*(c-b)-(j-i)*(l+u))
        accumulate endpoint tuples (i,u,b,+v),(i,l,b,-v),
                                    (j,u,c,-v),(j,l,c,+v)
for r=0,...,923:
    c_i(r)=Σ signed_v*rem*(D-rem) over accumulated tuples of slope i,
      rem=((r+i)*x-b) mod D
```
There are 221 distinct lines, 617 distinct x endpoints, 107800 nonempty strip cells, and 42946 cells with at least one nonzero observer. The area numerators for the nine observers are [200376,483516,263346,−8818,−7086,−6676,−5046,−9352,−5748]. Divide first three by 2D², last six by 14D². The same respective denominators apply to the endpoint correction. Sum the last six entries to get Δ. To compare signs or ranks at finite M, multiply by the positive product M(M+1)(M+2)(M+3) and use integer arithmetic.

## 5. Independent audit

A separate exact event-jump implementation independently computes the Haar distribution, all six signed sector limits, the period-924 coefficient extrema and their six individual bounds. Its finite replay confirms the exact global positive exception and minimum, as well as the last non-all-negative sector word (M=30). It also directly checks physical finite masks at M=4,5,20,100,200. The two methods use different subdivisions. All comparisons above are exact integer or rational comparisons.

## 6. Limits of the result

This is an exact all-height theorem for the archived explicit affine family; it proves neither the unrestricted far-tail uniform bound nor LRC(14). It identifies an actual slope-sensitive, marked register where the old w|Δ| currency fails but the signed Δ currency works. It complements the preceding common-scale theorem and the earlier arbitrary high outsider-pair bounds with a fixed moving-offset two-cluster example. 
