# Two exterior targets: exact forest cutoff and approximate matching at large buffer

Let A be a finite 3-AP-free set of integers, x<y=x+d outside and to its right. Put U=x-A and H=min U, and assume H>d. Thus a progression with both exterior targets would need old offset d, which is absent. On U, the blocker graph has directed edges from u to (u-delta)/2 when that is an integer in U, for delta=0 or d. The two candidates can be inserted after deleting exactly the minimum vertex cover tau of this graph. Write nu for maximum matching size. The [odd-gap forest theorem](https://github.com/eliottcassidy2000/each-problem) uses the parity of the permitted label at each source.

**New cutoff.** Under the buffer H>d, all such blocker graphs are forests when v_2(d)<=1. For every d divisible by four, induced ten-cycles occur with arbitrarily large H/d. At any d the exact cover cost obeys
```
nu <= tau <= nu + log2(1+d/(2H)) |E_d|,
```
where E_d is the named set of blocker edges for the farther target. In particular (1-2 log2(1+d/(2H)))tau<=nu. These conclusions concern two named candidates; they do not force applications to a positive fraction of actual extremizer seams.

## The valuation-one forest

For d odd, each offset has at most one outgoing edge, since only one label has matching parity. Offsets strictly decrease along edges, so there is no undirected cycle.

Now let d=2r with r odd. Odd vertices have no outgoing edges; any can have zero, one, or two even parents. Ignore odd leaves and replace every degree-two odd vertex w by a horizontal edge between its parents 2w and 2w+d. These parent pairs form a matching: a shared parent of two horizontal edges would produce three offsets in U at common difference d. The parents each have at most one even child. Their candidate even children are respectively w-r and w+r, neither of which can be present together with w and the other child, because they form an AP. Hence a horizontal pair has at most one outgoing edge to an even child. Contract each horizontal pair; an unpaired even vertex likewise has outdegree at most one. If a pair's minimum is p, each outgoing endpoint is at most (p+d)/2<p. Thus the minimum offset strictly decreases along directed edges after the contractions; loops and directed cycles are impossible. An undirected multigraph with an acyclic outdegree-one orientation is a forest (an undirected cycle would use all its vertices' outgoing slots). Undo the matching contractions, restore the odd subdivisions and reattach the ignored leaves. This preserves forestness. In these cases tau=nu by the bipartite matching-cover identity.

## Literal cycle once four divides the gap

Use d=4 and, for integer z>32, the following offsets listed in cyclic order:
```
z, 2z, 4z, 8z+4, 4z+2, 2z+1, 4z+6, 8z+16, 4z+8, 2z+4.
```
Coefficient rows for z,2z,4z,8z have intercepts {0}, {0,1,4}, {0,2,6,8}, {4,16}. None contains a three-term AP. Across coefficient rows a nonconstant 3-AP is impossible: three powers of two cannot form a nonconstant 3-AP, and the intercept contribution to a three-term relation has magnitude at most 32<z. To check the blocker graph compare each u to 2w and 2w+4. Only adjacent coefficient rows can contribute, and checking the four intercept lists gives precisely the cycle displayed, no extra edges. Take x greater than all the offsets, so A=x-U consists of positive old sites, and take y=x+4. Scaling all offsets and d by the same factor proves the assertion for every d divisible by four. The ratio H/d=z/4 is unbounded.

## One random log phase gives the matching approximation

Color u by floor(log2 u+theta) modulo two, with theta uniform on [0,1). Every label-zero edge crosses colors because its endpoints differ by a factor two. For a label-d edge with low endpoint v>=H the high endpoint is 2v+d, so its log separation is 1+log2(1+d/(2v)), between 1 and 2. It is monochromatic with probability log2(1+d/(2v))<=log2(1+d/(2H)). Some theta therefore has at most the claimed number of monochromatic edges. Remove all such edges, take a minimum cover of the resulting bipartite graph (size at most nu), and add one endpoint per removed edge. Finally each vertex meets at most two edges with the same label d, so |E_d|<=2tau.

This makes large-buffer matching estimates stable beyond the forest regime, but neither compares r_3 at powers nor supplies either signed mean in the fixed-length asymptotic problem.
