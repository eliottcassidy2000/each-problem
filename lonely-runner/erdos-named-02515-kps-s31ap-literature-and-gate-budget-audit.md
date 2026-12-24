# KPS S31ap: resolve induction-base flag and sharpen the published prime-gate arithmetic budget

Archived source [S31ap](https://github.com/eliottcassidy2000/math/blob/26552329ecdb65b83b9be948a3f7bdf26d4ac951/agents/broadcast/MSG-1370-from-kind-pasteur-2026-06-28-kps-s31ap-improved-proof-rout.md) explicitly asks whether arXiv:2604.23906 is genuine and proves the induction base through 13 runners. Verified against primary sources on 2026-12-24.

## Current literature (different claims from our archive's partials)

* [Sungkawichai–Trakulthongchai, arXiv:2604.23906v1 (April 2026), Theorem 1.3](https://arxiv.org/html/2604.23906v1#S1.Thmtheorem1) states LRC(k) for k<=12 nonzero integer speeds, i.e. through 13 total runners under stationary-observer normalization. The cited preprint exists and states the needed base.
* [Jaan Allikvere, arXiv:2609.02604v2 (September 24 2026)](https://arxiv.org/abs/2609.02604v2) claims computer-assisted proofs through 15 total runners, including 14 and 15 in Theorem 1.1. Its [full text, sections 3–6](https://arxiv.org/html/2609.02604v2) gives a sharper projected lattice/Gram–Schmidt flag bound and modular prime certificates; code/audits are archived at [14-runner archive](https://doi.org/10.5281/zenodo.22066772) and [15-runner archive](https://doi.org/10.5281/zenodo.22667683). Section 6 explicitly states no complete independent reimplementation/formal verification. Do not equate preprint claims with our own checked proof. The v1 Lemma 4.1 notes and addresses a vacuous trailing c=0 step in predecessor logs, via checking residual unit-tight tuples and invoking the predecessor polynomial argument; v2 §6 reports 1092 residual tuples over 91 relevant primes. We have checked the statements and the arithmetic budgets below, NOT replayed those large computations.
* [Perarnau–Serra survey](https://arxiv.org/abs/2409.20160), theorem 13 as discussed in its bounds section: the Chen–Cusick 1/(2k−3) bound applies when 2k−3 is prime, with k nonzero speeds. For fourteen total runners k=13 gives p=23. But the September preprint claims the much stronger 1/14 case; the historical project target should now be framed as independent verification, simpler analytic proof, or progress at larger k, not the first claimed 14-runner proof.

These distinctions resolve the historical June citation flag; no unrestricted conjecture is solved. The [Fejér homometry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2404a414a319c989632cb6c885d2655dc4269e32) still matters for an independent analytic route.

## Extra exact multiplicative gate budget

The current v2 preprint uses projected flag bound on log(product v_i) below 341.031991 for k=13 (14 runners) and the sufficient prime sum 401.9846 for k=14 (15 runners), after factoring 360360. Given those published bounds and each selected prime's verified forcing status, we can strengthen its stated 61-gate and 71-gate arithmetic aggregation.

For any counterexample in k nonzero speeds, every integer d in 2..k+1 divides at least one speed: otherwise time 1/d is a witness. Thus lcm(2,...,k+1) divides the product, by disjoint maximal prime powers. For k=13 the forced divisor is **also** 360360 (same as k=14). All published k=13 gates exceed 13, so multiplying the gate product by 360360 uses coprime factors. This is precisely the paper's Lemma 3.10 but applied to its 14-runner bound too.

For a FIXED certified prime pool, the maximal log mass of m gates is obtained by retaining the m largest. The worst deletion of r gates removes the r largest. The numerical results below are certified with rational log intervals, not approximated threshold arithmetic.

| pool, forcing bonus | full log mass | minimum retained count (within pool, sufficient via log criterion) | worst arbitrary omissions tolerated |
|---|---:|---:|---:|
| k13, 61 primes, no lcm bonus | 353.77255929 | 59 | 2 |
| k13, same 61 plus log(360360) | 366.56741810 | **56** | **4** |
| k14, 71 gates, threshold 401.9846 already includes lcm | 408.82331737 | **70** | **1** |

In k13 the 56 largest are every certified prime 199..547 (drop 83,139,167,181,191); their total with lcm bonus is >341.64533929, while the top 55 total <336.35203447. Deleting any four from the original 61 leaves at least 341.45421851 with the bonus. Removing the five largest instead leaves <335.22177051, so this particular sufficient numerical threshold is not guaranteed under five arbitrary failures. Without applying the lcm bonus the top 59 already suffice and any two omissions are tolerated.

For k14 drop smallest 89 to get >404.33468100 from 70 gates, while top 69 <399.45948369. Even dropping largest 569 still gives >402.47943694. Removing two largest leaves <396.14615732, below this sufficient threshold. This does NOT conclude that 56 or70 modular gates are necessary for any proof; only minimal subset size of these particular certified pools under the stated log test. A failed gate or a failed audit must not be counted.

## Integer interval replay

Expand log(p) via e log2 + log(p/2^e), with 2^e<=p<2^(e+1). For ratio y∈[1,2], a/b=(y-1)/(y+1)≤1/3. log(y)=2 sum_{j>=0}(a/b)^(2j+1)/(2j+1). Truncate at 20 terms, scale by S=10^18 and floor each integer term for lower bound. Upper is lower+20+ceil(S*2*(a/b)^41/[41*(1-(a/b)^2)]). Every component uses integers; the same method gives log2. Table of exact scaled endpoint intervals (divide values by 10^18), in order full, smallest sufficient retained, one fewer, worst tolerated deletion, one more:
```json
[
 {
  "key": "a",
  "all": [
   "366567418105070233245",
   "366567418105070244942"
  ],
  "min": [
   "341645339292413733251",
   "341645339292413744129"
  ],
  "prior": [
   "336352034467689240942",
   "336352034467689251652"
  ],
  "drop": [
   "341454218517983481119",
   "341454218517983491976"
  ],
  "dropNext": [
   "335221770501432958476",
   "335221770501432969144"
  ]
 },
 {
  "key": "b",
  "all": [
   "408823317378586100831",
   "408823317378586113955"
  ],
  "min": [
   "404334681008853961067",
   "404334681008853974044"
  ],
  "prior": [
   "399459483685652809605",
   "399459483685652822414"
  ],
  "drop": [
   "402479436944459770017",
   "402479436944459782931"
  ],
  "dropNext": [
   "396146157316320079740",
   "396146157316320092444"
  ]
 },
 {
  "key": "c",
  "all": [
   "353772559294304857185",
   "353772559294304868503"
  ],
  "min": [
   "344419244753377567662",
   "344419244753377578665"
  ],
  "prior": [
   "339301250940960812639",
   "339301250940960823474"
  ],
  "drop": [
   "341174691213036394669",
   "341174691213036405567"
  ],
  "dropNext": [
   "334915109748971471872",
   "334915109748971482560"
  ]
 }
]
```
Here key a is 61-pool plus lcm, b is 71-pool, c is 61-pool without bonus. Exact prime lists from the primary paper:
```json
{"P13":[83,139,167,181,191,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547],"P14":[89,131,149,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,241,239,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569]}
```
All prime entries can be verified by trial division, no duplicate primes, and the lcm is coprime to each P13 prime.

Standalone arithmetic replay:
```python
from math import isqrt,lcm
S=10**18
def atanh(a,b):
    lo=sum(2*S*a**(2*j+1)//(b**(2*j+1)*(2*j+1)) for j in range(20))
    num=2*S*a**41*b*b;den=b**41*41*(b*b-a*a)
    return lo,lo+20+(num+den-1)//den
L2=atanh(1,3)
def logint(n):
    e=n.bit_length()-1;b=1<<e;a0,a1=atanh(n-b,n+b)
    return e*L2[0]+a0,e*L2[1]+a1
def isprime(n):return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
P13=[83,139,167,181,191]+[p for p in range(199,480) if isprime(p)]+[487,491,499,503,509,521,523,541,547]
P14=[89,131,149,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,241]+[p for p in range(239,570) if isprime(p) and p!=241]
assert len(set(P13))==61 and len(set(P14))==71
assert all(map(isprime,P13+P14))
assert lcm(*range(2,15))==lcm(*range(2,16))==360360
def total(P,l):
    L=[logint(p) for p in [l]+P]
    return sum(x[0] for x in L),sum(x[1] for x in L)
for P,l,threshold,k,r in [(P13,360360,341031991*10**12,56,4),(P14,1,4019846*10**14,70,1),(P13,1,341031991*10**12,59,2)]:
    P=sorted(P,reverse=True)
    assert total(P[:k],l)[0]>threshold>total(P[:k-1],l)[1]
    assert total(P[r:],l)[0]>threshold>total(P[r+1:],l)[1]
```

This is an independent exact arithmetic/log-budget check and small simplification within the claimed computer-assisted proofs. The modular forcing and projected-lattice flag proofs are cited hypotheses here. Do not label the papers independently certified by this calculation, and no larger-runner LRC result is claimed.
