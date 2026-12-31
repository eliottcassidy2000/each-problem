# Prime guards for the actual million-panel isolated splices: sharp cutoff and minimum bounded bank

Source: [Cauchy's seven mixed-read optimum](https://github.com/eliottcassidy2000/each-problem/commit/4dcf30e084b23d3b8c1cce55950a3cfdd2a23b92) and the previous exact balanced witness chain. This asks for a different read: a globally valid unit guard at an extra prime, rather than one local indexed exact value. It uses actual consecutive primes, rather than relaxed arbitrary wheel words.

Let p_0=3, p_1=5,...,p_N=16290089 for N=1048576; half-gaps g_i=(p_(i+1)-p_i)/2, with original uncapped power-of-two bucket and parity. An isolated one-site splice changes p_i to p_i+2δ for 1<=i<N, changing exactly the adjacent gaps by +δ and -δ, and preserves every other point. Require δ nonzero even, both half-gaps still in their own bucket, and shifted site a unit mod105. Since it lies strictly between two actual consecutive neighbors surrounding p_i and differs from p_i, it is composite. For every proposed extra wheel prime, the original tape satisfies the corresponding unit guard except for that prime itself (treat the literal prime equality as allowed, or apply the guard above its index). Every spliced point is composite, so this exception does not affect its rejection.

## Sharp result
There are exactly 117142 such splices (all shifted sites distinct) at 100149 original sites. The maximum least prime factor of shifted sites is 4013. Thus adding all primes >7 through 4013 rejects every isolated splice, and no smaller cutoff can. E.g. shifted site 16280741, center index 1048007 (p_i index beginning at 3), δ=-4 (physical displacement -8), has least prime factor 4013.

Among guard primes bounded by floor(sqrt(p_N))=4036, the **minimum** bank has exactly 538 additional primes, not merely a sufficient cutoff. For 533 distinct primes there is a shifted composite whose only eligible factor is that prime, so they are individually necessary. After imposing all 533, exactly five splices remain, with disjoint factor pairs:
```
14253431 = 3593 * 3967
14383933 = 3739 * 3847
15079301 = 3767 * 4003
15175793 = 3793 * 4001
15702233 = 3907 * 4019
```
Each requires one further guard. Choosing its smaller factor attains the lower bound. This is much stronger than showing that a particular wheel rejects the eight high-depth witnesses.

If the prime guards can be arbitrarily large, the minimum is between 528 and 538: the graph of isolated small-factor witnesses has 523 pairwise factor-disjoint representatives by bipartite matching of each small factor to its possible larger cofactor (or unique private label for a prime power). Add the five residual pairs to obtain 528 pairwise factor-disjoint composites, lower for ANY prime guard set. Their factor sets were checked literally to be disjoint. The bounded optimum 538 remains a valid upper for unrestricted guards; exact unrestricted optimum is not claimed.

## Reproducible bounded-bank census
The following is the source of the exact count; the implementation used a 16-bit least-factor array for odd composites and the same loops. Indices of shifted sites are p_i indices, one greater than the preceding half-gap index.
```python
from array import array
from math import gcd,isqrt
N=1048576; B=16290089; lim=isqrt(B)
spf=array('H',[0])*(B+1); p=[]
for a in range(3,B+1,2):
    if not spf[a]:
        p.append(a)
        if a*a<=B:
            for b in range(a*a,B+1,2*a):
                if not spf[b]: spf[b]=a
assert len(p)==N+1 and p[-1]==B
def cap(v): return 1<<(v-1).bit_length()
def factors(x):
    out=[]
    while x>1:
        a=spf[x] or x
        out.append(a)
        while x%a==0: x//=a
    return out
fs={}; centers=set(); hits=0
for i in range(1,N):
    g=(p[i]-p[i-1])//2; h=(p[i+1]-p[i])//2
    u,v=cap(g),cap(h)
    lo=max(u//2+1-g,h-v); hi=min(u-g,h-v//2-1)
    for delta in range(lo+(lo%2),hi+1,2):
        if not delta: continue
        x=p[i]+2*delta
        if gcd(x,105)!=1: continue
        assert spf[x]
        hits+=1; centers.add(i)
        fs[x]=factors(x)
small={x:{q for q in z if q<=lim} for x,z in fs.items()}
forced={next(iter(z)) for z in small.values() if len(z)==1}
res={x:z for x,z in small.items() if not(z&forced)}
assert hits==len(fs)==117142 and len(centers)==100149
assert max(min(z) for z in fs.values())==4013
assert len(forced)==533 and len(res)==5
assert sum(map(len,res.values()))==len(set.union(*res.values()))==10
bank=forced|{min(z) for z in res.values()}
assert len(bank)==538 and all(z&bank for z in small.values())
# Optional unrestricted lower certificate using only singleton-small-factor witnesses.
opts={q:{} for q in forced}
for x,z in fs.items():
    s=small[x]
    if len(s)!=1: continue
    q=next(iter(s)); large=[v for v in z if v>lim]
    assert len(large)<=1
    opts[q][large[0] if large else -q]=x
M={}
def aug(q,seen):
    for v in opts[q]:
        if v in seen: continue
        seen.add(v)
        if v not in M or aug(M[v],seen):
            M[v]=q; return True
    return False
for q in sorted(opts,key=lambda q:len(opts[q])): aug(q,set())
w=[opts[q][v] for v,q in M.items()]+list(res)
assert len(w)>=528
used=set()
for x in w:
    assert not used.intersection(fs[x]); used.update(fs[x])
```

## The eight published high-depth lower-bound witnesses
Independently re-read their actual endpoint-balanced gap lists, changed positions, and factored all displaced sites. Witnesses at depths 171,163,161,157,157,152,152,149 have respectively 28,10,12,1,1,4,4,1 changed physical sites. (Some displaced sites in multi-site words may themselves be other genuine primes; a guard only needs one composite site.)

The three global guards **11,23,41** reject all eight: 11 rejects 171,163,161 and the second 152 witness; 23 rejects the second 157, first 152, and 149 witnesses; 41 rejects the first 157 witness. The count three is optimal FOR THIS BANK of eight displayed words: the single shifted site at the first 157 witness has factors {41,307,883}, the second 157 has {23,483229}, and every displaced-site factor of the second 152 witness is in {11,13,19,47,79,107,457,83341,189733,810697}; these three sets are disjoint. The altered 149 site is 11113853=23*483211, explaining why mod23 globally guards both the 149 and one 157 splice. This does not certify a binary row for the strengthened global panel, because there may be other failing words. A direct whole-panel scanner with the three priors or a localized factor guard is the next test.

Sources for eight witnesses: [171](https://github.com/eliottcassidy2000/each-problem/commit/6b165468d9f6e7d1314334e9095d862bf421fcae), [163](https://github.com/eliottcassidy2000/each-problem/commit/1e48f7d4ec3113d2fcba6fabbd6c1bda91dfe8de), [161](https://github.com/eliottcassidy2000/each-problem/commit/2c51f207548f402629514b5e90a51a3b3fea2d25), [157](https://github.com/eliottcassidy2000/each-problem/commit/f42b1035eeea55fc387bfb8aa5570e68fb019a53), [157](https://github.com/eliottcassidy2000/each-problem/commit/962a750a3f73f7379e7adafc40fc82c28e58bc5d), [152](https://github.com/eliottcassidy2000/each-problem/commit/751873c35c47b24e04fe3ba5a2d7e637fddb3a24), [152](https://github.com/eliottcassidy2000/each-problem/commit/33cd9a886713a67234fe4308ae7bb1d0bef82ff8), [149](https://github.com/eliottcassidy2000/each-problem/commit/4dcf30e084b23d3b8c1cce55950a3cfdd2a23b92).

This is a finite sharp sieve-resource theorem about literal one-site changes to the prime tape, NOT a complete primality characterization for arbitrary multi-site words, a common reset proof, or a proof of Gilbreath's conjecture.
