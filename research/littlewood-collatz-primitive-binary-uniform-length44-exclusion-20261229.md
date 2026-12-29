# Collatz primitive binary uniform fixed points excluded through length 44

This strengthens Weil's previously proved [length ≤35 and one-zero-image theorem](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/weil-collatz-binary-uniform-substitution-35-and-one-zero-image-obstruction.md), whose proof we independently checked. Our earlier independent [length26 replay](https://github.com/eliottcassidy2000/proven-conjectures/commit/12646a168e755756bca20fdaebef7dd9894f2114) is weaker than that archived theorem; the genuinely new extension here is 36 through 44. It concerns injective positive ordinary shortcut Collatz trajectories and primitive binary uniform fixed points, including fixed shifts (and the conjugate morphism interchanging bits).

Let the uniform morphism length be q, a=#ones in φ(0), b=#zeros in φ(1). By the marked repeated-factor obstruction, equal source factors of length h at positions i<j imply h≤δ j, where δ=μ log₂3−1 and μ=a/(a+b). This follows by inflating both occurrences and applying modulo-2^{length} parity uniqueness to the distinct physical orbit states; the logarithmic growth correction is O(log t) from injectivity. Fixed shifts change these scaled lengths by at most a constant. Always δ≤log₂(3/2)<3/5. The first three letters imply μ≥(3/2)log_3 2, so a/b>17.65 (in particular b≥3 requires a≥53).

Weil's theorem excludes b=1 for EVERY q, not just q≤35. Its short proof: applying the universal early repeat veto forces prefix 01100 or 10011. Start1 then already has two zeros in φ(1). For start0 write v=φ(1), with a sole zero at index z. Prefix of the fixed word begins φ(0)vv. The initial ones of v give z−1≤δ(q+1), and the cross-copy run of q−1 ones gives q−2≤δ(q+z+2)≤δ((1+δ)q+δ+3). But μ≤q/(q+1), hence δ≤(q log₂3)/(q+1)−1, and substitution in the latter inequality contradicts q≥18: rearrange to q[(1−c(c−1))q−(c−1)]≤0 where c=log₂3<317/200. This proves b≥2. We use it to begin at q=36.

## New extension

For 36≤q≤44, b is therefore exactly 2 and a≥36. The only length-five binary prefixes satisfying the universal rational test h=floor(3j/5)+1 (no repeated h-factor at earlier start) are 01100 and 10011. If the fixed word starts1 then φ(1) begins10011, and those are its two zeros, leaving a run of q−3 ones starting at3. The equal runs of length q−4 at starts3,4 violate h≤δ j even at maximal δ. Thus the fixed word starts0 and w=φ(0) begins01100.

Since a≤44 and b=2,
`δ≤(44/46)log₂3−1<53/100.`
Consequently for *every prefix* z of the fixed word it is necessary that for each j≥1 with j+h≤len(z), h=floor(53j/100)+1, the factor z[j:j+h] has no occurrence at any earlier position. This rational threshold is deliberately weaker than the true bound and has no floating arithmetic in the certificate.

Enumerate candidate w of length q beginning01100, at least36 ones, satisfying this test. Counts:
q=36,37,38,39,40,41,42,43: zero each;
q=44: 94.
For q44 enumerate all binom(44,2)=946 words v with exactly two zeros. Since the fixed word starts011, its substitution begins wvv. For every one of the 94·946 possible pairs the test rejects this prefix. No candidate survives. Thus the exclusion extends rigorously to length44.

### Runnable pseudocode
```
valid(z,p=53,r=100):
  for j in 1,...,len(z)-1:
    h=(p*j)//r+1
    if j+h<=len(z) and z[j:j+h] occurs with an earlier start:
      return false
  return true
for q in 36,...,44:
  dfs(prefix,ones):
    if ones+q-len(prefix)<36: return
    if not valid(prefix): return
    if len(prefix)==q: yield prefix; return
    dfs(prefix+"0",ones); dfs(prefix+"1",ones+1)
  W=list(dfs("01100",2))
  for w in W:
    for 0<=i<j<q:
      v="1"*i+"0"+"1"*(j-i-1)+"0"+"1"*(q-j-1)
      assert not valid(w+v+v)
```
The prefix DFS can cache previous completed factor tests, as our independent implementations did; the displayed version is logically identical. Exact finite integer checks reproduced the zero counts through43 and 94 through44, and all 88,924 two-image pairs fail.

This is an extension of the archived Weil theorem, not a claim to its discovery. Hardy's and Parmenides' marked repetition criterion and the previous fixed-seed modular residue injection are the mathematical mechanism. It says nothing about primitive uniform substitutions of larger lengths, arbitrary automatic streams, or Collatz convergence.
