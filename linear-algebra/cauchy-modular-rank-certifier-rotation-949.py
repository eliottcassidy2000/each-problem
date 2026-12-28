from math import prod,isqrt

def rank_mod(M,p):
    A=[[x%p for x in row] for row in M];m=len(A);n=len(A[0]);r=0
    for j in range(n):
        k=next((i for i in range(r,m) if A[i][j]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];inv=pow(A[r][j],-1,p)
        A[r]=[v*inv%p for v in A[r]]
        for i in range(r+1,m):
            if A[i][j]:
                q=A[i][j];A[i]=[(a-q*b)%p for a,b in zip(A[i],A[r])]
        r+=1
    return r

def sparse_multiplier(N):
    bits=list(map(int,bin(N)[3:]));k=len(bits);n=2*k+1
    # x_0..x_k, y_0..y_{k-1}. Binary accumulator.
    M=[]
    for i,b in enumerate(bits):
        row=[0]*n;row[k+1+i]=1;row[i]-=1;M.append(row)
        row=[0]*n;row[i+1]=1;row[i]-=1;row[k+1+i]-=1;row[0]-=b;M.append(row)
    row=[0]*n;row[k]=1;M.append(row)
    return M

def exact_rank_certificate(A,primes):
    # distinct known primes; rational rank is at least lower.
    if not primes or len(set(primes))!=len(primes) or any(p<2 or any(p%d==0 for d in range(2,isqrt(p)+1)) for p in primes):raise ValueError("distinct primes required")
    ranks=[rank_mod(A,p) for p in primes]
    r=max(ranks)
    m,n=len(A),len(A[0])
    if r==min(m,n):return r,r,ranks
    # Squared Hadamard bound: product of the r+1 largest squared column norms,
    # or corresponding row norms if that bound is smaller.
    col=sorted([sum(A[i][j]**2 for i in range(m)) for j in range(n)],reverse=True)
    row=sorted([sum(x*x for x in v) for v in A],reverse=True)
    H2=min(prod(col[:r+1]),prod(row[:r+1]))
    P=prod(primes)
    # If P^2 > any squared minor bound, every minor of order r+1 vanishes.
    return r,(r if P*P>H2 else min(m,n)),ranks

if __name__=="__main__":
    A=sparse_multiplier(89*97)
    n=len(A);M=max(sum(abs(A[i][j]) for i in range(n)) for j in range(n))
    assert n==27 and all(abs(x)<=1 for row in A for x in row)
    assert rank_mod(A,89)==rank_mod(A,97)==26
    assert rank_mod(A,101)==27
    print(n,M,[rank_mod(A,p) for p in [89,97,101]])
    print(exact_rank_certificate(A,[89,97]),exact_rank_certificate(A,[89,97,101]))
