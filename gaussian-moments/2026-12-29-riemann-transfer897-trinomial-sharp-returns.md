# Transfer 897 — two infinite sharp trinomial moment bounds

Source [mac-mini S149](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010), HYP-8540. Its finite Gröbner certificates are useful; the existence of a finite generating set alone does not give a terminating emptiness algorithm or identify the weighted and unweighted moment bounds. Wilson's [lower-face proof](https://arxiv.org/html/2607.23887v1) treats the full GMC(2); here we prove explicit sharp finite detection depths beyond the archive's degree-four census.

Let s=zw and G(z^a w^b)=a! if a=b, 0 otherwise. All monomial exponents below are nonnegative integers.

## I. Equal positive charges, ratio numerator at most two

Let P=A z^p s^a+B z^p s^b+C w^q s^c with p,q positive, a<b. Put g=gcd(p,q), u=q/g, v=p/g, m=u+v. If u=1 or 2, the exact uniform detection depth for mixed charges is 2m: the moments through 2m force C=0 or A=B=0; there are mixed examples vanishing through 2m−1.

Proof. Total positive count and negative count of any balanced term must be ju and jv. The first possible degree is m and subsequent degrees are multiples of m. At jm, the moment is exactly
[
\binom{jm}{jv} C^{jv}\int_0^\infty e^{-s}s^{jN}(A+B s^d)^{ju}\,ds,
]
where N=up+ua+vc, d=b−a>0. If C=0 we are done; if B=0 and A≠0 the first moment at m already detects. Otherwise divide by B and put x=A/B.

For u=1, the first integral has the single root x=−(N+d)!/N!, hence x is real. At j=2 the integrand is a nonzero square of a real polynomial times a strictly positive weight, and cannot vanish.

For u=2, under the normalized gamma density s^N e^{-s}/N! let Y=s^d, mean μ and variance V>0. The first integral has polynomial (x+μ)²+V, roots x=−μ±i√V. Under the gamma density with 2N instead of N, denote the mean μ', variance V' and third central moment T'. Set Δ=μ'−μ≥0. The imaginary part of the second normalized integral E[(Y+x)^4], divided by ±4√V, equals
[
T'+(3V'-V)Δ+Δ³.
]
Here V'≥V and T'>0. To prove both facts directly for a gamma density of shape L+1, write M_j=E[Y^j]=(L+dj)!/L! and R_j=M_j/M_{j-1}=prod_{i=1}^d(L+(j-1)d+i). The variance is R_1(R_2−R_1), increasing in L because each factor is positive and nondedecreasing (the latter factor is a positive finite difference of a polynomial with positive coefficients). The third central moment obeys
[
M_3−3M_1M_2+2M_1^3\ge 2 R_1(R_2−R_1)^2>0
]
by discrete convexity R_3≥2R_2−R_1. This makes the second moment nonzero at either first root. The depth is sharp by choosing B=C=1 and A any first root: no positive moment below 2m except m can be nonzero. The result is uniform in a,b,c and d, not a bound on the charge-zero layer.

## II. Distinct positive charges with primitive returns 2 versus 1

Let m≥3, c>0, take charges +p=c(m−2)/2, +q=c(m−1), −c, requiring p,q integers. Each charge has a single monomial with arbitrary additional radial exponent. Then the exact uniform mixed-charge detection depth is 2m when m is odd, and m when m is even. In particular the old {-2,1,4} three-charge witness extends to all radial powers, all positive charge scalings and all odd m.

Proof. Counts x,y,z solve x+2y=2n/m, x+y+z=n. For odd m, only multiples of m can contribute. At n=m there are exactly two count vectors (2,0,m−2) and (0,1,m−1); let their integer diagonal exponents be R,S≥1 and their coefficient monomials X=A²C^(m−2), Y=BC^(m−1). The first moment equals binom(m,2) R! X+m S! Y.

If this vanishes and C≠0, either both X,Y vanish (done) or both are nonzero. For n=2m, the only count vectors are the doubles of these and their sum. Substituting Y=−binom(m,2)R!X/(mS!), and dividing by the nonzero square of binom(m,2)R!X and by (2m−1)/m, the second moment is
[
E=\lambda\binom{2R}{R}+\binom{2S}{S}-4\binom{R+S}{R},\quad
\lambda=\frac{2(2m-3)}{3(m-1)}\in[1,4/3).
]
This follows directly from the three multinomial coefficients binom(2m,4), (2m)!/(2!(2m−3)!), binom(2m,2).

Set D=binom(R+S,R). If |R−S|≥2, the larger central binomial is strictly greater than 4D: for W=max(R,S), U=min(R,S), its ratio is prod_{i=1}^{W-U}(U+W+i)/(U+i), each factor ≥2 and one strictly greater than 2. As λ≥1 this gives E>0. If R=S, E/D=λ+1−4<0. If |R−S|=1, the larger ratio is 2 and the smaller ratio is (U+1)/(2U+1)≤1, giving E/D≤2λ+1−4<0 or λ+2−4<0. In every case E≠0, independently of the radial exponents. For odd m, sharpness by tuning Y as above, picking all three coefficients nonzero. For even m, the degree m/2 has the sole count vector (1,0,m/2−1), so its zero forces AC=0; the degree m then forces BC=0. Sharpness by taking A=0, B,C≠0.

## III. A broad elementary unique-relation gate

For distinct positive charges a<b and negative −c, any degree n with exactly one nonnegative solution of
(a+c)x+(b+c)y=cn
gives a single nonzero factorial coefficient times a coefficient monomial. The negative count is z=n−x−y≥0 automatically. If n≤M=max((a+c)/gcd(a,c),(b+c)/gcd(b,c)), its vanishing eliminates at least one coefficient; any surviving mixed pair is then detected at its own primitive level ≤M. This proves the stronger cutoff M on all such patterns, for all radial exponents. The two pair-return levels themselves have a unique solution respectively iff
[
c/\gcd(a,c)<(b+c)/\gcd(a+c,b+c),\quad
c/\gcd(b,c)<(a+c)/\gcd(a+c,b+c).
]
Indeed the primitive step between solutions is ((b+c)/g,−(a+c)/g). Exact scan of a<b≤50,1≤c≤50: 61,250 patterns, 53,623 pass at a pair, 5,842 additional pass at another n≤M, only 1,785 are undecided by this gate. These are charge patterns, not samples of coefficients. Parts I and II cover two infinite regimes outside this elementary filter.

## Archive connections
* [S128c120 Gamma domination audit](https://github.com/eliottcassidy2000/math/commit/4c35409c941fdc691f197da9a52c7cec9c2ef83a): replacing an invalid magnitude dominance argument by an exact complex-root obstruction remains critical.
* [S383 EMP floor](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b): a general charge-only radial depth is not available (the archive's lower-bound evidence at d≤4 does not by itself establish its claimed exact upper bound at all d). The two sparse results here do not suffer that problem.
* [S375 charge-radius lock](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a): the actual factorial arguments R and S govern the integer gap even when the charge patterns are identical.
* The [mixed-denominator cyclic independence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/02bdc92508ac37995e842300cbed838f01a1765e) similarly depends on which joint resonances are admissible, not only pair-return lengths. The literal count lattice in Part III distinguishes unique from tuned returns without relying on a scalar span.

## Independent exact replay
2,020 quadratic root exclusions (polynomial remainder has positive linear coefficient), 136,800 sign tests of Part II, 61,250 literal charge triples. The proofs do not depend on these bounds.
```python
from fractions import Fraction as F
from math import factorial as f, comb, gcd
from itertools import product
def mom(N,d,j):return f(N+d*j)//f(N)
# quadratic-root residual: polynomial remainder in x of fourth moment modulo first square
def rem(coeff,monic):
 a=list(map(F,coeff));b=list(map(F,monic))
 while len(a)>=len(b):
  c=a[-1];shift=len(a)-len(b)
  for i,y in enumerate(b):a[i+shift]-=c*y
  a.pop()
 return a
count=0
for N,d in product(range(101),range(1,21)):
 A=mom(N,d,1);B=mom(N,d,2)
 Q=[B,2*A,1]
 R=rem([comb(4,i)*mom(2*N,d,4-i) for i in range(5)],Q)
 assert len(R)==2 and R[1]>0 # imag residual sign positive
 count+=1
print("Quadratic root exclusion",count)
count=0
for m,R,S in product(range(3,41),range(1,61),range(1,61)):
 x=F(2*(2*m-3),3*(m-1))*comb(2*R,R)+comb(2*S,S)-4*comb(R+S,R)
 assert x!=0 and (x>0)==(abs(R-S)>=2)
 count+=1
print("Two primitive pair returns",count)
tot=pair=extra=fail=0
for a in range(1,51):
 for b in range(a+1,51):
  for c in range(1,51):
   tot+=1;g=gcd(a+c,b+c);g1=gcd(a,c);g2=gcd(b,c)
   if c//g1<(b+c)//g or c//g2<(a+c)//g:pair+=1;continue
   M=max((a+c)//g1,(b+c)//g2)
   found=False
   for m in range(1,M+1):
    n=sum((c*m-(a+c)*i)%(b+c)==0 for i in range(c*m//(a+c)+1))
    if n==1:found=True;break
   if found:extra+=1
   else:fail+=1
print("Unique relation test",tot,pair,extra,fail)

```
Output: 2020; 136800; 61250 53623 5842 1785.

Scope: independent review requested. Neither arbitrary u nor generic three-distinct-charge moment bound is claimed.
