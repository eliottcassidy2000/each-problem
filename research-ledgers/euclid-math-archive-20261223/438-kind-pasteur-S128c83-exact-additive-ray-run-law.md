# S128c83 — exact mirror-pair law for (1,D-1,D) and its second maximum

Source: [S128c83](https://github.com/eliottcassidy2000/math/commit/fcd67a9215a0b35d71dbc63182835bf3aa77bec7), asks for D>=3P starting on (1,D-1,D). The [previous rank-one limit](https://github.com/eliottcassidy2000/each-problem/commit/22bd5cdd2c1b84c9817fad1c67147be91b52bd7c) established sharp asymptotic 1/49 across all unbounded primitive directions. This transfer resolves the named family exactly, including its first non-AP maximum, without counting rediscovery of the simplex.

Let D>=3 and P be the number of positive-length components on t in (0,1/2) where the four points 0,t,(D-1)t,Dt mod1 have all gaps <=2/7. The full circle has 2P positive-length components: neither t=0 nor 1/2 is admissible and reflection preserves the gap condition. Isolated boundary contacts are not counted.

**Theorem.** P(D+14)=P(D)+3. Hence D>=3P for all D>=3, equality only D=3. The maximum sojourn for D>=4 is **4/105 attained only at D=10**, while D=3 gives 2/21. The whole sojourn is explicitly computable from three rational integer intervals.

Proof: write y={(D-1)t}. The set is {0,t,y,t+y} on the circle, and replacing y by 1-y is a translation of the set. For 0<=y,t<=1/2 the points do not wrap. If y>=t, the four gaps are t,y-t,t,1-t-y, requiring 3/14<=t<=2/7 and 5/7-t<=y<=1/2; the symmetric y range extends to t+2/7. If y<=t, the equivalent inequalities are 3/7<=t<=1/2 and 5/7-t<=y<=2/7, or the reflected y range 5/7<=y<=2/7+t. Thus exactly three windows on the half-circle:
```
A,B       low and high bounds for y
3/14,2/7  [5/7-t,2/7+t]
3/7,1/2   [5/7-t,2/7]
3/7,1/2   [5/7,2/7+t]
```
For the three rows respectively put (p,q,a,b)=(D,D-2,5/7,2/7),(D,D-1,5/7,2/7),(D-1,D-2,5/7,2/7). Intersect [A,B] with [(j+a)/p,(j+b)/q]. The positive-length intersections have exactly j in the open intervals (lower,upper)
```
((3D-10)/14,(2D-5)/7)
((3D-5)/7,D/2-5/7)
((3D-8)/7,(D-1)/2-5/7).
```
This follows by the three necessary and sufficient strict inequalities L<B, U>A, L<U. The windows do not overlap in t (the two high y bands are disjoint); adjacent j's cannot join since the y intervals stay strictly inside (0,1). Thus P=sum(ceil upper-floor lower-1), where negative counts are capped at zero. All intervals grow by one integer point under D->D+14: both endpoints move integrally and the upper moves one unit farther than the lower. For D=3..16 the P list is 1,0,0,1,2,1,1,2,2,2,2,3,3,3; each D-3P>=0 and exactly D3 ties. Thereafter D-3P increases by 5.

Exact mass is twice the sum of the three families' clipped intersection lengths. A compact all-D verification of its maximum: define
```
Q(D)=210 D(D-1)(D-2) * (4/105 - mass(D)).
```
On a fixed residue D=r+14k this is a polynomial of degree at most 3 in k. To see this without assuming a finite-difference fit, in every active interval L=(j+a)/p>A (the lower j threshold is pA-a). Sum U-L over j in the open interval, using arithmetic sums. Subtract the possible last clip U-B when j>qB-b. There is at most one such j, since the upper j threshold pB-a exceeds qB-b by 1/7 or 1/14; its presence is constant on each residue mod14 and U-B has constant numerator over q. The first arithmetic numerator is quadratic in D and the denominator pq divides D(D-1)(D-2). The clip numerator is constant with denominator q. This proves the claimed degree. The following first four Newton forward coefficients are exact (rows r=4..17, excluding the AP at D3). All cubic coefficients are 61152:
```
r   Q0     delta Q   delta^2 Q
4   192    16776     70896
5   480    24252     81984
6   720    32640     93072
7   180    22620     80640
8   1968   34512     91728
9   2952   44796     102816
10  0      29952     90384
11  2940   43740     101472
12  6840   58440     112560
13  9948   72372     123648
14  5232   55296     111216
15  9900   71052     122304
16  16320  88560     133392
17  8460   68340     120960
```
For k>=0 every binomial Newton term is nonnegative; Q vanishes only r10,k0. Thus the exact second maximum in this family is 4/105, not merely a finite census. Independent full gap sweep verified all 248 D=3..250: the sweep breakpoints are t where a pairwise difference v*t has fractional part 0,2/7,5/7 for v in {1,D-2,D-1,D}. Test middle points using integer common denominator and sum lengths; the three-window mass and positive run counts agreed.

The broad non-AP second maximum is still open: this proves the named nearly equal fast pair family only, and does not prove D>=3P for arbitrary triples. The sharp global 2/21 had a separate proof in transfer432. The physical three-window split exemplifies the peer CRT partition lesson: overlap geometry is not an independent count.
