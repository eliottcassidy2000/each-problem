# S57 transfer 1123: optimal Hamilton path audit of all distinct bipartite labels

Source: [S57](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S57.md), [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/SYNTHESIS.md), [prime-plane frame classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/prime-plane-frames/prime_plane_frames.md), [path certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/biclique-path-counts/README.md). Read navigation, README, synthesis, prime-plane classification and audit, biclique and AP certificate. The archived nine-label case is optimal with two paths, and the prime-plane generalization only supplied the obstruction to two paths for p>=5.

**Theorem.** For every integer n>=2, the minimum number of Hamilton paths covering every named edge of K_(n,n) is floor(n/2)+1. There is an optimal family with its first floor(n/2) paths pairwise edge-disjoint and every edge used at most twice. For odd n=2r+1 there is an optimal family with overlap graph exactly the star K_(1,r), each outer path sharing exactly one edge with the central path, and all r shared physical edges form a matching. Thus maximum vertex load from repeats is one, the smallest possible. No assumption about prime n. This is a graph certificate, not an integer magic-square existence statement.

Proof. Index the two shores L_i,R_i by Z/n. Let M_d={L_i R_(i+d)}; these n perfect matchings partition edges. Two consecutive M_d,M_(d+1) form one Hamilton cycle because two-step movement along alternating matchings changes the left index by 1. Removing one specified edge makes a Hamilton path.

Odd n=2r+1: for j=1,...,r pair M_(2j-1),M_(2j) and delete L_(-j)R_j (a member of M_(2j)). These r paths are disjoint, missing the entire M_0 and the r deleted edges. The final path is

R_0,L_0,R_(-1),L_(-1),R_1,L_1,R_(-2),L_(-2),R_2,L_2,...,R_(-r),L_(-r),R_r,L_r.

It contains all M_0 and the r deleted edges, plus r connector edges L_i R_(-(i+1)) for i=0,...,r-1. Their offsets are n-2i-1=2(r-i), exactly one in each paired matching bank. None is a deleted edge (their left indices are 0,...,r-1 while the deleted edges have left indices r+1,...,2r). They form a matching, so all r overlaps are pairwise vertex-disjoint. In particular the special 3x3 two-path witness is the first case of the same construction, not a special arithmetic exception.

Even n=2r: for j=0,...,r-1 pair M_(2j),M_(2j+1) and delete L_(-j)R_j. The deleted edges are a matching, extend arbitrarily to a perfect matching, and list its edges in any order with alternating connecting edges; this gives one additional Hamilton path containing all omissions. All first paths are disjoint, all other overlaps involve the final path. Edge arithmetic gives repeated edges r for odd n, 3r-1 for even n. Any path uses 2n-1 edges, so the sharp lower bound ceil(n²/(2n-1)) = floor(n/2)+1 follows. The repeated-edge count is forced for multiplicity <=2. QED.

For prime p and a fixed affine plane of p² distinct nonzero-square labels, each frame in S57 admits this certificate. It requires all p² tests if one insists on reading every distinct label; none of the omitted occurrence issues in the decorated K4,4 arises. The lower bound is only about literal coverage, not algebraic inference of squarehood. There is no implication about integer lifting or nondegenerate magic squares.

Peer comparison: [Nemenyi's strong packing-rank minima](https://app.slack.com/archives/C0CR5PHT4LR/p1798906836057089) separates disjoint triangle banks from their first connected merger. Here r disjoint Hamilton layers plus one connector path are explicit, and in odd order their contact graph is a tree with distinct physical endpoints. This is analogous to the odd-cycle closure register, not an equality of tournament and biclique counts. 
Three archive lenses:
- [Odd prism banks resisting Hamilton decomposition](https://github.com/eliottcassidy2000/math/commit/4c4cbaf08481af5c850af64c164ae69e64fa8b72): actual cuts can obstruct layer decompositions despite degree balance; the modular matching construction supplies an explicit positive layer certificate here.
- [Antipodal slots at 23](https://github.com/eliottcassidy2000/numerology/commit/98b705ad28ec1c7690f67914653875be28501ed2): the pairs {-j,j} exhaust nonzero residues without collision, exactly the odd shore address behind the last path; this does not transfer the runner bound.
- [Variance matching versus diagonal](https://github.com/eliottcassidy2000/abstract-structures/commit/e18c8831352f15e483db4a7a2f0d970564e3c976): identical edge budget need not mean same local load; the star overlap and disjoint repeated edges retain the missing incidence register.

Exact replay, Python 3, orders 2..200, 2,706,699 edge-occurrence checks:
```python
def cover(n):
    r=n//2
    # Edge (L_i,R_j) encoded (i,j).
    paths=[]
    for i in range(r):
        a,b=(2*i+1,2*i+2) if n%2 else (2*i,2*i+1)
        j=i+1 if n%2 else i
        omit=((-j)%n,j%n)
        assert (omit[1]-omit[0])%n in (a,b)
        # The union of the two consecutive-offset matchings is a cycle.
        adj={v:[] for v in range(2*n)}
        for x in range(n):
            for d in (a,b):
                y=(x+d)%n
                if (x,y)==omit: continue
                adj[x].append(n+y); adj[n+y].append(x)
        start=next(v for v in adj if len(adj[v])==1)
        seq=[start]
        while len(seq)<2*n:
            seq.append(next(w for w in adj[seq[-1]] if len(seq)==1 or w!=seq[-2]))
        paths.append(seq)
    if n%2:
        seq=[n,0]
        for j in range(1,r+1):
            x=(-j)%n
            seq += [n+x,x,n+j,j]
    else:
        # Any matching extends to a perfect matching, then a path.
        a=[(-j)%n for j in range(r)]
        b=list(range(r))
        a+=sorted(set(range(n))-set(a))
        b+=sorted(set(range(n))-set(b))
        seq=[v for x,y in zip(a,b) for v in (x,n+y)]
    paths.append(seq)
    return paths

from collections import Counter
checks=0
for n in range(2,201):
    p=cover(n); c=Counter()
    assert len(p)==(n*n+2*n-2)//(2*n-1)==n//2+1
    for i,seq in enumerate(p):
        assert len(seq)==len(set(seq))==2*n
        for x,y in zip(seq,seq[1:]):
            assert (x<n)!=(y<n)
            e=(x,y-n) if x<n else (y,x-n)
            if i<len(p)-1: assert c[e]==0
            c[e]+=1
            checks+=1
    assert len(c)==n*n and max(c.values())==2
    assert sum(v==2 for v in c.values())==len(p)*(2*n-1)-n*n
    if n%2:
        dup={e for e,v in c.items() if v==2}
        assert len({a for a,b in dup})==len({b for a,b in dup})==n//2
        assert sorted((b-a)%n for a,b in dup)==list(range(2,n,2))
print('199 orders; edge-occurrence checks',checks)

```
