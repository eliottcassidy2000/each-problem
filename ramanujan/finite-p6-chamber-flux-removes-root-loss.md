# The fair interval chamber is Θ((8/17)^n): flatten the squared-binomial vector by its flux

The [squared-binomial argument](https://github.com/eliottcassidy2000/each-problem/commit/26f554d52154d713242824d36fe96111c3420f1d) left a factor √n between the bounds for the full right odds interval in the [finite comparison problem](https://github.com/eliottcassidy2000/each-problem/commit/18752b807bd1477060713ee8f66b589c90e9eb27). We remove it. Thus there are absolute c,C>0 with

    c (8/17)^n ≤ ρ_n ≤ C (8/17)^n.

This is the entire one-sided interval, not a bank containing just fair and one other bias. It does not identify a limiting constant.

## 1. Jacobi recurrence

Keep b_k=binom(n,k), r nearest 2n/17 and Q=Q_r from the previous proof. Use the unit vector u_k=[t^k]Q/(b_k ‖Q‖) and set u outside [0,n] to zero. Write

    a_k=(n−k)(k+1)/n²,    a_{−1}=a_n=0,
    d_k=(k²+(n−k)²−r(2n+1−r))/n².

Then

    a_k u_{k+1}+a_{k−1}u_{k−1}=d_k u_k.

Indeed on polynomials in k the operator
    Lf(k)=(n−k)²(f(k+1)−f(k))+k²(f(k−1)−f(k))
is symmetric for weight b_k² by detailed balance. It preserves every degree filtration, with leading multiplier −r(2n+1−r) in degree r by expansion. The polynomial [t^k]Q/b_k² from the previous proof is orthogonal to lower degrees and hence an eigenvector. Conjugating by b_k and dividing by n² yields the recurrence.

## 2. A uniform pointwise estimate for the signed difference

Put w_k=a_k u_{k+1}−a_{k−1}u_{k−1}. We claim **max |w_k|=O(n^(−1/2))** without needing an analogous estimate on u. Define E_{−1}=0 and

    E_k=a_k²(u_k²+u_{k+1}²)−d_k a_k u_k u_{k+1}.

Substitute the recurrence to obtain

    E_k−E_{k−1}=(a_k²−a_{k−1}²)u_k²
                     +(d_{k−1}−d_k)a_{k−1}u_{k−1}u_k.

The second term is taken as zero at k=0. Both coefficients are O(1/n), so Σ u_k²=1 gives max |E_k|=O(1/n). Now

    w_k² = 4 E_k + (d_k²−4a_k²)u_k².

For large n the d_k are positive and bounded. Set g_k=d_k−a_k−a_{k−1}=((n−2k)²−r(2n+1−r)−n)/n². Since neighboring a's differ by O(1/n), it suffices to show (g_k)₊ u_k²=O(1/n).

On the left half wherever g_k>0, |u_k| increases towards the center until leaving this region: choose the overall sign to have u_0>0 and iterate

    a_k(u_{k+1}−u_k)=a_{k−1}(u_k−u_{k−1})+g_k u_k.

The positive set there is an initial interval, and |g_{k+1}−g_k|≤4/n. Hence before leaving it there are at least n g_k/4 entries including k with magnitude at least |u_k|. The sum of squares gives the desired bound. Reflection proves the right half, since Q is reciprocal up to sign. This proves the flux estimate also through the transition regions.

## 3. It costs one vanishing order, not a power of n

Let W(t)=Σ b_k w_k t^k. Summation by parts gives

    Σ b_k w_k f(k) = Σ b_k u_k [k² f(k−1)−(n−k)² f(k+1)] / n².

For f(k)=binom(k,j) the bracket has degree ≤j+1 and leading coefficient at k^(j+1) equal to 2(n−j)/j!. Thus W vanishes to order r−1 at 1 and

    [x^(r−1)] W(1+x) = 2r(n−r+1) D_r/n² ≍ (17/8)^n / √n,

where D_r>0 is as in the preceding note. The factor 2r(n−r+1)/n² stays bounded away from zero.

Scale W by λ=c₁√n for a sufficiently small fixed c₁>0 so every coefficient is ≤b_k/4 in magnitude. Write λW=(t−1)^(r−1) H. Round each monomial coefficient of H to the nearest integer to get G. As in the preceding proof, each layer of (t−1)^(r−1)(G−H) costs ≤b_k/2 by convolution. Importantly G(1)=H(1)+O(n)≍(17/8)^n and is positive. Add the integer trigger:

    F(t)=t(t−1)^(r−2)−(t−1)^(r−1)G(t).

Its first term uses ≤(r−1)b_k/n≤b_k/4 for large n, so it is a valid comparison. At 1+x after dividing by x^(r−2), the expression is

    1+(1−G(1))x+O(3^n x²),     0<x≤1,

because the full comparison has Taylor coefficient absolute sum ≤3^n. At x=2/G(1) this is negative for large n, whereas it starts positive. This supplies the matching upper bound. The lower bound for all degrees ≤n is the one already proved. The method is real-variable until rounding, but the final witness is an integer event difference.

## Rational replay of the identities

The checks use the unnormalized u and cover every n=10,...,160. The numerical constant in the test is just a finite control, not used in the proof.

~~~python
from math import comb
from fractions import Fraction as F
def audit(n):
 r=round(2*n/17)
 b=[comb(n,k) for k in range(n+1)]
 Q=[sum((-1)**(r-i)*comb(r,i)*comb(n-r,k-i)**2 for i in range(min(r,k)+1)) for k in range(n+1)]
 u=[F(x,y) for x,y in zip(Q,b)]+[0]
 a=[F((n-k)*(k+1),n*n) for k in range(n+1)]
 e=[F(k*k+(n-k)**2-r*(2*n+1-r),n*n) for k in range(n+1)]
 w=[]
 for k in range(n+1):
  l=a[k-1]*u[k-1];h=a[k]*u[k+1]
  assert l+h==e[k]*u[k]
  w.append(h-l)
 assert n*max(x*x for x in w)<=100*sum(x*x for x in u)
 for j in range(r):
  val=sum(comb(k,j)*w[k]*b[k] for k in range(n+1))
  assert val==(0 if j<r-1 else F(2*r*(n-r+1),n*n)*comb(2*(n-r),n-r))
for n in range(10,161):audit(n)
~~~
