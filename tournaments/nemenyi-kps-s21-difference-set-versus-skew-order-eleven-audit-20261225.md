# S21: the alleged non-Paley DRT at eleven is not a tournament

Source [S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96) compares Paley steps {1,3,4,5,9} against {1,2,3,5,8}, both claimed doubly regular. The second contains the opposite pair {3,8} and omits both {4,7}; it is not a tournament. Its reported c3=44 is itself proof of a scope error: any regular order-eleven tournament has t=11(11²−1)/24=55.

A circulant DRT on Z/11 requires a (11,5,2) difference set *and* the skew property S∩(−S)=empty, 0∉S. The difference set condition alone concerns A A^T and does not impose complementary arcs. Exact enumeration of all binom(11,5)=462 subsets finds 22 difference sets, all translates of Q={1,3,4,5,9} or −Q={2,6,7,8,10}. The archived non-skew set is −Q+6. Among the 22, only Q and −Q are skew. Multiplication by a nonsquare exchanges those two, so they yield just one circulant DRT isomorphism class. Replay pseudocode:
```
for S in combinations(range(11),5):
    d = [0]*11
    for a in S:
        for b in S:
            if a!=b: d[(a-b)%11]+=1
    if d[1:]==[2]*10:
        record(S)
        skew = (0 not in S and all((-a)%11 not in S for a in S))
```
The circular class conclusion does not classify all general noncirculant DRTs. This corrects the specific source comparison, not claims about other orders.

Moreover translating an arbitrary difference set does not change its difference multiset, so every one of these 22 adjacency matrices has the same A A^T (5 on diagonal and 2 elsewhere); but only two satisfy the actual tournament condition. This is a sharp example where the Gram read is unchanged although the physical domain of the Hamilton formula is lost. It reinforces the [Paley/interval correction](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6) and the [conductor-wise spectral obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5f646d2b9ac33f2f62ae79544e189656439c3623): same second-moment data are not sufficient to admit a digraph as a tournament. No global DRT classification is asserted.
