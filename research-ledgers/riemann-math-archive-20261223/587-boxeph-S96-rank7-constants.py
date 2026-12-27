from fractions import Fraction as F
from math import comb,ceil
from itertools import combinations
b=F(1,7);s=1-b;u=b/s;v=b*(1+u**3);eta=(1-s*s)/(s*s);e=b*b*(1-eta*eta)
assert e==F(23,1296)
print('overlap',e,'one pair',s**6*(1-7*v+e),'two pairs',s**6*(1-u-6*v+2*e))
# Verify all block sizes and inside counts; use worst global weighted circuit charge W<=95.
D=F(17,1372);E=F(10,1372);P=F(20,1372)
rows=[]
for j in range(1,5):
 for r in range(2,8):
  m=j+r;z=1-m*b+comb(m,2)*b*b-comb(m,3)*b**3
  mu=(z-F(95,1372))*s**(6-j)*F(r-1,6);rows.append((mu,j,r))
assert min(rows)[0]==F(9,16807);print('weighted floor',min(rows),'m',1+int(F(39,2)/min(rows)[0]))
rows=[]
for j in range(1,5):
 for r in range(2,8):
  m=j+r;z=1-m*b+comb(m,2)*b*b-comb(m,3)*b**3
  mu=(z-F(88,1372))*s**(6-j)*F(r-1,6);rows.append((mu,j,r))
assert min(rows)[0]==F(72,16807);print('five circuits floor',min(rows))
# graph complement at most eight: a six-vertex graph with seven edges has matching2.
E6=list(combinations(range(6),2));pairs=[(a,b) for a,b in combinations(range(15),2) if not set(E6[a])&set(E6[b])]
count=0
for keep in combinations(range(15),7):
 K=set(keep);assert any(a in K and b in K for a,b in pairs);count+=1
print('matching check',count)
# Three labels in 2D, one dependent: simple triangle has exact 3/4 fraction by area; specialized overlap upper.
# Uniform conditional peel floor relying on an 11-speed 1/12 witness.
mu=s**5*F(1,6)*F(1,84)**11
m=1+int(F(39,2)/mu);print('conditional all rank7 mass',mu,'m',m,'K',2*(m-1))
# Pairwise overlap upper finite check from prior proof.
exec(open('r586rank.py').read().split('mn=(F(1)')[0]);
for a,c in [(1,2),(2,3),(2,5)]:assert overlap(ints(a),ints(c))<=F(1,14)
print('pair upper finite checks passed')
