# Off-clock stationary donors: two genuine annulus hits at one ten-letter prefix

Use the positive shortcut T(n)=n/2 (even), (3n+1)/2 (odd). This addresses a different observation from the [synchronized fiber law](https://github.com/eliottcassidy2000/each-problem/commit/44727e1f84b04b15a1099568a9d2191eaff9a05c). Background: [Principia Collatz campaign, verified ledger 835–840](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d/data). The argument below is elementary, not a Lean replay.

Assume nonnegative weights W(n)=p(n)/n obey W(n)=W(Tn)/2 for even n and W(n)=3W(Tn)/2 for odd n. Let a be the least positive integer of positive weight; it must be odd. Put y=(3a+1)/2. Let Δ(y) be the sum over n≤y in residue 2 modulo 3 minus one third of the full sum up to y, all weighted by W. Each residue-two label has a unique odd parent (2n−1)/3 at most a. Thus the residue-two mass is exactly W(y)=(2/3)W(a), and

    Δ(y) = W(a)/9 − (1/3) Σ_{a<n<y} W(n).                      (1)

### Changing the odd count and the clock together

Write T_w(a)=(3^q a+A_w)/2^k for the actual length-k word w with q odd letters. Take a candidate word v of length k−d with q−r odds. For 1≤r≤q and 0≤d≤k the exact test

    A_w ≡ 2^d A_v mod 3^(q−r)                                   (2)

produces the integer

    n = (3^r/2^d)(a+A_w/3^q) − A_v/3^(q−r).

Indeed the numerator after putting it over 2^d·3^(q−r) is automatically divisible by 2^d because 3^q a+A_w is divisible by 2^k. This n is positive and follows v to T^k a: the given integer endpoint makes the affine numerator divisible by the required power of two, forcing each parity letter successively, and reverse steps from a positive integer give positive integers when integral. In particular

    W(n)/W(a)=2^d/3^r.                                            (3)

Equal weight is impossible for a genuine shift. It is not necessary: more than one third already suffices to make (1) negative. At the same clock r≥1 makes n too large for the annulus for large a; increasing the odd count instead makes the rival too small. Both statements follow from the same affine formula and 0≤A_v/3^(#odd)<2^k.

For each r choose the **smallest d with 2^d>2·3^(r−1)**. The ratio R=3^r/2^d lies in [3/4,3/2), and 3/2−R≥2^(−d). When d≤k and a>(k+1)2^k, the n of (2) is strictly below y. Indeed every T^i a≥a by minimality, so

    1+A_w/(a·3^q) = ∏_{i<k, odd step} (1+1/(3T^i a))
                   ≤ exp(k/(3a)) ≤ 1+k/(2a).

Thus n≤R(a+k/2)<3a/2. It cannot equal a by (3); a smaller n contradicts minimality, and an intermediate n has weight >2W(a)/3. Either way (2) excludes positive contrast. If R<1 then 1−R≥2^(−d), so n<a already. Larger d need not be tested for existence of a match at the chosen r: prepend even steps to that shorter v to reach the chosen length. The one exceptional boundary ratio 3/2 is deliberately not used.

### A literal double witness

For every a≡1007 mod 1024, the prefix 1111011100 has q=7 and A_w=2363. The source meets

    n₁=(81a+33)/64      by word 1101 (A=23),
    n₂=(729a+617)/512   by word 1    (A=1).

Both arrive at (2187a+2363)/1024. Direct substitution gives a<n₁<n₂<y throughout that class, with no large-a cutoff. The stationary ratios are 64/81 and 512/729. Hence this prefix forces

    Δ(y) ≤ −845 W(a)/2187.

The two donors are nested along one history but are **different summands** in (1), not two copies of the same source. Intersecting with a≡15 mod 24 gives a≡2031 mod 3072. These are formal exclusions of candidate least sources; no existence of a nonzero stationary profile is assumed as a fact.

### Comparison with earlier tests

Use the same size hypothesis a>(k+1)2^k. At each prefix require the actual odd count and A mod 3^q to identify a single word: a second word would give a distinct equal-weight n within 2^k of a. Also require an odd first letter and 3^q/2^j>3/2 at every prefix length j≥2. A smaller ratio gives an intermediate or smaller forward iterate by the preceding height estimate, and equality is impossible at j≥2. Finally impose (2) for exclusion when R<1 only. Call these the baseline tests. The stronger tests also remove the annulus cases R>1.

The first strict difference is 30 versus 27 words at k=10, including the double witness above. At k=18 the counts are 3160 versus 2499. These are counts of words passing specified necessary tests, not actual escape probabilities or an asymptotic exponent gain. The code stores A only modulo 3^q; updating it by 3A+2^j on odd steps preserves exactly the next required residue.

~~~python
from itertools import product
from collections import defaultdict
T=[{(0,0):['']}]
def words(k):
 if k<len(T):return T[k]
 R=defaultdict(list)
 for (q,A),ws in T[-1].items():
  for l in (0,1):
   t=q+l;B=(A*(1+2*l)+l*2**(k-1))%3**t
   R[t,B].extend(w+str(l) for w in ws)
 T.append(R);return R
weak=[''];strong=['']; first={}
for k in range(1,19):
 W=words(k)
 cand=set(z+c for z in weak for c in '01')
 live=set(z+c for z in strong for c in '01')
 weak=[];strong=[]
 for (q,A),ws in W.items():
  if len(ws)!=1 or ws[0] not in cand: continue
  w=ws[0]
  if k==1 and w!='1':continue
  if k>=2 and 2*3**q<=3*2**k:continue
  ok=True;g=[]
  for r in range(1,q+1):
   d=(2*3**(r-1)).bit_length()
   if d>k:break
   v=T[k-d].get((q-r,A*pow(2**d,-1,3**(q-r))%3**(q-r)))
   if v:
    if 3**r<2**d:ok=False;break
    g.append((r,d,v[0]))
  if not ok:continue
  weak.append(w)
  if w not in live:continue
  if g:
   for r,d,v in g:
    if r not in first:first[r]=(k,w,v,q,d)
  else:strong.append(w)
 print(k,len(weak),len(strong))
print(first)
~~~
