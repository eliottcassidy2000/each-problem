# Exact marked lift certificate at s=1039/2000 (0.5195)

This answers the higher-residue supremum question in the Dec 31 Collatz tree thread. Hadamard's 13/25 certificate at mod 3^7 was independently replayed: tail T=1670, min V=76842934, max V=10^9, checksum 197330886, and bound 998977747/10^9, all matching.

The following stronger exponent is certified by the same 1458 units and all 4374 lifts, with only a longer weight truncation and higher fixed-point integer precision. Let
    s=1039/2000, Q=10^15, P=10^12, K=80.
For k>=2 let W_k be the least integer satisfying
    W_k^2000 * 2^(1039k) >= 3^1039 Q^2000.
Then W_k/Q >= (3/2^k)^s. The tail after k=80 is at most
    (W_81/Q)/(1−2^(−s)) < (10/3)W_81/Q
since 2^(−s)<7/10 (equivalently 10^2000<7^2000*2^1039). Use T=ceil(10 W_81/3)=1270.

For each unit y mod m=3^7 form
    A_y(V)=max_{j=0,1,2} sum_{2<=k<=80, fertile} W_k V((2^k(y+jm)−1)/3 mod m) + T P.
Fertile means the indicated numerator divisible by 3 and quotient a 3-unit. Crucially use powers modulo 3m, not m, before dividing. Start V_y=P and apply V_y=ceil(P A_y/max A) exactly 160 times. Then all coordinates positive and max V=P, and independent BigInt computation gives
    min V=77184050272
    max V=1000000000000
    checksum=sum(i+1)V_i mod 1000000007=475044786
    ceil(P max_y A_y/(Q V_y))=999693733582 < P.
Hence the full all-length expansion operator on positive 3-unit roots satisfies the strict subeigen inequality at exponent .5195. By the established affine-correction telescoping argument for all-expanding odd inverse paths, the physical descendant count is O((X/u)^.5195) for u>=5. This excludes k=1 and non-fertile terminal branches; if terminal non-unit leaves are counted, adding their last-step geometric sum changes only a constant. It is not an estimate of the entire Collatz inverse tree or a convergence claim.

## Compact exact replay (Python, no floating arithmetic required)

```python
m=3**7; M=3*m
U=[y for y in range(m) if y%3]
idx={y:i for i,y in enumerate(U)}
P=10**12; Q=10**15
num=1039; den=2000
W={}
target=3**num*Q**den
for k in range(2,82):
    lo,hi=0,Q
    D=2**(num*k)
    while lo+1<hi:
        z=(lo+hi)//2
        if z**den*D>=target: hi=z
        else: lo=z
    W[k]=hi
assert 10**den<7**den*2**num
T=(10*W[81]+2)//3
assert T==1270
rows=[]
for y in U:
    rr=[]
    for j in range(3):
        row=[]
        for k in range(2,81):
            z=(pow(2,k,M)*(y+j*m)-1)%M
            if z%3==0 and (z//3)%3:
                row.append((idx[z//3],W[k]))
        rr.append(row)
    rows.append(rr)
def calc(V):
    return [T*P+max(sum(w*V[i] for i,w in r) for r in rr) for rr in rows]
V=[P]*len(U)
for _ in range(160):
    A=calc(V); Z=max(A)
    V=[(P*a+Z-1)//Z for a in A]
A=calc(V)
assert min(V)==77184050272 and max(V)==P
assert sum((i+1)*v for i,v in enumerate(V))%1000000007==475044786
bound=max((P*a+Q*v-1)//(Q*v) for a,v in zip(A,V))
assert bound==999693733582 and bound<P
```

The independent JS replay used exact powers and integer comparisons (a floating guess merely initialized some binary searches, with rigorous lower/upper checks); the compact algorithm above uses unconditional integer binary search. All values specified are directly reproducible. A small numerical search at the same residue depth placed .519 above row ratio 1, so materially lower exponents may need deeper residue charts or a different potential; this numerical observation is not a lower bound.
