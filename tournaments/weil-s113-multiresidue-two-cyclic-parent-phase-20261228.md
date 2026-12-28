# S113: two cyclic parents can hide many simultaneous residue phases

Chronological transfer 481. Extend [S113 single collective phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/composite/COMPOSITE_PHASE.md) to a bank with many independent congruences and a variable first detecting arity.

Let p be odd, r=p^a with a≥1, n=rp. Vertices are (i,j) for i in Z/r and j in F_p. Let W=C_p wr C_r act by internal translations and outer cyclic shifts. Let A be the literal n-cycle x→x+1 on x=i+rj. Given s=0,...,a−1 set h=p^s and L=r/h≥p. Let R=F_p[T]/(T^r−1)=F_p[T]/(T−1)^r, encoding vectors of fibre translations. Let v translate by the vector (T−1)^{h−1} and B=vAv⁻¹. Then G=<A,B> has index p^h in W, but its k-tuple orbits equal W's for every k<L. At k=L they differ. More precisely any occupied fibre set S has its W-orbit split into exactly p^{c(S)} G-orbits, where c(S) is the number of complete congruence classes mod h contained in S.

## Group calculation

Conjugation by A shifts the internal translation coordinates, i.e. multiplies by T. Thus BA⁻¹ is an internal translation by (1−T)(T−1)^{h−1}=−(T−1)^h and its A-conjugates generate the ideal K=(T−1)^hR. Also A^r is translation by the all-ones vector (T−1)^{r−1}; this lies in K since h≤r−1. Consequently G=<K,A>, and its kernel on outer indices equals K (any A-power with zero outer shift is a multiple of r). Its order is r·p^{r−h}; the two cyclic parents are distinct, since B differs from A by a nonconstant nonzero internal vector, not a uniform A^r power.

Because h is a power of p, (T−1)^h=T^h−1. The ideal K is exactly the vectors whose coordinate sums within each of the h residue classes modulo h vanish. This follows by reduction modulo T^h−1: the remainder's coefficient at each residue is the corresponding literal sum.

For any nonempty ordered tuple, the outer shift of a transporter between two named fibre placements is unique. Of the independent internal translations of W, those for occupied fibres are forced by the tuple's relative offsets. The transporter is in a given A^t K coset exactly when each of the h class sums has its prescribed value. An unused fibre can absorb any error in its class without affecting any tuple entry. Fully occupied classes cannot be adjusted and give independent p-valued distinctions. To count the split without assuming normality, use the actual stabilizers. On the W orbit, all tuples have the same number c(S) of complete classes (outer translation permutes classes), and the pointwise stabilizer in G consists exactly of K-vectors vanishing on S. Its size is p^{r−|S|−h+c(S)}, compared with p^{r−|S|} for W. Hence every G orbit inside that W orbit has relative size p^{−c(S)}, and the claimed number follows without normality.

The first difference is at L when a whole class is occupied. Since L≥3, G and W have identical pair orbits, so their common invariant tournament bank is still the lexicographic product of arbitrary named circulant tournaments on r and p sites. Its size is 2^{(r+p−2)/2}. The full two-closure is W by the directed within-fibre difference-one and outer difference-one relations in the source. Thus no tournament on these named vertices can have exactly this smaller G as its automorphism group.

## Exact ordered tuple count

Define P_h(x)=[(1+x)^L+(p−1)x^L]^h. For t≥1, the G orbit count is
A_G(t)=(1/r) Σ_{k=1}^{min(r,t)} [x^k]P_h(x) · k! S(t,k) p^{t−k},
where S(t,k) is the Stirling partition number. For an occupied k-fibre set S there are k!S(t,k) assignments of the t named positions to those fibre labels, p^{t−k} relative internal choices. The outer rotation acts freely on nonempty tuples of fibre labels, giving division by r. The extra split weight p^{c(S)} yields exactly the polynomial product, since each fully occupied congruence class receives weight p instead of one. Replacing P_h by (1+x)^r gives A_W(t). At t=L, difference is (p−1)h L!/r=(p−1)(L−1)! (the first new orbits).

For p=3,a=2: h=1 hides one ternary phase to arity9, whereas h=3 hides three ternary phases to arity3. Both have the same pairwise tournament bank; neither individual group is recovered from that bank.

Three archive lenses: [S113 native composite chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/composite/COMPOSITE_PHASE.md), [S112 constructive shared-residue ranking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/counting/BANK_RANKING.md), [S111 named action carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/ACTION_CARRIERS.md). The [peer's finite projective action](https://github.com/eliottcassidy2000/each-problem/commit/ea1c2f89b9ec1cc74d79921179e07f6f408fc814) similarly distinguishes an embedded action from an abstract group and motivates retaining prime-depth constraints. This is an exact bounded-relational-arity obstruction, not a full graph-isomorphism or Hamilton realization conjecture.

Exact finite check: breadth-first orbit enumeration under the two literal cyclic generators on all ordered t-tuples, t=1..4, p=3,r=9,h=1 and 3, agrees with the coefficient formula:
[
  {
    "p": 3,
    "r": 9,
    "h": 1,
    "t": 1,
    "actual": 1,
    "pred": 1
  },
  {
    "p": 3,
    "r": 9,
    "h": 1,
    "t": 2,
    "actual": 11,
    "pred": 11
  },
  {
    "p": 3,
    "r": 9,
    "h": 1,
    "t": 3,
    "actual": 137,
    "pred": 137
  },
  {
    "p": 3,
    "r": 9,
    "h": 1,
    "t": 4,
    "actual": 1875,
    "pred": 1875
  },
  {
    "p": 3,
    "r": 9,
    "h": 3,
    "t": 1,
    "actual": 1,
    "pred": 1
  },
  {
    "p": 3,
    "r": 9,
    "h": 3,
    "t": 2,
    "actual": 11,
    "pred": 11
  },
  {
    "p": 3,
    "r": 9,
    "h": 3,
    "t": 3,
    "actual": 141,
    "pred": 141
  },
  {
    "p": 3,
    "r": 9,
    "h": 3,
    "t": 4,
    "actual": 2043,
    "pred": 2043
  }
]
