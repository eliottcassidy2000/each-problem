# Fixed-ascent Hamilton paths: exact joint moments and a tridiagonal growth law

Use the [spine-conditioned word model](https://github.com/eliottcassidy2000/each-problem/commit/bdd31171b0d660094ae60b64cd27afe0351fb47f). Condition a uniform tournament on $n\to n-1\to\cdots\to1$. Write $F_k$ for the number of directed Hamilton paths with k ascents in physical vertex labels. The underlying random board is the **same** for every factor below.

* Every fixed finite mixed moment has a rational generating function in n.
* For fixed $r,s\ge2$,
$$
\mathbb E[F_{r-1}F_{s-1}]=C_{r,s}\lambda_{r,s}^{\,n}(1+O_{r,s}(\eta^n)),\qquad C_{r,s}>0,\quad 0<\eta<1.
$$
Here $\lambda$ is the Perron root of an explicit **min(r,s)-state tridiagonal** matrix. It strictly exceeds $(r+1)(s+1)/4$, so the covariance has the same leading asymptotic as the joint moment.
* In particular $\mathbb E F_1^2$ has exponential base $(7+\sqrt5)/4$, not $9/4$. Its variance divided by squared mean grows as a positive constant times $((7+\sqrt5)/9)^n$. The fixed zero-ascent count is identically one.

## 1. Exact finite register, including seams

Each copy chooses a word in physical order 1 through n. A letter is the index of the descending run that contains the site. For each letter keep its first and most recent location or absence, together with a closed bit. Keep the immediately previous site. Only equality of these locations matters. With R letters in total over all copies there are at most $2R+1$ location tokens before coalescing.

On reading a site choose a nonclosed letter i in each copy, guessing whether this is its last use. Before updating the tokens:

* Its previous occurrence, if any, requires a downward arc to that occurrence from the new site, free of cost if it is the pinned neighbor.
* When closing i other than the first run, the first occurrence of run i−1 must already exist and not be the immediately previous site. Require an upward arc from that first occurrence to the new site. A violation rejects.
* Pool these requirements over copies. If the same old site is required in both directions, reject. Otherwise pay $1/2$ per distinct unpinned old site, once, no matter how many copies ask.

Update the tokens and accept only if all letters end closed. Every valid tuple has unique last-use guesses. All arcs are paid when reading the larger endpoint, so no forgotten arc can interact with a later arc. Equality partitions suffice. This proves the rationality assertion by a finite weighted matrix power. It applies to repeated copies and unequal run counts alike. The small tridiagonal matrix below is for the **rate**, not this exact boundary calculation.

## 2. The descending interior

First allow all word pairs, ignore all ascents and charge only their distinct descending nonspine arcs. Call this positive weight D. Once both alphabets have occurred, a word's last tokens are all distinct within that word. Between the two words they form a partial matching by equality. The two current letters always match. Let b count matches **other than the current one**. Put $a=r-1-b,\ c=s-1-b$.

The sum of weights for the next pair of letters depends for each destination count only on b. On $0\le b<\min(r,s)$ the nonzero entries of the row transfer are
$$
T_{b,b+1}=ac/4,\quad
T_{b,b}=1+(a+c)/2+b/2+b(a+c)/4,\quad
T_{b,b-1}=b+b(b-1)/4.
$$
Terms past the boundary vanish. To see this, choosing both current letters costs 1 and leaves b unchanged. With exactly one current, choosing an unmatched letter leaves b unchanged, choosing a matched one drops b by one; each costs 1/2. If neither is current the old current match becomes an extra match. Two unmatched choices raise b, one matched and one unmatched leave b fixed, and two different matched choices lower b, all at cost 1/4. **Choosing both ends of the same older match pays just 1/2** and leaves b fixed.

The row sum is $(r+1)(s+1)/4+b/4$. The matrix is irreducible with positive diagonal, so its Perron root exceeds the minimum row sum (multiply by the positive left eigenvector). At r=s=2 the matrix has rows $(2,1/4),(1,3/2)$. Compare the individual mean from the word model: $\mathbb E F_{r-1}\sim r((r+1)/2)^{n-1}$.

## 3. Why the seams do not change the root

Keep the full **labelled** matching with the current pair distinguished, considering only states reachable by words containing both full alphabets. The transfer L on those states is primitive. Any word pair realizing a given state overwrites every old token when appended from any other state, and repeating the current pair is a self-loop. A positive right eigenvector of T lifts by b to one of L. Thus L has the very same Perron root $\lambda$.

The total descending weight over length n is $\Theta(\lambda^n)$. For the lower bound prepend a fixed full-alphabet pair of words, then use L. For the upper bound the same prepending adds at most $r+s$ distinct nonspine requirements across the join and a fixed prefix cost. No internal requirement is lost. Hence it affects weight by only constant factors.

Under the probability proportional to D, failure to see both full alphabets in any specified segment of length h has probability $O(\theta^h)$ for a fixed $\theta<1$. Indeed in a block of length $\max(r,s)$ one can prescribe one fixed pair of full-alphabet words with conditional probability bounded below, uniformly over all exterior letters. Changing a letter removes or adds only a bounded number of consecutive-occurrence edges at that site and its neighbors in the affected runs. Thus the ratio of D between any two fillings of this fixed block is bounded. Expose disjoint blocks in succession. This is not an independence assumption.

Take $1\le t\le n/3$. Keep pairs seeing both alphabets in the first t and last t positions. Multiply D by $2^{-j}$ for the j **distinct** ascending seams prescribed by those end words. This gives a truncated sum $Z_{n,t}$. When the middle also sees both alphabets, every seam is legal and no descending arc can join the two ends. Hence this is exact there. Both the true weight and the surrogate are bounded by D, so
$$
|\mathbb E[F_{r-1}F_{s-1}]-Z_{n,t}|\le O(\lambda^n\theta^t).
$$
For each fixed end pair, the middle gives an entry of $L^{n-2t}$ or a nonnegative combination of entries: first read the left end, then the middle, then the prescribed right end starting at the resulting state. The seam charge depends only on the two ends. Since the Perron projector is strictly positive, its entrywise relative error is uniformly $O(\gamma^{n-2t})$ for some $\gamma<1$. Summing nonnegative terms gives
$$ Z_{n,t}/\lambda^n=C_t(1+O(\gamma^{n-2t})).$$
The $C_t$ are uniformly bounded by the descending estimate, and bounded below for large t by the block estimate and $2^{-j}\ge 2^{-(r+s-2)}$. Comparing any two truncations at fixed t and u and letting n tend to infinity gives $|C_t-C_u|\ll\theta^t+\theta^u$. Take $t=\lfloor n/3\rfloor$ to finish.

## 4. Independent finite check

At n=6 the second moment of $F_1$, mixed moment of $F_1,F_2$, and third moment of $F_1$ are respectively $3713/32,155585/1024,12611/8$. The exact token calculation and a literal census over conditioned boards agree for all three through n=6. Numbers in the register below encode equality only: code 1 is the last physical site, not the last use of each letter.

```python
from collections import defaultdict
from itertools import product
from fractions import Fraction
def run(n,R):
    # state uses 1=immediately previous site, 2,3,...=older, 0=absent
    z=tuple(((0,)*r,(0,)*r,0) for r in R)
    A={z:1}
    for h in range(n):
        B=defaultdict(int)
        for state,N in A.items():
            L=[]
            for r,(F,G,mask) in zip(R,state):
                row=[]
                for i in range(r):
                    if mask>>i&1:continue
                    for end in (0,1):
                        d=G[i] if G[i]>1 else 0
                        u=F[i-1] if end and i else 0
                        if end and i and u<=1:continue
                        f=list(F);g=list(G)
                        if not f[i]: f[i]=-1
                        g[i]=-1
                        row.append((f,g,mask|(end<<i),d,u))
                L.append(row)
            for moves in product(*L):
                down={m[3] for m in moves}-{0}
                up={m[4] for m in moves}-{0}
                if down & up: continue
                names={0:0,-1:1}
                def tag(c):return names.setdefault(c,len(names))
                new=tuple((tuple(map(tag,f)),tuple(map(tag,g)),mask) for f,g,mask,d,u in moves)
                # scale by 4^number of paths per step
                B[new]+=N<<(2*len(R)-len(down)-len(up))
        A=B
    return Fraction(sum(N for state,N in A.items() if all(mask==(1<<r)-1 for (f,g,mask),r in zip(state,R))),1<<(2*n*len(R)))
def literal(n,R):
    edges=[(i,j) for i in range(n) for j in range(i+2,n)]
    total=0
    for bits in product(range(2),repeat=len(edges)):
        E=[(i+1,i) for i in range(n-1)]+[(i,j) if b else (j,i) for (i,j),b in zip(edges,bits)]
        O=[[] for _ in range(n)]
        for u,v in E:O[u].append(v)
        C=[0]*(n+1)
        def go(u,S,r):
            if S==(1<<n)-1:C[r]+=1;return
            for v in O[u]:
                if not (S>>v)&1:go(v,S|(1<<v),r+(v>u))
        for u in range(n):go(u,1<<u,1)
        t=1
        for r in R:t*=C[r] if r<=n else 0
        total+=t
    return Fraction(total,1<<len(edges))
for R in [(2,2),(2,3),(2,2,2)]:
    for n in range(1,7):
        a=run(n,R);b=literal(n,R)
        assert a==b,(n,R,a,b)
        if n==6:print(R,a,flush=True)
```
