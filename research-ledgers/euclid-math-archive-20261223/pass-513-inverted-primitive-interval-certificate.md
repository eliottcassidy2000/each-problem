# Pass 513 — Inversion and grouped intervals compress the entire first-gap certificate

Source [Death-star S59k](https://github.com/eliottcassidy2000/math/commit/b13def82a00a391865103ac29d107359f06abbc6), manifest index 4224, reports the generated kernel-exact 4/247 member: 181 per-modulus checks, 348 s checks +131 s assembly. Here is an independent integer certificate algorithm, not a claim of a new Lean build. It develops the [primitive grid certificate](https://github.com/eliottcassidy2000/each-problem/commit/e49820688b802f7a6abff7bc63f61466f646c0dc) beyond c=2 and handles *all* rows by one inversion, with no enumeration of primitive numerators required.

## 1. Transpose the row to the small clearance variable

For positive integer V and target h=D/Q, a grid denominator q is determined by a divisor of some pair sum. A primitive numerator a is killed iff there exists v in V with least absolute residue of va mod q no more than c=floor(Dq/Q). If q divides any v the whole row is automatic. Otherwise put b=a^(-1) modulo q. Reflection permits 1<=b<=floor(q/2), gcd(b,q)=1. Multiplying the residue congruence by b:
```
row passes iff for every such b,
there is 1<=r<=c with rb or -rb mod q in V mod q.
```
This is an exact reindexing of the named grid, not a probabilistic independence argument or a different upper-bound condition. It checks at most c possible residues per unit b instead of scanning every speed. For the canonical first-gap family x=D(N-1), V=[1,N-2] union {N,x}, Q=x+p, all pair sums <=2x so c<2D.

## 2. Entire grouped interval certificate

For a canonical family every reduced denominator q<=N is automatic, including q=N−1 via x. For q>N not dividing x, V mod q consists of [1,N-2], singleton N, singleton x mod q. Add their reflections; express the result by at most six closed integer intervals [L,U]. For each r=1..c and each quotient j in [0,floor(r*floor(q/2)/q)], its inverse image is literally the integer interval
```
[ceil((j q+L)/r), floor((j q+U)/r)] intersect [1,floor(q/2)].
```
Take the union of these O(c^2) intervals (sort by left endpoint and merge). Each complementary integer interval [l,u] must contain no unit modulo q. For a singleton this is a gcd test; otherwise exact inclusion-exclusion over the distinct primes dividing q gives
```
#units in [l,u] = sum_(d|rad(q)) mu(d) (floor(u/d)-floor((l-1)/d)).
```
If all counts zero, the entire row passes, even though many nonunits may be outside the grouped cover. All denominators are generated without a pairwise Cartesian product: pair sums are [2,2N−2] union {2N} union [x+1,x+N−2] union {x+N,2x}. Check q=1..2x by interval multiple existence or the singleton divisibilities. This is O(DN) rows and O(D^2 log D) arithmetic per active row before coprimality checks; SPF factorization can bound general interval unit counts. The small h clearance is why the grouping is effective.

## 3. Exact replay

Direct inverse-unit scans N<=2311 agree with the usual residue scan checked independently through N211. Then grouped interval check, eliminating all numerator scans, passes including N30031 and N510511:
|N|target height|reduced denominators|automatic rows|active rows|constructed integer intervals|complement gaps|complement points|
|---:|---:|---:|---:|---:|---:|---:|---:|
|7|3/23|21|9|12|90|9|10|
|31|4/127|107|34|73|784|46|46|
|61|4/247|212|64|148|1573|85|85|
|91|4/367|317|94|223|2364|126|126|
|211|6/1271|808|216|592|10009|485|485|
|2311|7/16183|8860|2316|6544|130493|6168|6170|
|30031|9/270287|122628|30037|92591|2530329|108344|108345|
|510511|10/5105119|2186689|510518|1676171|52867768|2096382|2096383|

Each complement contained *zero* primitive b. On the 510511-speed row bank only ONE complement interval had width>1. The grouped JS replay took approximately 145 ms at N2311, 3.2 s at N30031, 57.5 s at N510511 (not a comparison of wall times with the source's optimized ghost code or Lean). The ungrouped transposed row scan at N2311 gave 19,000,889 actual primitive unit candidates and 48,014,660 small-residue probes; the grouped check reduced the latter to 130,493 interval pieces with 6,168 gap certificates. This is an independently checked analytic integer certificate, not a large kernel-verified result. Every lower witness is supplied by the [inverse-free residue lemma](https://github.com/eliottcassidy2000/each-problem/commit/6b90110cb05e427718873f6c54641f8751204c27) and first missing prime p.

Replay:
```python
from math import gcd
def units(l,u,q):
    if l==u: return int(gcd(l,q)==1)
    fac=[]; n=q; d=2
    while d*d<=n:
        if n%d==0:
            fac.append(d)
            while n%d==0:n//=d
        d+=1
    if n>1:fac.append(n)
    mob=[(1,1)]
    for p in fac:mob += [(d*p,-s) for d,s in mob]
    return sum(s*(u//d-(l-1)//d) for d,s in mob)
def check(N,D,p):
    x=D*(N-1);Q=x+p; active=automatic=pieces=gaps=points=0
    for q in range(1,2*x+1):
        if not(q<=2*N-2 or 2*N%q==0 or (x+N-2)//q >= (x+q)//q or (x+N)%q==0 or 2*x%q==0):continue
        if q<=N or x%q==0:automatic+=1;continue
        active+=1; c=D*q//Q; half=q//2; z=x%q
        ranges=[(1,N-2),(N,N),(z,z),(q-N+2,q-1),(q-N,q-N),(q-z,q-z)]
        I=[]
        for r in range(1,c+1):
            for j in range(r*half//q+1):
                for L,U in ranges:
                    l=max(1,(j*q+L+r-1)//r);u=min(half,(j*q+U)//r)
                    if l<=u:I.append((l,u))
        pieces+=len(I);end=0
        for l,u in sorted(I):
            if l>end+1:
                assert units(end+1,l-1,q)==0
                gaps+=1;points+=l-1-end
            end=max(end,u)
            if end==half:break
        if end<half:
            assert units(end+1,half,q)==0
            gaps+=1;points+=half-end
    return automatic,active,pieces,gaps,points
assert check(31,4,7)==(34,73,784,46,46)
assert check(61,4,7)==(64,148,1573,85,85)
assert check(2311,7,13)==(2316,6544,130493,6168,6170)
assert check(30031,9,17)==(30037,92591,2530329,108344,108345)
assert check(510511,10,19)==(510518,1676171,52867768,2096382,2096383)
```

The main formalization opportunity is to prove this inverted-grid interval-image equivalence once in Lean, then replay grouped integer intervals and gcds rather than enormous modular Boolean scans. Scope is canonical named members; the broader first-gap or unrestricted Lonely Runner conjectures remain open.
