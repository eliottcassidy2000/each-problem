"""Replay the separated two-apex count and small gap examples. Python 3.10+."""
from collections import Counter
from functools import lru_cache
from itertools import product

def H(a,b,ab):
    ans=0
    for A,B,direct in [(a,b,ab),(b,a,not ab)]:
        f=Counter({(True,0,False):1})
        for u,v in zip(A,B):
            g=Counter()
            for (l,m,r),c in f.items():
                # insert into one of three increasing gaps
                g[not u,m,r]+=c
                if m or u:g[l,1 if v else 2,r]+=c
                if r or v:g[l,m,True]+=c
            f=g
        ans+=sum(c for (l,m,r),c in f.items() if l and (m==2 or (not m and direct)))
    return ans

def rows(a,b,ab):
    n=len(a)
    v=[sum(1<<j for j in range(i+1,n)) for i in range(n)]+[0,0]
    for i,(u,w) in enumerate(zip(a,b)):
        for j,win in [(n,u),(n+1,w)]:
            if win:v[j]|=1<<i
            else:v[i]|=1<<j
    if ab:v[n]|=1<<(n+1)
    else:v[n+1]|=1<<n
    return v

def brute(V):
    @lru_cache(None)
    def go(i,M):
        if not M:return 1
        r=M&V[i];c=0
        while r:
            t=r&-r
            c+=go(t.bit_length()-1,M-t)
            r-=t
        return c
    return sum(go(i,(1<<len(V))-1-(1<<i)) for i in range(len(V)))

def strong(V):
    n=len(V)
    return all(sum(sorted(v.bit_count()for v in V)[:i])>i*(i-1)//2 for i in range(1,n))

def genuine(V):
    # Every single deletion leaves some triangle
    n=len(V)
    return all(len({(v&~(1<<j)).bit_count()for i,v in enumerate(V)if i!=j})<n-1 for j in range(n))

def f(m):
    if m==0:return 1
    u=m//2
    return f(u) if m%2 else f(u)+u+u%2

def single(t,a):
    D=2**t
    m=(D+a)*D+D-1-int(format(a,'0%db'%t)[::-1],2)
    return m+f(m)+m%2

counts=Counter()
hit={}
for n in range(1,12):
    for a in product(range(2),repeat=n):
        b=tuple(1-u for u in reversed(a))
        assert all(a[i]+b[n-1-i]==1 for i in range(n))
        for ab in (0,1):
            V=rows(a,b,ab)
            h=H(a,b,ab)
            counts["boards"]+=1
            if n<=7:
                assert h==brute(V)
                counts["independent"]+=1
            if not strong(V):continue
            if genuine(V):hit.setdefault(h,(''.join(map(str,a)),ab))
            if not a[0]:a1,b1,order=b,a,1-ab
            else:a1,b1,order=a,b,ab
            assert a1[0] and not b1[-1]
            j=next((i for i in range(2,n//2+1)
                    if (a1[0] and b1[i-1])or(b1[0] and a1[i-1])),None)
            if j:
                counts["matched"]+=1
                assert h>=4**(j-2)*3**(n-2*j)
            elif not order and n>=2:
                counts["reverse"]+=1
                assert h>=2**(n-2)
print(counts)
for t in range(1,8):
    vals=[single(t,a)for a in range(1<<t)]
    gaps=[(a,b)for a,b in zip(vals,vals[1:]) if b>a+2 and all(v in hit for v in range(a+2,b,2))]
    print(t,gaps[:8])
    if gaps:
        a,b=max(gaps,key=lambda z:z[1]-z[0])
        print([(v,hit[v])for v in range(a+2,b,2)])
