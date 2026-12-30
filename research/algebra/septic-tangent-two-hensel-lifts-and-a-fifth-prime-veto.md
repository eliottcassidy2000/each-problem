# A smooth soluble septic trace cubic whose marked tangent determinant lifts at 2 and 3 but fails at 5

Take the cyclic septic subfield E of Q(ζ₂₉), generated as before by the periods η_i for 2^i H, H={1,12,17,28}. Let σ be doubling. On the rational vector space E put

    F(z) = Tr(z² Σ_(j=1)^6 c_j σ^j(z)),    c=(1,5,30,30,30,30).

This is a full reciprocal example. The activation problem here is limited to the supplied coordinate-axis orbit: is there a primitive α for which the [native tangent map](https://github.com/eliottcassidy2000/each-problem/commit/994a87e473b8cf1019f093122f0a34a6a759f28f) is singular? The cubic itself has the rational zero z=η₀−η₂. Indeed the [period convolution formula](https://github.com/eliottcassidy2000/each-problem/commit/ddfdc94df9cad4b8442a9480fabab2b65ccf1407) gives traces of z²σ^j(z), j=1,…,6, equal to 0,0,29,−58,−58,87. The last four sum to zero.

In split coordinates use the determinant of the tangent matrix **multiplied as a matrix by three**: its off-diagonal entries are c_(j−i)/(x_i−x_j) and its diagonal is zero. Thus there is no division by three even at the prime 3. At the three inert primes p=2,3,5 the Frobenius powers giving σ are respectively 1,3,1 (3 belongs to 2⁵H and 5 belongs to 2H). For any primitive local element, subtract its trace divided by seven and scale by a rational p-power to obtain a trace-zero unit. Neither operation affects singularity. Its residue cannot lie in the prime field, since seven is invertible there. Hence all difference denominators are units.

Modulo 5 only step one survives: a weighted cyclic permutation. This blocks every primitive local α and therefore every rational parameter in E. At 5 the cubic also reduces geometrically to Σ z_i² z_(i+1); any singular point with a zero coordinate has all coordinates zero, while multiplying the seven derivative identities at a point of full support forces (−2)^7=1, false modulo 5. Thus F is smooth.

At 2 and 3 the two surviving coefficients are 1,−1. A permutation using only steps 1 and 2 must be constant-step (switching from 2 to 1 causes a collision). Thus the determinant in the residue field is 1/N₁−1/N₂ with N_j=Norm(x−σ^j x). In each case there is a **simple** zero. Let x be the class of X modulo X⁷+X+1 at 2 and X⁷+X²+2X+1 at 3. The pairs of norm values are (1,1) and (2,2). At equal norm the logarithmic gradient difference at the first split coordinate is

    1/(x−σx)+1/(x−σ⁻¹x)−1/(x−σ²x)−1/(x−σ⁻²x).

It is 4 and 1100 respectively in base-p polynomial encoding (NOT integer reduction modulo p). This gives a nonzero gradient in native coordinates as the separable splitting change of basis is invertible. The determinant is native over the base by cyclic permutation invariance; denominators are units. One-variable Hensel with the other coordinates fixed produces an actual local primitive zero at each of these two primes. The two local successes need not be compatible with the third.

All assertions persist with c₁=1, c₂=5+30b, c₃=…=c₆=30d for arbitrary integers b and d≠0. Nothing here rules out other marked curves or solves a general rational-solubility test.

Exact finite-field replay (x represented by p). Polynomial irreducibility follows from divisibility by X^(p^7)−X and the degree-seven format: all factors have degree 1 or 7, with at most p distinct linear factors.

```python
def field(p,low,power):
 def mul(x,y):
  t=0
  def mix(x,y,b):
   z=0
   for j in range(7):
    z+=((x%p+b*(y%p))%p)*p**j
    x//=p;y//=p
   return z
  while y:
   t=mix(t,x,y%p);y//=p
   x*=p;x=mix(x,low,-(x//(p**7)))
  return t
 def sub(x,y):
  return sum(((x//p**j-y//p**j)%p)*p**j for j in range(7))
 def pw(x,n):
  a=1
  while n:
   if n%2:a=mul(a,x)
   x=mul(x,x);n//=2
  return a
 Q=p**7
 assert pw(p,Q)==p and pw(p,p)!=p
 for x in range(p,Q):
  ds=[sub(x,pw(x,p**((power*i)%7))) for i in (1,2,5,6)]
  u,v=[pw(z,(Q-1)//(p-1)) for z in ds[:2]]
  j,k,l,m=[pw(z,Q-2) for z in ds]
  diff=sub(sub(j,k),sub(l,m))
  if u==v and diff:
   print(p,x,ds,u,v,(j,k,l,m),diff);break
field(2,3,1)
field(3,16,3)
```
