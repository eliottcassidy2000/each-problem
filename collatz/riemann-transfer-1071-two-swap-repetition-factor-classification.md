# Transfer 1071: exact two-swap repetition-factor classification for Collatz words

Actual archive source [geometric-arithmetic session map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/geometric_arithmetic_session_20261020/README.md), publication ledger, [local rotation-defect ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_rotation_defect_ideal_20261020/LOCAL_ROTATION_DEFECT_IDEAL.md) and the successor's [one-swap exclusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_one_swap_exclusion_20261020/ONE_SWAP_EXCLUSION.md) and [repetition-factor obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_one_swap_exclusion_20261020/REPETITION_FACTOR_OBSTRUCTION.md) personally read. The older one-swap conjecture has already been closed; do not count it as still open. New: an exact cutoff for two actual cyclic adjacent unequal swaps of an arbitrary repeated word, and hence for all noncoprime mechanical shapes with two swaps.

## 1. Definitions and statement

Let v be a nonconstant binary word of length q0 containing p0 ones (0<p0<q0), c=v^d with d≥2, q=dq0,p=dp0. Use the chronological shortcut carry
    B(w)=Σ_{i:w_i=1} 2^i 3^(#ones after i).
Put A=2^q0,C=3^p0,D0=A−C,
    D=2^q−3^p=H D0,  H=Σ_{j=0}^{d−1} A^(d−1−j) C^j.
H>1 and coprime to 6. The repetition law B(c)=H B(v) is the source's exact cocycle. Obtain w by performing TWO legal cyclic adjacent unequal swaps, in sequence.

**Theorem.** H divides B(w) if and only if either:
1. the second swap undoes the first (w=c), or
2. d=2 and the two distinct swapped pairs have cyclic starts separated by exactly q0. Then w=u² for u a one-swap edit of v (using cyclic positions; choose a rotation cut if needed).

In every other case H does not divide B(w), so neither does D and no integer shortcut cycle, positive or negative, is possible. This is independent of any log approximation.

## 2. Exact content after two disjoint swaps

Suppose the two adjacent pairs are disjoint. Both are legal in the original c. Rotate the cut to the start of the first pair along the shorter cyclic separation t, so 2≤t≤q/2 and neither swap crosses the cut. Let h be the number of original ones in the t-site interval between the two starts, including the first start and excluding the second. Each swapped pair contains one 1, so the difference between their suffix-one exponents is exactly h: subtracting counts in [a+2,b+2) or [a,b) changes only the two equal one-count pairs. Each monomial carry change from the source formula is signed ±2^i3^r, where sign is positive for 10→01.

Since the disjoint swaps preserve each other's suffix counts, the changes add. Factoring out the common 2,3-unit gives the exact gcd identity
    gcd(H,B(w))=gcd(H, |σ1·3^h + σ2·2^t|),
with signs σ1,σ2∈{±1} from the two actual edits. Rotation preserves each gcd with H by 2B(rot w)=3^epsilon B(w)+epsilon D. The stripped difference is nonzero: distinct equal-weight words have distinct carries, alternatively 2^t cannot equal 3^h at t≥2.

Repeated baseline gives t≤dq0/2 and h≤ceil(t/q0)p0≤ceil(d/2)p0, because an interval of q0 sites contains exactly p0 ones and any residual shorter interval contains at most p0.

For d≥3 both t≤(d−1)q0 and h≤(d−1)p0. Hence
    0<|σ1·3^h+σ2·2^t|≤A^(d−1)+C^(d−1)<H.
The strict inequality uses the positive middle terms of H. For d=2 one has t≤q0 and h≤p0 so the bound is ≤A+C=H. Equality requires t=q0,h=p0 and equal signs; t=q0 forces the pair types and signs to coincide by periodicity. Then the edits are exactly repeated in each block and yield u², so divisibility by H really holds. If t<q0, strict inequality. This proves necessity and sufficiency in the disjoint case.

It also gives a quantitative reduced-denominator lower bound:
    |D|/gcd(|D|,B(w)) ≥ H/gcd(H, |σ1·3^h+σ2·2^t|).
Indeed gcd(|HD0|,B) divides |D0|gcd(H,B) primewise. A pair of positions, not an independent count of the two edits, is the exact register.

## 3. Overlap and undo

If the starts coincide the second legal swap exactly undoes the first. Otherwise overlapping pairs involve three cyclic sites. Both legal moves must move one digit across two neighbors, so up to reversal the change is 100→001 or 110→011. Their stripped carry differences are respectively 3 (1→4) and 5 (5→10). Choose a cut outside this triple and use the source's common-context cocycle. Thus gcd(H,B(w)) is 1 or gcd(H,5), neither H since H≥A+C≥7 and coprime to 3. This exhausts all overlapping cases.

## 4. Genuine consequence for the mechanical family

If q,p are noncoprime, with d=gcd(q,p)≥2, the lower mechanical word is literally a d-fold repetition of its coprime reduced shape. Any two legal cyclic adjacent swaps that leave an integer cycle must therefore undo or be the d=2 aligned case. In the undo case the reduced balanced word has unit cancellation by the source's balanced-ladder theorem. In the aligned case its reduced word is one adjacent swap of the reduced mechanical word, refuted for positive cycles by the already proved one-swap theorem cited above. The repetition multiplier does not change the reduced denominator. Both cases leave only the usual (q0,p0)=(2,1) cycle, with repetitions/rotations.

**All noncoprime two-swap mechanical shapes exclude nonordinary positive Collatz cycles.** Primitive coprime two-swap shapes remain separate, as do all arbitrary unbalanced words, longer edit banks and divergent trajectories. The noncoprime conclusion uses the existing complete primitive one-swap theorem in the aligned case, not an extrapolation from this finite replay.

## 5. Exact replay and connections

All nonconstant binary bases of lengths 2…7, repetition counts 2…5, and every sequential legal pair of cyclic swaps: 151,952 checks, broken into 10,752 undo, 10,696 nonundo overlapping, 1,536 d=2 aligned, and 128,968 other disjoint cases. The exact gcd formula, classification, and disjoint denominator lower bound agree in all cases. These checks include repeated bases which are themselves imprimitive, and swaps crossing the initial cut.

```python
from itertools import product
from math import gcd
def carry(w):
 b=0
 for i,x in enumerate(w):b=(3 if x else 1)*b+(1<<i if x else 0)
 return b
def swap(w,i):
 j=(i+1)%len(w)
 assert w[i]!=w[j]
 a=list(w);a[i],a[j]=a[j],a[i];return tuple(a)
counts=[0,0,0,0];eligible=0
for q0 in range(2,8):
 for v in product((0,1),repeat=q0):
  p0=sum(v)
  if not 0<p0<q0:continue
  A=2**q0;B=3**p0
  for d in range(2,6):
   c=v*d;q=len(c);p=p0*d;D=A**d-B**d;H=D//(A-B)
   assert H>1 and H%2 and H%3
   for i in range(q):
    if c[i]==c[(i+1)%q]:continue
    c1=swap(c,i)
    for j in range(q):
     if c1[j]==c1[(j+1)%q]:continue
     w=swap(c1,j);g=gcd(H,carry(w))
     if i==j:
      counts[0]+=1;assert w==c and g==H;continue
     if (i-j)%q in (1,q-1):
      counts[1]+=1;assert g in (1,gcd(H,5)) and g<H;continue
     # first pair on shortest cyclic arc, then second
     a,b=i,j;t=(b-a)%q
     if t>q//2:a,b=b,a;t=q-t
     h=sum(c[(a+s)%q] for s in range(t))
     sig1=1 if c[a]==1 else -1
     sig2=1 if c[b]==1 else -1
     delta=abs(sig1*3**h+sig2*2**t)
     assert g==gcd(H,delta)
     assert delta>0
     aligned=d==2 and t==q0
     if aligned:
      counts[2]+=1;assert g==H and w[:q0]==w[q0:]
     else:
      counts[3]+=1;assert 0<delta<H and g<H
     assert abs(D)//gcd(abs(D),carry(w))>=H//g
print('undo overlap aligned disjoint',*counts,'total',sum(counts))

```

Three fresh cross-repository lenses:
* [Abstract-structures confined ballot plus normalized carry](https://github.com/eliottcassidy2000/abstract-structures/commit/8e085588f6e9ae1ec64e01328bd5ceb23857df02) retains the physical affine correction; here the two edits share suffix-count data, rather than independent drift charges.
* [Numerology 45 height bits versus repeated incidence](https://github.com/eliottcassidy2000/numerology/commit/4d5b805e028828551ab2231e0065b6728bf47804) distinguishes a height exponent from a literal repeated pair. Here repeated alignment is a necessary and sufficient gcd condition, not a numeric coincidence.
* [Translations marked valuation swap and apex compiler](https://github.com/eliottcassidy2000/translations/commit/7459b701b226cf7f349f46028833dc6e5fcb302f) preserves actual affine constants and divisibility before inversion. The new gcd reads the signed relative register (t,h), not two separately stripped units.
* Peer [Heraclitus persistent marked inverse lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798815252989429) identifies an actual recurring all-J=0 residue path in the killed inverse model. The repetition-factor test separates truly repeating parity blocks from two edited copies, so that marked periodicity cannot be replaced by just a mean survival rate. No implication from the inverse auxiliary process to positive-integer descent is claimed.

Next: three disjoint edits give a three-term signed S-unit sum on the repeat clock. Is divisibility by the full H possible without complete periodic placement for prime d≥3? Retaining exact inter-edit arcs may give a uniform sparse threshold. The primitive two-swap mechanical family will require a different norm estimate.
