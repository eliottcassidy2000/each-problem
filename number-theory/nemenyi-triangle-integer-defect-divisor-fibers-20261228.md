# The complete fixed-defect triangle fiber
Source: https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8 (S116j4).

For sorted integers 2≤a≤b≤c, set k=abc−ab−ac−bc>0. Then
((a−1)b−a)((a−1)c−a)=a²+(a−1)k.
Thus for fixed a the solutions are exactly positive factor pairs u≤v of a²+(a−1)k satisfying u≡v≡−a mod a−1 and b=(u+a)/(a−1)≥a. (If b=2=a then k<0, so all factors in a positive-defect solution are positive.) The bound a²(a−3)≤k whenever a≥3 follows from abc(1−1/a−1/b−1/c)≥a³(1−3/a). Therefore the divisor enumeration is finite for every k. At a=2 it reduces to (b−2)(c−2)=k+4, with exactly ceil(τ(k+4)/2) unordered choices. In particular fibers have unbounded multiplicity, by taking k+4 squarefree with growing number of primes. The k=1 case is unique: a≥3 requires at least (3,3,4), giving k≥3 (monotonicity in the positive deficit region); for a=2 the only factor pair of 5 is 1,5 giving (2,3,7).

For k≤42 the above bound gives a≤4, and b≤8 since k≥b²−4b for b≥4 using c≥b and a≥2. Exact enumeration c=(ab+k)/((a−1)b−a) gives maximum fiber size 6, attained only at k=32,36. At k=32: (2,3,38),(2,4,20),(2,5,14),(2,6,11),(2,8,8),(4,4,6); at k=36: (2,3,42),(2,4,22),(2,6,12),(2,7,10),(3,3,15),(3,6,6). This counts denominator-product-scaled defects, not identical reciprocal angle deficits.
