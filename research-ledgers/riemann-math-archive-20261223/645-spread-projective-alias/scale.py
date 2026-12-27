from fractions import Fraction as F
from math import gcd,lcm
from functools import reduce

def family(g,h,Q):
 assert 3<=Q<=13 and h>=4 and g>=12*h
 V=(1,)+tuple(j*g+(h if j%Q==0 else 0) for j in range(1,13))
 # Slow phase at target t* near 1/2, with h*t*=1/2 mod1, choose grid of g t = 1/Q.
 tstar=F(1,2) if h%2 else F(1,2)+F(1,2*h)
 a=(g*tstar-F(1,Q)+F(1,2)).__floor__()
 t=(a+F(1,Q))/g
 assert all(min(v*t%1,1-v*t%1)>=F(1,Q) for v in V)
 assert all(v in V for v in range(g,Q*g,g))
 assert reduce(gcd,V)==1 and len(set(V))==13
 assert max(V)<13*sorted(V)[-2] and max(V)>13*min(V)
 if all(g%d==0 for d in range(2,15)):
  assert all(any(v%d==0 for v in V) for d in range(2,15))
 return V,t

def half_family(g,h):
 V=(1,)+tuple(j*g+(h if j%2==0 else 0) for j in range(1,13))
 tstar=F(1,2) if h%2 else F(1,2)+F(1,2*h)
 a=(g*tstar-F(1,2)+F(1,2)).__floor__()
 t=(a+F(1,2))/g
 M=min(min(v*t%1,1-v*t%1) for v in V)
 assert M>=F(1,2)-max(F(1,2*h)+F(1,2*g),F(h,2*g))
 return V,t,M

# Exact and arbitrary finite modulus probes, no approximate maximin computing required.
count=0
for L in list(range(1,101))+[lcm(*range(2,15)),lcm(*range(2,21))]:
 h=lcm(max(4,L),L)
 g=lcm(L,lcm(*range(2,15)))*max(12,h*h)
 if g<12*h:g*=12*h
 for Q in range(3,14):
  V,t=family(g,h,Q)
  assert all(v%L==j%L for v,j in zip(V,(1,)+(0,)*12))
  count+=1
 V,t,M=half_family(g,h)
 assert all(v%L==j%L for v,j in zip(V,(1,)+(0,)*12))
 print('L',L,'g',g,'h',h,'half lower',M) if L>100 else None
print('exact reciprocal-rung controls',count)
# Consecutive small fixed core sanity, g multiple 14.
g=360360;h=4
for Q in (3,7,12,13):
 V,t=family(g,h,Q);print('Q',Q,'M',F(1,Q),'t',t,'max',max(V),flush=True)
def bounded(g,h,Q):
 V=tuple(j*g+(h if j%Q==0 else 0) for j in range(1,13))+(14*g+1,)
 t0=(F(1,2)-F(14,Q))%1
 b=(h*t0).__floor__()
 tstar=F(2*b+1,2*h)
 a=(g*tstar-F(1,Q)+F(1,2)).__floor__()
 t=(a+F(1,Q))/g
 M=min(min(v*t%1,1-v*t%1) for v in V)
 assert reduce(gcd,V)==1 and len(set(V))==13
 assert F(13)<F(max(V),min(V))<15
 assert max(V)<13*sorted(V)[-2]
 assert all(any(v%d==0 for v in V) for d in range(2,15))
 if Q>=3:assert M==F(1,Q)
 else:assert M>=F(1,2)-max(F(1,2*h)+F(1,2*g),F(h,2*g))
 return V,t,M
cnt=0
for L in list(range(1,101))+[lcm(*range(2,15)),lcm(*range(2,21))]:
 h=lcm(max(4,L),L)
 g=lcm(L,lcm(*range(2,15)))*max(12,h*h)
 for Q in range(2,14):
  V,t,M=bounded(g,h,Q)
  assert tuple(v%L for v in V)==(0,)*12+(1%L,)
  cnt+=1
print('bounded spread exact/limit rung controls',cnt)
# Exact (rho,sigma) alias, not just a limit.
g=lcm(*range(2,15));h=4
B=[]
for Q in (5,7,8,9,10,11,13):
 V,t,M=bounded(g,h,Q)
 rho=F(max(V),sorted(V)[-2]);sigma=F(max(V),min(V))
 B.append((Q,rho,sigma,M))
assert len({(r,s) for q,r,s,m in B})==1
print('same rho/sigma',B)
