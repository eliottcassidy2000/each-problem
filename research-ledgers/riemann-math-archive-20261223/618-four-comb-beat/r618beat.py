"""Exact universal-core pair weights for the tight four-comb limit."""
from fractions import Fraction as F
from math import lcm
G=[(F(0),F(1))]
for v in range(1,13):
    G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v)))
       for l,r in G for k in range(int(v*l),int(v*r)+1)
       if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
m=sum(r-l for l,r in G)
D=lcm(7,*(x.denominator for I in G for x in I))
assert len(G)==12 and m==F(6617,194040)
E=[(int(l*D),int(r*D)) for l,r in G]
def B3num(x):
    x%=D
    return x*(2*x*x-3*D*x+D*D)
def w(a):
    # Integral of periodic triangle max(0,2/7-||a x||) divided by m.
    s=2*D//7
    f=lambda x:2*B3num(x)-B3num(x+s)-B3num(x-s)
    return F(4,49)+F(sum(f(a*r)-f(a*l) for l,r in E),12*a*D**3)/m
W={a:w(a) for a in range(1,2001)}
# Each B3 has absolute value < 1/20. Four endpoint differences / 6a.
assert F(4,49)-F(len(G),15*2001)/m>F(1,21)
low=[a for a in W if W[a]<=F(1,21)]
assert max(low)==154
print('core length',m,'components',len(G),'low differences',low,file=__import__('sys').stderr)
print('minimum strict edge',min(W[a] for a in W if a not in low),file=__import__('sys').stderr)
for a in range(1,463): print(int(10**9*W[a]))
# Independent integration against piecewise-linear triangle on selected offsets.
def literal(a):
    s=F(2,7)
    T=lambda x:max(F(0),s-min(x%1,1-x%1))
    z=F(0)
    for l,r in G:
        cuts=sorted({l,r}|{x for k in range(int(a*l)-1,int(a*r)+2)
            for e in (-s,F(0),s) if l<(x:=(k+e)/a)<r})
        z+=sum((v-u)*(T(a*u)+T(a*v))/2 for u,v in zip(cuts,cuts[1:]))
    return z/m
check=set(range(1,51))|set(low)|{154,155,462,2000}
assert all(literal(a)==W[a] for a in check)
print('literal independent checks',len(check),file=__import__('sys').stderr)
