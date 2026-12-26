# S62 transfer 442 — exact fault spectrum and universal bank of the scale-six affine nerve

Source [historical S62](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5907-L5931), [THM-960](https://github.com/eliottcassidy2000/math/blob/6f196985853a9e0ad5efcee305caf9fa1edefd12/01-canon/theorems/THM-960-scale-six-hamming-six-affine-nerve-obstruction.md), [literal mask compiler](https://github.com/eliottcassidy2000/math/blob/6f196985853a9e0ad5efcee305caf9fa1edefd12/04-computation/lrc13_scale_six_hamming_six_common_sheet_codex_S62.cpp). S62 corrects the short-window/block-structure extrapolation and closes the primitive proper AP-centered Hamming-six scale-six face. This transfer gives new exact parameters of its 64-support signed-cycle code. It does not extend the scale-six arithmetic conclusion to untested scales.

## 1. The full syndrome is an odd edge word

Index a signed doubling cycle modulo six: v_(i+1)=(-1)^a_i 2v_i in F13, with xor a_i=1. Units ±1 modulo six are represented by x_i∈F2, as in THM-960. The local pair of affine equations at owner i is

    A_i: x_(i+1) xor x_(i−2) = a_(i−2) xor a_(i−1) xor a_i
    B_i: x_(i+2) xor x_(i+3) = a_(i+2).

Define the literal edge error b_i=x_i xor x_(i+1) xor a_i. The parity of b is odd and every odd b lifts to exactly two x (global complement). The error bits of A and B are exactly

    E_A(i)=b_(i−2) xor b_(i−1) xor b_i,
    E_B(i)=b_(i+2).

Thus the entire twelve-row affine syndrome is determined by the one odd six-bit word, and E_A(i+3)=1 xor E_A(i). Every physical word has exactly three A errors and odd B error count. The exact joint distribution, for each of the 64 supports, is

|failed parity rows|owners satisfied|unit words|
|---:|---:|---:|
|4|2|12|
|6|2|36|
|6|0|4|
|8|0|12|

Indeed the row error count is 3+wt(b). Each singleton b gives an owner pair at cycle distance two and realizes the minimum 4; each weight-five b gives zero owners (at most one B row can hold, while the known owner nerve has no singleton). The THM-960 owner histogram 16 zero / 48 two then gives the remaining weight-three counts. This is a sharp minimum of four **affine row RHS changes** to make all twelve rows consistent, not four physical speed edits or a way to change the actual modular arithmetic.

General abstract stencil: on 2m sites with an odd b, replace A by the length-m backward parity window and B by b_(i+m−1). Then A-opposites are complementary; total row failures are m+wt(b), min m+1, exact multiplicities 2 binom(2m,k) for odd k. But the stronger owner bound does not transfer. For m≥4, choose b supported on {0,1,m−1}; its three B-error positions are 0,m+1,m+2, all with A-error=1. All m A-correct owners therefore survive. In contrast m=2 and 3 have maxima m−1. This is only an abstract larger stencil test, not a claim that it is realized in the common-sheet arithmetic at a larger scale.

## 2. Covering all owners by a bank instead of one impossible word

For a fixed sign word a, at least three unit words are necessary (each covers at most two owners). Exactly three suffice: choose any perfect matching in the octahedral nerve K6 minus antipodes; each pair has four unit words. There are eight perfect matchings by inclusion-exclusion, 15−3*3+3*1−1=8. After identifying global complement there are two unit words per compatible pair, hence 64 optimum three-word banks for each fixed a (512 without quotienting, since each of three words has two lifts).

Now impose a stronger **universal** observer: select a bank of x words in cycle-index coordinates before knowing a, required to cover every owner for every odd sign word a. The bank is allowed to use different chosen words for different owners but must be fixed independently of a. The minimum is exactly FOUR. For each owner the two RHS entries independently attain all four binary pairs over odd a, so a universal bank needs all four possible outputs of the two linear rows. We classify every minimum bank below. This is an observer result, not a common-sheet covering solution: a physical packet would still need one simultaneous word, which is impossible.

### All minimum universal banks are affine

Work in the complement quotient x_0=0. On a four-element bank, label its rows by F2² in any order. Every balanced binary coordinate function is a nonzero linear character plus a constant: the six balanced functions are precisely these. Define the *unsigned* edge functions y_i(x)=x_i xor x_(i+1). Each is balanced since it appears as a B row and that row must see both outputs twice. Let c_i∈F2² minus zero be its character. The identity xor_i y_i=0 implies xor_i c_i=0. The two owner outputs are jointly bijective precisely when

    c_(i−2)+c_(i−1)+c_i ≠ 0 and ≠ c_(i+2)  for each i.

All sums here are over F2². Because the three nonzero types sum to zero, their multiplicities in the six positions must have the same parity and hence all are even. A one-type word fails. A two-type word also fails: the A-type is the same at opposite indices (global xor zero), so the B-type at opposite indices must be the unique other type. This forces a period-three word; then every A-type is the same, forcing all B-types equal, a contradiction. Hence all three types occur twice.

Any consecutive triple now consists of a doubled type and a singleton: all distinct would give A-type zero; all equal is impossible. The A-type is its singleton. The B-type for the opposite owner is c_(i+5)=c_(i−1), so the singleton cannot be in the middle of the triple. Thus the doubled type is an adjacent pair in every triple. It follows directly that each of the three types appears as one consecutive pair around the six-cycle. Conversely every cyclic arrangement of the three distinct doubled types satisfies the rank condition.

Consequently (up to invertible relabeling of F2²) the only two possible direction patterns are

    (u,u,v,v,u+v,u+v) or its one-place rotation.

Integrating the edge characters with x_0=0 makes each coordinate x_i an affine function of the two bank-label bits. Because u,v appear, the embedding is injective. Thus the bank is an affine two-plane in the five-dimensional complement quotient. There are exactly two possible direction planes and eight affine cosets of each: **16 universal four-word banks**, or 16*2^4=256 physical four-word banks with arbitrary lifts of their four distinct complement classes.

An explicit bank in six-bit integer masks (bit i=x_i) is {0,10,34,40}; the other direction has representative {0,20,46,58}. For every fixed a each owner is hit exactly once by any minimum universal bank. Since a physical word hits 0 or 2 owners, precisely three words cover a perfect matching, and one is a spare word satisfying zero owners. The four-word universal observer is therefore sharply stronger than the three-word sign-adaptive cover, without improving the one-word impossibility.

## 3. Exact replay

```python
from itertools import combinations
from collections import Counter
def bit(x,i):return (x>>(i%6))&1
def pair(x,i):return (bit(x,i+1)^bit(x,i-2),bit(x,i+2)^bit(x,i+3))
def rhs(a,i):return (bit(a,i-2)^bit(a,i-1)^bit(a,i),bit(a,i+2))
def sat(a,x):return sum(1<<i for i in range(6) if pair(x,i)==rhs(a,i))
X=range(0,64,2)
banks=[B for B in combinations(X,4)
       if all(len({pair(x,i) for x in B})==4 for i in range(6))]
assert len(banks)==16 and all(B[0]^B[1]^B[2]^B[3]==0 for B in banks)
for a in range(64):
    if a.bit_count()%2==0:continue
    assert sum((sat(a,x)|sat(a,y)|sat(a,z))==63
               for x,y,z in combinations(X,3))==64
    for B in banks:assert sorted(sat(a,x).bit_count() for x in B)==[0,2,2,2]
    H=Counter()
    for x in range(64):
        b=[bit(x,i)^bit(x,i+1)^bit(a,i) for i in range(6)]
        A=[b[(i-2)%6]^b[(i-1)%6]^b[i] for i in range(6)]
        assert sum(A)==3
        H[(sum(A)+sum(b),sat(a,x).bit_count())]+=1
    assert H=={(4,2):12,(6,2):36,(6,0):4,(8,0):12}
```

An independent literal arithmetic replay iterated all 12 starting labels, 32 odd sign words, 64 unit words, and six owners. For each provider w, owner o, unit e∈{1,5}, solve CRT b≡6w mod13, b≡e mod6, then for s=0,...,5 test −6<centered(b(o^−1+13s) mod78)≤6. OR the six provider masks. It agreed with the parity equations in all **147,456 owner checks** and yielded exactly 64 distinct label supports. No new Lean kernel verification is claimed.

## Archive connections and next test

- [Five-twelfths old-witness repair](https://github.com/eliottcassidy2000/math/commit/fd5a9554bc4be67033cbffbdea3752d8159ab7a6), in [12](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md), distinguishes a sharp local witness budget from actual augmentation. Here three words suffice with sign knowledge, four without, but neither supplies one shared word.
- [Rule 30 integral winding](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md) retains opposite integral return marks instead of only their residue. Our odd edge word records the nontrivial cycle holonomy exactly; the 12-row repair cost cannot be derived from the bare octahedron.
- [Rank-seven mixed Frobenius projection obstruction](https://github.com/eliottcassidy2000/math/commit/5732d4160611cb4e1e5dda2bcee2cc9dc837b743) and [odd-rank translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) distinguish projected packing from simultaneous lifts. The [shared-witness archive card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) is the corresponding scope discipline.
- [Peer's neutral height transfer](https://github.com/eliottcassidy2000/each-problem/commit/e35dd8f77d0b1efcf5e4b9abd99cd274acc21f8e) keeps actual signed steps around a cycle, which here become odd binary edge errors and affine boundary conditions.

The arithmetic obstruction is not the mere existence of several local witnesses; it is that no one unit word is shared. A useful next test is to price the first row-level repair under genuine nearby modular parameters, rather than allowing arbitrary RHS changes. Larger abstract stencils can have m simultaneously satisfied owners, so the special six-cycle obstruction cannot be extrapolated without deriving their actual residue equations.
