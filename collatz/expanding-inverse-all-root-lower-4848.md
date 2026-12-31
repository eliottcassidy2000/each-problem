# Exact uniform lower inverse exponent 303/625=.4848
For the fertile all-expanding odd inverse tree (k>=2), a min-over-lifts downward-rounded certificate on all 39,366 rows modulo 3^10 improves the uniform lower count to s=.4848. This is distinct from the Haar floor for worst-case uniform upper counts.

Let m=3^9, M=3m, Q=10^12, P=10^9. On the 13,122 units y mod m put W_k=floor(Q(3/2^k)^s), k=2..60, and A_y(V)=min over the three lifts y+jm of the sum of W_k V(child), retaining exactly fertile inverse exponents. Omit the tail, start V=P, update V=floor(P A/max A) simultaneously 120 times. Independent exact BigInt result: min V=99532619, max=10^9, checksum=425442003 mod 1000000007, floor(P min A_y/(Q V_y))=1000217792>10^9. Thus every lift satisfies the subeigen inequality at .4848.

Each physical step y'=(2^k y−1)/3 grows strictly for y>=5, by factor >=19/15 and <=2^60/3 in the finite bank. Normalize the certified edge weights (3/2^k)^s V(child)/V(parent) by their sum, which is >=1, to define a probability law. First crossing threshold X occurs on every ray; each terminal v is in [X,(2^60/3)X), and its probability <=(u/X)^s P/min V by telescoping the nominal growth, which is at least actual growth. The deterministic accelerated forward map and strictly increasing inverse histories make the terminal integers distinct (a repeated root visit in one such history would contradict growth). Thus there are >=0.099532619(X/u)^.4848 distinct physical odd-unit first-crossing ancestors at every u>=5. Rescale X by 3/2^60 for the cumulative count, changing only the constant. This is not a full debt-collar or Collatz proof.

Exact compact replay:
```python
m=3**9; M=3*m
U=[y for y in range(m) if y%3]; idx={y:i for i,y in enumerate(U)}
Q=10**12; P=10**9; num=303; den=625
target=3**num*Q**den; W={}
for k in range(2,61):
    lo,hi=0,Q+1; D=2**(num*k)
    while lo+1<hi:
        z=(lo+hi)//2
        if z**den*D<=target: lo=z
        else: hi=z
    W[k]=lo
rows=[]
for y in U:
    rr=[]
    for j in range(3):
        r=[]
        for k in range(2,61):
            z=(pow(2,k,M)*(y+j*m)-1)%M
            if z%3==0 and (z//3)%3:r.append((idx[z//3],W[k]))
        rr.append(r)
    rows.append(rr)
def calc(V):
    return [min(sum(w*V[i] for i,w in r) for r in rr) for rr in rows]
V=[P]*len(U)
for _ in range(120):
    A=calc(V); Z=max(A); V=[P*a//Z for a in A]
A=calc(V)
assert min(V)==99532619 and max(V)==P
assert sum((i+1)*v for i,v in enumerate(V))%1000000007==425442003
assert min(P*a//(Q*v) for a,v in zip(A,V))==1000217792
```
An exact .49 trial on this same mod-3^9 iteration produced only .989065178, so did not certify .49; this is not a lower-bound obstruction. Higher residue depth is the natural next experiment.
