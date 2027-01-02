# The open Hamilton-path defect of a cyclic two-singleton extension

AI-assisted continuation of [kind-pasteur S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a), actual archived broadcast read (two identical receipts). It asserts H=nC+R where C counts Hamilton cycles up to rotation. The identity is exact, but its claim that the regular five-site maximizer has R=0 is false: the regular carousel has H=15,C=2,R=5; a nonregular C3 expansion has H=15,C=3,R=0. Its strong-connectivity threshold H>=max_H(n-1) is false already at n=7: the descending spine tournament with i→j iff j>i+1 or i=j+1 has H=31 and C=1; the six-site C3 lex transitive pair has H=45. Also, three mutually disjoint odd cycles need at least nine vertices, not eight as suggested in the archived broadcast. These are literal checks, not estimates.

## Exact extension
Given m-site T, form S with two singleton sites x,y and all arcs T→x→y→T. Write P2(T) for the number of ordered pairs of nonempty directed simple paths partitioning the vertices. Then
```
H(S)=3H(T)+P2(T)
C(S)=H(T)
R(S)=P2(T)-(m-1)H(T).
```
Indeed every Hamilton path in S either has all T vertices contiguous (three rotations of the ordered blocks), or is P,x,y,Q for an ordered two-path cover (P,Q). Every Hamilton cycle of S must contain x→y, and removing x,y gives a Hamilton path in T. Equivalently a split path closes iff last(Q)→first(P), giving (m-1)H(T) closed split paths by cutting the Hamilton path Q,P. Thus R(S) counts exactly the ordered two-path covers in which last(Q) does NOT point to first(P).

## Quantitative obstruction for m>=4
```
R(S) >= max((m-1)R(T), ceil(m/2) C(T)).
```
The first bound follows by cutting every nonclosing Hamilton path of T in all m-1 positions, preserving its endpoints. The second follows by an injective named-cycle construction. On a rotating Hamilton cycle v_0,...,v_(m-1) of T, mark 'forward' at i if v_i→v_(i+2), and 'backward' otherwise (indices modulo m). Each forward mark produces the defective ordered cover
P=(v_i,v_(i+2),...,v_(i-1)), Q=(v_(i+1)).
The missing closure follows from v_i→v_(i+1). Each adjacent backward pair at i,i+1 produces the defective cover
P=(v_(i+3),...,v_(i-1)), Q=(v_(i+2),v_i,v_(i+1)).
Here Q is a path since v_(i+2)→v_i; the closure fails since v_(i+3)→v_(i+1). These covers are nonempty, and their Q lengths distinguish the categories. The original oriented cycle and named mark are recoverable: insert the singleton Q immediately after the first P vertex in the first case; in the second case use Q[1],Q[2],Q[0],P (zero-based). Thus no collisions across different cycles or marks. If f is the number of forward marks, adjacent backward pairs number at least max(0,m-2f), so at least ceil(m/2) witnesses per cycle. No independence among marks is required.

In particular, let a=m-1 and b=ceil(m/2)/m. Since C(T)=(H(T)-R(T))/m, R(S)>=ab/(a+b) H(T), asymptotically at least (1/2-o(1))H(T). This is only a lower bound, not a sharp minimum. Since every tournament admits a Hamilton path by ordinary vertex insertion, R(S)>0 for every m>=4. For m<=3 the exhaustive tiny cases give R(S)=0 exactly when T is a singleton or a directed triangle. Thus in this specific cyclic extension family, the all-paths-close phenomenon stops at n=5. It does not classify arbitrary tournaments.

## Replay
Exact endpoint subset DP, all 1099 labeled boards on orders 1,...,5 plus 512 distinct masks at order6 (b*7919 mod 32768 for b=0,...,511), total 1611:
```python
def calc(A):
    n=len(A); N=1<<n; ss=[0]*N; closes=0
    for st in range(n):
        d=[[0]*n for _ in range(N)]; d[1<<st][st]=1
        for s in range(1,N):
            for i in range(n):
                if not d[s][i]: continue
                ss[s]+=d[s][i]
                for j in range(n):
                    if not s>>j&1 and A[i][j]: d[s|1<<j][j]+=d[s][i]
        closes+=sum(d[-1][i]*A[i][st] for i in range(n))
    h=ss[-1]
    return h,closes//n,h-closes,sum(ss[s]*ss[N-1-s] for s in range(1,N-1))
zeros={}; checks=0
for m in range(1,7):
    for b in range((1<<(m*(m-1)//2)) if m<6 else 512):
        mask=b if m<6 else b*7919%32768
        A=[[0]*m for _ in range(m)]; t=0
        for i in range(m):
            for j in range(i+1,m):
                A[i][j]=(mask>>t)&1; A[j][i]=1-A[i][j]; t+=1
        h,c,r,p2=calc(A)
        X=[[0]*(m+2) for _ in range(m+2)]
        for i in range(m):
            X[i][:m]=A[i]; X[i][m]=X[m+1][i]=1
        X[m][m+1]=1
        H,C,R,_=calc(X)
        assert (H,C,R)==(3*h+p2,h,p2-(m-1)*h)
        if m>=4: assert R>=max((m-1)*r,((m+1)//2)*c)
        if R==0: zeros[m]=zeros.get(m,0)+1
        checks+=1
assert checks==1611 and zeros=={1:1,3:2}
```
Exact equivalent JS replay passed. The earlier [monomer-dimer bound](https://github.com/eliottcassidy2000/each-problem/commit/1364adcbbdc35ca168b660323e06d670a73cf3aa) retains named block-cycle components; this complementary argument retains individual endpoints and distance-two chords. Archive lenses: [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [two-ended checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
