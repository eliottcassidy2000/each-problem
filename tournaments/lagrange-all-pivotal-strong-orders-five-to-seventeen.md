# All arcs are pivotal on strong inputs at every order 5–17

These explicit witnesses improve the [all-order lower bound up to one arc](https://github.com/eliottcassidy2000/each-problem/commit/d6d0bd7f71f052119f24c6ae1188d0fc8e8f8b14) on the listed orders. Each witness and every one-arc neighbor is strong, and the Hamilton count changes on every neighbor. Thus an exact deterministic query algorithm must inspect every arc of that witness: any unqueried arc leaves that neighbor consistent with the complete transcript. The upper bound by all arcs is immediate.

At orders 8,9,11–17 each witness has the same small amendment to the two-anchor construction: choose a single vertex u in the first triangle and reverse x→u and u→y, adding a second return route y→u→x. The remaining listed witnesses are explicit masks found separately. The amended pattern is not asserted to work at every larger order.

Exact integer replay; each tuple gives order, founder path count, minimum and maximum neighbor counts, and out-neighbor bitmasks. Min and max alone are not the certificate: each inequality with the founder is checked individually.

~~~python
cases=[
(5,15,11,13,[24,17,3,6,12]),
(6,45,29,43,[40,37,17,6,11,28]),
(7,153,109,171,[30,76,112,20,98,11,41]),
(8,195,99,311,[124,117,248,242,160,192,144,3]),
(9,387,183,787,[252,245,504,498,480,320,384,288,3]),
(10,8819,5819,11745,[420,809,138,97,591,84,391,58,188,493]),
(11,2313,1053,6891,[1020,1013,2040,2034,1952,1984,1936,1280,1536,1152,3]),
(12,4617,2061,18471,[2044,2037,4088,4082,4064,3904,3968,3872,2560,3072,2304,3]),
(13,9225,4077,50871,[4092,4085,8184,8178,8160,8000,8064,7968,7680,5120,6144,4608,3]),
(14,27675,12231,180333,[8188,8181,16376,16370,16288,16320,16272,15616,15872,15488,10240,12288,9216,3]),
(15,55323,24327,513333,[16380,16373,32760,32754,32736,32576,32640,32544,31232,31744,30976,20480,24576,18432,3]),
(16,110619,48519,1484253,[32764,32757,65528,65522,65504,65344,65408,65312,65024,62464,63488,61952,40960,49152,36864,3]),
(17,331857,145557,5367519,[65532,65525,131064,131058,130976,131008,130960,130304,130560,130176,124928,126976,123904,81920,98304,73728,3])
]
def strong(A):
    n=len(A)
    M=(1<<n)-1
    for edge in (A,[sum(1<<i for i in range(n) if A[i]>>j&1) for j in range(n)]):
        S=1
        while True:
            T=S
            for i in range(n):
                if S>>i&1: T|=edge[i]
            if T==S: break
            S=T
        if S!=M:return False
    return True
def H(A):
    n=len(A)
    M=(1<<n)-1
    dp=[[0]*n for _ in range(M+1)]
    for i in range(n): dp[1<<i][i]=1
    for t in range(1,M):
        for i,v in enumerate(dp[t]):
            if not v:continue
            z=A[i]&~t
            while z:
                b=z&-z
                dp[t|b][b.bit_length()-1]+=v
                z^=b
    return sum(dp[M])
for n,h,lo,hi,A in cases:
    assert strong(A) and H(A)==h
    Z=[]
    for i in range(n):
        assert not (A[i]>>i&1)
        for j in range(i+1,n):
            assert (A[i]>>j&1)+(A[j]>>i&1)==1
            B=A[:]
            B[i]^=1<<j
            B[j]^=1<<i
            assert strong(B)
            k=H(B)
            assert k!=h
            Z.append(k)
    assert min(Z)==lo and max(Z)==hi
~~~
