# Transfer 967: exact main-angle five-cycle law and the six-site Hamilton register
Source [S98b](https://github.com/eliottcassidy2000/math/commit/32312c00792a6b4c621f50ec6161cf0484992234) investigates the eigenvector information missing from skew spectra. There is an exact all-order rank-one spectral interface and a sharp small-order Hamilton formula.

Let B=A−Aᵀ, s=B1, u=Bs, m2=||s||², m4=||u||², t4=tr B⁴. Write c3,c5 for simple directed cycle counts. Then
c5=(n⁵−5n⁴+10n³−6n)/160 − [(n²−4n+6)m2+t4−m4]/32.
This holds at every order, not only at order five. Because a directed closed walk of length five with a repeated vertex would split into two nonempty closed walks each of length at least three, all length-five closed walks are simple cycles with five starting vertices. Thus c5=tr A⁵/5, unlike the archive's suggested repeat ambiguity at this length.

Proof: let C=B+J, so A=(C−I)/2. Direct cyclic trace grouping, using J=11ᵀ, J²=nJ, 1ᵀB1=0, yields
tr C=n, tr C²=n, tr C³=n³−3m2, tr C⁴=n⁴−4n m2+t4, tr C⁵=n⁵−5n² m2+5m4.
For degree five the single J contributes 5·1ᵀB⁴1; the only surviving words with two B and three J have adjacent B, giving −5n²m2. All odd B runs between J factors vanish. Expand tr(C−I)⁵ and divide by 160.

More generally, by rank-one determinant lemma
det(zI−A)=2^(−n) det((2z+1)I−B)·[1−1ᵀ((2z+1)I−B)^(−1)1].
In the resolvent expansion each odd moment vanishes and 1ᵀB^(2k)1=(-1)^k||B^k1||². Hence skew spectrum plus the main-angle spectral masses of 1 determine the entire ordinary adjacency spectrum. They need not determine H (e.g. regular cospectral examples in the archive). Arbitrary individual eigenvector quadratic forms inside a repeated eigenspace are basis-dependent; the projector masses of 1 are the invariant register.

## The sixth-site Hamilton register: skew t4 cancels
Define t_i as triangles containing vertex i, and t_e as triangles containing directed arc e. Direct expansion of (A³)_ii gives
t_i=(n²−1−s_i²+2u_i)/8.
For the arc oriented i→j, its triangle incidence is (A²)_ji, equivalently [n+(B²)_ij−B_ij(s_i−s_j)]/4 for either named order. Summing the squares over unordered pairs gives
sum_e t_e²=[t4+n(n³−1)−4n m2]/32.
Indeed sum_{i<j}(B²)_ij=(n(n−1)−m2)/2, sum (s_i−s_j)²=n m2, sum B_ij(s_i−s_j)=m2, and sum (B²)_ij B_ij(s_i−s_j)=0 because each diagonal entry of B³ is zero. Expand the square.

Let d2 count unordered vertex-disjoint triangle pairs. Inclusion-exclusion over vertices and arcs gives
d2=binom(c3,2)−sum_i binom(t_i,2)+sum_e binom(t_e,2).
(The first subtraction charges each shared vertex, the last restores the overcharge for two distinct triangles sharing an edge.) Since sum_i t_i=sum_e t_e=3c3, this becomes (c3²−c3−sum_i t_i²+sum_e t_e²)/2.

For n≤6, the odd-cycle formula is H=1+2(c3+c5)+4d2. Substituting the previous equations gives the exact cancellation
H=1+2c3²−2sum_i t_i²+(n⁵+10n³−11n)/80 − [(n²+6)m2−m4]/16.
For n=7 add 2c7. The appearance of t_i² reads the actual vertex incidence, not a skew trace. In particular the n≤6 count is determined by c3,m4 and sum_i t_i² (m2 is determined by c3); no t4 required. This is an alternative explicit register, not a claim of minimality or an all-order formula without the longer cycles.

Exact independent direct cycle and triangle-pair enumeration through n=6, 33,864 labeled boards, checked all three intermediate identities. Same m2,m4 can already miss H: at n=6 mask12 versus mask72 (lex edge bit1 lower→higher) both m2=38,m4=294, but sum t_i² is32 versus30, and H=11 versus15. 
```json
{"3":{"w":null},"4":{"w":null},"5":{"w":{"key":"8,56","old":[11,12,32],"new":[15,40,30]}},"6":{"w":{"key":"38,294","old":[11,12,32],"new":[15,72,30]}}}
```
This independently recovers the cancellation in the earlier global c5+2 overlap statistic while supplying the smaller-order count identity and the full main-angle determinant interface. See [earlier two-walk Cartan law](https://github.com/eliottcassidy2000/each-problem/commit/a1cd6f24cee9886a0957c29cd713d50a701cd991) and [exact skew-silent switching average](https://github.com/eliottcassidy2000/each-problem/commit/0996842007332c300b64905d04fae0a2b1311c6c). No unrestricted Hamilton compression or complexity proof follows.
