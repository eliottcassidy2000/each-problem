"""Exact sanity checks: physical Collatz tree, marked side, unbounded-rise lemma.
Run Python >=3.10 (without -O); theorem and notation in README.md.
"""
from fractions import Fraction as F

def v2(n):
    return (n & -n).bit_length()-1

def r(x):
    return v2(x+1)-1

def S(x):
    a = 3*x+1
    return a >> v2(a)

def W(x):
    if x==1:
        return F(0)
    return (x+1)*F(51,26)**r(x) if r(x) else F(x)

def plain(y,j):
    for e in range(2,30):
        if 3*e%7==j and (2**e*y)%9 in (4,7):
            x = ((y<<e)-1)//3
            if x>y:
                return e
    raise AssertionError

def rise(y,j,k):
    # Put c = 2^(1-k) mod 3 in {1,2}. The two congruences fix e
    # modulo 14*3^(k+1). This linear check is for small test k only.
    c = 1 if k%2 else 2
    M = 3**(k+2)
    target = (c*(M//3)-2)%M
    lo = 4+2*r(y)+k
    for e in range(lo,lo+14*3**(k+1)):
        if 3*(e+k)%7==j and pow(2,e,M)*y%M==target:
            u = ((y<<e)-1)//3
            z = (u+1)//(3**k)
            x = (z<<k)-1
            assert x%3==1 and x>y and r(x)==k and S(u)==y
            chain = [x]
            for _ in range(k):
                assert v2(3*chain[-1]+1)==1
                chain.append(S(chain[-1]))
            assert chain[-1]==u and v2(3*u+1)==e and r(u)==0
            for a in chain:
                assert a%2 and a%3 and 17*W(S(a))<=13*W(a)
            assert len(set(chain))==k+1
            return e,chain
    raise AssertionError

if __name__=="__main__":
    N=0
    for y in range(1,500,2):
        if y%3==0:continue
        for j in range(7):
            e=plain(y,j)
            x=((y<<e)-1)//3
            assert x>y and x%3 and S(x)==y and 17*y<=13*x
            N+=1
    assert plain(17,3)==29
    assert 17*W(S(17))==13*W(17)
    assert S(41)==31 and W(31)>W(41)
    print('single-step lifts:',N)
    B=E=0
    for y in [1,5,7,11,13,17,31,53,85,113,127,341,5461]:
        used=set()
        for j in range(7):
            for k in range(6):
                e,chain=rise(y,j,k)
                assert e not in used
                used.add(e)
                B+=1
                E+=len(chain)
    print('variable lifts:', B, 'physical steps:',E)
    e,chain=rise(1,1,1)
    print('root, port 1, one rise:',e,chain)
    tests=0
    def fourth(x):
        return 0 if x==1 else ((x+1)**4 << (3*r(x)))
    for x in range(3,400001,2):
        y=S(x)
        e=v2(3*x+1)
        ok=(128*fourth(y)<=81*fourth(x))
        assert ok==(y==1 or e==1 or 4*e>7+3*r(y))
        if e==1:assert 128*fourth(y)==81*fourth(x)
        tests+=1
    print('fourth-power local tests:',tests)
