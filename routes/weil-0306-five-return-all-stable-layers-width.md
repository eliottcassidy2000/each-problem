# S106 transfer — exact reverse width on all positive 3-adic stable layers

Chronological 306/5415, index4951. The [archive reverse-forest theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/reverse/REVERSE_FOREST.md) proved width three and native-clock uniqueness on shifted 81Z. Its 27-layer collision is real, but it does not destroy a bounded-width decoder. We resolve every stable layer 3^h, h>=1, with exact widths and retain both-clock uniqueness.

For shifted m=(n+1)/2, the five growing-return maps B_i are the archive's guarded positive maps B_i(x)=3^e(a x+b)/2^d, in order:
(e,a,b,d,guard mod 2^d)=(1,1,0,1,0),(4,1,1,6,63),(6,3,11,11,679),(5,9,25,11,1135),(4,27,59,11,1439).
The clocks of types 0,1,2/3/4 are respectively (J,D)=(1,1),(4,6),(7,11). All statements retain actual positivity, integer and parity guards.

## Theorem
Restrict every vertex of the inverse tree to 3^h Z_{>0}. At every fixed completed-return depth the largest possible width is
  W_h = 11-2h for 1<=h<=4 (9,7,5,3),
  W_5=2, W_h=1 for h>=6.
At fixed endpoint and native clocks (J,D), there is at most one legal inverse history and source on each such layer. Complete inverse enumeration has O(log y) node checks uniformly in h>=1. For arbitrary positive shifted sources (no divisibility guard), the width at each depth is at most 27, though uniqueness by clocks is not asserted there.

## 1. Exact local comb geometry below the 81 layer
For any source divisible by3 the nonzero-map output valuations are e_1=4,e_2=6,e_3=5,e_4=4, since the residual unit factors are 3-adic units. Thus among nonzero inverses the only possible collision is types1 and4. Given B4(x), the B1 predecessor is 27(x+1)/32. The actual guard x≡1439 mod2048 makes this an integer and congruent63 mod64. Since x is divisible by3, this alternative has p-adic valuation v3=3 exactly. It is accepted on h<=3 and rejected on h>=4. Its further inverse edges can only be zero edges down to valuation h, because every nonzero map of a source in 3Z has output valuation at least4. Conversely any simultaneous type1/type4 predecessors satisfy this relation, so the type1 branch is always a short terminal side chain and type4 may continue.

For inverse search choose the type4 predecessor in a simultaneous collision, otherwise the unique nonzero predecessor if present, otherwise the zero predecessor; call the resulting path the spine. A zero inverse multiplies by 2/3 and decreases valuation by one.

The side chain obtained by taking zero instead of a nonzero edge has only three additional possibilities:
- At y=B4(x) or y=B1(x) (v3=4), zero goes to valuation3 and then can only run zeros;
- At y=B3(x) (v3=5), one zero gives z with v3=4; its type1 predecessor is 9(x+1)/16, valuation2. The B3 guard x≡1135 mod2048 makes that predecessor integral and ≡63 mod64. Its type4 inverse would be (2x-1)/3, impossible. Thus the extra chain exists exactly for h<=2 and runs zeros down to h.
- At y=B2(x) (v3=6), one zero gives v3=5; a proposed type3 inverse is (2x-1)/3, impossible. Two zero moves give v3=4, with type1 inverse 3(x+1)/8, valuation1 and guard63 mod64 from the B2 guard x≡679 mod2048. Its type4 inverse would be (4x-5)/9, impossible. Thus this extra terminal leaf exists only for h=1.

These direct affine identities exclude all other nonzero branches on the side chains, because the available output valuation must equal e_i and all layer sources are divisible by3. Positivity holds for those formulas wherever the source guard holds.

## 2. Width bound
For h<=3, a split from the spine at output type2,3,4 contributes at most the following numbers of off-spine vertices at subsequent depth offsets (trailing omitted counts are zero):
 h=1:
  type2 (1,1,2,1,1), type3 (1,2,2,1), type4 (2,2,2).
 h=2:
  type2 (1,1,1,1), type3 (1,2,1), type4 (2,2).
 h=3:
  type2 (1,1,1), type3 (1,1), type4 (2).
A type1 spine split alone contributes only a zero chain of length4-h, bounded by the type4 row. Each list follows from the above zero rails and, for type4, the additional simultaneous type1 chain at valuation3. Taking the largest entry at each offset, adding at most one spine vertex, yields respectively 9,7,5. At h=4 the extra branches are forbidden and the original proof gives 3. At h=5 only type2 can split (zero from6 to5, where the incompatible adjusted unit excludes type3); width2. At h>=6 there are no simultaneous continuing alternatives, so width1. Since every forward map is strictly growing by factor at least 2187/2048, reverse depth is O(log y), giving the node bound.

Sharpness at h=1,2,3 is witnessed in shifted coordinates by the forward words shown:
|h| word | source | endpoint | fixed-depth width |
|--:|---|---:|---:|--:|
|1|44422|25762226341324191|35774827240780962|9|
|2|4422|119703149389215|155661388406685|7|
|3|422|35076138399|42713805654|5|
Each source is the positive solution of the complete word's odd valuation guard and its stipulated 3^h residue, from CRT; exact replay gives every displayed endpoint and width. The h=4 sharp example is in the archive; at h=5 take a type2 forward word from a source divisible by243 (CRT), so its output has valuation6 and both predecessors legal; h>=6 width1 is attained by a legal zero step.

## 3. Clock uniqueness and all-source bound
Each zero edge adds clock defect D-J=0, type1 adds2, types2/3/4 add4. A zero side chain retains the spine defect at the splitting vertex. Its optional type1 chain has defect exactly two more. In every split possessing the extra type1 branch, the continuing spine adds4 (type2,3 or4). Hence the side defects of one split are distinct and strictly smaller than the defect of the continuing spine and of every later split. A plain type1 split has only a zero side chain and increases the spine defect by2. Thus all fixed-depth vertices have distinct defects, even when a side contains two branches. As 5J-3D=2k on every word, the supplied native clocks identify depth k and defect. Clock uniqueness holds at every h>=1.

Every B_i output of any positive integer satisfies divisibility by3, so on an arbitrary-source reverse chain only its terminal (original-source) vertex may be outside 3Z. At any positive endpoint, there are at most three unguarded positive predecessors: type0, type1, and at most one of types2/3/4 because those have fixed distinct output valuations6,5,4 even without a source divisibility condition. Guards only decrease this count. The stable 3-layer width9 at the preceding depth therefore gives width<=27 for all positive shifted sources. This is a uniform arithmetic-node width, not a claim that every all-source clock pair is unique. It is not a bound on the future height of an integer orbit.

## Exact replay
10531 reverse layers from 1000 endpoints in each h=1,...,7 through depth<=15 verified the width bounds and distinct defects. Separately the three explicit large CRT witnesses replayed sharply. A direct checker for the witnesses (all arithmetic integers):
```python
B=[(1,1,0,1,0),(4,1,1,6,63),(6,3,11,11,679),(5,9,25,11,1135),(4,27,59,11,1439)]
def pred(y,h):
    for i,(e,a,b,d,g) in enumerate(B):
        t=2**d*y-3**e*b; q=3**e*a
        if t>0 and t%q==0:
            x=t//q
            if x%(3**h)==0 and x%(2**d)==g: yield x
for h,src,w,y,W in ((1,25762226341324191,[4,4,4,2,2],35774827240780962,9),
                     (2,119703149389215,[4,4,2,2],155661388406685,7),
                     (3,35076138399,[4,2,2],42713805654,5)):
    x=src
    for i in w:
        e,a,b,d,g=B[i]
        assert x%2**d==g
        x=3**e*(a*x+b)//2**d
    assert x==y
    Q=[y]
    for _ in w: Q=[x for z in Q for x in pred(z,h)]
    assert len(Q)==W and src in Q
```

Three archive lenses: [S106 interval-filtered native source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/recurrence/SOURCE_INTERVAL_TRANSFER.md), [all-source observability rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/observability/SOURCE_RESPONSE_RANK.md), [native spectral boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/spectral/NATIVE_SPECTRAL_BOUNDARY.md). Peer [same-tail gap-two renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706) likewise changes an adjusted count to create a legal smaller-root witness. The bounded reverse bank is an exact decoder, not a proof of forward escape or Collatz convergence.
