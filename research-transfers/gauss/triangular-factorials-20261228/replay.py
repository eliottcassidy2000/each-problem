#!/usr/bin/env python3
"""Independent finite certificate for the triangular-factorial classification."""
from fractions import Fraction as F
from math import isqrt, factorial
N = 200000
ps = [200003,200009,200017,200023,200029,200033,200041,200063,200087,200117,200131,200153,200159,200171,200177,200183,200191]
expected = [100181,49812,24795,12368,6123,3052,1512,775,394,194,104,54,32,16,9,5,3]
def check(x):
    if not x: raise ArithmeticError("certificate failure")
def exp_bounds(x):
    term=F(1); low=term
    for k in range(1,21):
        term*=x/k; low+=term
    nextterm=term*x/21
    return low,low+nextterm/(1-x/22)
q=F(13,4)
for lam,a in [(F(328,1000),F(3,4)),(F(142,1000),F(1,12))]:
    check((1+(q-1)*lam)**8<q**4*a)
for x,y in [(F(7,10),2),(F(11,10),3),(F(118,100),q)]:
    check(exp_bounds(x)[0]>y)
check(exp_bounds(F(4,5))[1]<q-1)
check(exp_bounds(F(1))[1]<F(272,100))
check(F(272,100)**12<N)
check((2+2*q/(q-1))*F(118,100)-2*F(4,5)-F(483,100)<0)
check(F(68,1000)*11>F(735,1000)*F(101624,100000)+F(16,N))
alive=bytearray([1])*N;alive[0]=0
counts=[]
for p in ps:
    check(p>N and all(p%d for d in range(2,isqrt(p)+1)))
    squares=bytearray(p)
    for j in range((p+1)//2):
        squares[j*j%p]=1
    f=1
    for n in range(1,N):
        f=f*n%p
        if alive[n] and not squares[(8*f+1)%p]:alive[n]=0
    counts.append(sum(alive))
    print(p,counts[-1])
check(counts==expected)
survivors=[n for n in range(1,N) if alive[n]]
check(survivors==[1,3,5])
for n in [0]+survivors:
    d=8*factorial(n)+1; x=isqrt(d)
    check(x*x==d)
    print(n,(x-1)//2,factorial(n))
print("PASS")
