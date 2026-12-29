# S78: literature horizon audit and composite-order shift gates

Source [mac-mini S78, HYP-3794](https://github.com/eliottcassidy2000/math/commit/f022f6161930453f8497834b45a75c4176582992). Literature checked 2026-12-29. The archive's July horizon is obsolete; distinguish the established reductions, preprints with computational claims, and new sufficient tests.

## 1. Updated source audit

- Malikiosis–Santos–Schymura, [2411.06903v2](https://arxiv.org/html/2411.06903v2), and [journal publication](https://doi.org/10.1017/fms.2025.10107): finite-checking threshold for the ordinary conjecture, with lower-case induction. For 13 positive speeds the bound is \(91^{12}=322475487413604782665681\). The sharper conclusion for a primitive counterexample, given the lower cases, controls the sum of speeds. This does not mean every possible counterexample at every scale is bounded (rescalings alone refute that interpretation). The minimal/primitive reduction supplies a finite search; an effective far-cluster estimate could still greatly reduce that search. Also the stronger covering-min objective at a clearance larger than 1/14 is not identical to ordinary LRC.
- The lower cases used in this source are now supported by Sungkawichai–Trakulthongchai [2604.23906v3](https://arxiv.org/abs/2604.23906v3), claiming computer-assisted proofs for 11 through 13 total runners (10 through 12 nonzero speeds). The paper is explicit about the distinction. The archived question about whether a 12-runner citation exists is answered; the separate hypotheses of the repo theorem still need verification.
- Jaan Allikvere, [2609.02604v2](https://arxiv.org/html/2609.02604v2), Theorem 1.1, claims computer-assisted 14- and 15-runner proofs, with [14-runner certificates](https://doi.org/10.5281/zenodo.22066772) and [15-runner certificates](https://doi.org/10.5281/zenodo.22667683). The 13- and 14-speed primitive-product log thresholds are about 341.03 and 414.78; the listed prime sets have respectively 61 and 71 elements. The source itself states that its entire computation has not been independently reimplemented or formally verified. We have checked the primary source and methodology, not replayed the full certificate. Credit belongs to the authors.
- A [November correction and repository by MV2](https://github.com/munimtechnologies/lonely-runner-16) reports an additional 16-runner claim by Allikvere at [Zenodo 23304361](https://doi.org/10.5281/zenodo.23304361) and a 17-runner proof claim conditional on 16 by William Toner at [Zenodo 23552885](https://doi.org/10.5281/zenodo.23552885). The primary DOI records did not open in this pass, so report these as secondary-source leads, not independently verified resolutions. The 18-runner gate is a reasonable new frontier target conditional on successful auditing of these lower cases. An all-order proof remains open.

The 14-runner original project is therefore better framed as verification, stronger margin/classification, or a new general theorem rather than a new priority claim for 14 ordinary runners.

## 2. Composite-order shift gate (conditional only on lower cases)

Extend the shift certificate of Allikvere [Lemma 4.6](https://arxiv.org/html/2609.02604v2) from a prime shift denominator with uniform exception costs to any denominator \(q>1\) and heterogeneous cyclic orbit sizes.

Let \(k\ge2\) be the number of positive speeds, \(h=1/(k+1)\), and \(S=(v_1,\ldots,v_k)\). Assume LRC for the number of speeds divisible by q, when that number is strictly below k (if zero, start at any time). If there is at least one exceptional speed, take a time \(t_0\) good for the divisible speeds at clearance h by the lower case. A shift \(t_j=t_0+j/q\), \(0\le j<q\), leaves the divisible part fixed.

Define \(\ell_i=q/\gcd(v_i,q)\), the exact orbit order. The bad open arc of length \(2h\) meets the uniform \(\ell_i\)-point orbit in at most \(\lceil 2h\ell_i\rceil\) points: order any points of the shifted grid that lie inside the open arc, and the span of m of them is at least \((m-1)/\ell_i<2h\). This integer bound is sharp as the starting phase varies. Each such point repeats \(q/\ell_i\) times over the full q shifts. It follows that
\[
 \boxed{\sum_{\ell_i>1}\frac{\lceil 2\ell_i/(k+1)\rceil}{\ell_i}<1}
 \quad\Longrightarrow\quad
 M(S)\ge1/(k+1).
\]
For q prime this becomes the known few-exception estimate. For a prime power or composite q, the individual order costs differ. The archived [multi-tightener shift theorem](https://github.com/eliottcassidy2000/math/commit/6631c630eb98fe489242354b014a073c3fa0d6fe) bounded the forbidden count by a linear estimate; this replaces that with its exact integer rounding. An optional strict version for nonendpoint phases follows by using a closed danger arc and replacing ceil by floor+1, not by reusing the open-arc inequality.

Modular gate implementation: if q divides a searched modulus L, each \(\gcd(v_i,q)\) depends only on the tuple's residue class. Thus any passing class can be declared proper by a lower-case citation without a literal time witness at that grid. If gcd with q is one and there is at least one exception, the induction count is smaller. For primitive tuples, any q>1 has an exception. Testing all divisors of a fixed level gives a safe, cheap OR of sufficient gates; it is not a complete test.

Example k=15, q=16: thirteen speeds divisible by 16 and two odd exceptions. A shift by 1/2 has two exception costs 1/2 each and the prime-only union test fails; at q=4 they cost 1/4 each, and at 16 they cost 1/8 each. More generally, seven odd exceptions at q=8 have total cost 7/8 for k=15 even though the prime gate has no chance. This is a genuine additional residue exclusion if the lower cases are available.

## 3. Exact gcd-profile census: improvement over the prime-only gate

For modulus G, record the multiplicity of each possible gcd d|G among k speeds. Retain profiles whose occupied gcd labels have joint gcd 1. For the counts below only primitiveness modulo G is asserted and required. A true primitive tuple always lies in this bank.

For each q|G use \(\ell=q/\gcd(d,q)\) for a speed of type d and the integer charge \((G/\ell)\lceil 2\ell/(k+1)\rceil\), with charge zero for \(\ell=1\). Sum these charges and compare to G. The following counts distinguish exactly profiles excluded by the union-bound shift gate, not the full properness search or independent prime-divisibility computations.

| moving speeds k | G | gcd-primitive profiles | prime divisors only | all divisors | additional |
|---:|---:|---:|---:|---:|---:|
|15|12|14568|2153|2331|178|
|15|16|3060|680|1005|325|
|15|30|168143|38128|39106|978|
|16|12|19244|2549|2741|192|
|16|16|3876|816|1180|364|
|16|30|242300|47191|48268|1077|
|17|12|25041|2988|3194|206|
|17|16|4845|969|1374|405|
|17|30|342737|57568|58744|1176|

838,698 total weak compositions, 823,814 with gcd-primitive profile; 4,901 additional profile exclusions (counting each modulus/size separately, no claim of distinct actual speed sets between moduli).

~~~python
from math import gcd
from functools import reduce
def comps(k,r):
    if r==1:
        yield (k,); return
    for j in range(k+1):
        for s in comps(k-j,r-1): yield (j,)+s
def isprime(q):
    return q>1 and all(q%j for j in range(2,int(q**.5)+1))
def run(k,G):
    ds=[d for d in range(1,G+1) if G%d==0]
    qs=ds[1:]
    costs=[]
    for q in qs:
        ls=[q//gcd(q,d) for d in ds]
        costs.append([0 if l==1 else (G//l)*((2*l+k)//(k+1)) for l in ls])
    n=a=b=0
    for c in comps(k,len(ds)):
        if reduce(gcd,(d for d,x in zip(ds,c) if x),0)!=1: continue
        n+=1
        good=[q for q,row in zip(qs,costs) if sum(x*y for x,y in zip(c,row))<G]
        a+=any(map(isprime,good)); b+=bool(good)
    return n,a,b,b-a
assert run(15,16)==(3060,680,1005,325)
assert run(16,30)==(242300,47191,48268,1077)
assert run(17,30)==(342737,57568,58744,1176)
~~~

## 4. Further exact pruning and connections

If the orbit periods \(\ell_i>1\) fall into components of the graph connecting periods with gcd greater than one, their component lcms are mutually coprime. It is enough that the boxed inequality hold separately on each component: independently choose a shift residue modulo each component lcm, then combine by CRT. This follows directly from periodicity of each bad shift set, not an assumption of independent phases. The same approach may be tested for larger prime-power levels with actual residues or exact pair overlap bounds.

Three archive roots: [multi-tightener confinement](https://github.com/eliottcassidy2000/math/commit/6631c630eb98fe489242354b014a073c3fa0d6fe) is the natural predecessor; [residue pinning/lift-rigidity trichotomy](https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b) separates lower-case window witnesses from residue arithmetic; [the earlier CRT lead correction](https://github.com/eliottcassidy2000/math/commit/f654847bad0718ea84c0d5fc914d6112234d7ad7) cautions that separate divisor-grid witnesses and factoring the polynomial proof are different claims. Allikvere's actual level-15 process uses CRT for compatible fibers with a separate final shift check. This pass establishes the composite-order pruning criterion and counts; it does not certify any new prime gate, prove LRC18, or audit any external full computation.
