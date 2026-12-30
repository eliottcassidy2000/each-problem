# S71c: the two-read odd-cycle decoder first fails at nine, at the smallest possible integer gap

Source [S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) reads the odd directed-cycle conflict independence polynomial I_T(z)=sum a_k z^k at 2 and 3. Each cycle pack is a collection of pairwise vertex-disjoint directed cycles of odd length at least 3; rotations of a cycle are counted once. a0=1; a_k=0 when 3k>n. The classical odd-cycle formula gives I_T(2)=H(T).

## First actual collision, preserving the score multiset and strong connectivity

Use vertices 0,...,8 and row bit masks for outgoing arcs:
```
T = [448,417,355,23,167,329,282,108,152]
U = [452,25,418,85,261,155,54,346,106]
```
Both are strongly connected tournaments with sorted scores (3,3,4,4,4,4,4,5,5). The names can be permuted in U to match the score at every marked vertex if desired. Literal independent enumeration of all odd directed simple cycles and their disjoint packs gives

| |c3|c5|c7|c9|a1|a2|a3|H|I(3)|I(4)|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|T|28|156|393|180|757|289|9|2743|5116|8229|
|U|28|153|391|179|751|294|8|2743|5116|8221|

The independent brute Hamilton path enumeration returned 2743 for each. Hence I_T(z)−I_U(z)=z(z−2)(z−3), realizing the primitive integer difference. This is not a claim of the first spectral collision; the marked score and H,I3 coincide, but complete cycle or spectral reads need not coincide.

For all n≤8, I has degree≤2; its constant term and two values determine it by nonsingular Vandermonde. Thus order 9 is exactly the first possible and realized failure (even for strong tournaments of matching scores). At n=9,10,11 any two integer coefficient degree≤3 polynomials with equal constant, I2,I3 differ by an integer multiple of z(z−2)(z−3). In particular the smallest nonzero gap at an integer q outside {0,2,3} is at least |q(q−2)(q−3)|; our boards achieve equality at EVERY q simultaneously. At q=4 the gap 8 is sharp. Adding I4 gives the exact three-degree compiler
a3=(3I4+6I2−8I3−1)/24,
a2=(2I3−3I2+1)/6−5a3,
a1=(I2−1−4a2−8a3)/2.
The two-read obstruction carries to all n≥9 by ordinal sum with a transitive padding board, which multiplies I by 1; such padding need not stay strong. More generally ordinal sum with any same board W multiplies both polynomials by I_W because directed cycles cannot cross ordered SCCs. The primitive difference then factors as z(z−2)(z−3) I_W(z), preserving the alias at 2,3.

## Independent replay

Search used fixed-seed random tournaments and cycle-mask DP; at trial803 found the equal-score collision above. The independent verifier did not use that DP or the odd-cycle counting theorem: it directly enumerated all Hamilton paths and all directed simple odd cycles by DFS, fixing each cycle's least label as start; finally enumerate unordered pairs/triples of the cycles and test bit support disjointness. Minimal reproducible Python:
```python
def audit(A):
    n=len(A)
    C=[]; H=0
    def ext(p,S,h):
        nonlocal H
        if h:
            if len(p)==n: H+=1; return
            pool=range(n)
        else:
            if len(p)>=3 and len(p)%2 and (A[p[-1]]>>p[0])&1:
                C.append((S,len(p)))
            pool=range(p[0]+1,n)
        for j in pool:
            if not (S>>j)&1 and (A[p[-1]]>>j)&1:
                ext(p+[j],S|1<<j,h)
    for i in range(n):
        ext([i],1<<i,True); ext([i],1<<i,False)
    a=[1,len(C),0,0]
    for i,(s,_) in enumerate(C):
        for j in range(i+1,len(C)):
            t=C[j][0]
            if s&t: continue
            a[2]+=1
            for u,_ in C[j+1:]:
                if not (s|t)&u: a[3]+=1
    return H,a
```

Niche links: [two-height determinant seam](https://github.com/eliottcassidy2000/math/commit/a1e348702086e927612fc9d4927005ad6ede3421) is an analogous two-read blind spot; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates observer budget from target degree; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) keeps the primitive integer gap instead of merely detecting a difference. The peer's [joint arc incidence factorization](https://github.com/eliottcassidy2000/each-problem/commit/c73302dc080414bf2ed8acc39566768eb991802b) poses a finer observer; this two-point score-preserving counterexample shows that even adding a second scalar to the Hamilton count cannot read odd-cycle packing. No Chan–Pak unrestricted coverage follows.
