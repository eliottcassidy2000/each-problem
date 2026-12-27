from fractions import Fraction as F
from itertools import combinations
from math import gcd,factorial
b=F(1,7);h=b/2
def intervals(a):
 return [(max(F(0),(F(j)-h)/a),min(F(1),(F(j)+h)/a)) for j in range(a+1)]
def overlap(a,c):
 return sum(max(F(0),min(r,v)-max(l,u)) for l,r in intervals(a) for u,v in intervals(c))
ratios=[(overlap(a,c),a,c) for a in range(1,14) for c in range(a+1,14) if gcd(a,c)==1]
assert min(ratios)[0]>=b*b/2
print('small coprime pairs',len(ratios),'minimum',min(ratios))
mu=F(1,686);K=2*int(F(39,2)/mu)
assert K==26754 and F(39,K+2)<mu
P=[(0,0),(1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1)]
def direction(a,b):
 x,y=a[0]-b[0],a[1]-b[1];g=gcd(x,y);x//=g;y//=g
 if x<0 or (x==0 and y<0):x,y=-x,-y
 return x,y
D=sorted(set(direction(a,b) for a,b in combinations(P,2)))
assert len(D)==6
A=[(a,c,0) for a,c in D]+[(a,c,1) for a,c in P]
def dist(x,q):x%=q;return min(x,q-x)
q=8;t=(1,3,4)
assert min(dist(sum(a*x for a,x in zip(v,t)),q) for v in A)==1
print('hexagonal exceptional direction chart',D,'witness',t,'/8')
n=13;k=7
E=n*n*(n+1);C=6*n*factorial(n)*(2*k*factorial(n)**(n+1))**(n+1)
assert E==2366
# Do not expand K_9 or K_13; verify recurrence algebra for first step.
def Dbound(K):return 2*k*factorial(n)*(factorial(n)*K**n)**n
def step(K):return 6*n*factorial(n)*Dbound(K)**(n+1)
assert step(2)==C*2**E
print('explicit recurrence exponent',E,'constant digits',len(str(C)))
