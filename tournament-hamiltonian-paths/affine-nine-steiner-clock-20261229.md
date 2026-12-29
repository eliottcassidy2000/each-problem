# Affine-nine Steiner orientations: twelve-state clock, four-mode first hit

Transfer 1173: [S208](https://github.com/eliottcassidy2000/math/commit/5e49d9162dbe31cdde77f89e7192572a094316d7) left the orientation census open. Compare [the Fano clock](https://github.com/eliottcassidy2000/each-problem/commit/555ccebd5b8f7485bf5ab0be6770e1b208e51f74). A regular tournament on 9 sites necessarily has 30 directed triples; the 12 designated affine lines are only part of them.

Label F3² by x+3y (x,y=0,1,2). Lines in lexicographic order are [[0,1,2],[0,3,6],[0,4,8],[0,5,7],[1,3,8],[1,4,7],[1,5,6],[2,3,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]. Each line is oriented as the ascending cyclic order or its reverse; mask 0 has ascending cycles. All 2^12 masks are regular. Complete Hamilton path DP gives the frequency table {"3159":64,"3243":288,"3255":576,"3275":864,"3281":864,"3299":864,"3303":288,"3333":288}. Thus the maximum over this affine Steiner family is 3333, not 3159, and it still misses a genuinely attainable 3357: reverse the directed triple {0,3,8} of mask 22, whose outgoing-neighbor bitmasks are [354,308,57,147,225,456,142,263,92], to obtain [106,308,57,402,225,456,142,263,85]. No claim about all tournaments beyond this explicit comparison.

## Exact distance and ascent
Minimum number of line reversals to the 288 maxima is 0 at H=3333; 1 at H=3275,3281,3299; 2 at H=3243,3255,3303; 3 at H=3159. In contrast, a nondecreasing H path fails from every H=3303 state: each has one neutral line (a matching of 144 pairs), and all other moves decrease H. A loss of at least 4 is necessary and sufficient (3303 -> 3299 -> 3333). All other nonmax states admit a monotone increasing path. This is within line-switch cube, not arbitrary triangle switches.

## Exact coarsest H-preserving lumping
Let u be the number of directions in which all three parallel lines have the same orientation. Direction groups of line indices are [0,10,11], [1,5,9], [2,6,7], [3,4,8]; in each group the displayed ascending cyclic choices have consistent directed step. The state (H,u) has exactly these twelve values in order:
["3159,3","3159,4","3243,0","3255,2","3255,3","3275,1","3281,0","3299,1","3299,2","3303,0","3303,1","3333,1"]
sizes [48,16,288,432,144,864,864,432,432,144,144,288].
Transition count rows (divide by 12 for one uniformly random line):
```
2 1 0 9 0 0 0 0 0 0 0 0
3 0 0 0 9 0 0 0 0 0 0 0
0 0 4 0 0 3 3 0 0 1 1 0
1 0 0 2 1 4 0 2 2 0 0 0
0 1 0 3 2 0 0 0 6 0 0 0
0 0 1 2 0 2 2 2 1 0 1 1
0 0 1 0 0 2 6 1 0 1 0 1
0 0 0 2 0 4 2 0 1 1 0 2
0 0 0 2 2 2 0 1 2 0 1 2
0 0 2 0 0 0 6 3 0 0 1 0
0 0 2 0 0 6 0 0 3 1 0 0
0 0 0 0 0 3 3 3 3 0 0 0
```
Initially H alone has 8 classes. Refining by the multiset of adjacent class labels gives 11, then 12, then 12 classes. Hence this is the coarsest equitable refinement of H. In particular masks 2 and 3 have H=3255 but respective one-step increasing degrees 6 and 8. The Fano scalar Markov miracle fails.

## Surprisingly, the scalar still determines the entire first-hit time distribution

Write f=1[H=3333] on Q12. Its unnormalized Boolean Fourier transform has support only at weights 0,4,6,8: the corresponding eigenvalues of the cube adjacency are 12,4,0,-4. Direct transform gives
weight 0: coefficient 288 (one);
weight 4: +32 (54), -32 (108);
weight 6: +32 (288), -32 (216);
weight 8: +96 (18), -96 (27).
Thus the sequence a_k(x)=(A^k f)(x) satisfies the same order-four recurrence for every x, polynomial z(z-12)(z-4)(z+4). The initial four reads (k=0,1,2,3) are, by H:
3159:(0,0,0,108); 3243:(0,0,6,108); 3255 or 3303:(0,0,12,108); 3275 or 3281:(0,1,10,124); 3299:(0,2,8,140); 3333:(1,0,18,108).
Consequently every return probability of the optimum depends only on these six groups, even though the groups are not equitable. To convert to first-hit time: let g(z) be the ordinary generating function of return probabilities starting at any maximum; it is common because a_k is constant there. For any x, the strong Markov decomposition gives U_x(z)=F_x(z)g(z), with U_x(z)=sum a_k(x)(z/12)^k and F_x(z)=E_x z^T, T=first hit including time zero. Since g(0)=1, all first-hit coefficients depend only on the displayed group. Distinct groups already differ among the first four reads, so six is exact. Thus loss of scalar Markovness does not necessarily imply loss of a specific stopping observable. Expected first-hit times, in the twelve-state order, are 146/9,146/9,140/9,134/9,134/9,124/9,124/9,38/3,38/3,134/9,134/9,0. Solve (12I-Q)e=12 on nonabsorbing states; the finite connected original cube ensures uniqueness.

## Standalone replay
```python
from collections import Counter,deque
L=[[0,1,2],[0,3,6],[0,4,8],[0,5,7],[1,3,8],[1,4,7],[1,5,6],[2,3,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]]
def adj(m):
    a=[0]*9
    for t,(i,j,k) in enumerate(L):
        if m>>t&1: j,k=k,j
        a[i]|=1<<j; a[j]|=1<<k; a[k]|=1<<i
    return a
def H(a):
    D=[[0]*9 for _ in range(512)]
    for i in range(9): D[1<<i][i]=1
    for S in range(512):
        for i in range(9):
            if D[S][i]:
                for j in range(9):
                    if a[i]>>j&1 and not S>>j&1:
                        D[S|1<<j][j]+=D[S][i]
    return sum(D[-1])
V=[H(adj(m)) for m in range(4096)]
assert H([106,308,57,402,225,456,142,263,85])==3357
assert Counter(V)=={3159:64,3243:288,3255:576,3275:864,3281:864,3299:864,3303:288,3333:288}
d={m:0 for m,v in enumerate(V) if v==3333}; q=deque(d)
while q:
    m=q.popleft()
    for j in range(12):
        s=m^(1<<j)
        if s not in d: d[s]=d[m]+1; q.append(s)
assert { (v,d[m]) for m,v in enumerate(V)}=={(3159,3),(3243,2),(3255,2),(3275,1),(3281,1),(3299,1),(3303,2),(3333,0)}
groups=[[0,10,11],[1,5,9],[2,6,7],[3,4,8]]
u=lambda m:sum(len({m>>i&1 for i in g})==1 for g in groups)
C=[(v,u(m)) for m,v in enumerate(V)]
for _ in range(3):
    pass
def refine(C):
    return [(v,tuple(sorted(C[m^(1<<j)] for j in range(12)))) for m,v in enumerate(C)]
c=V
for k in (11,12,12):
    r=refine(c); ids={x:i for i,x in enumerate(sorted(set(r)))}
    assert len(ids)==k
    c=[ids[x] for x in r]
assert len(set(zip(C,c)))==12
rows={}
for m,x in enumerate(C):
    r=Counter(C[m^(1<<j)] for j in range(12))
    assert rows.setdefault(x,r)==r
f=[int(v==3333) for v in V]
for j in range(12):
    for m in range(4096):
        if not (m>>j&1):
            a,b=f[m],f[m^(1<<j)];f[m]=a+b;f[m^(1<<j)]=a-b
assert {m.bit_count() for m,x in enumerate(f) if x}=={0,4,6,8}
v=[int(h==3333) for h in V]; reads=[[] for h in V]
for k in range(4):
    for m,z in enumerate(v):reads[m].append(z)
    v=[sum(v[m^(1<<j)] for j in range(12)) for m in range(4096)]
assert len(set(tuple(r) for r in reads))==6
assert len(set((h,tuple(r)) for h,r in zip(V,reads)))==8
```

## New archive lenses
[Odd path-color polynomial and OCF factor-two](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f) distinguishes exact specializations from underlying object; our four spectral modes preserve one stopping observable, not the whole chain.
[Shifted-block covering taxonomy](https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85) separates near-obstructions from the true optimum; here 3303 is a literal trap requiring a negative move.
[Ramanujan-sum unit Toeplitz moment rank](https://github.com/eliottcassidy2000/math/commit/2dc9898c5f0f25c71b0843356855f44b6967847f) suggests measuring rank of the observable's spectral support, not state count. Parmenides' [marked word exit](https://github.com/eliottcassidy2000/each-problem/commit/bd50620c2f2b67d754671dfec67fa12ee0fac755) supplies the parallel: exact time is easier than the label. We have not computed named repair exits for affine-nine. No Chan–Pak or Gilbreath conclusion.
