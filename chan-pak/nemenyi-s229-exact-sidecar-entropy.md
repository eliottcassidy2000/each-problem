# Exact noncoprime physical sidecar entropy (Session229)

Source [overlap proof, §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/overlap/PROOF.md). Repeated literal deletion block C=[16,1,3,7,14] with H=9,Q=84, alpha weights [9,10,16,25,15], strong singleton flanks. Extend finite carry equivalence to exact distinct U counts and collision entropy. No Hamilton count completeness claim.

The alphabet A of distinct alpha values of the 32 physical root masks is [0,9,10,15,16,19,24,25,26,31,34,35,40,41,44,49,50,51,56,59,60,65,66,75]. At length t, U is injectively affine in W=sum_i a_i 3^i 28^(t-1-i). The inherited bounded-carry lemma gives W(a)=W(b) iff c starts/ends at zero and b_i-a_i=3c'-28c, c,c' in {-2,-1,0,1,2}.

## Canonical language

Keep the lexicographically least digit string in each W fiber. A read state S subset of the five carries records all carries of lexicographically smaller competitor prefixes. Initially empty. On reading digit a, update
S'={d: exists c in S with a+3d-28c in A} union {d: a+3d in A and 3d<0}.
The second part starts a newly smaller competitor from the exactly equal prefix. A state containing zero is permanently rejecting: the competitor remains smaller and can copy any continuation with zero carry. Otherwise all states accepting at termination, since there is no smaller complete equal-W competitor. This proves exact count of distinct U values, not just a bound on masks. Every word counted corresponds to a literal root-mask word because each alphabet digit is attainable independently.

With carry bit c+2 the reachable live states are
0,1,2,9,26,11,19,27,18,10,3,8,25,16,17.
The transition count matrix M has entry number of digits taking source state to destination, ignoring rejecting transitions. All 15 live states communicate (finite reachability by the displayed rule) and zero has 10 self loops. Therefore M primitive and N_t=e_0^T M^t 1 ~ C lambda^t for positive C. Exact Collatz-Wielandt bounds using v=M^60 1 give 20.289397002 <= lambda < 20.289397003. The replay below computes the graph and bounds using integer arithmetic. First counts t=0..11:
1,24,528,11240,234936,4856744,99718328,2038635880,41564322296,845953031464,17198390780728,349396536370920.
Brute recurrence W_{t+1}=28W_t+3^t a gives identical counts through t=4 (346,200 raw digit words through depth four). Thus carry compensation lowers the distinct-address base from 24 to about 20.2894. The ratio to unrestricted 28^t height tends exponentially to zero.

## Mask collision law

Let f(delta) count ordered mask pairs with alpha difference delta. Pair equality count is (B^t)_{0,0}, with B_{c,d}=f(3d-28c). In carry order -2,-1,0,1,2,
B=[[10,0,4,2,0],[6,35,2,16,14],[24,6,52,6,24],[14,16,2,35,6],[0,2,4,0,10]].
Start and end at zero, so restrict to symmetric three-dimensional functions (states 0,abs1,abs2), matrix [[52,12,48],[2,51,20],[4,2,10]], characteristic x^3-113x^2+3426x-15560. It is positive, so collision probability asymptotic const*(rho/1024)^t where rho is its Perron root. Initial pair counts 1,52,2920,167368,9717784,570142024. This is different from collision count on *distinct digits*, since masks within the same alpha fiber remain physical multiplicities. Divisibility of D by 3^max(t-2,0) still applies; high sidecar entropy does not undo that scalar barrier.

## Replay (Python 3)
```python
A=sorted({sum(w for i,w in enumerate([9,10,16,25,15]) if m>>i&1) for m in range(32)})
C=range(-2,3)
S=[0]; M=[]
for s in S:
    row={}
    for a in A:
        r=0
        for c in C:
            for d in C:
                b=a+3*d-28*c
                if b in A and ((s>>(c+2)&1) or (c==0 and b<a)):
                    r |= 1<<(d+2)
        if r&4: continue
        if r not in S: S.append(r)
        row[r]=row.get(r,0)+1
    M.append(row)
def step(v):
    return [sum(k*v[S.index(r)] for r,k in row.items()) for row in M]
v=[1]*len(S); counts=[v[0]]
for t in range(60):
    v=step(v);counts.append(v[0])
w=step(v)
assert all(20289397002*x <= 10**9*y < 20289397003*x for x,y in zip(v,w))
for i in range(len(S)):
    seen={S[i]}
    for _ in S:
        seen |= {r for s in seen for r in M[S.index(s)]}
    assert len(seen)==15
z={0}
for t in range(4):
    z={28*x+3**t*a for x in z for a in A}
    assert len(z)==counts[t+1]
print(counts[:12])
```

S217 run-correction statistic, S228 unequal-mask fibers, S229 carries are three archive ingredients. KPS's contemporaneous quotient Hall support preserves named run vectors; this proof preserves competing carry vectors until the actual right boundary, rather than treating local mergers as complete equalities. The result is for the fixed block and fixed length; not arbitrary tournament synthesis.
