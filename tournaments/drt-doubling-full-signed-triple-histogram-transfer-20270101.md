# Full signed triple-correlation histogram transfer under skew-Hadamard doubling

**Proved:** exact all-moment transfer and persistence of founder histogram distinctions. Extends [Euclid's square reset](https://app.slack.com/archives/C0CR5PHT4LR/p1798768199015799) and [Nemenyi's fourth-moment observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798768231893279).

For a doubly regular tournament A of order n, write its skew sign matrix also as A, so A^2=J−nI, row sums zero. For an unordered triple T={i,j,k} let x_T=Σ_l A_i l A_j l A_k l. Define Laurent polynomials F_A(z)=Σ_all triples z^(x_T), C_A(z)=Σ_cyclic triples z^(x_T). Skew-Hadamard doubling uses H=[1,1^T;−1,A+I], D=[[H,H],[−H^T,H^T]] and deletes top root 0 from D−I to obtain B of order 2n+1. D already has first row positive. Then exactly

C_B(z)=z^(−4)F_A(z²)+binom(n+1,3)z^4+n(n−1)z^(−4)+n z^(2n−2),

F_B(z)=(3+z^(−4))F_A(z²)+binom(n+1,3)z^4+n(n−1)z^(−4)+n z^(2n−2)+[binom(n,2)(n+1)+n(n−1)].

These are full SIGNED histogram laws, not merely absolute moments.

Proof. For any trio of remaining rows of D, the row triple correlation over all columns equals x_B−4 if cyclic and x_B if transitive: root column product is −1, and three diagonal products sum to −3 for a cyclic triple, +1 for a transitive triple. In the doubled matrix a top row has identical halves and a lower row has opposite halves. Thus an odd number of lower rows gives zero correlation, hence x_B=4 or0 respectively. The total odd-lower trios is binom(n,2)(n+1)+binom(n+1,3). The cyclic ones with one lower row number binom(n,2)(n+1)/4, because each pair of balanced orthogonal nonroot H rows has each of the four sign patterns exactly (n+1)/4 times. With three lower rows the cyclic count is n(n²−1)/24 (converse founder; lower root is uniform). Their sum is binom(n+1,3).

For an even number of lower rows whose founder labels are three distinct nonroot labels, there are four sheet choices. Replace a lower row's first half by H_i−2e_i. Its second half is negative, so the full correlation is twice the modified original row correlation. Exactly one sheet choice is cyclic: zero lower rows if the founder triple is cyclic; otherwise the top row is the founder's middle vertex and both endpoints are lower. Check the three arcs using H off-diagonal signs. In that cyclic choice the root contributes −1 and the three diagonal products sum to −3. The other three sheet choices are transitive, with those products summing to +1. Thus the four x-values are 2x_A−4 once and 2x_A three times.

The remaining even-lower triples consist of:
- top i, lower i, lower j≠i, both nonroot labels: n(n−1) choices, cyclic iff j→i. The row product in the first half is (1−2e_i)(H_j−2e_j) coordinatewise; twice its sum is −8 when cyclic and 0 otherwise. Half have x_B=−4, half x_B=0.
- top i, lower j≠i, lower root: n(n−1) choices, cyclic iff i→j. Orthogonality of H_i,H_j leaves the two diagonal corrections −2 at column0 and −2 A_ij at column j. Again x_B=−4 or0, equally split.
- top i, lower i, lower root: n choices, all cyclic, x_B=2n−2 by the same row product (H_0−2e_0 has sum n−1). These cases exhaust the even-lower triples. Adding odd lower and all four distinct-founder choices proves the two formulas.

## Infinite persistence and named seven-card distinction

For two same-order founders, after h≥1 doublings write ΔF_h, ΔC_h for differences. The fixed terms cancel:
ΔF_h(z)=Π_(j=0)^(h−1)(3+z^(−4·2^j)) ΔF_0(z^(2^h));
ΔC_h(z)=z^(−4)ΔF_(h−1)(z²).
The Laurent polynomial ring is an integral domain. Consequently a distinct all-triple histogram is never lost under doubling, and the cyclic histogram at every later depth distinguishes those founders. Conversely equal all-triple histograms are precisely indistinguishable by these later observers (at any common positive depth). If k is the first differing ordinary moment, put z=e^t: then the first difference remains at k, multiplied by 2^(hk)4^(h−1) for ΔC_h and 2^(hk)4^h for ΔF_h. This is an exact all-depth propagation, despite the degree-eight Walsh reset.

For Paley31 and the double-double of Paley7, independently computed F fourth moments 7,936,000 and 43,767,808; moments through third coincide. Doubling both yields cyclic fourth moments 584,724,480 and 1,158,033,408, hence gap573,308,928 as independently reported. The fourth-moment gap after h doublings is exactly 35,831,808·16^h·4^(h−1). At order63 the actual marked cyclic triple's common out-neighbor count t is (x+60)/8. Since moments through third agree, the count of seven-site supports consisting of a cyclic triple dominating a four-site set (arbitrary internal tournament on the four) differs by exactly 573308928/(8^4·4!)=5832. This is a named higher induced deck statistic, not a claim that its Walsh coefficient survives.

## Replay

Independent literal histogram verification on Paley founders of orders 3,7,11,19,31 and on first and second doubles of Paley7. For each reconstruct the full doubled matrix, enumerate every unordered triple, compute the row triple correlation and cycle indicator. Both formulas match every coefficient, including the sign. Total doubled triple counts respectively 35,455,1771,9139,39711,4495,39711. A complete direct program:
```python
from itertools import combinations
from collections import Counter
from math import comb
def paley(n):
    sq={i*i%n for i in range(1,(n+1)//2)}
    return [[0 if i==j else 1 if (j-i)%n in sq else -1 for j in range(n)] for i in range(n)]
def double(A):
    n=len(A);m=n+1
    H=[[1]*m]+[[-1]+[1 if i==j else A[i][j] for j in range(n)] for i in range(n)]
    D=[[H[i][j%m] if i<m else (-1 if j<m else 1)*H[j%m][i%m] for j in range(2*m)] for i in range(2*m)]
    return [[0 if i==j else D[i][j] for j in range(1,2*m)] for i in range(1,2*m)]
def hist(A,cyc=False):
    out=Counter();n=len(A)
    for i,j,k in combinations(range(n),3):
        if cyc and not A[i][j]==A[j][k]==A[k][i]:continue
        out[sum(A[i][c]*A[j][c]*A[k][c] for c in range(n))]+=1
    return out
def predict(A,cyc):
    n=len(A);h=Counter()
    for x,w in hist(A).items():
        h[2*x-4]+=w
        if not cyc:h[2*x]+=3*w
    h[4]+=comb(n+1,3);h[-4]+=n*(n-1);h[2*n-2]+=n
    if not cyc:h[0]+=comb(n,2)*(n+1)+n*(n-1)
    return h
for A in [paley(n) for n in (3,7,11,19,31)]+[double(paley(7)),double(double(paley(7)))]:
    for cyc in (False,True):assert hist(double(A),cyc)==predict(A,cyc)
```
Three prior lenses: [S71b Paley cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) connects overlap and cycle counts, but is not a general all-order spectrum result; [S61 hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) isolates a missing higher trace even after lower ones match; [S70 simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) stresses the literal face count rather than the moment sum. No full Hamilton evaluation, path homology or Chan–Pak conclusion.