"""Replay the double-replacement theorem. No float arithmetic."""
from math import gcd
from fractions import Fraction

def maximum(S):
    best = Fraction(0)
    for i, u in enumerate(S):
        for v in S[i+1:]:
            for d in (u+v, v-u):
                if d <= 0:
                    continue
                for a in range(1, d//2+1):
                    if gcd(a,d)>1:
                        continue
                    z = min(min((x*a)%d, d-(x*a)%d) for x in S)
                    if z*best.denominator > best.numerator*d:
                        best = Fraction(z,d)
    return best

def run():
    checks = 0
    new = []
    for n in range(5,61):
        for k in range((n+1)//2,n):
            r = n-k
            expect = all(gcd(d,k)>1 for d in range(r,2*r))
            S = sorted((set(range(1,n))-{k})|{2*k})
            val = maximum(S)
            assert (val==Fraction(1,n))==expect,(n,k,val)
            if expect and k!=n-2:
                new.append((n,k,val))
            checks += 1
    print(checks,new)
    assert checks==896
    assert new==[(33,30,Fraction(1,33))]

if __name__=='__main__':
    run()
