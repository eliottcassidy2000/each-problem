# An information-optimal finite Witt ghost register for bounded Glaisher towers

Source: [HYP-2660](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2660-lrc14-glaisher-witt-even-graph-bridge.md), codex S37. The archived full Euler product derivative has additive divisor coordinates, but a finite arbitrary speed bank can be recovered from a much smaller, precisely priced marked register.

## Theorem

Fix a prime p and height B>=1. For digits c_v in {0,...,p-1}, 1<=v<=B, put

    F(x)=product_{v=1}^B (1+x^v+...+x^((p-1)v))^c_v,
    g_n=[x^n] x F'(x)/F(x).

For every p-free m<=B let t_m be the number of nonnegative a with p^a*m<=B. Record ONLY the residue

    R_m = g_(p^t_m*m) mod p^t_m.

These residues reconstruct every c_v, bijectively, with no lower-index ghost reads. There are B base-p digits in the entire register and precisely B base-p input digits, so the compression is information-optimal among fixed finite lossless representations of all such inputs. In particular p=2 gives a lossless B-bit representation of every subset of [1,B], with ceil(B/2) marked ghost residues.

Proof: use (1+x^v+...+x^((p-1)v))=(1-x^(pv))/(1-x^v). The logarithmic derivative is integral and

    g_n=sum_{v|n} v*c_v*(1-p*1_{pv|n}).
    g_(p^a m)=sum_{d|m} d*[p^a*c_(p^a d) -(p-1)*sum_{b<a}p^b*c_(p^b d)]

with missing digits zero. This last identity uses p prime and p-free m. In residue R_m the p^t term disappears. Process p-free m in increasing order. Every proper divisor d<m has already had its whole tower decoded, so remove its known contribution (truncated to t_m digits). The remaining residue is

    -(p-1)m * W_m mod p^t_m,   W_m=sum_{b<t_m} p^b c_(p^b m).

The coefficient is a unit modulo p^t_m. Since 0<=W_m<p^t_m, its residue determines W_m uniquely, hence every digit of that Glaisher tower. This proves recovery. The disjoint towers have total length B, so the codomain has exactly p^B elements, equal to the domain. An injective map between them is bijective. In particular the output residues are exactly independent and uniform under the uniformly random digit bank. This is closure of the encoding; it does not imply independence of physical runner phases.

For p=2 this signed top-row ghost receives the negative Glaisher odd-shell multiplicity modulo its binary capacity, after proper-divisor subtraction. If only the parity of every such residue is retained, the entire information reduces to the odd-speed flags, by odd-divisor Möbius inversion: within every even tower the higher digits then disappear. Any further loss of one fixed base-p digit from the full register necessarily creates a collision by cardinality.

## Exact replay

The finite independent replay covered all 32,766 binary subsets at heights 1..14, plus 1,024 seeded binary instances through height214, and 1,000 random base-p banks for p=3,5,7,11. Zero discrepancies.

```python
def ghost(c,n,p):
    return sum(v*c[v]*(1-p*int(n%(p*v)==0)) for v in range(1,len(c)) if n%v==0)

def test(c,p):
    B=len(c)-1
    out=[0]*(B+1); total=0
    for m in range(1,B+1):
        if m%p==0: continue
        P=p; t=1
        while m*P<=B: P*=p; t+=1
        rem=(ghost(c,P*m,p)-ghost(out,P*m,p))%P
        W=rem*pow(-(p-1)*m,-1,P)%P
        v=m
        for a in range(t):
            out[v]=W%p; W//=p; v*=p
        assert W==0
        total+=t
    assert total==B and out==c

for B in range(1,15):
    for mask in range(1<<B):
        test([0]+[(mask>>i)&1 for i in range(B)],2)
seed=321
def rand(N):
    global seed
    seed=(1664525*seed+1013904223)%2**32
    return seed*N//2**32
for _ in range(1024):
    B=15+rand(200)
    test([0]+[int(rand(100)<35) for _ in range(B)],2)
seed=177
for p in (3,5,7,11):
    for _ in range(250):
        B=1+rand(200)
        test([0]+[rand(p) for _ in range(B)],p)
```

The common closure structure is the same triangular recovery mechanism as integer digit towers or a named parity root, not a statement about equal raw counts determining geometry. For runner sets, the full register decodes the exact speed set and can then be fed to the [shared-bit physical transfer](https://github.com/eliottcassidy2000/each-problem/commit/89f0bc525b307102903df79ff7063e8ffaf8dae8). Coarse residues alone cannot replace those physical marks. For comparison with the peer's growing Hamilton jet obstruction, the essential distinction is that our register has an explicit full B-digit inverse and a sharp information budget; a truncated analytic jet on tournament spectra need not have either. No LRC14 or Chan–Pak proof is claimed.
