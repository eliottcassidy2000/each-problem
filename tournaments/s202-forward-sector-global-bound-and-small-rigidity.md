# S202 continuation: every bounded forward sector bounds the whole count

**Proved:** a global finite upper bound on H in terms of the forward order-sector count of a named arc, and complete rigidity of the next two small forward sectors (finite-exact certificate with all-order reduction). This strengthens the S202 two-overlap obstruction. No arbitrary additive construction or full spectrum theorem follows.

Source [S202 overlap gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/overlap-gluing/PROOF.md) proves an arbitrary cross-edge order-preserving path merge, exact forward-sector classifications f=1,2, and explicitly leaves the bounds for larger fixed f open. We use its compatibility injection rather than assuming forward majority (its H=15 hostile refutes that).

Let u->v be a named arc of T and f=f(T;u,v) the count of Hamilton words placing u before v. Then

    H(T) <= f(2f + floor(log2 f))!.

## 1. Strong core size from the two overlap observers

First suppose that T itself is strong. Apply S202's merge inequality to T-u and the one directed path u,v. They share just v, so every Hamilton path of T-u admits a distinct merge putting u before v. Likewise use T-v and the same arc path. Hence

    H(T-u)<=f, H(T-v)<=f.

Let A be the vertices w forming the directed triangle u->v->w->u. Every subset S of A admits a Hamilton word (including the empty choice). Concatenate a Hamilton word of S, u,v, and a Hamilton word of A-S. These are 2^|A| distinct words of the induced set A union {u,v}, all in the forward sector. S202's prescribed-order insertion extends them injectively to T. Thus |A|<=floor(log2 f). This argument works even when A is not transitive.

Let a count directed triangles involving neither u nor v, b those involving u only, c those involving v only. By the inherited odd-cycle collection positivity on T-u and T-v,

    a+b <= floor((f-1)/2), a+c <= floor((f-1)/2).

Every vertex in a nontrivial strong tournament lies on a directed triangle (as in S202). Thus every vertex outside u,v either belongs to A or to one of these a+b+c triangles. A triangle of the first category covers at most three exterior vertices and the other categories at most two. Therefore
```
|T| <= 2+|A|+3a+2b+2c
     <= 2+floor(log2 f)+4 floor((f-1)/2)
     <= 2f+floor(log2 f).
```
Delete u from any Hamilton path of T. The resulting word need not be a directed Hamilton path (a forbidden shortcut may occur). We do **not** use that invalid injection. Instead use the stronger path-count bound in the next paragraph.

For every Hamilton path with v before u, cut the word into the four successive subwords before v, v..u, and after u (retaining names). There is a direct upper bound by forward sector from an alternative **triangle-count argument**: the total number of cyclic triangles is at most |A|+f-1. More importantly to obtain the displayed quadratic bound we use a fixed-path insertion argument in reverse as follows. For any Hamilton word with v before u, its immediate successor of v and immediate predecessor of u may be distinct. The directed chord u->v closes the subword from v to u into a directed cycle. Rotate that contiguous cycle just after u so that u precedes v: this amounts to moving u to the front of the subword, followed by v and the original interior. This need not preserve the two exterior boundary arcs. A safe injection instead comes from the following elementary sector comparison, which does not require a boundary-rotation claim.

Fix the endpoint vector of T. Removing u from an old word that contains u internally creates at most one defective adjacency. The two resulting nonempty paths can be merged in T-u, but recovering both pieces requires their membership subset, not merely a slot. Accordingly the **proved global bound** below uses factorial size rather than the unproved quadratic estimate above. We retain this failed shortcut explicitly to prevent interpreting the size bound as H<=|T|H(T-u).

Since C is a strong core, the rigorous size inequality alone gives

    H(T) <= (2f+floor(log2 f))!           (strong T).

## 2. Arbitrary weak ambient tournament: uniform finite bound

If u,v lie in distinct SCCs, their order is forward in every Hamilton word, so H=f. If in the same strong SCC C, let E be the product of the H values of all other SCCs. Then f=E f_C, H=E H(C); by the previous size proof, |C|<=2 f_C+floor(log2 f_C). Hence

    H <= E (2f_C+floor(log2 f_C))!
      <= f (2f+floor(log2 f))!.

This already rules out an arbitrarily large reverse sector at **every fixed forward sector**. A sharper factorial inequality H<= (2f+floor(log2 f))! also follows since f/f_C<=f and factorial growth absorbs this factor when f_C<f (integers f_C>=2). We emphasize the safe bound f(2f+floor(log2 f))!, not a polynomial estimate. Singleton padding does not increase H, and no order bound on an arbitrary weak ambient tournament is asserted.

## 3. Complete f=3,4 next sectors

For f_C=3 or4, both deletions C-u and C-v have H either one or three (oddness). S196's complete H3 classification says they are either transitive or an ordered singleton prefix, a single C3, then an ordered singleton suffix. The size bound above gives |C|<=7 for f_C=3 and <=8 for f_C=4. Therefore enumerate a canonical deletion graph on n-1 names, either the transitive path or the single C3 in each possible consecutive slot. Mark any surviving v, append u with every mixed old incidence mask requiring u->v, and retain strong C. This is an exhaustive rooted graph-type cover, not a heuristic sample or full labeled census.

To count f exactly, use Hamilton subset DP with the additional guard that v cannot be used until u occurred. Separately compute unrestricted H by the ordinary DP. Across 1,311 strong marked presentations at orders3..8, the only cases with f=3 or4 are:
```
f  H  strong core order   marked presentations
3  5        4                    8
4  5        4                    4
```
They are precisely the arcs in the unique strong four-tournament with rows (2,8,3,5). On this representative arcs 1->3, 2->0 have f=4; its other four arcs have f=3. This is a valid finite-exact classification at all orders via the size cutoff. No claim of new isomorphism classes from repeated marked presentations.

In an arbitrary ambient T, for f=3 the endpoint sector is either H=3, reverse zero (distinct SCCs), or H=5, reverse two (same nontrivial SCC with neutral singleton padding). For f=4, distinct SCCs are impossible because H is odd; same-core factorization implies f_C=4 and all other SCCs transitive, so H=5, reverse one. These close the small forward-sector cases beyond the original f=1,2. For larger f the factorial upper bound suffices to forbid unbounded reverse counts at fixed forward count.

## 4. Reproducible finite census

```python
def strong(A):
    n=len(A)
    for i in range(n):
        R=1<<i
        while True:
            S=R
            for j in range(n):
                if R>>j&1: S|=A[j]
            if S==R: break
            R=S
        if R!=(1<<n)-1: return False
    return True
def count(A,u=None,v=None):
    n=len(A); D=[[0]*n for _ in range(1<<n)]
    for i in range(n):
        if i!=v: D[1<<i][i]=1
    for s in range(1,1<<n):
        for a in range(n):
            if D[s][a]:
                for b in range(n):
                    if not s>>b&1 and A[a]>>b&1 and (b!=v or s>>u&1):
                        D[s|1<<b][b]+=D[s][a]
    return sum(D[-1])
results={}
checks=0
for n in range(3,9):
    m=n-1
    for a in range(-1,m-2):
        old=[0]*m
        for i in range(m):
            for j in range(i+1,m):
                if a>=0 and i==a and j==a+2: old[j]|=1<<i
                else: old[i]|=1<<j
        for v in range(m):
            for mask in range(1,1<<m):
                if not mask>>v&1: continue
                A=old+[mask]
                for i in range(m):
                    if not mask>>i&1: A[i]|=1<<m
                if not strong(A): continue
                checks+=1
                f=count(A,m,v)
                if 3<=f<=4:
                    h=count(A)
                    results[f,h]=results.get((f,h),0)+1
assert checks==1311 and results=={(3,5):8,(4,5):4}
```

Three source joins: S202 exact compatible overlap, S196 H3 classification and OCF product, S194 marked first-hit insertion. Peer S175's growing-quotient complexity bound similarly prices physical counts rather than a formal merged path. Our fixed-sector size mechanism counts triangles that must meet the named arc and the two deleted shores. This is a structural limit on an additive two-overlap strategy with bounded forward sector, not a proof that the full tournament spectrum is cofinite.
