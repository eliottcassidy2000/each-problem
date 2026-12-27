from itertools import combinations
from fractions import Fraction as F
from math import ceil
def center(S,R=12,mu=1):
 D=S[-1]
 return next((c for c in range(max(1,D-R),R+1) if all(mu<=abs(c-s)<=R for s in S)),None)
def witness(C,v,S,R=12,mu=1):
 c=center(S,R,mu)
 assert c is not None
 Q=v+c
 a=Q//(14*mu)+1
 assert F(Q,14*mu)<a<F(13*Q,14*R)
 V=list(C)+[v+s for s in S]
 assert all(14*min(x*a%Q,-x*a%Q)>Q for x in V)
 return Q,a
checks=0
# exact all capped patterns for D<=16; remaining cases covered analytically
for D in range(1,17):
 for r in range(2,min(12,D+1)+1):
  if D>26-r:continue
  for T in combinations(range(1,D),r-2):
   S=(0,)+T+(D,)
   witness(range(1,13),169,S)
   checks+=1
for r in range(2,13):
 D=27-r
 S=(0,*range(D-12,13),D) if D<=24 else (0,D)
 assert len(S)==r and center(S) is None
 print('sharp centered fold failure',r,D,S)
print('exact positive patterns',checks)
