# Erdős 142: the three-row cut sieve through width eleven, and a many-block bound

For all n>=11,
    r_3(2n+11) <= 2r_3(n)+4.
This extends the [six-site parity result](https://github.com/eliottcassidy2000/each-problem/commit/d097ef69828441c5318d2e3422ebc3d6967874a5). Here only literal AP constraints and ordinary interval cuts are needed. The corresponding chart permits gain four, so the sieve itself does not prove a smaller upper bound.

More generally for q>=2 and 1<=s<=n,
    r_3(qn+s) <= q r_3(n) + min(r_3(s), floor(s*r_3(q+1)/(q+1))).
The second term can be strictly smaller than the usual residual r_3(s). For any fixed s, all sufficiently large q give an upper bound with zero incremental term, uniformly over n>=s; this follows from r_3(q+1)/(q+1) tending to zero. No attainment statement or signed mean follows.

## Many-block bound

Index sites starting at zero. The marked rows are the s positions i*n+j, 0<=i<=q, 0<=j<s. For each i there are q disjoint n-intervals omitting exactly row i: take i aligned intervals before it and q−i aligned intervals immediately after it. For A of size qR+g, each row must therefore contain at least g occupied sites. The same row is an AP-free s-word, proving g<=r_3(s). On the other hand each of the s columns is a literal (q+1)-term arithmetic progression, and so contains at most r_3(q+1) occupied sites. Add the column bounds and average the row bounds.

## Three rows, width eleven

For q=2 take disjoint n-intervals beginning at a and n+b for every 0<=a<=b<=s. Their omission picks offsets [0,a) on row x, [a,b) on row y, and [b,s) on row z. If X,Y,Z are occupied prefix counts, the omission charge is
    Z(s) + X(a)−Y(a) + Y(b)−Z(b).
The minimum over a<=b is obtained by one running prefix minimum of X−Y. If the gain is g, all rows have at least g sites and every omission charge must be at least g. The cross-row literal AP constraints also forbid x_i=y_j=z_k=1 when i+k=2j. The following exact replay proves exclusion of gain 5 at s=11 from just these necessary constraints.

```python
s=11
aps=[(1<<i)|(1<<j)|(1<<(2*j-i))
     for i in range(s) for j in range(i+1,s) if 2*j-i<s]
def ledger(g):
    rows=[]
    for w in range(1<<s):
        if w.bit_count()<g or any(w&a==a for a in aps):
            continue
        rows.append((w,[(w&((1<<j)-1)).bit_count() for j in range(s+1)]))
    survivors=0
    for x,X in rows:
        for z,Z in rows:
            forbidden={ (i+k)//2 for i in range(s) for k in range(s)
                        if (x>>i)&(z>>k)&1 and (i+k)%2==0 }
            mask=sum(1<<j for j in forbidden)
            for y,Y in rows:
                if y&mask: continue
                lo=0
                for b in range(s+1):
                    lo=min(lo,X[b]-Y[b])
                    if Z[s]+lo+Y[b]-Z[b]<g: break
                else: survivors+=1
    return len(rows),survivors
assert ledger(5)==(71,0)
assert ledger(4)==(236,5560)
```
All marked AP equations used above are valid in the actual interval for n>=s. No finiteness approximation to r_3 itself is substituted.
