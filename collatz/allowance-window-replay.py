"""Finite checks for the terminal allowance and the stopped walk. Python3."""
from math import comb
from collections import Counter
def H(x):
    while x%2==0 and x&(x-1):
        x=(3*x+(x&-x))//4
    return (x&-x).bit_length()-1

out=Counter()
tests=0
for n in range(1,2**16+1):
    x=n
    t=D=M=0
    while x!=1:
        t+=1
        assert t<2000
        if x&1:
            x=(3*x+1)//2
            D+=1
        else:
            x//=2
            D-=1
        M=max(M,D)
    M=max(M,D+1)
    for a in range(7):
        h=H(n<<a)
        assert h==(a-D if M<=a else 0)
        if h:out[a]+=1
        tests+=1
print('terminal identities',tests,'counts',[out[a]for a in range(7)])
for a in range(7):
    p=Counter({a:1})
    for t in range(81):
        # pointwise reflection formula and its telescoping tail
        def choose(d):
            return comb(t,(t+d)//2) if abs(d)<=t and not (t+d)%2 else 0
        for y in range(t+a+3):
            assert p[y]==choose(y-a)-choose(y+a+2)
            assert sum(v for u,v in p.items() if u>=y)==sum(choose(j)for j in range(y-a,y+a+2))
        p=Counter({i:p[i-1]+p[i+1]for i in range(t+a+2)})
print('point and tail reflection checks passed')
