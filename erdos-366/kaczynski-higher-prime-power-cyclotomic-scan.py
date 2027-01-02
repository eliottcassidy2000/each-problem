from math import isqrt
def iroot(n,k):
    lo,hi=0,1<<((n.bit_length()+k-1)//k)
    while lo<hi:
        m=(lo+hi+1)//2
        if m**k<=n:lo=m
        else:hi=m-1
    return lo
L=1<<20
s=bytearray(b'\1')*(L+1);s[0:2]=b'\0\0'
for p in range(2,isqrt(L)+1):
    if s[p]:s[p*p::p]=b'\0'*((L-p*p)//p+1)
primes=[p for p in range(2,L+1) if s[p]]
total=0; survivors=0; hits=[]
for q in [p for p in primes if 5<=p<=100]:
    X=iroot(2**100,q);N=X-1; B=iroot(N,3)
    sf=bytearray(b'\1')*(B+1)
    for p in primes:
        if p*p>B:break
        sf[p*p::p*p]=b'\0'*((B-p*p)//(p*p)+1)
    cand=[]
    for b in range(1,B+1):
        if not sf[b]:continue
        for t in range(1,isqrt(N//b**3)+1):
            cand.append(t*t*b**3+1)
        if b%q:
            for t in range(1,isqrt(N//(q*b**3))+1):
                if t%q:cand.append(q*t*t*b**3+1)
    assert len(set(cand))==len(cand)
    bank=[p for p in primes if p%q==1]
    sr=0
    for x in cand:
        n=(x**q-1)//(x-1)
        if x%q==1:
            assert n%q==0 and n%(q*q)!=0
            n//=q
        cut=iroot(n,5)
        good=True
        for p in bank:
            if p>cut or n==1:break
            if n%p==0:
                n//=p
                if n%p:good=False;break
                while n%p==0:n//=p
        if good:
            sr+=1
            if isqrt(n)**2==n or iroot(n,3)**3==n:hits.append((q,x))
    total+=len(cand);survivors+=sr
    print(q,X,len(cand),sr,flush=True)
print("total",total,"survivors",survivors,"hits",hits,flush=True)
assert not hits
