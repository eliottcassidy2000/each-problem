# S18d transfer: exact small-order blueself census via centralizer parity constraints

Historical source [kind-pasteur S18d](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e) conjectured from orders 4,6 that an even-order global Hamilton maximizer is blueself. The exact [order-eight unrestricted maximum](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) is 661. This pass supplies a direct complete blueself census through 12 and explicit strictly better non-blueself witnesses at 8,10,12. It also replaces a path-dependent isomorphism question by a signed quotient criterion.

## Setup and necessary endpoint score law

Use vertices 0,...,n−1 with named Hamilton path 0→1→...→n−1. Let t_ij for i<j be 0 if i→j, 1 otherwise. The path bits are zero. Grid symmetry is t_ij=t_(n−1−j,n−1−i), so reflection J(i)=n−1−i is an anti-automorphism. Flip complements all non-path bits, fixing the adjacent ones.

For a grid-symmetric T, sorted scores are symmetric about (n−1)/2 because J is reversing. Flip maps each interior score s_i to n−1−s_i, but the two endpoints to n−s_0 and n−2−s_(n−1). The old complementary endpoint pair is {n−1−s_0,n−1−s_(n−1)}. Since the *entire* complementary multiset equals the original, comparing these two changed entries after multiset cancellation forces s_0=s_(n−1)+1 (and their sum is n−1), hence n even and s_0=n/2. This avoids assuming the endpoints must remain named under an isomorphism, a gap in the early THM-022 argument.

Conversely at even n this endpoint balance is exactly sufficient for the scores to match after flip, though not for self-flip. The n−2 endpoint non-path coordinates lie in distinct grid-reflection orbits. Thus among uniform grid-symmetric tilings the exact score-compatible proportion is binom(n−2,(n−2)/2)/2^(n−2). The full isomorphism condition is much stricter.

## 1. All isomorphism witnesses can be taken in one centralizer

For a self-flip grid-symmetric tiling, take any isomorphism f:T→T'. The conjugate fJf⁻¹ is an involutory anti-automorphism of T'. Its ordinary automorphism group has odd order: a nonidentity involutive automorphism would exchange some vertex pair, reversing that arc, and Cauchy's theorem then excludes even order. The extended automorphism/anti-automorphism group of T' thus has Sylow-2 subgroups of order two. Its two reversing involutions J and fJf⁻¹ are conjugate by an element of this group; the conjugating element can be chosen ordinary, by multiplying by the source involution if necessary. Composing f with that automorphism yields an isomorphism commuting with J. Thus it is enough to enumerate the centralizer of J, size 2^m m!, m=n/2, not n! isomorphisms for each of all grid-symmetric tilings.

For each such permutation π, possible boards solve these affine GF2 equations:
- t_ij=t_(J(j),J(i)) for grid symmetry;
- t_i,i+1=0 for the named path;
- t_ij+t_(min(πi,πj),max(πi,πj)) = [|πi−πj|>1]+[πi>πj] for the isomorphism from T to its flip.

Every equality is an XOR constraint between two bits or a bit and the pinned zero. A signed union-find detects inconsistency and produces every solution by choosing the free connected-component bits. This is a complete witness-first enumeration, including cases with several isomorphisms, not a randomly sampled board census. De-duplicate the solved labeled bit masks before computing H.

## 2. Exact quotient interpretation

Write each mirror pair as P_i={i,J(i)}, i=0,...,m−1. For two distinct pairs the reversing constraint gives a 2×2 cross board determined by its two upper-row entries. Precisely one pair has a dominant endpoint beating *both* endpoints of the other pair; its mate loses to both. Orient a quotient edge from this dominant pair to the other and label the edge by the dominant endpoint (left or right). Also record the internal arc bit κ_i of each pair.

Between nonconsecutive mirror pair indices, flipping all four literal cross arcs retains the quotient direction and exchanges its dominant endpoint. Between consecutive indices the two actual path arcs remain; flipping the other two cross arcs reverses the quotient direction. These statements follow by checking the four possible upper-row bits. The path arcs also pin the dominant endpoint on those consecutive quotient edges. The internal arc flips at every pair except the central pair containing the middle path arc.

Switch each pair's endpoint labels so that its internal winner is first, and read each quotient edge by whether its dominant endpoint is this winner or the loser. A centralizer isomorphism must map the internal winner to the internal winner, so the resulting edge-colored quotient uniquely determines the board up to centralizer relabeling. Consequently blueself is equivalent to isomorphism between the original and flipped colored quotients; it is not enough to compare uncolored quotient degrees. This is a structural account of why the marked path matters.

## 3. Exact census and counterexamples to the old maximizer extrapolation

The parity-constraint solver was run for every centralizer permutation through n=12. Every consistent system in this range had free dimension zero, and the resulting solutions were distinct. We do **not** claim this rank pattern for arbitrary n.

Masks below use lexicographic unordered pairs with bit 1 meaning i→j for the witness column; blueself masks in the center column use the t convention above (bit 0 means i→j, adjacent zeros).

| n | consistent centralizer witnesses | distinct blueself named boards | maximal H among them | example maximizing t mask | other tournament H | witness mask (bit1 forward) |
|---:|---:|---:|---:|---:|---:|---:|
|4|2|2|5|18|5|—|
|6|4|4|45|2316|45|—|
|8|8|8|657|18504244|661|172374257|
|10|48|48|15565|2487198757068|15745|9967054996706|
|12|176|176|530293|5216033847783507148|531141|58055002268834676532|

At order eight the unrestricted maximum 661 is already independently established. At orders ten and twelve we only need the strictly better explicit witnesses above; their values are exact endpoint-subset DP counts, **not** asserted unrestricted maxima. Thus a global blueself maximizer is impossible at each of these orders. The order10 witness is the deletion of one point from the circulant on Z/11 with step set {10,2,8,7,6}; the order12 witness was obtained by score-preserving triangle and opposite-score single-arc reversals from a blue maximum and verified by the literal DP.

### Reproduction

The following fully specified Python-style pseudocode enumerates the exact set, with no canonicalization required:

```python
from itertools import permutations,product
def blue_masks(n):
    E=[(i,j) for i in range(n) for j in range(i+1,n)]
    ix={frozenset(e):k for k,e in enumerate(E)}
    I=lambda i,j: ix[frozenset((i,j))]
    m=n//2; pin=len(E); masks=set(); valid=0
    for p in permutations(range(m)):
        for flips in product((0,1),repeat=m):
            pi=[None]*n
            for i in range(m):
                pi[i]=n-1-p[i] if flips[i] else p[i]
                pi[n-1-i]=n-1-pi[i]
            par=list(range(pin+1)); parity=[0]*(pin+1)
            def find(a):
                if par[a]!=a:
                    b=par[a]; par[a]=find(b); parity[a]^=parity[b]
                return par[a]
            def unite(a,b,w):
                u,v=find(a),find(b)
                if u==v: return parity[a]^parity[b]==w
                par[u]=v; parity[u]=parity[a]^parity[b]^w
                return True
            if not all(unite(I(i,j),I(n-1-j,n-1-i),0)
                       for i,j in E): continue
            if not all(unite(I(i,i+1),pin,0) for i in range(n-1)): continue
            if not all(unite(I(i,j),I(pi[i],pi[j]),
                     int(abs(pi[i]-pi[j])>1)^int(pi[i]>pi[j]))
                       for i,j in E): continue
            valid+=1
            root=find(pin); pv=parity[pin]; c=0; free={}
            for i in range(pin):
                v=find(i); bit=parity[i]
                if v==root:
                    if bit^pv: c|=1<<i
                else:
                    if bit:c|=1<<i
                    free[v]=free.get(v,0)|(1<<i)
            F=list(free.values())
            for bits in product((0,1),repeat=len(F)):
                t=c
                for f,b in zip(F,bits):
                    if b:t^=f
                masks.add(t)
    return masks,valid
```

Use h[{v},v]=1 and h[S∪{w},w]+=h[S,v] for v→w to count Hamilton paths; sum h[all,v]. For the blue t masks, complement against (1<<binom(n,2))−1 to obtain forward-bit orientation.

## Three archive lenses and scope

- [S591 interval vs Paley](https://github.com/eliottcassidy2000/math/commit/a11b0e5802dd13a27304c7e1e3d004211bd9760d): geometric comparators are a restricted family even when both have regular scores; blueself is a stricter marked subclass still.
- [S424 classify forced witnesses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2817-from-klein-2026-07-24-klein-s424-new-proved-necess.md): change the search axis to enumerate possible witnesses first. Parity union-find on the centralizer permutation does exactly this.
- [S69 exact pair-overlap law](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b): keep the actual paired boundary labels, rather than an unmarked aggregate.
- [Gauss's external sealed-chart quotient](https://github.com/eliottcassidy2000/each-problem/commit/6cf160695c55619ab463c2c2c842fb6b3a49de23) identifies the dominant endpoint register and its stabilizer. Our quotient tracks the change under the named path flip, so a witness can be checked on that same marked register.

Next: prove or refute that every consistent centralizer affine system has dimension zero in every even order; and classify which quotient path reversals can preserve the signed dominant-endpoint record. No general self-converse maximizer or Hamilton extremum theorem follows.
