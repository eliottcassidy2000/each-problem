# S529b: exact cubic resonance of the resonant sum triples, sharp positive 1/28 by a triangle scan

Actual [S529b](https://github.com/eliottcassidy2000/math/commit/7a698078916df0ed87ecdac6398985989e3ae00f) asks for the n=4 three-term character sum. Polygon diagonal counting by itself does not evaluate a resonance. Here is a literal triangle geometry evaluation for the most important resonant lane a+b=c, identified by [S522o's complete center-grid classification](https://github.com/eliottcassidy2000/each-problem/commit/58750871ef5a6fc06a17afbd99b59d769adf1776). The resulting sharp positive safe mass agrees with the global three-moving-speed result on this family, but we do not infer that extremality globally from this proof.

Let a<b coprime positive and V={a,b,a+b}, with threshold 1/4. Write x=frac(a t), y=frac(b t). Safe x,y lie in [1/4,3/4]; the additional condition frac(x+y) in that interval cuts out two corner triangles: x+y<=3/4 or x+y>=5/4, of equal measure by t->1-t. In the lower triangle put x=1/4+u, y=1/4+v, u,v>=0, u+v<=1/4. The line constraint is
b u-a v = d in Z+(a-b)/4.
Every such d gives one actual lifted interval modulo t~t+1: choices of floors satisfying a l-b k fixed differ by the vector (a,b), by coprimality. Along increasing t, u'=a,v'=b. For d>=0 the entry is u=d/b,v=0; for d<0 entry is u=0,v=-d/a. Exit at u+v=1/4. The exact overlap interval length is
(1/4 - max(d,0)/b - max(-d,0)/a)_+ /(a+b).
Summing twice over d gives the exact strict safe mass (boundary points irrelevant to the measure).

## Closed rounded-square formula
Let delta={(a-b)/4}, e_b=dist(b/4-delta+1/2,Z), e_a=dist(a/4+delta-1/2,Z).
Then the above finite sum simplifies to
```
L(a,b,a+b)
 = 1/16 + ((delta-1/2)^2*(1/a+1/b)-e_b²/b-e_a²/a)/(a+b).
```
Proof. Define F(X,s)=sum_{j>=0}(X-j-s)_+. For X>=1/4, 0<=s<=1, K=max(0,floor(X-s)+1) is nonnegative and
F(X,s)=K(X-s)-K(K-1)/2
      =(X-s+1/2)^2/2-dist(X-s+1/2,Z)^2/2.
The positive d values use offsets delta+j, and negative magnitudes 1-delta+j (when delta=0, count d=0 only once, on the first rail). Hence L=2/(a+b)[F(b/4,delta)/b + F(a/4,1-delta)/a]. Expand the squares: the two linear terms cancel, giving the formula. The correction depends only on the residue data modulo4 and the marked speeds a,b. This is exact, not a truncated Fourier series.

## Sharp positive minimum on the sum family
Since e_a,e_b<=1/2, 
L >= 1/16 - 1/(4ab).
For ab>=10 this is >=3/80>1/28. Only the coprime pairs with ab<=9 remain; the exact formula gives:
```
(a,b)   safe mass
(1,2)   0
(1,3)   1/24
(1,4)   3/40
(1,5)   1/10
(1,6)   1/28
(1,7)   3/56
(1,8)   5/72
(1,9)   1/12
(2,3)   1/20
```
Thus primitive {1,2,3} is the unique zero-measure instance (it has closed witness 1/4), and the positive minimum on this lane is exactly 1/28 uniquely {1,6,7}. The finite sum and closed form can be checked without floating arithmetic by using 4d integer, denominators 4ab(a+b).

In combination with [S526's exact quadratic pair moments](https://github.com/eliottcassidy2000/each-problem/commit/fcfacc447421326839ca60253be3789a9a310a08), the full signed cubic moment of the square-wave F_a,F_b,F_(a+b) is exactly 8L-1-C_ab-C_ac-C_bc, with the C's explicitly given by mod4 characters and reduced products. This evaluates the actual three-way resonance in the sum lane, rather than identifying it with an arbitrary polygon diameter. The [S522o proof](https://github.com/eliottcassidy2000/each-problem/commit/58750871ef5a6fc06a17afbd99b59d769adf1776) separately proves LRC for all three moving speeds; the formula here supplies positive mass and complete exact harmonic evaluation only for the marked sum family.

Three archive lenses: [pair resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a). The same endpoint scan structure appears in [Erdős exact shifted pair-comb intersection](https://github.com/eliottcassidy2000/each-problem/commit/0cf1541279965b55ff42a267c7a48d5019a25644); the corner triangle, rather than one strip, yields the additional linear exit constraint. No general LRC theorem, non-sum triple mass bound, or larger-n resonance theorem is claimed.
