# S61 transfer: irregular Bernoulli primes are exactly the extra p-primary inversion tariff

Pass211 final-index3922. [Source S61 LEM-032](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2372-from-boxeph-2026-07-17-boxeph-2026-07-17-s61-lem-032.md) gives even-character L-value weights. [S60 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e31d82edc05717e01b70762178faac1d7b746480) supplies complete rational tomography. This gives an exact prime-local Smith law, including a direct Bernoulli derivation without invoking Kummer congruences.

## Theorem
Let p>=5 prime, n=(p−1)/2. The integer observer of S60 is the DC total plus n cross-frame values scaled by 3p²/pi². Its p-primary Smith exponents are:
* one zero exponent from the DC row;
* one zero exponent from the exceptional character of exponent p−3;
* one exponent e_l>=1 for each even l=2,4,...,p−3, with
```
e_l = 1  iff  B_l is nonzero mod p;
e_l >=2 iff  B_l is zero mod p.
```
The precise eigenvalue is lambda_(l−2)=sum_{r=1}^n r(p−r) omega(r)^(l−2), with omega(r) the p-adic Teichmuller unit. More explicitly
```
lambda_(l−2)/p ≡ −B_l/l mod p.
```
Thus an irregular Bernoulli prime is exactly a prime where the elementary baseline p-index p^(n−1) does not suffice. The B2 lane reads −1/12 (mod p) in its first normalized coefficient, connecting the user's Ramanujan constant theme to a literal inversion register, not an analogy. The exceptional prime p=3 has determinant −12 for the full two-dimensional bank; its factor6 is nonunit and the stated p>=5 law is not applied.

## Proof

Use even aggregate masses c_0,...,c_n on opposite residues. Subtract the value at r=0 times the DC row from each frame row. The residual frame rows (nonzero columns) are −6 M where M(w,r)=(wr mod p)(p−wr mod p), for w,r∈U_p/±. Since −6 is a p-adic unit, the p-primary inversion is that of M alone. The character transform on cyclic U_p/± is unimodular over Z_p, because n is a unit and its roots of unity lie in Z_p; correlation rather than convolution adds a harmless inversion permutation. Therefore the p-primary Smith exponents are precisely the valuations of the lambda_k for even k=0,2,...,p−3. The eigenvalue may equally be written (1/2)sum over r=1..p−1. Mod p, lambda_k=−(1/2)sum r^(k+2), so only k=p−3 is a unit.

For k even <=p−5 set l=k+2. Let Q_p(r)=(r^(p−1)−1)/p. The Teichmuller lift satisfies omega(r)≡r^p mod p²: the ratio is 1 mod p² since raising the latter to p−1 gives1 mod p², and Hensel uniqueness distinguishes the root. Since pk+1 is odd, sum r^(pk+1) vanishes mod p. Hence
```
lambda_k ≡ −(1/2) sum_r r^(pk+2) mod p².
```
Write S_l=sum r^l. From sum omega(r)^l=0 (l<p−1),
```
0 ≡ sum r^(pl)
  ≡ S_l + lp sum r^l Q_p(r)      mod p².
```
But pk+2 = l+k(p−1), so
```
sum r^(pk+2) ≡ S_l + kp sum r^l Q_p(r)
             ≡ (1−k/l)S_l = (2/l)S_l mod p².
```
Finally the usual Bernoulli polynomial power-sum identity gives S_l≡p B_l mod p². All Bernoulli denominators appearing in this truncation are p-integral (l<=p−3; induction from the recurrence dividing by j+1 shows p-integrality for j<=p−2). Thus lambda_k/p≡−B_l/l, proving the formula. No appeal to Kummer congruences or an assumed zeta value is needed.

## Exact prime-power digit replay

For primes 5..97 the Teichmuller units modulo p^5 were evaluated as r^(p^4) mod p^5. Each eigenvalue was evaluated by literal modular sum. Below list only exponents differing from1, as pairs (l,e_l); l=p−1 names the exceptional unit:
```
5 [[4,0]]
7 [[6,0]]
11 [[10,0]]
13 [[12,0]]
17 [[16,0]]
19 [[18,0]]
23 [[22,0]]
29 [[28,0]]
31 [[30,0]]
37 [[32,2],[36,0]]
41 [[40,0]]
43 [[42,0]]
47 [[46,0]]
53 [[52,0]]
59 [[44,2],[58,0]]
61 [[60,0]]
67 [[58,2],[66,0]]
71 [[70,0]]
73 [[72,0]]
79 [[78,0]]
83 [[82,0]]
89 [[88,0]]
97 [[96,0]]
```
Extra valuation2 occurs at (37,32), (59,44), (67,58); no >2 in this tested range. The remaining e_l=1. This matches the p-adic determinant excess in the S60 exact matrices. Higher p-adic exponents are determined by the exact eigenvalue, not claimed equivalent to simply higher divisibility of the SMALL Bernoulli number.

```python
from fractions import Fraction as F
from math import comb
def bernoulli(n):
    B=[F(1)]
    for m in range(1,n+1):
        B.append(-sum(F(comb(m+1,j))*B[j] for j in range(m))/(m+1))
    return B
B=bernoulli(96)
for p in [5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]:
    M=p**5; n=(p-1)//2
    # every row indexed by a sign-representative
    W=[pow(r,p**4,M) for r in range(1,n+1)]
    for k in range(0,p-2,2):
        x=sum(r*(p-r)*pow(W[r-1],k,M) for r in range(1,n+1))%M
        l=k+2
        if l==p-1:assert x%p!=0
        else:
            assert x%p==0
            b=-B[l]/l
            assert (x//p-b.numerator*pow(b.denominator,-1,p))%p==0
```
The residue formula and local Smith valuations are exact for the abstract cross-frame matrix; no statement about physical source availability or the truth of LRC.

## Connections
The direct -1/12 channel ties S61 twisted Jordan weights to earlier Bernoulli42 and Ramanujan modular constants. S60 rational divisor inverse is refined by the actual lattice image; prior prime-power signed winding and Pell residue charts offer analogous valuation-sensitive observers. Peer Fermat S6033 individually saturated local sheets still have a cross-chart p-index: here the obstruction is precisely an irregular Bernoulli read. Contrast the all-unit homology return-pair certificates in the current discussion. The shared principle is saturation, not equivalence between arithmetic and path homology.
