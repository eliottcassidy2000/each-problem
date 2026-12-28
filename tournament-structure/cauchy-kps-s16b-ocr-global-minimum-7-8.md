# The score-linear OCR plateau is a global minimum, not a limit

Transfer 915, [KPS S16b](https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85), whose commit claims OCR(7)=OCR(8)=120/131 and extrapolates a plateau rather than convergence to one. The accompanying pinned output file is empty; the claimed small fractions can nevertheless be recovered exactly from the independent uniform labelled path-block law.

Define OCR here precisely as the squared Pearson correlation of the Hamilton path count H with the centered squared-score statistic, under independently fair arc orientations of a labelled n-tournament, n≥3. This is the linear-score OCR, not nonlinear conditioning on the entire score sequence or a uniform-unlabelled measure.

**Theorem.** For all n≥3, OCR(n)≥120/131, with equality **exactly n=7,8**. Moreover
```
OCR(n)=1−1/n+4/(3n²)+19/(3n³)+O(n^−4).
```
The small plateau is thus the global trough of this specified observer, not an asymptotic plateau. The proof gives a natural finite verification cutoff.

## Exact arithmetic formula

Use the normalized count F=H/(n!/2^(n−1)), and let V be its variance. Its degree-two Walsh component is precisely the affine centered score-square read, and the orthogonal remainder has higher degree. Hence OCR=V_1/V with V_1=2(n−2)/[n(n−1)]. The exact even path-block variance formula (also the p=1 specialization of [the mixed three-state formula](https://github.com/eliottcassidy2000/each-problem/commit/d49f06444498a46be5f721d5527e516511ef2740)) is
```
V = Σ_(1≤r<(n/2)) V_r,
V_r = 1/(n)_(2r) Σ_(1≤j≤min(r,n−2r)) 2^j binom(r−1,j−1) binom(n−2r,j).
```
The normalized score projection identifies the degree-two portion exactly, so the linear regression claim needs no score-distribution approximation.

## Global tail cutoff

For r≥2 with r≤n/4 and j≤r, use
(n−2r)_j/(n)_(2r) ≤ (2/n)^(2r−j) ≤ (2/n)^r.
This follows by comparing the numerator to (n)_j and bounding every factor of the remaining denominator by n/2. Bound the sum over j of coefficient 2^j binom(r−1,j−1)/j! by 2^r·2^(r−1). Hence V_r≤(8/n)^r/2. At n≥256 the sum of these low r≥2 terms is at most 32/[n²(1−8/n)] ≤1024/(31n²).

For r>n/4 use (n)_(2r)≥(n/e)^(2r) (geometric mean of the first 2r falling factors is at least that of n!, which is ≥n/e) and (n−2r)_j≤n^j. With the same composition bound this gives V_r≤(4e²/n)^r/2<(30/n)^r/2. Because r>n/4≥64, the sum is at most (30/n)^6/[2(1−30/n)]<1/n² for n≥256, by direct integer comparison at 256 and monotonicity. Thus V−V_1<35/n², while V_1≥3/(2n) for n≥256. The relative residual is <70/(3n)≤70/768<11/120. This implies OCR>120/131 throughout that infinite tail. No limiting numerical extrapolation is needed.

## Exact finite certificate

Only n=3,...,255 remain. Multiply the variance equation by n! to remove its denominator. Put W=Σ_r (n−2r)! Σ_j 2^j C(r−1,j−1) C(n−2r,j). Then n!V=W and n!V_1=2(n−2)(n−2)!. Compare 131 times the latter with 120W. This exact check gives zero only at 7 and 8 and no negative result. First values:
```
[
  {
    "n": 3,
    "R2": "1/1",
    "VarH": "3/4",
    "val": 1,
    "V": "1/3"
  },
  {
    "n": 4,
    "R2": "1/1",
    "VarH": "3/1",
    "val": 1,
    "V": "1/3"
  },
  {
    "n": 5,
    "R2": "18/19",
    "VarH": "285/16",
    "val": 0.9473684210526315,
    "V": "19/60"
  },
  {
    "n": 6,
    "R2": "12/13",
    "VarH": "585/4",
    "val": 0.9230769230769231,
    "V": "13/45"
  },
  {
    "n": 7,
    "R2": "120/131",
    "VarH": "206325/128",
    "val": 0.916030534351145,
    "V": "131/504"
  },
  {
    "n": 8,
    "R2": "120/131",
    "VarH": "371385/16",
    "val": 0.916030534351145,
    "V": "131/560"
  },
  {
    "n": 9,
    "R2": "1008/1097",
    "VarH": "108849825/256",
    "val": 0.918869644484959,
    "V": "1097/5184"
  },
  {
    "n": 10,
    "R2": "2880/3121",
    "VarH": "309681225/32",
    "val": 0.9227811598846524,
    "V": "3121/16200"
  },
  {
    "n": 11,
    "R2": "3265920/3523279",
    "VarH": "549367278075/2048",
    "val": 0.9269546919219284,
    "V": "3523279/19958400"
  },
  {
    "n": 12,
    "R2": "9072000/9743981",
    "VarH": "4557990712275/512",
    "val": 0.9310362982029624,
    "V": "9743981/59875200"
  }
]
```
Reproduction with Python standard library (the actual exact integer replay used the same binomial recurrence with JS BigInt):
```python
from math import comb, factorial
eq=[]
for n in range(3,256):
    W=sum(factorial(n-2*r)*sum(2**j*comb(r-1,j-1)*comb(n-2*r,j)
            for j in range(1,min(r,n-2*r)+1))
            for r in range(1,(n-1)//2+1))
    d=131*2*(n-2)*factorial(n-2)-120*W
    assert d>=0,n
    if d==0:eq.append(n)
assert eq==[7,8]
```

## Asymptotic and correction

The same bounds for n large make Σ_(r≥5)V_r=O(n^−5). Direct expansion of r=1,...,4 gives
```
V_1=2/n−2/n²−2/n³−2/n⁴+O(n^−5)
V_2=2/n²−4/n³−14/n⁴+O(n^−5)
V_3=4/(3n³)−4/n⁴+O(n^−5)
V_4=2/(3n⁴)+O(n^−5).
```
Hence V=2/n−14/(3n³)−58/(3n⁴)+O(n^−5), in agreement with the archived corrected variance expansion. Dividing by V yields the stated OCR asymptotic. This also shows exactly why the low-order plateau cannot constrain the limiting value. For instance n=9 already increases to 1008/1097.

The [conditional spectral mean blindness](https://github.com/eliottcassidy2000/each-problem/commit/99a16e4f2d331e8aaf9d3369b9eddd077b51413c) is a different invariant with zero explained mean variance. [The rare-missing-edge crossover](https://github.com/eliottcassidy2000/each-problem/commit/d49f06444498a46be5f721d5527e516511ef2740) shows that even the exact score-linear asymptotic changes when absence is allowed. No deterministic Hamilton bound, nonlinear conditional predictor equality, or universal directed-network OCR principle is claimed.
