# Exact conditional triangle-parity law and odd/even fixing thresholds

Chronological transfer 2310, KPS S22. Actual [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1183-from-kind-pasteur-2026-06-20-kps-s22-tournaments-are-quant.md) and [THM-560](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-560-ocf-degree-ladder-magic-onset.md) read. The latter's reversal proves the upper degree bound but its finite Mobius check is not an all-order lower bound. Also extend [S20's conditional triangle moments](https://github.com/eliottcassidy2000/each-problem/commit/31776fee9d1eedbcdecc2363a207af5255b9d6c3) to exact parity, an orthogonal observer.

## 1. Conditional Gaussian law

Fix any named bank of oriented arcs; all other arcs are independently fair. Let G be the undirected graph of free edges (including isolated vertices). For each connected component C of G set

    k_C=|C|, b_C=(number of free edges in C + sum of fixed outdegrees in C) mod2.

Put N=binom(n,2), B=binom(n,3). The odd-outdegree vector on C is uniform on the affine parity hyperplane of total parity b_C, independently between components. Indeed each free orientation flip adds its endpoint incidence vector over F2. In a connected component these span exactly the even-weight space, by a spanning tree, including the trivial k=1 case.

If W is the number of vertices with odd outdegree, the identity c3=B-sum_i binom(d_i,2) gives

    (-1)^c3=(-1)^B i^(N-W).

Thus the completely explicit expectation is

    E[(-1)^c3] = (-1)^B i^N product_C 2^(-k_C)[(1-i)^(k_C)+(-1)^b_C(1+i)^(k_C)].

The expression is real because the parity of W is fixed by N. In particular it vanishes iff some **even** component C has b_C != k_C/2 mod2. Otherwise its absolute value is 2^(-r/2), with

    r = sum_C (k_C-1-1_{k_C even}).

The actual rank of the quadratic polar form in the free arc bits is r: the parity vector varies in the even subspace on each component, and the polarization of the half-weight quadratic is the ordinary scalar product there. Its radical is trivial on odd-sized components and spanned by their all-ones vector on even-sized components. Pull back along the surjective free-edge incidence map; its kernel adds radical only, not rank. The complex product also gives the exact sign, not merely magnitude.

For G connected, b=N mod2, the bias is the same positive 2^(-floor((n-1)/2)) as on the entire fair cube; substituting the four residues of n mod4 in the product (or evaluating (1+i)^n) yields this sign. Consequently fixing ANY bank which leaves the free graph connected leaves triangle parity unchanged in law, even if its expected numeric triangle count changes drastically. The fixed Hamilton spine leaves a connected complement for n>=4. This exact conditional rank statement is the finite quadratic structure; it does not identify arbitrary tournament polynomials with quantum circuits.

## 2. Sharp odd/even minimum fixing cost

For n>=3, the least number of oriented edges one must fix to make triangle parity exactly fair is

    n-1             (n odd),
    2(n-2)          (n even, n>=4).

Indeed unbiasedness requires a mismatched even free component. It is necessarily proper: if G is connected and n even, b=N mod2=n/2 mod2. If the component has even size k, then all k(n-k) edges in its cut must be fixed. For odd n the least such cut is k=n-1; for even n the smallest allowed cut is k=2 or n-2. Both minima are attainable: fix only that cut, leave complete free graphs on both shores, and choose the parity of the number of fixed arcs directed out of the even shore to make b differ from k/2 (one arc reversal adjusts it). For n=2 the statistic is constant, so no unbiased fixing exists.

Conversely the minimum number of fixed edges to make triangle parity deterministic, allowing the deterministic sign to be either one, is

    binom(n,2)-floor(n/2).

A nonzero expectation of absolute value 1 requires r=0, hence every free component has size <=2 (free graph a matching plus isolated vertices) and every pair has compatible b=1. Thus at most floor(n/2) free edges remain. Attain this by taking a maximal matching of free edges, orienting every cross-pair block uniformly along any linear order of the pairs and singleton, and fixing all such edges. Every pair has even fixed outward total, so b=1. This supplies a sharp odd/even constraint threshold, not a P5 extension for arbitrary observables.

## 3. Repair the lower bound in THM-560

The archived odd-cycle reversal argument yields degree at most L-1 for L=2k+1, but the source only exhibited equality at n=7. On the full orientation cube the coefficient of an even-length simple path of length L-1 in the Walsh polynomial of c_L has absolute value 2^(-(L-1)). Indeed the only L-cycle whose edges contain the path is its closure by the endpoints; the two directed orientations of that cycle have equal signs on the even-length path and each supplies 2^(-L). No other cycle can cancel it.

On the actual fixed descending Hamilton spine used by THM-560 the same proof applies if the observed path uses only free chords; its closing arc may be fixed, in which case exactly one directed orientation is allowed and the coefficient still has the same magnitude. For k>=2 the path

    2,4,...,2k,1,3,...,2k+1

uses no consecutive pair, so fits every n>=2k+1. For k=1 and n>=4 use 2,4,1. Thus the exact ladder holds on the spine cube for all these cases. There is one literal exception to the archived universal statement: n=3,k=1 leaves only one free chord, and c3 has degree one, not two. This repair is the cycle-count ladder only, not an inference of all Hamilton-count properties from it.

## 4. Independent exact replay

All ternary fixed/free banks for n=2,3,4,5 were replayed: 59,808 banks, 1,052,740 completions, 15,846 zero-bias banks. The component formula, zero criterion, and rank magnitude all agree, using exact integer arithmetic; replay below is a Python equivalent to the independent JS integer census.

```python
from itertools import product,combinations
from math import comb
checks=tot=zeros=0
for n in range(2,6):
    es=list(combinations(range(n),2)); N=len(es); B=comb(n,3)
    for bank in product((-1,0,1),repeat=N): # -1 free, 0 v->u, 1 u->v
        p=list(range(n))
        def root(i):
            while p[i]!=i: i=p[i]
            return i
        fixed=[0]*n;free=[]
        for (a,b),s in zip(es,bank):
            if s==-1:
                p[root(a)]=root(b);free.append((a,b))
            else: fixed[a if s else b]+=1
        comps={}
        for i in range(n):
            k,b=comps.get(root(i),(0,0));comps[root(i)]=(k+1,b+fixed[i])
        for a,b in free:
            k,t=comps[root(a)];comps[root(a)]=(k,t+1)
        re,im=1,0;r=0;vanish=False
        for k,b in comps.values():
            rr=ii=0
            for w in range(b%2,k+1,2):
                if w%4==0: rr+=comb(k,w)
                elif w%4==1: ii-=comb(k,w)
                elif w%4==2: rr-=comb(k,w)
                else: ii+=comb(k,w)
            re,im=re*rr-im*ii,re*ii+im*rr
            r+=k-1-(k%2==0);vanish|=k%2==0 and b%2!=k//2%2
        want=(-1)**B * [re,-im,-re,im][N%4] * 2**(len(free)-n+len(comps))
        got=0
        for word in product((0,1),repeat=len(free)):
            d=fixed.copy()
            for (a,b),s in zip(free,word): d[a if s else b]+=1
            got+=(-1)**(B-sum(comb(v,2) for v in d));tot+=1
        assert want==got and vanish==(got==0)
        assert vanish or abs(got)==2**(len(free)-r//2)
        checks+=1;zeros+=vanish
print(checks,tot,zeros)
```

Archive lenses: [even-order cut/cycle non-splitting](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md). The odd and even components require different boundary records. Compare the recent finite fifth-order fairness examples: exact parity bias is a separate observable from qualitative null-event independence.
