# Exact finite rank certificate, no floating point.
def signs(n):
    T=[[1]]
    while len(T)<n:
        h=len(T); U=[[0]*(2*h) for _ in range(2*h)]
        for i in range(h):
            for j in range(h):
                c=1 if j==0 else -1
                U[i][j]=T[i][j]
                U[i][h+j]=T[j][i]
                U[h+i][j]=c*T[i][j]
                U[h+i][h+j]=-c*T[j][i]
        T=U
    return T

def rank_mod(rows, n, p=101):
    piv={}
    for vec in rows:
        v=[x%p for x in vec]
        for i in range(n):
            if not v[i]:continue
            if i in piv:
                q=v[i];w=piv[i]
                v=[(a-q*b)%p for a,b in zip(v,w)]
            else:
                c=pow(v[i],-1,p)
                piv[i]=[x*c%p for x in v]
                break
        if len(piv)==n:break
    return len(piv)

def rows(T,g,m):
    n=len(T)
    for i in range(n):
        if m==2:
            j=g^i
            yield [T[i][j^k]*T[j][k] for k in range(n)]
        else:
            for j in range(n):
                h=g^i^j
                yield [T[i][j^h^k]*T[j][h^k]*T[h][k] for k in range(n)]

if __name__=='__main__':
    for n in [8,16,32,64]:
        T=signs(n)
        r2=[rank_mod(rows(T,g,2),n) for g in range(n)]
        r3=[rank_mod(rows(T,g,3),n) for g in range(n)]
        assert r3==[n]*n
        print(n,sum(r2),sum(r3),flush=True)
    import sympy as s
    T=signs(16)
    r2=[s.Matrix(list(set(map(tuple,rows(T,g,2))))).rank() for g in range(16)]
    assert r2==[1]+[6]*7+[8]+[9]*7
    print("exact Q rank at n=16:",r2,sum(r2))
