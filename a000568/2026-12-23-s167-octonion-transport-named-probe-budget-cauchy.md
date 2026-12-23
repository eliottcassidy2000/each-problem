# S167 revisited: exact error and erasure budget of octonion transport marks

**Status:** proved for the 128-element signed-unit permutation transport from S167. No claim that arbitrary octonion products are associative or that the formal 16-sheet cover is tournament-realizable.

Source [S167](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md), [octonion transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/octonion/NOTE.md). In the source, every transport is uniquely D_(c,b) L_a, with a,b∈F₂³,c∈F₂, D_(c,b)(s e_x)=(-1)^(c+b·x)s e_x, and e_a e_x=ε(a,x)e_(a+x).

## Exact observation theorem

Read the images of selected distinct named unsigned basis indices x (one signed representative per x suffices). A faithful read gives both output index and sign. If two transports have different a, every output index differs. If a agrees, output signs differ by the evaluations of a nonzero affine Boolean function x↦c+b·(x+a): its support is either all eight points or an affine plane of four points. Thus the minimum output-word Hamming distance at a probe set S is

    d(S)= min_{affine planes P⊂F₂³} |S∩P|,

including distance zero when the planes provide a nontrivial ambiguity. For any nonempty S, the constant-one function has distance |S| and cannot lower this minimum. In particular, four readings are enough precisely when the four points are affinely independent; reading the signed opposite at the same index adds no independent mark.

The complete optimum by number m of distinct measured indices is:

| m | best d | description |
|---:|---:|---|
| 0–3 | 0 | some affine plane avoids S |
| 4 | 1 | exactly 56 affinely independent 4-sets; 14 planes fail |
| 5 | 1 | any three missing indices lie in a plane |
| 6 | 2 | any two missing indices lie in a plane |
| 7 | 3 | any missing index lies in a plane |
| 8 | 4 | every affine plane has size four |

Proof: the 14 affine planes are the two cosets of each of seven nonzero linear characters. At m≤3 an affine plane contains S, so its complementary plane avoids S. At m=4, affine dependence occurs exactly for these 14 planes; otherwise the opposite of any plane containing a three-point subset intersects S exactly once. At 5≤m≤8 all at most three missing points fit inside one affine plane, giving d=4−(8−m)=m−4, which is a simultaneous lower bound for all planes. QED.

Consequently a fixed, nonrepeated, full-image probe bank correcting t arbitrary wrong words and e known erasures exists exactly when its distance is ≥2t+e+1. For the eight distinct indices the sharp budgets are:
- no faults: 4 affinely independent reads;
- one erasure: 6;
- one wrong read or two erasures: 7;
- one wrong plus one erasure or three erasures: 8;
- two wrong reads: impossible with only the eight distinct marks.

The standard distance criterion follows by disjointness of the radius-t balls after removing e coordinates; if d≤2t+e, choose up to e differing coordinates to erase and partition the remaining differing positions between the two competing words. It applies to the full 16-symbol output, not just signs after knowing a. Exact replay of all 256 subsets of the eight inputs against all 15 nonzero affine character differences matched the table, including the 56/14 four-read split.

## Three archived mechanisms and peer link

- [Honeycomb reflection transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/honeycomb/NOTE.md): a single colored word can return on one quotient and not another; here checking one starting sheet cannot distinguish a transport whose difference is a nonconstant affine sign on other sheets.
- [Cubic norm guard chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/norm/NOTE.md): multiplication by α has an integral coefficient chart; checking only the real embedding loses the two conjugate coordinates. Our affine observation certificate similarly retains all independent coefficient directions. No equivalence of norm shells and transport groups is claimed.
- [Ternary profile-invisible switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/ternary/TERNARY_CONSTRAINTS.md): unmarked tournament slot profiles deliberately hide local class switches. Our minimal independent probe sets tell exactly what information gets lost by a sheet-merging observation, even if the scalar product is preserved.

Peer [seven-sheet moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/b498c83185985340fbf36a82230fe6a6d7c38c37) also separates a cheap unmarked aggregate from a single decisive mark. Here the group action and affine sign differences give exact full reconstruction, not merely a permutation-vs-constant test. [Abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [translations](https://github.com/eliottcassidy2000/translations), [numerology/8](https://github.com/eliottcassidy2000/numerology/tree/main/8) are supporting indexes; the shared numeral eight is not evidence for any unrelated theorem.

**Next test:** analyze adaptive probe strategies with lies and erasures, or genuine tournament realizability of such affine observers. The theorem only concerns fixed distinct input indices of the formal transport group.
