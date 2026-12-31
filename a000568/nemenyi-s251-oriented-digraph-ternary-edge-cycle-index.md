# S251: exact ternary oriented-graph edge-orbit law

The [actual S251 archive](https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c) proposes the hierarchy from tournaments to oriented graphs to digraphs. The Hamming-space carrier is correct, but the reported oriented vertex counts and several consequences are not. Here oriented means loopless, at most one directed arc per unordered pair; a digraph may have both directions. We count actual labelled Hamming edges modulo simultaneous site permutation, NOT simple adjacency between resulting isomorphism types.

## Exact ternary cycle-index law

Let M=binom(n,2) and X={0,+,-}^M (one state per unordered pair, with +,- oriented by the numeric site order). The group S_n acts on the coordinates, and swaps +,- if the endpoints are reversed. Let g have site-cycle partition lambda=(l_1,...,l_t). On unordered pair-coordinate orbits the endpoint sign upon first return is either positive or negative. The count of positive orbits is
```
b_+(lambda)=sum_i floor((l_i-1)/2)+sum_(i<j) gcd(l_i,l_j).
```
The negative orbits are exactly the one antipodal orbit per even site cycle. This follows by cyclic distances on one site cycle and simultaneous transport on two distinct cycles. For each positive orbit the starting ternary state has three choices; for each negative orbit it is forced to state 0. Thus F(lambda)=3^b_+ is the fixed *vertex* count. Put f=m_1(lambda), h=m_2(lambda), z_lambda=product_l l^(m_l)m_l!. Then
```
V = sum_lambda F/z_lambda
D = sum_lambda 2 binom(f,2) F/z_lambda
R = sum_lambda 2 h F/z_lambda
U = (D+R)/2 = sum_lambda [binom(f,2)+h] F/z_lambda.
```
Here D is the number of oriented Hamming-edge (dart) orbits, R the number of dart orbits fixed under endpoint reversal, U the number of unoriented Hamming-edge orbits before suppressing loops or multiple adjacency.

Proof: for a fixed directed Hamming edge (x,y), the one differing coordinate must be fixed by g. It must be positive, since two distinct states must be individually fixed. Such coordinates are exactly pairs of singleton site cycles; each allows six ordered choices in place of the usual three, giving the factor 2. For a directed edge fixed by g followed by edit reversal, the differing coordinate must be a negative fixed coordinate, i.e. the two sites of a transposition. The differing states must be +,- in either order; others are fixed normally. This gives the R formula by the twisted Burnside trace argument, and endpoint reversal divides the dart orbits into fixed points and pairs.

A further exact decomposition:
```
U_add/del = sum_lambda (2/3)binom(f,2) F/z_lambda
U_reverse = sum_lambda ((1/3)binom(f,2)+h) F/z_lambda.
```
The first uses the four ordered local changes 0<-> +/-; such a dart cannot be reversed by a site relabelling because the number of arcs changes. The second uses the two ordered +/- changes and all reversal-fixed darts. The fractions are harmless when f>=2 because F then contains a factor 3.

This yields a direct marked-color interpretation of R: remove one named transposition. If mu partitions n-2, write b_+(mu) as above. Then
```
R = sum_mu 3^b_+(mu) * product_(l in mu) 3^gcd(2,l) / z_mu.
```
The factor 2 cancels the selected transposition's centralizer factor. Exterior colors are the nine ordered contact pairs to its two sites; on odd exterior cycles only three invariant contact pairs survive, while on even cycles all nine choices transport. This is a literal signed two-port observer, not factorial extrapolation.

## Exact census and leading scale

|n|V|D|R|U|U_add/del|U_reverse|
|--:|--:|--:|--:|--:|--:|--:|
|2|2|3|1|2|1|1|
|3|7|27|3|15|9|6|
|4|42|378|18|198|126|72|
|5|582|10233|165|5199|3411|1788|
|6|21480|613656|3132|308394|204552|103842|
|7|2142288|88417980|137268|44277624|29472660|14804964|
|8|575016219|31996419120|15548004|16005983562|10665473040|5340510522|

The vertex counts correct the archive's 10,66,792,25506 at n3..6. Above values use exact partition sums; independently enumerated all 3+27+729=759 labelled charts and all their Hamming darts through n4, taking literal permutation orbits, with exact agreement.

For comparison, for fully general loopless digraphs in the ordered-pair binary cube, let b_ord(lambda)=sum_i(l_i-1)+sum_(i != j)gcd(l_i,l_j). There are independent ordered arc orbits, giving V_d=sum_lambda 2^b_ord/z_lambda. A fixed dart must change a fixed ordered arc, so D_d=sum 2^b_ord f(f-1)/z_lambda; there is no reversal-fixed dart since a permutation preserving the changed coordinate cannot complement its binary entry. Thus U_d=D_d/2. This metric is different: reversing one arc of a tournament is two adjacent binary edits, through either an empty or doubly oriented cell. Do not mix Hamming distances from the three carriers.

Identity permutation dominates ternary counts asymptotically: V~3^M/n!, U~M V, U_add/del/U->2/3 and U_reverse/U->1/3. More precisely let f(g) be fixed sites and h(g) transpositions. For a single transposition F=3^(M-n+1), and it is the sole support-two type. The normalized edge deficit obeys
```
1-U/(M V) = (2n-4) 3^(-n+1) + O(n^5 3^(-2n)).
```
Indeed the deficit numerator is sum_g F(g)[M-binom(f(g),2)-h(g)]/n!. For a single transposition the bracket is 2n-4, and there are M choices. For support 3 or 4 with nonidentity and not support two, the loss M-b_+ is at least 2n-4 (directly from partitions 3,4,2+2), with O(n^4) permutations and bracket<=M. For larger support s<=n/8, moved-to-fixed contacts lose >=ceil(s/2)(n-s) bits of ternary freedom; for s>=5 this is >=(7/16)sn, enough for a geometric n^s sum beyond the support-4 scale. For s>n/8, all unordered pairs touching a moved site are either in orbits of length>=2 or negative singleton transposition coordinates forced to zero; at least half their original ternary freedom is lost, hence Omega(n²) loss beats n!. The same estimates show V/(3^M/n!)=1+M3^(-n+1)+O(n^4 3^(-2n)). Division gives the displayed weaker convenient remainder.

## Other archive scope corrections

- The unconstrained H=I(Omega,2) formula for *all* digraphs is false under the archive's odd-cycle definition: an edgeless graph on n>=2 has H=0 and I=1. The vertex-disjoint odd cycle bound floor(n/3) remains exact as a uniform upper bound in every loopless digraph, since all odd cycles have at least three sites; removing arcs cannot increase the set of directed cycles. The claimed higher degree on missing-edge charts is false.
- Self-converse means the board is isomorphic to its transpose. Failure of equality is still its logical complement; a third classification requires an extra specified condition. Nothing about the path homology beta2 claim is deduced here.
- The three state names do not identify modular orbifold points. A *literal* PSL2Z action exists on an ORDERED marked pair's three states: let S swap +,- and fix 0, R cycle 0,+,-. This is the S3 quotient (mod-2 projective reduction), not the index-24 ordered-triple action of [S248](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca). Forgetting the order of the marked pair preserves S, not the named R operation. Thus the modular connection is finite and depends on the mark.

Archive lenses: [original hierarchy](https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c), [binary cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The paired-contact twisted formula is the same kind of marked-vs-unmarked distinction as the self-converse Pfaffian centralizer ledger, not that determinant theorem. No general Hamilton spectrum, homology vanishing, or unmarked simple-edge formula follows.

## Exact partition replay
```python
from math import factorial as fac,gcd,comb
from collections import Counter
def part(n,lo=1):
    if n==0:yield ();return
    for l in range(lo,n+1):
        for tail in part(n-l,l):yield (l,)+tail
for n in range(2,9):
    V=D=R=A=B=0;N=fac(n)
    for p in part(n):
        h=Counter(p);z=1
        for l,k in h.items():z*=l**k*fac(k)
        b=sum((l-1)//2 for l in p)+sum(gcd(p[i],p[j]) for i in range(len(p)) for j in range(i))
        w=N//z*3**b;c=comb(h[1],2)
        V+=w;D+=2*c*w;R+=2*h[2]*w
        if c:A+=2*c*w//3;B+=c*w//3
        B+=h[2]*w
    assert (D+R)//2==A+B
    print(n,*(x//N for x in (V,D,R,(D+R)//2,A,B)))
```
