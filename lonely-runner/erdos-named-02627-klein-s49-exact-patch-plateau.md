# S49: exact patch plateaux and all-height uniqueness at fourteen

Named chronological index 2627, receipt 345; [Klein S49/HYP-3753](https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad). Let m≥3, P=[1,m] minus k, and r>m. Clearance is M(S)=max_t min_{s in S} ||st||. The archived generic plateau 1/k is false for the lower half of holes; the actual plateau and its full periodic parameter set are exact.

**Theorem.** Put H=M(P). If 2k>m, H=1/k and M(P∪{r})=H iff k does not divide r. Thus the natural density of plateau patches is 1−1/k. If 2k≤m, let D=min{d≥m+k+1:gcd(d,k)=1}. Then H=2/D and M(P∪{r})=H iff r mod D is not 0,k,−k. The density is 1−3/D. All other patches strictly lower H. In the lower case the maximizing times of P are exactly ±u/D mod 1, where ku≡1 mod D. These are statements for every r, not finite scans.

**Proof.** The [exact punctured core bound](https://github.com/eliottcassidy2000/each-problem/commit/7b33dd6c5f19173adad1a1324e13decf46c91a54) gives H and the following inequalities. In the upper half the retained speeds 1,...,k−1 force H≤1/k. At equality the k points 0,t,...,(k−1)t are equally spaced, since all pair differences have circular distance ≥1/k. Thus t=a/k, gcd(a,k)=1, and every retained speed is nonzero mod k. At these times r clears iff k∤r. (Here k≥2.)

For 2k≤m use the core proof: any maximizing time has clearance H>1/(m+1); reflect so t=a/k+δ with δ>0, gcd(a,k)=1. Let b be the largest integer ≤m with ab≡−1 mod k. For k=1 use a=0, b=m. The short k-chain gaps produce H≤2kδ and H≤1/k−bδ, so H≤2/(2k+b). The smallest unit b in [m−k+1,m] is D−2k. Equality at H=2/D forces b=D−2k, δ=1/(kD), and aD≡−1 mod k. Hence t=(aD+1)/(kD)=u/D with ku≡1 mod D, uniquely up to reflection. Conversely this t gives clearance 2/D because among [1,m] only k maps to ±1 mod D (D−k>m), and no speed maps to 0. At the peak r preserves H exactly when its residue under multiplication by u avoids 0,±1, equivalently r avoids 0,±k mod D. Compactness makes loss strict whenever all maximizing times are removed. No limiting heuristic is used.

**Finite height fence and n=14 classification.** For T=1/(m+1), H≥1/m>T. Around a maximizing time, the m-Lipschitz core clearance exceeds T in an open interval of length at least 2(H−T)/m. If the patched maximum is ≤T, the whole interval must lie in one connected bad arc of the added speed (length 2T/r). Thus r≤mT/(H−T)≤m². At m=13 all k=1,...,13 and r=14,...,169 can therefore be checked exhaustively. The only nontrivial one-replacement system attaining M=1/14 is k=12,r=24. This closes the archive's finite-height uniqueness *for this one-patch class*, not general tight-set uniqueness or LRC(14). The mother's AP itself has M=1/14. The LCM cover remains a construction, not a global minimum proof.

**Exact replay.** 9,790 choices m=3..24,k=1..m,r=m+1..3m match the plateau test. For order fourteen all 2,028 choices through height169 checked; sole equality above. For each S the minimum of triangular distance tents is piecewise affine and all maxima occur at rational a/d with 1≤d≤2 max S. Evaluate reduced a/d∈[0,1/2] by exact integer residues (reflection), compare by cross-products:
```python
from math import gcd
from fractions import Fraction
def M(m,k,r):
    S=[v for v in range(1,m+1) if v!=k]+[r]
    return max(Fraction(min(min(v*a%d,d-v*a%d) for v in S),d)
       for d in range(1,2*r+1) for a in range(1,d//2+1) if gcd(a,d)==1)
for m in range(3,25):
 for k in range(1,m+1):
  D=m+k+1
  while gcd(D,k)>1: D+=1
  H=Fraction(1,k) if 2*k>m else Fraction(2,D)
  for r in range(m+1,3*m+1):
   good=r%k!=0 if 2*k>m else r%D not in {0,k,D-k}
   assert (M(m,k,r)==H)==good
assert [(k,r) for k in range(1,14) for r in range(14,170)
        if M(13,k,r)==Fraction(1,14)]==[(12,24)]
```

**Archive lenses and collaboration.** [S49 patch tuning](https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad) labels the hole but confuses its maximum for lower-half holes; our exact primitive peak repairs the label. [Klein S147 divisibility vs clearing](https://github.com/eliottcassidy2000/math/commit/bd3c7e8114d59a943d3cfe9a6759fdc7042af97b) distinguishes literal modulus loss from higher clearance: here a single marked unit determines the plateau rather than all residues. [Codex S659 marked deck derivative](https://github.com/eliottcassidy2000/math/commit/3ec691d9263be3c7b9d8a69859ae36a8addfe2f2) identifies the need to keep deletion side channels; the two lower-half peaks are precisely the side channel omitted by the scalar H. The [peer's twin contraction/physical edge orbit result](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4) distinguishes rooted physical orbits from simple metagraph adjacency; analogously the scalar core maximum and the peak stabilizer are different registers. The complete plateau set is the finite residue test on that marked stabilizer. The complementary exceptional residue classes need separate first-loss estimates; no unrestricted conjecture solved.
