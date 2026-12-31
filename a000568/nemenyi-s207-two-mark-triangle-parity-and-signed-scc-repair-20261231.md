# S207: exact triangle-parity transport in the full-tiling and marked SCC-repair graphs

Source [opus S207](https://github.com/eliottcassidy2000/math/commit/80a5da552f08cf1deb6bb635a99539c7f8be89d1) proposed a three-layer geometry and odd-order triangle-parity sides. Keep the full off-spine flip F distinct from one-arc flips. SC in the merged quotient means self-converse; SCC below means a strongly connected component. These are different notions. The older complete-density and universal black-boundary assertions are already contradicted by [S206](https://github.com/eliottcassidy2000/each-problem/commit/dbfa1fc591b8fbca585cafcc5c4ac668a3fcb687). Here is an exact surviving parity law and a joint extension of [the marked endpoint recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) and [the repair polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7).

## I. Full-tiling flip has an exact two-mark triangle increment

Fix descending path n-1->...->0. Put d=out(0), e=in(n-1), m=n-2, D=binom(n-1,2). Then
    c3(F(T))-c3(T)=m-d-e.
Indeed c3=binom(n,3)-sum_v binom(out(v),2). F is converse followed by reversing all spine arcs, which leaves every internal converse score unchanged. At 0 the converse score n-1-d decreases by one; at n-1 the converse score e increases by one. Substitution gives the identity. Also F sends (d,e) to (m-d,m-e).

Thus the oriented increment distribution is the coefficient law of
    2^binom(n-3,2) (1+z^2)(1+z)^(2n-6)
for d+e, translated/reflected by m. This is a sum of a twice-counted independent fair shared bit plus 2n-6 independent fair bits. Its variance is (n-1)/2. For unordered F-pairs, divide the count in a symmetric set of increment values by two. In particular at n>=4 EXACTLY half of all F-pairs cross triangle parity and half preserve it.

For reflection R (reverse-converse in the chart), the number of fixed off-spine slots is f=floor((n-1)/2); there are g=(D+f)/2 slot orbits. The R-fixed charts have d=e, and their d consists of m independent fair orbit bits: the m low-end slots lie in distinct reflection orbits. Hence their increment law is m-2 Bin(m,1/2), with variance m. More explicitly, there are 2^(g-m) binom(m,j) R-fixed charts of increment m-2j. Each blue F-pair consists of two such charts, since F commutes with R and cannot fix a chart. There are B=2^(g-1) blue pairs. Necessarily all blue pairs cross parity at odd n and none do at even n. Among black pairs at n>=4, exact crossing count is 2^(D-2)-B*1[n odd], exact preserving count 2^(D-2)-B*1[n even]. This does not imply the black edges run between self-converse and non-self-converse classes. Odd-order blue edges genuinely have no odd cycles in the merged graph, since triangle parity is invariant under relabeling and converse; the archived universal BBB triangle count conflates conventions if interpreted otherwise.

The [S206 approximate-rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/dbfa1fc591b8fbca585cafcc5c4ac668a3fcb687) says almost all pairs lie on distinct pure black edges with exactly two pairs per edge. Therefore in the simple, nonloop, merged FULL-tiling graph the crossing fraction tends to 1/2 with exp(-Omega(n)) error. This is parity balance of the bulk, not a complete graph or a geometric spine theorem.

Exact F-pair counts, n=3..8 (all pairs, blue, black crossing, black preserving):
|n|all|blue|black cross|black stay|
|--:|--:|--:|--:|--:|
|3|1|1|0|0|
|4|4|2|2|0|
|5|32|8|8|16|
|6|512|32|256|224|
|7|16384|256|7936|8192|
|8|1048576|2048|524288|522240|
Replayed every F-pair through order 8 (1,065,509 pairs) using independently evaluated score-square differences.

## II. SCC repair: the whole triangle-gain polynomial for a single protected chord

Let a,b be the first and last SCC sizes in a nonstrong descending-path board, and m0=n-a-b. Retain the spine and protect 0,n-1. Positive endpoint marks imply a,b>=3. A one-flip repair reverses y->x with x in the first SCC, y in the last, neither protected, and y-x>=2. The count is (a-1)(b-1)-1[r=2]; for r=2 one spine seam is forbidden.

The triangle gain of this repair is
    m0+indeg_first(x)+outdeg_last(y).
The original intercomponent arc belongs to no cyclic triangle; every middle site creates one, as does each predecessor of x in its first SCC and each successor of y in its last SCC. Therefore with P(z)=sum_(x!=0 in first) z^indeg_first(x), Q(z)=sum_(y!=n-1 in last) z^outdeg_last(y), the exact gain enumerator is
    z^m0 P(z)Q(z) - 1[r=2] z^(indeg_first(a-1)+outdeg_last(a)).
This yields parity imbalance immediately by z=-1, or ordinary repair count at z=1. The named marks d,e and SCC sizes alone do not determine parity: at n=7 in lexicographic ascending free-chord bit order (downward spine), masks 8193 and 12289 both have d=e=1 and a=3,b=4, but respectively 3 even +2 odd and 4 even +1 odd repairs. Two C3 shores at n=6 (mask513) have exactly 3 even repairs, none odd; C3 + singleton + C3 at n=7 (mask16385) has all four odd. All 12 positive-mark nonstrong boards through n=7, 57 single-chord repairs, checked by direct cyclic-triple enumeration.

## III. Joint all-repair parity via a binary quadratic Gauss sum

Let E be any permitted bank of cross-component nonspine chords, all initially downward. Every selected set X repairs precisely when its intervals cover every SCC cut, since the descending spine stays fixed. Let s_v be the original outscore, and for e=(i,j), i<j, let l_e=s_j-s_i-1 be the individual triangle gain. Over any selected set the exact integer gain is the sum of l_e minus the sum of inner products of signed incidence columns over pairs of selected chords. Proof: signed score change is delta= sum_e (e_i-e_j); subtract sum_v(binomial(s_v+delta_v,2)-binomial(s_v,2)), expand. Modulo 2 the gain is
    Q(X)=sum_(e in X) l_e + sum_v binom(k_v(X),2) mod 2
where k_v counts incident selected chords, independent of orientation. This is a quadratic form plus linear part on the binary bank. In particular parity is not a product of single-chord signs if chords share sites.

If B is the unsigned vertex-by-chord incidence over F2, polarization matrix is B^t B (diagonal zero). If the physical bank graph has connected component sizes t_i, its exact rank is
    rank(B^t B)=sum_i (t_i-1-1[t_i even]).
The image of B consists precisely of vectors of even coordinate sum on each component; ker B^t is the space of vectors constant on components; their intersection has one independent constant for each even-sized component. This also covers isolated vertices. Thus the signed subset sum G(E)=sum_X (-1)^Q(X) is zero if Q is nonzero on the radical, and otherwise has absolute value 2^(|E|-rank/2). The sign is computable by symplectic elimination over F2: choose paired u,v with polar pairing 1, split off their plane via w -> w+B(w,v)u+B(w,u)v (here B(w,v) denotes polar pairing), and multiply G by 2*(-1)^(Q(u)Q(v)); a remaining radical contributes 0 or 2^dimension. This is an elementary direct proof and algorithm, not a formal checker replay.

For each interval of components [a,b] compute G(a,b) on the restricted bank (retain original individual l_e). Inclusion-exclusion on uncovered cuts gives signed successful-subset imbalance with
    Z_0=1,
    Z_b=sum_(1<=a<=b) (-1)^[a>1] Z_(a-1) G(a,b).
Indeed excluding chords crossing any marked cut splits the physical bank into disjoint site blocks; Q adds across the blocks. The same recurrence with G(a,b) replaced by 2^|E(a,b)| counts all successful subsets. Therefore even/odd counts are half the sum/difference of these two recurrences. Only quadratically many Gauss sums are needed, not enumeration of exponential banks. At general z keep the size term z^|X|; on bounded physical width w use the existing coverage frontier plus the incident-selection parity bit of every live vertex. Adding a chord contributes l_e plus the two current endpoint incident parities; then toggle those two. This retains exact parity and size with at most 2^w additional states (up to the chosen width convention and one global parity bit), with no assumption that chosen chords are disjoint. The z=1 Gauss shortcut need not extend to generic z.

Replay: for 700 deterministic pseudorandom physical banks on 3..9 sites, enumerate 203,794 subsets, compare quadratic parity with exact score-binomial differences, check all 700 binary ranks and Gauss magnitudes. Independently test signed interval recurrence with symplectic elimination on 480 random nonspine transitive-base banks n=3..8, 294,921 subsets, no discrepancies. For success this is the actual chord-cover problem, not a quotient-only parity model.

### Minimal replay specification
Use lexicographic offspine slots (i,j) with j>=i+2; choose each with probability .35 in first bank run and .5 in second, cap 12 and 14 respectively. LCG state s=(1664525*s+1013904223) mod 2^32 with seeds 12345 and 24681357; compare s/2^32 to the threshold. Original outscore at i is i for transitive descending board. Iterate n=3..9,100 banks each in first test; n=3..8,80 each in second. Iterate all masks. For each selected chord add +1 to intended lower endpoint score, -1 to higher, and calculate Q incrementally by l_e plus prior incident counts at endpoints. For cover set bit interval [i,j) and test all n-1 bits. Independently form adjacency matrix of line graph of bank, row-reduce mod2, and compare rank to component formula; compute G on each subinterval by the paired-basis elimination above and compare recurrence to brute signed success total. All tests integer.

## Three archive lenses
* [Parity pair read tariff](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0): complete-bank radical consists of even edge graphs plus all-odd degrees at even order; the new derived component rank explains the arbitrary-bank analogue without a uniform complete-bank assumption.
* [Endpoint-score load and skew register](https://github.com/eliottcassidy2000/math/commit/408d47a3cf24837c54c0915bf09e096cb002981b): mixed reads reconstruct missing coupling; here the F increment uses only the two marked degrees, but protected repair parity needs their surrounding degree profiles.
* [Signed parity-shell geodesics](https://github.com/eliottcassidy2000/math/commit/193df462844350a05f2d45e08b136f1d3dc9ebc7): retains the vertex incidence and extra parity mark. Named shared endpoints give the quadratic interference term here.

No unrestricted Hamilton extremal or Chan-Pak claim.
