# Old-root dyadic cone re-landings: no two-step chain from a transitive seed
Hadamard rotation pass 146. [KPS Nov9 S20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/PROOF.md), Theorem E3 ruled out two re-landings inside newly attached transitive gadgets but left arbitrary old re-rooting open. We derive the exact general old-root transfer and prove no two consecutive dyadic re-landings starting from ANY transitive tournament, allowing old or new roots, and arbitrary source/sink padding between steps. The unrestricted nontransitive-start chain question remains open.

## Old-root response law
Conventions from S20: T joined forward to TT_m, except gadget vertex g_p beats the old marked port v, p>=2. Let w be any old vertex. Let R_w(T) count ordered two-path covers with one designated nonempty path starting w; let A_wv count those covers in which either path ends at v. For distinct w,v let C_wv count ordered three-path covers with two designated nonempty paths starting w and v, third path possibly empty; set C_vv=0. Then
R_w(new)=2^(m-p)[2^p R_w(T)−A_wv+2·3^(p-1) C_wv].
Proof: with no return from gadget, independently assign each gadget vertex to one of the two terminal runs. The single forbidden arc v→g_p eliminates 2^(m-p) assignments for each old cover ending one bin at v (g_p in that bin, all earlier gadget vertices in other bin). With the return g_p→v, the old vertices split into three ordered bins. Return either lies in the w-rooted path or in the other path, corresponding to the same C_wv covers, accounting for factor2. The first gadget run ending g_p takes any subset of the earlier vertices, and each earlier vertex has three slots (this run or either terminal run); later vertices have two slots. Multiplying gives second term. If w=v no return can occur in a rooted cover. Then A_vv=H(T−v), matching the fixed-port law. This proof handles arbitrary old graphs T that are tournaments; it is not an assumed scalar row.

## Complete transitive-start old-root classification
Write positions zero-based. T=TT_n, v at s, w at t, j=n−1−s, dyadic response R_v=2^j. Cone value h'=1+2^(p+j−1), denote K=p+j−1.
- w=v: bracket=2^p R_v−1 odd >1.
- t<s, a=s−t: R_w=2^(j+a), A_wv=2^a, C_wv=2^(a−1)3^j. These follow from assigning earlier vertices to unrooted bin, between vertices to either eligible bin and later vertices to all three; end-v mark allows two choices of ending bin. Thus bracket=2^a(2^(K+1)−1+3^K). For K>=3, v2(3^K−1) is1 for odd K and 2+v2(K) for even K, strictly below K+1. The bracket's odd cofactor is >1. K=1 gives6; K=2 gives16, the one family H5.
- t>s, a=t−s: R_w=2^(j−a), C_wv=2^(a−1)3^(j−a); A_wv=1 for a=1 and0 otherwise. When a=1 bracket odd >1. If a>=2, valuations of two positive terms must coincide, so p+j=2a, giving bracket 2^a(1+3^(a−1)). A power of two only for a=2 (for higher exponents 1+3^b≡2 or4 mod8 and exceeds that value). Since p>=2,j>=a, this forces p=j=2, K=3, H9.
Thus old re-landings from a transitive seed occur precisely H5 (w before v, p+j=3) and H9 (p=j=2, w last). The archived inside-gadget classification additionally yields only H9. Every single such output is a transitive order with one reversed arc, whose unique strong core is W4 (one-back-arc order4, H5) or W5 (order5,H9) with transitive padding before and after.

## No second re-landing from these cores, regardless of arbitrary singleton padding
In the following C=W4 or W5, prefix and suffix refer to ordinal singleton padding. Values of small core statistics, enumerated directly by all paths and split covers:
W4 Q(2)=32,Q(3)=117. For internal positions w=0,1,2,3:
(R_w,s_w,T_w)=(7,1,23),(9,2,26),(6,1,19),(5,1,17), with T_w the ordered three-cover with one bin starting w.
W5 Q(2)=84; its R-vector is (15,25,16,10,9) and middle vertex v=2 has e_v=2, s_v=2, T_v=68. Thus for H5 a dyadic port is necessarily a prefix vertex, and for H9 it is the middle of W5 (prefix response84 times a power of2, suffix response9 times a power of2 cannot be dyadic). The inside-gadget cases are excluded by S20 E2/E3 using those dyadic port profiles: for H5 e=0 and j>=5; H9 has e=2 at j=4 without suffix, or e=0 with suffix.

We now exclude *all* old-vertex exits using the new law.

### H5, port v in prefix, j=5 plus number j0 of singleton vertices after v
1. w before v: a=distance to v. R_w=2^a R_v, A=2^a·5,C=2^(a−1)3^j0·117. Bracket divided by 2^a is 2^(N+4)−5+13·3^N where N=p+j0+1>=3. If N odd, divisible by3. If N even, mod3 forces the exponent of a putative power of2 odd, but mod5 gives 4·2^N, forcing exponent even. Impossible.
2. w after v but still prefix: a=distance. R_w=2^(j−a), C=2^(a−1)3^(j0−a)117. A=5 for a=1 and0 otherwise. a=1 gives odd bracket >1. Otherwise equal valuations force p+j=2a, hence a>=7 (j0>=a,p>=2). Cofactor 1+13·3^(a−4) cannot be power2: exponent divisible12 from mod13 (ord_13 2=12); if a−4 even, mod8 already excludes; if a−4 odd, modulo5 gives0 or2, not1 (required for exponent multiple12).
3. w inside W4: a=#prefix singletons strictly after v and before C, s=#suffix. R_w=2^s R_w(C), A=[a=0]s_w(C), C_wv=2^a3^s T_w(C). Put P=p+s>=2. Bracket=2^P R_w(C)−[a=0]s_w(C)+2^(a+1)3^(P−1)T_w(C). If a=0, A odd except w=1, and w=1 gives bracket2 mod4, >2. If a>0 equal valuations needed; using table the potential odd cofactors are 7+23·3^(P−1), 9+13·3^(P−1), 3+19·3^(P−1), 5+17·3^(P−1). First has valuation1 or2 by mod8, second and third divisible3, last mod8 excludes P odd; P even gives contradictory parity of exponent modulo3 and5. Thus none.
4. w suffix: a=#prefix after v, b=#suffix before w, s=#suffix after w. R_w=5·2^s, A=0 (the core intervenes), C=2^(a+b)32·3^s. Equal valuations force P=p+s=a+b+6>=6, cofactor 5+3^(P−1), ruled out by S20's proved Pillai near-miss classification (difference5 requires exponent of3 equal3). None.

### H9, port v middle of W5, suffix length S
1. w prefix, a=#prefix after w: R_w=84·2^(a+S), A=2^(a+1)16 (middle root end-cover count16), C=2^a·68·3^S. With P=p+S>=2, bracket divided by2^(a+3) equals 21·2^(P−1)−4+17·3^(P−1), odd >1.
2. w suffix, a=#suffix before w,b=#after: R_w=9·2^b, A=2[a=0], C=2^a·16·3^b. a=0 gives bracket2 mod4, >2. Otherwise equal valuations needed, cofactor 9+3^(p+b−1) divisible3.
3. w within W5, w≠v: prefix forced into unrooted old bin in C_wv; suffix factors3^S, R_w factors2^S, A_wv unchanged (suffix forced into bin not ending v). The core table (w,A,C,R) is (0,4,16,15),(1,10,19,25),(3,7,9,10),(4,4,8,9). Thus bracket at P=p+S>=2 is respectively
15·2^P−4+32·3^(P−1),
25·2^P−10+38·3^(P−1),
10·2^P−7+18·3^(P−1),
9·2^P−4+16·3^(P−1).
First and last have valuation2 for P>=3 (P=2 gives152 and80), third odd >1. Divide second by2: 25·2^(P−1)−5+19·3^(P−1) has valuation1 or2 for P>=4 by mod8, and P=2,3 give102,266. None is a power of2. w=v fails because bracket odd >1 by fixed-port formula.

Therefore all possible second dyadic re-landings, with any padding and choice of old or new root, are excluded from a transitive start. In particular no arbitrarily long dyadic cone chain can begin at H1. Nontransitive starts beyond W4/W5 (e.g. archived H33→289) are the remaining genuine question.

Replay: 1320 exact old-root response comparisons on literal joins with sampled old orders1..5, transitive gadgets2..3, every port and old root. The core tables above were recomputed by complete path enumeration, not estimated. Valuation case proof is unbounded.

## Fresh archive connections
- [March16 telescoping butterflies](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7): the initial dyadic step has two feasible small repair values5/9; the next cannot simply telescope again, because old-root two-cover and triple-cover marks impose exact arithmetic.
- [July2 half-open wraparound certificate](https://github.com/eliottcassidy2000/math/commit/38f0e80de5a773dac800bf90a7231f8cba23ec34): preserve the exact named boundary rather than a coarse partition; the old-root response law subtracts precisely the forbidden first-gadget endpoint choices.
- [July20 orbit-product repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2631-from-boxeph-2026-07-20-boxeph-s176-thm-1605-adversar.md): subset identity cannot be inferred from an aggregate; here the two distinct old endpoint paths must be tracked through the three-bin term. Their marked count yields exact impossibility.
- [Shannon S76 common-context multi-entry tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798074877876689): an extra rooted path-cover coefficient fixes the lost future response; here it is the A and C registers and yields the exact old-root re-landing obstruction rather than assuming a new-root rule applies.
