from fractions import Fraction as F
from math import comb,gcd
from itertools import combinations,product
b=F(1,7);s=1-b;u=b/s;v=b*(1+u**3);E=b*b*(1-((1-s*s)/(s*s))**2)
E3=b*b*(1-3*b)/s**3
assert E3==F(1,54)>E
P=(1-u*u)*F(1,98)
assert P==F(5,504)
# Every rank 7/8 no-large-flat case (open dependent triple cost).
B7=1-7*v+21*E-35*u**3
B8=1-8*v+28*E-56*u**3
bound=[s**6*B7,s**5*B8,s**5*(B8-F(21,1296)),s**5*(B8-E-6*F(12,1296))]
assert min(bound)>F(39,26756)
# Adaptive cubic lower indicator, valid for 0..9.
def p(x):return F((1-x)*(3-x)*(4-x),12)
for c in range(10):
 assert p(c)==1-c+F(5,6)*comb(c,2)-F(1,2)*comb(c,3)
 assert p(c)<=int(c==0)
B9=1-9*v+F(5,6)*36*E-F(1,2)*84*u**3
bounds9=[s**4*B9,s**4*(B9-F(21,2592)),s**4*(B9-F(5,6)*(E-P)-F(1,2)*7*F(12,1296))]
assert min(bounds9)==F(401,100842)>F(39,26756)
# Shape test: all four simplex vertices determine exactly six dirs.
def direction(a,b):
 x=tuple(i-j for i,j in zip(a,b));g=gcd(*x)
 if not g:return None
 x=tuple(t//g for t in x)
 return tuple(-t for t in x) if next(t for t in x if t)<0 else x
A=[(0,0,0),(1,0,0),(0,1,0),(0,0,1)]
D={direction(a,b) for a,b in combinations(A,2)};assert len(D)==6
checks=0
for d in D:
 for t in (F(j,k) for k in range(1,31) for j in range(-30,31) if j):
  x=tuple(t*z for z in d)
  if x in A:continue
  # Rational direction comparison, clear denominator.
  xd=tuple(int(z*t.denominator) for z in x)
  assert any(direction(xd,tuple(z*t.denominator for z in a)) not in D for a in A)
  checks+=1
mu11=F(5,7)*F(1,84)**11;mu12=F(6,7)*F(1,182)**12
K11=2*int(F(39,2)/mu11);K12=2*int(F(39,2)/mu12)
assert F(39,K11+2)<mu11 and F(39,K12+2)<mu12
print('simplex checks',checks,'rank<=8 mass',min(bound),'rank9 one-circuit mass',min(bounds9))
print('conditional cutoff11',K11,'cutoff12',K12)
