# Rotation 479 — S75: exact adaptive four-read Hamilton observer

Historical source: [S75 substantive commit](https://github.com/eliottcassidy2000/math/commit/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b), with [checkpoint](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a). It conjectures the precise level-two coefficient from orders 3–5 and separately repairs rim-hook removal via beta numbers. This extends [rotation 477's fixed observation law](https://github.com/eliottcassidy2000/each-problem/commit/9396ce69dcff7197f106f7939a06140765b9e439) to an adaptive, exact finite budget.

## Result

Let T be a uniform labeled tournament on n>=5 vertices, H its directed Hamilton-path count, P=H/(n!/2^(n-1)), and c=2/(n(n-1)). For r=2,3,4 distinct edge readings, the maximum explained variance Var(E[P | transcript])/c² is respectively **1,5,10** with adaptive readings, and **1,3,6** with fixed readings. At n=4 the adaptive values are 1,5,9. These are full P, not just the quadratic projection. The 4-read certificate below is finite but covers every n.

For a path forest F with k edges, the normalized Fourier coefficient is zero unless every nontrivial component has even edge length; otherwise it is (2^b/(n)_k) times the sign-product along any orientation of its b paths. Proof: expand each ordered Hamilton path as a product of (1+x_e)/2. Any prescribed selected edge set must be a linear forest. Contract b nontrivial paths and orient them; reversing an odd-edge path cancels its two contributions. Otherwise all 2^b choices agree and the contracted blocks permute in (n-k)! ways. In particular disjoint edge-pairs vanish at **every order**, not just small samples. An adjacent pair coefficient has magnitude c, or unnormalized (n-2)!/2^(n-2), as S75 conjectures.

At each predictable query e=(u,v), the unrevealed sign remains uniform and independent. If s_i is the partial signed outscore, the conditional-mean increment divided by c is x_e(a+b/D), where a=-(s_u-s_v), D=(n-2)(n-3). For the first three reads b=0. At the fourth, b is the signed coefficient of the whole four-edge set: ±1 for a four-edge path, ±2 for two two-edge paths; zero otherwise. This follows directly by conditioning the Fourier expansion, even with adaptivity: a leaf is exactly a subcube. Squared martingale increments add in expectation.

Two reads: |a|<=1, attained by adjacent edges. Three: |a|<=2; after adjacent second edge, either the common endpoint has score ±2 (read a fresh edge there), or the two other endpoints have opposite scores ±1 (read between them). Thus 1+4=5, and no policy can beat this since an unseen edge can touch at most one endpoint of each already-read edge. Fixed reads: Fourier orthogonality gives the number of adjacent edge-pairs plus b²/D² for four reads. A four-edge star achieves six; any other set has at most five adjacent pairs (a pairwise intersecting family of four distinct two-subsets is a star), and 4/D²<1 for n>=5. A fixed three-edge star gives three.

## Four-read certificate

Up to relabeling at most eight vertices can participate in any four-read branch; at each partial state it suffices to offer all exposed vertices and at most two fresh vertices. Therefore the n=8 bank is exhaustive for every n>=8, with D varying but no new isomorphism state. Below, polynomials in z=1/D store the exact conditional energy multiplied by 2^(h-1) when h reads remain. Compare coefficient triples lexicographically for n>=8; the replay verifies every comparison is valid throughout 0<z<=1/30 by the strict triangle bound on the first differing coefficient. For smaller n evaluate at the actual z. After first fixed edge (its sign can be fixed by global converse), h=3. Outputs (scaled by 4) for n=4,5,6,7: 36,40,40,40; n=8 symbolic (40,0,0). Thus no quartic gain survives optimal four-read policy.

```python
from functools import lru_cache
from fractions import Fraction
from itertools import combinations
def audit(n):
    E=list(combinations(range(n),2)); D=(n-2)*(n-3)
    def inc(mask,pos,i):
        s=[0]*n; G=[[] for _ in s]
        for j,(u,v) in enumerate(E):
            if mask>>j&1:
                x=1 if pos>>j&1 else -1
                s[u]+=x; s[v]-=x
                G[u].append((v,x));G[v].append((u,-x))
        u,v=E[i]; a=s[v]-s[u]; b=0
        if mask.bit_count()==3:
            G[u].append((v,1));G[v].append((u,-1))
            if max(map(len,G))<=2:
                seen=set();w=1;ok=True
                for j in range(n):
                    if len(G[j])!=1 or j in seen: continue
                    cur=j;prev=-1;L=0;sg=1
                    while True:
                        seen.add(cur)
                        nxt=[(v,x) for v,x in G[cur] if v!=prev]
                        if not nxt: break
                        v,x=nxt[0];sg*=x;L+=1;prev,cur=cur,v
                    if L%2:ok=False;break
                    w*=2*sg
                if ok and all(not G[j] or j in seen for j in range(n)): b=w//2
        return a,b
    def better(x,y):
        if y is None:return True
        if n<8:
            return sum(Fraction(x[j]-y[j],D**j) for j in range(3))>0
        d=[a-b for a,b in zip(x,y)]
        if not any(d):return False
        j=next(k for k in range(3) if d[k])
        assert abs(d[j])>sum(Fraction(abs(d[k]),30**(k-j)) for k in range(j+1,3))
        return d[j]>0
    @lru_cache(None)
    def F(mask,pos,h):
        if not h:return (0,0,0)
        best=None
        for i in range(len(E)):
            if mask>>i&1:continue
            a,b=inc(mask,pos,i);m=mask|1<<i
            x=F(m,pos,h-1);y=F(m,pos|1<<i,h-1)
            z=tuple(2**(h-1)*v+x[j]+y[j] for j,v in enumerate((a*a,2*a*b,b*b)))
            if better(z,best):best=z
        return best
    c=F(1,1,3)
    return c if n==8 else sum(Fraction(c[j],D**j) for j in range(3))
assert [audit(n) for n in range(4,9)]==[36,40,40,40,(40,0,0)]
```

Independent exact JS replay checked 1,459 n=8 nonterminal states and 30,515 unequal lexicographic comparisons; smallest strict margin in the comparison bound exceeded 0.86. The integer fixed-n banks use 51,163,393,801 states.

## Connections and boundary

* [S75 beta-number rim-hook repair](https://github.com/eliottcassidy2000/math/commit/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b): retain individual movable endpoints; state contraction is valid only after tracking signs and occupancy.
* [Named mixed directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): wedge contraction reads a mixed product only when the two signs are jointly available. Adaptive selection makes this readable even if the earlier signs cancel at the original root.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): the filtration is literal predictable query time, not an unconditional factorization.
* Peer [degree-six theta non-spectrality](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) likewise retains marked endpoint products; the adaptive improvement already starts at degree two. This is not an adaptive positive-density observation theorem; growing-budget policies and the full t=1 high-degree tail are open.

No Chan–Pak or Gilbreath proof is claimed.
